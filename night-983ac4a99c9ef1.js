/*! Three.js r180
The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/var rv=0,jf=1,iv=2,Jp=1,$h=2,tn=3,Fn=0,gr=1,or=2,Dn=0,Un=1,Li=2,qf=3,Xf=4,nv=5,ra=100,av=101,sv=102,ov=103,lv=104,cv=200,uv=201,hv=202,dv=203,Ju=204,Qu=205,fv=206,pv=207,mv=208,gv=209,vv=210,xv=211,_v=212,yv=213,bv=214,eh=0,th=1,rh=2,Ka=3,ih=4,nh=5,ah=6,sh=7,Wh=0,Mv=1,Sv=2,kn=0,wv=1,Tv=2,Ev=3,Av=4,Rv=5,Cv=6,Lv=7,Qp=300,Ja=301,Qa=302,oh=303,lh=304,Dl=306,ch=1e3,na=1001,uh=1002,Zr=1003,Iv=1004,qo=1005,ai=1006,gu=1007,aa=1008,Ii=1009,em=1010,tm=1011,no=1012,jh=1013,an=1014,rn=1015,co=1016,qh=1017,Xh=1018,ao=1020,rm=35902,im=35899,nm=1021,am=1022,vi=1023,so=1026,oo=1027,sm=1028,Zh=1029,om=1030,Yh=1031,Kh=1033,yl=33776,bl=33777,Ml=33778,Sl=33779,hh=35840,dh=35841,fh=35842,ph=35843,mh=36196,gh=37492,vh=37496,xh=37808,_h=37809,yh=37810,bh=37811,Mh=37812,Sh=37813,wh=37814,Th=37815,Eh=37816,Ah=37817,Rh=37818,Ch=37819,Lh=37820,Ih=37821,Ph=36492,Dh=36494,Uh=36495,kh=36283,Nh=36284,Fh=36285,zh=36286,Al=2300,Oh=2301,vu=2302,Zf=2400,Yf=2401,Kf=2402,Pv=3200,Dv=3201,lm=0,Uv=1,Pn="",sr="srgb",es="srgb-linear",Rl="linear",Ft="srgb",Aa=7680,Jf=519,kv=512,Nv=513,Fv=514,cm=515,zv=516,Ov=517,Bv=518,Hv=519,Bh=35044,on=35048,Qf="300 es",Ci=2e3,Cl=2001,rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let i=r[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let i=r.slice(0);for(let n=0,a=i.length;n<a;n++)i[n].call(this,e);e.target=null}}},Cr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xu=Math.PI/180,Hh=180/Math.PI;function Nn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Cr[e&255]+Cr[e>>8&255]+Cr[e>>16&255]+Cr[e>>24&255]+"-"+Cr[t&255]+Cr[t>>8&255]+"-"+Cr[t>>16&15|64]+Cr[t>>24&255]+"-"+Cr[r&63|128]+Cr[r>>8&255]+"-"+Cr[r>>16&255]+Cr[r>>24&255]+Cr[i&255]+Cr[i>>8&255]+Cr[i>>16&255]+Cr[i>>24&255]).toLowerCase()}function Mt(e,t,r){return Math.max(t,Math.min(r,e))}function Vv(e,t){return(e%t+t)%t}function _u(e,t,r){return(1-r)*e+r*t}function Ri(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function zt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var it=class um{constructor(t=0,r=0){um.prototype.isVector2=!0,this.x=t,this.y=r}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,r){return this.x=t,this.y=r,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let r=this.x,i=this.y,n=t.elements;return this.x=n[0]*r+n[3]*i+n[6],this.y=n[1]*r+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,r){return this.x=Mt(this.x,t.x,r.x),this.y=Mt(this.y,t.y,r.y),this}clampScalar(t,r){return this.x=Mt(this.x,t,r),this.y=Mt(this.y,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(Mt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y;return r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this}rotateAround(t,r){let i=Math.cos(r),n=Math.sin(r),a=this.x-t.x,s=this.y-t.y;return this.x=a*i-s*n+t.x,this.y=a*n+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,n,a,s){let o=r[i+0],l=r[i+1],c=r[i+2],h=r[i+3],f=n[a+0],p=n[a+1],x=n[a+2],v=n[a+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(s===1){e[t+0]=f,e[t+1]=p,e[t+2]=x,e[t+3]=v;return}if(h!==v||o!==f||l!==p||c!==x){let m=1-s,g=o*f+l*p+c*x+h*v,u=g>=0?1:-1,_=1-g*g;if(_>Number.EPSILON){let y=Math.sqrt(_),M=Math.atan2(y,g*u);m=Math.sin(m*M)/y,s=Math.sin(s*M)/y}let d=s*u;if(o=o*m+f*d,l=l*m+p*d,c=c*m+x*d,h=h*m+v*d,m===1-s){let y=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=y,l*=y,c*=y,h*=y}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,r,i,n,a){let s=r[i],o=r[i+1],l=r[i+2],c=r[i+3],h=n[a],f=n[a+1],p=n[a+2],x=n[a+3];return e[t]=s*x+c*h+o*p-l*f,e[t+1]=o*x+c*f+l*h-s*p,e[t+2]=l*x+c*p+s*f-o*h,e[t+3]=c*x-s*h-o*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,n=e._z,a=e._order,s=Math.cos,o=Math.sin,l=s(r/2),c=s(i/2),h=s(n/2),f=o(r/2),p=o(i/2),x=o(n/2);switch(a){case"XYZ":this._x=f*c*h+l*p*x,this._y=l*p*h-f*c*x,this._z=l*c*x+f*p*h,this._w=l*c*h-f*p*x;break;case"YXZ":this._x=f*c*h+l*p*x,this._y=l*p*h-f*c*x,this._z=l*c*x-f*p*h,this._w=l*c*h+f*p*x;break;case"ZXY":this._x=f*c*h-l*p*x,this._y=l*p*h+f*c*x,this._z=l*c*x+f*p*h,this._w=l*c*h-f*p*x;break;case"ZYX":this._x=f*c*h-l*p*x,this._y=l*p*h+f*c*x,this._z=l*c*x-f*p*h,this._w=l*c*h+f*p*x;break;case"YZX":this._x=f*c*h+l*p*x,this._y=l*p*h+f*c*x,this._z=l*c*x-f*p*h,this._w=l*c*h-f*p*x;break;case"XZY":this._x=f*c*h-l*p*x,this._y=l*p*h-f*c*x,this._z=l*c*x+f*p*h,this._w=l*c*h+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],n=t[8],a=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],f=r+s+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-o)*p,this._y=(n-l)*p,this._z=(a-i)*p}else if(r>s&&r>h){let p=2*Math.sqrt(1+r-s-h);this._w=(c-o)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(n+l)/p}else if(s>h){let p=2*Math.sqrt(1+s-r-h);this._w=(n-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(o+c)/p}else{let p=2*Math.sqrt(1+h-r-s);this._w=(a-i)/p,this._x=(n+l)/p,this._y=(o+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,n=e._z,a=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=r*c+a*s+i*l-n*o,this._y=i*c+a*o+n*s-r*l,this._z=n*c+a*l+r*o-i*s,this._w=a*c-r*s-i*o-n*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let r=this._x,i=this._y,n=this._z,a=this._w,s=a*e._w+r*e._x+i*e._y+n*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=r,this._y=i,this._z=n,this;let o=1-s*s;if(o<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*r+t*this._x,this._y=p*i+t*this._y,this._z=p*n+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,s),h=Math.sin((1-t)*c)/l,f=Math.sin(t*c)/l;return this._w=a*h+this._w*f,this._x=r*h+this._x*f,this._y=i*h+this._y*f,this._z=n*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),n=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class hm{constructor(t=0,r=0,i=0){hm.prototype.isVector3=!0,this.x=t,this.y=r,this.z=i}set(t,r,i){return i===void 0&&(i=this.z),this.x=t,this.y=r,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,r){return this.x=t.x*r.x,this.y=t.y*r.y,this.z=t.z*r.z,this}applyEuler(t){return this.applyQuaternion(ep.setFromEuler(t))}applyAxisAngle(t,r){return this.applyQuaternion(ep.setFromAxisAngle(t,r))}applyMatrix3(t){let r=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*r+a[3]*i+a[6]*n,this.y=a[1]*r+a[4]*i+a[7]*n,this.z=a[2]*r+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let r=this.x,i=this.y,n=this.z,a=t.elements,s=1/(a[3]*r+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*r+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*r+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*r+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(t){let r=this.x,i=this.y,n=this.z,a=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*n-o*i),h=2*(o*r-a*n),f=2*(a*i-s*r);return this.x=r+l*c+s*f-o*h,this.y=i+l*h+o*c-a*f,this.z=n+l*f+a*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let r=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*r+a[4]*i+a[8]*n,this.y=a[1]*r+a[5]*i+a[9]*n,this.z=a[2]*r+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,r){return this.x=Mt(this.x,t.x,r.x),this.y=Mt(this.y,t.y,r.y),this.z=Mt(this.z,t.z,r.z),this}clampScalar(t,r){return this.x=Mt(this.x,t,r),this.y=Mt(this.y,t,r),this.z=Mt(this.z,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,r){let i=t.x,n=t.y,a=t.z,s=r.x,o=r.y,l=r.z;return this.x=n*l-a*o,this.y=a*s-i*l,this.z=i*o-n*s,this}projectOnVector(t){let r=t.lengthSq();if(r===0)return this.set(0,0,0);let i=t.dot(this)/r;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return yu.copy(this).projectOnVector(t),this.sub(yu)}reflect(t){return this.sub(yu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(Mt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return r*r+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,r,i){let n=Math.sin(r)*t;return this.x=n*Math.sin(i),this.y=Math.cos(r)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,r,i){return this.x=t*Math.sin(r),this.y=i,this.z=t*Math.cos(r),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(t){let r=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=r,this.y=i,this.z=n,this}setFromMatrixColumn(t,r){return this.fromArray(t.elements,r*4)}setFromMatrix3Column(t,r){return this.fromArray(t.elements,r*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,r=Math.random()*2-1,i=Math.sqrt(1-r*r);return this.x=i*Math.cos(t),this.y=r,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yu=new X,ep=new xi,ft=class dm{constructor(t,r,i,n,a,s,o,l,c){dm.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,r,i,n,a,s,o,l,c)}set(t,r,i,n,a,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=r,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],this}extractBasis(t,r,i){return t.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let r=t.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,n=r.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],x=i[5],v=i[8],m=n[0],g=n[3],u=n[6],_=n[1],d=n[4],y=n[7],M=n[2],b=n[5],S=n[8];return a[0]=s*m+o*_+l*M,a[3]=s*g+o*d+l*b,a[6]=s*u+o*y+l*S,a[1]=c*m+h*_+f*M,a[4]=c*g+h*d+f*b,a[7]=c*u+h*y+f*S,a[2]=p*m+x*_+v*M,a[5]=p*g+x*d+v*b,a[8]=p*u+x*y+v*S,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[3]*=t,r[6]*=t,r[1]*=t,r[4]*=t,r[7]*=t,r[2]*=t,r[5]*=t,r[8]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return r*s*h-r*o*c-i*a*h+i*o*l+n*a*c-n*s*l}invert(){let t=this.elements,r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*s-o*c,p=o*l-h*a,x=c*a-s*l,v=r*f+i*p+n*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/v;return t[0]=f*m,t[1]=(n*c-h*i)*m,t[2]=(o*i-n*s)*m,t[3]=p*m,t[4]=(h*r-n*l)*m,t[5]=(n*a-o*r)*m,t[6]=x*m,t[7]=(i*l-c*r)*m,t[8]=(s*r-i*a)*m,this}transpose(){let t,r=this.elements;return t=r[1],r[1]=r[3],r[3]=t,t=r[2],r[2]=r[6],r[6]=t,t=r[5],r[5]=r[7],r[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let r=this.elements;return t[0]=r[0],t[1]=r[3],t[2]=r[6],t[3]=r[1],t[4]=r[4],t[5]=r[7],t[6]=r[2],t[7]=r[5],t[8]=r[8],this}setUvTransform(t,r,i,n,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+t,-n*c,n*l,-n*(-c*s+l*o)+o+r,0,0,1),this}scale(t,r){return this.premultiply(bu.makeScale(t,r)),this}rotate(t){return this.premultiply(bu.makeRotation(-t)),this}translate(t,r){return this.premultiply(bu.makeTranslation(t,r)),this}makeTranslation(t,r){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,r,0,0,1),this}makeRotation(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,i,r,0,0,0,1),this}makeScale(t,r){return this.set(t,0,0,0,r,0,0,0,1),this}equals(t){let r=this.elements,i=t.elements;for(let n=0;n<9;n++)if(r[n]!==i[n])return!1;return!0}fromArray(t,r=0){for(let i=0;i<9;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},bu=new ft;function fm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ll(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Gv(){let e=Ll("canvas");return e.style.display="block",e}var tp={};function lo(e){e in tp||(tp[e]=!0,console.warn(e))}function $v(e,t,r){return new Promise(function(i,n){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:n();break;case e.TIMEOUT_EXPIRED:setTimeout(a,r);break;default:i()}}setTimeout(a,r)})}var rp=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ip=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wv(){let e={enabled:!0,workingColorSpace:es,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===Ft&&(n.r=nn(n.r),n.g=nn(n.g),n.b=nn(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Ft&&(n.r=Ya(n.r),n.g=Ya(n.g),n.b=Ya(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Pn?Rl:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return lo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return lo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(n,a)}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[es]:{primaries:t,whitePoint:i,transfer:Rl,toXYZ:rp,fromXYZ:ip,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:sr},outputColorSpaceConfig:{drawingBufferColorSpace:sr}},[sr]:{primaries:t,whitePoint:i,transfer:Ft,toXYZ:rp,fromXYZ:ip,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:sr}}}),e}var Lt=Wv();function nn(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ya(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ra,jv=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ra===void 0&&(Ra=Ll("canvas")),Ra.width=e.width,Ra.height=e.height;let i=Ra.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),r=Ra}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ll("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),n=i.data;for(let a=0;a<n.length;a++)n[a]=nn(n[a]/255)*255;return r.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(nn(t[r]/255)*255):t[r]=nn(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},qv=0,Jh=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:qv++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let n;if(Array.isArray(i)){n=[];for(let a=0,s=i.length;a<s;a++)i[a].isDataTexture?n.push(Mu(i[a].image)):n.push(Mu(i[a]))}else n=Mu(i);r.url=n}return t||(e.images[this.uuid]=r),r}};function Mu(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?jv.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xv=0,Su=new X,_i=class wl extends rs{constructor(t=wl.DEFAULT_IMAGE,r=wl.DEFAULT_MAPPING,i=na,n=na,a=ai,s=aa,o=vi,l=Ii,c=wl.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=Nn(),this.name="",this.source=new Jh(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Su).x}get height(){return this.source.getSize(Su).y}get depth(){return this.source.getSize(Su).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let i=t[r];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let n=this[r];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${r}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[r]=i}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ch:t.x=t.x-Math.floor(t.x);break;case na:t.x=t.x<0?0:1;break;case uh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ch:t.y=t.y-Math.floor(t.y);break;case na:t.y=t.y<0?0:1;break;case uh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=Qp;_i.DEFAULT_ANISOTROPY=1;var wt=class pm{constructor(t=0,r=0,i=0,n=1){pm.prototype.isVector4=!0,this.x=t,this.y=r,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,r,i,n){return this.x=t,this.y=r,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this.w=t.w+r.w,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this.w+=t.w*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this.w=t.w-r.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let r=this.x,i=this.y,n=this.z,a=this.w,s=t.elements;return this.x=s[0]*r+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*r+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*r+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*r+s[7]*i+s[11]*n+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let r=Math.sqrt(1-t.w*t.w);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let r,i,n,a,s=t.elements,o=s[0],l=s[4],c=s[8],h=s[1],f=s[5],p=s[9],x=s[2],v=s[6],m=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-x)<.01&&Math.abs(p-v)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+x)<.1&&Math.abs(p+v)<.1&&Math.abs(o+f+m-3)<.1)return this.set(1,0,0,0),this;r=Math.PI;let u=(o+1)/2,_=(f+1)/2,d=(m+1)/2,y=(l+h)/4,M=(c+x)/4,b=(p+v)/4;return u>_&&u>d?u<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(u),n=y/i,a=M/i):_>d?_<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(_),i=y/n,a=b/n):d<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(d),i=M/a,n=b/a),this.set(i,n,a,r),this}let g=Math.sqrt((v-p)*(v-p)+(c-x)*(c-x)+(h-l)*(h-l));return Math.abs(g)<.001&&(g=1),this.x=(v-p)/g,this.y=(c-x)/g,this.z=(h-l)/g,this.w=Math.acos((o+f+m-1)/2),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,r){return this.x=Mt(this.x,t.x,r.x),this.y=Mt(this.y,t.y,r.y),this.z=Mt(this.z,t.z,r.z),this.w=Mt(this.w,t.w,r.w),this}clampScalar(t,r){return this.x=Mt(this.x,t,r),this.y=Mt(this.y,t,r),this.z=Mt(this.z,t,r),this.w=Mt(this.w,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Mt(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this.w+=(t.w-this.w)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this.w=t.w+(r.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this.w=t[r+3],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t[r+3]=this.w,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this.w=t.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zv=class extends rs{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let i={width:e,height:t,depth:r.depth},n=new _i(i);this.textures=[];let a=r.count;for(let s=0;s<a;s++)this.textures[s]=n.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,n=this.textures.length;i<n;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=r,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Jh(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Zv{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},mm=class extends _i{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Zr,this.minFilter=Zr,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Yv=class extends _i{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Zr,this.minFilter=Zr,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sa=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let n=r.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=n.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(n,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Xo.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Xo.copy(r.boundingBox)),Xo.applyMatrix4(e.matrixWorld),this.union(Xo)}let i=e.children;for(let n=0,a=i.length;n<a;n++)this.expandByObject(i[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Zo.subVectors(this.max,Xs),Ca.subVectors(e.a,Xs),La.subVectors(e.b,Xs),Ia.subVectors(e.c,Xs),En.subVectors(La,Ca),An.subVectors(Ia,La),Xn.subVectors(Ca,Ia);let t=[0,-En.z,En.y,0,-An.z,An.y,0,-Xn.z,Xn.y,En.z,0,-En.x,An.z,0,-An.x,Xn.z,0,-Xn.x,-En.y,En.x,0,-An.y,An.x,0,-Xn.y,Xn.x,0];return!wu(t,Ca,La,Ia,Zo)||(t=[1,0,0,0,1,0,0,0,1],!wu(t,Ca,La,Ia,Zo))?!1:(Yo.crossVectors(En,An),t=[Yo.x,Yo.y,Yo.z],wu(t,Ca,La,Ia,Zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new X,new X,new X,new X,new X,new X,new X,new X],pi=new X,Xo=new sa,Ca=new X,La=new X,Ia=new X,En=new X,An=new X,Xn=new X,Xs=new X,Zo=new X,Yo=new X,Zn=new X;function wu(e,t,r,i,n){for(let a=0,s=e.length-3;a<=s;a+=3){Zn.fromArray(e,a);let o=n.x*Math.abs(Zn.x)+n.y*Math.abs(Zn.y)+n.z*Math.abs(Zn.z),l=t.dot(Zn),c=r.dot(Zn),h=i.dot(Zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Kv=new sa,Zs=new X,Tu=new X,Ul=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):Kv.setFromPoints(e).getCenter(r);let i=0;for(let n=0,a=e.length;n<a;n++)i=Math.max(i,r.distanceToSquared(e[n]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);let t=Zs.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(Zs,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(Tu)),this.expandByPoint(Zs.copy(e.center).sub(Tu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ki=new X,Eu=new X,Ko=new X,Rn=new X,Au=new X,Jo=new X,Ru=new X,gm=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){Eu.copy(e).add(t).multiplyScalar(.5),Ko.copy(t).sub(e).normalize(),Rn.copy(this.origin).sub(Eu);let n=e.distanceTo(t)*.5,a=-this.direction.dot(Ko),s=Rn.dot(this.direction),o=-Rn.dot(Ko),l=Rn.lengthSq(),c=Math.abs(1-a*a),h,f,p,x;if(c>0)if(h=a*o-s,f=a*s-o,x=n*c,h>=0)if(f>=-x)if(f<=x){let v=1/c;h*=v,f*=v,p=h*(h+a*f+2*s)+f*(a*h+f+2*o)+l}else f=n,h=Math.max(0,-(a*f+s)),p=-h*h+f*(f+2*o)+l;else f=-n,h=Math.max(0,-(a*f+s)),p=-h*h+f*(f+2*o)+l;else f<=-x?(h=Math.max(0,-(-a*n+s)),f=h>0?-n:Math.min(Math.max(-n,-o),n),p=-h*h+f*(f+2*o)+l):f<=x?(h=0,f=Math.min(Math.max(-n,-o),n),p=f*(f+2*o)+l):(h=Math.max(0,-(a*n+s)),f=h>0?n:Math.min(Math.max(-n,-o),n),p=-h*h+f*(f+2*o)+l);else f=a>0?-n:n,h=Math.max(0,-(a*f+s)),p=-h*h+f*(f+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Eu).addScaledVector(Ko,f),p}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);let r=Ki.dot(this.direction),i=Ki.dot(Ki)-r*r,n=e.radius*e.radius;if(i>n)return null;let a=Math.sqrt(n-i),s=r-a,o=r+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,n,a,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(r=(e.min.x-f.x)*l,i=(e.max.x-f.x)*l):(r=(e.max.x-f.x)*l,i=(e.min.x-f.x)*l),c>=0?(n=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(n=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),r>a||n>i||((n>r||isNaN(r))&&(r=n),(a<i||isNaN(i))&&(i=a),h>=0?(s=(e.min.z-f.z)*h,o=(e.max.z-f.z)*h):(s=(e.max.z-f.z)*h,o=(e.min.z-f.z)*h),r>o||s>i)||((s>r||r!==r)&&(r=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,r,i,n){Au.subVectors(t,e),Jo.subVectors(r,e),Ru.crossVectors(Au,Jo);let a=this.direction.dot(Ru),s;if(a>0){if(i)return null;s=1}else if(a<0)s=-1,a=-a;else return null;Rn.subVectors(this.origin,e);let o=s*this.direction.dot(Jo.crossVectors(Rn,Jo));if(o<0)return null;let l=s*this.direction.dot(Au.cross(Rn));if(l<0||o+l>a)return null;let c=-s*Rn.dot(Ru);return c<0?null:this.at(c/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dt=class Vh{constructor(t,r,i,n,a,s,o,l,c,h,f,p,x,v,m,g){Vh.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,n,a,s,o,l,c,h,f,p,x,v,m,g)}set(t,r,i,n,a,s,o,l,c,h,f,p,x,v,m,g){let u=this.elements;return u[0]=t,u[4]=r,u[8]=i,u[12]=n,u[1]=a,u[5]=s,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=p,u[3]=x,u[7]=v,u[11]=m,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vh().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){let r=this.elements,i=t.elements,n=1/Pa.setFromMatrixColumn(t,0).length(),a=1/Pa.setFromMatrixColumn(t,1).length(),s=1/Pa.setFromMatrixColumn(t,2).length();return r[0]=i[0]*n,r[1]=i[1]*n,r[2]=i[2]*n,r[3]=0,r[4]=i[4]*a,r[5]=i[5]*a,r[6]=i[6]*a,r[7]=0,r[8]=i[8]*s,r[9]=i[9]*s,r[10]=i[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,n=t.y,a=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){let p=s*h,x=s*f,v=o*h,m=o*f;r[0]=l*h,r[4]=-l*f,r[8]=c,r[1]=x+v*c,r[5]=p-m*c,r[9]=-o*l,r[2]=m-p*c,r[6]=v+x*c,r[10]=s*l}else if(t.order==="YXZ"){let p=l*h,x=l*f,v=c*h,m=c*f;r[0]=p+m*o,r[4]=v*o-x,r[8]=s*c,r[1]=s*f,r[5]=s*h,r[9]=-o,r[2]=x*o-v,r[6]=m+p*o,r[10]=s*l}else if(t.order==="ZXY"){let p=l*h,x=l*f,v=c*h,m=c*f;r[0]=p-m*o,r[4]=-s*f,r[8]=v+x*o,r[1]=x+v*o,r[5]=s*h,r[9]=m-p*o,r[2]=-s*c,r[6]=o,r[10]=s*l}else if(t.order==="ZYX"){let p=s*h,x=s*f,v=o*h,m=o*f;r[0]=l*h,r[4]=v*c-x,r[8]=p*c+m,r[1]=l*f,r[5]=m*c+p,r[9]=x*c-v,r[2]=-c,r[6]=o*l,r[10]=s*l}else if(t.order==="YZX"){let p=s*l,x=s*c,v=o*l,m=o*c;r[0]=l*h,r[4]=m-p*f,r[8]=v*f+x,r[1]=f,r[5]=s*h,r[9]=-o*h,r[2]=-c*h,r[6]=x*f+v,r[10]=p-m*f}else if(t.order==="XZY"){let p=s*l,x=s*c,v=o*l,m=o*c;r[0]=l*h,r[4]=-f,r[8]=c*h,r[1]=p*f+m,r[5]=s*h,r[9]=x*f-v,r[2]=v*f-x,r[6]=o*h,r[10]=m*f+p}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jv,t,Qv)}lookAt(t,r,i){let n=this.elements;return qr.subVectors(t,r),qr.lengthSq()===0&&(qr.z=1),qr.normalize(),Cn.crossVectors(i,qr),Cn.lengthSq()===0&&(Math.abs(i.z)===1?qr.x+=1e-4:qr.z+=1e-4,qr.normalize(),Cn.crossVectors(i,qr)),Cn.normalize(),Qo.crossVectors(qr,Cn),n[0]=Cn.x,n[4]=Qo.x,n[8]=qr.x,n[1]=Cn.y,n[5]=Qo.y,n[9]=qr.y,n[2]=Cn.z,n[6]=Qo.z,n[10]=qr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,n=r.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],x=i[13],v=i[2],m=i[6],g=i[10],u=i[14],_=i[3],d=i[7],y=i[11],M=i[15],b=n[0],S=n[4],E=n[8],T=n[12],w=n[1],R=n[5],C=n[9],A=n[13],L=n[2],P=n[6],I=n[10],F=n[14],D=n[3],B=n[7],G=n[11],q=n[15];return a[0]=s*b+o*w+l*L+c*D,a[4]=s*S+o*R+l*P+c*B,a[8]=s*E+o*C+l*I+c*G,a[12]=s*T+o*A+l*F+c*q,a[1]=h*b+f*w+p*L+x*D,a[5]=h*S+f*R+p*P+x*B,a[9]=h*E+f*C+p*I+x*G,a[13]=h*T+f*A+p*F+x*q,a[2]=v*b+m*w+g*L+u*D,a[6]=v*S+m*R+g*P+u*B,a[10]=v*E+m*C+g*I+u*G,a[14]=v*T+m*A+g*F+u*q,a[3]=_*b+d*w+y*L+M*D,a[7]=_*S+d*R+y*P+M*B,a[11]=_*E+d*C+y*I+M*G,a[15]=_*T+d*A+y*F+M*q,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],n=t[8],a=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],x=t[14],v=t[3],m=t[7],g=t[11],u=t[15];return v*(+a*l*f-n*c*f-a*o*p+i*c*p+n*o*x-i*l*x)+m*(+r*l*x-r*c*p+a*s*p-n*s*x+n*c*h-a*l*h)+g*(+r*c*f-r*o*x-a*s*f+i*s*x+a*o*h-i*c*h)+u*(-n*o*h-r*l*f+r*o*p+n*s*f-i*s*p+i*l*h)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=r,n[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],x=t[11],v=t[12],m=t[13],g=t[14],u=t[15],_=f*g*c-m*p*c+m*l*x-o*g*x-f*l*u+o*p*u,d=v*p*c-h*g*c-v*l*x+s*g*x+h*l*u-s*p*u,y=h*m*c-v*f*c+v*o*x-s*m*x-h*o*u+s*f*u,M=v*f*l-h*m*l-v*o*p+s*m*p+h*o*g-s*f*g,b=r*_+i*d+n*y+a*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return t[0]=_*S,t[1]=(m*p*a-f*g*a-m*n*x+i*g*x+f*n*u-i*p*u)*S,t[2]=(o*g*a-m*l*a+m*n*c-i*g*c-o*n*u+i*l*u)*S,t[3]=(f*l*a-o*p*a-f*n*c+i*p*c+o*n*x-i*l*x)*S,t[4]=d*S,t[5]=(h*g*a-v*p*a+v*n*x-r*g*x-h*n*u+r*p*u)*S,t[6]=(v*l*a-s*g*a-v*n*c+r*g*c+s*n*u-r*l*u)*S,t[7]=(s*p*a-h*l*a+h*n*c-r*p*c-s*n*x+r*l*x)*S,t[8]=y*S,t[9]=(v*f*a-h*m*a-v*i*x+r*m*x+h*i*u-r*f*u)*S,t[10]=(s*m*a-v*o*a+v*i*c-r*m*c-s*i*u+r*o*u)*S,t[11]=(h*o*a-s*f*a-h*i*c+r*f*c+s*i*x-r*o*x)*S,t[12]=M*S,t[13]=(h*m*n-v*f*n+v*i*p-r*m*p-h*i*g+r*f*g)*S,t[14]=(v*o*n-s*m*n-v*i*l+r*m*l+s*i*g-r*o*g)*S,t[15]=(s*f*n-h*o*n+h*i*l-r*f*l-s*i*p+r*o*p)*S,this}scale(t){let r=this.elements,i=t.x,n=t.y,a=t.z;return r[0]*=i,r[4]*=n,r[8]*=a,r[1]*=i,r[5]*=n,r[9]*=a,r[2]*=i,r[6]*=n,r[10]*=a,r[3]*=i,r[7]*=n,r[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,n))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),n=Math.sin(r),a=1-i,s=t.x,o=t.y,l=t.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*s,0,c*l-n*o,h*l+n*s,a*l*l+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,n,a,s){return this.set(1,i,a,0,t,1,s,0,r,n,1,0,0,0,0,1),this}compose(t,r,i){let n=this.elements,a=r._x,s=r._y,o=r._z,l=r._w,c=a+a,h=s+s,f=o+o,p=a*c,x=a*h,v=a*f,m=s*h,g=s*f,u=o*f,_=l*c,d=l*h,y=l*f,M=i.x,b=i.y,S=i.z;return n[0]=(1-(m+u))*M,n[1]=(x+y)*M,n[2]=(v-d)*M,n[3]=0,n[4]=(x-y)*b,n[5]=(1-(p+u))*b,n[6]=(g+_)*b,n[7]=0,n[8]=(v+d)*S,n[9]=(g-_)*S,n[10]=(1-(p+m))*S,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,r,i){let n=this.elements,a=Pa.set(n[0],n[1],n[2]).length(),s=Pa.set(n[4],n[5],n[6]).length(),o=Pa.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],mi.copy(this);let l=1/a,c=1/s,h=1/o;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=c,mi.elements[5]*=c,mi.elements[6]*=c,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,r.setFromRotationMatrix(mi),i.x=a,i.y=s,i.z=o,this}makePerspective(t,r,i,n,a,s,o=Ci,l=!1){let c=this.elements,h=2*a/(r-t),f=2*a/(i-n),p=(r+t)/(r-t),x=(i+n)/(i-n),v,m;if(l)v=a/(s-a),m=s*a/(s-a);else if(o===Ci)v=-(s+a)/(s-a),m=-2*s*a/(s-a);else if(o===Cl)v=-s/(s-a),m=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,r,i,n,a,s,o=Ci,l=!1){let c=this.elements,h=2/(r-t),f=2/(i-n),p=-(r+t)/(r-t),x=-(i+n)/(i-n),v,m;if(l)v=1/(s-a),m=s/(s-a);else if(o===Ci)v=-2/(s-a),m=-(s+a)/(s-a);else if(o===Cl)v=-1/(s-a),m=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let n=0;n<16;n++)if(r[n]!==i[n])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},Pa=new X,mi=new Dt,Jv=new X(0,0,0),Qv=new X(1,1,1),Cn=new X,Qo=new X,qr=new X,np=new Dt,ap=new xi,Pi=class vm{constructor(t=0,r=0,i=0,n=vm.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,n=this._order){return this._x=t,this._y=r,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let n=t.elements,a=n[0],s=n[4],o=n[8],l=n[1],c=n[5],h=n[9],f=n[2],p=n[6],x=n[10];switch(r){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,x),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Mt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-Mt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return np.makeRotationFromQuaternion(t),this.setFromRotationMatrix(np,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return ap.setFromEuler(this),this.setFromQuaternion(ap,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pi.DEFAULT_ORDER="XYZ";var xm=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ex=0,sp=new X,Da=new xi,Ji=new Dt,el=new X,Ys=new X,tx=new X,rx=new xi,op=new X(1,0,0),lp=new X(0,1,0),cp=new X(0,0,1),up={type:"added"},ix={type:"removed"},Ua={type:"childadded",child:null},Cu={type:"childremoved",child:null},Or=class Tl extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tl.DEFAULT_UP.clone();let t=new X,r=new Pi,i=new xi,n=new X(1,1,1);function a(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Dt},normalMatrix:{value:new ft}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=Tl.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tl.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return Da.setFromAxisAngle(t,r),this.quaternion.multiply(Da),this}rotateOnWorldAxis(t,r){return Da.setFromAxisAngle(t,r),this.quaternion.premultiply(Da),this}rotateX(t){return this.rotateOnAxis(op,t)}rotateY(t){return this.rotateOnAxis(lp,t)}rotateZ(t){return this.rotateOnAxis(cp,t)}translateOnAxis(t,r){return sp.copy(t).applyQuaternion(this.quaternion),this.position.add(sp.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(op,t)}translateY(t){return this.translateOnAxis(lp,t)}translateZ(t){return this.translateOnAxis(cp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?el.copy(t):el.set(t,r,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Ys,el,this.up):Ji.lookAt(el,Ys,this.up),this.quaternion.setFromRotationMatrix(Ji),n&&(Ji.extractRotation(n.matrixWorld),Da.setFromRotationMatrix(Ji),this.quaternion.premultiply(Da.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(up),Ua.child=t,this.dispatchEvent(Ua),Ua.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(ix),Cu.child=t,this.dispatchEvent(Cu),Cu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(up),Ua.child=t,this.dispatchEvent(Ua),Ua.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,r);if(a!==void 0)return a}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,tx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,rx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}traverse(t){t(this);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].updateMatrixWorld(t)}updateWorldMatrix(t,r){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),r===!0){let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(t.animations,l))}}if(r){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),f=s(t.shapes),p=s(t.skeletons),x=s(t.animations),v=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),v.length>0&&(i.nodes=v)}return i.object=n,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Or.DEFAULT_UP=new X(0,1,0);Or.DEFAULT_MATRIX_AUTO_UPDATE=!0;Or.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new X,Qi=new X,Lu=new X,en=new X,ka=new X,Na=new X,hp=new X,Iu=new X,Pu=new X,Du=new X,Uu=new wt,ku=new wt,Nu=new wt,Wa=class ja{constructor(t=new X,r=new X,i=new X){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,n){n.subVectors(i,r),gi.subVectors(t,r),n.cross(gi);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,r,i,n,a){gi.subVectors(n,r),Qi.subVectors(i,r),Lu.subVectors(t,r);let s=gi.dot(gi),o=gi.dot(Qi),l=gi.dot(Lu),c=Qi.dot(Qi),h=Qi.dot(Lu),f=s*c-o*o;if(f===0)return a.set(0,0,0),null;let p=1/f,x=(c*l-o*h)*p,v=(s*h-o*l)*p;return a.set(1-x-v,v,x)}static containsPoint(t,r,i,n){return this.getBarycoord(t,r,i,n,en)===null?!1:en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(t,r,i,n,a,s,o,l){return this.getBarycoord(t,r,i,n,en)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,en.x),l.addScaledVector(s,en.y),l.addScaledVector(o,en.z),l)}static getInterpolatedAttribute(t,r,i,n,a,s){return Uu.setScalar(0),ku.setScalar(0),Nu.setScalar(0),Uu.fromBufferAttribute(t,r),ku.fromBufferAttribute(t,i),Nu.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(Uu,a.x),s.addScaledVector(ku,a.y),s.addScaledVector(Nu,a.z),s}static isFrontFacing(t,r,i,n){return gi.subVectors(i,r),Qi.subVectors(t,r),gi.cross(Qi).dot(n)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,n){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,r,i,n){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),gi.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ja.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return ja.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,i,n,a){return ja.getInterpolation(t,this.a,this.b,this.c,r,i,n,a)}containsPoint(t){return ja.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ja.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,n=this.b,a=this.c,s,o;ka.subVectors(n,i),Na.subVectors(a,i),Iu.subVectors(t,i);let l=ka.dot(Iu),c=Na.dot(Iu);if(l<=0&&c<=0)return r.copy(i);Pu.subVectors(t,n);let h=ka.dot(Pu),f=Na.dot(Pu);if(h>=0&&f<=h)return r.copy(n);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0)return s=l/(l-h),r.copy(i).addScaledVector(ka,s);Du.subVectors(t,a);let x=ka.dot(Du),v=Na.dot(Du);if(v>=0&&x<=v)return r.copy(a);let m=x*c-l*v;if(m<=0&&c>=0&&v<=0)return o=c/(c-v),r.copy(i).addScaledVector(Na,o);let g=h*v-x*f;if(g<=0&&f-h>=0&&x-v>=0)return hp.subVectors(a,n),o=(f-h)/(f-h+(x-v)),r.copy(n).addScaledVector(hp,o);let u=1/(g+m+p);return s=m*u,o=p*u,r.copy(i).addScaledVector(ka,s).addScaledVector(Na,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_m={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},tl={h:0,s:0,l:0};function Fu(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var ze=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,i=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Lt.colorSpaceToWorking(this,i),this}setHSL(e,t,r,i=Lt.workingColorSpace){if(e=Vv(e,1),t=Mt(t,0,1),r=Mt(r,0,1),t===0)this.r=this.g=this.b=r;else{let n=r<=.5?r*(1+t):r+t-r*t,a=2*r-n;this.r=Fu(a,n,e+1/3),this.g=Fu(a,n,e),this.b=Fu(a,n,e-1/3)}return Lt.colorSpaceToWorking(this,i),this}setStyle(e,t=sr){function r(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=i[1],s=i[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=i[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sr){let r=_m[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nn(e.r),this.g=nn(e.g),this.b=nn(e.b),this}copyLinearToSRGB(e){return this.r=Ya(e.r),this.g=Ya(e.g),this.b=Ya(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sr){return Lt.workingToColorSpace(Lr.copy(this),e),Math.round(Mt(Lr.r*255,0,255))*65536+Math.round(Mt(Lr.g*255,0,255))*256+Math.round(Mt(Lr.b*255,0,255))}getHexString(e=sr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Lr.copy(this),t);let r=Lr.r,i=Lr.g,n=Lr.b,a=Math.max(r,i,n),s=Math.min(r,i,n),o,l,c=(s+a)/2;if(s===a)o=0,l=0;else{let h=a-s;switch(l=c<=.5?h/(a+s):h/(2-a-s),a){case r:o=(i-n)/h+(i<n?6:0);break;case i:o=(n-r)/h+2;break;case n:o=(r-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Lr.copy(this),t),e.r=Lr.r,e.g=Lr.g,e.b=Lr.b,e}getStyle(e=sr){Lt.workingToColorSpace(Lr.copy(this),e);let t=Lr.r,r=Lr.g,i=Lr.b;return e!==sr?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,t,r){return this.getHSL(Ln),this.setHSL(Ln.h+e,Ln.s+t,Ln.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Ln),e.getHSL(tl);let r=_u(Ln.h,tl.h,t),i=_u(Ln.s,tl.s,t),n=_u(Ln.l,tl.l,t);return this.setHSL(r,i,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,n=e.elements;return this.r=n[0]*t+n[3]*r+n[6]*i,this.g=n[1]*t+n[4]*r+n[7]*i,this.b=n[2]*t+n[5]*r+n[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lr=new ze;ze.NAMES=_m;var nx=0,oa=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=Un,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ju,this.blendDst=Qu,this.blendEquation=ra,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Aa,this.stencilZFail=Aa,this.stencilZPass=Aa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Un&&(r.blending=this.blending),this.side!==Fn&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ju&&(r.blendSrc=this.blendSrc),this.blendDst!==Qu&&(r.blendDst=this.blendDst),this.blendEquation!==ra&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ka&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jf&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Aa&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Aa&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Aa&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(n){let a=[];for(let s in n){let o=n[s];delete o.metadata,a.push(o)}return a}if(t){let n=i(e.textures),a=i(e.images);n.length>0&&(r.textures=n),a.length>0&&(r.images=a)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=new Array(i);for(let n=0;n!==i;++n)r[n]=t[n].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ln=class extends oa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ar=new X,rl=new it,ax=0,Jt=class{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ax++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Bh,this.updateRanges=[],this.gpuType=rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,n=this.itemSize;i<n;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)rl.fromBufferAttribute(this,t),rl.applyMatrix3(e),this.setXY(t,rl.x,rl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix3(e),this.setXYZ(t,ar.x,ar.y,ar.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)ar.fromBufferAttribute(this,t),ar.applyMatrix4(e),this.setXYZ(t,ar.x,ar.y,ar.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)ar.fromBufferAttribute(this,t),ar.applyNormalMatrix(e),this.setXYZ(t,ar.x,ar.y,ar.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)ar.fromBufferAttribute(this,t),ar.transformDirection(e),this.setXYZ(t,ar.x,ar.y,ar.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Ri(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=zt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ri(t,this.array)),t}setX(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ri(t,this.array)),t}setY(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ri(t,this.array)),t}setZ(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ri(t,this.array)),t}setW(e,t){return this.normalized&&(t=zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),r=zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),r=zt(r,this.array),i=zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,n){return e*=this.itemSize,this.normalized&&(t=zt(t,this.array),r=zt(r,this.array),i=zt(i,this.array),n=zt(n,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bh&&(e.usage=this.usage),e}},ym=class extends Jt{constructor(e,t,r){super(new Uint16Array(e),t,r)}},bm=class extends Jt{constructor(e,t,r){super(new Uint32Array(e),t,r)}},Ot=class extends Jt{constructor(e,t,r){super(new Float32Array(e),t,r)}},sx=0,ii=new Dt,zu=new Or,Fa=new X,Xr=new sa,Ks=new sa,mr=new X,Qt=class Mm extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fm(t)?bm:ym)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new ft().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,r,i){return ii.makeTranslation(t,r,i),this.applyMatrix4(ii),this}scale(t,r,i){return ii.makeScale(t,r,i),this.applyMatrix4(ii),this}lookAt(t){return zu.lookAt(t),zu.updateMatrix(),this.applyMatrix4(zu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fa).negate(),this.translate(Fa.x,Fa.y,Fa.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let i=[];for(let n=0,a=t.length;n<a;n++){let s=t[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ot(i,3))}else{let i=Math.min(t.length,r.count);for(let n=0;n<i;n++){let a=t[n];r.setXYZ(n,a.x,a.y,a.z||0)}t.length>r.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,n=r.length;i<n;i++){let a=r[i];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(mr.addVectors(this.boundingBox.min,Xr.min),this.boundingBox.expandByPoint(mr),mr.addVectors(this.boundingBox.max,Xr.max),this.boundingBox.expandByPoint(mr)):(this.boundingBox.expandByPoint(Xr.min),this.boundingBox.expandByPoint(Xr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ul);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Xr.setFromBufferAttribute(t),r)for(let a=0,s=r.length;a<s;a++){let o=r[a];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(mr.addVectors(Xr.min,Ks.min),Xr.expandByPoint(mr),mr.addVectors(Xr.max,Ks.max),Xr.expandByPoint(mr)):(Xr.expandByPoint(Ks.min),Xr.expandByPoint(Ks.max))}Xr.getCenter(i);let n=0;for(let a=0,s=t.count;a<s;a++)mr.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(mr));if(r)for(let a=0,s=r.length;a<s;a++){let o=r[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)mr.fromBufferAttribute(o,c),l&&(Fa.fromBufferAttribute(t,c),mr.add(Fa)),n=Math.max(n,i.distanceToSquared(mr))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=r.position,n=r.normal,a=r.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new X,l[E]=new X;let c=new X,h=new X,f=new X,p=new it,x=new it,v=new it,m=new X,g=new X;function u(E,T,w){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,T),f.fromBufferAttribute(i,w),p.fromBufferAttribute(a,E),x.fromBufferAttribute(a,T),v.fromBufferAttribute(a,w),h.sub(c),f.sub(c),x.sub(p),v.sub(p);let R=1/(x.x*v.y-v.x*x.y);isFinite(R)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(f,-x.y).multiplyScalar(R),g.copy(f).multiplyScalar(x.x).addScaledVector(h,-v.x).multiplyScalar(R),o[E].add(m),o[T].add(m),o[w].add(m),l[E].add(g),l[T].add(g),l[w].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,T=_.length;E<T;++E){let w=_[E],R=w.start,C=w.count;for(let A=R,L=R+C;A<L;A+=3)u(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let d=new X,y=new X,M=new X,b=new X;function S(E){M.fromBufferAttribute(n,E),b.copy(M);let T=o[E];d.copy(T),d.sub(M.multiplyScalar(M.dot(T))).normalize(),y.crossVectors(b,T);let w=y.dot(l[E])<0?-1:1;s.setXYZW(E,d.x,d.y,d.z,w)}for(let E=0,T=_.length;E<T;++E){let w=_[E],R=w.start,C=w.count;for(let A=R,L=R+C;A<L;A+=3)S(t.getX(A+0)),S(t.getX(A+1)),S(t.getX(A+2))}}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Jt(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);let n=new X,a=new X,s=new X,o=new X,l=new X,c=new X,h=new X,f=new X;if(t)for(let p=0,x=t.count;p<x;p+=3){let v=t.getX(p+0),m=t.getX(p+1),g=t.getX(p+2);n.fromBufferAttribute(r,v),a.fromBufferAttribute(r,m),s.fromBufferAttribute(r,g),h.subVectors(s,a),f.subVectors(n,a),h.cross(f),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,x=r.count;p<x;p+=3)n.fromBufferAttribute(r,p+0),a.fromBufferAttribute(r,p+1),s.fromBufferAttribute(r,p+2),h.subVectors(s,a),f.subVectors(n,a),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)mr.fromBufferAttribute(t,r),mr.normalize(),t.setXYZ(r,mr.x,mr.y,mr.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,p=new c.constructor(l.length*h),x=0,v=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?x=l[m]*o.data.stride+o.offset:x=l[m]*h;for(let u=0;u<h;u++)p[v++]=c[x++]}return new Jt(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new Mm,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);r.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,f=c.length;h<f;h++){let p=c[h],x=t(p,i);l.push(x)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];r.addGroup(c.start,c.count,c.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let x=c[f];h.push(x.toJSON(t.data))}h.length>0&&(n[l]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(r))}let a=t.morphAttributes;for(let c in a){let h=[],f=a[c];for(let p=0,x=f.length;p<x;p++)h.push(f[p].clone(r));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let f=s[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dp=new Dt,Yn=new gm,il=new Ul,fp=new X,nl=new X,al=new X,sl=new X,Ou=new X,ol=new X,pp=new X,ll=new X,Nt=class extends Or{constructor(e=new Qt,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,n=r.length;i<n;i++){let a=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let r=this.geometry,i=r.attributes.position,n=r.morphAttributes.position,a=r.morphTargetsRelative;t.fromBufferAttribute(i,e);let s=this.morphTargetInfluences;if(n&&s){ol.set(0,0,0);for(let o=0,l=n.length;o<l;o++){let c=s[o],h=n[o];c!==0&&(Ou.fromBufferAttribute(h,e),a?ol.addScaledVector(Ou,c):ol.addScaledVector(Ou.sub(t),c))}t.add(ol)}return t}raycast(e,t){let r=this.geometry,i=this.material,n=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),il.copy(r.boundingSphere),il.applyMatrix4(n),Yn.copy(e.ray).recast(e.near),!(il.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(il,fp)===null||Yn.origin.distanceToSquared(fp)>(e.far-e.near)**2))&&(dp.copy(n).invert(),Yn.copy(e.ray).applyMatrix4(dp),!(r.boundingBox!==null&&Yn.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Yn)))}_computeIntersections(e,t,r){let i,n=this.geometry,a=this.material,s=n.index,o=n.attributes.position,l=n.attributes.uv,c=n.attributes.uv1,h=n.attributes.normal,f=n.groups,p=n.drawRange;if(s!==null)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let m=f[x],g=a[m.materialIndex],u=Math.max(m.start,p.start),_=Math.min(s.count,Math.min(m.start+m.count,p.start+p.count));for(let d=u,y=_;d<y;d+=3){let M=s.getX(d),b=s.getX(d+1),S=s.getX(d+2);i=cl(this,g,e,r,l,c,h,M,b,S),i&&(i.faceIndex=Math.floor(d/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,p.start),v=Math.min(s.count,p.start+p.count);for(let m=x,g=v;m<g;m+=3){let u=s.getX(m),_=s.getX(m+1),d=s.getX(m+2);i=cl(this,a,e,r,l,c,h,u,_,d),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let m=f[x],g=a[m.materialIndex],u=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let d=u,y=_;d<y;d+=3){let M=d,b=d+1,S=d+2;i=cl(this,g,e,r,l,c,h,M,b,S),i&&(i.faceIndex=Math.floor(d/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=x,g=v;m<g;m+=3){let u=m,_=m+1,d=m+2;i=cl(this,a,e,r,l,c,h,u,_,d),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function ox(e,t,r,i,n,a,s,o){let l;if(t.side===gr?l=i.intersectTriangle(s,a,n,!0,o):l=i.intersectTriangle(n,a,s,t.side===Fn,o),l===null)return null;ll.copy(o),ll.applyMatrix4(e.matrixWorld);let c=r.ray.origin.distanceTo(ll);return c<r.near||c>r.far?null:{distance:c,point:ll.clone(),object:e}}function cl(e,t,r,i,n,a,s,o,l,c){e.getVertexPosition(o,nl),e.getVertexPosition(l,al),e.getVertexPosition(c,sl);let h=ox(e,t,r,i,nl,al,sl,pp);if(h){let f=new X;Wa.getBarycoord(pp,nl,al,sl,f),n&&(h.uv=Wa.getInterpolatedAttribute(n,o,l,c,f,new it)),a&&(h.uv1=Wa.getInterpolatedAttribute(a,o,l,c,f,new it)),s&&(h.normal=Wa.getInterpolatedAttribute(s,o,l,c,f,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new X,materialIndex:0};Wa.getNormal(nl,al,sl,p.normal),h.face=p,h.barycoord=f}return h}var uo=class Sm extends Qt{constructor(t=1,r=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],f=[],p=0,x=0;v("z","y","x",-1,-1,i,r,t,s,a,0),v("z","y","x",1,-1,i,r,-t,s,a,1),v("x","z","y",1,1,t,i,r,n,s,2),v("x","z","y",1,-1,t,i,-r,n,s,3),v("x","y","z",1,-1,t,r,i,n,a,4),v("x","y","z",-1,-1,t,r,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(f,2));function v(m,g,u,_,d,y,M,b,S,E,T){let w=y/S,R=M/E,C=y/2,A=M/2,L=b/2,P=S+1,I=E+1,F=0,D=0,B=new X;for(let G=0;G<I;G++){let q=G*R-A;for(let Z=0;Z<P;Z++){let re=Z*w-C;B[m]=re*_,B[g]=q*d,B[u]=L,c.push(B.x,B.y,B.z),B[m]=0,B[g]=0,B[u]=b>0?1:-1,h.push(B.x,B.y,B.z),f.push(Z/S),f.push(1-G/E),F+=1}}for(let G=0;G<E;G++)for(let q=0;q<S;q++){let Z=p+q+P*G,re=p+q+P*(G+1),he=p+(q+1)+P*(G+1),j=p+(q+1)+P*G;l.push(Z,re,j),l.push(re,he,j),D+=6}o.addGroup(x,D,T),x+=D,p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sm(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ts(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let n=e[r][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=n.clone():Array.isArray(n)?t[r][i]=n.slice():t[r][i]=n}}return t}function zr(e){let t={};for(let r=0;r<e.length;r++){let i=ts(e[r]);for(let n in i)t[n]=i[n]}return t}function lx(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function wm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Lt.workingColorSpace}var cx={clone:ts,merge:zr},ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vr=class extends oa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ux,this.fragmentShader=hx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=lx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let n=this.uniforms[i].value;n&&n.isTexture?t.uniforms[i]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[i]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[i]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[i]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[i]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[i]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[i]={type:"m4",value:n.toArray()}:t.uniforms[i]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}},Tm=class extends Or{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},In=new X,mp=new it,gp=new it,ni=class extends Tm{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hh*2*Math.atan(Math.tan(xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(In.x,In.y).multiplyScalar(-e/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(In.x,In.y).multiplyScalar(-e/In.z)}getViewSize(e,t){return this.getViewBounds(e,mp,gp),t.subVectors(gp,mp)}setViewOffset(e,t,r,i,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xu*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,n=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;n+=a.offsetX*i/o,t-=a.offsetY*r/l,i*=a.width/o,r*=a.height/l}let s=this.filmOffset;s!==0&&(n+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+i,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},za=-90,Oa=1,dx=class extends Or{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ni(za,Oa,e,t);i.layers=this.layers,this.add(i);let n=new ni(za,Oa,e,t);n.layers=this.layers,this.add(n);let a=new ni(za,Oa,e,t);a.layers=this.layers,this.add(a);let s=new ni(za,Oa,e,t);s.layers=this.layers,this.add(s);let o=new ni(za,Oa,e,t);o.layers=this.layers,this.add(o);let l=new ni(za,Oa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,n,a,s,o]=t;for(let l of t)this.remove(l);if(e===Ci)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Cl)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,s,o,l,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,i),e.render(t,n),e.setRenderTarget(r,1,i),e.render(t,a),e.setRenderTarget(r,2,i),e.render(t,s),e.setRenderTarget(r,3,i),e.render(t,o),e.setRenderTarget(r,4,i),e.render(t,l),r.texture.generateMipmaps=v,e.setRenderTarget(r,5,i),e.render(t,c),e.setRenderTarget(h,f,p),e.xr.enabled=x,r.texture.needsPMREMUpdate=!0}},Em=class extends _i{constructor(e=[],t=Ja,r,i,n,a,s,o,l,c){super(e,t,r,i,n,a,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fx=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new Em(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new uo(5,5,5),n=new vr({name:"CubemapFromEquirect",uniforms:ts(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:gr,blending:Dn});n.uniforms.tEquirect.value=t;let a=new Nt(i,n),s=t.minFilter;return t.minFilter===aa&&(t.minFilter=ai),new dx(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,r=!0,i=!0){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,r,i);e.setRenderTarget(n)}},Xa=class extends Or{constructor(){super(),this.isGroup=!0,this.type="Group"}},px={type:"move"},Bu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,n=null,a=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,r),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=c.position.distanceTo(h.position),p=.02,x=.005;l.inputState.pinching&&f>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&n!==null&&(i=n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(px)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Xa;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},Am=class Rm{constructor(t,r=1,i=1e3){this.isFog=!0,this.name="",this.color=new ze(t),this.near=r,this.far=i}clone(){return new Rm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},is=class extends Or{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pi,this.environmentIntensity=1,this.environmentRotation=new Pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},mx=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Bh,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let i=0,n=this.stride;i<n;i++)this.array[e+i]=t.array[r+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fr=new X,vp=class Cm{constructor(t,r,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=r,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let r=0,i=this.data.count;r<i;r++)Fr.fromBufferAttribute(this,r),Fr.applyMatrix4(t),this.setXYZ(r,Fr.x,Fr.y,Fr.z);return this}applyNormalMatrix(t){for(let r=0,i=this.count;r<i;r++)Fr.fromBufferAttribute(this,r),Fr.applyNormalMatrix(t),this.setXYZ(r,Fr.x,Fr.y,Fr.z);return this}transformDirection(t){for(let r=0,i=this.count;r<i;r++)Fr.fromBufferAttribute(this,r),Fr.transformDirection(t),this.setXYZ(r,Fr.x,Fr.y,Fr.z);return this}getComponent(t,r){let i=this.array[t*this.data.stride+this.offset+r];return this.normalized&&(i=Ri(i,this.array)),i}setComponent(t,r,i){return this.normalized&&(i=zt(i,this.array)),this.data.array[t*this.data.stride+this.offset+r]=i,this}setX(t,r){return this.normalized&&(r=zt(r,this.array)),this.data.array[t*this.data.stride+this.offset]=r,this}setY(t,r){return this.normalized&&(r=zt(r,this.array)),this.data.array[t*this.data.stride+this.offset+1]=r,this}setZ(t,r){return this.normalized&&(r=zt(r,this.array)),this.data.array[t*this.data.stride+this.offset+2]=r,this}setW(t,r){return this.normalized&&(r=zt(r,this.array)),this.data.array[t*this.data.stride+this.offset+3]=r,this}getX(t){let r=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(r=Ri(r,this.array)),r}getY(t){let r=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(r=Ri(r,this.array)),r}getZ(t){let r=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(r=Ri(r,this.array)),r}getW(t){let r=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(r=Ri(r,this.array)),r}setXY(t,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(r=zt(r,this.array),i=zt(i,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this}setXYZ(t,r,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(r=zt(r,this.array),i=zt(i,this.array),n=zt(n,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,r,i,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(r=zt(r,this.array),i=zt(i,this.array),n=zt(n,this.array),a=zt(a,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)r.push(this.data.array[n+a])}return new Jt(new this.array.constructor(r),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Cm(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)r.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:r,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Qh=class extends oa{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ba,Js=new X,Ha=new X,Va=new X,Ga=new it,Qs=new it,Lm=new Dt,ul=new X,eo=new X,hl=new X,xp=new it,Hu=new it,_p=new it,Im=class extends Or{constructor(e=new Qh){if(super(),this.isSprite=!0,this.type="Sprite",Ba===void 0){Ba=new Qt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new mx(t,5);Ba.setIndex([0,1,2,0,2,3]),Ba.setAttribute("position",new vp(r,3,0,!1)),Ba.setAttribute("uv",new vp(r,2,3,!1))}this.geometry=Ba,this.material=e,this.center=new it(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ha.setFromMatrixScale(this.matrixWorld),Lm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Va.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ha.multiplyScalar(-Va.z);let r=this.material.rotation,i,n;r!==0&&(n=Math.cos(r),i=Math.sin(r));let a=this.center;dl(ul.set(-.5,-.5,0),Va,a,Ha,i,n),dl(eo.set(.5,-.5,0),Va,a,Ha,i,n),dl(hl.set(.5,.5,0),Va,a,Ha,i,n),xp.set(0,0),Hu.set(1,0),_p.set(1,1);let s=e.ray.intersectTriangle(ul,eo,hl,!1,Js);if(s===null&&(dl(eo.set(-.5,.5,0),Va,a,Ha,i,n),Hu.set(0,1),s=e.ray.intersectTriangle(ul,hl,eo,!1,Js),s===null))return;let o=e.ray.origin.distanceTo(Js);o<e.near||o>e.far||t.push({distance:o,point:Js.clone(),uv:Wa.getInterpolation(Js,ul,eo,hl,xp,Hu,_p,new it),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function dl(e,t,r,i,n,a){Ga.subVectors(e,r).addScalar(.5).multiply(i),n!==void 0?(Qs.x=a*Ga.x-n*Ga.y,Qs.y=n*Ga.x+a*Ga.y):Qs.copy(Ga),e.copy(t),e.x+=Qs.x,e.y+=Qs.y,e.applyMatrix4(Lm)}var Pm=class extends _i{constructor(e=null,t=1,r=1,i,n,a,s,o,l=Zr,c=Zr,h,f){super(null,a,s,o,l,c,i,n,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Vu=new X,gx=new X,vx=new ft,ea=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=Vu.subVectors(r,t).cross(gx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let r=e.delta(Vu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/i;return n<0||n>1?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||vx.getNormalMatrix(e),i=this.coplanarPoint(Vu).applyMatrix4(e),n=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kn=new Ul,xx=new it(.5,.5),fl=new X,ho=class{constructor(e=new ea,t=new ea,r=new ea,i=new ea,n=new ea,a=new ea){this.planes=[e,t,r,i,n,a]}set(e,t,r,i,n,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(i),s[4].copy(n),s[5].copy(a),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ci,r=!1){let i=this.planes,n=e.elements,a=n[0],s=n[1],o=n[2],l=n[3],c=n[4],h=n[5],f=n[6],p=n[7],x=n[8],v=n[9],m=n[10],g=n[11],u=n[12],_=n[13],d=n[14],y=n[15];if(i[0].setComponents(l-a,p-c,g-x,y-u).normalize(),i[1].setComponents(l+a,p+c,g+x,y+u).normalize(),i[2].setComponents(l+s,p+h,g+v,y+_).normalize(),i[3].setComponents(l-s,p-h,g-v,y-_).normalize(),r)i[4].setComponents(o,f,m,d).normalize(),i[5].setComponents(l-o,p-f,g-m,y-d).normalize();else if(i[4].setComponents(l-o,p-f,g-m,y-d).normalize(),t===Ci)i[5].setComponents(l+o,p+f,g+m,y+d).normalize();else if(t===Cl)i[5].setComponents(o,f,m,d).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(e){Kn.center.set(0,0,0);let t=xx.distanceTo(e.center);return Kn.radius=.7071067811865476+t,Kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(fl.x=i.normal.x>0?e.max.x:e.min.x,fl.y=i.normal.y>0?e.max.y:e.min.y,fl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kl=class extends oa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Il=new X,Pl=new X,yp=new Dt,to=new gm,pl=new Ul,Gu=new X,bp=new X,_x=class extends Or{constructor(e=new Qt,t=new kl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[0];for(let i=1,n=t.count;i<n;i++)Il.fromBufferAttribute(t,i-1),Pl.fromBufferAttribute(t,i),r[i]=r[i-1],r[i]+=Il.distanceTo(Pl);e.setAttribute("lineDistance",new Ot(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let r=this.geometry,i=this.matrixWorld,n=e.params.Line.threshold,a=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),pl.copy(r.boundingSphere),pl.applyMatrix4(i),pl.radius+=n,e.ray.intersectsSphere(pl)===!1)return;yp.copy(i).invert(),to.copy(e.ray).applyMatrix4(yp);let s=n/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,c=r.index,h=r.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=f,v=p-1;x<v;x+=l){let m=c.getX(x),g=c.getX(x+1),u=ml(this,e,to,o,m,g,x);u&&t.push(u)}if(this.isLineLoop){let x=c.getX(p-1),v=c.getX(f),m=ml(this,e,to,o,x,v,p-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=f,v=p-1;x<v;x+=l){let m=ml(this,e,to,o,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=ml(this,e,to,o,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,n=r.length;i<n;i++){let a=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function ml(e,t,r,i,n,a,s){let o=e.geometry.attributes.position;if(Il.fromBufferAttribute(o,n),Pl.fromBufferAttribute(o,a),r.distanceSqToSegment(Il,Pl,Gu,bp)>i)return;Gu.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(Gu);if(!(l<t.near||l>t.far))return{distance:l,point:bp.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var Mp=new X,Sp=new X,ed=class extends _x{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[];for(let i=0,n=t.count;i<n;i+=2)Mp.fromBufferAttribute(t,i),Sp.fromBufferAttribute(t,i+1),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+Mp.distanceTo(Sp);e.setAttribute("lineDistance",new Ot(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Nl=class extends _i{constructor(e,t,r=an,i,n,a,s=Zr,o=Zr,l,c=so,h=1){if(c!==so&&c!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,i,n,a,s,o,c,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Dm=class extends _i{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},td=class Um extends Qt{constructor(t=1,r=1,i=1,n=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:i,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),a=Math.floor(a);let h=[],f=[],p=[],x=[],v=0,m=[],g=i/2,u=0;_(),s===!1&&(t>0&&d(!0),r>0&&d(!1)),this.setIndex(h),this.setAttribute("position",new Ot(f,3)),this.setAttribute("normal",new Ot(p,3)),this.setAttribute("uv",new Ot(x,2));function _(){let y=new X,M=new X,b=0,S=(r-t)/i;for(let E=0;E<=a;E++){let T=[],w=E/a,R=w*(r-t)+t;for(let C=0;C<=n;C++){let A=C/n,L=A*l+o,P=Math.sin(L),I=Math.cos(L);M.x=R*P,M.y=-w*i+g,M.z=R*I,f.push(M.x,M.y,M.z),y.set(P,S,I).normalize(),p.push(y.x,y.y,y.z),x.push(A,1-w),T.push(v++)}m.push(T)}for(let E=0;E<n;E++)for(let T=0;T<a;T++){let w=m[T][E],R=m[T+1][E],C=m[T+1][E+1],A=m[T][E+1];(t>0||T!==0)&&(h.push(w,R,A),b+=3),(r>0||T!==a-1)&&(h.push(R,C,A),b+=3)}c.addGroup(u,b,0),u+=b}function d(y){let M=v,b=new it,S=new X,E=0,T=y===!0?t:r,w=y===!0?1:-1;for(let C=1;C<=n;C++)f.push(0,g*w,0),p.push(0,w,0),x.push(.5,.5),v++;let R=v;for(let C=0;C<=n;C++){let A=C/n*l+o,L=Math.cos(A),P=Math.sin(A);S.x=T*P,S.y=g*w,S.z=T*L,f.push(S.x,S.y,S.z),p.push(0,w,0),b.x=L*.5+.5,b.y=P*.5*w+.5,x.push(b.x,b.y),v++}for(let C=0;C<n;C++){let A=M+C,L=R+C;y===!0?h.push(L,L+1,A):h.push(L+1,L,A),E+=3}c.addGroup(u,E,y===!0?1:2),u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Um(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yx=class km extends Qt{constructor(t=[],r=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:r,radius:i,detail:n};let a=[],s=[];o(n),c(i),h(),this.setAttribute("position",new Ot(a,3)),this.setAttribute("normal",new Ot(a.slice(),3)),this.setAttribute("uv",new Ot(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let d=new X,y=new X,M=new X;for(let b=0;b<r.length;b+=3)x(r[b+0],d),x(r[b+1],y),x(r[b+2],M),l(d,y,M,_)}function l(_,d,y,M){let b=M+1,S=[];for(let E=0;E<=b;E++){S[E]=[];let T=_.clone().lerp(y,E/b),w=d.clone().lerp(y,E/b),R=b-E;for(let C=0;C<=R;C++)C===0&&E===b?S[E][C]=T:S[E][C]=T.clone().lerp(w,C/R)}for(let E=0;E<b;E++)for(let T=0;T<2*(b-E)-1;T++){let w=Math.floor(T/2);T%2===0?(p(S[E][w+1]),p(S[E+1][w]),p(S[E][w])):(p(S[E][w+1]),p(S[E+1][w+1]),p(S[E+1][w]))}}function c(_){let d=new X;for(let y=0;y<a.length;y+=3)d.x=a[y+0],d.y=a[y+1],d.z=a[y+2],d.normalize().multiplyScalar(_),a[y+0]=d.x,a[y+1]=d.y,a[y+2]=d.z}function h(){let _=new X;for(let d=0;d<a.length;d+=3){_.x=a[d+0],_.y=a[d+1],_.z=a[d+2];let y=g(_)/2/Math.PI+.5,M=u(_)/Math.PI+.5;s.push(y,1-M)}v(),f()}function f(){for(let _=0;_<s.length;_+=6){let d=s[_+0],y=s[_+2],M=s[_+4],b=Math.max(d,y,M),S=Math.min(d,y,M);b>.9&&S<.1&&(d<.2&&(s[_+0]+=1),y<.2&&(s[_+2]+=1),M<.2&&(s[_+4]+=1))}}function p(_){a.push(_.x,_.y,_.z)}function x(_,d){let y=_*3;d.x=t[y+0],d.y=t[y+1],d.z=t[y+2]}function v(){let _=new X,d=new X,y=new X,M=new X,b=new it,S=new it,E=new it;for(let T=0,w=0;T<a.length;T+=9,w+=6){_.set(a[T+0],a[T+1],a[T+2]),d.set(a[T+3],a[T+4],a[T+5]),y.set(a[T+6],a[T+7],a[T+8]),b.set(s[w+0],s[w+1]),S.set(s[w+2],s[w+3]),E.set(s[w+4],s[w+5]),M.copy(_).add(d).add(y).divideScalar(3);let R=g(M);m(b,w+0,_,R),m(S,w+2,d,R),m(E,w+4,y,R)}}function m(_,d,y,M){M<0&&_.x===1&&(s[d]=_.x-1),y.x===0&&y.z===0&&(s[d]=M/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function u(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new km(t.vertices,t.indices,t.radius,t.details)}},Nm=class Fm extends yx{constructor(t=1,r=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,r),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:r}}static fromJSON(t){return new Fm(t.radius,t.detail)}},yi=class zm extends Qt{constructor(t=1,r=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:n};let a=t/2,s=r/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,f=t/o,p=r/l,x=[],v=[],m=[],g=[];for(let u=0;u<h;u++){let _=u*p-s;for(let d=0;d<c;d++){let y=d*f-a;v.push(y,-_,0),m.push(0,0,1),g.push(d/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let _=0;_<o;_++){let d=_+c*u,y=_+c*(u+1),M=_+1+c*(u+1),b=_+1+c*u;x.push(d,y,b),x.push(y,M,b)}this.setIndex(x),this.setAttribute("position",new Ot(v,3)),this.setAttribute("normal",new Ot(m,3)),this.setAttribute("uv",new Ot(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zm(t.width,t.height,t.widthSegments,t.heightSegments)}},Fl=class Om extends Qt{constructor(t=1,r=32,i=16,n=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:i,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},r=Math.max(3,Math.floor(r)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],f=new X,p=new X,x=[],v=[],m=[],g=[];for(let u=0;u<=i;u++){let _=[],d=u/i,y=0;u===0&&s===0?y=.5/r:u===i&&l===Math.PI&&(y=-.5/r);for(let M=0;M<=r;M++){let b=M/r;f.x=-t*Math.cos(n+b*a)*Math.sin(s+d*o),f.y=t*Math.cos(s+d*o),f.z=t*Math.sin(n+b*a)*Math.sin(s+d*o),v.push(f.x,f.y,f.z),p.copy(f).normalize(),m.push(p.x,p.y,p.z),g.push(b+y,1-d),_.push(c++)}h.push(_)}for(let u=0;u<i;u++)for(let _=0;_<r;_++){let d=h[u][_+1],y=h[u][_],M=h[u+1][_],b=h[u+1][_+1];(u!==0||s>0)&&x.push(d,y,b),(u!==i-1||l<Math.PI)&&x.push(y,M,b)}this.setIndex(x),this.setAttribute("position",new Ot(v,3)),this.setAttribute("normal",new Ot(m,3)),this.setAttribute("uv",new Ot(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Om(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fo=class extends oa{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lm,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pi,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bx=class extends oa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mx=class extends oa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function gl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Sx(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var zl=class{constructor(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],n=t[r-1];r:{e:{let a;t:{i:if(!(e<i)){for(let s=r+2;;){if(i===void 0){if(e<n)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(n=i,i=t[++r],e<i)break e}a=t.length;break t}if(!(e>=n)){let s=t[1];e<s&&(r=2,n=s);for(let o=r-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(i=n,n=t[--r-1],e>=n)break e}a=r,r=0;break t}break r}for(;r<a;){let s=r+a>>>1;e<t[s]?a=s:r=s+1}if(i=t[r],n=t[r-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,n,i)}return this.interpolate_(r,n,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,n=e*i;for(let a=0;a!==i;++a)t[a]=r[n+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wx=class extends zl{constructor(e,t,r,i){super(e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zf,endingEnd:Zf}}intervalChanged_(e,t,r){let i=this.parameterPositions,n=e-2,a=e+1,s=i[n],o=i[a];if(s===void 0)switch(this.getSettings_().endingStart){case Yf:n=e,s=2*t-r;break;case Kf:n=i.length-2,s=t+i[n]-i[n+1];break;default:n=e,s=r}if(o===void 0)switch(this.getSettings_().endingEnd){case Yf:a=e,o=2*r-t;break;case Kf:a=1,o=r+i[1]-i[0];break;default:a=e-1,o=t}let l=(r-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-r),this._offsetPrev=n*c,this._offsetNext=a*c}interpolate_(e,t,r,i){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(r-t)/(i-t),v=x*x,m=v*x,g=-f*m+2*f*v-f*x,u=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*x+1,_=(-1-p)*m+(1.5+p)*v+.5*x,d=p*m-p*v;for(let y=0;y!==s;++y)n[y]=g*a[c+y]+u*a[l+y]+_*a[o+y]+d*a[h+y];return n}},Tx=class extends zl{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(r-t)/(i-t),h=1-c;for(let f=0;f!==s;++f)n[f]=a[l+f]*h+a[o+f]*c;return n}},Ex=class extends zl{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Di=class{constructor(e,t,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=gl(t,this.TimeBufferType),this.values=gl(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:gl(e.times,Array),values:gl(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i)}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new Ex(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Al:t=this.InterpolantFactoryMethodDiscrete;break;case Oh:t=this.InterpolantFactoryMethodLinear;break;case vu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Al;case this.InterpolantFactoryMethodLinear:return Oh;case this.InterpolantFactoryMethodSmooth:return vu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e}return this}trim(e,t){let r=this.times,i=r.length,n=0,a=i-1;for(;n!==i&&r[n]<e;)++n;for(;a!==-1&&r[a]>t;)--a;if(++a,n!==0||a!==i){n>=a&&(a=Math.max(a,1),n=a-1);let s=this.getValueSize();this.times=r.slice(n,a),this.values=this.values.slice(n*s,a*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,n=r.length;n===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==n;s++){let o=r[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,a),e=!1;break}a=o}if(i!==void 0&&Sx(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===vu,n=e.length-1,a=1;for(let s=1;s<n;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(i)o=!0;else{let h=s*r,f=h-r,p=h+r;for(let x=0;x!==r;++x){let v=t[h+x];if(v!==t[f+x]||v!==t[p+x]){o=!0;break}}}if(o){if(s!==a){e[a]=e[s];let h=s*r,f=a*r;for(let p=0;p!==r;++p)t[f+p]=t[h+p]}++a}}if(n>0){e[a]=e[n];for(let s=n*r,o=a*r,l=0;l!==r;++l)t[o+l]=t[s+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,i=new r(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Di.prototype.ValueTypeName="";Di.prototype.TimeBufferType=Float32Array;Di.prototype.ValueBufferType=Float32Array;Di.prototype.DefaultInterpolation=Oh;var po=class extends Di{constructor(e,t,r){super(e,t,r)}};po.prototype.ValueTypeName="bool";po.prototype.ValueBufferType=Array;po.prototype.DefaultInterpolation=Al;po.prototype.InterpolantFactoryMethodLinear=void 0;po.prototype.InterpolantFactoryMethodSmooth=void 0;var Ax=class extends Di{constructor(e,t,r,i){super(e,t,r,i)}};Ax.prototype.ValueTypeName="color";var Rx=class extends Di{constructor(e,t,r,i){super(e,t,r,i)}};Rx.prototype.ValueTypeName="number";var Cx=class extends zl{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=(r-t)/(i-t),l=e*s;for(let c=l+s;l!==c;l+=4)xi.slerpFlat(n,0,a,l-s,a,l,o);return n}},Bm=class extends Di{constructor(e,t,r,i){super(e,t,r,i)}InterpolantFactoryMethodLinear(e){return new Cx(this.times,this.values,this.getValueSize(),e)}};Bm.prototype.ValueTypeName="quaternion";Bm.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Di{constructor(e,t,r){super(e,t,r)}};mo.prototype.ValueTypeName="string";mo.prototype.ValueBufferType=Array;mo.prototype.DefaultInterpolation=Al;mo.prototype.InterpolantFactoryMethodLinear=void 0;mo.prototype.InterpolantFactoryMethodSmooth=void 0;var Lx=class extends Di{constructor(e,t,r,i){super(e,t,r,i)}};Lx.prototype.ValueTypeName="vector";var Ix=class{constructor(e,t,r){let i=this,n=!1,a=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.abortController=new AbortController,this.itemStart=function(c){s++,n===!1&&i.onStart!==void 0&&i.onStart(c,a,s),n=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,s),a===s&&(n=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],x=l[h+1];if(p.global&&(p.lastIndex=0),p.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Px=new Ix,Dx=class{constructor(e){this.manager=e!==void 0?e:Px,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let r=this;return new Promise(function(i,n){r.load(e,i,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Dx.DEFAULT_MATERIAL_NAME="__DEFAULT";var rd=class extends Or{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ol=class extends rd{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Or.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},$u=new Dt,wp=new X,Tp=new X,Hm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Ii,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ho,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,r=this.matrix;wp.setFromMatrixPosition(e.matrixWorld),t.position.copy(wp),Tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tp),t.updateMatrixWorld(),$u.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($u,t.coordinateSystem,t.reversedDepth),t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply($u)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ep=new Dt,ro=new X,Wu=new X,Ux=class extends Hm{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){let r=this.camera,i=this.matrix,n=e.distance||r.far;n!==r.far&&(r.far=n,r.updateProjectionMatrix()),ro.setFromMatrixPosition(e.matrixWorld),r.position.copy(ro),Wu.copy(r.position),Wu.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(Wu),r.updateMatrixWorld(),i.makeTranslation(-ro.x,-ro.y,-ro.z),Ep.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ep,r.coordinateSystem,r.reversedDepth)}},Vm=class extends rd{constructor(e,t,r=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=i,this.shadow=new Ux}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zn=class extends Tm{constructor(e=-1,t=1,r=1,i=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,n=r-e,a=r+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=l*this.view.offsetX,a=n+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(n,a,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kx=class extends Hm{constructor(){super(new zn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ns=class extends rd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Or.DEFAULT_UP),this.updateMatrix(),this.target=new Or,this.shadow=new kx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Nx=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},id="\\[\\]\\.:\\/",Fx=new RegExp("["+id+"]","g"),nd="[^"+id+"]",zx="[^"+id.replace("\\.","")+"]",Ox=/((?:WC+[\/:])*)/.source.replace("WC",nd),Bx=/(WCOD+)?/.source.replace("WCOD",zx),Hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nd),Vx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nd),Gx=new RegExp("^"+Ox+Bx+Hx+Vx+"$"),$x=["material","materials","bones","map"],Wx=class{constructor(e,t,r){let i=r||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=r.length;i!==n;++i)r[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},Kt=class qa{constructor(t,r,i){this.path=r,this.parsedPath=i||qa.parseTrackName(r),this.node=qa.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,i){return t&&t.isAnimationObjectGroup?new qa.Composite(t,r,i):new qa(t,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fx,"")}static parseTrackName(t){let r=Gx.exec(t);if(r===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=i.nodeName.substring(n+1);$x.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(r);if(i!==void 0)return i}if(t.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===r||o.uuid===r)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)t[r++]=i[n]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,i=r.objectName,n=r.propertyName,a=r.propertyIndex;if(t||(t=qa.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=r.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[n];if(s===void 0){let c=r.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=Wx;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mw=new Float32Array(1);function Ap(e,t,r,i){let n=jx(i);switch(r){case nm:return e*t;case sm:return e*t/n.components*n.byteLength;case Zh:return e*t/n.components*n.byteLength;case om:return e*t*2/n.components*n.byteLength;case Yh:return e*t*2/n.components*n.byteLength;case am:return e*t*3/n.components*n.byteLength;case vi:return e*t*4/n.components*n.byteLength;case Kh:return e*t*4/n.components*n.byteLength;case yl:case bl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ml:case Sl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case dh:case ph:return Math.max(e,16)*Math.max(t,8)/4;case hh:case fh:return Math.max(e,8)*Math.max(t,8)/2;case mh:case gh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case _h:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case yh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case bh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Sh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case wh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Th:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ch:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Lh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ph:case Dh:case Uh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case kh:case Nh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Fh:case zh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function jx(e){switch(e){case Ii:case em:return{byteLength:1,components:1};case no:case tm:case co:return{byteLength:2,components:1};case qh:case Xh:return{byteLength:2,components:4};case an:case jh:case rn:return{byteLength:4,components:1};case rm:case im:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Gm(){let e=null,t=!1,r=null,i=null;function n(a,s){r(a,s),i=e.requestAnimationFrame(n)}return{start:function(){t!==!0&&r!==null&&(i=e.requestAnimationFrame(n),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){r=a},setContext:function(a){e=a}}}function qx(e){let t=new WeakMap;function r(o,l){let c=o.array,h=o.usage,f=c.byteLength,p=e.createBuffer();e.bindBuffer(l,p),e.bufferData(l,c,h),o.onUploadCallback();let x;if(c instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=e.HALF_FLOAT:x=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=e.SHORT;else if(c instanceof Uint32Array)x=e.UNSIGNED_INT;else if(c instanceof Int32Array)x=e.INT;else if(c instanceof Int8Array)x=e.BYTE;else if(c instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(e.bindBuffer(c,o),f.length===0)e.bufferSubData(c,0,h);else{f.sort((x,v)=>x.start-v.start);let p=0;for(let x=1;x<f.length;x++){let v=f[p],m=f[x];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,f[p]=m)}f.length=p+1;for(let x=0,v=f.length;x<v;x++){let m=f[x];e.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,r(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:s}}var Xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zx=`#ifdef USE_ALPHAHASH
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
#endif`,Yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e_=`#ifdef USE_AOMAP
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
#endif`,t_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,r_=`#ifdef USE_BATCHING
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
#endif`,i_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,n_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,s_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o_=`#ifdef USE_IRIDESCENCE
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
#endif`,l_=`#ifdef USE_BUMPMAP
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
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,d_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,p_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,m_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,g_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v_=`#define PI 3.141592653589793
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
} // validated`,x_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,__=`vec3 transformedNormal = objectNormal;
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
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,b_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w_="gl_FragColor = linearToOutputTexel( gl_FragColor );",T_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,E_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R_=`#ifdef USE_ENVMAP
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
#endif`,C_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L_=`#ifdef USE_ENVMAP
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
#endif`,I_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,P_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k_=`#ifdef USE_GRADIENTMAP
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
}`,N_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O_=`uniform bool receiveShadow;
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
#endif`,B_=`#ifdef USE_ENVMAP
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
#endif`,H_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,G_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W_=`PhysicalMaterial material;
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
#endif`,j_=`struct PhysicalMaterial {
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
}`,q_=`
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
#endif`,X_=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,t3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i3=`#if defined( USE_POINTS_UV )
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
#endif`,n3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c3=`#ifdef USE_MORPHTARGETS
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
#endif`,u3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g3=`#ifdef USE_NORMALMAP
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
#endif`,v3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,S3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,L3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P3=`float getShadowMask() {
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
}`,D3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U3=`#ifdef USE_SKINNING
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
#endif`,N3=`#ifdef USE_SKINNING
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
#endif`,F3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,B3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H3=`#ifdef USE_TRANSMISSION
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
#endif`,V3=`#ifdef USE_TRANSMISSION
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
#endif`,G3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X3=`uniform sampler2D t2D;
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
}`,Z3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q3=`#include <common>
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
}`,ey=`#if DEPTH_PACKING == 3200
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
}`,ty=`#define DISTANCE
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
}`,ry=`#define DISTANCE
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
}`,iy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ny=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ay=`uniform float scale;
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
}`,sy=`uniform vec3 diffuse;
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
}`,oy=`#include <common>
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
}`,ly=`uniform vec3 diffuse;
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
}`,cy=`#define LAMBERT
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
}`,uy=`#define LAMBERT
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
}`,hy=`#define MATCAP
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
}`,dy=`#define MATCAP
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
}`,fy=`#define NORMAL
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
}`,py=`#define NORMAL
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
}`,my=`#define PHONG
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
}`,gy=`#define PHONG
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
}`,vy=`#define STANDARD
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
}`,xy=`#define STANDARD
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
}`,_y=`#define TOON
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
}`,yy=`#define TOON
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
}`,by=`uniform float size;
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
}`,My=`uniform vec3 diffuse;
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
}`,Sy=`#include <common>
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
}`,wy=`uniform vec3 color;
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
}`,Ty=`uniform float rotation;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:Xx,alphahash_pars_fragment:Zx,alphamap_fragment:Yx,alphamap_pars_fragment:Kx,alphatest_fragment:Jx,alphatest_pars_fragment:Qx,aomap_fragment:e_,aomap_pars_fragment:t_,batching_pars_vertex:r_,batching_vertex:i_,begin_vertex:n_,beginnormal_vertex:a_,bsdfs:s_,iridescence_fragment:o_,bumpmap_pars_fragment:l_,clipping_planes_fragment:c_,clipping_planes_pars_fragment:u_,clipping_planes_pars_vertex:h_,clipping_planes_vertex:d_,color_fragment:f_,color_pars_fragment:p_,color_pars_vertex:m_,color_vertex:g_,common:v_,cube_uv_reflection_fragment:x_,defaultnormal_vertex:__,displacementmap_pars_vertex:y_,displacementmap_vertex:b_,emissivemap_fragment:M_,emissivemap_pars_fragment:S_,colorspace_fragment:w_,colorspace_pars_fragment:T_,envmap_fragment:E_,envmap_common_pars_fragment:A_,envmap_pars_fragment:R_,envmap_pars_vertex:C_,envmap_physical_pars_fragment:B_,envmap_vertex:L_,fog_vertex:I_,fog_pars_vertex:P_,fog_fragment:D_,fog_pars_fragment:U_,gradientmap_pars_fragment:k_,lightmap_pars_fragment:N_,lights_lambert_fragment:F_,lights_lambert_pars_fragment:z_,lights_pars_begin:O_,lights_toon_fragment:H_,lights_toon_pars_fragment:V_,lights_phong_fragment:G_,lights_phong_pars_fragment:$_,lights_physical_fragment:W_,lights_physical_pars_fragment:j_,lights_fragment_begin:q_,lights_fragment_maps:X_,lights_fragment_end:Z_,logdepthbuf_fragment:Y_,logdepthbuf_pars_fragment:K_,logdepthbuf_pars_vertex:J_,logdepthbuf_vertex:Q_,map_fragment:e3,map_pars_fragment:t3,map_particle_fragment:r3,map_particle_pars_fragment:i3,metalnessmap_fragment:n3,metalnessmap_pars_fragment:a3,morphinstance_vertex:s3,morphcolor_vertex:o3,morphnormal_vertex:l3,morphtarget_pars_vertex:c3,morphtarget_vertex:u3,normal_fragment_begin:h3,normal_fragment_maps:d3,normal_pars_fragment:f3,normal_pars_vertex:p3,normal_vertex:m3,normalmap_pars_fragment:g3,clearcoat_normal_fragment_begin:v3,clearcoat_normal_fragment_maps:x3,clearcoat_pars_fragment:_3,iridescence_pars_fragment:y3,opaque_fragment:b3,packing:M3,premultiplied_alpha_fragment:S3,project_vertex:w3,dithering_fragment:T3,dithering_pars_fragment:E3,roughnessmap_fragment:A3,roughnessmap_pars_fragment:R3,shadowmap_pars_fragment:C3,shadowmap_pars_vertex:L3,shadowmap_vertex:I3,shadowmask_pars_fragment:P3,skinbase_vertex:D3,skinning_pars_vertex:U3,skinning_vertex:k3,skinnormal_vertex:N3,specularmap_fragment:F3,specularmap_pars_fragment:z3,tonemapping_fragment:O3,tonemapping_pars_fragment:B3,transmission_fragment:H3,transmission_pars_fragment:V3,uv_pars_fragment:G3,uv_pars_vertex:$3,uv_vertex:W3,worldpos_vertex:j3,background_vert:q3,background_frag:X3,backgroundCube_vert:Z3,backgroundCube_frag:Y3,cube_vert:K3,cube_frag:J3,depth_vert:Q3,depth_frag:ey,distanceRGBA_vert:ty,distanceRGBA_frag:ry,equirect_vert:iy,equirect_frag:ny,linedashed_vert:ay,linedashed_frag:sy,meshbasic_vert:oy,meshbasic_frag:ly,meshlambert_vert:cy,meshlambert_frag:uy,meshmatcap_vert:hy,meshmatcap_frag:dy,meshnormal_vert:fy,meshnormal_frag:py,meshphong_vert:my,meshphong_frag:gy,meshphysical_vert:vy,meshphysical_frag:xy,meshtoon_vert:_y,meshtoon_frag:yy,points_vert:by,points_frag:My,shadow_vert:Sy,shadow_frag:wy,sprite_vert:Ty,sprite_frag:Ey},Fe={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Ai={basic:{uniforms:zr([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:zr([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:zr([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:zr([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:zr([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new ze(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:zr([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:zr([Fe.points,Fe.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:zr([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:zr([Fe.common,Fe.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:zr([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:zr([Fe.sprite,Fe.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:zr([Fe.common,Fe.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:zr([Fe.lights,Fe.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Ai.physical={uniforms:zr([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var vl={r:0,b:0,g:0},Jn=new Pi,Ay=new Dt;function Ry(e,t,r,i,n,a,s){let o=new ze(0),l=a===!0?0:1,c,h,f=null,p=0,x=null;function v(d){let y=d.isScene===!0?d.background:null;return y&&y.isTexture&&(y=(d.backgroundBlurriness>0?r:t).get(y)),y}function m(d){let y=!1,M=v(d);M===null?u(o,l):M&&M.isColor&&(u(M,1),y=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(d,y){let M=v(y);M&&(M.isCubeTexture||M.mapping===Dl)?(h===void 0&&(h=new Nt(new uo(1,1,1),new vr({name:"BackgroundCubeMaterial",uniforms:ts(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Jn.copy(y.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ay.makeRotationFromEuler(Jn)),h.material.toneMapped=Lt.getTransfer(M.colorSpace)!==Ft,(f!==M||p!==M.version||x!==e.toneMapping)&&(h.material.needsUpdate=!0,f=M,p=M.version,x=e.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Nt(new yi(2,2),new vr({name:"BackgroundMaterial",uniforms:ts(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Lt.getTransfer(M.colorSpace)!==Ft,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||p!==M.version||x!==e.toneMapping)&&(c.material.needsUpdate=!0,f=M,p=M.version,x=e.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function u(d,y){d.getRGB(vl,wm(e)),i.buffers.color.setClear(vl.r,vl.g,vl.b,y,s)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(d,y=1){o.set(d),l=y,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,u(o,l)},render:m,addToRenderList:g,dispose:_}}function Cy(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},n=p(null),a=n,s=!1;function o(w,R,C,A,L){let P=!1,I=f(A,C,R);a!==I&&(a=I,c(a.object)),P=x(w,A,C,L),P&&v(w,A,C,L),L!==null&&t.update(L,e.ELEMENT_ARRAY_BUFFER),(P||s)&&(s=!1,y(w,R,C,A),L!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return e.createVertexArray()}function c(w){return e.bindVertexArray(w)}function h(w){return e.deleteVertexArray(w)}function f(w,R,C){let A=C.wireframe===!0,L=i[w.id];L===void 0&&(L={},i[w.id]=L);let P=L[R.id];P===void 0&&(P={},L[R.id]=P);let I=P[A];return I===void 0&&(I=p(l()),P[A]=I),I}function p(w){let R=[],C=[],A=[];for(let L=0;L<r;L++)R[L]=0,C[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:C,attributeDivisors:A,object:w,attributes:{},index:null}}function x(w,R,C,A){let L=a.attributes,P=R.attributes,I=0,F=C.getAttributes();for(let D in F)if(F[D].location>=0){let B=L[D],G=P[D];if(G===void 0&&(D==="instanceMatrix"&&w.instanceMatrix&&(G=w.instanceMatrix),D==="instanceColor"&&w.instanceColor&&(G=w.instanceColor)),B===void 0||B.attribute!==G||G&&B.data!==G.data)return!0;I++}return a.attributesNum!==I||a.index!==A}function v(w,R,C,A){let L={},P=R.attributes,I=0,F=C.getAttributes();for(let D in F)if(F[D].location>=0){let B=P[D];B===void 0&&(D==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),D==="instanceColor"&&w.instanceColor&&(B=w.instanceColor));let G={};G.attribute=B,B&&B.data&&(G.data=B.data),L[D]=G,I++}a.attributes=L,a.attributesNum=I,a.index=A}function m(){let w=a.newAttributes;for(let R=0,C=w.length;R<C;R++)w[R]=0}function g(w){u(w,0)}function u(w,R){let C=a.newAttributes,A=a.enabledAttributes,L=a.attributeDivisors;C[w]=1,A[w]===0&&(e.enableVertexAttribArray(w),A[w]=1),L[w]!==R&&(e.vertexAttribDivisor(w,R),L[w]=R)}function _(){let w=a.newAttributes,R=a.enabledAttributes;for(let C=0,A=R.length;C<A;C++)R[C]!==w[C]&&(e.disableVertexAttribArray(C),R[C]=0)}function d(w,R,C,A,L,P,I){I===!0?e.vertexAttribIPointer(w,R,C,L,P):e.vertexAttribPointer(w,R,C,A,L,P)}function y(w,R,C,A){m();let L=A.attributes,P=C.getAttributes(),I=R.defaultAttributeValues;for(let F in P){let D=P[F];if(D.location>=0){let B=L[F];if(B===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(B=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(B=w.instanceColor)),B!==void 0){let G=B.normalized,q=B.itemSize,Z=t.get(B);if(Z===void 0)continue;let re=Z.buffer,he=Z.type,j=Z.bytesPerElement,ee=he===e.INT||he===e.UNSIGNED_INT||B.gpuType===jh;if(B.isInterleavedBufferAttribute){let ne=B.data,de=ne.stride,J=B.offset;if(ne.isInstancedInterleavedBuffer){for(let ae=0;ae<D.locationSize;ae++)u(D.location+ae,ne.meshPerAttribute);w.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ae=0;ae<D.locationSize;ae++)g(D.location+ae);e.bindBuffer(e.ARRAY_BUFFER,re);for(let ae=0;ae<D.locationSize;ae++)d(D.location+ae,q/D.locationSize,he,G,de*j,(J+q/D.locationSize*ae)*j,ee)}else{if(B.isInstancedBufferAttribute){for(let ne=0;ne<D.locationSize;ne++)u(D.location+ne,B.meshPerAttribute);w.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let ne=0;ne<D.locationSize;ne++)g(D.location+ne);e.bindBuffer(e.ARRAY_BUFFER,re);for(let ne=0;ne<D.locationSize;ne++)d(D.location+ne,q/D.locationSize,he,G,q*j,q/D.locationSize*ne*j,ee)}}else if(I!==void 0){let G=I[F];if(G!==void 0)switch(G.length){case 2:e.vertexAttrib2fv(D.location,G);break;case 3:e.vertexAttrib3fv(D.location,G);break;case 4:e.vertexAttrib4fv(D.location,G);break;default:e.vertexAttrib1fv(D.location,G)}}}}_()}function M(){E();for(let w in i){let R=i[w];for(let C in R){let A=R[C];for(let L in A)h(A[L].object),delete A[L];delete R[C]}delete i[w]}}function b(w){if(i[w.id]===void 0)return;let R=i[w.id];for(let C in R){let A=R[C];for(let L in A)h(A[L].object),delete A[L];delete R[C]}delete i[w.id]}function S(w){for(let R in i){let C=i[R];if(C[w.id]===void 0)continue;let A=C[w.id];for(let L in A)h(A[L].object),delete A[L];delete C[w.id]}}function E(){T(),s=!0,a!==n&&(a=n,c(a.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:m,enableAttribute:g,disableUnusedAttributes:_}}function Ly(e,t,r){let i;function n(c){i=c}function a(c,h){e.drawArrays(i,c,h),r.update(h,i,1)}function s(c,h,f){f!==0&&(e.drawArraysInstanced(i,c,h,f),r.update(h,i,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let p=0;for(let x=0;x<f;x++)p+=h[x];r.update(p,i,1)}function l(c,h,f,p){if(f===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<c.length;v++)s(c[v],h[v],p[v]);else{x.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,f);let v=0;for(let m=0;m<f;m++)v+=h[m]*p[m];r.update(v,i,1)}}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Iy(e,t,r,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=e.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(S){return!(S!==vi&&i.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let E=S===co&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Ii&&i.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==rn&&!E)}function l(S){if(S==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=r.precision!==void 0?r.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=r.logarithmicDepthBuffer===!0,p=r.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),d=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:_,maxVaryings:d,maxFragmentUniforms:y,vertexTextures:M,maxSamples:b}}function Py(e){let t=this,r=null,i=0,n=!1,a=!1,s=new ea,o=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let x=f.length!==0||p||i!==0||n;return n=p,i=f.length,x},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,p){r=h(f,p,0)},this.setState=function(f,p,x){let v=f.clippingPlanes,m=f.clipIntersection,g=f.clipShadows,u=e.get(f);if(!n||v===null||v.length===0||a&&!g)a?h(null):c();else{let _=a?0:i,d=_*4,y=u.clippingState||null;l.value=y,y=h(v,p,d,x);for(let M=0;M!==d;++M)y[M]=r[M];u.clippingState=y,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,x,v){let m=f!==null?f.length:0,g=null;if(m!==0){if(g=l.value,v!==!0||g===null){let u=x+m*4,_=p.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<u)&&(g=new Float32Array(u));for(let d=0,y=x;d!==m;++d,y+=4)s.copy(f[d]).applyMatrix4(_,o),s.normal.toArray(g,y),g[y+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function Dy(e){let t=new WeakMap;function r(s,o){return o===oh?s.mapping=Ja:o===lh&&(s.mapping=Qa),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===oh||o===lh)if(t.has(s)){let l=t.get(s).texture;return r(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new fx(l.height);return c.fromEquirectangularTexture(e,s),t.set(s,c),s.addEventListener("dispose",n),r(c.texture,s.mapping)}else return null}}return s}function n(s){let o=s.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var Za=4,Rp=[.125,.215,.35,.446,.526,.582],ia=20,ju=new zn,Cp=new ze,qu=null,Xu=0,Zu=0,Yu=!1,ta=(1+Math.sqrt(5))/2,$a=1/ta,Lp=[new X(-ta,$a,0),new X(ta,$a,0),new X(-$a,0,ta),new X($a,0,ta),new X(0,ta,-$a),new X(0,ta,$a),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Uy=new X,Ip=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,i=100,n={}){let{size:a=256,position:s=Uy}=n;qu=this._renderer.getRenderTarget(),Xu=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),Yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,r,i,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Up(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qu,Xu,Zu),this._renderer.xr.enabled=Yu,e.scissorTest=!1,xl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ja||e.mapping===Qa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qu=this._renderer.getRenderTarget(),Xu=this._renderer.getActiveCubeFace(),Zu=this._renderer.getActiveMipmapLevel(),Yu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:co,format:vi,colorSpace:es,depthBuffer:!1},i=Pp(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pp(e,t,r);let{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ky(n)),this._blurMaterial=Ny(n,e,t)}return i}_compileMaterial(e){let t=new Nt(this._lodPlanes[0],e);this._renderer.compile(t,ju)}_sceneToCubeUV(e,t,r,i,n){let a=new ni(90,1,t,r),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Cp),l.toneMapping=kn,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null));let f=new ln({name:"PMREM.Background",side:gr,depthWrite:!1,depthTest:!1}),p=new Nt(new uo,f),x=!1,v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,x=!0):(f.color.copy(Cp),x=!0);for(let m=0;m<6;m++){let g=m%3;g===0?(a.up.set(0,s[m],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x+o[m],n.y,n.z)):g===1?(a.up.set(0,0,s[m]),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y+o[m],n.z)):(a.up.set(0,s[m],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y,n.z+o[m]));let u=this._cubeSize;xl(i,g*u,m>2?u:0,u,u),l.setRenderTarget(i),x&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=v}_textureToCubeUV(e,t){let r=this._renderer,i=e.mapping===Ja||e.mapping===Qa;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Up()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dp());let n=i?this._cubemapMaterial:this._equirectMaterial,a=new Nt(this._lodPlanes[0],n),s=n.uniforms;s.envMap.value=e;let o=this._cubeSize;xl(t,0,0,3*o,2*o),r.setRenderTarget(t),r.render(a,ju)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let n=1;n<i;n++){let a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),s=Lp[(i-n-1)%Lp.length];this._blur(e,n-1,n,a,s)}t.autoClear=r}_blur(e,t,r,i,n){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,r,i,"latitudinal",n),this._halfBlur(a,e,r,r,i,"longitudinal",n)}_halfBlur(e,t,r,i,n,a,s){let o=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Nt(this._lodPlanes[i],l),f=l.uniforms,p=this._sizeLods[r]-1,x=isFinite(n)?Math.PI/(2*p):2*Math.PI/(2*ia-1),v=n/x,m=isFinite(n)?1+Math.floor(c*v):ia;m>ia&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ia}`);let g=[],u=0;for(let b=0;b<ia;++b){let S=b/v,E=Math.exp(-S*S/2);g.push(E),b===0?u+=E:b<m&&(u+=2*E)}for(let b=0;b<g.length;b++)g[b]=g[b]/u;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=g,f.latitudinal.value=a==="latitudinal",s&&(f.poleAxis.value=s);let{_lodMax:_}=this;f.dTheta.value=x,f.mipInt.value=_-r;let d=this._sizeLods[i],y=3*d*(i>_-Za?i-_+Za:0),M=4*(this._cubeSize-d);xl(t,y,M,3*d,2*d),o.setRenderTarget(t),o.render(h,ju)}};function ky(e){let t=[],r=[],i=[],n=e,a=e-Za+1+Rp.length;for(let s=0;s<a;s++){let o=Math.pow(2,n);r.push(o);let l=1/o;s>e-Za?l=Rp[s-e+Za-1]:s===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,p=[h,h,f,h,f,f,h,h,f,f,h,f],x=6,v=6,m=3,g=2,u=1,_=new Float32Array(m*v*x),d=new Float32Array(g*v*x),y=new Float32Array(u*v*x);for(let b=0;b<x;b++){let S=b%3*2/3-1,E=b>2?0:-1,T=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];_.set(T,m*v*b),d.set(p,g*v*b);let w=[b,b,b,b,b,b];y.set(w,u*v*b)}let M=new Qt;M.setAttribute("position",new Jt(_,m)),M.setAttribute("uv",new Jt(d,g)),M.setAttribute("faceIndex",new Jt(y,u)),t.push(M),n>Za&&n--}return{lodPlanes:t,sizeLods:r,sigmas:i}}function Pp(e,t,r){let i=new sn(e,t,r);return i.texture.mapping=Dl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xl(e,t,r,i,n){e.viewport.set(t,r,i,n),e.scissor.set(t,r,i,n)}function Ny(e,t,r){let i=new Float32Array(ia),n=new X(0,1,0);return new vr({name:"SphericalGaussianBlur",defines:{n:ia,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:ad(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Dp(){return new vr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ad(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Up(){return new vr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function ad(){return`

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
	`}function Fy(e){let t=new WeakMap,r=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===oh||l===lh,h=l===Ja||l===Qa;if(c||h){let f=t.get(o),p=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return r===null&&(r=new Ip(e)),f=c?r.fromEquirectangular(o,f):r.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let x=o.image;return c&&x&&x.height>0||h&&x&&n(x)?(r===null&&(r=new Ip(e)),f=c?r.fromEquirectangular(o):r.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function s(){t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:s}}function zy(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=e.getExtension(i)}return t[i]=n,n}return{has:function(i){return r(i)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(i){let n=r(i);return n===null&&lo("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function Oy(e,t,r,i){let n={},a=new WeakMap;function s(f){let p=f.target;p.index!==null&&t.remove(p.index);for(let v in p.attributes)t.remove(p.attributes[v]);p.removeEventListener("dispose",s),delete n[p.id];let x=a.get(p);x&&(t.remove(x),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,r.memory.geometries--}function o(f,p){return n[p.id]===!0||(p.addEventListener("dispose",s),n[p.id]=!0,r.memory.geometries++),p}function l(f){let p=f.attributes;for(let x in p)t.update(p[x],e.ARRAY_BUFFER)}function c(f){let p=[],x=f.index,v=f.attributes.position,m=0;if(x!==null){let _=x.array;m=x.version;for(let d=0,y=_.length;d<y;d+=3){let M=_[d+0],b=_[d+1],S=_[d+2];p.push(M,b,b,S,S,M)}}else if(v!==void 0){let _=v.array;m=v.version;for(let d=0,y=_.length/3-1;d<y;d+=3){let M=d+0,b=d+1,S=d+2;p.push(M,b,b,S,S,M)}}else return;let g=new(fm(p)?bm:ym)(p,1);g.version=m;let u=a.get(f);u&&t.remove(u),a.set(f,g)}function h(f){let p=a.get(f);if(p){let x=f.index;x!==null&&p.version<x.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function By(e,t,r){let i;function n(p){i=p}let a,s;function o(p){a=p.type,s=p.bytesPerElement}function l(p,x){e.drawElements(i,x,a,p*s),r.update(x,i,1)}function c(p,x,v){v!==0&&(e.drawElementsInstanced(i,x,a,p*s,v),r.update(x,i,v))}function h(p,x,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,a,p,0,v);let m=0;for(let g=0;g<v;g++)m+=x[g];r.update(m,i,1)}function f(p,x,v,m){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<p.length;u++)c(p[u]/s,x[u],m[u]);else{g.multiDrawElementsInstancedWEBGL(i,x,0,a,p,0,m,0,v);let u=0;for(let _=0;_<v;_++)u+=x[_]*m[_];r.update(u,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Hy(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=o*(a/3);break;case e.LINES:r.lines+=o*(a/2);break;case e.LINE_STRIP:r.lines+=o*(a-1);break;case e.LINE_LOOP:r.lines+=o*a;break;case e.POINTS:r.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:n,update:i}}function Vy(e,t,r){let i=new WeakMap,n=new wt;function a(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==f){let x=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",x)};p!==void 0&&p.texture.dispose();let v=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],d=o.morphAttributes.color||[],y=0;v===!0&&(y=1),m===!0&&(y=2),g===!0&&(y=3);let M=o.attributes.position.count*y,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*f),E=new mm(S,M,b,f);E.type=rn,E.needsUpdate=!0;let T=y*4;for(let w=0;w<f;w++){let R=u[w],C=_[w],A=d[w],L=M*b*4*w;for(let P=0;P<R.count;P++){let I=P*T;v===!0&&(n.fromBufferAttribute(R,P),S[L+I+0]=n.x,S[L+I+1]=n.y,S[L+I+2]=n.z,S[L+I+3]=0),m===!0&&(n.fromBufferAttribute(C,P),S[L+I+4]=n.x,S[L+I+5]=n.y,S[L+I+6]=n.z,S[L+I+7]=0),g===!0&&(n.fromBufferAttribute(A,P),S[L+I+8]=n.x,S[L+I+9]=n.y,S[L+I+10]=n.z,S[L+I+11]=A.itemSize===4?n.w:1)}}p={count:f,texture:E,size:new it(M,b)},i.set(o,p),o.addEventListener("dispose",x)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let x=0;for(let m=0;m<c.length;m++)x+=c[m];let v=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",p.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:a}}function Gy(e,t,r,i){let n=new WeakMap;function a(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(n.get(f)!==c&&(t.update(f),n.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(r.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&r.update(l.instanceColor,e.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;n.get(p)!==c&&(p.update(),n.set(p,c))}return f}function s(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),r.remove(c.instanceMatrix),c.instanceColor!==null&&r.remove(c.instanceColor)}return{update:a,dispose:s}}var $m=new _i,kp=new Nl(1,1),Wm=new mm,jm=new Yv,qm=new Em,Np=[],Fp=[],zp=new Float32Array(16),Op=new Float32Array(9),Bp=new Float32Array(4);function as(e,t,r){let i=e[0];if(i<=0||i>0)return e;let n=t*r,a=Np[n];if(a===void 0&&(a=new Float32Array(n),Np[n]=a),t!==0){i.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=r,e[s].toArray(a,o)}return a}function dr(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function fr(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function Bl(e,t){let r=Fp[t];r===void 0&&(r=new Int32Array(t),Fp[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function $y(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function Wy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(dr(r,t))return;e.uniform2fv(this.addr,t),fr(r,t)}}function jy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(dr(r,t))return;e.uniform3fv(this.addr,t),fr(r,t)}}function qy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(dr(r,t))return;e.uniform4fv(this.addr,t),fr(r,t)}}function Xy(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(dr(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),fr(r,t)}else{if(dr(r,i))return;Bp.set(i),e.uniformMatrix2fv(this.addr,!1,Bp),fr(r,i)}}function Zy(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(dr(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),fr(r,t)}else{if(dr(r,i))return;Op.set(i),e.uniformMatrix3fv(this.addr,!1,Op),fr(r,i)}}function Yy(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(dr(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),fr(r,t)}else{if(dr(r,i))return;zp.set(i),e.uniformMatrix4fv(this.addr,!1,zp),fr(r,i)}}function Ky(e,t){let r=this.cache;r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function Jy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(dr(r,t))return;e.uniform2iv(this.addr,t),fr(r,t)}}function Qy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(dr(r,t))return;e.uniform3iv(this.addr,t),fr(r,t)}}function eb(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(dr(r,t))return;e.uniform4iv(this.addr,t),fr(r,t)}}function tb(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function rb(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(dr(r,t))return;e.uniform2uiv(this.addr,t),fr(r,t)}}function ib(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(dr(r,t))return;e.uniform3uiv(this.addr,t),fr(r,t)}}function nb(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(dr(r,t))return;e.uniform4uiv(this.addr,t),fr(r,t)}}function ab(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n);let a;this.type===e.SAMPLER_2D_SHADOW?(kp.compareFunction=cm,a=kp):a=$m,r.setTexture2D(t||a,n)}function sb(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTexture3D(t||jm,n)}function ob(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTextureCube(t||qm,n)}function lb(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTexture2DArray(t||Wm,n)}function cb(e){switch(e){case 5126:return $y;case 35664:return Wy;case 35665:return jy;case 35666:return qy;case 35674:return Xy;case 35675:return Zy;case 35676:return Yy;case 5124:case 35670:return Ky;case 35667:case 35671:return Jy;case 35668:case 35672:return Qy;case 35669:case 35673:return eb;case 5125:return tb;case 36294:return rb;case 36295:return ib;case 36296:return nb;case 35678:case 36198:case 36298:case 36306:case 35682:return ab;case 35679:case 36299:case 36307:return sb;case 35680:case 36300:case 36308:case 36293:return ob;case 36289:case 36303:case 36311:case 36292:return lb}}function ub(e,t){e.uniform1fv(this.addr,t)}function hb(e,t){let r=as(t,this.size,2);e.uniform2fv(this.addr,r)}function db(e,t){let r=as(t,this.size,3);e.uniform3fv(this.addr,r)}function fb(e,t){let r=as(t,this.size,4);e.uniform4fv(this.addr,r)}function pb(e,t){let r=as(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function mb(e,t){let r=as(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function gb(e,t){let r=as(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function vb(e,t){e.uniform1iv(this.addr,t)}function xb(e,t){e.uniform2iv(this.addr,t)}function _b(e,t){e.uniform3iv(this.addr,t)}function yb(e,t){e.uniform4iv(this.addr,t)}function bb(e,t){e.uniform1uiv(this.addr,t)}function Mb(e,t){e.uniform2uiv(this.addr,t)}function Sb(e,t){e.uniform3uiv(this.addr,t)}function wb(e,t){e.uniform4uiv(this.addr,t)}function Tb(e,t,r){let i=this.cache,n=t.length,a=Bl(r,n);dr(i,a)||(e.uniform1iv(this.addr,a),fr(i,a));for(let s=0;s!==n;++s)r.setTexture2D(t[s]||$m,a[s])}function Eb(e,t,r){let i=this.cache,n=t.length,a=Bl(r,n);dr(i,a)||(e.uniform1iv(this.addr,a),fr(i,a));for(let s=0;s!==n;++s)r.setTexture3D(t[s]||jm,a[s])}function Ab(e,t,r){let i=this.cache,n=t.length,a=Bl(r,n);dr(i,a)||(e.uniform1iv(this.addr,a),fr(i,a));for(let s=0;s!==n;++s)r.setTextureCube(t[s]||qm,a[s])}function Rb(e,t,r){let i=this.cache,n=t.length,a=Bl(r,n);dr(i,a)||(e.uniform1iv(this.addr,a),fr(i,a));for(let s=0;s!==n;++s)r.setTexture2DArray(t[s]||Wm,a[s])}function Cb(e){switch(e){case 5126:return ub;case 35664:return hb;case 35665:return db;case 35666:return fb;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return vb;case 35667:case 35671:return xb;case 35668:case 35672:return _b;case 35669:case 35673:return yb;case 5125:return bb;case 36294:return Mb;case 36295:return Sb;case 36296:return wb;case 35678:case 36198:case 36298:case 36306:case 35682:return Tb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Ab;case 36289:case 36303:case 36311:case 36292:return Rb}}var Lb=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=cb(t.type)}},Ib=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cb(t.type)}},Pb=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let n=0,a=i.length;n!==a;++n){let s=i[n];s.setValue(e,t[s.id],r)}}},Ku=/(\w+)(\])?(\[|\.)?/g;function Hp(e,t){e.seq.push(t),e.map[t.id]=t}function Db(e,t,r){let i=e.name,n=i.length;for(Ku.lastIndex=0;;){let a=Ku.exec(i),s=Ku.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===n){Hp(r,c===void 0?new Lb(o,e,t):new Ib(o,e,t));break}else{let h=r.map[o];h===void 0&&(h=new Pb(o),Hp(r,h)),r=h}}}var El=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<r;++i){let n=e.getActiveUniform(t,i),a=e.getUniformLocation(t,n.name);Db(n,a,this)}}setValue(e,t,r,i){let n=this.map[t];n!==void 0&&n.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let n=0,a=t.length;n!==a;++n){let s=t[n],o=r[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,n=e.length;i!==n;++i){let a=e[i];a.id in t&&r.push(a)}return r}};function Vp(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}var Ub=37297,kb=0;function Nb(e,t){let r=e.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,r.length);for(let s=n;s<a;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${r[s]}`)}return i.join(`
`)}var Gp=new ft;function Fb(e){Lt._getMatrix(Gp,Lt.workingColorSpace,e);let t=`mat3( ${Gp.elements.map(r=>r.toFixed(4))} )`;switch(Lt.getTransfer(e)){case Rl:return[t,"LinearTransferOETF"];case Ft:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function $p(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),n=(e.getShaderInfoLog(t)||"").trim();if(i&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return r.toUpperCase()+`

`+n+`

`+Nb(e.getShaderSource(t),s)}else return n}function zb(e,t){let r=Fb(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( value.rgb * ${r[0]}, value.a ) );`,"}"].join(`
`)}function Ob(e,t){let r;switch(t){case wv:r="Linear";break;case Tv:r="Reinhard";break;case Ev:r="Cineon";break;case Av:r="ACESFilmic";break;case Cv:r="AgX";break;case Lv:r="Neutral";break;case Rv:r="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),r="Linear"}return"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var _l=new X;function Bb(){Lt.getLuminanceCoefficients(_l);let e=_l.x.toFixed(4),t=_l.y.toFixed(4),r=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hb(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function Vb(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function Gb(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let a=e.getActiveAttrib(t,n),s=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),r[s]={type:a.type,location:e.getAttribLocation(t,s),locationSize:o}}return r}function io(e){return e!==""}function Wp(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function jp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var $b=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gh(e){return e.replace($b,jb)}var Wb=new Map;function jb(e,t){let r=vt[t];if(r===void 0){let i=Wb.get(t);if(i!==void 0)r=vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Gh(r)}var qb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qp(e){return e.replace(qb,Xb)}function Xb(e,t,r,i){let n="";for(let a=parseInt(t);a<parseInt(r);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Xp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function Zb(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Jp?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===$h?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===tn&&(t="SHADOWMAP_TYPE_VSM"),t}function Yb(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Ja:case Qa:t="ENVMAP_TYPE_CUBE";break;case Dl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Kb(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===Qa&&(t="ENVMAP_MODE_REFRACTION"),t}function Jb(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Wh:t="ENVMAP_BLENDING_MULTIPLY";break;case Mv:t="ENVMAP_BLENDING_MIX";break;case Sv:t="ENVMAP_BLENDING_ADD";break}return t}function Qb(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let r=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,r),112)),texelHeight:i,maxMip:r}}function eM(e,t,r,i){let n=e.getContext(),a=r.defines,s=r.vertexShader,o=r.fragmentShader,l=Zb(r),c=Yb(r),h=Kb(r),f=Jb(r),p=Qb(r),x=Hb(r),v=Vb(a),m=n.createProgram(),g,u,_=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(g=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v].filter(io).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v].filter(io).join(`
`),u.length>0&&(u+=`
`)):(g=[Xp(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),u=[Xp(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+c:"",r.envMap?"#define "+h:"",r.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor||r.batchingColor?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==kn?"#define TONE_MAPPING":"",r.toneMapping!==kn?vt.tonemapping_pars_fragment:"",r.toneMapping!==kn?Ob("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,zb("linearToOutputTexel",r.outputColorSpace),Bb(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(io).join(`
`)),s=Gh(s),s=Wp(s,r),s=jp(s,r),o=Gh(o),o=Wp(o,r),o=jp(o,r),s=qp(s),o=qp(o),r.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",r.glslVersion===Qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===Qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let d=_+g+s,y=_+u+o,M=Vp(n,n.VERTEX_SHADER,d),b=Vp(n,n.FRAGMENT_SHADER,y);n.attachShader(m,M),n.attachShader(m,b),r.index0AttributeName!==void 0?n.bindAttribLocation(m,0,r.index0AttributeName):r.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function S(R){if(e.debug.checkShaderErrors){let C=n.getProgramInfoLog(m)||"",A=n.getShaderInfoLog(M)||"",L=n.getShaderInfoLog(b)||"",P=C.trim(),I=A.trim(),F=L.trim(),D=!0,B=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(D=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(n,m,M,b);else{let G=$p(n,M,"vertex"),q=$p(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+G+`
`+q)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(I===""||F==="")&&(B=!1);B&&(R.diagnostics={runnable:D,programLog:P,vertexShader:{log:I,prefix:g},fragmentShader:{log:F,prefix:u}})}n.deleteShader(M),n.deleteShader(b),E=new El(n,m),T=Gb(n,m)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let w=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=n.getProgramParameter(m,Ub)),w},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=kb++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}var tM=0,rM=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,r=e.fragmentShader,i=this._getShaderStage(t),n=this._getShaderStage(r),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new iM(e),t.set(e,r)),r}},iM=class{constructor(e){this.id=tM++,this.code=e,this.usedTimes=0}};function nM(e,t,r,i,n,a,s){let o=new xm,l=new rM,c=new Set,h=[],f=n.logarithmicDepthBuffer,p=n.vertexTextures,x=n.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(T){return c.add(T),T===0?"uv":`uv${T}`}function g(T,w,R,C,A){let L=C.fog,P=A.geometry,I=T.isMeshStandardMaterial?C.environment:null,F=(T.isMeshStandardMaterial?r:t).get(T.envMap||I),D=F&&F.mapping===Dl?F.image.height:null,B=v[T.type];T.precision!==null&&(x=n.getMaxPrecision(T.precision),x!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",x,"instead."));let G=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,q=G!==void 0?G.length:0,Z=0;P.morphAttributes.position!==void 0&&(Z=1),P.morphAttributes.normal!==void 0&&(Z=2),P.morphAttributes.color!==void 0&&(Z=3);let re,he,j,ee;if(B){let It=Ai[B];re=It.vertexShader,he=It.fragmentShader}else re=T.vertexShader,he=T.fragmentShader,l.update(T),j=l.getVertexShaderID(T),ee=l.getFragmentShaderID(T);let ne=e.getRenderTarget(),de=e.state.buffers.depth.getReversed(),J=A.isInstancedMesh===!0,ae=A.isBatchedMesh===!0,te=!!T.map,N=!!T.matcap,pe=!!F,we=!!T.aoMap,Be=!!T.lightMap,xe=!!T.bumpMap,qe=!!T.normalMap,Ce=!!T.displacementMap,Se=!!T.emissiveMap,ht=!!T.metalnessMap,Ue=!!T.roughnessMap,bt=T.anisotropy>0,H=T.clearcoat>0,U=T.dispersion>0,Q=T.iridescence>0,oe=T.sheen>0,fe=T.transmission>0,ue=bt&&!!T.anisotropyMap,Te=H&&!!T.clearcoatMap,be=H&&!!T.clearcoatNormalMap,He=H&&!!T.clearcoatRoughnessMap,$e=Q&&!!T.iridescenceMap,_e=Q&&!!T.iridescenceThicknessMap,Pe=oe&&!!T.sheenColorMap,Xe=oe&&!!T.sheenRoughnessMap,Ze=!!T.specularMap,De=!!T.specularColorMap,lt=!!T.specularIntensityMap,W=fe&&!!T.transmissionMap,Le=fe&&!!T.thicknessMap,Ae=!!T.gradientMap,Ye=!!T.alphaMap,ye=T.alphaTest>0,me=!!T.alphaHash,We=!!T.extensions,et=kn;T.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(et=e.toneMapping);let jt={shaderID:B,shaderType:T.type,shaderName:T.name,vertexShader:re,fragmentShader:he,defines:T.defines,customVertexShaderID:j,customFragmentShaderID:ee,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:x,batching:ae,batchingColor:ae&&A._colorsTexture!==null,instancing:J,instancingColor:J&&A.instanceColor!==null,instancingMorph:J&&A.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:es,alphaToCoverage:!!T.alphaToCoverage,map:te,matcap:N,envMap:pe,envMapMode:pe&&F.mapping,envMapCubeUVHeight:D,aoMap:we,lightMap:Be,bumpMap:xe,normalMap:qe,displacementMap:p&&Ce,emissiveMap:Se,normalMapObjectSpace:qe&&T.normalMapType===Uv,normalMapTangentSpace:qe&&T.normalMapType===lm,metalnessMap:ht,roughnessMap:Ue,anisotropy:bt,anisotropyMap:ue,clearcoat:H,clearcoatMap:Te,clearcoatNormalMap:be,clearcoatRoughnessMap:He,dispersion:U,iridescence:Q,iridescenceMap:$e,iridescenceThicknessMap:_e,sheen:oe,sheenColorMap:Pe,sheenRoughnessMap:Xe,specularMap:Ze,specularColorMap:De,specularIntensityMap:lt,transmission:fe,transmissionMap:W,thicknessMap:Le,gradientMap:Ae,opaque:T.transparent===!1&&T.blending===Un&&T.alphaToCoverage===!1,alphaMap:Ye,alphaTest:ye,alphaHash:me,combine:T.combine,mapUv:te&&m(T.map.channel),aoMapUv:we&&m(T.aoMap.channel),lightMapUv:Be&&m(T.lightMap.channel),bumpMapUv:xe&&m(T.bumpMap.channel),normalMapUv:qe&&m(T.normalMap.channel),displacementMapUv:Ce&&m(T.displacementMap.channel),emissiveMapUv:Se&&m(T.emissiveMap.channel),metalnessMapUv:ht&&m(T.metalnessMap.channel),roughnessMapUv:Ue&&m(T.roughnessMap.channel),anisotropyMapUv:ue&&m(T.anisotropyMap.channel),clearcoatMapUv:Te&&m(T.clearcoatMap.channel),clearcoatNormalMapUv:be&&m(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:He&&m(T.clearcoatRoughnessMap.channel),iridescenceMapUv:$e&&m(T.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&m(T.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&m(T.sheenColorMap.channel),sheenRoughnessMapUv:Xe&&m(T.sheenRoughnessMap.channel),specularMapUv:Ze&&m(T.specularMap.channel),specularColorMapUv:De&&m(T.specularColorMap.channel),specularIntensityMapUv:lt&&m(T.specularIntensityMap.channel),transmissionMapUv:W&&m(T.transmissionMap.channel),thicknessMapUv:Le&&m(T.thicknessMap.channel),alphaMapUv:Ye&&m(T.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(qe||bt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(te||Ye),fog:!!L,useFog:T.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:de,skinning:A.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Z,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:T.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:et,decodeVideoTexture:te&&T.map.isVideoTexture===!0&&Lt.getTransfer(T.map.colorSpace)===Ft,decodeVideoTextureEmissive:Se&&T.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(T.emissiveMap.colorSpace)===Ft,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===or,flipSided:T.side===gr,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:We&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&T.extensions.multiDraw===!0||ae)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function u(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let R in T.defines)w.push(R),w.push(T.defines[R]);return T.isRawShaderMaterial===!1&&(_(w,T),d(w,T),w.push(e.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function _(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function d(T,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let w=v[T.type],R;if(w){let C=Ai[w];R=cx.clone(C.uniforms)}else R=T.uniforms;return R}function M(T,w){let R;for(let C=0,A=h.length;C<A;C++){let L=h[C];if(L.cacheKey===w){R=L,++R.usedTimes;break}}return R===void 0&&(R=new eM(e,w,T,a),h.push(R)),R}function b(T){if(--T.usedTimes===0){let w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function S(T){l.remove(T)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:E}}function aM(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function n(s,o,l){e.get(s)[o]=l}function a(){e=new WeakMap}return{has:t,get:r,remove:i,update:n,dispose:a}}function sM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Zp(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Yp(){let e=[],t=0,r=[],i=[],n=[];function a(){t=0,r.length=0,i.length=0,n.length=0}function s(f,p,x,v,m,g){let u=e[t];return u===void 0?(u={id:f.id,object:f,geometry:p,material:x,groupOrder:v,renderOrder:f.renderOrder,z:m,group:g},e[t]=u):(u.id=f.id,u.object=f,u.geometry=p,u.material=x,u.groupOrder=v,u.renderOrder=f.renderOrder,u.z=m,u.group=g),t++,u}function o(f,p,x,v,m,g){let u=s(f,p,x,v,m,g);x.transmission>0?i.push(u):x.transparent===!0?n.push(u):r.push(u)}function l(f,p,x,v,m,g){let u=s(f,p,x,v,m,g);x.transmission>0?i.unshift(u):x.transparent===!0?n.unshift(u):r.unshift(u)}function c(f,p){r.length>1&&r.sort(f||sM),i.length>1&&i.sort(p||Zp),n.length>1&&n.sort(p||Zp)}function h(){for(let f=t,p=e.length;f<p;f++){let x=e[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:r,transmissive:i,transparent:n,init:a,push:o,unshift:l,finish:h,sort:c}}function oM(){let e=new WeakMap;function t(i,n){let a=e.get(i),s;return a===void 0?(s=new Yp,e.set(i,[s])):n>=a.length?(s=new Yp,a.push(s)):s=a[n],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function lM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={direction:new X,color:new ze};break;case"SpotLight":r={position:new X,direction:new X,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new X,color:new ze,distance:0,decay:0};break;case"HemisphereLight":r={direction:new X,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":r={color:new ze,position:new X,halfWidth:new X,halfHeight:new X};break}return e[t.id]=r,r}}}function cM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var uM=0;function hM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function dM(e){let t=new lM,r=cM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);let n=new X,a=new Dt,s=new Dt;function o(c){let h=0,f=0,p=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let x=0,v=0,m=0,g=0,u=0,_=0,d=0,y=0,M=0,b=0,S=0;c.sort(hM);for(let T=0,w=c.length;T<w;T++){let R=c[T],C=R.color,A=R.intensity,L=R.distance,P=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=C.r*A,f+=C.g*A,p+=C.b*A;else if(R.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(R.sh.coefficients[I],A);S++}else if(R.isDirectionalLight){let I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let F=R.shadow,D=r.get(R);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,i.directionalShadow[x]=D,i.directionalShadowMap[x]=P,i.directionalShadowMatrix[x]=R.shadow.matrix,_++}i.directional[x]=I,x++}else if(R.isSpotLight){let I=t.get(R);I.position.setFromMatrixPosition(R.matrixWorld),I.color.copy(C).multiplyScalar(A),I.distance=L,I.coneCos=Math.cos(R.angle),I.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),I.decay=R.decay,i.spot[m]=I;let F=R.shadow;if(R.map&&(i.spotLightMap[M]=R.map,M++,F.updateMatrices(R),R.castShadow&&b++),i.spotLightMatrix[m]=F.matrix,R.castShadow){let D=r.get(R);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,i.spotShadow[m]=D,i.spotShadowMap[m]=P,y++}m++}else if(R.isRectAreaLight){let I=t.get(R);I.color.copy(C).multiplyScalar(A),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),i.rectArea[g]=I,g++}else if(R.isPointLight){let I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),I.distance=R.distance,I.decay=R.decay,R.castShadow){let F=R.shadow,D=r.get(R);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,D.shadowCameraNear=F.camera.near,D.shadowCameraFar=F.camera.far,i.pointShadow[v]=D,i.pointShadowMap[v]=P,i.pointShadowMatrix[v]=R.shadow.matrix,d++}i.point[v]=I,v++}else if(R.isHemisphereLight){let I=t.get(R);I.skyColor.copy(R.color).multiplyScalar(A),I.groundColor.copy(R.groundColor).multiplyScalar(A),i.hemi[u]=I,u++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let E=i.hash;(E.directionalLength!==x||E.pointLength!==v||E.spotLength!==m||E.rectAreaLength!==g||E.hemiLength!==u||E.numDirectionalShadows!==_||E.numPointShadows!==d||E.numSpotShadows!==y||E.numSpotMaps!==M||E.numLightProbes!==S)&&(i.directional.length=x,i.spot.length=m,i.rectArea.length=g,i.point.length=v,i.hemi.length=u,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=d,i.pointShadowMap.length=d,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=d,i.spotLightMatrix.length=y+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=S,E.directionalLength=x,E.pointLength=v,E.spotLength=m,E.rectAreaLength=g,E.hemiLength=u,E.numDirectionalShadows=_,E.numPointShadows=d,E.numSpotShadows=y,E.numSpotMaps=M,E.numLightProbes=S,i.version=uM++)}function l(c,h){let f=0,p=0,x=0,v=0,m=0,g=h.matrixWorldInverse;for(let u=0,_=c.length;u<_;u++){let d=c[u];if(d.isDirectionalLight){let y=i.directional[f];y.direction.setFromMatrixPosition(d.matrixWorld),n.setFromMatrixPosition(d.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),f++}else if(d.isSpotLight){let y=i.spot[x];y.position.setFromMatrixPosition(d.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(d.matrixWorld),n.setFromMatrixPosition(d.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(g),x++}else if(d.isRectAreaLight){let y=i.rectArea[v];y.position.setFromMatrixPosition(d.matrixWorld),y.position.applyMatrix4(g),s.identity(),a.copy(d.matrixWorld),a.premultiply(g),s.extractRotation(a),y.halfWidth.set(d.width*.5,0,0),y.halfHeight.set(0,d.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),v++}else if(d.isPointLight){let y=i.point[p];y.position.setFromMatrixPosition(d.matrixWorld),y.position.applyMatrix4(g),p++}else if(d.isHemisphereLight){let y=i.hemi[m];y.direction.setFromMatrixPosition(d.matrixWorld),y.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Kp(e){let t=new dM(e),r=[],i=[];function n(h){c.camera=h,r.length=0,i.length=0}function a(h){r.push(h)}function s(h){i.push(h)}function o(){t.setup(r)}function l(h){t.setupView(r,h)}let c={lightsArray:r,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function fM(e){let t=new WeakMap;function r(n,a=0){let s=t.get(n),o;return s===void 0?(o=new Kp(e),t.set(n,[o])):a>=s.length?(o=new Kp(e),s.push(o)):o=s[a],o}function i(){t=new WeakMap}return{get:r,dispose:i}}var pM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mM=`uniform sampler2D shadow_pass;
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
}`;function gM(e,t,r){let i=new ho,n=new it,a=new it,s=new wt,o=new bx({depthPacking:Dv}),l=new Mx,c={},h=r.maxTextureSize,f={[Fn]:gr,[gr]:Fn,[or]:or},p=new vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:pM,fragmentShader:mM}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let v=new Qt;v.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Nt(v,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jp;let u=this.type;this.render=function(b,S,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let T=e.getRenderTarget(),w=e.getActiveCubeFace(),R=e.getActiveMipmapLevel(),C=e.state;C.setBlending(Dn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let A=u!==tn&&this.type===tn,L=u===tn&&this.type!==tn;for(let P=0,I=b.length;P<I;P++){let F=b[P],D=F.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;n.copy(D.mapSize);let B=D.getFrameExtents();if(n.multiply(B),a.copy(D.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/B.x),n.x=a.x*B.x,D.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/B.y),n.y=a.y*B.y,D.mapSize.y=a.y)),D.map===null||A===!0||L===!0){let q=this.type!==tn?{minFilter:Zr,magFilter:Zr}:{};D.map!==null&&D.map.dispose(),D.map=new sn(n.x,n.y,q),D.map.texture.name=F.name+".shadowMap",D.camera.updateProjectionMatrix()}e.setRenderTarget(D.map),e.clear();let G=D.getViewportCount();for(let q=0;q<G;q++){let Z=D.getViewport(q);s.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),C.viewport(s),D.updateMatrices(F,q),i=D.getFrustum(),y(S,E,D.camera,F,this.type)}D.isPointLightShadow!==!0&&this.type===tn&&_(D,E),D.needsUpdate=!1}u=this.type,g.needsUpdate=!1,e.setRenderTarget(T,w,R)};function _(b,S){let E=t.update(m);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,x.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new sn(n.x,n.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(S,null,E,p,m,null),x.uniforms.shadow_pass.value=b.mapPass.texture,x.uniforms.resolution.value=b.mapSize,x.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(S,null,E,x,m,null)}function d(b,S,E,T){let w=null,R=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)w=R;else if(w=E.isPointLight===!0?l:o,e.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let C=w.uuid,A=S.uuid,L=c[C];L===void 0&&(L={},c[C]=L);let P=L[A];P===void 0&&(P=w.clone(),L[A]=P,S.addEventListener("dispose",M)),w=P}if(w.visible=S.visible,w.wireframe=S.wireframe,T===tn?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:f[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let C=e.properties.get(w);C.light=E}return w}function y(b,S,E,T,w){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===tn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let C=t.update(b),A=b.material;if(Array.isArray(A)){let L=C.groups;for(let P=0,I=L.length;P<I;P++){let F=L[P],D=A[F.materialIndex];if(D&&D.visible){let B=d(b,D,T,w);b.onBeforeShadow(e,b,S,E,C,B,F),e.renderBufferDirect(E,null,C,B,b,F),b.onAfterShadow(e,b,S,E,C,B,F)}}}else if(A.visible){let L=d(b,A,T,w);b.onBeforeShadow(e,b,S,E,C,L,null),e.renderBufferDirect(E,null,C,L,b,null),b.onAfterShadow(e,b,S,E,C,L,null)}}let R=b.children;for(let C=0,A=R.length;C<A;C++)y(R[C],S,E,T,w)}function M(b){b.target.removeEventListener("dispose",M);for(let S in c){let E=c[S],T=b.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}var vM={[eh]:th,[rh]:ah,[ih]:sh,[Ka]:nh,[th]:eh,[ah]:rh,[sh]:ih,[nh]:Ka};function xM(e,t){function r(){let W=!1,Le=new wt,Ae=null,Ye=new wt(0,0,0,0);return{setMask:function(ye){Ae!==ye&&!W&&(e.colorMask(ye,ye,ye,ye),Ae=ye)},setLocked:function(ye){W=ye},setClear:function(ye,me,We,et,jt){jt===!0&&(ye*=et,me*=et,We*=et),Le.set(ye,me,We,et),Ye.equals(Le)===!1&&(e.clearColor(ye,me,We,et),Ye.copy(Le))},reset:function(){W=!1,Ae=null,Ye.set(-1,0,0,0)}}}function i(){let W=!1,Le=!1,Ae=null,Ye=null,ye=null;return{setReversed:function(me){if(Le!==me){let We=t.get("EXT_clip_control");me?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),Le=me;let et=ye;ye=null,this.setClear(et)}},getReversed:function(){return Le},setTest:function(me){me?ne(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(me){Ae!==me&&!W&&(e.depthMask(me),Ae=me)},setFunc:function(me){if(Le&&(me=vM[me]),Ye!==me){switch(me){case eh:e.depthFunc(e.NEVER);break;case th:e.depthFunc(e.ALWAYS);break;case rh:e.depthFunc(e.LESS);break;case Ka:e.depthFunc(e.LEQUAL);break;case ih:e.depthFunc(e.EQUAL);break;case nh:e.depthFunc(e.GEQUAL);break;case ah:e.depthFunc(e.GREATER);break;case sh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ye=me}},setLocked:function(me){W=me},setClear:function(me){ye!==me&&(Le&&(me=1-me),e.clearDepth(me),ye=me)},reset:function(){W=!1,Ae=null,Ye=null,ye=null,Le=!1}}}function n(){let W=!1,Le=null,Ae=null,Ye=null,ye=null,me=null,We=null,et=null,jt=null;return{setTest:function(It){W||(It?ne(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(It){Le!==It&&!W&&(e.stencilMask(It),Le=It)},setFunc:function(It,Ar,Ur){(Ae!==It||Ye!==Ar||ye!==Ur)&&(e.stencilFunc(It,Ar,Ur),Ae=It,Ye=Ar,ye=Ur)},setOp:function(It,Ar,Ur){(me!==It||We!==Ar||et!==Ur)&&(e.stencilOp(It,Ar,Ur),me=It,We=Ar,et=Ur)},setLocked:function(It){W=It},setClear:function(It){jt!==It&&(e.clearStencil(It),jt=It)},reset:function(){W=!1,Le=null,Ae=null,Ye=null,ye=null,me=null,We=null,et=null,jt=null}}}let a=new r,s=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},f={},p=new WeakMap,x=[],v=null,m=!1,g=null,u=null,_=null,d=null,y=null,M=null,b=null,S=new ze(0,0,0),E=0,T=!1,w=null,R=null,C=null,A=null,L=null,P=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,F=0,D=e.getParameter(e.VERSION);D.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(D)[1]),I=F>=1):D.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),I=F>=2);let B=null,G={},q=e.getParameter(e.SCISSOR_BOX),Z=e.getParameter(e.VIEWPORT),re=new wt().fromArray(q),he=new wt().fromArray(Z);function j(W,Le,Ae,Ye){let ye=new Uint8Array(4),me=e.createTexture();e.bindTexture(W,me),e.texParameteri(W,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(W,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let We=0;We<Ae;We++)W===e.TEXTURE_3D||W===e.TEXTURE_2D_ARRAY?e.texImage3D(Le,0,e.RGBA,1,1,Ye,0,e.RGBA,e.UNSIGNED_BYTE,ye):e.texImage2D(Le+We,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ye);return me}let ee={};ee[e.TEXTURE_2D]=j(e.TEXTURE_2D,e.TEXTURE_2D,1),ee[e.TEXTURE_CUBE_MAP]=j(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[e.TEXTURE_2D_ARRAY]=j(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ee[e.TEXTURE_3D]=j(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ne(e.DEPTH_TEST),s.setFunc(Ka),xe(!1),qe(jf),ne(e.CULL_FACE),we(Dn);function ne(W){h[W]!==!0&&(e.enable(W),h[W]=!0)}function de(W){h[W]!==!1&&(e.disable(W),h[W]=!1)}function J(W,Le){return f[W]!==Le?(e.bindFramebuffer(W,Le),f[W]=Le,W===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=Le),W===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=Le),!0):!1}function ae(W,Le){let Ae=x,Ye=!1;if(W){Ae=p.get(Le),Ae===void 0&&(Ae=[],p.set(Le,Ae));let ye=W.textures;if(Ae.length!==ye.length||Ae[0]!==e.COLOR_ATTACHMENT0){for(let me=0,We=ye.length;me<We;me++)Ae[me]=e.COLOR_ATTACHMENT0+me;Ae.length=ye.length,Ye=!0}}else Ae[0]!==e.BACK&&(Ae[0]=e.BACK,Ye=!0);Ye&&e.drawBuffers(Ae)}function te(W){return v!==W?(e.useProgram(W),v=W,!0):!1}let N={[ra]:e.FUNC_ADD,[av]:e.FUNC_SUBTRACT,[sv]:e.FUNC_REVERSE_SUBTRACT};N[ov]=e.MIN,N[lv]=e.MAX;let pe={[cv]:e.ZERO,[uv]:e.ONE,[hv]:e.SRC_COLOR,[Ju]:e.SRC_ALPHA,[vv]:e.SRC_ALPHA_SATURATE,[mv]:e.DST_COLOR,[fv]:e.DST_ALPHA,[dv]:e.ONE_MINUS_SRC_COLOR,[Qu]:e.ONE_MINUS_SRC_ALPHA,[gv]:e.ONE_MINUS_DST_COLOR,[pv]:e.ONE_MINUS_DST_ALPHA,[xv]:e.CONSTANT_COLOR,[_v]:e.ONE_MINUS_CONSTANT_COLOR,[yv]:e.CONSTANT_ALPHA,[bv]:e.ONE_MINUS_CONSTANT_ALPHA};function we(W,Le,Ae,Ye,ye,me,We,et,jt,It){if(W===Dn){m===!0&&(de(e.BLEND),m=!1);return}if(m===!1&&(ne(e.BLEND),m=!0),W!==nv){if(W!==g||It!==T){if((u!==ra||y!==ra)&&(e.blendEquation(e.FUNC_ADD),u=ra,y=ra),It)switch(W){case Un:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Li:e.blendFunc(e.ONE,e.ONE);break;case qf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Xf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Un:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Li:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case qf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,d=null,M=null,b=null,S.set(0,0,0),E=0,g=W,T=It}return}ye=ye||Le,me=me||Ae,We=We||Ye,(Le!==u||ye!==y)&&(e.blendEquationSeparate(N[Le],N[ye]),u=Le,y=ye),(Ae!==_||Ye!==d||me!==M||We!==b)&&(e.blendFuncSeparate(pe[Ae],pe[Ye],pe[me],pe[We]),_=Ae,d=Ye,M=me,b=We),(et.equals(S)===!1||jt!==E)&&(e.blendColor(et.r,et.g,et.b,jt),S.copy(et),E=jt),g=W,T=!1}function Be(W,Le){W.side===or?de(e.CULL_FACE):ne(e.CULL_FACE);let Ae=W.side===gr;Le&&(Ae=!Ae),xe(Ae),W.blending===Un&&W.transparent===!1?we(Dn):we(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),s.setFunc(W.depthFunc),s.setTest(W.depthTest),s.setMask(W.depthWrite),a.setMask(W.colorWrite);let Ye=W.stencilWrite;o.setTest(Ye),Ye&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Se(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ne(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function xe(W){w!==W&&(W?e.frontFace(e.CW):e.frontFace(e.CCW),w=W)}function qe(W){W!==rv?(ne(e.CULL_FACE),W!==R&&(W===jf?e.cullFace(e.BACK):W===iv?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):de(e.CULL_FACE),R=W}function Ce(W){W!==C&&(I&&e.lineWidth(W),C=W)}function Se(W,Le,Ae){W?(ne(e.POLYGON_OFFSET_FILL),(A!==Le||L!==Ae)&&(e.polygonOffset(Le,Ae),A=Le,L=Ae)):de(e.POLYGON_OFFSET_FILL)}function ht(W){W?ne(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function Ue(W){W===void 0&&(W=e.TEXTURE0+P-1),B!==W&&(e.activeTexture(W),B=W)}function bt(W,Le,Ae){Ae===void 0&&(B===null?Ae=e.TEXTURE0+P-1:Ae=B);let Ye=G[Ae];Ye===void 0&&(Ye={type:void 0,texture:void 0},G[Ae]=Ye),(Ye.type!==W||Ye.texture!==Le)&&(B!==Ae&&(e.activeTexture(Ae),B=Ae),e.bindTexture(W,Le||ee[W]),Ye.type=W,Ye.texture=Le)}function H(){let W=G[B];W!==void 0&&W.type!==void 0&&(e.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function U(){try{e.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Q(){try{e.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function oe(){try{e.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function fe(){try{e.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ue(){try{e.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Te(){try{e.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function be(){try{e.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function He(){try{e.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $e(){try{e.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _e(){try{e.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Pe(W){re.equals(W)===!1&&(e.scissor(W.x,W.y,W.z,W.w),re.copy(W))}function Xe(W){he.equals(W)===!1&&(e.viewport(W.x,W.y,W.z,W.w),he.copy(W))}function Ze(W,Le){let Ae=c.get(Le);Ae===void 0&&(Ae=new WeakMap,c.set(Le,Ae));let Ye=Ae.get(W);Ye===void 0&&(Ye=e.getUniformBlockIndex(Le,W.name),Ae.set(W,Ye))}function De(W,Le){let Ae=c.get(Le).get(W);l.get(Le)!==Ae&&(e.uniformBlockBinding(Le,Ae,W.__bindingPointIndex),l.set(Le,Ae))}function lt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},B=null,G={},f={},p=new WeakMap,x=[],v=null,m=!1,g=null,u=null,_=null,d=null,y=null,M=null,b=null,S=new ze(0,0,0),E=0,T=!1,w=null,R=null,C=null,A=null,L=null,re.set(0,0,e.canvas.width,e.canvas.height),he.set(0,0,e.canvas.width,e.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:ne,disable:de,bindFramebuffer:J,drawBuffers:ae,useProgram:te,setBlending:we,setMaterial:Be,setFlipSided:xe,setCullFace:qe,setLineWidth:Ce,setPolygonOffset:Se,setScissorTest:ht,activeTexture:Ue,bindTexture:bt,unbindTexture:H,compressedTexImage2D:U,compressedTexImage3D:Q,texImage2D:$e,texImage3D:_e,updateUBOMapping:Ze,uniformBlockBinding:De,texStorage2D:be,texStorage3D:He,texSubImage2D:oe,texSubImage3D:fe,compressedTexSubImage2D:ue,compressedTexSubImage3D:Te,scissor:Pe,viewport:Xe,reset:lt}}function _M(e,t,r,i,n,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,f,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(H,U){return x?new OffscreenCanvas(H,U):Ll("canvas")}function m(H,U,Q){let oe=1,fe=bt(H);if((fe.width>Q||fe.height>Q)&&(oe=Q/Math.max(fe.width,fe.height)),oe<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let ue=Math.floor(oe*fe.width),Te=Math.floor(oe*fe.height);f===void 0&&(f=v(ue,Te));let be=U?v(ue,Te):f;return be.width=ue,be.height=Te,be.getContext("2d").drawImage(H,0,0,ue,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+ue+"x"+Te+")."),be}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),H;return H}function g(H){return H.generateMipmaps}function u(H){e.generateMipmap(H)}function _(H){return H.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?e.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function d(H,U,Q,oe,fe=!1){if(H!==null){if(e[H]!==void 0)return e[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let ue=U;if(U===e.RED&&(Q===e.FLOAT&&(ue=e.R32F),Q===e.HALF_FLOAT&&(ue=e.R16F),Q===e.UNSIGNED_BYTE&&(ue=e.R8)),U===e.RED_INTEGER&&(Q===e.UNSIGNED_BYTE&&(ue=e.R8UI),Q===e.UNSIGNED_SHORT&&(ue=e.R16UI),Q===e.UNSIGNED_INT&&(ue=e.R32UI),Q===e.BYTE&&(ue=e.R8I),Q===e.SHORT&&(ue=e.R16I),Q===e.INT&&(ue=e.R32I)),U===e.RG&&(Q===e.FLOAT&&(ue=e.RG32F),Q===e.HALF_FLOAT&&(ue=e.RG16F),Q===e.UNSIGNED_BYTE&&(ue=e.RG8)),U===e.RG_INTEGER&&(Q===e.UNSIGNED_BYTE&&(ue=e.RG8UI),Q===e.UNSIGNED_SHORT&&(ue=e.RG16UI),Q===e.UNSIGNED_INT&&(ue=e.RG32UI),Q===e.BYTE&&(ue=e.RG8I),Q===e.SHORT&&(ue=e.RG16I),Q===e.INT&&(ue=e.RG32I)),U===e.RGB_INTEGER&&(Q===e.UNSIGNED_BYTE&&(ue=e.RGB8UI),Q===e.UNSIGNED_SHORT&&(ue=e.RGB16UI),Q===e.UNSIGNED_INT&&(ue=e.RGB32UI),Q===e.BYTE&&(ue=e.RGB8I),Q===e.SHORT&&(ue=e.RGB16I),Q===e.INT&&(ue=e.RGB32I)),U===e.RGBA_INTEGER&&(Q===e.UNSIGNED_BYTE&&(ue=e.RGBA8UI),Q===e.UNSIGNED_SHORT&&(ue=e.RGBA16UI),Q===e.UNSIGNED_INT&&(ue=e.RGBA32UI),Q===e.BYTE&&(ue=e.RGBA8I),Q===e.SHORT&&(ue=e.RGBA16I),Q===e.INT&&(ue=e.RGBA32I)),U===e.RGB&&(Q===e.UNSIGNED_INT_5_9_9_9_REV&&(ue=e.RGB9_E5),Q===e.UNSIGNED_INT_10F_11F_11F_REV&&(ue=e.R11F_G11F_B10F)),U===e.RGBA){let Te=fe?Rl:Lt.getTransfer(oe);Q===e.FLOAT&&(ue=e.RGBA32F),Q===e.HALF_FLOAT&&(ue=e.RGBA16F),Q===e.UNSIGNED_BYTE&&(ue=Te===Ft?e.SRGB8_ALPHA8:e.RGBA8),Q===e.UNSIGNED_SHORT_4_4_4_4&&(ue=e.RGBA4),Q===e.UNSIGNED_SHORT_5_5_5_1&&(ue=e.RGB5_A1)}return(ue===e.R16F||ue===e.R32F||ue===e.RG16F||ue===e.RG32F||ue===e.RGBA16F||ue===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ue}function y(H,U){let Q;return H?U===null||U===an||U===ao?Q=e.DEPTH24_STENCIL8:U===rn?Q=e.DEPTH32F_STENCIL8:U===no&&(Q=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===an||U===ao?Q=e.DEPTH_COMPONENT24:U===rn?Q=e.DEPTH_COMPONENT32F:U===no&&(Q=e.DEPTH_COMPONENT16),Q}function M(H,U){return g(H)===!0||H.isFramebufferTexture&&H.minFilter!==Zr&&H.minFilter!==ai?Math.log2(Math.max(U.width,U.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?U.mipmaps.length:1}function b(H){let U=H.target;U.removeEventListener("dispose",b),E(U),U.isVideoTexture&&h.delete(U)}function S(H){let U=H.target;U.removeEventListener("dispose",S),w(U)}function E(H){let U=i.get(H);if(U.__webglInit===void 0)return;let Q=H.source,oe=p.get(Q);if(oe){let fe=oe[U.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&T(H),Object.keys(oe).length===0&&p.delete(Q)}i.remove(H)}function T(H){let U=i.get(H);e.deleteTexture(U.__webglTexture);let Q=H.source,oe=p.get(Q);delete oe[U.__cacheKey],s.memory.textures--}function w(H){let U=i.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),i.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(U.__webglFramebuffer[oe]))for(let fe=0;fe<U.__webglFramebuffer[oe].length;fe++)e.deleteFramebuffer(U.__webglFramebuffer[oe][fe]);else e.deleteFramebuffer(U.__webglFramebuffer[oe]);U.__webglDepthbuffer&&e.deleteRenderbuffer(U.__webglDepthbuffer[oe])}else{if(Array.isArray(U.__webglFramebuffer))for(let oe=0;oe<U.__webglFramebuffer.length;oe++)e.deleteFramebuffer(U.__webglFramebuffer[oe]);else e.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&e.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&e.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let oe=0;oe<U.__webglColorRenderbuffer.length;oe++)U.__webglColorRenderbuffer[oe]&&e.deleteRenderbuffer(U.__webglColorRenderbuffer[oe]);U.__webglDepthRenderbuffer&&e.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let Q=H.textures;for(let oe=0,fe=Q.length;oe<fe;oe++){let ue=i.get(Q[oe]);ue.__webglTexture&&(e.deleteTexture(ue.__webglTexture),s.memory.textures--),i.remove(Q[oe])}i.remove(H)}let R=0;function C(){R=0}function A(){let H=R;return H>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+n.maxTextures),R+=1,H}function L(H){let U=[];return U.push(H.wrapS),U.push(H.wrapT),U.push(H.wrapR||0),U.push(H.magFilter),U.push(H.minFilter),U.push(H.anisotropy),U.push(H.internalFormat),U.push(H.format),U.push(H.type),U.push(H.generateMipmaps),U.push(H.premultiplyAlpha),U.push(H.flipY),U.push(H.unpackAlignment),U.push(H.colorSpace),U.join()}function P(H,U){let Q=i.get(H);if(H.isVideoTexture&&ht(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&Q.__version!==H.version){let oe=H.image;if(oe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(Q,H,U);return}}else H.isExternalTexture&&(Q.__webglTexture=H.sourceTexture?H.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,Q.__webglTexture,e.TEXTURE0+U)}function I(H,U){let Q=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&Q.__version!==H.version){ee(Q,H,U);return}r.bindTexture(e.TEXTURE_2D_ARRAY,Q.__webglTexture,e.TEXTURE0+U)}function F(H,U){let Q=i.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&Q.__version!==H.version){ee(Q,H,U);return}r.bindTexture(e.TEXTURE_3D,Q.__webglTexture,e.TEXTURE0+U)}function D(H,U){let Q=i.get(H);if(H.version>0&&Q.__version!==H.version){ne(Q,H,U);return}r.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture,e.TEXTURE0+U)}let B={[ch]:e.REPEAT,[na]:e.CLAMP_TO_EDGE,[uh]:e.MIRRORED_REPEAT},G={[Zr]:e.NEAREST,[Iv]:e.NEAREST_MIPMAP_NEAREST,[qo]:e.NEAREST_MIPMAP_LINEAR,[ai]:e.LINEAR,[gu]:e.LINEAR_MIPMAP_NEAREST,[aa]:e.LINEAR_MIPMAP_LINEAR},q={[kv]:e.NEVER,[Hv]:e.ALWAYS,[Nv]:e.LESS,[cm]:e.LEQUAL,[Fv]:e.EQUAL,[Bv]:e.GEQUAL,[zv]:e.GREATER,[Ov]:e.NOTEQUAL};function Z(H,U){if(U.type===rn&&t.has("OES_texture_float_linear")===!1&&(U.magFilter===ai||U.magFilter===gu||U.magFilter===qo||U.magFilter===aa||U.minFilter===ai||U.minFilter===gu||U.minFilter===qo||U.minFilter===aa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(H,e.TEXTURE_WRAP_S,B[U.wrapS]),e.texParameteri(H,e.TEXTURE_WRAP_T,B[U.wrapT]),(H===e.TEXTURE_3D||H===e.TEXTURE_2D_ARRAY)&&e.texParameteri(H,e.TEXTURE_WRAP_R,B[U.wrapR]),e.texParameteri(H,e.TEXTURE_MAG_FILTER,G[U.magFilter]),e.texParameteri(H,e.TEXTURE_MIN_FILTER,G[U.minFilter]),U.compareFunction&&(e.texParameteri(H,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(H,e.TEXTURE_COMPARE_FUNC,q[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===Zr||U.minFilter!==qo&&U.minFilter!==aa||U.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||i.get(U).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(H,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,n.getMaxAnisotropy())),i.get(U).__currentAnisotropy=U.anisotropy}}}function re(H,U){let Q=!1;H.__webglInit===void 0&&(H.__webglInit=!0,U.addEventListener("dispose",b));let oe=U.source,fe=p.get(oe);fe===void 0&&(fe={},p.set(oe,fe));let ue=L(U);if(ue!==H.__cacheKey){fe[ue]===void 0&&(fe[ue]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,Q=!0),fe[ue].usedTimes++;let Te=fe[H.__cacheKey];Te!==void 0&&(fe[H.__cacheKey].usedTimes--,Te.usedTimes===0&&T(U)),H.__cacheKey=ue,H.__webglTexture=fe[ue].texture}return Q}function he(H,U,Q){return Math.floor(Math.floor(H/Q)/U)}function j(H,U,Q,oe){let fe=H.updateRanges;if(fe.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,U.width,U.height,Q,oe,U.data);else{fe.sort(($e,_e)=>$e.start-_e.start);let ue=0;for(let $e=1;$e<fe.length;$e++){let _e=fe[ue],Pe=fe[$e],Xe=_e.start+_e.count,Ze=he(Pe.start,U.width,4),De=he(_e.start,U.width,4);Pe.start<=Xe+1&&Ze===De&&he(Pe.start+Pe.count-1,U.width,4)===Ze?_e.count=Math.max(_e.count,Pe.start+Pe.count-_e.start):(++ue,fe[ue]=Pe)}fe.length=ue+1;let Te=e.getParameter(e.UNPACK_ROW_LENGTH),be=e.getParameter(e.UNPACK_SKIP_PIXELS),He=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,U.width);for(let $e=0,_e=fe.length;$e<_e;$e++){let Pe=fe[$e],Xe=Math.floor(Pe.start/4),Ze=Math.ceil(Pe.count/4),De=Xe%U.width,lt=Math.floor(Xe/U.width),W=Ze;e.pixelStorei(e.UNPACK_SKIP_PIXELS,De),e.pixelStorei(e.UNPACK_SKIP_ROWS,lt),r.texSubImage2D(e.TEXTURE_2D,0,De,lt,W,1,Q,oe,U.data)}H.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,Te),e.pixelStorei(e.UNPACK_SKIP_PIXELS,be),e.pixelStorei(e.UNPACK_SKIP_ROWS,He)}}function ee(H,U,Q){let oe=e.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(oe=e.TEXTURE_2D_ARRAY),U.isData3DTexture&&(oe=e.TEXTURE_3D);let fe=re(H,U),ue=U.source;r.bindTexture(oe,H.__webglTexture,e.TEXTURE0+Q);let Te=i.get(ue);if(ue.version!==Te.__version||fe===!0){r.activeTexture(e.TEXTURE0+Q);let be=Lt.getPrimaries(Lt.workingColorSpace),He=U.colorSpace===Pn?null:Lt.getPrimaries(U.colorSpace),$e=U.colorSpace===Pn||be===He?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,U.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let _e=m(U.image,!1,n.maxTextureSize);_e=Ue(U,_e);let Pe=a.convert(U.format,U.colorSpace),Xe=a.convert(U.type),Ze=d(U.internalFormat,Pe,Xe,U.colorSpace,U.isVideoTexture);Z(oe,U);let De,lt=U.mipmaps,W=U.isVideoTexture!==!0,Le=Te.__version===void 0||fe===!0,Ae=ue.dataReady,Ye=M(U,_e);if(U.isDepthTexture)Ze=y(U.format===oo,U.type),Le&&(W?r.texStorage2D(e.TEXTURE_2D,1,Ze,_e.width,_e.height):r.texImage2D(e.TEXTURE_2D,0,Ze,_e.width,_e.height,0,Pe,Xe,null));else if(U.isDataTexture)if(lt.length>0){W&&Le&&r.texStorage2D(e.TEXTURE_2D,Ye,Ze,lt[0].width,lt[0].height);for(let ye=0,me=lt.length;ye<me;ye++)De=lt[ye],W?Ae&&r.texSubImage2D(e.TEXTURE_2D,ye,0,0,De.width,De.height,Pe,Xe,De.data):r.texImage2D(e.TEXTURE_2D,ye,Ze,De.width,De.height,0,Pe,Xe,De.data);U.generateMipmaps=!1}else W?(Le&&r.texStorage2D(e.TEXTURE_2D,Ye,Ze,_e.width,_e.height),Ae&&j(U,_e,Pe,Xe)):r.texImage2D(e.TEXTURE_2D,0,Ze,_e.width,_e.height,0,Pe,Xe,_e.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){W&&Le&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,Ze,lt[0].width,lt[0].height,_e.depth);for(let ye=0,me=lt.length;ye<me;ye++)if(De=lt[ye],U.format!==vi)if(Pe!==null)if(W){if(Ae)if(U.layerUpdates.size>0){let We=Ap(De.width,De.height,U.format,U.type);for(let et of U.layerUpdates){let jt=De.data.subarray(et*We/De.data.BYTES_PER_ELEMENT,(et+1)*We/De.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ye,0,0,et,De.width,De.height,1,Pe,jt)}U.clearLayerUpdates()}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ye,0,0,0,De.width,De.height,_e.depth,Pe,De.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ye,Ze,De.width,De.height,_e.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?Ae&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,ye,0,0,0,De.width,De.height,_e.depth,Pe,Xe,De.data):r.texImage3D(e.TEXTURE_2D_ARRAY,ye,Ze,De.width,De.height,_e.depth,0,Pe,Xe,De.data)}else{W&&Le&&r.texStorage2D(e.TEXTURE_2D,Ye,Ze,lt[0].width,lt[0].height);for(let ye=0,me=lt.length;ye<me;ye++)De=lt[ye],U.format!==vi?Pe!==null?W?Ae&&r.compressedTexSubImage2D(e.TEXTURE_2D,ye,0,0,De.width,De.height,Pe,De.data):r.compressedTexImage2D(e.TEXTURE_2D,ye,Ze,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?Ae&&r.texSubImage2D(e.TEXTURE_2D,ye,0,0,De.width,De.height,Pe,Xe,De.data):r.texImage2D(e.TEXTURE_2D,ye,Ze,De.width,De.height,0,Pe,Xe,De.data)}else if(U.isDataArrayTexture)if(W){if(Le&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,Ze,_e.width,_e.height,_e.depth),Ae)if(U.layerUpdates.size>0){let ye=Ap(_e.width,_e.height,U.format,U.type);for(let me of U.layerUpdates){let We=_e.data.subarray(me*ye/_e.data.BYTES_PER_ELEMENT,(me+1)*ye/_e.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,me,_e.width,_e.height,1,Pe,Xe,We)}U.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Pe,Xe,_e.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,Ze,_e.width,_e.height,_e.depth,0,Pe,Xe,_e.data);else if(U.isData3DTexture)W?(Le&&r.texStorage3D(e.TEXTURE_3D,Ye,Ze,_e.width,_e.height,_e.depth),Ae&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Pe,Xe,_e.data)):r.texImage3D(e.TEXTURE_3D,0,Ze,_e.width,_e.height,_e.depth,0,Pe,Xe,_e.data);else if(U.isFramebufferTexture){if(Le)if(W)r.texStorage2D(e.TEXTURE_2D,Ye,Ze,_e.width,_e.height);else{let ye=_e.width,me=_e.height;for(let We=0;We<Ye;We++)r.texImage2D(e.TEXTURE_2D,We,Ze,ye,me,0,Pe,Xe,null),ye>>=1,me>>=1}}else if(lt.length>0){if(W&&Le){let ye=bt(lt[0]);r.texStorage2D(e.TEXTURE_2D,Ye,Ze,ye.width,ye.height)}for(let ye=0,me=lt.length;ye<me;ye++)De=lt[ye],W?Ae&&r.texSubImage2D(e.TEXTURE_2D,ye,0,0,Pe,Xe,De):r.texImage2D(e.TEXTURE_2D,ye,Ze,Pe,Xe,De);U.generateMipmaps=!1}else if(W){if(Le){let ye=bt(_e);r.texStorage2D(e.TEXTURE_2D,Ye,Ze,ye.width,ye.height)}Ae&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,Pe,Xe,_e)}else r.texImage2D(e.TEXTURE_2D,0,Ze,Pe,Xe,_e);g(U)&&u(oe),Te.__version=ue.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function ne(H,U,Q){if(U.image.length!==6)return;let oe=re(H,U),fe=U.source;r.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+Q);let ue=i.get(fe);if(fe.version!==ue.__version||oe===!0){r.activeTexture(e.TEXTURE0+Q);let Te=Lt.getPrimaries(Lt.workingColorSpace),be=U.colorSpace===Pn?null:Lt.getPrimaries(U.colorSpace),He=U.colorSpace===Pn||Te===be?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,U.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let $e=U.isCompressedTexture||U.image[0].isCompressedTexture,_e=U.image[0]&&U.image[0].isDataTexture,Pe=[];for(let me=0;me<6;me++)!$e&&!_e?Pe[me]=m(U.image[me],!0,n.maxCubemapSize):Pe[me]=_e?U.image[me].image:U.image[me],Pe[me]=Ue(U,Pe[me]);let Xe=Pe[0],Ze=a.convert(U.format,U.colorSpace),De=a.convert(U.type),lt=d(U.internalFormat,Ze,De,U.colorSpace),W=U.isVideoTexture!==!0,Le=ue.__version===void 0||oe===!0,Ae=fe.dataReady,Ye=M(U,Xe);Z(e.TEXTURE_CUBE_MAP,U);let ye;if($e){W&&Le&&r.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,lt,Xe.width,Xe.height);for(let me=0;me<6;me++){ye=Pe[me].mipmaps;for(let We=0;We<ye.length;We++){let et=ye[We];U.format!==vi?Ze!==null?W?Ae&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,0,0,et.width,et.height,Ze,et.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,lt,et.width,et.height,0,et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?Ae&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,0,0,et.width,et.height,Ze,De,et.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,lt,et.width,et.height,0,Ze,De,et.data)}}}else{if(ye=U.mipmaps,W&&Le){ye.length>0&&Ye++;let me=bt(Pe[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,lt,me.width,me.height)}for(let me=0;me<6;me++)if(_e){W?Ae&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Pe[me].width,Pe[me].height,Ze,De,Pe[me].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,lt,Pe[me].width,Pe[me].height,0,Ze,De,Pe[me].data);for(let We=0;We<ye.length;We++){let et=ye[We].image[me].image;W?Ae&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,0,0,et.width,et.height,Ze,De,et.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,lt,et.width,et.height,0,Ze,De,et.data)}}else{W?Ae&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,Ze,De,Pe[me]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,lt,Ze,De,Pe[me]);for(let We=0;We<ye.length;We++){let et=ye[We];W?Ae&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,0,0,Ze,De,et.image[me]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,lt,Ze,De,et.image[me])}}}g(U)&&u(e.TEXTURE_CUBE_MAP),ue.__version=fe.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function de(H,U,Q,oe,fe,ue){let Te=a.convert(Q.format,Q.colorSpace),be=a.convert(Q.type),He=d(Q.internalFormat,Te,be,Q.colorSpace),$e=i.get(U),_e=i.get(Q);if(_e.__renderTarget=U,!$e.__hasExternalTextures){let Pe=Math.max(1,U.width>>ue),Xe=Math.max(1,U.height>>ue);fe===e.TEXTURE_3D||fe===e.TEXTURE_2D_ARRAY?r.texImage3D(fe,ue,He,Pe,Xe,U.depth,0,Te,be,null):r.texImage2D(fe,ue,He,Pe,Xe,0,Te,be,null)}r.bindFramebuffer(e.FRAMEBUFFER,H),Se(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,oe,fe,_e.__webglTexture,0,Ce(U)):(fe===e.TEXTURE_2D||fe>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,oe,fe,_e.__webglTexture,ue),r.bindFramebuffer(e.FRAMEBUFFER,null)}function J(H,U,Q){if(e.bindRenderbuffer(e.RENDERBUFFER,H),U.depthBuffer){let oe=U.depthTexture,fe=oe&&oe.isDepthTexture?oe.type:null,ue=y(U.stencilBuffer,fe),Te=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=Ce(U);Se(U)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be,ue,U.width,U.height):Q?e.renderbufferStorageMultisample(e.RENDERBUFFER,be,ue,U.width,U.height):e.renderbufferStorage(e.RENDERBUFFER,ue,U.width,U.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Te,e.RENDERBUFFER,H)}else{let oe=U.textures;for(let fe=0;fe<oe.length;fe++){let ue=oe[fe],Te=a.convert(ue.format,ue.colorSpace),be=a.convert(ue.type),He=d(ue.internalFormat,Te,be,ue.colorSpace),$e=Ce(U);Q&&Se(U)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,$e,He,U.width,U.height):Se(U)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,$e,He,U.width,U.height):e.renderbufferStorage(e.RENDERBUFFER,He,U.width,U.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ae(H,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(r.bindFramebuffer(e.FRAMEBUFFER,H),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(U.depthTexture);Q.__renderTarget=U,(!Q.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),P(U.depthTexture,0);let oe=Q.__webglTexture,fe=Ce(U);if(U.depthTexture.format===so)Se(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,oe,0,fe):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,oe,0);else if(U.depthTexture.format===oo)Se(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,oe,0,fe):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function te(H){let U=i.get(H),Q=H.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==H.depthTexture){let oe=H.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),oe){let fe=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,oe.removeEventListener("dispose",fe)};oe.addEventListener("dispose",fe),U.__depthDisposeCallback=fe}U.__boundDepthTexture=oe}if(H.depthTexture&&!U.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");let oe=H.texture.mipmaps;oe&&oe.length>0?ae(U.__webglFramebuffer[0],H):ae(U.__webglFramebuffer,H)}else if(Q){U.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(r.bindFramebuffer(e.FRAMEBUFFER,U.__webglFramebuffer[oe]),U.__webglDepthbuffer[oe]===void 0)U.__webglDepthbuffer[oe]=e.createRenderbuffer(),J(U.__webglDepthbuffer[oe],H,!1);else{let fe=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=U.__webglDepthbuffer[oe];e.bindRenderbuffer(e.RENDERBUFFER,ue),e.framebufferRenderbuffer(e.FRAMEBUFFER,fe,e.RENDERBUFFER,ue)}}else{let oe=H.texture.mipmaps;if(oe&&oe.length>0?r.bindFramebuffer(e.FRAMEBUFFER,U.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=e.createRenderbuffer(),J(U.__webglDepthbuffer,H,!1);else{let fe=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=U.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ue),e.framebufferRenderbuffer(e.FRAMEBUFFER,fe,e.RENDERBUFFER,ue)}}r.bindFramebuffer(e.FRAMEBUFFER,null)}function N(H,U,Q){let oe=i.get(H);U!==void 0&&de(oe.__webglFramebuffer,H,H.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Q!==void 0&&te(H)}function pe(H){let U=H.texture,Q=i.get(H),oe=i.get(U);H.addEventListener("dispose",S);let fe=H.textures,ue=H.isWebGLCubeRenderTarget===!0,Te=fe.length>1;if(Te||(oe.__webglTexture===void 0&&(oe.__webglTexture=e.createTexture()),oe.__version=U.version,s.memory.textures++),ue){Q.__webglFramebuffer=[];for(let be=0;be<6;be++)if(U.mipmaps&&U.mipmaps.length>0){Q.__webglFramebuffer[be]=[];for(let He=0;He<U.mipmaps.length;He++)Q.__webglFramebuffer[be][He]=e.createFramebuffer()}else Q.__webglFramebuffer[be]=e.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){Q.__webglFramebuffer=[];for(let be=0;be<U.mipmaps.length;be++)Q.__webglFramebuffer[be]=e.createFramebuffer()}else Q.__webglFramebuffer=e.createFramebuffer();if(Te)for(let be=0,He=fe.length;be<He;be++){let $e=i.get(fe[be]);$e.__webglTexture===void 0&&($e.__webglTexture=e.createTexture(),s.memory.textures++)}if(H.samples>0&&Se(H)===!1){Q.__webglMultisampledFramebuffer=e.createFramebuffer(),Q.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let be=0;be<fe.length;be++){let He=fe[be];Q.__webglColorRenderbuffer[be]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Q.__webglColorRenderbuffer[be]);let $e=a.convert(He.format,He.colorSpace),_e=a.convert(He.type),Pe=d(He.internalFormat,$e,_e,He.colorSpace,H.isXRRenderTarget===!0),Xe=Ce(H);e.renderbufferStorageMultisample(e.RENDERBUFFER,Xe,Pe,H.width,H.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.RENDERBUFFER,Q.__webglColorRenderbuffer[be])}e.bindRenderbuffer(e.RENDERBUFFER,null),H.depthBuffer&&(Q.__webglDepthRenderbuffer=e.createRenderbuffer(),J(Q.__webglDepthRenderbuffer,H,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ue){r.bindTexture(e.TEXTURE_CUBE_MAP,oe.__webglTexture),Z(e.TEXTURE_CUBE_MAP,U);for(let be=0;be<6;be++)if(U.mipmaps&&U.mipmaps.length>0)for(let He=0;He<U.mipmaps.length;He++)de(Q.__webglFramebuffer[be][He],H,U,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+be,He);else de(Q.__webglFramebuffer[be],H,U,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);g(U)&&u(e.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(Te){for(let be=0,He=fe.length;be<He;be++){let $e=fe[be],_e=i.get($e),Pe=e.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Pe=H.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(Pe,_e.__webglTexture),Z(Pe,$e),de(Q.__webglFramebuffer,H,$e,e.COLOR_ATTACHMENT0+be,Pe,0),g($e)&&u(Pe)}r.unbindTexture()}else{let be=e.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(be=H.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(be,oe.__webglTexture),Z(be,U),U.mipmaps&&U.mipmaps.length>0)for(let He=0;He<U.mipmaps.length;He++)de(Q.__webglFramebuffer[He],H,U,e.COLOR_ATTACHMENT0,be,He);else de(Q.__webglFramebuffer,H,U,e.COLOR_ATTACHMENT0,be,0);g(U)&&u(be),r.unbindTexture()}H.depthBuffer&&te(H)}function we(H){let U=H.textures;for(let Q=0,oe=U.length;Q<oe;Q++){let fe=U[Q];if(g(fe)){let ue=_(H),Te=i.get(fe).__webglTexture;r.bindTexture(ue,Te),u(ue),r.unbindTexture()}}}let Be=[],xe=[];function qe(H){if(H.samples>0){if(Se(H)===!1){let U=H.textures,Q=H.width,oe=H.height,fe=e.COLOR_BUFFER_BIT,ue=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Te=i.get(H),be=U.length>1;if(be)for(let $e=0;$e<U.length;$e++)r.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$e,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+$e,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer);let He=H.texture.mipmaps;He&&He.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let $e=0;$e<U.length;$e++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(fe|=e.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(fe|=e.STENCIL_BUFFER_BIT)),be){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Te.__webglColorRenderbuffer[$e]);let _e=i.get(U[$e]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,_e,0)}e.blitFramebuffer(0,0,Q,oe,0,0,Q,oe,fe,e.NEAREST),l===!0&&(Be.length=0,xe.length=0,Be.push(e.COLOR_ATTACHMENT0+$e),H.depthBuffer&&H.resolveDepthBuffer===!1&&(Be.push(ue),xe.push(ue),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,xe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Be))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),be)for(let $e=0;$e<U.length;$e++){r.bindFramebuffer(e.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+$e,e.RENDERBUFFER,Te.__webglColorRenderbuffer[$e]);let _e=i.get(U[$e]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,Te.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+$e,e.TEXTURE_2D,_e,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&l){let U=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[U])}}}function Ce(H){return Math.min(n.maxSamples,H.samples)}function Se(H){let U=i.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function ht(H){let U=s.render.frame;h.get(H)!==U&&(h.set(H,U),H.update())}function Ue(H,U){let Q=H.colorSpace,oe=H.format,fe=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||Q!==es&&Q!==Pn&&(Lt.getTransfer(Q)===Ft?(oe!==vi||fe!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),U}function bt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=C,this.setTexture2D=P,this.setTexture2DArray=I,this.setTexture3D=F,this.setTextureCube=D,this.rebindTextures=N,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=qe,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Se}function yM(e,t){function r(i,n=Pn){let a,s=Lt.getTransfer(n);if(i===Ii)return e.UNSIGNED_BYTE;if(i===qh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Xh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===rm)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===im)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===em)return e.BYTE;if(i===tm)return e.SHORT;if(i===no)return e.UNSIGNED_SHORT;if(i===jh)return e.INT;if(i===an)return e.UNSIGNED_INT;if(i===rn)return e.FLOAT;if(i===co)return e.HALF_FLOAT;if(i===nm)return e.ALPHA;if(i===am)return e.RGB;if(i===vi)return e.RGBA;if(i===so)return e.DEPTH_COMPONENT;if(i===oo)return e.DEPTH_STENCIL;if(i===sm)return e.RED;if(i===Zh)return e.RED_INTEGER;if(i===om)return e.RG;if(i===Yh)return e.RG_INTEGER;if(i===Kh)return e.RGBA_INTEGER;if(i===yl||i===bl||i===Ml||i===Sl)if(s===Ft)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===yl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ml)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===yl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ml)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===hh||i===dh||i===fh||i===ph)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===hh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===dh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ph)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mh||i===gh||i===vh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===mh||i===gh)return s===Ft?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===vh)return s===Ft?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===xh||i===_h||i===yh||i===bh||i===Mh||i===Sh||i===wh||i===Th||i===Eh||i===Ah||i===Rh||i===Ch||i===Lh||i===Ih)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===xh)return s===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_h)return s===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yh)return s===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bh)return s===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Mh)return s===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Sh)return s===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wh)return s===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Th)return s===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Eh)return s===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ah)return s===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Rh)return s===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ch)return s===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lh)return s===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ih)return s===Ft?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ph||i===Dh||i===Uh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Ph)return s===Ft?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Dh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kh||i===Nh||i===Fh||i===zh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===kh)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Nh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Fh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:r}}var bM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,MM=`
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

}`,SM=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new Dm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new vr({vertexShader:bM,fragmentShader:MM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Nt(new yi(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wM=class extends rs{constructor(e,t){super();let r=this,i=null,n=1,a=null,s="local-floor",o=1,l=null,c=null,h=null,f=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new SM,g={},u=t.getContextAttributes(),_=null,d=null,y=[],M=[],b=new it,S=null,E=new ni;E.viewport=new wt;let T=new ni;T.viewport=new wt;let w=[E,T],R=new Nx,C=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ee=y[j];return ee===void 0&&(ee=new Bu,y[j]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(j){let ee=y[j];return ee===void 0&&(ee=new Bu,y[j]=ee),ee.getGripSpace()},this.getHand=function(j){let ee=y[j];return ee===void 0&&(ee=new Bu,y[j]=ee),ee.getHandSpace()};function L(j){let ee=M.indexOf(j.inputSource);if(ee===-1)return;let ne=y[ee];ne!==void 0&&(ne.update(j.inputSource,j.frame,l||a),ne.dispatchEvent({type:j.type,data:j.inputSource}))}function P(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",I);for(let j=0;j<y.length;j++){let ee=M[j];ee!==null&&(M[j]=null,y[j].disconnect(ee))}C=null,A=null,m.reset();for(let j in g)delete g[j];e.setRenderTarget(_),p=null,f=null,h=null,i=null,d=null,he.stop(),r.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){n=j,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){s=j,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",P),i.addEventListener("inputsourceschange",I),u.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,ne=null,de=null;u.depth&&(de=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=u.stencil?oo:so,ne=u.stencil?ao:an);let J={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:n};h=this.getBinding(),f=h.createProjectionLayer(J),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),d=new sn(f.textureWidth,f.textureHeight,{format:vi,type:Ii,depthTexture:new Nl(f.textureWidth,f.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ee={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:n};p=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),d=new sn(p.framebufferWidth,p.framebufferHeight,{format:vi,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}d.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(s),he.setContext(i),he.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function I(j){for(let ee=0;ee<j.removed.length;ee++){let ne=j.removed[ee],de=M.indexOf(ne);de>=0&&(M[de]=null,y[de].disconnect(ne))}for(let ee=0;ee<j.added.length;ee++){let ne=j.added[ee],de=M.indexOf(ne);if(de===-1){for(let ae=0;ae<y.length;ae++)if(ae>=M.length){M.push(ne),de=ae;break}else if(M[ae]===null){M[ae]=ne,de=ae;break}if(de===-1)break}let J=y[de];J&&J.connect(ne)}}let F=new X,D=new X;function B(j,ee,ne){F.setFromMatrixPosition(ee.matrixWorld),D.setFromMatrixPosition(ne.matrixWorld);let de=F.distanceTo(D),J=ee.projectionMatrix.elements,ae=ne.projectionMatrix.elements,te=J[14]/(J[10]-1),N=J[14]/(J[10]+1),pe=(J[9]+1)/J[5],we=(J[9]-1)/J[5],Be=(J[8]-1)/J[0],xe=(ae[8]+1)/ae[0],qe=te*Be,Ce=te*xe,Se=de/(-Be+xe),ht=Se*-Be;if(ee.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ht),j.translateZ(Se),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),J[10]===-1)j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Ue=te+Se,bt=N+Se,H=qe-ht,U=Ce+(de-ht),Q=pe*N/bt*Ue,oe=we*N/bt*Ue;j.projectionMatrix.makePerspective(H,U,Q,oe,Ue,bt),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function G(j,ee){ee===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ee.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let ee=j.near,ne=j.far;m.texture!==null&&(m.depthNear>0&&(ee=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),R.near=T.near=E.near=ee,R.far=T.far=E.far=ne,(C!==R.near||A!==R.far)&&(i.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,A=R.far),R.layers.mask=j.layers.mask|6,E.layers.mask=R.layers.mask&3,T.layers.mask=R.layers.mask&5;let de=j.parent,J=R.cameras;G(R,de);for(let ae=0;ae<J.length;ae++)G(J[ae],de);J.length===2?B(R,E,T):R.projectionMatrix.copy(E.projectionMatrix),q(j,R,de)};function q(j,ee,ne){ne===null?j.matrix.copy(ee.matrixWorld):(j.matrix.copy(ne.matrixWorld),j.matrix.invert(),j.matrix.multiply(ee.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ee.projectionMatrix),j.projectionMatrixInverse.copy(ee.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Hh*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&p===null))return o},this.setFoveation=function(j){o=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(j){return g[j]};let Z=null;function re(j,ee){if(c=ee.getViewerPose(l||a),x=ee,c!==null){let ne=c.views;p!==null&&(e.setRenderTargetFramebuffer(d,p.framebuffer),e.setRenderTarget(d));let de=!1;ne.length!==R.cameras.length&&(R.cameras.length=0,de=!0);for(let ae=0;ae<ne.length;ae++){let te=ne[ae],N=null;if(p!==null)N=p.getViewport(te);else{let we=h.getViewSubImage(f,te);N=we.viewport,ae===0&&(e.setRenderTargetTextures(d,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(d))}let pe=w[ae];pe===void 0&&(pe=new ni,pe.layers.enable(ae),pe.viewport=new wt,w[ae]=pe),pe.matrix.fromArray(te.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(te.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(N.x,N.y,N.width,N.height),ae===0&&(R.matrix.copy(pe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),de===!0&&R.cameras.push(pe)}let J=i.enabledFeatures;if(J&&J.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=r.getBinding();let ae=h.getDepthInformation(ne[0]);ae&&ae.isValid&&ae.texture&&m.init(ae,i.renderState)}if(J&&J.includes("camera-access")&&v){e.state.unbindTexture(),h=r.getBinding();for(let ae=0;ae<ne.length;ae++){let te=ne[ae].camera;if(te){let N=g[te];N||(N=new Dm,g[te]=N);let pe=h.getCameraImage(te);N.sourceTexture=pe}}}}for(let ne=0;ne<y.length;ne++){let de=M[ne],J=y[ne];de!==null&&J!==void 0&&J.update(de,ee,l||a)}Z&&Z(j,ee),ee.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ee}),x=null}let he=new Gm;he.setAnimationLoop(re),this.setAnimationLoop=function(j){Z=j},this.dispose=function(){}}},Qn=new Pi,TM=new Dt;function EM(e,t){function r(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,wm(e)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function n(g,u,_,d,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(g,u):u.isMeshToonMaterial?(a(g,u),f(g,u)):u.isMeshPhongMaterial?(a(g,u),h(g,u)):u.isMeshStandardMaterial?(a(g,u),p(g,u),u.isMeshPhysicalMaterial&&x(g,u,y)):u.isMeshMatcapMaterial?(a(g,u),v(g,u)):u.isMeshDepthMaterial?a(g,u):u.isMeshDistanceMaterial?(a(g,u),m(g,u)):u.isMeshNormalMaterial?a(g,u):u.isLineBasicMaterial?(s(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,_,d):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,r(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,r(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,r(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===gr&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,r(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===gr&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,r(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,r(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,r(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let _=t.get(u),d=_.envMap,y=_.envMapRotation;d&&(g.envMap.value=d,Qn.copy(y),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,d.isCubeTexture&&d.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),g.envMapRotation.value.setFromMatrix4(TM.makeRotationFromEuler(Qn)),g.flipEnvMap.value=d.isCubeTexture&&d.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,r(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,r(u.aoMap,g.aoMapTransform))}function s(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,r(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,_,d){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*_,g.scale.value=d*.5,u.map&&(g.map.value=u.map,r(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,r(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,r(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,r(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function p(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,r(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,r(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function x(g,u,_){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,r(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,r(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,r(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,r(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,r(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===gr&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,r(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,r(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,r(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,r(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,r(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,r(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,r(u.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,u){u.matcap&&(g.matcap.value=u.matcap)}function m(g,u){let _=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function AM(e,t,r,i){let n={},a={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,d){let y=d.program;i.uniformBlockBinding(_,y)}function c(_,d){let y=n[_.id];y===void 0&&(v(_),y=h(_),n[_.id]=y,_.addEventListener("dispose",g));let M=d.program;i.updateUBOMapping(_,M);let b=t.render.frame;a[_.id]!==b&&(p(_),a[_.id]=b)}function h(_){let d=f();_.__bindingPointIndex=d;let y=e.createBuffer(),M=_.__size,b=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,M,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,d,y),y}function f(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let d=n[_.id],y=_.uniforms,M=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,d);for(let b=0,S=y.length;b<S;b++){let E=Array.isArray(y[b])?y[b]:[y[b]];for(let T=0,w=E.length;T<w;T++){let R=E[T];if(x(R,b,T,M)===!0){let C=R.__offset,A=Array.isArray(R.value)?R.value:[R.value],L=0;for(let P=0;P<A.length;P++){let I=A[P],F=m(I);typeof I=="number"||typeof I=="boolean"?(R.__data[0]=I,e.bufferSubData(e.UNIFORM_BUFFER,C+L,R.__data)):I.isMatrix3?(R.__data[0]=I.elements[0],R.__data[1]=I.elements[1],R.__data[2]=I.elements[2],R.__data[3]=0,R.__data[4]=I.elements[3],R.__data[5]=I.elements[4],R.__data[6]=I.elements[5],R.__data[7]=0,R.__data[8]=I.elements[6],R.__data[9]=I.elements[7],R.__data[10]=I.elements[8],R.__data[11]=0):(I.toArray(R.__data,L),L+=F.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,C,R.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function x(_,d,y,M){let b=_.value,S=d+"_"+y;if(M[S]===void 0)return typeof b=="number"||typeof b=="boolean"?M[S]=b:M[S]=b.clone(),!0;{let E=M[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[S]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function v(_){let d=_.uniforms,y=0,M=16;for(let S=0,E=d.length;S<E;S++){let T=Array.isArray(d[S])?d[S]:[d[S]];for(let w=0,R=T.length;w<R;w++){let C=T[w],A=Array.isArray(C.value)?C.value:[C.value];for(let L=0,P=A.length;L<P;L++){let I=A[L],F=m(I),D=y%M,B=D%F.boundary,G=D+B;y+=B,G!==0&&M-G<F.storage&&(y+=M-G),C.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=y,y+=F.storage}}}let b=y%M;return b>0&&(y+=M-b),_.__size=y,_.__cache={},this}function m(_){let d={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(d.boundary=4,d.storage=4):_.isVector2?(d.boundary=8,d.storage=8):_.isVector3||_.isColor?(d.boundary=16,d.storage=12):_.isVector4?(d.boundary=16,d.storage=16):_.isMatrix3?(d.boundary=48,d.storage=48):_.isMatrix4?(d.boundary=64,d.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),d}function g(_){let d=_.target;d.removeEventListener("dispose",g);let y=s.indexOf(d.__bindingPointIndex);s.splice(y,1),e.deleteBuffer(n[d.id]),delete n[d.id],delete a[d.id]}function u(){for(let _ in n)e.deleteBuffer(n[_]);s=[],n={},a={}}return{bind:l,update:c,dispose:u}}var Xm=class{constructor(e={}){let{canvas:t=Gv(),context:r=null,depth:i=!0,stencil:n=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=r.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,u=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let d=this,y=!1;this._outputColorSpace=sr;let M=0,b=0,S=null,E=-1,T=null,w=new wt,R=new wt,C=null,A=new ze(0),L=0,P=t.width,I=t.height,F=1,D=null,B=null,G=new wt(0,0,P,I),q=new wt(0,0,P,I),Z=!1,re=new ho,he=!1,j=!1,ee=new Dt,ne=new X,de=new wt,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function te(){return S===null?F:1}let N=r;function pe(z,K){return t.getContext(z,K)}try{let z={alpha:!0,depth:i,stencil:n,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),N===null){let K="webgl2";if(N=pe(K,z),N===null)throw pe(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let we,Be,xe,qe,Ce,Se,ht,Ue,bt,H,U,Q,oe,fe,ue,Te,be,He,$e,_e,Pe,Xe,Ze,De;function lt(){we=new zy(N),we.init(),Xe=new yM(N,we),Be=new Iy(N,we,e,Xe),xe=new xM(N,we),Be.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),qe=new Hy(N),Ce=new aM,Se=new _M(N,we,xe,Ce,Be,Xe,qe),ht=new Dy(d),Ue=new Fy(d),bt=new qx(N),Ze=new Cy(N,bt),H=new Oy(N,bt,qe,Ze),U=new Gy(N,H,bt,qe),$e=new Vy(N,Be,Se),Te=new Py(Ce),Q=new nM(d,ht,Ue,we,Be,Ze,Te),oe=new EM(d,Ce),fe=new oM,ue=new fM(we),He=new Ry(d,ht,Ue,xe,U,p,o),be=new gM(d,U,Be),De=new AM(N,qe,Be,xe),_e=new Ly(N,we,qe),Pe=new By(N,we,qe),qe.programs=Q.programs,d.capabilities=Be,d.extensions=we,d.properties=Ce,d.renderLists=fe,d.shadowMap=be,d.state=xe,d.info=qe}lt();let W=new wM(d,N);this.xr=W,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let z=we.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=we.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(z){z!==void 0&&(F=z,this.setSize(P,I,!1))},this.getSize=function(z){return z.set(P,I)},this.setSize=function(z,K,k=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=z,I=K,t.width=Math.floor(z*F),t.height=Math.floor(K*F),k===!0&&(t.style.width=z+"px",t.style.height=K+"px"),this.setViewport(0,0,z,K)},this.getDrawingBufferSize=function(z){return z.set(P*F,I*F).floor()},this.setDrawingBufferSize=function(z,K,k){P=z,I=K,F=k,t.width=Math.floor(z*k),t.height=Math.floor(K*k),this.setViewport(0,0,z,K)},this.getCurrentViewport=function(z){return z.copy(w)},this.getViewport=function(z){return z.copy(G)},this.setViewport=function(z,K,k,$){z.isVector4?G.set(z.x,z.y,z.z,z.w):G.set(z,K,k,$),xe.viewport(w.copy(G).multiplyScalar(F).round())},this.getScissor=function(z){return z.copy(q)},this.setScissor=function(z,K,k,$){z.isVector4?q.set(z.x,z.y,z.z,z.w):q.set(z,K,k,$),xe.scissor(R.copy(q).multiplyScalar(F).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(z){xe.setScissorTest(Z=z)},this.setOpaqueSort=function(z){D=z},this.setTransparentSort=function(z){B=z},this.getClearColor=function(z){return z.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(z=!0,K=!0,k=!0){let $=0;if(z){let V=!1;if(S!==null){let Y=S.texture.format;V=Y===Kh||Y===Yh||Y===Zh}if(V){let Y=S.texture.type,se=Y===Ii||Y===an||Y===no||Y===ao||Y===qh||Y===Xh,ve=He.getClearColor(),ge=He.getClearAlpha(),Me=ve.r,Re=ve.g,ke=ve.b;se?(x[0]=Me,x[1]=Re,x[2]=ke,x[3]=ge,N.clearBufferuiv(N.COLOR,0,x)):(v[0]=Me,v[1]=Re,v[2]=ke,v[3]=ge,N.clearBufferiv(N.COLOR,0,v))}else $|=N.COLOR_BUFFER_BIT}K&&($|=N.DEPTH_BUFFER_BIT),k&&($|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),He.dispose(),fe.dispose(),ue.dispose(),Ce.dispose(),ht.dispose(),Ue.dispose(),U.dispose(),Ze.dispose(),De.dispose(),Q.dispose(),W.dispose(),W.removeEventListener("sessionstart",Ar),W.removeEventListener("sessionend",Ur),Ei.stop()};function Le(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let z=qe.autoReset,K=be.enabled,k=be.autoUpdate,$=be.needsUpdate,V=be.type;lt(),qe.autoReset=z,be.enabled=K,be.autoUpdate=k,be.needsUpdate=$,be.type=V}function Ye(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function ye(z){let K=z.target;K.removeEventListener("dispose",ye),me(K)}function me(z){We(z),Ce.remove(z)}function We(z){let K=Ce.get(z).programs;K!==void 0&&(K.forEach(function(k){Q.releaseProgram(k)}),z.isShaderMaterial&&Q.releaseShaderCache(z))}this.renderBufferDirect=function(z,K,k,$,V,Y){K===null&&(K=J);let se=V.isMesh&&V.matrixWorld.determinant()<0,ve=lu(z,K,k,$,V);xe.setMaterial($,se);let ge=k.index,Me=1;if($.wireframe===!0){if(ge=H.getWireframeAttribute(k),ge===void 0)return;Me=2}let Re=k.drawRange,ke=k.attributes.position,Ke=Re.start*Me,dt=(Re.start+Re.count)*Me;Y!==null&&(Ke=Math.max(Ke,Y.start*Me),dt=Math.min(dt,(Y.start+Y.count)*Me)),ge!==null?(Ke=Math.max(Ke,0),dt=Math.min(dt,ge.count)):ke!=null&&(Ke=Math.max(Ke,0),dt=Math.min(dt,ke.count));let nt=dt-Ke;if(nt<0||nt===1/0)return;Ze.setup(V,$,ve,k,ge);let Ct,ct=_e;if(ge!==null&&(Ct=bt.get(ge),ct=Pe,ct.setIndex(Ct)),V.isMesh)$.wireframe===!0?(xe.setLineWidth($.wireframeLinewidth*te()),ct.setMode(N.LINES)):ct.setMode(N.TRIANGLES);else if(V.isLine){let Ne=$.linewidth;Ne===void 0&&(Ne=1),xe.setLineWidth(Ne*te()),V.isLineSegments?ct.setMode(N.LINES):V.isLineLoop?ct.setMode(N.LINE_LOOP):ct.setMode(N.LINE_STRIP)}else V.isPoints?ct.setMode(N.POINTS):V.isSprite&&ct.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)lo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ct.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(we.get("WEBGL_multi_draw"))ct.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let Ne=V._multiDrawStarts,Ht=V._multiDrawCounts,Ge=V._multiDrawCount,gt=ge?bt.get(ge).bytesPerElement:1,ri=Ce.get($).currentProgram.getUniforms();for(let nr=0;nr<Ge;nr++)ri.setValue(N,"_gl_DrawID",nr),ct.render(Ne[nr]/gt,Ht[nr])}else if(V.isInstancedMesh)ct.renderInstances(Ke,nt,V.count);else if(k.isInstancedBufferGeometry){let Ne=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Ht=Math.min(k.instanceCount,Ne);ct.renderInstances(Ke,nt,Ht)}else ct.render(Ke,nt)};function et(z,K,k){z.transparent===!0&&z.side===or&&z.forceSinglePass===!1?(z.side=gr,z.needsUpdate=!0,Tn(z,K,k),z.side=Fn,z.needsUpdate=!0,Tn(z,K,k),z.side=or):Tn(z,K,k)}this.compile=function(z,K,k=null){k===null&&(k=z),g=ue.get(k),g.init(K),_.push(g),k.traverseVisible(function(V){V.isLight&&V.layers.test(K.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),z!==k&&z.traverseVisible(function(V){V.isLight&&V.layers.test(K.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),g.setupLights();let $=new Set;return z.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Y=V.material;if(Y)if(Array.isArray(Y))for(let se=0;se<Y.length;se++){let ve=Y[se];et(ve,k,V),$.add(ve)}else et(Y,k,V),$.add(Y)}),g=_.pop(),$},this.compileAsync=function(z,K,k=null){let $=this.compile(z,K,k);return new Promise(V=>{function Y(){if($.forEach(function(se){Ce.get(se).currentProgram.isReady()&&$.delete(se)}),$.size===0){V(z);return}setTimeout(Y,10)}we.get("KHR_parallel_shader_compile")!==null?Y():setTimeout(Y,10)})};let jt=null;function It(z){jt&&jt(z)}function Ar(){Ei.stop()}function Ur(){Ei.start()}let Ei=new Gm;Ei.setAnimationLoop(It),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(z){jt=z,W.setAnimationLoop(z),z===null?Ei.stop():Ei.start()},W.addEventListener("sessionstart",Ar),W.addEventListener("sessionend",Ur),this.render=function(z,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(K),K=W.getCamera()),z.isScene===!0&&z.onBeforeRender(d,z,K,S),g=ue.get(z,_.length),g.init(K),_.push(g),ee.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),re.setFromProjectionMatrix(ee,Ci,K.reversedDepth),j=this.localClippingEnabled,he=Te.init(this.clippingPlanes,j),m=fe.get(z,u.length),m.init(),u.push(m),W.enabled===!0&&W.isPresenting===!0){let Y=d.xr.getDepthSensingMesh();Y!==null&&Zi(Y,K,-1/0,d.sortObjects)}Zi(z,K,0,d.sortObjects),m.finish(),d.sortObjects===!0&&m.sort(D,B),ae=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,ae&&He.addToRenderList(m,z),this.info.render.frame++,he===!0&&Te.beginShadows();let k=g.state.shadowsArray;be.render(k,z,K),he===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,V=m.transmissive;if(g.setupLights(),K.isArrayCamera){let Y=K.cameras;if(V.length>0)for(let se=0,ve=Y.length;se<ve;se++){let ge=Y[se];Ws($,V,z,ge)}ae&&He.render(z);for(let se=0,ve=Y.length;se<ve;se++){let ge=Y[se];Go(m,z,ge,ge.viewport)}}else V.length>0&&Ws($,V,z,K),ae&&He.render(z),Go(m,z,K);S!==null&&b===0&&(Se.updateMultisampleRenderTarget(S),Se.updateRenderTargetMipmap(S)),z.isScene===!0&&z.onAfterRender(d,z,K),Ze.resetDefaultState(),E=-1,T=null,_.pop(),_.length>0?(g=_[_.length-1],he===!0&&Te.setGlobalState(d.clippingPlanes,g.state.camera)):g=null,u.pop(),u.length>0?m=u[u.length-1]:m=null};function Zi(z,K,k,$){if(z.visible===!1)return;if(z.layers.test(K.layers)){if(z.isGroup)k=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(K);else if(z.isLight)g.pushLight(z),z.castShadow&&g.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||re.intersectsSprite(z)){$&&de.setFromMatrixPosition(z.matrixWorld).applyMatrix4(ee);let Y=U.update(z),se=z.material;se.visible&&m.push(z,Y,se,k,de.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||re.intersectsObject(z))){let Y=U.update(z),se=z.material;if($&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),de.copy(z.boundingSphere.center)):(Y.boundingSphere===null&&Y.computeBoundingSphere(),de.copy(Y.boundingSphere.center)),de.applyMatrix4(z.matrixWorld).applyMatrix4(ee)),Array.isArray(se)){let ve=Y.groups;for(let ge=0,Me=ve.length;ge<Me;ge++){let Re=ve[ge],ke=se[Re.materialIndex];ke&&ke.visible&&m.push(z,Y,ke,k,de.z,Re)}}else se.visible&&m.push(z,Y,se,k,de.z,null)}}let V=z.children;for(let Y=0,se=V.length;Y<se;Y++)Zi(V[Y],K,k,$)}function Go(z,K,k,$){let V=z.opaque,Y=z.transmissive,se=z.transparent;g.setupLightsView(k),he===!0&&Te.setGlobalState(d.clippingPlanes,k),$&&xe.viewport(w.copy($)),V.length>0&&Ta(V,K,k),Y.length>0&&Ta(Y,K,k),se.length>0&&Ta(se,K,k),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Ws(z,K,k,$){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[$.id]===void 0&&(g.state.transmissionRenderTarget[$.id]=new sn(1,1,{generateMipmaps:!0,type:we.has("EXT_color_buffer_half_float")||we.has("EXT_color_buffer_float")?co:Ii,minFilter:aa,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));let V=g.state.transmissionRenderTarget[$.id],Y=$.viewport||w;V.setSize(Y.z*d.transmissionResolutionScale,Y.w*d.transmissionResolutionScale);let se=d.getRenderTarget(),ve=d.getActiveCubeFace(),ge=d.getActiveMipmapLevel();d.setRenderTarget(V),d.getClearColor(A),L=d.getClearAlpha(),L<1&&d.setClearColor(16777215,.5),d.clear(),ae&&He.render(k);let Me=d.toneMapping;d.toneMapping=kn;let Re=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),g.setupLightsView($),he===!0&&Te.setGlobalState(d.clippingPlanes,$),Ta(z,k,$),Se.updateMultisampleRenderTarget(V),Se.updateRenderTargetMipmap(V),we.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let Ke=0,dt=K.length;Ke<dt;Ke++){let nt=K[Ke],Ct=nt.object,ct=nt.geometry,Ne=nt.material,Ht=nt.group;if(Ne.side===or&&Ct.layers.test($.layers)){let Ge=Ne.side;Ne.side=gr,Ne.needsUpdate=!0,$o(Ct,k,$,ct,Ne,Ht),Ne.side=Ge,Ne.needsUpdate=!0,ke=!0}}ke===!0&&(Se.updateMultisampleRenderTarget(V),Se.updateRenderTargetMipmap(V))}d.setRenderTarget(se,ve,ge),d.setClearColor(A,L),Re!==void 0&&($.viewport=Re),d.toneMapping=Me}function Ta(z,K,k){let $=K.isScene===!0?K.overrideMaterial:null;for(let V=0,Y=z.length;V<Y;V++){let se=z[V],ve=se.object,ge=se.geometry,Me=se.group,Re=se.material;Re.allowOverride===!0&&$!==null&&(Re=$),ve.layers.test(k.layers)&&$o(ve,K,k,ge,Re,Me)}}function $o(z,K,k,$,V,Y){z.onBeforeRender(d,K,k,$,V,Y),z.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),V.onBeforeRender(d,K,k,$,z,Y),V.transparent===!0&&V.side===or&&V.forceSinglePass===!1?(V.side=gr,V.needsUpdate=!0,d.renderBufferDirect(k,K,$,V,z,Y),V.side=Fn,V.needsUpdate=!0,d.renderBufferDirect(k,K,$,V,z,Y),V.side=or):d.renderBufferDirect(k,K,$,V,z,Y),z.onAfterRender(d,K,k,$,V,Y)}function Tn(z,K,k){K.isScene!==!0&&(K=J);let $=Ce.get(z),V=g.state.lights,Y=g.state.shadowsArray,se=V.state.version,ve=Q.getParameters(z,V.state,Y,K,k),ge=Q.getProgramCacheKey(ve),Me=$.programs;$.environment=z.isMeshStandardMaterial?K.environment:null,$.fog=K.fog,$.envMap=(z.isMeshStandardMaterial?Ue:ht).get(z.envMap||$.environment),$.envMapRotation=$.environment!==null&&z.envMap===null?K.environmentRotation:z.envMapRotation,Me===void 0&&(z.addEventListener("dispose",ye),Me=new Map,$.programs=Me);let Re=Me.get(ge);if(Re!==void 0){if($.currentProgram===Re&&$.lightsStateVersion===se)return js(z,ve),Re}else ve.uniforms=Q.getUniforms(z),z.onBeforeCompile(ve,d),Re=Q.acquireProgram(ve,ge),Me.set(ge,Re),$.uniforms=ve.uniforms;let ke=$.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(ke.clippingPlanes=Te.uniform),js(z,ve),$.needsLights=uu(z),$.lightsStateVersion=se,$.needsLights&&(ke.ambientLightColor.value=V.state.ambient,ke.lightProbe.value=V.state.probe,ke.directionalLights.value=V.state.directional,ke.directionalLightShadows.value=V.state.directionalShadow,ke.spotLights.value=V.state.spot,ke.spotLightShadows.value=V.state.spotShadow,ke.rectAreaLights.value=V.state.rectArea,ke.ltc_1.value=V.state.rectAreaLTC1,ke.ltc_2.value=V.state.rectAreaLTC2,ke.pointLights.value=V.state.point,ke.pointLightShadows.value=V.state.pointShadow,ke.hemisphereLights.value=V.state.hemi,ke.directionalShadowMap.value=V.state.directionalShadowMap,ke.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ke.spotShadowMap.value=V.state.spotShadowMap,ke.spotLightMatrix.value=V.state.spotLightMatrix,ke.spotLightMap.value=V.state.spotLightMap,ke.pointShadowMap.value=V.state.pointShadowMap,ke.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=Re,$.uniformsList=null,Re}function Wo(z){if(z.uniformsList===null){let K=z.currentProgram.getUniforms();z.uniformsList=El.seqWithValue(K.seq,z.uniforms)}return z.uniformsList}function js(z,K){let k=Ce.get(z);k.outputColorSpace=K.outputColorSpace,k.batching=K.batching,k.batchingColor=K.batchingColor,k.instancing=K.instancing,k.instancingColor=K.instancingColor,k.instancingMorph=K.instancingMorph,k.skinning=K.skinning,k.morphTargets=K.morphTargets,k.morphNormals=K.morphNormals,k.morphColors=K.morphColors,k.morphTargetsCount=K.morphTargetsCount,k.numClippingPlanes=K.numClippingPlanes,k.numIntersection=K.numClipIntersection,k.vertexAlphas=K.vertexAlphas,k.vertexTangents=K.vertexTangents,k.toneMapping=K.toneMapping}function lu(z,K,k,$,V){K.isScene!==!0&&(K=J),Se.resetTextureUnits();let Y=K.fog,se=$.isMeshStandardMaterial?K.environment:null,ve=S===null?d.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:es,ge=($.isMeshStandardMaterial?Ue:ht).get($.envMap||se),Me=$.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Re=!!k.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ke=!!k.morphAttributes.position,Ke=!!k.morphAttributes.normal,dt=!!k.morphAttributes.color,nt=kn;$.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(nt=d.toneMapping);let Ct=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ct=Ct!==void 0?Ct.length:0,Ne=Ce.get($),Ht=g.state.lights;if(he===!0&&(j===!0||z!==T)){let Zt=z===T&&$.id===E;Te.setState($,z,Zt)}let Ge=!1;$.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==Ht.state.version||Ne.outputColorSpace!==ve||V.isBatchedMesh&&Ne.batching===!1||!V.isBatchedMesh&&Ne.batching===!0||V.isBatchedMesh&&Ne.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Ne.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Ne.instancing===!1||!V.isInstancedMesh&&Ne.instancing===!0||V.isSkinnedMesh&&Ne.skinning===!1||!V.isSkinnedMesh&&Ne.skinning===!0||V.isInstancedMesh&&Ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ne.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ne.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ne.instancingMorph===!1&&V.morphTexture!==null||Ne.envMap!==ge||$.fog===!0&&Ne.fog!==Y||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Te.numPlanes||Ne.numIntersection!==Te.numIntersection)||Ne.vertexAlphas!==Me||Ne.vertexTangents!==Re||Ne.morphTargets!==ke||Ne.morphNormals!==Ke||Ne.morphColors!==dt||Ne.toneMapping!==nt||Ne.morphTargetsCount!==ct)&&(Ge=!0):(Ge=!0,Ne.__version=$.version);let gt=Ne.currentProgram;Ge===!0&&(gt=Tn($,K,V));let ri=!1,nr=!1,kr=!1,$t=gt.getUniforms(),Rr=Ne.uniforms;if(xe.useProgram(gt.program)&&(ri=!0,nr=!0,kr=!0),$.id!==E&&(E=$.id,nr=!0),ri||T!==z){xe.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),$t.setValue(N,"projectionMatrix",z.projectionMatrix),$t.setValue(N,"viewMatrix",z.matrixWorldInverse);let Zt=$t.map.cameraPosition;Zt!==void 0&&Zt.setValue(N,ne.setFromMatrixPosition(z.matrixWorld)),Be.logarithmicDepthBuffer&&$t.setValue(N,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&$t.setValue(N,"isOrthographic",z.isOrthographicCamera===!0),T!==z&&(T=z,nr=!0,kr=!0)}if(V.isSkinnedMesh){$t.setOptional(N,V,"bindMatrix"),$t.setOptional(N,V,"bindMatrixInverse");let Zt=V.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),$t.setValue(N,"boneTexture",Zt.boneTexture,Se))}V.isBatchedMesh&&($t.setOptional(N,V,"batchingTexture"),$t.setValue(N,"batchingTexture",V._matricesTexture,Se),$t.setOptional(N,V,"batchingIdTexture"),$t.setValue(N,"batchingIdTexture",V._indirectTexture,Se),$t.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&$t.setValue(N,"batchingColorTexture",V._colorsTexture,Se));let Gr=k.morphAttributes;if((Gr.position!==void 0||Gr.normal!==void 0||Gr.color!==void 0)&&$e.update(V,k,gt),(nr||Ne.receiveShadow!==V.receiveShadow)&&(Ne.receiveShadow=V.receiveShadow,$t.setValue(N,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Rr.envMap.value=ge,Rr.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&K.environment!==null&&(Rr.envMapIntensity.value=K.environmentIntensity),nr&&($t.setValue(N,"toneMappingExposure",d.toneMappingExposure),Ne.needsLights&&cu(Rr,kr),Y&&$.fog===!0&&oe.refreshFogUniforms(Rr,Y),oe.refreshMaterialUniforms(Rr,$,F,I,g.state.transmissionRenderTarget[z.id]),El.upload(N,Wo(Ne),Rr,Se)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(El.upload(N,Wo(Ne),Rr,Se),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&$t.setValue(N,"center",V.center),$t.setValue(N,"modelViewMatrix",V.modelViewMatrix),$t.setValue(N,"normalMatrix",V.normalMatrix),$t.setValue(N,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let Zt=$.uniformsGroups;for(let Nr=0,qs=Zt.length;Nr<qs;Nr++){let $r=Zt[Nr];De.update($r,gt),De.bind($r,gt)}}return gt}function cu(z,K){z.ambientLightColor.needsUpdate=K,z.lightProbe.needsUpdate=K,z.directionalLights.needsUpdate=K,z.directionalLightShadows.needsUpdate=K,z.pointLights.needsUpdate=K,z.pointLightShadows.needsUpdate=K,z.spotLights.needsUpdate=K,z.spotLightShadows.needsUpdate=K,z.rectAreaLights.needsUpdate=K,z.hemisphereLights.needsUpdate=K}function uu(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(z,K,k){let $=Ce.get(z);$.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ce.get(z.texture).__webglTexture=K,Ce.get(z.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:k,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,K){let k=Ce.get(z);k.__webglFramebuffer=K,k.__useDefaultFramebuffer=K===void 0};let hu=N.createFramebuffer();this.setRenderTarget=function(z,K=0,k=0){S=z,M=K,b=k;let $=!0,V=null,Y=!1,se=!1;if(z){let ve=Ce.get(z);if(ve.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(N.FRAMEBUFFER,null),$=!1;else if(ve.__webglFramebuffer===void 0)Se.setupRenderTarget(z);else if(ve.__hasExternalTextures)Se.rebindTextures(z,Ce.get(z.texture).__webglTexture,Ce.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let Re=z.depthTexture;if(ve.__boundDepthTexture!==Re){if(Re!==null&&Ce.has(Re)&&(z.width!==Re.image.width||z.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(z)}}let ge=z.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(se=!0);let Me=Ce.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(Me[K])?V=Me[K][k]:V=Me[K],Y=!0):z.samples>0&&Se.useMultisampledRTT(z)===!1?V=Ce.get(z).__webglMultisampledFramebuffer:Array.isArray(Me)?V=Me[k]:V=Me,w.copy(z.viewport),R.copy(z.scissor),C=z.scissorTest}else w.copy(G).multiplyScalar(F).floor(),R.copy(q).multiplyScalar(F).floor(),C=Z;if(k!==0&&(V=hu),xe.bindFramebuffer(N.FRAMEBUFFER,V)&&$&&xe.drawBuffers(z,V),xe.viewport(w),xe.scissor(R),xe.setScissorTest(C),Y){let ve=Ce.get(z.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve.__webglTexture,k)}else if(se){let ve=K;for(let ge=0;ge<z.textures.length;ge++){let Me=Ce.get(z.textures[ge]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ge,Me.__webglTexture,k,ve)}}else if(z!==null&&k!==0){let ve=Ce.get(z.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ve.__webglTexture,k)}E=-1},this.readRenderTargetPixels=function(z,K,k,$,V,Y,se,ve=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Ce.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&se!==void 0&&(ge=ge[se]),ge){xe.bindFramebuffer(N.FRAMEBUFFER,ge);try{let Me=z.textures[ve],Re=Me.format,ke=Me.type;if(!Be.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Be.textureTypeReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=z.width-$&&k>=0&&k<=z.height-V&&(z.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ve),N.readPixels(K,k,$,V,Xe.convert(Re),Xe.convert(ke),Y))}finally{let Me=S!==null?Ce.get(S).__webglFramebuffer:null;xe.bindFramebuffer(N.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(z,K,k,$,V,Y,se,ve=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Ce.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&se!==void 0&&(ge=ge[se]),ge)if(K>=0&&K<=z.width-$&&k>=0&&k<=z.height-V){xe.bindFramebuffer(N.FRAMEBUFFER,ge);let Me=z.textures[ve],Re=Me.format,ke=Me.type;if(!Be.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Be.textureTypeReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ke),N.bufferData(N.PIXEL_PACK_BUFFER,Y.byteLength,N.STREAM_READ),z.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ve),N.readPixels(K,k,$,V,Xe.convert(Re),Xe.convert(ke),0);let dt=S!==null?Ce.get(S).__webglFramebuffer:null;xe.bindFramebuffer(N.FRAMEBUFFER,dt);let nt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await $v(N,nt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ke),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Y),N.deleteBuffer(Ke),N.deleteSync(nt),Y}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,K=null,k=0){let $=Math.pow(2,-k),V=Math.floor(z.image.width*$),Y=Math.floor(z.image.height*$),se=K!==null?K.x:0,ve=K!==null?K.y:0;Se.setTexture2D(z,0),N.copyTexSubImage2D(N.TEXTURE_2D,k,0,0,se,ve,V,Y),xe.unbindTexture()};let jo=N.createFramebuffer(),du=N.createFramebuffer();this.copyTextureToTexture=function(z,K,k=null,$=null,V=0,Y=null){Y===null&&(V!==0?(lo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Y=V,V=0):Y=0);let se,ve,ge,Me,Re,ke,Ke,dt,nt,Ct=z.isCompressedTexture?z.mipmaps[Y]:z.image;if(k!==null)se=k.max.x-k.min.x,ve=k.max.y-k.min.y,ge=k.isBox3?k.max.z-k.min.z:1,Me=k.min.x,Re=k.min.y,ke=k.isBox3?k.min.z:0;else{let Gr=Math.pow(2,-V);se=Math.floor(Ct.width*Gr),ve=Math.floor(Ct.height*Gr),z.isDataArrayTexture?ge=Ct.depth:z.isData3DTexture?ge=Math.floor(Ct.depth*Gr):ge=1,Me=0,Re=0,ke=0}$!==null?(Ke=$.x,dt=$.y,nt=$.z):(Ke=0,dt=0,nt=0);let ct=Xe.convert(K.format),Ne=Xe.convert(K.type),Ht;K.isData3DTexture?(Se.setTexture3D(K,0),Ht=N.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Se.setTexture2DArray(K,0),Ht=N.TEXTURE_2D_ARRAY):(Se.setTexture2D(K,0),Ht=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,K.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,K.unpackAlignment);let Ge=N.getParameter(N.UNPACK_ROW_LENGTH),gt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ri=N.getParameter(N.UNPACK_SKIP_PIXELS),nr=N.getParameter(N.UNPACK_SKIP_ROWS),kr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ct.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ct.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Me),N.pixelStorei(N.UNPACK_SKIP_ROWS,Re),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ke);let $t=z.isDataArrayTexture||z.isData3DTexture,Rr=K.isDataArrayTexture||K.isData3DTexture;if(z.isDepthTexture){let Gr=Ce.get(z),Zt=Ce.get(K),Nr=Ce.get(Gr.__renderTarget),qs=Ce.get(Zt.__renderTarget);xe.bindFramebuffer(N.READ_FRAMEBUFFER,Nr.__webglFramebuffer),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,qs.__webglFramebuffer);for(let $r=0;$r<ge;$r++)$t&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(z).__webglTexture,V,ke+$r),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(K).__webglTexture,Y,nt+$r)),N.blitFramebuffer(Me,Re,se,ve,Ke,dt,se,ve,N.DEPTH_BUFFER_BIT,N.NEAREST);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||z.isRenderTargetTexture||Ce.has(z)){let Gr=Ce.get(z),Zt=Ce.get(K);xe.bindFramebuffer(N.READ_FRAMEBUFFER,jo),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,du);for(let Nr=0;Nr<ge;Nr++)$t?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gr.__webglTexture,V,ke+Nr):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gr.__webglTexture,V),Rr?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Zt.__webglTexture,Y,nt+Nr):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Zt.__webglTexture,Y),V!==0?N.blitFramebuffer(Me,Re,se,ve,Ke,dt,se,ve,N.COLOR_BUFFER_BIT,N.NEAREST):Rr?N.copyTexSubImage3D(Ht,Y,Ke,dt,nt+Nr,Me,Re,se,ve):N.copyTexSubImage2D(Ht,Y,Ke,dt,Me,Re,se,ve);xe.bindFramebuffer(N.READ_FRAMEBUFFER,null),xe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Rr?z.isDataTexture||z.isData3DTexture?N.texSubImage3D(Ht,Y,Ke,dt,nt,se,ve,ge,ct,Ne,Ct.data):K.isCompressedArrayTexture?N.compressedTexSubImage3D(Ht,Y,Ke,dt,nt,se,ve,ge,ct,Ct.data):N.texSubImage3D(Ht,Y,Ke,dt,nt,se,ve,ge,ct,Ne,Ct):z.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Y,Ke,dt,se,ve,ct,Ne,Ct.data):z.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Y,Ke,dt,Ct.width,Ct.height,ct,Ct.data):N.texSubImage2D(N.TEXTURE_2D,Y,Ke,dt,se,ve,ct,Ne,Ct);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ge),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,gt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ri),N.pixelStorei(N.UNPACK_SKIP_ROWS,nr),N.pixelStorei(N.UNPACK_SKIP_IMAGES,kr),Y===0&&K.generateMipmaps&&N.generateMipmap(Ht),xe.unbindTexture()},this.initRenderTarget=function(z){Ce.get(z).__webglFramebuffer===void 0&&Se.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?Se.setTextureCube(z,0):z.isData3DTexture?Se.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?Se.setTexture2DArray(z,0):Se.setTexture2D(z,0),xe.unbindTexture()},this.resetState=function(){M=0,b=0,S=null,xe.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}};function Zm(e,t,r,i,n,a=0){if(!e||a>=.52)return null;let s=r<670,o=t/r<.815,l=r/e.height,h=r*e.offset-l*(8.09*Math.sin(e.pitch)+2.38*Math.cos(e.pitch))-i,f=Math.max(.29,Math.min(o?.548:.654,(h-5)/(l*1.72))),p=i+Math.max((s?7:8)+f*l*.8,h*(o?.415:.407)),x=(o?s?3.71:2.54:4.05)+Math.sin(e.angle)*(o?1.75:3.38),v=((p/r-e.offset)*e.height+(n-e.ty)*Math.cos(e.pitch))/Math.sin(e.pitch),m=Math.cos(e.angle),g=Math.sin(e.angle),u=e.tx+x*m+v*g,_=e.tz-x*g+v*m;return{x:u,z:Math.min(-8.91,_),r:f,energy:(1-Math.min(1,a/.52))**2}}var Ym=`
  uniform vec4 poolMoon;
  vec3 bay(vec3 main,float wave,float st,float s){
    if(pt.z>-8.35)return main;
    float z=pt.z;
    float stripe=floor(pt.z*25.);
    float xd=floor(pt.x*17.)/17.;
    float grain=hash(vec2(stripe,7.));
    float flake=hash(vec2(floor(xd*2.+wave*.24),stripe));
    float chop=sin(stripe*.63+1.12*time)*.66+sin(stripe*1.09-time*1.5)*.34;
    float sweep=sin(xd*3.2+s+stripe*.135)*.28;
    float silver=smoothstep(.49,1.05,grain*.67+wave*.22+flake*.28+sweep);
    vec3 ocean=vec3(.0034,.014,.034);
    vec3 foamTint=vec3(.025,.081,.132);
    vec3 surface=ocean+foamTint*(.019+.417*silver+.052*(wave+.8));
    float along=abs(pt.z+12.);
    surface+=vec3(.006,.012,.031)*exp(-.14*along);
    // Short streaks of reflected light, well below the foreground lamps.
    float ripple=fract(.248*pt.x+.072*chop);
    surface+=vec3(.128,.069,.018)*smoothstep(.84,1.,ripple)*silver*exp(-.13*along);
    if(poolMoon.w>.001){
      float tear=(.039+.109*grain)*chop+.024*wave;
      vec2 m=vec2(xd-poolMoon.x+tear,(z-poolMoon.y)*.81+.017*chop)/poolMoon.z;
      float d=length(m);
      float disc=(1.-smoothstep(.87,1.018,d));
      float crack=smoothstep(.52,.98,grain*.63+.44*flake+.19*chop);
      float density=(.84-.54*crack)*(.946+.07*wave);
      float glow=exp(-1.62*d);
      vec3 color=mix(vec3(.30,.599,.638),vec3(.72,.86,.62),clamp(.55-.38*m.y+grain*.18,.0,1.));
      float tail=exp(-abs(m.x+.28*chop)*1.13)*exp(-abs(m.y)*.414);
      float streak=tail*smoothstep(.61,1.02,grain+.33*chop)*smoothstep(.39,1.12,m.y);
      surface+=color*(.158*glow+.71*streak+disc*density)*.564*poolMoon.w;
    }
    surface+=foamTint*flash*.41;
    return mix(main,surface,smoothstep(8.35,9.60,-z));
  }`;var at=2*Math.PI,Je=1,O=2,go=3,Yt=4,Gl=5,Hl=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],RM=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],sd=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],od=e=>{let t=Math.hypot(...e);return t<1e-7?null:e.map(r=>r/t)},Km=e=>[0,1,2].map(t=>e.reduce((r,i)=>r+i[t],0)/e.length),Jm=(e,t,r,i,n,a)=>Array.from({length:n},(s,o)=>{let l=o*at/n+a;return[e+Math.cos(l)*i,t,r+Math.sin(l)*i]}),Vl=(e,t,r,i,n)=>[[e-i/2,t,r-n/2],[e+i/2,t,r-n/2],[e+i/2,t,r+n/2],[e-i/2,t,r+n/2]],CM=e=>[e>>16&255,e>>8&255,e&255];function On(e){let t=e>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function os(e,t){let r=[],i=[],n=[],a=[],s=[0,0,0,0],o=null,l=([b,S,E])=>{let[T,w,R,C]=s,A=Math.cos(C),L=Math.sin(C);return[T+b*A-E*L,w+S,R+b*L+E*A]},c=(b,S,E,T,w)=>{let R=s;s=[...l([b,S,E]),T+R[3]],w(),s=R};function h(b,S,E,T,w){let R=o;o=[...l([S,E,T]),b],w(),o=R}function f(b,S,E=0,T=null){let w=b.map(l),R=Km(w),C=od(sd(Hl(w[1],w[0]),Hl(w[2],w[0])));C&&(T&&RM(C,Hl(R,l(T)))<0&&(w.reverse(),C=C.map(A=>-A)),r.push({vertices:w,normal:C,center:R,rgb:CM(S),material:E,double:!T,bone:o}))}function p(b,S,E,T=0,w=E){let R=Km(b.concat(S)),C=b.length;C>2&&f(b,E,T,R),S.length>2&&f(S,w,T,R);for(let A=0;A<C;A++){let L=(A+1)%C,P=S.length===1?[b[A],b[L],S[0]]:[b[A],b[L],S[L],S[A]];f(P,E,T,R)}}function x(b,S,E,T,w,R,C,A=0,L=C){p(Vl(b,S,E,T,R),Vl(b,S+w,E,T,R),C,A,L)}function v(b,S,E,T,w,R,C,A,L,P=0){p(Vl(b,S,E,T,R),C&&A?Vl(b,S+w,E,C,A):[[b,S+w,E]],L,P)}function m(b,S,E,T,w,R,C=12,A=T,L=0,P=R,I=0){p(Jm(b,S,E,T,C,I),A>0?Jm(b,S+w,E,A,C,I):[[b,S+w,E]],R,L,P)}function g(b,S,E,T,w=5,R=0){let C=od(Hl(S,b));if(!C)return;let A=od(sd(C,Math.abs(C[1])>.95?[1,0,0]:[0,1,0])),L=sd(C,A),P=[b,S].map(I=>Array.from({length:w},(F,D)=>{let B=D*at/w;return I.map((G,q)=>G+E*(Math.cos(B)*A[q]+Math.sin(B)*L[q]))}));p(P[0],P[1],T,R)}function u(b,S,E,T,w,R,C=Je){f([[b-T/2,S,E],[b+T/2,S,E],[b+T/2,S+w,E],[b-T/2,S+w,E]],R,C)}function _(b,S,E,T,w,R=.7){i.push({at:l([b,S,E]),r:T,color:w,strength:R})}function d(b,S,E,T,w){n.push({at:l([b,S,E]),length:T,color:w})}function y(b,S,E,T,w={}){a.push({type:b,at:l([S,E,T]),...w})}function M(b,S,E,T,w,R,C=la){let A=Math.cos(w+s[3]),L=Math.sin(w+s[3]),P=l([S,E,T]),I=([D,B,G])=>[D*A-G*L,B,D*L+G*A],F=D=>I(D).map((B,G)=>P[G]+R*B);for(let D of b.faces){let B=D.vertices.map(q=>F(ss(q,D.bone,C))),G=I(ss(D.normal,D.bone,C,!0));r.push({...D,vertices:B,normal:G,center:F(ss(D.center,D.bone,C)),bone:null})}for(let D of b.glows)i.push({...D,at:F(D.at),r:D.r*R});for(let D of b.flags)n.push({...D,at:F(D.at),length:D.length*R})}return t({at:c,joint:h,place:M,face:f,loft:p,drum:m,box:x,roof:v,beam:g,pane:u,glow:_,flag:d,accent:y}),{id:e,faces:r,glows:i,flags:n,accents:a}}var la=Object.freeze([0,0,0,0]);function ss(e,t,r,i=!1){if(t&&t[3]===5)return i||!r[3]?e:[e[0],e[1]+r[3],e[2]];if(!t||!r[t[3]-1])return e;let n=r[t[3]-1],a=Math.cos(n),s=Math.sin(n),o=i?0:t[0],l=i?0:t[1],c=i?0:t[2],h=e[0]-o,f=e[1]-l,p=e[2]-c;return t[3]===1?[o+h*a-p*s,e[1],c+h*s+p*a]:[o+h*a-f*s,l+h*s+f*a,e[2]]}function Qm(e){let t=0;for(let l of e.faces)t+=(l.vertices.length-2)*3;let r=new Float32Array(t*3),i=new Float32Array(t*3),n=new Float32Array(t*4),a=new Float32Array(t*4),s=0,o=0;for(let l of e.faces){let c=l.vertices,h=l.rgb[0]/255,f=l.rgb[1]/255,p=l.rgb[2]/255;for(let x=1;x<c.length-1;x++)for(let v=0;v<3;v++){let m=c[v?x+v-1:0];r[s]=m[0],r[s+1]=m[1],r[s+2]=m[2],i[s]=l.normal[0],i[s+1]=l.normal[1],i[s+2]=l.normal[2],n[o]=h,n[o+1]=f,n[o+2]=p,n[o+3]=l.material,l.bone&&(a[o]=l.bone[0],a[o+1]=l.bone[1],a[o+2]=l.bone[2],a[o+3]=l.bone[3]),s+=3,o+=4}}return{position:{size:3,data:r},normal:{size:3,data:i},joint:{size:4,data:a},surface:{size:4,data:n}}}var LM=[["merlin","梅林","good","兜帽下的一点星光，金绶斜披过肩。","辨认潜伏的邪恶同伴，暗中引导远征。"],["percival","派西维尔","good","银盔如隼，双手拢在身前。","辨别梅林和莫甘娜，掩护梅林。"],["servant","忠臣","good","兜帽下是整面鸢盾，盾心有金色徽记。","观察组队和投票，协助远征成功。"],["assassin","刺客","evil","暗红兜帽与交叠的短披肩，斗篷斜落。","隐藏立场，寻找真正的梅林。"],["morgana","莫甘娜","evil","覆面长纱，月牙杖中悬着一颗星。","让派西维尔误认你是梅林。"],["mordred","莫德雷德","evil","尖冠与面甲连为一体，双肩如峰。","梅林看不见你。隐藏立场，阻碍远征。"],["oberon","奥伯伦","evil","兜帽下衣褶层叠，肩章上有独冠。","不与其他邪恶角色相认，独自寻找同伴。"],["minion","爪牙","evil","玄铁兜帽，手持一柄长矛。","与邪恶同伴配合，设法阻碍远征。"]],si=Object.fromEntries(LM.map(([e,t,r,i,n])=>{let a=e==="servant"?"loyal-servant":e;return[e,{key:e,name:t,side:r,signature:i,goal:n,painting:"./art/avalon/figures/"+a+"-v6.webp",seal:"./art/avalon/seals/"+a+(e==="percival"?"-v10":"-v5")+".jpg"}]})),Wl=Object.fromEntries(Object.values(si).map(e=>[e.name,e])),cn=1512995,ld=592146,$l=16771241,IM={merlin:[2368310,4210769,5325878,11632976,16700547,16772783],percival:[2499377,3684423,6510944,11704956,16772034,16768398],servant:[2564914,4340033,6574918,12029022,15912342,16769442],assassin:[2169127,4403261,5845306,10041394,14841936,16750709],morgana:[2627879,4990005,8989754,12872019,16755327,16763801],mordred:[2365735,4337984,4470077,8929851,13793106,16733748],oberon:[2367538,4207942,5587014,9921355,15243630,16759418],minion:[2104105,3551804,6308410,9982020,15045479,16738367]};function e0(e,t,r,i,n,a=.2){let s=i/2,o=n/2,l=Math.min(s,o)*a;return[[e-s+l,t,r-o],[e+s-l,t,r-o],[e+s,t,r-o+l],[e+s,t,r+o-l],[e+s-l,t,r+o],[e-s+l,t,r+o],[e-s,t,r+o-l],[e-s,t,r-o+l]]}function t0(e,t){let[r,i,n,a,s,o]=IM[t],{box:l,loft:c,beam:h,drum:f,face:p,at:x,joint:v,glow:m}=e,g=(A,L,P,I,F,D)=>m(A,L,P,I,F,D),u=(A,L,P,I,F,D,B=r,G=0)=>l(A,L-F/2,P,I,F,D,B,G),_=(A,L,P,I,F,D,B,G=0,q=.22)=>c(e0(A,L,P,I,D,q),e0(A,L+F,P,I,D,q),B,G),d=(A,L,P,I,F=O)=>h(A,L,P,I,5,F),y=(A,L,P,I,F,D,B=O)=>{let G=[[A-I,L,P],[A,L+F,P],[A+I,L,P],[A,L-F,P]];for(let q=0;q<4;q++)p([G[q],G[(q+1)%4],[A,L,P+I*.6]],q===0?o:D,q===0?Je:B)},M=(A,L,P,I,F=o)=>{u(A,L,P,I*1.7,I*.24,4,F,Je),u(A,L,P,I*.24,I*2.5,4,F,Je),y(A,L,P+2,I*.43,I*.58,$l,Je)},b=(A,L,P,I,F,D,B,G,q=1,Z=26)=>{for(let re=0;re<Z;re++){let he=D+(B-D)*re/Z,j=D+(B-D)*(re+1)/Z,ee=(de,J)=>[A+Math.cos(de)*J,L+Math.sin(de)*J*q,P],ne=re<Z*.44?G:s;p([ee(he,I-F),ee(he,I),ee(j,I),ee(j,I-F)],ne,O),p([ee(he,I),[...ee(he,I).slice(0,2),P-4],[...ee(j,I).slice(0,2),P-4],ee(j,I)],a,O)}};function S(A,L,P,I,F){if(A==="merlin"||A==="minion"||A==="percival"){for(let D of[-1,1])d([L-D*F,P,I],[L,P+F*.49,I],1.7,s),d([L-D*F,P,I],[L,P-F*.49,I],1.7,a);y(L,P,I+1,F*.23,F*.41,o),A==="merlin"&&b(L,P,I-1,F*.74,1.5,0,at,a)}else if(A==="servant"){d([L-F,P+F*.65,I],[L+F,P+F*.65,I],2.2,s);for(let D of[-1,1])d([L+D*F,P+F*.65,I],[L+D*F*.76,P-F*.24,I],2,a),d([L+D*F*.76,P-F*.24,I],[L,P-F,I],2,s);d([L,P+F*.95,I+1],[L,P-F*1.28,I+1],1.9,s)}else if(A==="morgana")b(L,P+F*.98,I,F*.87,3,Math.PI*.95,at+.16,a),b(L,P-F*.98,I,F*.87,3,-.16,Math.PI+.16,a),M(L,P,I+2,F*.28);else if(A==="mordred"){b(L,P,I,F*.62,F*.17,0,at,s);for(let D=0;D<8;D++){let B=q=>[L+Math.cos(q)*F*.57,P+Math.sin(q)*F*.57,I],G=D*at/8;p([B(G-.21),B(G+.21),[L+Math.cos(G)*F,P+Math.sin(G)*F,I]],s,O)}y(L,P,I+1,F*.16,F*.26,o)}else if(A==="oberon"){for(let D=-1;D<=1;D++)u(L+D*F*.61,P,I,4,D===0?1.5*F:F,4,s,O);u(L,P-F*.34,I,F*1.44,4,4,a,O),M(L+F*.88,P+F*.83,I+2,3)}else A==="assassin"&&(b(L,P,I,F,F*.24,.7,5.7,a),M(L+F,P,I,5))}let E=["merlin","morgana","mordred","oberon"].includes(t),T=t==="merlin"||t==="morgana"||t==="oberon";f(0,-110,0,98,7,cn,16,106),f(0,-103,0,106,5,a,16,106,O),f(0,-98,0,106,11,r,16,99,O),f(0,-87,0,99,3,s,16,95,O),f(0,-84,0,95,2,cn,16,95);for(let A=0;A<16;A++)x(0,0,0,A*at/16,()=>u(0,-93,102,A%4?4:10,4,4,A%4?a:o,O));let w=t==="assassin"?-32:t==="morgana"?-24:t==="percival"?-13:0;for(let A=-5;A<=5;A++){let L=A*.344,P=t==="assassin"?9-Math.max(0,A)*.8:9;for(let I=0;I<P;I++){let F=I/8,D=68+F*F*34+(A%2===0?8:0),B=Math.sin(L)*D+w*F*F,G=-Math.cos(L)*D*.85-12,q=87-I*19.1,Z=A%2?r:i;x(B,q,G,-L,()=>{u(0,0,0,36+F*10,24,19,Z),u(0,1,-9,12,23,4,A%2?cn:r),Math.abs(A)===5&&u(A<0?-11:11,0,-1,5,23,22,a,O),I===8&&(u(0,-10,0,42,4,20,a,O),u(0,-14,0,41,7,21,r))})}}x(w*.09,0,-90,Math.PI,()=>{for(let A=0;A<6;A++)u(0,74-A*12,0,54-A*4,15,5,cn);S(t,0,54,5,17),t==="merlin"&&d([0,81,6],[0,29,6],2,a);for(let A of[-1,1])for(let L=0;L<9;L++){let P=L/8,I=A*(46+P*P*23)-w*P*P+w*.09;u(I,86-L*19,22*P*P-12,4,20,4,L===7?s:n,O),L===7&&y(I,86-L*19,23*P*P-8,5,8,a)}});for(let A of[-1,1])u(A*26,-22,0,35,99,42,r),u(A*26,-49,5,40,52,47,n,O),u(A*26,-64,11,41,29,62,cn),u(A*26,-76,15,44,11,67,i),u(A*26,-70,32,38,6,26,a,O);if(E)for(let A=0;A<8;A++){let L=16-A*12;_(0,L,-5,90+7*A,14,61+A*6,r),u(-23-A*3,L+6,29+A*3,10,14,5,i),u(4+A*.6,L+6,28+A*3,7,14,4,n),u(6+A*.6,L+6,31+A*3,2.5,14,2.5,a,O),u(39+A*2,L+6,27+A*3,9,14,8,i),A===7&&_(0,L,-4,140,4,101,a,O)}if(_(0,3,-3,101,90,70,i),_(0,1,0,104,16,74,cn),u(0,9,39,21,13,6,a,O),!T){for(let A=0;A<5;A++){let L=42+A*4;u(0,25+A*14,24,L*2,16,29,A%2?i:n,O),u(0,19+A*14,39,L*2,4,5,a,O)}u(0,47,42,7,69,6,s,O)}for(let A of[-1,1]){let L=A*63;v(A<0?2:3,L,84,-6,()=>{u(L,45,-1,32,102,46,r),u(L,2,8,33,30,40,i,O),u(L,-16,16,28,17,28,cn);for(let P=0;P<3;P++){let I=t==="mordred"?P*4:0;_(L+A*(6+I),68+P*10,-4,51-P*3,12,70-P*3,P===2?n:i,O),u(L+A*(6+I),70+P*10,31-P*1.4,48-P*3,3,3,P===2?s:a,O)}if(t==="mordred"){for(let P=0;P<3;P++)u(A*(88+P*8),95+P*6,1,22-P*4,11,46-P*13,n,O);u(A*107,111,2,10,4,20,s,O)}t==="oberon"&&A===1&&S("oberon",70,80,34,13)})}let R=t==="percival"||t==="mordred",C=t==="morgana";if(v(1,0,105,0,()=>{if(R){let A=t==="mordred",L=A?2828084:6512481;_(0,101,1,135,104,113,L,O,.33),_(0,204,-2,115,21,99,n,O,.36),_(0,221,-2,82,12,74,i,O);for(let P of[-1,1]){_(P*62,128,-5,22,70,78,n,O),u(P*58,145,40,20,81,41,L,O),u(P*56,144,61,5,76,7,a,O),u(P*26,158,58,52,14,6,ld);for(let I=0;I<5;I++){let F=P*(11+I*10),D=165+I*4;u(F,D,64,13,8,8,I<3?s:a,O),u(F,D-9,64,14,9,5,ld),u(F,D-8,67,10,3,5,A?14894393:16768931,Je)}for(let I=0;I<3;I++)u(P*(18+I*12),125,61,6,27+I*5,5,A?cn:i);if(!A){for(let I=0;I<4;I++)u(P*(9+I*13),181+I*6,57-I*3,14,18,13,n,O);u(P*69,171,11,11,24,22,s,O)}}u(0,151,67,14,106,18,A?cn:s,O),u(0,171,77,6,75,8,A?a:$l,O);for(let P=0;P<5;P++){_(0,110+P*16,-51,118-P*3,7,18,P%2?n:i,O);for(let I of[-1,1])u(I*69,134+13*P,-8-P*4,9,6,40,P%2?i:a,O)}if(A){_(0,200,0,155,12,137,n,O),_(0,209,0,149,4,126,a,O),_(0,213,0,145,6,119,i,O);for(let P=0;P<10;P++)x(0,0,0,P*at/10,()=>{let I=P===0?59:P%2===0?50:26;u(0,221+I*.27,54,21,I*.64,20,n,O),u(0,221+I*.7,55,12,I*.36,13,a,O),u(0,220+I*.94,54,5,I*.26,6,s,O),u(0,211+I*.46,65,4,I*.72,3,a,O)});y(0,209,74,10,14,14895672)}else{for(let P=0;P<6;P++)u(0,191+P*10,57-P*7,17,14,19,a,O),u(0,197+P*10,65-P*7,7,11,10,$l,O);y(0,149,78,12,32,s);for(let P of[-1,1])for(let I=0;I<4;I++)u(P*(14+I*11),139-I*4,66-I*2,13,29-I*3,7,n,O),u(P*(14+I*11),147-I*5,69-I*2,14,4,4,a,O)}}else{let A=C?2693414:t==="assassin"?3153971:r,L=t==="merlin"?7:t==="assassin"?6:5,P=t==="assassin"?-11:C?3:0;_(0,102,-14,146,103,111,A,0,.34);for(let I=0;I<L;I++){let F=I/(L-1),D=144-110*F;_(P*F,200+I*9,-9+15*F,D,11,124-79*F,I===L-1?n:i,0,.28),F>.65&&u(P*F,204+I*9,49-22*F,D*.52,7,6,n,O)}u(0,150,46,117,99,27,ld);for(let I of[-1,1])for(let F=0;F<4;F++)u(I*(35+6*F),190-19*F,-68,12,24,7,F%2?r:i),u(I*72,187-17*F,-21+F*7,8,20,15,F%2?r:i);u(0,152,-70,6,105,6,i),y(0,184,-74,5,8,n);for(let I of[-1,1]){u(I*58,147,44,25,101,39,A);for(let F=0;F<6;F++){let D=I*(57-F*10)+P*F/7,B=171+F*7;u(D,B+9,52,22,26,30,i),u(D,B,67,16,6,6,F>3?s:a,O),u(D,B-5,66,15,5,4,n,O)}for(let F=0;F<6;F++){let D=I*(58+(F<3?1:4));u(D,105+11*F,64,7,13,7,F>=4?a:n,O),u(I*72,130+F*11,9,6,16,60,i)}}if(u(P*.6,212,67,13,11,9,s,O),t==="merlin"){M(0,154,64,18);for(let I of[-1,1])u(21*I,154,65,3,3,3,s,Je);for(let I=0;I<4;I++)u(0,219+I*9,50-I*7,8,11,10,a,O)}if(t==="assassin"){for(let I of[-1,1])u(I*21,147,60,11,3,3,13522240,Je);for(let I=0;I<3;I++)u(-14+I*8,111+9*I,61,104-I*5,10,9,i)}if(C){for(let I=-3;I<=3;I++){let F=I===0?43:Math.abs(I)===2?31:17;u(I*18,206+F*.45,44,12,F,23,a,O),y(I*18,206+F,47,6,9,s)}for(let I of[-1,1])u(I*68,115,24,23,127,65,r),u(I*70,127,59,6,100,7,n),u(I*50,149,64,6,55,5,a,O),u(I*28,158,61,19,4,4,s,O),u(I*21,130,61,8,42,5,i);y(0,191,70,10,19,15231315),u(0,131,64,5,52,5,a,O)}t==="oberon"&&(b(0,160,-50,110,4,0,at,a,1,40),b(0,160,-48,95,2,0,at,s,1,36),M(88,222,-46,10)),t==="minion"&&(u(0,125,61,85,10,5,i),u(-24,121,65,21,8,3,n))}}),t==="merlin"){g(0,154,66,28,16760142,.5);for(let A=0;A<10;A++)u(-49+A*10,89-A*11,42,23,16,14,a,O),u(-55+A*10,90-A*11,50,9,12,5,s,O),u(55+A*2,62-A*14,39,14,23,15,i),u(45+A*2,62-A*14,46,5,19,6,a,O);S("merlin",-41,84,57,19);for(let A=0;A<7;A++)u(-53-A*4,35-A*17,38+A*2,14,21,16,i)}else if(t==="servant"){for(let A=0;A<11;A++){let L=A<4?102:102-(A-4)*14,P=53-A*12;u(24,P,66,L,14,17,a,O),u(24,P,76,Math.max(3,L-12),12,6,5325623,O)}u(24,54,72,111,6,21,s,O),u(24,2,83,5,90,5,s,O),u(24,29,84,29,4,5,s,O);for(let A of[-1,1])d([24+28*A,13,82],[24+21*A,-14,82],2.2,s),d([24+21*A,-14,82],[24,-29,82],2.2,s);for(let A=0;A<3;A++)u(10+A*11,59,72,9,16,17,i,O)}else if(t==="percival"){for(let A of[-1,1])for(let L=0;L<4;L++)u(A*(58-L*13),27+L*5,30+L*11,28,22,24,n,O),u(A*(56-L*13),34+L*5,39+L*11,26,5,7,a,O);u(0,43,76,43,21,20,n,O);for(let A=0;A<4;A++)u(-15+10*A,42,86,6,16,5,a,O);u(0,-14,71,9,119,9,i,O),u(0,-18,79,4,103,5,$l,O),u(0,21,76,63,7,12,a,O),S("percival",0,20,86,14)}else if(t==="morgana"){for(let A=0;A<11;A++){let L=-31+Math.sin(A*.58)*21;u(L,69-A*14,47,23,16,14,n),u(L+11,69-A*14,54,5,14,6,s,O)}d([110,-77,42],[110,185,42],3.8,a),b(110,217,42,38,8,-Math.PI*1.26,Math.PI*.26,s),M(110,218,43,11),g(110,218,43,23,16741960,.58),y(110,170,46,8,13,s),u(91,34,39,57,25,19,n,O);for(let A=0;A<3;A++)u(109,26+A*8,52,19,6,10,i,O);for(let A=0;A<8;A++)u(-58-A*6,65-16*A,17+A*3,18+A*2,19,23,i),u(-64-A*6,59-16*A,27+A*3,6,17,6,a,O)}else if(t==="mordred"){S("mordred",0,62,62,24),g(0,158,69,24,14037032,.33),u(0,-24,56,5,97,6,10699320,O);for(let A of[-1,1])for(let L=0;L<7;L++)u(A*(53+3*L),47-17*L,34,13,21,13,r),u(A*(58+3*L),47-17*L,39,4,18,5,a,O)}else if(t==="oberon")for(let A=0;A<5;A++)for(let L of[-1,1]){let P=77-A*24,I=57+A*2;d([L*I,P+12,39],[0,P-16,61],9,i,0),d([L*I,P+16,47],[0,P-11,67],2.6,A===0?s:n)}else if(t==="minion"){u(-97,49,47,8,255,8,n,O),y(-97,194,48,15,34,a),S("minion",-97,180,59,18),u(-82,9,42,44,24,22,i);for(let A=0;A<4;A++)u(-96,-2+A*7,57,18,6,12,n,O);for(let A=0;A<4;A++)u(6,32-A*17,49,83-A*7,6,6,i,O)}else{for(let A=0;A<10;A++)u(-56+A*13,96-A*5,49,20,28,22,i),u(-56+A*13,90-A*5,61,17,5,7,n,O);S("assassin",31,61,66,15);for(let A=0;A<4;A++)u(-67+9*A,87-17*A,52,19,20,14,i);d([68,2,44],[40,-53,65],4,s),u(69,4,43,16,10,11,a,O);for(let A=0;A<7;A++)u(-66-A*6,41-A*15,13,19,22,53,i)}}var mt=14654531,Ui=16771244,pr=16773584,ki=10444845,_t=1052700,jl=2104880,ls=4014675,Ni=11978975,ql=8579041,pt=[-1,1];function ca(e){let{box:t,loft:r,beam:i,face:n,drum:a,joint:s}=e,o=(m,g,u,_,d,y,M,b=0,S=M)=>t(m,g-d/2,u,_,d,y,M,b,S);function l(m,g,u,_,d,y){let M=_/2,b=d/2,S=Math.min(M,b,y);return[[m-M+S,g,u-b],[m+M-S,g,u-b],[m+M,g,u-b+S],[m+M,g,u+b-S],[m+M-S,g,u+b],[m-M+S,g,u+b],[m-M,g,u+b-S],[m-M,g,u-b+S]]}function c(m,g,u,_,d,y,M,b=0,S=8,E=M){r(l(m,g-d/2,u,_,y,S),l(m,g+d/2,u,_,y,S),M,b,E)}function h(m,g,u,_,d=0){r(m.map(([y,M])=>[y,M,g-u/2]),m.map(([y,M])=>[y,M,g+u/2]),_,d)}function f(m,g,u,_,d,y=pr){let M=[[m-_,g,u],[m,g+_*1.25,u],[m+_,g,u],[m,g-_*1.25,u]];for(let b=0;b<4;b++)n([M[b],M[(b+1)%4],[m,g,u+_*.65]],b===0?y:d,b===0?Je:O)}function p(m,g,u,_,d,y,M=14){let b=S=>[m+Math.cos(S*at/M)*_,g+Math.sin(S*at/M)*_,u];for(let S=0;S<M;S++)i(b(S),b(S+1),d,y,4,O)}function x(m,g){a(0,-111,0,93,7,_t,20,101),a(0,-104,0,101,5,g,20,101,O),a(0,-99,0,101,11,m,20,95),a(0,-88,0,95,3,g,20,92,O),a(0,-85,0,91,1,2630962,20);for(let u of pt)o(u*22,-94,97,11,4,4,g,O);f(0,-94,99,6,g)}function v({cloth:m,trim:g,lining:u,hand:_,accent:d=mt,shoes:y=3481642}){x(u,d);for(let M of pt){let b=24*M;o(b,-36,0,35,68,40,u),c(b,-67,6,40,30,58,y),c(b,-81,6,42,6,60,_t),o(b,-56,1,39,9,48,g),o(b,-55,26,9,7,3,d,O);let S=65*M;s(M<0?2:3,S,66,0,()=>{c(S,33,0,34,77,46,m),c(S,68,0,40,24,51,m),o(S,5,2,36,13,48,u),o(S,10,2,37,5,49,d,O),o(S,-11,5,31,24,36,_),o(S-11*M,-8,24,12,14,11,_)})}c(0,29,0,96,111,61,m),c(0,-15,0,102,22,65,u),c(0,-24,0,103,5,66,g),o(0,20,32,27,81,6,u),o(0,83,1,83,20,59,g);for(let M of pt){o(M*32,27,33,27,98,9,m),o(M*42,8,34,10,33,7,u);for(let b=0;b<3;b++)o(M*24,3+b*17,40,5,5,4,d,O);o(M*27,31,-31,5,98,5,u)}o(0,4,-35,70,11,8,u),o(0,4,-40,19,15,5,d,O),o(0,4,-43,10,7,5,_t)}return{b:o,step:c,panel:h,gem:f,hoop:p,pedestal:x,suit:v}}var cd=[[16743990,9911334,16770749,1398615,2525561,16768432,9367211],[2697022,1381665,7365504,4272470,8665429,10363961,16701011],[16775143,12363662,16776172,2377601,4285856,16774872,7684375],[8029331,3751505,14866629,7877942,11422020,3221818,16763216],[16771288,12484989,16774875,9908550,13060955,16764300,9450569],[2304063,1250853,4671588,3228792,4745112,9404510,11790079],[11361072,7026984,15314030,3686965,5857349,10360886,16757836],[9994611,3550005,16769465,5386298,8671317,2365220,8768447],[15330288,2434611,16775148,1597012,2257260,16772543,8572401],[16758599,9911577,16770732,2253412,2850944,15704894,13336897]],r0=["赤耳白颊，孔雀绿外套搭象牙色领巾。","琥珀眼、金单片镜与暗红领结。","心形白面，蓝金披肩上扣着苍蓝宝石。","灰白鬓毛与深色高领。","粉耳长长，石榴红绒装配金别针。","黑羽长喙，外套一抹靛蓝。","圆耳棕毛，酒红领结。","眼周有深色斑纹，尾巴上有横纹。","黑色额纹、冰蓝眼，墨绿燕尾服。","鬃毛一层叠一层，围着金色领巾。"];function i0(e,t){let[r,i,n,a,s,o,l]=cd[t],{b:c,step:h,gem:f,suit:p,panel:x,hoop:v}=ca(e),m=t===0,g=t===1,u=t===2,_=t===3,d=t===4,y=t===5,M=t===6,b=t===7,S=t===8,E=t===9,T=_||y?Ni:mt;p({cloth:a,trim:s,lining:2367799,hand:r,accent:T});for(let w of pt)if(x([[w*17,19],[w*54,76],[w*28,92],[w*11,64]],41,12,s),e.beam([w*16,20,48],[w*50,75,48],2.5,T,4,O),h(w*42,58,-27,33,40,35,s),u||y)for(let R=0;R<4;R++)h(w*(29+5*R),44-R*23,-42-R*4,44,39,17,R%2?a:s);if(M||g){c(0,37,41,24,72,7,pr);for(let w of pt)x([[w*4,59],[w*29,76],[w*31,44]],54,12,o);c(0,60,57,19,19,14,11680316)}else if(_){for(let w=0;w<3;w++)h(0,65+9*w,0,106+w*4,10,93,w%2?4734280:o);for(let w=0;w<5;w++)c(-17,57-w*14,44,24,13,12,w%2?o:6902362)}else{for(let w=0;w<4;w++)h(w%2?4:0,71-w*13,45,57-w*10,15,13,o);f(0,65,54,11,u?1465026:T)}if(!u&&!y&&!M){let w=d?2:m||b||g?6:4;for(let R=0;R<w;R++){let C=m||d?33:g?17:23,A=b&&R%2?i:r;m&&R>=4&&(A=n),S&&R%2&&(A=_t),c(19+R*10,-28+R*8,-36-R*9,C,C+6,C,A)}}e.joint(1,0,98,0,()=>{let w=d?-7:0;h(0,157+w,0,150,130,126,r,0,14);for(let R of pt)c(R*35,141+w,-61,41,43,13,r);if(h(0,217+w,-3,126,18,108,r),d)for(let R of pt)c(R*37,239,-9,34,71,37,r),c(R*38,273,-9,23,13,28,r),c(R*37,241,12,17,51,7,14979979),c(R*37,263,14,10,11,5,16762535);else if(m||g||_)for(let R of pt){for(let C=0;C<4;C++)c(R*(50+5*C),219+C*16,0,52-C*12,19,46-C*6,C===3?m?_t:i:r);c(R*55,233,24,22,22,8,g?12546938:14054480),c(R*62,246,20,11,15,7,16034945),c(R*69,147,38,24,29,48,n),c(R*74,134,27,20,17,43,n)}else if(!u&&!y)for(let R of pt)h(R*56,220,0,45,41,41,S?_t:i),c(R*56,225,19,29,25,9,r),c(R*56,225,26,16,16,6,M?4334641:14385787);if(E){for(let R of pt){for(let C=0;C<6;C++){let A=C===0||C===5?66:C===3?91:81;h(R*A,99+C*26,-4,34-C*.4,44,125+C,C%2?11290909:13395494),c(R*(A-5),105+C*26,61+C*.6,29-C*.4,33,26,C%2?16623154:14843171)}h(R*34,238,-3,71,32,117,14711590),c(R*33,248,44,63,20,47,16229423)}c(0,245,15,51,47,95,15239214),c(0,231,60,38,27,27,16759105)}if(u){for(let R of pt){for(let C=0;C<4;C++)c(R*(38-6*C),176-C*22,64,73-C*11,29,16,C%2?pr:n),c(R*(68-11*C),170-C*22,70,11,27,17,15257514);h(R*38,195,63,59,22,29,n);for(let C=0;C<4;C++)c(R*(14+C*11),201-C*4,82,12,8,5,14335114);c(R*37,161,76,46,44,13,i),c(R*37,159,83,38,36,10,_t),c(R*33,165,90,10,12,4,pr,Je);for(let C=0;C<3;C++)c(R*(76-C),184-C*26,-7-C*4,18,37,57-C*3,C%2?n:15586219)}c(0,126,84,19,38,31,mt),c(0,108,95,11,19,22,ki);return}if(y){for(let R of pt)for(let C=0;C<4;C++)c(R*(57+C*5),198-C*24,-20,35,34,80,C%2?3555681:r),c(R*(44-C*7),221+C*7,-46-C*13,24,19,35,C%2?ls:r);c(0,128,82,70,31,63,_t),c(0,139,99,49,24,66,3356743),c(0,128,128,29,20,35,2564913),c(0,120,140,18,19,20,_t),c(0,152,111,16,5,44,5726852);for(let R of pt)for(let C=0;C<3;C++)c(R*(24+C*16),182+4*C,64,22,7,9,4806265)}for(let R of pt){if(!y){if((m||_||g||b||S)&&(c(R*41,133,62,54,19,15,n),c(R*55,145,62,29,19,12,n),c(R*29,118,65,48,28,20,n)),(m||_)&&(c(R*47,199,63,44,9,9,n),c(R*34,187,65,32,8,9,i),c(R*64,177,33,25,12,76,i)),b&&(c(R*41,167,71,64,39,16,i),c(R*48,154,76,48,18,12,i),c(R*51,193,64,42,9,13,n),c(R*64,144,47,35,26,49,i),c(R*49,122,61,18,13,9,n)),S){c(R*19,213,55,15,23,27,_t),c(R*34,196,62,23,7,11,i);for(let L=0;L<3;L++)c(R*(61+L*3),185-L*21,36,30,9,71,i);c(R*19,122,93,14,6,7,_t)}if(d&&c(R*47,138,65,27,9,6,16034966),(g||M||E)&&c(R*36,190,64,26,6,7,g?6706032:i),E)for(let L=0;L<3;L++)c(R*(48+L*5),125+L*26,66,11,11,12,16233289);if(m||_||b||g||M)for(let L=0;L<3;L++)c(R*(74+L),168-L*20,-16+L*5,8,12,34-L*6,L===0?i:n)}let C=b?82:66,A=165+(d?-4:0);c(R*34,A,C,23,27,8,_t),c(R*34,A-3,C+5,15,16,5,l,O),c(R*34,A,C+8,7,15,4,_t),c(R*30,A+7,C+11,7,7,4,pr,Je)}if(!y){let R=m||_?56:d?22:33;h(0,117,69,57,29,34,n);for(let C of pt)c(C*14,132,69+R*.36,30,27,R,n);if(c(0,145,69+R*.83,27,15,14,d?13260903:_t),c(0,138,69+R*.88,14,9,10,d?12740463:_t),S||g||d)for(let C of pt)for(let A=0;A<2;A++)e.beam([C*27,129+A*7,89],[C*76,124+A*16,83],1.4,g?Ui:8481385,4);d&&c(0,113,86,15,12,11,pr),S&&c(0,214,62,8,38,13,_t),g&&(v(35,163,83,26,3,mt,12),e.beam([61,161,84],[73,186,51],3,mt,4,O),e.beam([57,143,85],[72,85,59],1.7,mt,4,O),f(72,94,60,6,Ui))}})}var ua=[["新月","象牙白面具，额前一弯月，黑羽簇成冠。",1271139,534843,16770734,2497838,16765828],["金狮","金鬃团成卷，狮面下是一层层丝质领巾。",2109517,1055278,15904334,6305563,15579748],["长喙","三角帽镶着金边，银白长喙向下弯。",2179408,1516088,16772562,12102307,15841639],["翠蝶","鎏金线勾出四片翡翠蝶翼。",1402469,730683,1620136,3153968,16764793],["曜日","兜帽围着一整圈金色日芒。",1269873,1058103,16434015,3219769,16301908],["丑角","黑白菱格交错，尖帽两端各坠一枚铃。",3748936,1775659,16772033,3416879,14789470],["银鸮","银羽层叠，眼角上扬，肩上披着孔雀羽。",484199,599611,14738403,11511968,14476522],["蔷薇","黑金卷纹面具，发鬓别着一朵红玫瑰。",6697274,2235698,3416882,2496040,15248723],["霜鹿","银角分枝，蓝珐琅面具下系着白色领巾。",1527448,860227,1467839,1055025,14281983],["朱羽","红羽缀金，眉心嵌着一枚琥珀。",9970482,4919846,12854067,2168357,16761424]],Xl=1153415,vo=12154166,ud=10298676;function n0(e,t){let[,,r,i,n,a,s]=ua[t],{b:o,step:l,panel:c,gem:h,suit:f}=ca(e),p=t===1||t===4||t===6?O:0,x=t===8?2202866:t===9||t===7?13705798:t===6?ql:t===5?Ui:Xl,v=(g,u,_,d)=>e.beam(g,u,_,d,5,O),m=t===4||t===0||t===3||t>=7;f({cloth:r,lining:i,trim:s,accent:s,hand:t===5?pr:i});for(let g=0;g<5;g++){l(0,56-g*24,-39-g*6,117+g*8,32,18,i),o(0,48-g*24,-49-g*6,93+g*8,4,4,r);for(let u of pt)o(u*(50+4*g),56-g*24,-49-g*6,8,26,5,s,O)}o(0,-50,-73,141,6,8,s,O);for(let g of pt){c([[18*g,9],[g*76,97],[g*45,104],[g*17,64]],41,11,r),v([g*16,8,49],[g*71,91,49],2.6,s);for(let u=0;u<5;u++)o(g*(42-u*5),62-u*7,51,5,5,4,s,O);if(m)for(let u=0;u<3;u++)l(g*(46+8*u),81+u*9,-11-u*10,43,39-u*5,89,r),o(g*(44+10*u),96+u*8,27-u*8,38,5,19,s,O)}if(t===1||t===2||t===8)for(let g=0;g<4;g++){l(0,71-g*15,56,40+g*7,17,12,g%2?16047542:pr);for(let u of pt)o(u*(13+g*2),70-g*15,64,6,15,5,13612945)}else if(t===5){for(let g=0;g<13;g++){let u=at*g/13;l(72*Math.cos(u),76+6*Math.sin(u),58*Math.sin(u),33,23,29,pr),o(72*Math.cos(u),66+6*Math.sin(u),58*Math.sin(u),24,5,25,s,O)}for(let g of pt)for(let u=0;u<3;u++)h(g*30,44-u*26,41,12,u%2?pr:s)}else if(t===6)for(let g of pt)for(let u=0;u<5;u++){let _=g*(47+u*11),d=57+u*4;c([[_-g*16,d+13],[_,d+33],[_+g*18,d+28],[_+g*9,d-13]],36-u*2,14,u%2?Xl:r),h(_,d+18,49-u*2,7,ql)}else{o(0,44,42,27,60,11,i);for(let g=0;g<3;g++)h(0,48-g*22,51,6,s)}h(0,66,70,13,x,Ui),e.joint(1,0,103,0,()=>{l(0,156,-8,149,129,119,a,0,15),l(0,219,-9,115,16,101,a),o(0,133,19,108,77,68,t===3?16108697:i);for(let _ of pt){if(o(_*70,165,2,23,16,109,s,O),t!==1&&t!==4)for(let d=0;d<3;d++)l(_*81,148+d*29,d%2?-16:-28,20,26,28,a),o(_*91,149+d*29,d%2?-16:-28,8,10,15,d===1?s:t===6?Ni:r,O);l(_*69,146,-13,30,98,89,a);for(let d=0;d<3;d++){let y=t===2||t===6?14800062:t===1?vo:t===8?1848921:4863297;l(_*(71+3*(d%2)),177-29*d,22,25-d,31,44,d%2?a:y),o(_*72,186-29*d,45,17,5,6,y),l(_*(47-d*5),173-28*d,-64,40,28,23,a)}(m||t===6)&&(o(_*73,109,40,5,24,6,s,O),h(_*73,100,48,9,x))}if(m||t===6){for(let _=0;_<4;_++)l(0,192-_*28,-64,70-_*12,30,46-_*4,a);o(0,139,-85,58,14,11,s,O),h(0,141,-93,12,x)}if(t>=8)return PM(e,t===8,n,s);let u=t!==3?n:16770495;l(0,163,52,129,96,36,u,p,15),l(0,112,54,101,28,39,u,p),l(0,100,58,66,12,32,u,p);for(let _ of pt)if(o(_*32,159,71,41,21,8,_t),o(_*51,166,72,13,17,8,_t),o(_*39,165,76,16,3,3,5394788),o(_*48,178,71,33,6,5,s,O),o(_*29,174,71,23,6,6,s,O),t!==6&&t!==2&&t!==3)for(let d=0;d<4;d++)o(_*(44-6*d),143-d*5,75,9,6,5,s,O),o(_*(56-3*d),125+d*6,74,5,8,4,s,O);if(t!==2&&t!==6&&t!==1&&(l(0,145,75,18,31,20,u,p),o(0,131,86,20,7,10,s,O),o(0,115,75,26,6,7,t===5?_t:ki),o(0,110,76,17,5,6,s,O)),t===0){for(let _ of pt){for(let d=0;d<6;d++){let y=(41+11*d)*_,M=211+Math.sin(d*.44)*(_<0?53:44);l(y,M,17-d*4,21,23,25,_t),o(y+8*_,M+6,28-d*4,15,14,9,r),o(y-6*_,M-9,27-d*4,14,12,7,1523021),l((29+d*9)*_,219+Math.sin(d*.41)*37,37,16,19,23,3156035),o((32+d*9)*_,227+Math.sin(d*.41)*37,52,9,9,7,d%2?r:ki)}l(_*48,211,35,36,20,26,ki,O),h(_*49,213,50,12,s);for(let d=0;d<3;d++)o(_*(23+12*d),207,65,8,6,9,mt,O)}for(let _ of pt)for(let d=0;d<4;d++)o(_*(22-3*d),200-d*5,73,8+d*2,7,6,ki,O);o(0,182,74,20,8,6,vo,O),h(0,214,68,8,x)}else if(t===1){for(let _=0;_<16;_++){let d=_*at/16,y=83*Math.cos(d),M=171+79*Math.sin(d),b=_%2?mt:vo;l(y,M,11,38,38,117+_*.17,b,O),l(y,M,69,31,29,19,s,O),o(y+4,M-2,81,14,15,7,ki),o(y+6,M+2,87,8,6,7,Ui,O)}for(let _ of pt)l(_*17,125,80,33,28,29,16039012,O),o(_*29,178,82,40,12,12,vo,O),o(_*19,113,95,14,6,4,ki);l(0,156,80,25,53,21,s,O),l(0,139,98,36,16,17,5976614),l(0,105,80,49,13,26,vo,O)}else if(t===2){l(0,215,-3,194,19,159,i),l(0,222,-5,154,35,112,i),c([[-94,209],[0,193],[96,209],[0,253]],69,23,1516856);for(let _ of pt){v([_*95,209,84],[0,251,84],5,mt),c([[_*72,211],[_*106,228],[_*98,266],[_*57,225]],28,37,i);for(let d=0;d<5;d++){let y=-53-d*12,M=218+d*11;_<0&&o(y,M,-7,24,22,19,d%2?Xl:r)}o(_*54,142,73,10,19,5,mt,O)}h(0,223,87,13,s);for(let _=0;_<6;_++)l(0,150-_*8,76+_*14,51-7*_,34-_*3,30,n),o(0,167-_*9,86+_*14,7,5,16,s,O);o(0,99,154,10,14,14,ki,O);for(let _ of pt)v([_*21,147,94],[_*6,111,155],2.3,mt)}else if(t===3){for(let _ of pt){let d=(y,M,b)=>c(y.map(([S,E])=>[_*S,E]),M,10,b,O);d([[4,151],[12,195],[99,233],[87,185],[49,157]],80,s),d([[11,155],[16,190],[91,224],[81,190],[44,164]],87,Xl),d([[10,150],[55,162],[84,143],[58,109],[23,115]],79,mt),d([[17,145],[54,157],[76,142],[55,115],[26,121]],85,1281932),d([[17,154],[30,170],[69,181],[55,158],[33,152]],94,_t);for(let y=0;y<3;y++){let M=56+y*11,b=201-y*9;h(_*M,b,96,5,ql),h(_*(62-y*14),133,92,5,Ui)}v([_*6,175,90],[_*33,212,85],2,mt),h(_*33,212,87,6,mt)}h(0,158,98,12,mt)}else if(t===4){l(0,164,-27,176,148,115,r,0,24),l(0,235,-25,126,35,106,r);for(let d=0;d<5;d++){l(0,225-d*20,-61-d*8,113-d*19,27,50,i);for(let y of pt)l(y*(84-d),210-d*24,-7,16,13,79,d%2?i:2257268)}for(let d of pt)v([d*84,207,31],[d*76,111,31],3,mt);let _=(d,y)=>[y*Math.cos(d),159+y*Math.sin(d)];for(let d=0;d<20;d++){let y=at*d/20,M=(E,T,w)=>c([_(y-.14,63),_(y+.14,63),_(y+.09,83),_(y+.035,E)],T,10,w,O);M(d%2?106:118,66,11889707),M(d%2?99:111,74,s);let[b,S]=_(y,71);h(b,S,80,6,Ui)}for(let d=0;d<3;d++)h(0,188+12*d,77,8,mt)}else if(t===5){for(let _ of pt){for(let d=0;d<5;d++)l(_*(34+d*16),222+Math.sin(d*.78)*35,5,56-d*7,37-d*3,108-d*17,(_>0?d%2:!(d%2))?pr:jl);v([_*99,226,15],[_*102,195,16],3,mt),e.drum(_*102,182,16,12,19,mt,10,9,O),o(_*102,184,18,27,5,25,Ui,O);for(let[d,y]of[[29,195],[52,136],[26,116]])c([[d*_-13,y],[d*_,y+18],[d*_+13,y],[d*_,y-18]],78,6,jl)}l(0,216,15,54,61,104,2499648),h(0,195,79,14,mt),o(0,218,66,92,8,15,s,O)}else if(t===6){for(let _ of pt){for(let d=0;d<5;d++){let y=_*(29+12*d),M=185+10*d;c([[y-13,M-28],[y+13,M-28],[y+_*17,M+23]],70-d,13,d%2?Ni:n,O),v([y,M-16,78-d],[y+_*9,M+10,78-d],2,9280689)}for(let d=0;d<4;d++)for(let y=0;y<2;y++){let M=_*(22+14*d),b=142-y*20+d*2;c([[M-11,b],[M+11,b],[M,b-24]],82-d-y*2,12,y%2?Ni:n,O)}o(37*_,158,78,44,19,9,_t),o(59*_,166,76,16,17,9,_t),l(79*_,183,-9,23,104,88,a)}c([[-19,166],[19,166],[0,100]],91,26,10267322,O),c([[-7,158],[7,158],[0,112]],107,8,pr,O)}else{for(let _ of pt){for(let d=0;d<4;d++){let y=_*(19+d*13);o(y,188+Math.sin(d*1.1)*11,75,14,8,5,s,O),o(_*(19+d*9),107+d*3,74,10,6,4,mt,O)}v([_*12,140,80],[_*13,174,80],3,s),v([_*50,188,76],[_*59,153,75],3,s),h(_*11,179,77,8,mt)}for(let[_,d,y]of[[-61,213,34],[-78,173,19],[-34,234,19]]){for(let M=0;M<6;M++){let b=at*M/6;l(_+Math.cos(b)*y*.56,d+Math.sin(b)*y*.54,62+M,y,y*.84,y,M%2?ud:13382468)}l(_,d,89,y,y,21,7805234),h(_,d+2,104,y*.28,16738400)}h(0,192,83,12,ud)}})}function PM(e,t,r,i){let{b:n,step:a,panel:s,gem:o}=ca(e),l=(f,p,x=2.6)=>e.beam(f,p,x,i,5,O);function c(f,p){let x,v;f.forEach(([m,g,u,_],d)=>{let y=f[d-1]||f[d],M=f[d+1]||f[d],b=Math.atan2(M[1]-y[1],M[0]-y[0]),S=Math.sin(b)*_,E=Math.cos(b)*_,T=t?_:_*.45,w=[m,g,u+T],R=_?[[m-S,g+E,u],w,[m+S,g-E,u],[m,g,u-T]]:[w];x&&(e.loft(x,R,p,O),t||l(v,w,_?2.2:1.5)),x=R,v=w})}let h=t?15067629:16770743;a(0,165,54,132,98,37,r,O,14),a(0,116,59,96,35,37,h),a(0,100,59,69,13,32,h);for(let f of pt){let p=(x,v,m)=>s(x.map(([g,u])=>[f*g,u]),v,7,m,O);for(let x=0;x<3;x++){let v=f*(59-18*x),m=197+x*8;a(v,m,-55-x*8,46,39,45,t?1189965:jl),n(v,m+8,-78-x*8,21,5,4,t?2442361:4793395)}if(l([f*64,172,-66],[0,141,-90],3),p([[4,146],[15,174],[67,186],[59,155],[33,143]],78,i),p([[10,150],[19,168],[60,178],[54,157],[31,148]],83,_t),p([[10,143],[54,144],[51,126],[27,108]],77,r),l([13*f,140,82],[31*f,110,82]),l([11*f,182,77],[58*f,199,70]),l([27*f,187,76],[43*f,202,76],2),l([44*f,202,76],[52*f,202,76],2),o(f*54,191,76,4,i),o(49*f,136,83,5,i),t){let x=(...v)=>c(v.map(([m,g,u,_])=>[m*f,g,u,_]),i);x([36,199,48,10],[58,226,45,10],[89,232,37,9],[108,245,28,7],[112,262,18,4],[106,271,13,0]),x([56,225,45,7],[47,244,47,5],[52,260,47,0]),x([81,229,39,8],[72,250,32,6],[82,271,22,0]),x([100,239,30,5],[95,255,26,0]),p([[51,195],[85,201],[93,220],[62,214]],49,i),p([[61,199],[81,205],[87,215],[67,210]],54,r),l([f*8,174,86],[f*18,137,96])}else{for(let x=0;x<3;x++){let v=140+x*23;c([[f*53,v,62,10],[f*76,v+6,51,13],[f*(91+x*4),v+26,36,0]],x===1?ud:r)}o(f*73,101,49,12,i),o(f*73,101,53,8,15214383)}}if(t)a(0,147,79,19,70,21,h,O),a(0,124,89,51,33,38,h,O),a(0,134,108,31,15,17,_t),n(-5,138,117,11,3,2,6648207),n(0,118,109,4,14,6,_t),n(0,111,108,38,4,6,_t),o(0,197,90,17,i),o(0,197,95,13,567551,Ni);else{c([[-9,193,55,9],[-27,222,54,22],[-58,244,38,20],[-93,246,20,11],[-115,229,4,0]],r),c([[12,196,59,13],[48,219,38,21],[72,246,27,12],[75,266,15,0]],14695208),c([[0,200,62,12],[11,231,52,24],[-2,256,34,15],[-41,270,19,0]],r);for(let f=0;f<3;f++)l([-34-14*f,225+9*f,60-f*9],[-52-14*f,218+8*f,46-f*8],1.9),l([7,218+13*f,70-8*f],[-11,228+12*f,59-8*f],1.9);e.loft([[-12,173,77],[12,173,77],[20,136,78],[-20,136,78]],[[0,124,109]],i,O),n(0,112,79,27,7,8,mt,O),o(0,197,81,20,i),o(0,197,88,14,16745493)}}var Fi={chief:[0,"深蓝制服、金肩章，银色的额发向一侧梳起。",2635610,1120300,5400718,2696503,16168322],officer:[1,"卷起衬衫袖口，黑背带之间垂着一枚金徽。",15590089,2828858,11836293,2169896,14525296],boss:[2,"金边墨镜、短须与敞开的酒红衬衫。",3679535,1775400,7222336,2958386,13865317],insider:[3,"齐耳黑发、金耳坠和一片绯红的高领。",2170673,1381670,4605013,1578280,16758670],double:[4,"一半金边墨镜，一半银色额发。",2564921,1250085,6501443,2892597,14389604]},a0=10362935,DM=13948638,UM=16771479,hd=2703457;function s0(e,t){let[,,r,i,n,a,s]=Fi[t],{b:o,step:l,panel:c,gem:h,suit:f,hoop:p}=ca(e),x=t==="officer",v=t==="insider",m=t==="double",g=d=>t==="chief"||m&&d<0,u=d=>t==="boss"||m&&d>0,_=(d,y,M,b)=>e.beam(d,y,M,b,5,O);f({cloth:r,trim:n,lining:i,hand:s,accent:x?9859154:v?10188945:mt,shoes:_t});for(let d of pt){let y=d*65,M=g(d)?Fi.chief[4]:n,b=g(d)?hd:r,S=x?r:g(d)?pr:u(d)?a0:7607595;if(o(d*13,50,41,26,65,16,S),c([[d*5,70],[d*18,48],[d*42,80],[d*9,94]],53,8,g(d)||x?pr:S),!x){o(d*30,23,42,36,91,11,b),c([[d*13,11],[d*47,57],[d*30,82],[d*9,49]],52,8,M),e.beam([d*13,11,57],[d*45,55,57],2,g(d)?Ni:v?7168628:10309972,4);for(let E=0;E<2;E++)o(d*21,5-E*16,50,6,6,5,g(d)?mt:7890544,O)}if(g(d)){l(y,73,0,41,12,52,hd);for(let E=0;E<3;E++)o(d*(49+10*E),79,4,5,5,47,mt,O);o(d*33,34,52,23,6,5,7637406),(d>0||m)&&(c([[d*21,53],[d*41,53],[d*39,39],[d*30,32],[d*22,39]],59,6,mt,O),h(d*31,45,64,6,UM)),o(d*29,-6,49,54,14,11,_t),o(d*4,-6,56,11,12,7,mt,O),o(d*6,36,51,12,67,4,_t);for(let E=0;E<2;E++)o(d*36,26,-35,4,82,6,hd)}u(d)&&(o(d*16,57,56,9,41,6,12399696),c([[0,47],[d*12,75],[d*10,85],[0,88]],59,6,s),d===1&&c([[21,32],[30,42],[44,34]],58,5,a0),o(d*28,31,-35,28,78,8,4793137)),x&&(o(d*35,32,48,13,108,9,2565169),o(d*34,13,54,16,10,4,8480333,O),o(d*35,12,56,10,4,4,_t),o(d*33,30,-37,16,102,7,3746105),e.beam([d*42,74,-41],[0,6,-47],6,3221553,4),_([d*30,81,56],[0,21,66],2.2,_t),e.joint(d<0?2:3,y,66,0,()=>{l(y,22,0,41,16,55,15919313),l(y,1,1,37,30,51,s),l(y,-14,1,34,15,41,s)})),v&&(l(d*60,65,-4,51,24,66,ls),e.beam([d*39,70,58],[d*52,75,33],3.4,9785426),o(d*33,30,-35,6,92,9,ls),e.beam([d*46,56,-40],[0,11,-43],3,5518664))}x&&(o(0,46,50,15,61,9,2565684),o(0,71,56,22,17,12,2696755),l(0,13,66,28,36,8,_t),h(0,15,73,13,mt,pr),l(0,-7,0,105,15,102,_t),o(0,-7,59,23,17,7,11176025,O)),v&&(l(0,80,0,99,23,82,8919090),e.beam([-36,58,62],[14,-15,60],2,8816796,4,O)),e.joint(1,0,97,0,()=>{l(0,153,3,139,117,113,s,0,12),l(0,102,15,103,19,85,s),l(0,190,-5,150,56,128,a),l(0,222,-14,119,28,96,a),l(0,143,-47,142,88,44,a);for(let d of pt){let y=d*69,M=g(d)&&m?Fi.chief[6]:s;if(m&&o(d*31,147,57,62,89,10,M),o(y,143,5,18,26,31,M),o(y,142,22,13,12,8,12746860),o(d*63,174,28,24,46,66,a),o(d*55,169,56,14,27,19,a),o(d*29,145,65,21,23,6,_t),o(d*30,141,68,13,10,5,x?3363419:6304066),o(d*25,149,71,7,7,4,pr,Je),o(d*28,164,65,29,5,6,a),o(d*41,128,65,12,5,5,14846056),o(d*6,114,65,12,5,6,g(d)||v?10559802:8536884),(g(d)||v)&&(o(d*40,149,69,10,6,5,a),o(d*42,152,70,7,5,4,a),o(y,127,24,12,10,8,mt,O),h(y,116,29,7,mt)),g(d)&&(l(y,169,-8,25,85,87,3157056),o(d*64,167,44,13,52,18,8749972),o(d*55,174,55,12,32,22,DM),d<0))for(let b=0;b<6;b++){let S=-60+b*12;o(S,182+Math.sin(.4*b)*31,66,14,26,19,10920364),o(S,174+Math.sin(.4*b)*32,74,14,11,11,16314076),o(S,196+Math.sin(.4*b)*28,49,15,16,37,13618385)}if(u(d)){l(d*63,178,0,27,41,111,7762051),o(d*55,174,56,14,26,14,12235690),o(d*29,151,80,55,34,16,857123),o(d*29,147,88,47,24,5,3153199,Yt),o(d*29,167,87,57,4,5,mt,O),o(d*27,133,87,44,3,4,mt,O),o(d*57,151,87,4,31,4,12287825,O),o(d*68,152,46,7,7,81,mt,O);for(let b=0;b<3;b++)o(d*(40-b*6),155-b*3,92,7,4,4,11043965);for(let b=0;b<4;b++)o(d*(30-b*7),106-b*3,61,12,12,15,a);o(d*14,119,67,27,8,7,a),o(d*22,115,67,12,7,7,a),o(d*12,191,57,46,27,21,a),o(d*9,144,68,19,7,8,_t)}v&&(l(d*70,148,0,26,111,129,a),o(d*65,106,13,36,24,112,a),o(d*60,151,63,21,81,18,a),o(d*52,125,68,8,41,11,4665412),o(d*77,162,54,7,94,26,d<0?12071241:3420227),p(d*60,121,78,9,2,mt,9))}if((t==="chief"||m)&&(l(-19,168,-72,80,73,53,a),l(-19,168,-99,62,51,16,4405063),o(-19,165,-106,70,6,9,mt,O),l(-13,227,-1,81,27,106,a),h(-16,165,-114,10,Ni)),t==="boss"||m){let d=m?0:-2;for(let y=d;y<3;y++)l(y*23,216-y*4,21,31,28,82,a),o(y*23,206-y*4,64,26,8,9,5914181);if(o(0,154,86,18,5,8,mt,O),m)for(let y=0;y<5;y++)o(0,116+y*24,94,4,11,5,mt,O)}if(x){for(let d=0;d<7;d++){let y=-62+d*20,M=204+14*Math.sin(d*.96);l(y,M,39,27,63,62,a),o(y+4,M-23,70+d*.2,21,28,10,2828601),o(y-6,M+21,65,20,7,13,ls),o(y,M-39,68,9,15,7,a)}l(-13,233,14,91,26,97,a),l(-29,244,28,61,21,69,2893104),o(39,195,63,28,6,7,6505290);for(let d of pt)for(let y=0;y<3;y++)l(d*(69+y*3),202-y*21,-8-y*10,21,25,75,a)}if(v){l(0,151,-48,164,114,63,a),l(0,99,-51,168,27,60,a),o(0,192,60,115,42,18,a);for(let d=0;d<6;d++)o(-49+d*19,176+Math.sin(d*1.6)*6,67,17,26,12,a);o(-39,199,69,10,30,9,9318472),o(-16,206,67,31,6,8,6175049),o(0,115,67,24,7,5,12262460),o(-78,162,-27,14,86,86,5709880)}})}function fd(e,t,r=0){if(e==="cipher")return Object.hasOwn(Fi,t.roleKey)?t.roleKey:void 0;if(e==="avalon")return Wl[t.role]?.key}var Zl=[...cd.map((e,t)=>"guest"+t),...Object.keys(si),...Object.keys(Fi),...ua.map((e,t)=>"mask"+t)],kM=new Set(Zl),dd=new Map;function Yl(e){if(!kM.has(e))return null;if(!dd.has(e)){let t=os(e,r=>{si[e]?t0(r,e):e.startsWith("guest")?i0(r,Number(e.slice(5))):e.startsWith("mask")?n0(r,Number(e.slice(4))):s0(r,e)});dd.set(e,t)}return dd.get(e)}function o0(e){return si[e]?[.29,.102]:e==="mask2"?[-.65,.12]:e==="mask3"||e==="mask4"?[-.16,.09]:e==="mask8"||e==="mask9"?[-.31,.11]:e==="guest5"?[-.54,.12]:e==="double"?[.08,.14]:e==="chief"||e==="insider"?[.21,.12]:[.29,.145]}var bi=["赤狐","墨猫","雪鸮","灰狼","白兔","夜鸦","棕熊","浣熊","白虎","雄狮"],l0=["新月","金狮","长喙","翠蝶","曜日","丑角","银鸮","蔷薇","霜鹿","朱羽"],oi=[...bi,...l0],xo=e=>Number.isInteger(e)&&e>=0&&e<oi.length;function lr(e){let t=xo(e)?e:0,r=t>=bi.length,i=r?t-bi.length:t,n=r&&i>=8,a=n?i-8:i,s=n?2:r?4:5;return{i:t,masked:r,duo:n,index:i,name:oi[t],model:(r?"mask":"guest")+i,chapter:r?2:0,x:a%s*100,y:Math.floor(a/s)*(r?133.333333:100),photo:n?"cast-venice-duo.webp":r?"cast-venice.jpg":"guests.jpg"}}function cs(e,t){return!Number.isInteger(t)||t<0?-1:e===0&&t<bi.length?t:e===2&&t<l0.length?bi.length+t:-1}var Bt=Math.PI,Et=2*Bt,St=(e=0,t=0,r=0)=>new X(e,t,r),xr=(e,t=0,r=1)=>Math.min(r,Math.max(t,e)),At=(e,t,r)=>e+(t-e)*r;function je(e){return e=xr(e),e*e*(3-2*e)}function er(e){let t=e;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Ut(e,t){return new ze(e).multiplyScalar(t)}var c0=new uo,NM=new Nm(1,0),pd=new Map,u0=St(0,1,0);function h0(e,t){return pd.has(e)||pd.set(e,t()),pd.get(e)}var d0=new Dt,_o=St(),FM=St(),Kl=new xi,Bn=new ze,zM=new Pi,hs=new fo({vertexColors:!0,flatShading:!0,side:or});hs.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vPatina;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPatina=position;`),e.fragmentShader=`varying vec3 vPatina;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 cells=floor(vPatina*12.0);
    float grain=fract(52.982*fract(dot(cells,vec3(.06711056,.00583715,.0281994))));
    vec3 grainCoarse=floor(vPatina*3.);
    float mottle=fract(50.12*fract(dot(grainCoarse,vec3(.01236,.074821,.036746))));
    diffuseColor.rgb*=.93+grain*.082+mottle*.066;
  `)};var xd=new ln({vertexColors:!0,side:or});function Hn(e){if(!e.isMesh||e.material.map||e.material.isShaderMaterial)return;let t=e.material;(t===hs||t===xd)&&(e.material=t.clone(),e.material.onBeforeCompile=t.onBeforeCompile,t=e.material),e.userData.beamBlocker=!0,e.renderOrder=3,t.transparent=!0,t.blending=0,t.depthTest=t.depthWrite=t.forceSinglePass=!0}function Jl(e,t,r,i=.84){let n=new vr({transparent:!0,depthTest:!1,depthWrite:!1,side:or,uniforms:{power:{value:r},radii:{value:new it(e,t)},fadeStart:{value:i},direct:{value:0}},vertexShader:`uniform vec2 radii;varying vec3 span;
    void main(){
      vec4 centre=modelViewMatrix*vec4(0.,position.y,0.,1.);
      vec4 ray=modelViewMatrix[1];
      vec2 axis=ray.xy*(projectionMatrix*centre).w-centre.xy*(projectionMatrix*ray).w;
      vec2 side=vec2(-axis.y,axis.x)/max(.0001,length(axis));
      float along=.5-position.y;
      float r=mix(radii.x,radii.y,along)*length(modelViewMatrix[0].xyz);
      span=vec3(along,position.x*r,r);
      centre.xy+=side*span.y;
      gl_Position=projectionMatrix*centre;
    }`,fragmentShader:`uniform float power,fadeStart,direct;varying vec3 span;
    void main(){
      float x=abs(span.y)/max(span.z,.0001);
      float t=span.x;
      float fog=(.44+.56*(1.-t)*(1.-t))*(1.-smoothstep(fadeStart,1.,t));
      float a=power*fog*(1.-smoothstep(.50,1.,x));
      gl_FragColor=mix(vec4(1.,.717,.36,a*(.20+.56*a)),vec4(1.,.87,.627,a),direct);
    }`});n.forceSinglePass=!0;let a=new Nt(new yi(2,1),n);return a.userData.harbour=!0,a.renderOrder=6,a.onBeforeRender=s=>{n.uniforms.direct.value=s.getRenderTarget()?0:1},a}function xt(e){let t=[[],[]],r=[[],[]];function i(p,x,v,m,g,u,_){t[p].push(x,v,m),r[p].push(g,u,_)}function n(p,x,v,m,g,u,_,d,y=0,M=!1){let b=+!!M,S=p.attributes.position,E=p.index,T=E?E.count:S.count;typeof y=="number"?Kl.setFromAxisAngle(u0,y):y?.isQuaternion?Kl.copy(y):Kl.setFromEuler(zM.set(...y)),d0.compose(_o.set(x,v,m),Kl,FM.set(g,u,_)),Bn.set(d);for(let w=0;w<T;w++)_o.fromBufferAttribute(S,E?E.getX(w):w).applyMatrix4(d0),i(b,_o.x,_o.y,_o.z,Bn.r,Bn.g,Bn.b)}function a(p,x,v=!1){Bn.set(x);for(let m=2;m<p.length;m++)for(let g of[p[0],p[m-1],p[m]])i(+v,...g,Bn.r,Bn.g,Bn.b)}function s(p,x,v,m,g,u,_,d=0,y=!1){n(c0,p,x+g*.5,v,m,g,u,_,d,y)}function o(p,x,v,m,g,u,_=12,d=m,y=!1,M=0){let b=d/m,S=h0("d"+_+"_"+b,()=>new td(b,1,1,_));n(S,p,x+g/2,v,m,g,m,u,M,y)}function l(p,x,v,m,g,u,_,d=0){n(NM,p,x,v,m,g,u,_,[.13+Math.sin(d*2)*.32,d,.14])}function c(p,x,v,m,g=!1,u=!1){let _=St(...p),d=St(...x),y=d.clone().sub(_),M=y.length();if(M<1e-4)return;let b=_.lerp(d,.5),S=new xi().setFromUnitVectors(u0,y.normalize()),E=u?c0:h0("beam",()=>new td(1,1,1,6));n(E,b.x,b.y,b.z,v,M,v,m,S,g)}function h(p,x,v,m,g,u,_,d,y,M=0){let b=Math.sin(M),S=Math.cos(M);function E(R,C,A){return[[-R,-C],[R,-C],[R,C],[-R,C]].map(([L,P])=>[p+.5*(L*S+P*b),A,v+.5*(P*S-L*b)])}let T=E(m,u,x),w=E(_,d,x+g);for(let R=0;R<4;R++){let C=(R+1)%4;a([T[C],T[R],w[R],w[C]],y)}a(w.slice().reverse(),y)}function f(p=!0){for(let x=0;x<2;x++){if(!t[x].length)continue;let v=new Qt;v.setAttribute("position",new Ot(t[x],3)),v.setAttribute("color",new Ot(r[x],3)),v.computeVertexNormals();let m=new Nt(v,x?xd:hs);m.castShadow=p&&x===0,m.receiveShadow=x===0,e.add(m),t[x].length=r[x].length=0}}return{block:s,drum:o,beam:c,roof:h,stone:l,tri:a,geom:n,flush:f}}function tt(e,t=0,r=0,i=0){let n=new Xa;return e.add(n),n.position.set(t,r,i),n}var md=new Map;function Ql(e,t,r=1,i=!1){let n=lr(t).model,a=tt(e),s=tt(a),o=.00558;if(!md.has(n)){let x=Array.from({length:6},()=>({p:[],colors:[],origin:null}));for(let v of Yl(n).faces){if(v.center[1]<-78)continue;let m=v.bone?.[3]||(v.center[1]<-36?v.center[0]<0?4:5:0),g=x[m];g.origin||(g.origin=v.bone?.slice(0,3)||(m>=4?[m===4?-23:23,-27,0]:[0,0,0]));let u=new ze().setRGB(...v.rgb.map(_=>_/255),sr).multiplyScalar(1.2);for(let _=2;_<v.vertices.length;_++)for(let d of[v.vertices[0],v.vertices[_-1],v.vertices[_]])g.p.push(...d.map((y,M)=>(y-g.origin[M])*o)),g.colors.push(u.r,u.g,u.b)}md.set(n,x.map(v=>{let m=new Qt;return m.setAttribute("position",new Ot(v.p,3)),m.setAttribute("color",new Ot(v.colors,3)),m.computeVertexNormals(),m.userData.player=!0,{g:m,origin:(v.origin||[0,0,0]).map(g=>g*o)}}))}let l=hs.clone(),c={value:1},h={value:i?1:0},f=new wt(0,1,0,0);l.userData.keyLight=f,l.onBeforeCompile=x=>{hs.onBeforeCompile(x),x.uniforms.matte=c,x.uniforms.harbourRim=h,x.uniforms.pawnLight={value:f},x.fragmentShader=`uniform vec4 pawnLight; uniform float harbourRim;
`+x.fragmentShader.replace("#include <opaque_fragment>",`
      float edge=pow(1.-clamp(abs(normal.z),0.,1.),2.);
      float shade=1.-smoothstep(.06,.48,dot(outgoingLight,vec3(.26,.64,.10)));
      outgoingLight+=harbourRim*shade*vec3(.019,.047,.094)*(.15+edge*1.18);
      // Light only facets facing the glass. Preserve the colour of the
      // costume and leave the opposite face in shadow.
      vec3 towardLamp=mat3(viewMatrix)*pawnLight.xyz;
      float incident=max(0.,dot(normal,towardLamp));
      float reflected=.026*shade+.054*edge*edge;
      outgoingLight+=pawnLight.w*vec3(1.,.695,.31)*(incident*(.084+diffuseColor.rgb*.53+edge*.10)+reflected);
      #include <opaque_fragment>`),x.fragmentShader=`uniform float matte;
`+x.fragmentShader.replace("#include <dithering_fragment>",`
      if(matte<.999&&fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>matte)discard;
      #include <dithering_fragment>`)};let p=md.get(n).map(({g:x,origin:v})=>{let m=new Nt(x,l);return m.position.set(...v),m.position.y+=.432,m.castShadow=m.receiveShadow=!0,s.add(m),m});return a.scale.setScalar(r),l.userData.matte=c,{root:a,body:s,fade:x=>{c.value=x},head:p[1],left:p[2],right:p[3],footA:p[4],footB:p[5]}}function vd(e=!1){let t=new Uint8Array(65536),r=e?[[0,1],[.48,.84],[.86,.26],[1,0]]:[[0,1],[.13,.76],[.38,.21],[.74,.043],[1,0]];for(let n=0;n<128;n++)for(let a=0;a<128;a++){let s=Math.min(1,Math.hypot(a-63.5,n-63.5)/64),o=(a+128*n)*4,l=Math.max(1,r.findIndex(f=>f[0]>=s)),c=r[l-1],h=r[l];t[o]=t[o+1]=t[o+2]=255,t[o+3]=Math.round(255*At(c[1],h[1],(s-c[0])/(h[0]-c[0])))}let i=new Pm(t,128,128);return i.magFilter=i.minFilter=ai,i.needsUpdate=!0,i}var us,gd,f0=new yi;function Vt(e,t,r,i,n,a,s=.6){us||(us=vd());let o=new Im(new Qh({map:us,color:a,transparent:!0,blending:Li,depthWrite:!1,opacity:s,fog:!1}));return o.position.set(t,r,i),o.scale.set(n,n,1),e.add(o),o}function tr(e,t,r,i,n,a,s,o=.54,l=!1){us||(us=vd()),gd||(gd=vd(!0));let c=new ln({map:l?gd:us,color:s,transparent:!0,blending:l?Un:Li,depthWrite:!1,opacity:o}),h=new Nt(f0,c);return h.rotation.x=-Bt/2,h.scale.set(n,a,1),h.position.set(t,r,i),e.add(h),h}function Vn(e,t,r,i,n,a=.6,s=16761968,o=!0,l=!1){let c=a;o&&(t.drum(r,i,n,.18*c,.18*c,3747640,6,.13*c),t.drum(r,i+.16*c,n,.064*c,1.16*c,4665913,6),i+=c*1.27),t.block(r,i,n,c*.3,.09*c,c*.3,4992032),t.block(r,i+.09*c,n,c*.22,.36*c,c*.22,s,0,!0);for(let f of[-1,1])t.block(r+.12*c*f,i+.04*c,n+.09*c,.025*c,.41*c,.03*c,6829354);return t.roof(r,i+.45*c,n,.39*c,.18*c,.39*c,.09*c,.09*c,11037490),t.drum(r,i+.59*c,n,.031*c,.09*c,16760158,6),Vt(e,r,i+(l?.27:.24)*c,n+(l?0:.14*c),2.3*c,s,.84)}function ds(e,t,r,i,n=-.63,a=-11,s=!1,o=!1){let l=o,c=l?125:70,h=new yi(110,c,8,14);h.rotateX(-Bt*.5);let f={time:{value:0},storm:{value:s?1:0},deep:{value:l?1:0},poolMoon:{value:new wt},flash:{value:0},dark:{value:new ze(t)},foam:{value:new ze(r)},spec:{value:new ze(i)}},p=new vr({transparent:!0,depthWrite:!0,uniforms:f,vertexShader:`
    varying vec3 pt;
    void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}
  `,fragmentShader:`
    varying vec3 pt;uniform float time,storm,flash,deep;uniform vec3 dark,foam,spec;
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    ${Ym}
    void main(){
      vec2 q=floor(pt.xz*vec2(8.,25.))/vec2(8.,25.);
      float s=time*.52;
      float wave=sin(q.x*1.7+sin(q.y*5.1-s))*.5+sin(q.y*9.-s*2.+sin(q.x*.93+s))*.35+sin(q.x*3.7+q.y*2.+s)*.12;
      float st=hash(vec2(floor(q.x*1.25+wave*.6),floor(q.y*19.)));
      float k=smoothstep(.6,1.,wave+st*.37);
      float bands=step(.78,st)*step(.35,wave);
      float d=abs(q.x+1.19+sin(q.y*2.68-s)*.39);
      float l=exp(-d*.74)*max(0.,wave*.82+st*.48-.26)*.81;
      vec3 rgb=mix(dark,foam,.10+.29*k+.13*wave)+foam*bands*.46+spec*floor(l*7.)/8.;
      if(storm>.5){
        vec2 loc=pt.xz*vec2(.91,.95);
        vec2 cell=floor(loc),dv=fract(loc)-.5;
        float seed=hash(cell);
        float age=fract(time*.98+seed*9.);
        float ring=length(dv+vec2(seed-.5,hash(cell+3.)-.5)*.31);
        float rip=(1.-smoothstep(.007,.021,abs(ring-age*.291)))*(1.-age);
        rgb+=vec3(.065,.122,.18)*rip*(.34+k);
        rgb+=vec3(.08,.147,.298)*flash*(.36+k*.67);
        rgb+=vec3(.022,.057,.089)*exp(-abs(q.x-.87)*.94)*bands;
      }
      if(deep>.5)rgb=bay(rgb,wave,st,s);
      gl_FragColor=vec4(rgb,deep>.5?1.:smoothstep(-9.6,-4.7,pt.z));
      #include <colorspace_fragment>
    }
  `}),x=new Nt(h,p);return x.position.set(0,n,l?-4.2:a+35),x.renderOrder=-1,e.add(x),(v,m=0,g=null)=>{f.time.value=v,f.flash.value=m;let u=l&&g?Zm(g.eye,g.w,g.h,g.header,n,g.shot):null;f.poolMoon.value.set(u?.x||0,u?.z||0,u?.r||1,u?.energy||0)}}function yo(e,t,r,i,n,a=.9,s=.42,o=1){let l=new yi(a,s,9,3);l.translate(a*.5,-s*.5,0);let c=new Nt(l,new fo({color:n,side:or}));e.add(c),c.position.set(t,r,i),c.scale.x=o;let h=l.attributes.position,f=h.array.slice();return p=>{for(let x=0;x<h.count;x++){let v=f[x*3],m=v/a;h.setY(x,f[x*3+1]+m*.063*Math.sin(4*m+p*1.85)),h.setZ(x,.128*m*Math.cos(6*m+p*2.32+v+i))}h.needsUpdate=!0}}function fs(e,t,r,i,n,a,s,o,l=15){for(let c=0;c<l;c++){let h=c*Bt/l,f=(c+1)*Bt/l,p=(g,u,_)=>[t+Math.cos(g)*u,r+Math.sin(g)*u,i+_*s/2],x=p(f,n+a,1),v=p(h,n+a,1),m=Ut(o,.84+c*17%5*.047);e.tri([p(h,n,1),v,x,p(f,n,1)],m),e.tri([p(h,n,-1),p(h,n,1),p(f,n,1),p(f,n,-1)],m),e.tri([v,p(h,n+a,-1),p(f,n+a,-1),x],m)}}function ps(e){e.traverse(t=>{!t.isMesh&&!t.isSprite&&!t.isLineSegments||(!t.isSprite&&t.geometry!==f0&&!t.geometry.userData.player&&t.geometry.dispose(),t.material!==hs&&t.material!==xd&&t.material.dispose())}),e.removeFromParent()}function _d(){let e=null;return function(r,i,n,a,s,o){if(i&&n){(!e||e.target!==n||e.exit!=null)&&(e={target:n,start:r,power:0});let l=r-e.start,c=s?1.92:3.03,h=s?.11:.34,f=a?1:je((l-h)/.47),p=a?1:je((l-h*.45)/.38)*(1-je((l-c)/.73));e.power=p,e.front=f,e.height=o}else e&&(e.exit==null&&(e.exit=r,e.strength=e.power),e.power=e.strength*(1-je((r-e.exit)/.31)),e.power<.001&&(e=null));return!e||e.power<=0?null:{point:e.target,power:e.power,front:e.front,fixed:s,height:e.height}}}var p0=`
uniform mat4 worldFromClip;
uniform float fixedSpot;
uniform float groundY;
uniform vec4 shaft; // centre x, centre z, dimming, falling front
vec3 worldAt(float d){
  vec4 h=worldFromClip*vec4(v*2.-1.,d*2.-1.,1.);
  return h.xyz/h.w;
}
vec3 overhead(vec3 base){
  if(shaft.z<=.0001)return base;
  vec3 p=worldAt(texture2D(depth,v).r);
  vec3 eye=worldAt(0.);
  vec3 ray=normalize(worldAt(.82)-eye);
  float along=dot(shaft.xy-eye.xz,ray.xz)/max(.01,dot(ray.xz,ray.xz));
  vec3 axial=eye+max(along,0.)*ray;
  float y=axial.y-groundY;
  float beamLength=mix(clamp(.64/metre.y,3.4,8.4),4.15,fixedSpot);
  float cone=1.018-.778*clamp(y/beamLength,0.,1.);
  float r=length(axial.xz-shaft.xy)/cone;
  float roll=smoothstep(.015,.66,y)*smoothstep(-.15,.18,y-beamLength*(1.-shaft.w));
  float depthVisible=smoothstep(-.18,.62,length(p-eye)-along);
  float air=(1.-smoothstep(.52,1.12,r))*(.58+.42*max(0.,1.-r*r));
  float edge=smoothstep(.61,.9,r)*(1.-smoothstep(.89,1.1,r));
  float height=clamp(y/7.,0.,1.);
  float scattering=roll*depthVisible*(air*(.058+.24*height)+edge*.014);
  // At high pitch the cone used to continue up the entire street like
  // a stripe over the seats behind the subject. Dissolve it into night.
  float highView=1.-smoothstep(.04,.71,focusAmount);
  scattering*=1.-highView*smoothstep(.54*beamLength,1.09*beamLength,y);
  scattering*=1.-.43*fixedSpot;
  float dist=length(p.xz-shaft.xy);
  float lit=(1.-smoothstep(.669,1.013,dist))*mix(smoothstep(-.15,.15,p.y-beamLength*(1.-shaft.w)),1.,fixedSpot);
  lit*=1.-smoothstep(2.4,3.8,p.y);
  float pool=lit*(1.-smoothstep(.18,.45,p.y));
  vec3 shade=mix(base*vec3(.089,.106,.165),vec3(.004,.008,.022),.08);
  // Preserve facial contrast and specular detail on the brighter masks.
  float dark=1.-smoothstep(.04,.77,dot(base,vec3(.24,.58,.18)));
  vec3 fill=base*vec3(.98,.981,.969)+base*dark*vec3(.41,.29,.15)+vec3(.016,.013,.005)*dark;
  float inFront=1.-smoothstep(.68,1.19,dist);
  float subject=inFront*smoothstep(.20,.34,p.y)*(1.-smoothstep(2.25,2.64,p.y));
  scattering*=1.-.966*subject;
  vec3 color=mix(shade,fill,lit);
  color+=vec3(.27,.18,.08)*pool+vec3(1.,.90,.67)*scattering;
  return mix(base,color,shaft.z);
}
`;function OM(e,t,r,i){let n=t.point.clone().project(e),a=t.point.clone().add(St(0,t.height||2.15,0)).project(e),s=(n.x+1)*r/2,o=(1-n.y)*i/2,l=(a.x-n.x)*r*.5,c=Math.max(8,(a.y-n.y)*i*.5),h=Math.max(6,c*.54),f=t.fixed?Math.max(0,o-h*3.8):0,p=f+(o-f)*t.front;return{x:s,y:o,r:h,origin:f,height:p,topX:s+l*(o-f)/c,frontX:s+l*(o-p)/c,midX:s+l*.5,midY:o-c*.5}}function m0(e,t,r,i,n,a){if(!r?.power)return;let{x:s,y:o,r:l,origin:c,height:h,topX:f,frontX:p,midX:x,midY:v}=OM(t,r,i,n),m=r.power;e.save(),e.setTransform(1,0,0,1,0,0),e.scale(1,1.22);let g=e.createRadialGradient(x,v/1.22,l*.31,x,v/1.22,l*1.43);g.addColorStop(0,"rgba(20,22,37,0)"),g.addColorStop(.5,"rgba(20,22,37,.09)"),g.addColorStop(1,"rgba(3,8,24,.69)"),e.globalAlpha=m,e.fillStyle=g,e.fillRect(0,0,i,n/1.22),e.setTransform(1,0,0,1,0,0),a?.();let u=e.createLinearGradient(0,c,0,Math.max(c+1,h));u.addColorStop(0,r.fixed?"rgba(255,242,201,0)":"rgba(255,242,201,.43)"),r.fixed&&u.addColorStop(.42,"rgba(255,242,201,.17)"),u.addColorStop(1,"rgba(255,224,159,.024)"),e.globalAlpha=m,e.fillStyle=u,e.beginPath();let _=(.17+.73*r.front)*l;e.moveTo(f-.17*l,c),e.lineTo(f+.17*l,c),e.lineTo(p+_,h),e.lineTo(p-_,h),e.closePath(),e.fill(),e.globalAlpha=m*(r.fixed?1:r.front),e.beginPath(),e.ellipse(s,o,l,.31*l,0,0,2*Math.PI),e.fillStyle="rgba(255,221,142,.31)",e.fill(),e.restore()}function g0(e){let t=new Nl(2,2,an),r=new sn(2,2,{depthTexture:t,depthBuffer:!0});r.texture.colorSpace=sr;let i=new is,n=new zn(-1,1,1,-1,0,1),a={shaft:{value:new wt},worldFromClip:{value:new Dt},fixedSpot:{value:0},groundY:{value:0},depthTerms:{value:new wt},tex:{value:r.texture},depth:{value:t},metre:{value:new it(.05,.05)},flash:{value:0},shade:{value:0},phase:{value:0},focusAmount:{value:0},sun:{value:new it(.78,.9)}},s=new vr({depthWrite:!1,depthTest:!1,uniforms:a,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tex,depth;uniform vec4 depthTerms;varying vec2 v;uniform vec2 metre,sun;uniform float shade,phase,focusAmount,flash;
    ${p0}
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    float viewZ(float depthSample){
      float d=2.*depthSample-1.;
      return (d*depthTerms.w-depthTerms.y)/(d*depthTerms.z-depthTerms.x);
    }
    void main(){
      vec4 raw=texture2D(tex,v);
      if(raw.a<.002){gl_FragColor=vec4(0.);return;}
      float z=viewZ(texture2D(depth,v).r);
      float occ=0.;
      float seed=hash(floor(v/metre*12.));
      float a=seed*6.283185;
      vec2 angle=vec2(cos(a),sin(a));
      vec3 bloom=vec3(0.);
      float sum=0.;
      for(int j=0;j<12;j++){
        float dist=.0035+(.03*float(j))*(1.+seed*.33);
        vec2 d=angle*metre*dist;
        float neighbor=texture2D(depth,v+d).r;
        float delta=z-viewZ(neighbor);
        float occl=smoothstep(dist*.85+.014,dist*1.8+.033,delta)*(1.-smoothstep(.45,1.45,delta));
        occ+=occl*(1.-dist);
        vec3 c=texture2D(tex,v+d*1.7).rgb;
        bloom+=max(vec3(0.),c-vec3(.67,.64,.54));
        angle=mat2(-.737,.675,-.675,-.737)*angle;
      }
      vec3 ink=vec3(.69,.75,.96);
      vec3 rgb=raw.rgb;
      float l=dot(rgb,vec3(.26,.61,.13));
      float ao=1.-min(.60,occ*.137);
      float ray=pow(max(0.,1.-length((v-sun)*vec2(metre.y/metre.x,1.))*.95),4.);
      rgb=mix(rgb, rgb*ink, .36*(1.-smoothstep(.0,.35,l)));
      rgb*=ao;
      rgb+=bloom*.04;
      if(shade<.5)rgb+=vec3(.18,.073,.012)*ray*.45;
      else{
        rgb+=vec3(.001,.004,.011)*ray;
        rgb+=vec3(.047,.088,.181)*flash*smoothstep(.37,1.,v.y);
      }
      rgb=pow(max(vec3(.001),rgb),vec3(1.05));
      rgb=mix(vec3(dot(rgb,vec3(.27,.59,.14))),rgb,1.18);
      rgb+=vec3(.009,.006,.02)*max(0.,1.-4.*l);
      rgb*=1.+(seed-.5)*.039;
      if(shade>1.5)rgb*=1.-.31*focusAmount*smoothstep(.51,.84,v.y);
      gl_FragColor=vec4(overhead(rgb),raw.a);
      #include <colorspace_fragment>
      gl_FragColor.rgb*=smoothstep(.0,.62,raw.a);
    }`}),o=new Nt(new yi(2,2),s);o.frustumCulled=!1,i.add(o);function l(c,h,f,p,x,v,m=0){a.flash.value=m,a.focusAmount.value=v||0,x?(a.fixedSpot.value=x.fixed?1:0,a.groundY.value=x.point.y,a.worldFromClip.value.multiplyMatrices(h.matrixWorld,h.projectionMatrixInverse),a.shaft.value.set(x.point.x,x.point.z,x.power,x.front)):a.shaft.value.set(0,0,0,0);let g=e.domElement;(g.width!==r.width||g.height!==r.height)&&r.setSize(g.width,g.height);let u=h.projectionMatrix.elements;a.depthTerms.value.set(u[10],u[14],u[11],u[15]),a.metre.value.set(h.zoom/(h.right-h.left),h.zoom/(h.top-h.bottom)),a.shade.value=f,a.phase.value=p,a.sun.value.set(f===0?.26:.65,.86),e.setRenderTarget(r),e.render(c,h),e.setRenderTarget(null),e.render(i,n)}return l.dispose=()=>{r.dispose(),s.dispose(),o.geometry.dispose()},l}var ms=e=>Math.max(0,Math.min(1,e)),yd=Uint8Array.from({length:1025},(e,t)=>Math.round(255*Math.pow(t/1024,1/2.23)));function bd(e,t,r){return 255<<24|yd[Math.floor(1024*ms(r))]<<16|yd[Math.floor(1024*ms(t))]<<8|yd[Math.floor(1024*ms(e))]}var BM=[["#232542","#ce8a74","#234655"],["#071d36","#24696e","#052e42"],["#050b1c","#15304f","#193955"]];function v0(e){let t=e.getContext("2d",{alpha:!1,willReadFrequently:!0}),r,i,n,a,s,o,l,c,h,f=new Dt,p=new Dt,x=new ho,v=new ft,m=new X,g=new X,u=new X,_=1,d,y,M={domElement:e,shadowMap:{},setClearColor(){},setPixelRatio(I){_=I},setSize(I,F){let D=Math.min(_,847/Math.max(I,F),Math.sqrt(34e4/(I*F)));r=Math.max(1,Math.round(I*D)),i=Math.max(1,Math.round(F*D)),e.width!==r&&(e.width=r),e.height!==i&&(e.height=i),n=new Float32Array(r*i),o=new Uint8Array(r*i),d=null}},b=new Float32Array(9);function S(I,F,D){let B=I[0],G=I[1],q=I[3],Z=I[4],re=I[6],he=I[7],j=Math.max(0,Math.ceil(Math.min(B,q,re))),ee=Math.min(r-1,Math.floor(Math.max(B,q,re))),ne=Math.max(0,Math.ceil(Math.min(G,Z,he))),de=Math.min(i-1,Math.floor(Math.max(G,Z,he)));if(j>ee||ne>de)return;let J=q-B,ae=Z-G,te=re-B,N=he-G,pe=J*N-ae*te;if(Math.abs(pe)<.005)return;let we=N/pe,Be=-te/pe,xe=-ae/pe,qe=J/pe,Ce=I[2],Se=I[5]-Ce,ht=I[8]-Ce;for(let Ue=ne;Ue<=de;Ue++){let bt=(j-B)*we+(Ue-G)*Be,H=(j-B)*xe+(Ue-G)*qe,U=Ue*r+j;for(let Q=j;Q<=ee;Q++,bt+=we,H+=xe,U++){if(bt<-2e-4||H<-2e-4||bt+H>1.0002)continue;let oe=Ce+bt*Se+H*ht;oe>n[U]||oe<-1||(n[U]=oe,a[U]=F,o[U]=D)}}}function E(I,F){let D=I.material,B=I.geometry,G=D.uniforms;if(!D.visible||D.opacity===0||I.isSprite||G?.slope||G?.power||D.map||I.frustumCulled&&!x.intersectsObject(I))return;let q=G?.foam;q&&(l=G?.poolMoon?.value,c=G.solar?.value);let Z=B.attributes.position.array,re=B.attributes.normal?.array,he=B.attributes.color?.array,j=I.userData.beamBlocker||B.userData.player;if(!he&&!q&&!(j&&D.color))return;let ee=v.getNormalMatrix(I.matrixWorld).elements,ne=p.multiplyMatrices(f,I.matrixWorld).elements,de=B.index?.array,J=Math.min(B.drawRange.count,de?de.length:Z.length/3),ae=D.isMeshBasicMaterial;for(let te=0;te<J;te+=3){let N=de?de[te]*3:te*3,pe=!0;for(let Te=0;Te<3;Te++){let be=de?de[te+Te]*3:N+Te*3,He=Z[be],$e=Z[be+1],_e=Z[be+2],Pe=He*ne[3]+$e*ne[7]+_e*ne[11]+ne[15];if(Pe<.015){pe=!1;break}b[Te*3]=(1+(ne[0]*He+ne[4]*$e+ne[8]*_e+ne[12])/Pe)*r*.5,b[Te*3+1]=(1-(ne[1]*He+ne[5]*$e+ne[9]*_e+ne[13])/Pe)*i*.5,b[Te*3+2]=(ne[2]*He+ne[6]*$e+ne[10]*_e+ne[14])/Pe}if(!pe)continue;if(q){S(b,F===0?4285026585:F===1?4283646227:4282855964,1);continue}if(b[0]<0&&b[3]<0&&b[6]<0||b[0]>r&&b[3]>r&&b[6]>r)continue;let we=re[N],Be=re[N+1],xe=re[N+2],qe=we*ee[0]+Be*ee[3]+xe*ee[6],Ce=we*ee[1]+Be*ee[4]+xe*ee[7],Se=we*ee[2]+Be*ee[5]+xe*ee[8],ht=h,Ue=ae?1:.485+.49*Math.max(0,(ht?ht.x*qe+ht.y*Ce+ht.z*Se:-.55*qe+.77*Ce+.31*Se)/Math.max(1e-4,Math.hypot(qe,Ce,Se))),bt=D.color,H=he?he[N]:bt.r,U=he?he[N+1]:bt.g,Q=he?he[N+2]:bt.b,oe=D.userData?.keyLight,fe=oe?.w?oe.w*Math.max(0,(oe.x*qe+oe.y*Ce+oe.z*Se)/Math.max(1e-4,Math.hypot(qe,Ce,Se))):0,ue=oe?.w?.026*oe.w*(1-ms((H+U+Q)*.88)):0;S(b,bd(H*Ue+.01+fe*(.084+H*.53)+ue,U*Ue+.012+fe*(.058+U*.37)+ue*.695,Q*Ue+.026+fe*(.026+Q*.16)+ue*.31),j?2:0)}}function T(I,F){if(!I.isSprite&&!I.material?.map||(I.getWorldPosition(u),g.copy(u).project(F),Math.abs(g.x)>1.05||Math.abs(g.y)>1.05||g.z>1||g.z<-1))return;let D=(g.x+1)*r/2,B=(1-g.y)*i/2,G=I.material.opacity;if(G<.016||I.isSprite&&g.z>n[Math.floor(B)*r+Math.floor(D)]+.009)return;let q=u.clone().add(m).project(F),re=Math.hypot(q.x-g.x,(q.y-g.y)*i/r)*r*.5*I.scale.x*.5;if(re<.3||re>r)return;let he=I.material.blending===Li,j="#"+I.material.color.getHexString();t.save(),t.translate(D,B);let ee=I.userData.deckClip;if(ee){let de=g.set(1,0,0).applyMatrix4(I.matrixWorld).project(F),J=(de.x+1)*r/2-D,ae=(1-de.y)*i/2-B,te=g.set(0,1,0).applyMatrix4(I.matrixWorld).project(F),N=(te.x+1)*r/2-D,pe=(1-te.y)*i/2-B;if(Math.abs(J*pe-ae*N)<.1){t.restore();return}t.transform(J/(2*re),ae/(2*re),N/(2*re),pe/(2*re),0,0),t.beginPath(),t.rect(ee.left*2*re,ee.low*2*re,(ee.right-ee.left)*2*re,(ee.high-ee.low)*2*re),t.clip()}else t.scale(1,I.isSprite?1:.54);t.globalCompositeOperation=he?"lighter":"multiply",t.globalAlpha=ms(G*(he?.38:.72));let ne=t.createRadialGradient(0,0,0,0,0,re);ne.addColorStop(0,j),ne.addColorStop(.34,j+"55"),ne.addColorStop(1,j+"00"),t.fillStyle=ne,t.fillRect(-re,-re,re*2,re*2),t.restore()}function w(I,F,D=!1){let B=(J,ae)=>{let te=g.set(J,-.54,ae).applyMatrix4(f);return{x:(te.x+1)*r/2,y:(1-te.y)*i/2}};if(!F||F.w<.03)return;let G=B(F.x,F.y),q=B(F.x+F.z,F.y),Z=B(F.x,F.y+F.z/.81),re=q.x-G.x,he=q.y-G.y,j=Z.x-G.x,ee=Z.y-G.y,ne=re*ee-he*j;if(Math.abs(ne)<1)return;let de=Math.ceil(Math.max(Math.hypot(re,he),Math.hypot(j,ee))*1.5);for(let J=Math.max(0,Math.floor(G.y-de));J<Math.min(i,G.y+de);J++){let ae=.093*Math.sin(J*.65+1.65*I);for(let te=Math.max(0,Math.floor(G.x-de));te<Math.min(r,G.x+de);te++){let N=J*r+te;if(o[N]!==1)continue;let pe=te-G.x,we=J-G.y,Be=(pe*ee-we*j)/ne+ae,xe=(we*re-pe*he)/ne;if(Be*Be+xe*xe<1){let qe=(.59+.32*Math.sin(J*1.75+I))*F.w;a[N]=D?bd(qe,qe*.92,qe*.72):bd(qe*(.37+ae-xe*.092),qe*(.62+.81*ae),qe*(.57+.53*ae))}}}}function R(I){if(!I.isLineSegments||!I.material.opacity)return;let F=I.geometry.attributes.position,D=p.multiplyMatrices(f,I.matrixWorld).elements,B=F.count<200;t.save(),t.globalAlpha=I.material.opacity*(B?.86:.41),t.strokeStyle=B?"#deebff":"#85aadb",t.lineWidth=B?1.42:.84,t.beginPath();for(let G=0;G<F.count;G+=B?2:4){let q=Z=>{let re=F.getX(Z),he=F.getY(Z),j=F.getZ(Z),ee=re*D[3]+he*D[7]+j*D[11]+D[15];if(ee<=0)return!1;let ne=(1+(D[0]*re+D[4]*he+D[8]*j+D[12])/ee)*r*.5,de=(1-(D[1]*re+D[5]*he+D[9]*j+D[13])/ee)*i*.5;if(Z===G){if(ne<0||de<0||ne>=r||de>=i||(re*D[2]+he*D[6]+j*D[10]+D[14])/ee>n[Math.floor(de)*r+Math.floor(ne)])return!1;t.moveTo(ne,de)}else t.lineTo(ne,de);return!0};q(G)&&q(G+1)}t.stroke(),t.restore()}function C(I){if(!I.userData.harbour)return;let{radii:F,power:D,fadeStart:B}=I.material.uniforms;if(D.value<.001)return;let G=(N,pe)=>{let we=g.set(0,N,0).applyMatrix4(I.matrixWorld),Be=we.clone().applyMatrix4(f),xe=we.addScaledVector(m,pe).applyMatrix4(f);return{x:(1+Be.x)*r*.5,y:(1-Be.y)*i*.5,r:Math.max(1,Math.abs(xe.x-Be.x)*r*.5)}},q=g.setFromMatrixColumn(I.matrixWorld,0).length(),Z=G(.5,F.value.x*q),re=G(-.5,F.value.y*q),he=re.x-Z.x,j=re.y-Z.y,ee=Math.hypot(he,j);if(ee<2)return;let ne=-j/ee,de=he/ee,J=8,ae=t.createLinearGradient(Z.x,Z.y,re.x,re.y),te=B.value;for(let N of[0,.25,.5,.75,te,(te+1)*.5,1]){let pe=D.value*(.44+.56*(1-N)*(1-N))*(N<=te?1:N===1?0:.5);ae.addColorStop(N,"rgba(255,222,160,"+(1-Math.pow(1-ms(pe),1/J))+")")}t.save(),t.globalAlpha=1,t.globalCompositeOperation="source-over",t.fillStyle=ae;for(let N=0;N<J;N++){let pe=.5+.5*((N+.5)/J),we=ne*pe,Be=de*pe;t.beginPath(),t.moveTo(Z.x+we*Z.r,Z.y+Be*Z.r),t.lineTo(re.x+we*re.r,re.y+Be*re.r),t.lineTo(re.x-we*re.r,re.y-Be*re.r),t.lineTo(Z.x-we*Z.r,Z.y-Be*Z.r),t.closePath(),t.fill()}t.restore()}function A(){let I=o.indexOf(2);if(!(I<0)){for(t.beginPath(),t.rect(0,0,r,i);I>=0;){let F=Math.floor(I/r),D=I+1;for(;D<(F+1)*r&&o[D]===2;)D++;t.rect(D-F*r,F,I-D,1),I=o.indexOf(2,D)}t.clip()}}function L(I,F,D,B,G,q,Z=0){if(!d||y!==D){let re=t.createLinearGradient(0,0,0,i);BM[D].forEach((he,j)=>re.addColorStop(j*.445,he)),t.fillStyle=re,t.fillRect(0,0,r,i),s=t.getImageData(0,0,r,i),a=new Uint32Array(s.data.buffer),d=a.slice(),y=D}a.set(d),n.fill(2),o.fill(0),I.updateMatrixWorld(!0),c=l=null,h=I.getObjectByProperty("isDirectionalLight",!0)?.position.clone().normalize(),f.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),x.setFromProjectionMatrix(f),m.setFromMatrixColumn(F.matrixWorld,0).normalize(),I.traverseVisible(re=>{re.isMesh&&E(re,D)});for(let re=1;re<i;re+=2){let he=1.7*B+re*.411;for(let j=Math.abs(Math.floor(Math.sin(he)*34));j<r;j+=61){let ee=re*r+j;o[ee]===1&&(a[ee]=4287788368),o[ee+1]===1&&(a[ee+1]=4287788368)}}D===1&&w(B,l),c&&w(B,c,!0),t.putImageData(s,0,0),t.save(),A(),I.traverseVisible(re=>{(re.isMesh||re.isSprite)&&T(re,F)}),D===2&&(I.traverseVisible(R),Z>0&&(t.fillStyle="rgba(115,167,245,"+Z*.29+")",t.fillRect(0,0,r,i))),t.restore(),(D===2||c)&&I.traverseVisible(C),m0(t,F,G,r,i,A)}function P(...I){t.save();try{t.setTransform(1,0,0,1,0,0),L(...I)}finally{t.restore()}}return[M,P]}function ha(e,t=""){if(!e?.seats||e.phase==="settlement")return[];let r=e.seats,i=e.duel,n=[];for(let a=0;a<r.length;a++){let s=r[a];if(s.out||!s.id)continue;let o=i?.from===s.id,l=o?i.to:s.markId;if(!l||l===s.id)continue;let c=r.findIndex(x=>x.id===l&&!x.out);if(c<0)continue;let h=t===s.id,f=t===l,p=o?ec(a+1,c+1):a+1+" 号指向 "+(c+1)+" 号";n.push({from:a+1,to:c+1,live:o,mine:h,incoming:f,label:p,priority:o?0:h?1:f?2:s.id===e.actorId?3:4})}return n.sort((a,s)=>a.priority-s.priority||a.from-s.from)}var bo=e=>"向 "+e+" 号开枪",ec=(e,t)=>e+" 号"+bo(t);function x0(e,t,r,i){if(!["take","aim","fire"].includes(r)||!e?.seats)return null;let n=e.seats.findIndex(h=>h.id===t&&!h.out)+1,a=e.seats.findIndex(h=>h.id===i&&!h.out)+1;if(!n||!a||n===a)return null;let s=ha(e,t).find(h=>h.mine)?.to||0,o=s===a,l=r==="fire",c=l?"开枪":r==="take"?"拿牌并指向":o?"保持指向":"改指";return{from:n,to:a,before:s,verb:c,caption:l?"开枪目标":r==="take"?"即将指向":o?"保持原指向":"即将改指",confirm:l?bo(a):c+" "+a+" 号",text:n+" 号 → "+a+" 号"}}function tc(e){return!Array.isArray(e)||e.length!==3||!e.every(t=>["loyal","crooked","chief","boss"].includes(t))?"":e.includes("boss")?e.includes("chief")?"":"blocked":e.includes("chief")||e.filter(t=>t==="loyal").length>=2?"clear":"blocked"}var _0=["avalon","undercover","cipher"];function HM(e,t){let r=t?3.78:5.25,i=t?3.38:5.84,n=t?2.34:3.46,a=[{x:-r,z:-2.39},{x:r,z:-2.42}],s=(h,f)=>[{x:-h,z:f+.05},{x:h,z:f+.17}],o=(h,f,p=.4)=>[{x:-h,z:f+.08},{x:0,z:f+p},{x:h,z:f+.05}],l=t?8.13:7.39;return{5:[...o(i*.83,1.86,1.26),...s(n,l-.45)],6:[...a,...s(i*.81,2.39),...s(n,l-.48)],7:[...a,...o(i,2.52,-1.21),...s(n,l-.34)],8:[...a,...o(i,1.44,.49),...o(i*.82,l-.42,.58)],9:[...a,...s(n,1.02),...o(i,4.15,.13),...s(n,l)],10:[...a,...o(i,1.25,.39),...s(t?1.78:2.93,4.39),...o(i,l,.33)]}[e]}function VM(e,t,r){let i=Math.ceil(e/2),n=e-i;return Array.from({length:e},(a,s)=>{let o=s<i?-1:1,l=s<i?s:e-1-s,c=o<0?i:n,h=c===1?3:c===2?[-.04,5.22][l]:c===3?[-.87,2.94,6.63][l]:[-1.66,1.29,4.35,7.28][l];return{x:o*((t?r===1?2.36:2.85:r===1?3.64:4.63)+(r===1?l%2?.28:-.25:-.24*Math.sin(l*2.12))),z:h*(t?1.128:1.037),side:o}})}function y0(e,t,r){return e===0?HM(t,r):VM(t,r,e)}function b0(e,t){let r=e>=4?t?1.24:1.57:t?1.5:1.65;return Array.from({length:e},(i,n)=>{let a=n-(e-1)*.5;return{x:a*r,z:-2.55+Math.abs(a)*(e>=4?.21:.12)}})}var M0=(e,t)=>(e.z<0?2:1)*e.x-(t.z<0?2:1)*t.x,Md=e=>e<0?.165+Math.min(3.4,-e)*.074:.154,S0=(e,t,r)=>r?t>8?.89:.965:e===0?1.12:1.019;function w0(e,t){let r=t<670,i=e/t<.815;return e/t>=.815&&e/t<1.22?Math.min(e/18,t/19.85):Math.min(e/(i?10.15:19.8),t/(i?r?25.3:23.35:r?21.3:20.1))}function rc(e,t=""){let r=e.game,i=e.settings.gameType,n=_0.indexOf(i),a=r?e.players.length:e.capacity,s=b=>b?e.players.findIndex(S=>S.id===b):-1,o=r?.phase||"waiting",l=b=>r?.seats?.[b],c=o==="speech"||o==="speaking"||o==="discussion",h=c?(r.spokenNumbers||r.speechNumbers||[]).map(b=>b-1):[],f=n===0&&["speech","vote","vote_result","mission","mission_result"].includes(o)?(r.selectedIds||[]).map(s).filter(b=>b>=0):[],p=o==="round_result"||o==="settlement",v=(n===1&&r?r.eliminated||[]:[]).filter(b=>b.alignment==="undercover").map(b=>s(b.playerId)),m=r?c?s(r.currentSpeakerId):n===2&&o!=="brief"?s(r.keeperId||r.actorId):n===0&&o==="select"?s(r.captainId):-1:-1,g=!r&&e.players.some(b=>b.id===t&&b.isHost),u=h.slice(),_=Array.from({length:a},(b,S)=>{let E=e.players[S],T=l(S);if(!E)return{name:"空位",avatar:-1,tag:"",out:!1};let w=!!T?.out||!!r?.aliveIds&&!r.aliveIds.includes(E.id);(r?o==="brief"&&T?.locked:E.ready)&&u.push(S);let C=E.disconnected?"离线":r?w?"出局":E.id===r.captainId&&o!=="assassination"?"队长":T?.wounded?"受伤":r.nextId===E.id?"下位":o==="vote"&&r.ballot>1&&r.eligibleVoteIds?.includes(E.id)?"候选":"":E.isHost?"房主":E.bot?"桌友":E.ready?"就绪":"",A=T&&o!=="settlement"?T.face.map(L=>({chief:"探",boss:"主",loyal:"忠",crooked:"变"})[L]||""):[];return{name:E.nickname,avatar:xo(E.avatar)?E.avatar:0,tag:C,out:w,me:E.id===t,remove:!!(g&&E.bot),face:A.some(Boolean)?A:[],confirmed:A.length?tc(T.face):""}}),d=ha(r).map(b=>({from:b.from-1,to:b.to-1})).sort((b,S)=>b.from-S.from),y=n===2&&r?.events?.[r.events.length-1],M=n===1&&p&&!r.lastVote?.tied?s(r.lastVote?.eliminatedId):-1;return{id:n,n:a,phase:o,round:r?.round||0,seq:r?.phaseSeq||0,ordered:e.settings.speechMode==="ordered"||!e.settings.speechMode&&n===1,seats:_,team:f,done:u,caught:v,focus:m,route:d,result:M,verdict:M>=0?v.includes(M)?"caught":"miss":o==="mission_result"?r.lastMission?.success?"win":"lose":"",departure:n===0&&(o==="mission"||o==="mission_result"||o==="vote_result"&&r.lastVote?.approved===!0),action:y?{no:y.number,kind:y.code,by:s(y.by)}:null,duel:o==="duel"?[s(r.duel.from),s(r.duel.to)]:null,total:r?.missionSubmittedCount&&o==="mission"?r.missionSubmittedCount:o==="vote"&&r.voteSubmittedCount||0}}function T0(e,t,r=0){let i=Array.from({length:t},(n,a)=>({id:String(a+1),nickname:a?"桌友":"本人",avatar:a?(r+a)%10:r}));return rc({capacity:t,settings:{gameType:e},players:i})}function E0(e,t,r){return["team","vote","target"].includes(r)?(t?.players||[]).map(i=>e.players.findIndex(n=>n.id===i)).filter(i=>i>=0):[]}function ic(e){return e.verdict?e.verdict:e.departure?"ready":["speech","speaking","discussion"].includes(e.phase)?"speak":e.phase==="vote"?"ballot":e.duel?"armed":e.phase}var GM=["#ffd579","#91f0d9","#ffb180"],gs=(e,t,r)=>Math.max(t,Math.min(r,e));function R0(e,t,r){let i=null,n=1/0;for(let a of e){if(!a||!a.visible)continue;if(t>=a.left-2&&t<=a.right+2&&r>=a.top-3&&r<=a.bottom+3)return{index:a.i,label:!0};if(t<a.x||r<a.y||t>a.x+a.w||r>a.y+a.h)continue;let s=Math.abs((t-a.cx)/(a.w/2))+Math.abs((r-a.cy)/(a.h/2));s<n&&(n=s,i={index:a.i,label:!1})}return i}function A0(e,t,r,i,n,a){e.beginPath(),e.moveTo(t+a,r),e.lineTo(t+i-a,r),e.quadraticCurveTo(t+i,r,t+i,r+a),e.lineTo(t+i,r+n-a),e.quadraticCurveTo(t+i,r+n,t+i-a,r+n),e.lineTo(t+a,r+n),e.quadraticCurveTo(t,r+n,t,r+n-a),e.lineTo(t,r+a),e.quadraticCurveTo(t,r,t+a,r),e.closePath()}function C0(){let e=new Map;function t(n,a,s){let o=s+"-"+a;return e.has(o)||(e.size>280&&e.clear(),e.set(o,Math.ceil(n.measureText(a).width))),e.get(o)}function r(n,a,s,o,l,c){let{w:h,h:f,bottom:p,head:x,scale:v,zoom:m,narrow:g,id:u}=c,{foot:_,tip:d,down:y,alpha:M,close:b,hidden:S,compact:E,walk:T}=l,w=s.seats[a],R=w.avatar<0,C=gs(_.y-d.y,20,f*.6),A=p-x<315||g&&(f<700&&s.n>=7||h<368),L=b?14:A?10.5:g?11.6:h<700?11.5:13,P=Math.round(L*1.81),I=u?Math.sign(_.x-h/2):0,F=R?"":w.out?"出局":w.tag,D=!!w.face?.length,B=F==="桌友"?"":F,G=E&&!b?Math.max(25,v*1.15):A?Math.min(h*.27,84):g?Math.min(h*.27,104):Math.min(h*.16,120),q=E&&v<44&&!b,Z=q?"":Array.from(w.name||"").slice(0,g?3:5).join(""),re=String(a+1),he=o.done||o.picked,j=q?"":w.remove?"×":[w.me?"我":"",B].filter(Boolean).join("·"),ee=q||w.remove?"":he?"✓":o.eligible?"○":"",ne=ee?Math.ceil(L+3):0;n.font="bold "+L+"px sans-serif";let de=Math.max(42,Math.min(C*.83,106)),J=t(n,re,L)+t(n,j,L)+14+(j?4:0)+ne;for(;Z&&t(n,Z,L)+J>G;)Z=Array.from(Z).slice(0,-1).join("");w.me&&B&&Z.length===1&&w.name.length>1&&(Z="");let ae=Math.max(25,J+t(n,Z,L)-(Z?0:4)),te=gs(C*.48,15,h*.3)+4,N=_.x+I*(te+ae*.5),pe=N>ae/2+3&&N+ae/2<h-3,we=I&&!b&&m<.28&&pe&&(A||!g||y||s.route.length||D||s.n>=7),Be=D?10:0,xe=ae/2,qe=R?_.y-C*.43:_.y+3;we?qe=_.y-C*.41-P/2:y&&d.y>x+P+Be+8&&(qe=d.y-P-Be-5);let Ce=(we?N:_.x)-xe,Se=Math.round(gs(qe,x+1,p-P-Be-2)),ht=Math.round(gs(Ce,2,h-ae-2)),Ue=M>.04&&!S&&!T&&d.y>x-9&&_.y<p+1&&_.x>8&&_.x<h-8&&(!b||Math.abs(Ce-ht)<4);return{i:a,visible:Ue,left:ht,right:ht+ae,top:Se,bottom:Se+P+Be,width:ae,height:P,x:_.x-de*.5,y:d.y-4,w:de,h:C+8,cx:_.x,cy:_.y-C*.5,size:L,number:re,nick:Z,suffix:j,symbol:ee,actionWidth:ne,minWidth:Math.max(25,J-4),seat:w,mark:o,alpha:M,empty:R,files:D,accent:GM[u]}}function i(n,a,s){if(!a.visible)return;let{left:o,top:l,width:c,height:h,mark:f,seat:p,size:x,accent:v}=a;n.save(),n.globalAlpha=a.alpha*(f.dim?.78:1)*(f.focus?1:1-.64*s),n.font="bold "+x+"px sans-serif",n.textBaseline="middle",n.textAlign="left";let m=(f.picked||f.focus||f.team)&&!p.out,g=f.eligible||!f.dim&&(p.me||f.done||f.candidate||f.team);A0(n,o+.5,l+.5,c-1,h-1,Math.min(7,h*.32)),n.fillStyle=m?v:p.out?"rgba(13,21,36,.82)":"rgba(8,16,32,.93)",n.fill(),n.lineWidth=f.eligible?1.55:g?1.3:.83,n.strokeStyle=m?"#ffeac5":g?v:"rgba(229,211,184,.56)",a.empty&&n.setLineDash([3,2]),n.stroke(),n.setLineDash([]);let u=l+h*.53,_=Math.round(u),d=m?"#171927":p.out?"#bac7d2":"#fffbef",y=m?"#292132":f.done?"#96f1d5":v;if(n.fillStyle=y,n.fillText(a.number,o+5,_),a.nick&&(n.fillStyle=d,n.fillText(a.nick,o+9+t(n,a.number,x),_)),a.suffix&&(n.textAlign="right",n.fillStyle=p.remove||!m&&p.confirmed==="blocked"?"#ffb29b":y,n.fillText(a.suffix,o+c-5-a.actionWidth,_)),a.symbol){let M=o+c-5-x*.5;a.symbol==="✓"?(n.textAlign="center",n.fillStyle=y,n.fillText("✓",M,_)):(n.strokeStyle=v,n.lineWidth=1.3,n.beginPath(),n.arc(M,_,x*.32,0,Math.PI*2),n.stroke())}if(a.files){n.textAlign="center",n.font="bold 9px sans-serif";let M=o+c/2,b=l+h+4;for(let S=0;S<3;S++){let E=p.face[S];n.fillStyle=E==="主"||E==="变"?"#fba88e":E?"#94edd9":"#243345",A0(n,M+(S-1)*14-6,b-5,12,11,2),n.fill(),n.fillStyle=E?"#0b1826":"#a0b6c7",n.fillText(E||"·",M+(S-1)*14,b+.5)}}n.restore()}return{block:r,draw:i}}function L0(e,t,r,i){let n=e.filter(l=>l&&!l.empty),a=[],s=(l,c)=>Math.max(0,Math.min(l.right,c.right)-Math.max(l.left,c.left))*Math.max(0,Math.min(l.bottom,c.bottom)-Math.max(l.top,c.top)),o=n.map(l=>{let c=(l.h-8)*.29+1;return{left:l.cx-c,right:l.cx+c,top:l.y+2,bottom:l.y+l.h-2}});for(let l of e){if(!l||!l.visible)continue;let c=l.bottom-l.top,h=l.cx>t/2?1:-1,f=l.y+l.h-4,p=l.y+4,x=(l.h-8)*.32+3,v,m=1/0,g=Math.max(26,Math.ceil(l.size*(l.symbol?3.2:2.25)));for(let u of[l.width,l.minWidth,Math.min(l.width,g)]){let _=x+u/2,d=[[l.left+l.width/2,l.top],[l.cx,f+3],[l.cx+h*_,l.cy-c/2],[l.cx-h*_,l.cy-c/2],[l.cx,p-c-3],[l.cx+h*_,f-c],[l.cx-h*_,f-c],[l.cx+h*_,p],[l.cx-h*_,p],[l.cx+u*.28,f+3],[l.cx-u*.28,f+3]];for(let[y,M]of d){let b=gs(Math.round(y-u*.5),2,t-u-2),S=gs(Math.round(M),Math.ceil(r+1),Math.floor(i-c-2)),E={left:b,top:S,right:b+u,bottom:S+c,width:u},T=0;for(let w of o)T+=s(E,w)*3;for(let w of a)T+=s(E,w)*2;if(T<m&&(v=E,m=T),!m)break}if(!m)break}v.width<l.width&&(l.nick="",v.width<l.minWidth&&(l.suffix="")),Object.assign(l,v),a.push({left:l.left-2,right:l.right+2,top:l.top-2,bottom:l.bottom+2})}}function $M(e){if(e<0||e>=1.39)return null;let t=je(e/.296)*(1-je((e-.924)/.466)),r=je((e-.101)/.307)*(1-je((e-.804)/.391)),i=je((e-.301)/.59)*Math.PI*2.8;return{look:t,arm:r,bend:r*(2.261+.238*Math.sin(i-.66)),nod:t*(.049*Math.sin((e-.095)*6.4)),turn:r*(.29+.113*Math.cos(i))}}function I0(e,t,r,i){let n=$M(r-e.hello);if(!n)return;let a=e.root.position,s=t.tx-a.x+t.depth*Math.cos(t.pitch)*Math.sin(t.angle),o=t.ty-a.y-1.13+t.depth*Math.sin(t.pitch),l=t.tz-a.z+t.depth*Math.cos(t.pitch)*Math.cos(t.angle),c=At(t.angle,Math.atan2(s,l),t.blend),h=At(t.pitch,Math.atan2(o,Math.hypot(s,l)),t.blend),f=c-e.facing,x=xr(Math.atan2(Math.sin(f),Math.cos(f)),-1.07,1.07)*n.look;if(e.body.rotation.y=x*.31,e.head.rotation.y=e.head.rotation.y*(1-n.look)+x*.69,e.head.rotation.x=At(e.head.rotation.x,-xr(h*.72,.04,.51),n.look)+n.nod,e.head.rotation.z=.052*n.look,i)return;let v=e.gun||a.x>0?-1:1,m=v===1?e.right:e.left;m.rotation.z=m.rotation.z*(1-n.arm)+v*n.bend,m.rotation.y=-v*n.turn,m.rotation.x=At(m.rotation.x,.073,n.arm)}function P0(e,t,r,i){let n=!!i&&i[0]===e&&i[1]===t,a=!!i&&i[0]===t&&i[1]===e;return r&&(a||!n&&e>t)?null:{both:r&&!n,weight:i&&!n?.56:1}}function D0(e,t,r,i=!1){let n=t.x-e.x,a=t.y-e.y,s=Math.hypot(n,a);if(s<.25)return null;let o=n/s,l=a/s,c=i?Math.min(3.25,s*.08):Math.min(.95,s*.06),h=i?c:Math.min(r,s*.56),f=p=>({x:e.x+p*o,y:e.y+p*l});return{start:f(c),end:f(s-h),ux:o,uy:l,length:s-c-h,angle:Math.atan2(a,n),mutual:i}}function WM(e,t){let{start:r,ux:i,uy:n,length:a}=e,s=[];for(let{left:c,right:h,top:f,bottom:p}of t){let x=0,v=a;if(Math.abs(i)<1e-6){if(r.x<c||r.x>h)continue}else{let m=(c-r.x)/i,g=(h-r.x)/i;x=Math.max(x,Math.min(m,g)),v=Math.min(v,Math.max(m,g))}if(Math.abs(n)<1e-6){if(r.y<f||r.y>p)continue}else{let m=(f-r.y)/n,g=(p-r.y)/n;x=Math.max(x,Math.min(m,g)),v=Math.min(v,Math.max(m,g))}v>x&&s.push([x,v])}let o=[],l=0;for(let[c,h]of s.sort((f,p)=>f[0]-p[0]))c>l+.25&&o.push([l,c]),l=Math.max(l,h);return l<a-.25&&o.push([l,a]),o}function U0(e,t,r,i,n){if(!t||i<.015)return;let{start:a,length:s,angle:o,mutual:l}=t,c=WM(t,r);if(!c.length)return;e.save(),e.globalAlpha=i,e.translate(a.x,a.y),e.rotate(o),e.lineCap="round",e.lineJoin="round";let h=Math.min(n?4.6:5.85,s*(l?.231:.47)),f=s<38?[2.5,3.3]:n?[4,5]:[6,7];function p(x,v){e.strokeStyle=v,e.lineWidth=x,e.setLineDash(f);for(let[_,d]of c)e.lineDashOffset=_,e.beginPath(),e.moveTo(_,0),e.lineTo(d,0),e.stroke();e.setLineDash([]),e.lineDashOffset=0;let m=(_,d,y)=>{let M=Math.min(h,y*.69);M<.65||(e.beginPath(),e.moveTo(_-d*M*1.2,M*.83),e.lineTo(_,0),e.lineTo(_-d*M*1.2,-M*.83),e.stroke())},[g,u]=c[c.length-1];u===s&&m(s,1,u-g),l&&c[0][0]===0&&m(0,-1,c[0][1])}p(n?3.6:4.2,"rgba(9,17,30,.85)"),p(n?1.8:2.04,"#cdd1d6"),e.restore()}function nc(e=new Date){let t=e.getHours()+(e.getMinutes()+e.getSeconds()/60)/60,r=(t-12.5)*Math.PI/12,i=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),n=i((t-4.9)/1.95)*i((20-t)/1.85),a=Math.max(0,Math.cos(r*.825)),s=n*i((a-.53)/.39);return{x:Math.sin(r-.565),altitude:a,day:n,warmth:(1-s)*n,white:s}}var Kr=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),zi=(e,t,r)=>St(e.x+(t.x-e.x)*r,0,e.z+(t.z-e.z)*r);function N0(e,t,r){let i=Math.abs(e);return t<-2.97||t>(r?9.68:8.72)?!1:t<-1.83?i<(r?4.42:6.12):t<.55?i<=2.1:i<(r?4.17:7.29)}function k0(e,t,r,i){let n=Kr(e,t),a=t.x-e.x,s=t.z-e.z;if(n<1e-4)return!1;for(let l of i){let c=zi(e,t,xr(((l.x-e.x)*a+(l.z-e.z)*s)/(n*n)));if(Kr(l,c)<1.075)return!1}let o=Math.ceil(n/.068);for(let l=1;l<o;l++){let c=zi(e,t,l/o);if(!N0(c.x,c.z,r)||c.z<.64&&c.z>-1.95&&Math.abs(c.x)>1.94)return!1}return!0}function jM(e,t,r,i){if(k0(e,t,r,i))return[e,t];let n=[],a=h=>{N0(h.x,h.z,r)&&i.every(f=>Kr(f,h)>1.08)&&n.push(h)};for(let h of[-1.84,-1.22,0,1.22,1.84])for(let f of[-2.03,-1.23,.71,1.7])a(St(h,0,f));for(let h of i)if(!(h.z<0))for(let f=0;f<12;f++){let p=2*Math.PI*f/12;a(St(h.x+1.25*Math.cos(p),0,h.z+1.25*Math.sin(p)))}let s=[e,t,...n],o=new Map([[0,0]]),l=new Map,c=new Set;for(;o.size;){let h=-1,f=1/0;for(let[x,v]of o){let m=v+Kr(s[x],t);m<f&&(f=m,h=x)}if(h===1){let x=[t];for(;h!==0;)h=l.get(h),x.unshift(s[h]);return x}let p=o.get(h);o.delete(h),c.add(h);for(let x=1;x<s.length;x++){if(c.has(x))continue;let v=p+Kr(s[h],s[x])+.018;v>=(o.get(x)??1/0)||!k0(s[h],s[x],r,i)||(l.set(x,h),o.set(x,v))}}throw Error("No safe crossing")}function qM(e){let t=[e[0]];for(let a=1;a<e.length-1;a++){let s=e[a],o=zi(s,e[a-1],.088),l=zi(s,e[a+1],.088),c=.166;Kr(o,s)>c&&o.copy(zi(s,o,c/Kr(s,o))),Kr(l,s)>c&&l.copy(zi(s,l,c/Kr(s,l)));for(let h=0;h<=4;h++){let f=h/4;t.push(zi(zi(o,s,f),zi(s,l,f),f))}}t.push(e[e.length-1]);let r=0,i=[0];for(let a=1;a<t.length;a++)r+=Kr(t[a-1],t[a]),i.push(r);function n(a){let s=r*xr(a),o=1;for(;o<i.length-1&&i[o]<s;)o++;return zi(t[o-1],t[o],(s-i[o-1])/(i[o]-i[o-1]||1))}return{sample:n,length:r}}function Sd(e,t){return je((t-e.delay)/e.duration)}function Mo(e,t){return e.sample(Sd(e,t))}function wd(e,t,r,i){if(r.some(o=>o.z>-.33)&&t.every(o=>e[o].z<-.33)){let o=e.map((h,f)=>t.includes(f)?r[t.indexOf(f)]:h),l=wd(o,t,t.map(h=>e[h]),i),c=Math.max(...[...l.values()].map(h=>h.duration+h.delay));return new Map([...l].map(([h,f])=>[h,{...f,delay:c-f.duration-f.delay,sample:p=>f.sample(1-p)}]))}let n=t.map((o,l)=>({i:o,start:e[o],end:r[l]}));n.sort((o,l)=>(t.length>3?Math.abs(l.end.x)-Math.abs(o.end.x):0)||Kr(o.start,o.end)-Kr(l.start,l.end));let a=new Map,s=(o,l)=>{for(let c=0;c<Math.max(o.delay+o.duration,l.delay+l.duration);c+=1/27)if(Kr(Mo(o,c),Mo(l,c))<1.02)return!0;return!1};for(let{i:o,start:l,end:c}of n){let h=e.map((p,x)=>a.has(x)?a.get(x).end:p).filter((p,x)=>x!==o),f=qM(jM(l,c,i,h));f.end=c,f.delay=.105*a.size,f.duration=.53+f.length*.149;for(let p of a.values()){let x=0;for(;s(f,p)&&x++<54;)f.delay+=.095}a.set(o,f)}return a}var XM=e=>Math.max(0,Math.min(1,e)),_r=(e,t,r)=>e+(t-e)*r,ac=e=>{let t=XM(e);return t*t*(3-2*t)*.35+.325*(1-Math.cos(Math.PI*t))};function F0(e,t,r,i,n,a,s,o){let l=e/t,c=t/r,h=i?.716:l>1.6?.69:.705,f=i?n?.505:.525:t<=490?.481:a===0?.536:.549,p=Math.min(.28,(i?132:85)/t),x=1-Math.min(.305,(i?n?150:168:t<=490?84:n?114:139)/t),v=Math.max(1.73,...s.map(S=>S.height)),m=Math.max(2,...s.map(S=>2*(Math.abs(S.x)+S.radius))),g=Math.max(m/(i?.804:.737),s.length===2?4.71:5.69),u=Math.max(g/l,(v+.14)/Math.min(.41,(x-p)*.69)),_=.365+v*.5,d=(p+x)*.5+(i?.084:.039),y=u*l,M=s.length===2?.085:.06,b=Math.max(6.38,y*.89,u*.62);return{w:e,h:t,ratio:l,scale:r,overhead:c,pitch:h,horizon:f,yaw:o,focusY:_,targetH:u,distance:b,screenFocus:d,shotAngle:M,top:p,bottom:x}}function Ed(e,t,r=0,i=0,n=0){let a=e,s=a.overhead*Math.pow(a.targetH/a.overhead,t)/(1+n),o=1-(1-t)**1.44,l=a.distance+(45-a.distance)*(1-t)**1.7,c=_r(a.yaw,a.shotAngle,t),h=_r(a.pitch,.086,t)+.036*Math.sin(Math.PI*t),f=-2.49*o+i;return{pitch:h,angle:c,depth:l,ratio:a.ratio,height:s,blend:t*.92,tx:r,ty:a.focusY*o,tz:f,offset:_r(a.horizon,a.screenFocus,t)}}function z0(e,t,r){return{yaw:(r?.134:.172)*Math.tanh(3.15*e),tilt:.079*Math.tanh(3.45*t)}}function O0(e,t,r=!1,i=0,n=!0){let a=e.angle,s=(n?3.02:2.36)*Math.sin(t);e.tx-=s*Math.cos(a),e.tz+=s*Math.sin(a),e.height*=1+(n?r?2.25:1.22:.32)*t*t+.88*i*i;let o=e.pitch;return e.pitch+=i,e.offset-=3.45*(Math.sin(e.pitch)-Math.sin(o))/e.height,e}function Td(e,t,r,i){let n=t-e.tx,a=r-e.ty,s=i-e.tz,o=Math.cos(e.angle),l=Math.sin(e.angle),c=Math.cos(e.pitch),h=Math.sin(e.pitch),f=n*l+s*o,p=a*h+f*c,x=1-e.blend*p/e.depth,v=x*e.height;return{x:.5+(n*o-s*l)/(v*e.ratio),y:e.offset-(a*c-f*h)/v,scale:x}}function B0(e,t){let{tx:r,ty:i,tz:n,angle:a,pitch:s,offset:o,depth:l,ratio:c,height:h,blend:f}=t;e.position.set(r+Math.sin(a)*l*Math.cos(s),i+Math.sin(s)*l,n+Math.cos(a)*l*Math.cos(s)),e.lookAt(r,i,n),e.updateMatrixWorld(),e.left=-c*h*.5,e.right=-e.left,e.top=h*.5,e.bottom=-e.top;let p=.135,x=l+79,v=-f/l,m=1-f,g=1-2*o,u=m-v*p,_=m-v*x,d=-(u+_)/(x-p),y=d*p-u;e.projectionMatrix.set(2/(c*h),0,0,0,0,2/h,g*v,g*m,0,0,d,y,0,0,v,m),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function H0(e,t,r,i,n){let a=Math.max(1.5,Math.min(2.25,1.18+r*.37)),s=.17,o=()=>{for(let l=1;l<=48;l++){let c=l/48,h=s+a*c,f=Ed(e,ac(c));for(let p of t){let x=i(p,h),v=n(x.z,x.x),m=Td(f,x.x,v,x.z),g=Td(f,x.x,v+p.height+.065,x.z),u=p.radius/(f.height*f.ratio*g.scale);if(m.y>e.bottom-.009||g.y<e.top+.02||Math.min(g.x,m.x)<.045+u||Math.max(g.x,m.x)>.955-u)return!1}}return!0};for(;s<r&&!o();)s+=.0825;return{delay:s,span:a}}function V0(e,t,r){let i=r[0],n=r[r.length-1],a=r.length===1,s=t===1,o=e.ratio<.815,l=Math.sign(i.x),c=(i.x+n.x)*.5,h=(i.z+n.z)*.5,f=-l*[.235,.619,.37][t],p=n.x-i.x,x=n.z-i.z,v=!a&&Math.abs(x)>5.39;if(!a)if(Math.abs(p)<1.35)f=-l*(o?v?.484:1.14:1.115);else{let T=Math.atan2(x*Math.sign(p),Math.abs(p));if(o&&v){let w=Math.acos(Math.min(.89,4.22/Math.hypot(p,x)));f=Math.sign(T)*w-T}else f=-Math.max(-.94,Math.min(.94,T))*(o?.51:.84)}let m=a?[.279,.206,.289][t]:o?v?.708:.4:v?.369:.283,g=s?c+l*.09:c,u=s?h-.09:h,_=Math.max(...r.map(T=>T.height)),d=s?1.126:t===0?1.21:1.177,y=(e.top+e.bottom)/2+(o?v?.013:.046:.04),M=Math.hypot(n.x-i.x,n.z-i.z),b=a?5.33:Math.max(6.35,(o&&v?2.34:1.47)*M),S={pitch:m,angle:f,depth:b,ratio:e.ratio,height:1,blend:o&&v?.44:.76,tx:g,ty:d,tz:u,offset:y},E=a?Math.max(3.62/e.ratio,4.72):Math.max(_/.419,4.65);for(let T of r)for(let w of[.09,T.height+.27])for(let R of[-1,1]){let C=Math.max(T.radius,.51),A=Td(S,T.x+C*R*Math.cos(f),w,T.z-C*R*Math.sin(f));E=Math.max(E,Math.abs(A.x-.5)/(o?.405:.383),(A.y-y)/Math.max(.128,e.bottom-y-.022),(y-A.y)/Math.max(.128,y-e.top-.018))}return S.height=E,S.ids=r.map(T=>T.i),S}function G0(e,t){let r=Math.hypot(t.tx-e.tx,t.tz-e.tz);return Math.min(.89,.39+.028*r+.145*Math.abs(e.angle-t.angle)+.16*Math.abs(Math.log(t.height/e.height)))}function Ad(e,t,r){let i=Math.max(0,Math.min(1,r)),n=Math.hypot(t.tx-e.tx,t.tz-e.tz),a=4*i*(1-i)*Math.min(1,n/7.7);return{pitch:_r(e.pitch,t.pitch,i)+.115*a,angle:_r(e.angle,t.angle,i),depth:_r(e.depth,t.depth,i)+1.45*a,ratio:t.ratio,height:e.height*Math.pow(t.height/e.height,i)*(1+.169*a),blend:_r(e.blend,t.blend,i)-.13*a,tx:_r(e.tx,t.tx,i),ty:_r(e.ty,t.ty,i),tz:_r(e.tz,t.tz,i),offset:_r(e.offset,t.offset,i)}}function $0(e,t,r){let i=1-(1-r)**2.03;return{pitch:_r(e.pitch,t.pitch,r),angle:_r(e.angle,t.angle,r),depth:t.depth+(e.depth-t.depth)*(1-r)**1.53,ratio:e.ratio,height:e.height*Math.pow(t.height/e.height,r),blend:_r(e.blend,t.blend,r),tx:_r(e.tx,t.tx,i),ty:_r(e.ty,t.ty,i),tz:_r(e.tz,t.tz,i),offset:_r(e.offset,t.offset,r)}}var ZM=[[1185838,7891332,16427688],[332072,479339,4700339],[133148,729414,3691380]];function YM(e,t){let r=ZM[t],i={top:{value:new ze(r[0])},middle:{value:new ze(r[1])},rim:{value:new ze(r[2])},time:{value:0},storm:{value:0},slope:{value:.68},power:{value:t===0?1:t===1?0:2}},n=new vr({side:gr,depthWrite:!1,uniforms:i,vertexShader:`
      varying vec3 ray;
      void main(){
        ray=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 ray;
      uniform vec3 top,middle,rim;uniform float time,slope,power,storm;
      float rnd(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
      float soft(vec2 p){
        vec2 a=floor(p),q=fract(p);q=q*q*(3.-2.*q);
        return mix(mix(rnd(a),rnd(a+vec2(1,0)),q.x),mix(rnd(a+vec2(0,1)),rnd(a+vec2(1)),q.x),q.y);
      }
      void main(){
        vec3 r=normalize(ray);
        float near=mix(.68,.34,smoothstep(.15,.65,slope));
        float h=clamp((r.y+sin(slope)-.044)/near,0.,1.);
        h=mix(h,h*2.86,smoothstep(.24,.66,slope));
        vec3 col=mix(rim,middle,smoothstep(.015,.47,h));
        col=mix(col,top,smoothstep(.29,1.05,h));
        vec2 p=floor(vec2(atan(r.x,-r.z),r.y)*490.)/490.;
        float stars=rnd(floor(p*490.));
        float s=smoothstep(.9978,1.,stars)*(.76+.24*cos(time*1.7+p.x*90.));
        if(power<1.5)col+=s*vec3(1.,.816,.46)*smoothstep(.03,.73,h);
        p.x+=.003*time;
        float v=.55*soft(p*vec2(12.,35.))+.27*soft(p*vec2(22.,90.))+.135*soft(p*vec2(68.,316.))+.045*soft(p*vec2(140.,433.));
        float edge=smoothstep(.56,.61,v)*(1.-smoothstep(.585,.665,v));
        float cl=pow(smoothstep(.49,.72,v),1.4);
        vec3 lit=mix(vec3(.035,.13,.15),vec3(.82,.26,.072),min(1.,power));
        col=mix(col,top*.91,cl*.79);
        col+=lit*edge*(.10+.22*(1.-smoothstep(.32,.88,h)));
        if(power>1.5){
           col=mix(vec3(.004,.016,.044),col*vec3(.45,.79,1.35),.62);
           col+=vec3(.037,.088,.163)*(1.-smoothstep(.08,.42,h))*(1.-cl*.65);
           col+=storm*vec3(.28,.53,.98)*(.19+.75*soft(p*vec2(9.,24.)));
        }
        if(power==1.)col+=vec3(1.,.32,.02)*pow(max(0.,dot(r,normalize(vec3(-.55,.09,-.79)))),20.)*.34;
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}),a=new Nt(new Fl(61,40,22),n);return a.renderOrder=-100,e.add(a),(s,o,l=0)=>{n.uniforms.time.value=s,n.uniforms.slope.value=o,n.uniforms.storm.value=l}}function KM(e,t){let r=tt(e),i=xt(r),n=er(183),{block:a,roof:s,drum:o}=i,l=t===2;for(let c=0;c<3;c++){let h=(l?[-10.43,-17.95,-28.52]:[-20.53,-25.92,-35.71])[c],f=l?[1.47,4.05,7.76]:[.75,2.72,4.65],p=c===2?1449275:c?1580599:l?1451580:1388868;a(0,-4.6,h,65,4.02,3.04,1513521);for(let x=-27;x<27;){let v=.82+n()*(.745+c*.39),m=h-n()*1.24,g=(.7+n()*.82)*f[c],u=Ut(p,.73+n()*.61),_=l&&c>0&&n()>.53,d=1/(1+c*.2);if(a(x,-.69,m,v,g+.63,v*.78,u),l){a(x,g-.17,m,v*1.03,.127,v*.83,3752025);let M=_?g*.29:.24+n()*.42;if(a(x,g-.05,m,v*.71,M,v*.62,u),_){a(x,g+M-.08,m,v*.45,.47,v*.36,u),o(x,g+M+.35,m,.068,.86,5067623,5,.019),o(x,g+M+1.2,m,.052,.067,16738871,6,.03,!0);for(let b of[-1,1])a(x+b*v*.296,g-.01,m+v*.316,.04,M*.91,.036,16749906,0,!0)}}else s(x,g-.09,m,v+.11,.47,v*.85,v*.53,.091,2183786),c&&n()>.51&&o(x,g+.23,m,.19,.8,2314857,6,0);let y=Math.max(1,Math.floor(g/.39));for(let M of[0,1,-1]){if(!c&&M)continue;let b=(S,E,T,w,R,C,A=!1)=>{let L=M?x+M*(v*.501+T):x+S,P=M?m+S*.78:m+v*.391+T;a(L,E,P,M?.035:w,R,M?w*.74:.038,C,0,A)};for(let S=-1;S<=1;S++){let E=S*v*.255;b(E,.03,.015,v*.18,g-.18,989486);for(let T=0;T<y;T++)n()<(l?.62:.4)||b(E,.076+T*(g-.15)/y,.045,l?.099:.133,l?.088:.172,l&&n()>.23?7978205:n()>.33?16492650:16767620,!0);_&&S&&b(E+.126*v,.06,.032,.033,g-.2,7360595)}}x+=v+.12+n()*.42}}i.flush(!1),r.traverse(c=>{c.isMesh&&(c.material=c.material.clone(),c.material.fog=!1,c.material.isMeshBasicMaterial&&c.material.color.set(l?7508924:13411211))})}function W0(e,t,r){let i=tt(e),n=YM(i,t);return t>0&&KM(i,t),n}function j0(e){let t=tt(e.body,0,.736,.52);e.body.userData.seat=e.i,t.name="quest-map";let r=xt(t);r.block(0,-.203,0,.856,.418,.035,16764803);for(let l of[-.348,-.18,.064,.2]){let c=l<0?.073:-.15;r.tri([[l,c,.02],[l+.07,c+.103,.023],[l+.156,c,.026]],l>0?5011022:10384462)}r.block(.327,.089,.056,.052,.035,.023,11351600);for(let l of[-1,1])r.drum(l*.429,-.247,0,.041,.506,16767889,9),r.drum(l*.429,-.192,0,.046,.034,9517097,9),r.drum(l*.429,.168,0,.046,.034,9517097,9),r.block(0,.172*l,.024,.8,.012,.013,11430972);for(let l=0;l<11;l++){let c=-.35+l*.067,h=.074*Math.sin(l*.91);r.block(c,h,.034,.042,.024,.014,8861995)}r.block(.31,.012,.03,.075,.081,.025,6505536);for(let l of[-1,1])r.block(.31+.039*l,.07,.03,.034,.074,.034,6898232);r.flush(!1);let i=tt(e.body);i.name="quest-torch";let n=xt(i);n.drum(0,-.165,0,.034,.63,6897706,8),n.drum(0,.22,0,.05,.041,14921045,8),n.drum(0,.34,0,.096,.116,11036990,8,.133),n.drum(0,.431,0,.124,.03,16764519,8,.166),n.flush(!1);let a=tt(i,0,.46,0),s=xt(a);s.drum(0,0,0,.113,.122,16751650,6,.142,!0),s.drum(0,.122,0,.14,.233,16760115,6,.024,!0),s.drum(.014,.04,.074,.078,.217,16774576,6,.009,!0),s.flush(!1);let o=Vt(a,0,.17,0,1.64,16753717,.66);for(let l of[t,i])for(let c of l.children)c.isMesh&&(c.userData.beamBlocker=!0);return t.visible=i.visible=!1,(l,c,h,f,p,x)=>{let v=h===Math.floor((f-1)*.5);if(t.visible=c>.01&&v,i.visible=c>.01&&!v&&(h===0||h===f-1),!i.visible&&!t.visible)return;let m=h<f/2?-1:1,g=v?[e.left,e.right]:[m<0?e.left:e.right];for(let u of g)u.rotation.z=At(u.rotation.z,v?0:m*(.65+x*.1),c),u.rotation.x=At(u.rotation.x,-1.32-x*.18+p*.69,c);e.head.rotation.x+=c*(.14+p*.17-x*.17),v?(t.scale.setScalar(c),t.rotation.x=-.22+.018*Math.cos(l*1.4)-p*.23,t.position.y=.64+.077*x-.194*p):(i.position.set(m*(.61+.038*x),.749+x*.06-.206*p,.34-.101*p),i.rotation.z=-m*(.195+.263*p),i.scale.setScalar(c),a.scale.y=(.91+.107*Math.cos(l*11.25+h))*(1-p),a.visible=p<.985,a.rotation.z=.109*Math.sin(l*5.53+h),o.material.opacity=(.73+.067*Math.cos(l*8.8))*(1-p))}}function JM(e,{period:t,offset:r,on:i,dusk:n,idle:a}){let s=(e+r)%t;return a+(1-a)*je(s/n)*(1-je((s-i)/n))}function Rd(e,t){let r=tt(e),i=xt(r),n=[],a=er(t);function s(l,c,h,f,p,x,v,m=0,g=!1){let u=10.7+a()*12.5,_={period:u,offset:a()*u,on:u*(.57+a()*.25),dusk:.78+a()*.85,idle:g?1:.009+a()*.016,last:-1};n.push(_),i.block(l,c,h,f,p,x,v,m,!0)}function o(){i.flush(!1);let l=r.children[0].geometry.getAttribute("color"),c=l.array.slice(),h=c.length/n.length;return f=>{let p=!1;for(let x=0;x<n.length;x++){let v=n[x],m=JM(f,v);if(Math.abs(v.last-m)<.0016)continue;let g=h*x;for(let u=g;u<g+h;u+=3)l.array[u]=.0028+c[u]*m,l.array[u+1]=.0051+c[u+1]*m,l.array[u+2]=.016+c[u+2]*m;p=!0,v.last=m}p&&(l.needsUpdate=!0)}}return{add:s,finish:o}}var Y0=11098935,wr=15181137,QM=1658214,e4=2329479,t4=16755782,Mi=14333829,vs=1581369,q0=[12876883,13471837,10506832,12230789,9987429,13204575,13282705];function X0(e,t,r,i,n,a,s,o,l=0){let{block:c,roof:h,drum:f}=e;c(r,i,n,a,s,a*.69,o);let p=n+a*.345;c(r,i+s-.28,n,a+.13,.11,a*.69+.1,Mi),c(r,i+s-.15,n,a+.21,.18,a*.69+.23,vs),h(r,i+s,n,a+.32,.64,a*.69+.29,a*.61,.13,l%3===0?e4:8404786),c(r,i+s+.59,n,a*.65,.11,.16,wr);let x=Math.max(2,Math.floor(a/.62)),v=a/x,m=Math.max(1,Math.floor((s-.16)/1.03));for(let g=0;g<m;g++){let u=i+.31+(s-.15)*g/m;for(let _=0;_<x;_++){let d=r-a*.5+(_+.5)*v;c(d,u,p+.018,v*.57,.62,.056,vs),(g+2*_+l)%5!==0&&(t.add(d,u+.045,p+.052,v*.4,.51,.034,(_+g)%2===0?16758619:16765828,0,g===0&&_===1),c(d,u,p+.082,.032,.61,.025,5451561)),c(d,u-.093,p+.084,v*.72,.12,.14,Mi),_%2&&g===m-1&&fs(e,d,u+.46,p+.06,v*.235,.06,.1,Mi,7)}}l%2&&c(r+a*.32,i+s+.12,n,.33,.73,.42,10376249)}function r4(e,t,r,i){let{block:n,drum:a,beam:s}=t,o=1.2,l=-7.78,c=(v,m,g,u)=>{a(v,m,g,u*.92,.93*u,14396787,16),a(v,m+u*.91,g,u*1.03,.13,wr,16);let _=[[0,1],[.23,.98],[.54,.81],[.73,.55],[.89,.18]];for(let d=0;d<_.length-1;d++){let[y,M]=_[d],[b,S]=_[d+1];a(v,m+u+.06+y*u,g,M*u,(b-y)*u,2128773,16,S*u);for(let E=0;E<16;E+=2){let T=(w,R)=>[v+Math.cos(Et*E/16)*u*R,m+u+.065+w*u,g+Math.sin(Et*E/16)*u*R];s(T(y,M),T(b,S),.023,14987367)}}a(v,m+1.88*u,g,.175*u,.21,wr,8,.1*u),a(v,m+1.96*u,g,.061,.39,wr,6,.02);for(let d=0;d<12;d++){let y=d*Et/12,M=u*.92*Math.sin(y),b=u*.92*Math.cos(y);n(v+M,m+.16,g+b,u*.16,u*.46,.042,16761449,y,!0)}};n(o,.24,l,5.2,2.63,3.25,14855538),n(o,2.79,l,5.38,.21,3.47,wr);for(let v=-3;v<=3;v++){let m=o+v*.712;n(m,.36,l+1.65,.53,1.94,.11,2701132),r.add(m,.56,l+1.72,.287,1.38,.08,v%2?16758886:16765580,0,v===0),n(m,1.41,l+1.772,.295,.04,.02,7817290),n(m+.32,.32,l+1.87,.112,2.24,.25,16179106),fs(t,m,2.08,l+1.79,.268,.074,.28,Mi,9)}c(o,2.96,l,1.6),c(o-1.99,2.91,l-.06,.777),c(o+1.92,2.91,l-.09,.769);let h=-2.66,f=-7.65;n(h,.21,f,1.51,5.42,1.59,11298129);for(let v of[-1,1])n(h+v*.69,.32,f+.79,.17,4.43,.16,Mi);for(let v=0;v<4;v++)n(h,.98+v*.78,f+.8,.24,.49,.063,vs),r.add(h,.99+v*.78,f+.84,.108,.43,.024,t4,0,v===3);n(h,4.33,f,1.7,.21,1.73,Mi),n(h,4.54,f,1.51,1.17,1.69,QM);for(let v of[-1,1])for(let m=-1;m<2;m++)n(h+m*.61,4.58,f+v*.79,.116,1.17,.162,Mi);n(h,5.61,f,1.66,.16,1.85,Mi),t.roof(h,5.77,f,2.04,1.52,2.15,.087,.087,1143413),a(h,7.26,f,.035,.44,wr,6);let p=tt(e,h,5.5,f+.7),x=xt(p);x.drum(0,-.58,0,.298,.115,wr,12,.28),x.drum(0,-.48,0,.267,.39,16760152,12,.135),x.drum(0,-.65,0,.075,.12,16764261,6),x.flush(),i.push((v,m)=>p.rotation.z=Math.sin(v*9)*m*.46)}function Z0(e,t,r=!1){let{block:i}=e,n=r?11569775:14199160,a=r?.42:.13,s=r?10:7;for(let o=-s;o<=s;o++){let l=o*.215,c=a+Math.cos(o*Bt/(s*2+1))*(r?.522:.33);i(l,c-.34,t,.226,.34,1.32,Ut(n,o%2?.96:.89));for(let h of[-1,1])i(l,c-.09,t+h*.6,.223,.146,.225,Mi),!(!r&&Math.abs(o)>5)&&(o%2||i(l,c+.053,t+h*.6,.112,.33,.097,12290907),i(l,c+.367,t+h*.6,.217,.093,.155,wr))}}function i4(e,t){let r=tt(e,-.15,-.47,4.71),i=xt(r);for(let n=-8;n<=8;n++){let a=Math.abs(n)/8,s=Math.sin(n*.31)*.09;i.block(s,.11*a,0+n*.201,.87-.61*a*a,.19+.18*a**4,.21,vs);for(let o of[-1,1])i.block(s+o*(.397-.298*a*a),.19+.11*a+.18*a**4,n*.201,.07,.097,.205,wr)}i.block(0,.26,0,.62,.099,.6,10237760),i.beam([-.24,.28,-.5],[.33,1,-.5],.039,wr),i.beam([.34,1,-.5],[.36,-.19,1],.034,Y0),i.beam([.05,.24,1.58],[.18,.83,1.71],.046,wr),i.beam([.05,.24,-1.58],[-.18,.92,-1.71],.052,wr),Vn(r,i,0,.32,-.89,.53,16762218,!0),i.flush(),t.push(n=>{r.rotation.y=.143+Math.cos(n*.29)*.074,r.rotation.z=.044*Math.sin(n*.89),r.position.y=-.53+.046*Math.sin(n*1.43),r.position.z=4.81+.37*Math.cos(n*.41)})}function n4(e,t,r,i,n,a){let s=[14189366,2918301,10046557,3507828,9716298,2396297,13994056,5596067][a],o=tt(e,r,.124,i-.47);o.rotation.y=-n*.87;let l=xt(o);l.block(0,.03,-.27,1.76,2.01,.56,9326903),l.block(0,.14,.04,1.54,1.71,.06,5713206),l.block(0,.49,.074,1.45,1.17,.039,16758602,0,!0);for(let p=-2;p<=2;p++)l.block(.263*p,.39,.124,.055,1.39,.079,vs);for(let p=0;p<4;p++)l.block(0,.41+.29*p,.113,1.44,.043,.07,Y0);for(let p of[-1,1])l.block(p*.83,.04,.12,.117,1.97,.18,5647409);l.block(0,.18,.29,1.84,.54,.59,7026480),l.block(0,.67,.36,1.96,.11,.72,Mi);for(let p=-3;p<=3;p++){let x=p%2?s:16764816;l.block(p*.296,1.91,.28,.296,.086,1.33,x,[.34,0,0]),l.block(p*.296,1.54,.89,.298,.25,.093,x),l.stone(p*.22,.87,.42,.125,.128,.13,15897385,p)}for(let p of[-1,0,1]){let x=p*.426;a%4===1?(l.block(x,.75,.51,.379,.118,.34,9521220),l.block(x,.875,.52,.334,.129,.31,15978644),l.block(x,.998,.5,.355,.09,.355,3552333)):a%4===2?(l.drum(x,.789,.417,.14,.209,10044458,6,.172),l.stone(x,.971,.4,.153,.21,.141,4626798,p),l.stone(x+.055,1.087,.415,.075,.111,.091,15716699,p)):a%4===3&&(l.block(x,.792,.411,.272,.31,.25,11826492),l.block(x,.8,.54,.055,.31,.019,16765044))}l.flush();let c=tt(o,0,1.81,.178),h=xt(c);for(let p=0;p<9;p++)h.block(0,-.121*(p+1),0,1.51,.108,.053,p%2?9064505:5779770);for(let p of[-1,1])h.block(p*.54,-1.04,.067,.09,.97,.08,wr);h.block(0,-.68,.08,1.54,.113,.08,15381094),h.block(0,-.69,.159,.221,.266,.06,15313987),h.block(0,-.685,.194,.071,.115,.023,4993076),h.flush(!1);let f=Vt(o,0,1.22,.39,2.6,16757592,.46);return p=>{c.scale.y=Math.max(.011,p),f.material.opacity=.44*(1-p)}}function K0(e,t,r){let i=xt(e),n=er(293),a=[],s=ds(e,405575,1277569,16759371,-.54,-14,!1,!0),o=t?4.77:6.74,{block:l,beam:c}=i,h=tt(e,0,.135,-1.03);h.scale.set(1,.61,.766);let f=xt(h),p=Rd(h,248),x=Rd(e,895);r4(h,f,p,a);for(let m of[-1,1]){for(let _=0;_<7;_++){let d=m*(4.56+_*2.31),y=-7.44-n()*1.27;X0(f,p,d,.21,y,2.26,1.94+n()*2.82,q0[(_+(m>0?1:3))%7],_+3)}f.block(m*9,-1,-7.38,18,1.22,3.8,5388106);for(let _=0;_<23;_++)f.block(m*(.4+_*.81),-.49,-5.45,.79,.75,.31,_%2?7889240:9990753),_%3===0&&Vn(h,f,m*(.4+_*.81),.24,-5.45,.72,16757581);for(let _=0;_<10;_++){let d=m*(o+1.55+.23*Math.sin(_)),y=-4.58+_*2.19,M=2+n()*.54;X0(i,x,d,.09,y,M,1.88+n()*2.06,q0[(_+(m>0?5:2))%7],_+2)}let g=1.135,u=o+1.55;l(m*(g+u)*.5,-1.3,4.33,u-g,1.38,17.6,7689050);for(let _=0;_<36;_++){let d=-4.17+_*.495,y=m*1.23;l(y,-.36,d,.23,.54,.495,_%2?Mi:12423788);for(let M=0;M<9;M++){let b=1.67+.6*M;if(b>u-.25)continue;let S=b<o-.32;l(b*m,.074,d,.598,.052,.49,Ut(S?4351095:6569289,.75+.39*n())),M===0&&l(b*m,.129,d,.058,.01,.49,12682825),M===4&&_%2===0&&l(b*m,.13,d,.12,.01,.12,13474402,.78)}_%6===1&&(i.drum(y,-.81,d,.086,1.21,vs,8),i.drum(y,.31,d,.1,.083,wr,8))}}a.push(p.finish(),x.finish()),f.flush(),Z0(i,-3.82,!0),Z0(i,r.length<7?2.24:1.42),i4(e,a);for(let m of[-1,1]){for(let g=0;g<4;g++){let u=m*(4.78+g*2.26);Vt(e,u,1.08,-5.52,2.9,16756810,.45)}for(let g=0;g<13;g++){let u=m*(o+.2),_=-3.2+g*1.13;i.drum(u,.12,_,.24,.34,11362120,7,.29);for(let d=0;d<5;d++)i.stone(u+(n()-.5)*.54,.54+n()*.29,_+(n()-.5)*.52,.22,.24,.18,d%2?5150310:3636572,d)}}let v=r.map(({x:m,z:g,side:u},_)=>{let d=u*(t?4.42:5.98),y=n4(e,i,d,g,u,_);tr(e,d-u*.95,.161,g,3.1,2.71,16750142,.55);let M=m-u*(t?.79:1.18),b=g-.51,S=tt(e,M,.11,b),E=xt(S);E.drum(0,0,0,.055,1.51,4271153,6),E.beam([0,1.51,0],[-u*.41,1.51,0],.041,wr),E.flush(!1);let T=tt(S,-u*.31,1.5,0),w=xt(T);w.drum(0,-.623,0,.165,.082,8474928,8),w.drum(0,-.546,0,.194,.331,_%2?16760153:16750918,8,.2,!0),w.drum(0,-.212,0,.16,.055,wr,8),w.drum(0,-.16,0,.026,.16,wr);for(let P=0;P<3;P++)w.drum(0,-.51+P*.124,0,.202,.018,13327134,8);w.drum(0,-.695,0,.032,.098,9317422,6),w.flush();let R=Vt(T,0,-.36,.15,1.99,16756808,.42),C=tr(e,m,.155,g,3.28,3.82,16695139,.11),A=Vt(e,m,.78,g,2.72,7798753,0),L=0;return(P,I)=>{let F=I.focus===_&&I.state==="speak",D=I.gone.has(_),B=D&&I.history.includes(_),G=I.active===_&&["caught","miss"].includes(I.state),q=F?.68+.26*(1-je(I.age/1.3)):0;L=I.still||I.snapLights?q:At(L,q,1-Math.exp(-(F?32:12)*I.dt));let Z=L,re=I.subjects.length&&!I.subjects.includes(_)?je((I.shot-.17)/.55):0;S.position.y=.11-re*1.89,T.rotation.z=.112*Math.sin(P*1.8+1.1*_),R.material.opacity=D?.05:Math.min(1,(I.spoken.has(_)?.42:.24)+Z+.07*Math.sin(P*2+_)),R.scale.setScalar(1.5+Z*1.9),C.material.opacity=D?.09:.12+Z,A.material.opacity=F?Z*.44:0,y(B?G?je((I.age-(I.fixed?.23:1.51))/.42):1:0)}});for(let m=0;m<19;m++){let g=m/18,u=(m+1)/18,_=E=>[(E-.5)*14,2.26+5.34*(E-.5)**2,-4.72-.2*Math.cos(E*Et)];if(i.beam(_(g),_(u),.017,3680056),m%2!==1)continue;let[d,y,M]=_(g),b=tt(e,d,y,M),S=xt(b);Vn(b,S,0,-.49,0,.76,16757590,!1),S.flush(!1),a.push(E=>b.rotation.z=.133*Math.sin(E*1.59+m))}return i.flush(),{floor:()=>.149,step(m,g){s(m,0,g),a.forEach(u=>u(m,g.state==="speak"?1-je(g.age):0)),v.forEach(u=>u(m,g))}}}var sc=[6.08,26.76,52.55,75.22,96.15];function a4(e,t=!1){if(t)return{power:0,rumble:-1};let r=Math.floor(e/119),i=e-r*119,n=sc.length-1;for(;n>=0&&sc[n]>i;)n--;if(n<0)return{power:0,rumble:-1};let a=i-sc[n],s=r*sc.length+n;return{power:a>=1.37?0:je(a/.17)*(1-je((a-.17)/1.2))**2,age:a,event:s,rumble:a>.83&&a<1.58?s:-1}}function s4(e){let t=er(1204),r=[0,1,2].map(i=>{let n=[],a=(h,f,p,x,v)=>{let m=[[h,f,p]];for(let g=0;g<x;g++){let u=m[m.length-1];m.push([u[0]+(t()-.5)*v+.097,u[1]-.27-.36*t(),u[2]+t()*.072]),n.push(...u,...m[m.length-1])}return m},s=a(0,8,0,16,1.22);for(let h of[4,8,11])a(...s[h],4,1.54);let o=new Qt;o.setAttribute("position",new Ot(n,3));let l=new kl({color:12970751,transparent:!0,opacity:0,depthWrite:!1,blending:Li,fog:!1}),c=new ed(o,l);return c.position.set([1.73,-3.76,.06][i],.05,-9.07),e.add(c),c});return i=>{r.forEach((n,a)=>{n.visible=i.power>.01&&i.event%3===a,n.visible&&(n.material.opacity=i.power*.84*(1-je((i.age-.23)/.35)))})}}function o4(e,t,r,i,n,a){let l=[],c=[],h=[],f=tt(e,t,i,r),p=new ze(15058069),x=new ze(n),v=new Qt;for(let u=0;u<=5;u++)for(let _=0;_<=11;_++){let d=_/11,y=u/5;l.push(0,0,0);let M=_<1||_===3||_===4&&u===2?p:x;if(c.push(M.r,M.g,M.b),_&&u){let b=u*12+_,S=b-1,E=S-11-1,T=E+1;h.push(b,S,E,b,E,T)}}v.setIndex(h);let m=new Ot(l,3);m.setUsage(on),v.setAttribute("position",m),v.setAttribute("color",new Ot(c,3));let g=new Nt(v,new fo({side:or,vertexColors:!0,flatShading:!0}));return g.frustumCulled=!1,f.add(g),u=>{let _=.54+.22*Math.sin(.93*u+a)+.19*Math.sin(1.85*u-.4*a);for(let d=0;d<=5;d++)for(let y=0;y<=11;y++){let M=y/11,b=d/5,S=1.47-.32*Math.sin(Math.PI*b),E=6.9*M-4.9*u+.33*b+a+.86*Math.sin(1.1*u);m.setXYZ(d*12+y,-M*(S-.079*Math.sin(E)-.04*b),-.633*b-.23*M*(.98-_)+M*.066*Math.cos(E),M*(.07+Math.sin(E)*.23+_*Math.cos(E*1.42)*.049))}m.needsUpdate=!0,v.computeVertexNormals()}}function J0(e,t,r){let i=[];for(let n of[-1,1]){let a=n*(r+1.04),s=-4.16+(n>0?.26:.05),o=n>0?2.72:2.51;t.drum(a,.14,s,.101,.29,1057075,8),t.drum(a,.41,s,.032,o-.29,11637090,7,.023),t.drum(a,o+.08,s,.063,.096,16767866,7,.039,!0),i.push(o4(e,a,s,o,n>0?14242109:13519422,n*3.66))}return n=>i.forEach(a=>a(n))}function l4(e,t){let r=er(1326),i=t?910:1420,n=t?19:33,a=Array.from({length:i},()=>[(r()-.5)*n,r()*26-12.26,r()*13.4,8.1+3.7*r(),.082+r()*.257,r()]),s=new Qt,o=new Jt(new Float32Array(i*6),3).setUsage(on);s.setAttribute("position",o);let l=[];for(let f of a){let p=.11+.69*f[5];l.push(p*.31,p*.49,p*.7,p*.07,p*.11,p*.19)}s.setAttribute("color",new Ot(l,3));let c=new kl({vertexColors:!0,transparent:!0,opacity:.54,blending:Li,fog:!1,depthWrite:!1}),h=new ed(s,c);return h.frustumCulled=!1,h.renderOrder=5,e.add(h),(f,p,x)=>{if(h.visible=!p.still,!h.visible)return;let v=.24+.063*Math.sin(f*.91)+.031*Math.cos(f*.43);for(let m=0;m<i;m++){let[g,u,_,d,y]=a[m],M=(_+f*d)%13.4,b=12.64-M,S=g-v*(M-7),E=u+M*.047;o.setXYZ(m*2,S,b,E),o.setXYZ(m*2+1,S+v*y,b+y,E-.047*y)}o.needsUpdate=!0,c.opacity=(.53+x.power*.14)*(1-.34*p.shot)}}function Q0(e,t){let r=l4(e,t),i=s4(e),n=null,a=-1;return(s,o)=>{n===null&&(n=s);let l=a4(s-n,o.still);return r(s,o,l),i(l),l.rumble>=0&&l.rumble!==a&&(a=l.rumble,o.onThunder?.()),l.power}}var Ir=1515573,da=3359573,lc=9978426,un=13469516;var xs=16762216,e1=12749918,r1=.001,i1=.156,cc=r1+i1,Ld=1.27,Id=-4.65,n1=.36,a1=47,Pd=.177;function c4(e,t,r,i,n){let a=r*i,s=a+r*1.09,o=Vn(e,t,s,cc,n,.87,xs,!0,!0),l=tr(e,o.position.x,cc+.006,o.position.z,3.18,3.18,16756050,.43),c={left:Math.max(-.5,(a-Ld-s)/l.scale.x),right:Math.min(.5,(a+Ld-s)/l.scale.x),low:Math.max(-.5,(n-Id-(a1-1)*n1-Pd)/l.scale.y),high:Math.min(.5,(n-Id+Pd)/l.scale.y)},h=l.geometry=l.geometry.clone(),{position:f,uv:p}=h.attributes;for(let x=0;x<f.count;x++){let v=f.getX(x)<0?c.left:c.right,m=f.getY(x)<0?c.low:c.high;f.setXY(x,v,m),p.setXY(x,v+.5,m+.5)}l.userData.deckClip=c}function t1(e,t,r,i=1){let{beam:n,block:a}=e;for(let o of[-1,1]){let l=t+1.06*o;n([l,.27,r],[t+.31*o,3.05,r],.14,12278070,!1,!0),n([l,.27,r-.7],[t+.31*o,3.05,r-.7],.14,12278070,!1,!0),n([t-.9,.8,r],[t+.42,2.64,r],.055,da)}a(t,3,r-.36,1.95,.18,1.46,Ir),a(t-.64*i,3.18,r-.41,.61,.74,1.1,10240303),a(t-.64*i,3.37,r+.17,.37,.35,.05,16758602,0,!0);let s=(o,l=0)=>[t+i*(o*5.41-.62),3.38+o*2.4+l,r];for(let o of[0,.36])n(s(0,o),s(1,o),.071,un,!1,!0);for(let o=0;o<11;o++)n(s(o/11,o%2?.36:0),s((o+1)/11,o%2?0:.36),.046,lc);n(s(.08,.33),[t,5.6,r],.091,lc),n([t,5.6,r],s(.9,.38),.018,Ir),n(s(.98,.25),[t+i*4.68,4.1,r],.018,Ir),a(t+i*4.68,3.86,r,.19,.27,.16,un)}function u4(e,t){let{drum:n,block:a,beam:s}=t;n(-1.18,0,-6.23,1.7,.36,da,14),n(-1.18,.36,-6.23,1.32,.52,7693157,12,1.22);for(let v=0;v<4;v++){let m=1.13-v*.102;n(-1.18,.88+v*.86,-6.23,m,.86,v%2?11877171:13686483,14,m-.1);let g=.91+v*.86;for(let u of[.05,1.28,-1.27]){let _=-1.18+m*Math.sin(u),d=-6.23+m*Math.cos(u);a(_,g+.18,d,.18,.45,.064,Ir,u),a(_+.04*Math.sin(u),g+.23,d+.04*Math.cos(u),.095,.31,.03,xs,u,!0)}}n(-1.18,4.32,-6.23,.77,.26,Ir,14,1.27),n(-1.18,4.58,-6.23,1.27,.09,14787412,14),n(-1.18,4.67,-6.23,.768,.89,15308343,16,.768,!0);for(let v=0;v<14;v++){let m=Et*v/14,g=Et*(v+1)/14,u=(_,d,y)=>[-1.18+y*Math.sin(_),d,-6.23+y*Math.cos(_)];s(u(m,4.88,1.13),u(g,4.88,1.13),.018,Ir),s(u(m,4.64,1.13),u(m,4.88,1.13),.023,Ir),v%2||s(u(m,4.68,.79),u(m,5.63,.79),.063,Ir)}n(-1.18,5.55,-6.23,1.06,.16,Ir,14),n(-1.18,5.71,-6.23,1.07,.82,lc,14,.16),n(-1.18,6.48,-6.23,.091,.4,un,7,.03);let o=tt(e,-1.18,5.135,-6.23),l=tt(o,0,0,.969),c=xt(l);c.block(0,-.247,-.085,.644,.49,.335,da),c.block(0,-.216,.094,.526,.43,.047,un),c.block(0,-.164,.13,.432,.328,.029,16775116,0,!0),c.flush(!1);let h=tt(l,0,0,.15),f=Vt(h,0,0,.017,3.83,16767124,.96),p=St(),x=St();return{source:p,halo:f,aim(v){e.worldToLocal(x.copy(v)),o.rotation.y=Math.atan2(x.x- -1.18,x.z- -6.23);let m=Math.hypot(x.x- -1.18,x.z- -6.23)-l.position.z;return l.rotation.x=Math.atan2(o.position.y-x.y,m),h.getWorldPosition(p),p}}}function Cd(e,t,r,i,n,a){let{block:s,roof:o,beam:l}=e;s(t,0,r,i,n,2.75,a);for(let c=-2;c<=2;c++){let h=t+c*.17*i;s(h,.09,r+1.38,.058,n*.91,.096,7943983),s(h+.03,n+.03,r+.84,.039,.47,1.35,5465210,[.53,0,0])}s(t,.24,r+1.53,i+.12,.16,.17,7816515),s(t,.15,r+1.38,i+.07,.27,.14,da),s(t,n-.2,r,i+.05,.21,2.83,Ir);for(let c=0;c<5;c++){let h=t+(c-2)*i*.19;s(h,.59,r+1.422,i*.138,n-.97,.094,Ir),c%3!==0&&(s(h,.73,r+1.478,i*.094,n-1.24,.039,xs,0,!0),s(h,n*.52,r+1.517,i*.097,.082,.037,da))}o(t,n,r,i+.31,.85,3.19,i+.29,.21,3621979),s(t,n+.81,r,i+.43,.12,.26,un);for(let c=0;c<8;c++){let h=t+i*(c-3.5)/8;l([h,n,r+1.59],[h,n+.83,r+.11],.026,da)}s(t+.23*i,n+.39,r-.2,.36,.94,.41,6895928)}function h4(e,t,r){let i=tt(e,t,-.61,r),n=xt(i);for(let a=-7;a<=7;a++){let s=Math.abs(a)/7,o=1.59-s**3*.89;n.block(0,0,.296*a,o,.43+.28*s,.302,Ir),n.block(0,.4+.28*s,.296*a,o,.12,.304,11817520),n.block(0,.52+.28*s,.296*a,o,.07,.304,13276506)}return n.block(0,.54,0,1.23,.76,1.46,8933444),n.block(0,.87,0,1.25,.31,1.48,xs,0,!0),n.block(0,1.19,0,1.43,.17,1.71,da),n.block(.12,1.35,-.18,.43,.45,.47,11875636),n.beam([0,.64,1.06],[0,2.3,1.06],.039,13737570),n.beam([0,2.21,1.08],[0,.79,-1.83],.014,Ir),Vn(i,n,0,1.95,1.08,.44,xs,!1),n.flush(),a=>{i.rotation.y=-.46+Math.cos(a*.32)*.046,i.rotation.z=Math.sin(a*1.42)*.043,i.position.y=-.62+.049*Math.sin(a*1.84)}}function oc(e,t,r,i,n){e.block(t,r,i,n,n,n,10048306);for(let a of[-1,1])e.block(t+a*n*.41,r,i+n*.52,.081,n,.07,13079383),e.block(t,r+n*(.5+.39*a),i+n*.52,n,.089,.07,13603412);e.beam([t-n*.34,r+.07,i+n*.54],[t+n*.34,r+n-.07,i+n*.54],.071,15510883,!1,!0);for(let a=-1;a<2;a++)e.block(t+a*n*.33,r+n,i,n*.302,.023,n*.98,11892040)}function d4(e,t){let r=Jl(.115,1.12,.44,.92),i=St(0,1,0),n=St();return e.add(r),(a,s,o)=>{n.subVectors(t,a),r.scale.y=n.length()+o,r.quaternion.setFromUnitVectors(i,n.normalize()),r.position.copy(t).addScaledVector(n,-r.scale.y*.5),r.material.uniforms.power.value=s,r.visible=s>.001}}function s1(e,t,r){let i=er(901),n=xt(e),a=ds(e,464171,2711685,16756582,-.56,-13.5,!0),s=Q0(e,t),o=t?2.89:4.69,{beam:l,block:c,drum:h}=n,f=tt(e),p=xt(f),x=J0(f,p,o);p.flush(),f.traverse(Hn),c(0,-1,-6.8,36,1.15,4.44,1976634),c(0,.09,-6.8,36,.18,4.56,3293261);for(let S=0;S<45;S++)c(S*.8-17.6,0,-4.52,.49,.23,.18,S%2?un:Ir);let v=tt(e,0,.08,-1.91);v.scale.set(1,.798,.652);let m=xt(v),g=u4(v,m);Cd(m,1.96,-6.78,3.78,1.99,lc),Cd(m,-5.51,-6.86,4.44,2.25,6374231),Cd(m,10.08,-7.47,4.8,1.75,5325139),t1(m,6,-6.46,-1),t1(m,-9.36,-6.4,1);for(let S=-7;S<=7;S++){let E=S*1.77;S%3===0&&Vn(v,m,E,(.27-v.position.y)/v.scale.y,-4.69,.81,16763494,!0,!0),Math.abs(S)>3&&(oc(m,E,.269,-5.05,.81),S%3===0&&oc(m,E,1.08,-5.05,.71))}m.flush();let u=[];for(let S of[-1,1]){c(S*o,-.254,3.62,2.47,.29,16.95,4074293);for(let E=0;E<a1;E++){let T=Id+n1*E;c(S*o,r1,T,2*Ld,i1,Pd*2,Ut(E%2?7164512:8610134,.82+i()*.24));for(let w of[-1,1]){let R=S*o+w*1.11;c(R,.156,T,.028,.011,.041,un),E%5===1&&(h(R,-.9,T,.128,1.51,4730422,9),h(R,.44,T,.142,.097,12552791,9),h(R,.56,T,.133,.06,13146986,9))}if(E%5===1&&E<46){let w=S*(o+1.11),R=.459,C=[w,R-.26,T+.9];l([w,R,T],C,.029,e1),l(C,[w,R,T+1.8],.029,e1)}}for(let E=0;E<7;E++){let T=S*(o+1.62+i()*.45),w=1.4*E-1.45;E===3||E===4||(c(T,-.34,w,1.44,.46,1.35,7818040),oc(n,T,.13,w,.88),E===2&&oc(n,T,1.04,w,.64))}for(let E of[-3.7,3.32,9.31])c4(e,n,S,o,E);t||u.push(h4(e,8.9*S,2.25+S*1.3))}for(let S of[-2.79,9.37]){c(0,-.315,S,o*2,.36,1.48,5388354);let E=2*o-2.61,T=Math.round(E/.36);for(let w=0;w<T;w++)c((w-(T-1)/2)*E/T,.041,S,E/T-.009,.117,1.52,w%2?7492966:5588054);for(let w of[-1,1])for(let R=0;R<10;R++){let C=(R-4.5)*E/10;c(C,.167,S+w*.69,E/10,.048,.1,R%2?15643481:3880768)}}let _=r.map(S=>{let E=S.x-.89*S.side,T=S.z+.22;n.block(E,.16,T,.169,.24,.28,Ir);let w=tt(e,E,.4,T),R=xt(w);return R.block(0,0,0,.14,.16,.24,xs,0,!0),R.flush(!1),Vt(w,0,.08,0,1.16,16763248,.5)});n.flush();let d=St(0,.38,1),y=d4(e,g.source),M=Vt(e,0,0,0,1.25,16762734,.17),b=tr(e,0,cc+.007,0,2.38,2.38,16764549,0);return{floor:()=>.188,step(S,E){let T=s(S,E);x(S),a(S,T,E),u.forEach(B=>B(S));let w=r[E.focus],R=!w&&!E.still&&E.state==="waiting",C=R?Math.sin(S*.42):0,A=w||{x:C*(o+1.04)-.7*C*C,z:1-5.04*C*C+.13*C},L=E.height||1.94,P=St(A.x,w?.188+L*.58:.38+1.9*C*C,A.z);d.lerp(P,E.still||E.snapLights?1:1-Math.exp(-6.6*E.dt));let I=1-je(E.age/1.27);g.aim(d);let F=Math.hypot(d.x-A.x,d.z-A.z),D=w?.45+I*.105:R?.36:.21;if(y(d,D*(1-E.shot*.31),w?L*.54:1),E.cast)for(let B of E.cast){let G=B.head.material.userData.keyLight;if(G.w=0,B.i!==E.focus||B.vacant)continue;let q=g.source.clone().sub(P).normalize();G.set(q.x,q.y,q.z,(1-je(F/1.45))*(.82+.29*I))}return M.position.copy(d),M.material.opacity=w?(.1+I*.06)*(1-je(F/1.5)):0,g.halo.material.opacity=(.63+.066*Math.sin(S*1.22)+I*.12)*(1-E.shot*.54),b.position.set(d.x,cc+.007,d.z),b.material.opacity=E.focus<0?0:(.48+I*.24)*(1-je(F/.67)),_.forEach((B,G)=>{B.material.opacity=G===E.focus?.65:.05}),T}}}function o1(e){let t=tt(e.right,0,-.427,.028),r=tt(t),i=xt(r);i.block(0,-.087,.12,.148,.151,.52,3158335),i.block(0,.044,.166,.164,.125,.69,14082787),i.block(0,.072,.49,.142,.084,.134,5595770),i.block(0,.079,.57,.087,.072,.025,2303546),i.block(0,-.241,-.02,.118,.25,.151,6895149),i.block(0,-.153,.177,.063,.082,.11,un),i.block(0,.17,.426,.053,.036,.035,Ir),i.block(0,-.011,.055,.17,.061,.381,un),i.flush();for(let a of r.children)a.material=e.right.material;r.scale.setScalar(1.23),t.visible=!1;let n=tt(r,0,.084,.61);return{wrist:t,hand:r,tip:n}}function l1(e,t){let r=[];function s(d){t.block(d,.464+1.02,-3.13,.195,.55,.076,3351347);for(let T of[.464+1.071,.464+1.49])t.block(d,T,-3.13+.046,.091,.046,.027,12880970);t.beam([d,.464+1.16,-3.13],[d,.464+1.35,-3.13+.3],.046,3351347),t.beam([d,.464+1.31,-3.13],[d,.464+1.35,-3.13+.3],.037,3351347),t.beam([d,.464+.94,-3.13+.19],[d,.464+1.73,-3.13+.378],.058,7880755,!1,!0),t.drum(d,.464+1.285,-3.13+.272,.096,.106,3351347,8),t.drum(d,.464+1.58,-3.13+.353,.085,.197,3351347,8,.161),t.drum(d,.464+1.636,-3.13+.354,.126,.046,12880970,8,.142),t.drum(d,.464+1.764,-3.13+.365,.162,.069,3351347,8,.176);for(let T=0;T<5;T++){let w=T*Et/5,R=.133*Math.cos(w),C=.133*Math.sin(w);t.drum(d+R,.464+1.791,-3.13+.36+C,.026,.109,12880970,5,.011)}let b=1.809+.464,S=Vt(e,d,b+.239,-3.13+.418,2.52,16747301,.68),E=Vt(e,d,b+.03,-3.13+.246,2.94,16349212,.31);r.push({x:d,y:b,z:-3.13+.356,halo:S,light:E,seed:r.length*2.37,power:1})}let o=new Qt,l=new Jt(new Float32Array(1080),3).setUsage(on),c=new Jt(new Float32Array(l.array.length),3).setUsage(on);o.setAttribute("position",l),o.setAttribute("color",c),o.setAttribute("normal",new Jt(new Float32Array(l.array.length),3));let h=new Nt(o,new ln({vertexColors:!0,side:or}));h.frustumCulled=!1,e.add(h);let f=new ze(16732950),p=new ze(16755995),x=new ze(16766023),v=new ze(16774318),m=0,g=(d,y,M,b)=>{l.setXYZ(m,d,y,M),c.setXYZ(m,b.r,b.g,b.b),m++};function u(d,y,M,b,S,E,T,w){for(let C=0;C<5;C++){let A=Et*C/5,L=Et*(C+1)/5,P=d+S*Math.sin(A),I=M+S*Math.cos(A),F=d+S*Math.sin(L),D=M+S*Math.cos(L),B=y+.32*b,G=E*.23;g(P,y,I,T),g(F,y,D,T),g(P+G,B,I,T),g(P+G,B,I,T),g(F,y,D,T),g(F+G,B,D,T),g(P+G,B,I,T),g(F+G,B,D,T),g(d+E,y+b,M-.031,w)}}function _(d,y){m=0;for(let M of r){let{x:b,y:S,z:E,seed:T}=M,w=y.still?1:je((y.age-.118)/.315);y.state==="lose"?M.power=1-w:y.still||y.dt===0?M.power=1-y.loss:M.power+=(1-M.power)*(1-Math.exp(-7*y.dt));let R=.082*Math.sin(d*9.22+T)+.064*Math.sin(d*14.7+.71*T),C=Math.sin(2.36*d+.37*E)*.071+.049*Math.sin(d*6.34+T),A=M.power*1.055,L=A*(.558+R+y.march*.081),P=A*.129;M.halo.material.opacity=M.power*(.72+R+y.march*.15),M.light.material.opacity=M.power*(.29+R*.39),!(A<.008)&&(u(b,S,E,L,P,A*(.084+C),f,p),u(b-P*.695,S,E+.018,L*(.67-.96*R),P*.56,A*(-.071+C),p,f),u(b+P*.792,S,E+.041,L*(.49+.81*R),P*.47,A*(.086+C),x,p),u(b,S+.013,E+P*.74,L*.682,P*.608,A*(.032+C*.61),v,x))}h.visible=m>0,o.setDrawRange(0,m),m&&(l.needsUpdate=!0,c.needsUpdate=!0)}return{sconce:s,update:_}}function c1(e,t,r){let i=new Qt,n=new Float32Array(t*56*9),a=new Float32Array(n.length),s=new Jt(n,3).setUsage(on),o=new Jt(a,3).setUsage(on),l=new Jt(new Float32Array(n.length),3);i.setAttribute("position",s),i.setAttribute("color",o),i.setAttribute("normal",l);let c=new Nt(i,new ln({vertexColors:!0,side:or}));c.frustumCulled=!1,e.add(c);let h=(r?[1183266,3019819,4594486,8793155,2496565,12272208]:[3156803,16048036,16773327,12695731,6842757,16755516]).map(v=>new ze(v)),f=0;function p(v,m,g,u){let _=h[u];for(let d of[v,m,g])s.setXYZ(f,d.x,d.y,d.z),o.setXYZ(f,_.r,_.g,_.b),f++}function x({x:v,y:m,z:g,yaw:u,bank:_,scale:d,beat:y,fold:M}){let b=Math.cos(u),S=Math.sin(u),E=Math.cos(_),T=Math.sin(_),w=(D,B,G)=>{let q=E*D-T*B;return{x:v+d*(b*q+S*G),y:m+d*(T*D+E*B),z:g+d*(b*G-S*q)}},R=w(0,.099,.241),C=w(0,-.141,.034),A=w(0,.129,-.073),L=w(0,.016,-.412),P=Math.sin(y),I=Math.cos(y-.43),F=1-M;for(let D of[-1,1]){let B=(N,pe,we)=>w(D*N,pe,we),G=B(.129,.01,.035),q=B(r?.125:.188,-.064,r?-.4:-.57);p(C,R,G,0),p(G,R,A,1),p(C,G,q,r?0:3),p(A,G,q,r?4:1),p(L,q,A,0),r?(p(B(.101,.048,.132),R,B(.119,.259,.092),0),p(B(.101,.052,.119),B(.115,.231,.106),A,2)):(p(B(.065,.066,.19),R,w(0,.046,.39),5),p(C,B(.061,-.205,0),B(.108,-.207,.065),0));let Z=(N,pe,we)=>B(At(.09+(N-.1)*.086,N,F),At(.05-N*.106,pe+(.26+.71*N)*P*N*.64,F),At(.08-N*.546,we+.11*N*I,F)),re=Z(.36,.204,.065),he=Z(.596,.29,.179),j=Z(1.04,r?.051:.172,-.269),ee=Z(.824,r?.033:.08,-.195),ne=Z(.72,r?-.123:.043,-.348),de=Z(.534,r?-.039:.013,-.213),J=Z(.421,r?-.174:.014,-.357),ae=Z(.285,-.091,-.224);p(G,re,ae,1),p(ae,re,he,r?1:2),p(ae,he,J,r?0:3),p(J,he,de,r?1:3),p(he,de,ne,r?2:4),p(he,ne,ee,r?1:0),p(he,ee,j,r?0:4);let te=Z(.592,.248,.126);p(G,re,te,2),p(re,he,te,r?3:1),p(he,j,te,r?3:4)}}return v=>{f=0;for(let m of v)m&&m.scale>.003&&x(m);c.visible=f>0,i.setDrawRange(0,f),f&&(s.needsUpdate=!0,o.needsUpdate=!0)}}var Si=er(143705),h1=Array.from({length:32},(e,t)=>({start:.46+t*.047+Si()*.109,life:1.14+.41*Si(),x:(Si()-.5)*.51,y:1.886+.193*Si(),z:-3.98-.14*Si(),arc:2.81+Si()*4.97,rise:.61+Si()*2.48,side:t%2?-1:1,depth:4.38+Si()*1.31,seed:Si()*Et,speed:21+Si()*10,size:.167+Si()*.119+(t%7===4?.076:0)}));function f4(e){let t=[];for(let r of h1){let i=(e-r.start)/r.life;if(i<0||i>1)continue;let n=Math.sin(i*9+r.seed),a=je((i-.06)/.69),s=r.size*(.68+.81*a)*je(i/.09)*(1-je((i-.813)/.187)),o=r.x+r.side*(r.arc*i**1.62+n*.17*a),l=r.y+1.39*i+r.rise*i**1.71+.133*a*Math.sin(14*i+r.seed),c=r.z+i*r.depth;t.push({x:o,y:l,z:c,scale:s,beat:i*r.speed+r.seed,fold:0,yaw:r.side*(.078+.47*a),bank:r.side*(.14+.29*n)})}return t}var u1=[[-1.65,3.32,-3.65],[1.65,3.32,-3.65],[-3.55,2.65,-5.61],[3.55,2.65,-5.61],[-.55,3.32,-3.65],[1.1,3.32,-3.65]];function p4(e){return[0,1,2,3].map(t=>{let r=11.6+t*.95,i=e/r+[.095,.017,.578,.857][t],n=Math.floor(i),a=(i-n)*r,s=t<2?t:4+t%2,o=t<2?3-t:2+t%2,l=u1[n%2?o:s],c=u1[n%2?s:o],h=3.11+t*.18,f=Math.min(1,a/h),p=je(f),x=Math.sin(f*Bt),v=je(f*8)*(1-je((f-.81)/.19)),m=x*(1.35+t*.22)+v*.072*Math.sin(e*10.4+t),g=Math.sign(c[0]-l[0]);return{x:At(l[0],c[0],p),y:At(l[1],c[1],p)+m+.075,z:At(l[2],c[2],p)+x*(1.69+.22*t),yaw:g*(.72+v*.52)+.13*Math.sin(e*1.84+t),bank:v*Math.cos(Bt*f)*.246,scale:.368+t*.021,beat:e*(11.38+t*.47)+t*.531,fold:1-v}})}function d1(e){let t=c1(e,h1.length,!0),r=c1(e,4,!1);return(i,n)=>{let s=(n.still?0:1-je(n.shot*2.2))*(1-je(n.loss*2));r(s>0?p4(i).map(o=>({...o,scale:o.scale*s})):[]),t(!n.still&&n.state==="lose"?f4(n.age):[])}}function f1(e,t){let r=-t-8;return-.28+Math.min(4,r*.206)+.56*Math.sin(e*.39+t*.33)+.26*Math.sin(e*.82-t*.27)+.33*Math.cos(e*.24-t*.69)}function p1(e){let t=tt(e),r=er(2702),i=xt(t),{drum:n,beam:a,stone:s,tri:o}=i,l=(f,p,x,v,m)=>{n(f,p-.38*v,x,.081*v,1.19*v,3157303,5,.047*v);let g=4;for(let u=0;u<g;u++){let _=(.56-.083*u)*v,d=p+(.18+.38*u)*v,y=r()*Bt;n(f,d,x,_,v*(.81-.031*u),Ut(m,.82+u*.136),7,_*.09,!1,y),n(f,d-.07*v,x,_*.65,v*.11,Ut(m,.57),7,_*.97,!1,y)}},c=(f,p,x,v,m)=>{n(f,p-.37,x,.136*v,1.48*v,4928561,5,.073*v);for(let g=0;g<5;g++){let u=g*Et/5,_=f+Math.cos(u)*v*.41,d=x+Math.sin(u)*v*.44;a([f,p+.36*v,x],[_,p+.87*v,d],.041*v,3681589),s(_,p+(1.06+r()*.31)*v,d,.54*v,.65*v,.61*v,Ut(m,.82+r()*.42),u)}s(f,p+1.52*v,x,.724*v,.72*v,.71*v,Ut(m,1.38),.29)};for(let f=-30;f<30;f++)for(let p=0;p<21;p++){let x=(m,g)=>[m*1.55,f1(m*1.55,-7.3-g*1.36),-7.3-g*1.36],v=Ut(p<3?4607285:1851205,.8+r()*.4);o([x(f,p),x(f+1,p),x(f+1,p+1)],v),o([x(f+1,p+1),x(f,p+1),x(f,p)],v)}let h=[{z:-22,h:2.19,t:[2504275,2570581,3230050],step:2.25},{z:-18.4,h:2.08,t:[2374222,2048075,3560298],step:1.87},{z:-15.45,h:1.85,t:[1786184,1261123,2511708],step:1.37},{z:-13.12,h:1.72,t:[2115396,3434078,1851717],step:1.14},{z:-11.28,h:1.51,t:[2318667,2314572,2643027],step:1.05},{z:-9.55,h:1.23,t:[3428161,4285255,6321990],step:1.18}];for(let[f,p]of h.entries())for(let x=-28;x<28;x+=p.step*(r()*.43+.78)){let v=p.z+r()*1.33-.5,m=f1(x,v)-.15,g=p.h*(.54+r()*.58+Math.abs(Math.sin(x*.47))*.3),u=p.t[Math.floor(r()*3)];f>2&&r()<.23&&Math.abs(x)>3.8?c(x,m,v,g*.92,r()>.5?10764330:11363113):l(x,m,v,g,u)}for(let f of[-1,1])for(let p=0;p<42;p++){let x=f*(11+r()*13),v=-7.5+r()*5.4,m=.69+r()*1.78;s(x,-.44,v,m*1.31,m*.96,m*1.34,4542794,p),p%6===0?c(x,.31,v,m*.72,12609585):l(x,.12,v,m*.78,p%2?2311236:3366226)}i.flush(!1)}var hc=11569266,_s=16768930,g1=16761699,li=14660708,m4=2574195,v1=2303044,g4=3746881,v4=7970130,So=[6247523,5785172,7953764,7692139,9663331];function fa(e,t,r,i,n,a,s,o=!1){let{drum:l,box:c,block:h,beam:f}=e,p=10,x=r+a;l(t,r,i,n*1.12,.41,8938588,p,n),l(t,r+.4,i,n,a-.38,13872518,p,n*.91),l(t,x-.32,i,n*.96,.095,14922603,p,n*1.04),l(t,x-.1,i,n*1.05,.16,_s,p,n*1.18),l(t,x+.06,i,n*1.19,.14,v1,p,n*1.26),l(t,x+.18,i,n*1.26,.09,li,p,n*1.25);for(let m=0;m<p;m++){let g=(m+.5)*Et/p,u=Math.cos(g),_=Math.sin(g),d=t+n*.9*_,y=i+n*.9*u;h(d,x-n*1.38,y,n*.25,n*.88,n*.05,g4,g),(m%3||o)&&h(d+_*.027,x-n*1.29,y+u*.027,n*.13,n*.65,n*.052,g1,g,!0),a>2.55&&(h(d,x-n*2.5,y,n*.21,n*.47,n*.11,6047829,g),h(d+_*.065,x-n*2.5,y+u*.065,n*.08,n*.4,n*.03,16760938,g,!0))}for(let m=0;m<3;m++)l(t,r+.5+m*.27,i,n*(1.01-m*.008),.038,11831657,p);for(let m=0;m<p;m+=2){let g=Et*m/p;h(t+n*.977*Math.sin(g),r+.06,i+n*.977*Math.cos(g),.12,a-.37,.16,14335125,g)}let v=x+.27;l(t,v,i,n*1.25,s*.26,m4,p,n*.77),l(t,v+.26*s,i,n*.79,s*.68,3101827,p,n*.11);for(let m=0;m<4;m++){let g=.29+m*.143,u=n*(.8-(g-.26)*1.016);l(t,v+g*s,i,u+.025,.057,4612487,p,u+.015)}l(t,v+.94*s,i,n*.145,.2,li,p,.01);for(let m=0;m<p;m+=2){let g=m*Et/p,u=(_,d)=>[t+Math.sin(g)*n*d,_,i+Math.cos(g)*n*d];f(u(v,1.252),u(v+s*.26,.795),.018,li),f(u(v+s*.26,.795),u(v+s*.94,.11),.016,li)}return l(t,v+s,i,.025,o?.72:.29,16170337,6,.018),v+s}function x4(e,t,r,i,n,a){let{block:s}=e;s(t,i,a,r,n,1.44,hc),s(t,i+n-.18,a,r+.1,.15,1.54,_s),s(t,i+n-.4,a,r+.11,.12,1.58,9267029);for(let l=0;l<6;l++)for(let c=0;c<12;c++){if((l+5)*(c+11)%4===0)continue;let h=t-r/2+(c+.5+l%2*.38)*r/12;s(h,i+.12+l*.34,a+.721,.46,.31,.022,Ut(11834240,.81+(c+36)*l%13*.028))}let o=Math.max(1,Math.round(r/.64));for(let l=0;l<o;l++){let c=t-r/2+(l+.5)*r/o;s(c,i+n,a+.54,.36,.42,.46,14859405),l%2===1&&(s(c,i+.55,a+.735,.14,.68,.06,4666440),s(c,i+.68,a+.77,.066,.45,.04,16495441,0,!0),s(c-.54,i,a+.81,.18,n-.45,.29,13411451))}}function m1(e,t,r,i,n,a,s){e.block(t,r-a,i,n,a,.044,s),e.tri([[t-n*.5,r-a,i+.001],[t+n*.5,r-a,i+.001],[t,r-a-.35,i+.001]],s),e.block(t,r,i,n+.24,.08,.12,li);for(let l of[-1,1])e.block(t+l*(n*.5-.04),r-a,i+.031,.033,a,.023,li);let o=r-a*.49;e.tri([[t,o+.28,i+.034],[t-.129,o,i+.034],[t,o-.28,i+.034],[t+.129,o,i+.034]],_s,!0),e.block(t,o-.02,i+.04,.43,.04,.025,li)}function _4(e,t,r){let{block:n,drum:a,beam:s}=t;for(let b of[-1,1]){x4(t,5.8*b,6,.33,2.66,-4.65-1.5),fa(t,5.72*b,.24,-4.65-1.33,.88,3.26,1.46),fa(t,9.83*b,.09,-4.65-1.98,1.1,3.14,2),fa(t,3.5*b,.37,-4.65-2.37,.62,3.65,1.83),n(1.96*b,.31,-4.65,1.16,3.25,2.35,12884597),n(1.7*b,.33,-4.65+1.26,.32,2.14,.44,15710845),n(1.7*b,2.28,-4.65+1.25,.48,.18,.62,_s),n(1.64*b,.28,-4.65+1.3,.47,.35,.61,hc);let S=fa(t,2.58*b,.34,-4.65+.05,.72,3.12,1.67);r.push(yo(e,2.58*b,S+.32,-4.65,11872056,.76,.32,b)),m1(t,b*2.58,3.02,-4.65+.82,.65,1.17,9450308)}n(0,3.15,-4.65,3.8,.6,2.84,11831141),n(0,3.74,-4.65,4.52,.19,2.45,12292202),t.roof(0,3.92,-4.65-.1,4.19,1.21,1.85,3.51,.16,2111589),n(0,5.13,-4.65-.12,3.77,.08,.19,li);for(let b=-2;b<=2;b++){let S=b*.73;n(S,4.02,-4.65+.71,.38,.52,.21,13078627),n(S,4.14,-4.65+.84,.18,.29,.065,g1,0,!0),t.roof(S,4.54,-4.65+.68,.52,.26,.61,.12,.18,3161438)}for(let b of[-1,1])m1(t,b*1.85,3.78,-4.65+1.32,.54,1.31,10039602);t.tri([[-.25,3.55,-4.65+1.57],[0,3.81,-4.65+1.57],[.25,3.55,-4.65+1.57],[0,3.26,-4.65+1.57]],16764785,!0);for(let b=-3;b<=3;b++)n(b*.55,3.91,-4.65+1,.33,.32,.52,13014897);n(0,3.385,-4.65,3.04,.2,2.27,12028529);for(let b=0;b<21;b++){let S=Bt*b/21,E=Bt*(b+1)/21,T=(w,R)=>[R*Math.cos(w),2.02+R*Math.sin(w),-4.65+1.465];t.tri([T(S,1.36),T(S,1.6),T(E,1.6),T(E,1.36)],b%2?16305807:13931367)}fs(t,0,1.99,-4.65+1.175,1.36,.28,.5,16306331,17);let o=tt(e),l=xt(o),c=-4.65-.5;l.block(0,.21,c,2.78,3.09,.12,13525293,0,!0);for(let b=0;b<8;b++)l.block(0,.293+b*.075,-4.65+.82-b*.175,2.67,.091,.191,Ut(16762485,.74+b*.045),0,!0),l.block(0,.369+b*.075,-4.65+.921-b*.175,2.5,.016,.015,16768920,0,!0);let h=[];for(let b=0;b<25;b++){let S=Bt*b/24;h.push([1.12*Math.cos(S),1.96+1.12*Math.sin(S),c+.08])}l.tri(h,16764006,!0),l.block(0,.86,c+.063,2.23,1.11,.04,16762213,0,!0);let f=[];for(let b of[-1,1]){for(let w=0;w<3;w++){let R=b*(.69+.237*w);l.block(R,.865,c+.147,.11,1.24-.053*w,.099,11818795),l.block(R,.87,c+.204,.027,1.18,.021,16771730,0,!0)}let S=tt(e,b*1.332,.285,-4.65+1.112);f.push({leaf:S,sign:b});let E=xt(S),T=-b;for(let w=0;w<7;w++){let R=(w+.5)*.19,C=1.77+Math.sqrt(Math.max(.025,1.355**2-(1.332-R)**2));E.block(T*R,0,0,.19,C,.115,w%2?6896948:7685688),E.block(T*(R-.092),.002,.06,.009,C-.004,.011,4926514)}for(let w=0;w<3;w++){E.block(T*.664,.22+w*.72,.082,1.328,.103,.078,3220787);for(let R of[.185,.53,.89,1.18])E.block(T*R,.238+w*.72,.131,.064,.064,.035,li)}E.block(T*1.301,0,.08,.058,3.08,.071,li),E.drum(T*1.1,.897,.156,.086,.155,li,6),E.flush()}for(let b=0;b<8;b++){let S=b*Bt/4,E=(T,w)=>[w*Math.cos(T),1.95+w*Math.sin(T),c+.177];l.tri([E(S,0),E(S-.28,.253),E(S,b%2?.39:.606),E(S+.28,.253)],16773045,!0)}l.flush(!1);let p=o.children.map(({geometry:b,material:S})=>{let E=b.getAttribute("color"),T=E.array.slice(),w=new Float32Array(T.length);for(let R=0;R<T.length;R+=3){let C=T[R+1],A=b.getAttribute("position"),L=A.getY(R/3),P=A.getX(R/3),I=(1-.49*Math.min(1,Math.abs(P)/1.2))*(1-.21*Math.min(1,Math.abs(L-1.65))),F=C>.79,D=C>.68;w[R]=S.isMeshBasicMaterial?F?.045:D?.97:(.082+1.43*C*C)*I:.078,w[R+1]=F?.002:D?.089:.006+.016*C,w[R+2]=F?.018:D?.052:.031+.033*C}return{paint:E,gold:T,crimson:w}}),x=-1,v=new ze(16719941),m=new ze(16749363),g=Vt(e,0,2.52,-4.65+1.61,5.38,16713254,0),u=[-1,1].map(b=>Vt(e,b*1.17,1.77,-4.65+1.57,2.14,16714274,0));for(let b=0;b<11;b++){let S=Et*b/11,E=Et*(b+1)/11,T=(w,R)=>[Math.cos(w)*R,4.59+Math.sin(w)*R,-4.65+.98];t.tri([T(S,0),T(S,.42),T(E,.42)],b%2?14977848:16768124,!0),s(T(S,.43),T(E,.43),.047,li),s(T(S,.05),T(S,.4),.022,v1)}for(let b of[-1,1]){for(let S=0;S<4;S++){let E=b*(3.21+S*.62);n(E,.33,-4.65-.68,.42,1.71,.21,6768199),n(E,.58,-4.65-.56,.28,1.27,.1,3745081),n(E,.66,-4.65-.503,.17,1.07,.04,16757580,0,!0),n(E,1.15,-4.65-.473,.19,.061,.03,7422516),fs(t,E,2.05,-4.65-.67,.18,.057,.25,_s,7)}for(let S=0;S<23;S++){let E=b*(2.92+S*.19),T=1.81+.3*Math.sin(S*.73);S%4&&t.stone(E,T,-4.65-.71,.17,.42+.14*(S%3),.17,S%3?4544306:8623432,S*.41)}}let _=Vt(e,0,1.58,-4.65+1.63,5.1,16753203,.1),d=tr(e,0,.39,-4.65+2.38,5,4,16756304,.24),y=new Vm(16749363,4.5,6,1.35);e.add(y),y.position.set(0,1.9,-4.65+2.35),n(-.44,.44,-4.65-2.22,4.75,3.83,2.29,hc),t.roof(-.44,4.23,-4.65-2.22,4.92,.68,2.4,4.49,.1,3425643),fa(t,1.22,.54,-4.65-2.57,.74,3.72,1.87);let M=fa(t,-.74,.32,-4.65-1.8,.96,4.98,1.96,!0);return r.push(yo(e,-.74,M+.72,-4.65-1.8,12595768,1.27,.5)),fa(t,-1.23,.31,-4.65-3.22,.52,3.8,1.24),(b,S,E,T,w)=>{if(E!==x){for(let{paint:A,gold:L,crimson:P}of p){for(let I=0;I<L.length;I++)A.array[I]=At(L[I],P[I],E);A.needsUpdate=!0}x=E,y.color.copy(m).lerp(v,E),_.material.color.copy(y.color),d.material.color.copy(y.color)}for(let{leaf:A,sign:L}of f)A.rotation.y=-L*S*1.448;let R=w?0:je((T-.14)/.61)*(1-je((T-1.13)/1.47)),C=E*S*(.63+.33*R+(w?0:.04*Math.sin(b*5.4)));_.material.opacity=(.111+.37*S)*(1-.7*E),d.material.opacity=.16+S*.68,g.material.opacity=C*.35,u.forEach(A=>A.material.opacity=C*.3),y.intensity=2+S*(8.15-3.1*E)+C*4.4}}function uc(e,t,r,i,n,a){e.drum(t,r,i,.12*n,n*.7,4664628,6);let s=a(),o=s>.72?[1453628,1593420,2650196]:s>.26?[1455672,2122583,5870940]:[2702660,3234640,5864257];for(let l=0;l<3;l++)e.drum(t,r+(.29+l*.46)*n,i,(.65-.12*l)*n,(.99-.07*l)*n,o[l],7,0,!1,a()*.82)}function y4(e,t,r,i,n,a){e.drum(t,r,i,.19*n,n*1.46,7355698,6,.12*n);for(let s=0;s<5;s++){let o=s*Et/5,l=Math.cos(o)*.51*n,c=Math.sin(o)*.52*n;e.beam([t,r+.66*n,i],[t+l,r+1.32*n,i+c],.074*n,6108463),e.stone(t+l,r+1.45*n,i+c,.71*n,.7*n,.74*n,s%2?12143661:14709293,o)}e.stone(t,r+1.94*n,i,n*.91,.79*n,n*.9,15834425,.22);for(let s=0;s<5;s++)e.stone(t+(a()-.5)*n*1.55,r+(1.82+a()*.4)*n,i+(a()-.5)*n*1.6,n*.39,n*.31,n*.45,16760149,s)}function x1(e,t){p1(e);let r=xt(e),i=er(181),n=[],a=l1(e,r),{block:s,drum:o,beam:l}=r,c=ds(e,869984,4230297,16562544,-.77,-9.95),h=tt(e,0,.07,0),f=xt(h),p=_4(h,f,n),x=d1(e);for(let d of[-1,1])a.sconce(d*2.054);f.flush(),h.scale.set(1,.766,1),s(0,-2.3,-6.24,22,2.61,5.54,7821413),s(0,.24,-5.15,20,.09,4.2,10912103);for(let d=0;d<11;d++){let y=.34-d*.026;for(let M=-2;M<=2;M++)s(M*1.01,y-.15,-3.18+.34*d,.995,.15,.33,Ut(14923136,.83+i()*.21));s(0,y+.012,-3.18+.34*d,2.69,.012,.338,8991549);for(let M of[-1,1])s(1.178*M,y+.026,-3.18+.34*d,.053,.012,.336,14987105);for(let M of[-1,1])d===2||d===3||(s(M*2.61,y-.38,-3.18+d*.34,.32,.63,.35,9925471),s(M*2.61,y+.23,-3.18+d*.34,.39,.12,.35,15118464))}for(let d of[-1,1]){let y=t?4.82:6.52,M=.5*(y+2.45);s(M*d,-.74,-2.55,y-2.4,.95,2.13,7229522);for(let b=0;b<5;b++){let S=-3.41+b*.416;s(d*M,.143,S,y-2.45,.14+(4-b)*.02,.403,b%2?11637880:11438196)}s(d*M,.126,-1.39,y-2.45,.27,.22,14267261);for(let b=0;b<5;b++){let S=d*(2.86+b*(y-3.26)/4);s(S,.32,-1.38,.22,.26,.21,13410418)}tr(e,d*(y-.9),.357,-2.4,2.82,2.16,16760648,.22)}let v=t?4.94:8.44,m=t?11.35:9.3;s(0,-1.43,(m+.02)*.5,v*2,1.48,m+.18,7498072),s(0,.033,(m+.02)*.5,v*2,.046,m+.18,6516300);let g=Math.ceil(m/.58);for(let d=0;d<g;d++){let y=.18+d*.58;for(let M=-11;M<=11;M++){let b=(M+(d%2?.5:0))*.805;if(Math.abs(b)>v-.31)continue;let S=Math.abs(b),E=S<2.09||[.8,4.45,7.86].some(R=>Math.abs(y-R)<1.15),T=E?10649712:6709611,w=Math.abs(S-2.13)<.29;S>v-1.3&&!E&&i()<.43||s(b,.076,y,.804,.04+i()*.013,.578,Ut(w?11769461:T,.86+i()*.24))}}for(let d=0;d<18;d++)for(let y of[-1,1]){let M=.34+d*.523;if(M>m)continue;let b=y*1.62;s(b,.132,M,.038,.008,.52,12883552),d%3===0&&s(b,.137,M,.144,.01,.144,14922852,.78539)}let u=t?4.3:3.83;for(let d=0;d<8;d++){let y=d*Bt/4,M=(S,E,T)=>[S*Math.sin(y+E),T,u+S*Math.cos(y+E)],b=d%2?1.31:1.89;r.tri([M(.09,0,.14),M(.62,-.4,.14),M(b,0,.14)],11175783),r.tri([M(.09,0,.14),M(b,0,.14),M(.62,.4,.14)],7624536)}for(let d of[-1,1]){for(let y=0;y<21;y++){let M=-6.95+y*.93,b=d*((M<-.4?10.4:v)+i()*.9),S=M<-.4?1.23:i()*.53;r.stone(b,S-1.7,M,1.6,1.82,1.9,So[y%5],i()*Bt),r.stone(b,S-.06,M,1.15,.34,1.62,Ut(v4,.77+i()*.28),y),(y+(d<0?1:0))%6===1?y4(r,b+d*.37,S,M,.89+i()*.46,i):y%4!==2&&uc(r,b+d*.31,S,M,.75+i()*.72,i)}for(let y=0;y<13;y++){let M=d*(3.3+y*.8);r.stone(M,-.58,-4.18,1.04,1.26,1.09,So[y%So.length],i()*3),y%3===1&&M*d>6&&uc(r,M,.49,-4.12,.6+i()*.48,i)}for(let y=0;y<11;y++){let M=.62+y*.89;if(M>m)continue;let b=d*(v-.19);if(s(b,.09,M,.31,.25,.83,8480340),s(b,.34,M,.36,.06,.85,13019e3),y%3===1)for(let S=0;S<8;S++){let E=i()*6.28,T=i()*.63;r.stone(b+Math.sin(E)*T,.26,M+Math.cos(E)*T,.24,.24,.2,Ut(6920536,.7+i()*.5),E)}}for(let y of[.35,3.62,6.93,9.9]){if(y>m)continue;let M=d*(v-.38);s(M,.1,y,.47,.7,.48,hc),s(M,.8,y,.56,.11,.58,_s)}for(let y=0;y<80;y++){let M=d*(v-1.07+i()*1.35),b=i()*m,S=.12+i()*.19;r.stone(M,.126,b,.085,S,.1,i()<.25?16169030:6782542,i()*Et)}for(let y=0;y<24;y++){let M=d*(1+i()*12);if(r.stone(M,-.99,m+.1+i()*1.8,1.4,1.06+i(),1.79,So[y%5],i()*Et),y%6===0){let b=i()+.74,S=!t&&Math.abs(M)<v;uc(r,M,.06,m+1.22,S?.26*b:b,i)}}}for(let d=0;d<27;d++){let y=(i()>.5?1:-1)*(10.8+i()*11),M=i()*13-7;r.stone(y,-.59,M,2,1.3+i()*2,2.8,So[d%4],i()*Et),uc(r,y,1.4,M,.77+i()*1.1,i)}r.flush();let _=[];for(let d=0;d<10;d++){let y=(d%2?1:-1)*(.68+i()*.39);tr(e,y,.27,-1.7+i()*.47,.49,.36,16764015,.14)}for(let d=0;d<8;d++){let y=-.16-d*.365,M=Md(y)+.048,b=tr(e,0,M,y,1.5,.42,16760656,0);_.push(b)}return{floor:Md,step(d,y){c(d);let M=y.gate||0;p(d,M,y.loss,y.age,y.still),x(d,y),a.update(d,y),n.forEach(b=>b(d)),_.forEach((b,S)=>b.material.opacity=je(y.march*1.6-S*.085)*(.46+M*.42)*(1-y.loss))}}}var pa=[{sky:12111615,bounce:12940649,key:16765847,fog:12287364,accent:16761417,light:2.49,ambient:1.03},{sky:7916287,bounce:16755826,key:16766098,fog:480106,accent:6422495,light:1.91,ambient:1.27},{sky:9484525,bounce:6314640,key:10076668,fog:1585738,accent:16758113,light:1.31,ambient:1.08}];function _1(e,t){let r=new is,i=new zn(-12,12,8,-8,.05,120),n=new ns(16770748,2.2),a=St(),s=new ze,o=new ze,l=null;n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:48}),n.shadow.bias=-36e-5,n.shadow.normalBias=.022;let c=new Ol(14939391,15438952,1.9),h=new ns(9364223,1.63);h.position.set(4,8,11),r.add(n,c,h);let f=0,p=0,x=0,v=0,m=1,g=!1,u=!1,_=0,d=null,y=0,M=0,b=null,S="",E,T,w,R,C=[],A=[],L=[],P="",I=0,F=-1,D=new Set,B=[],G=[],q=new Set,Z=[],re=0,he=0,j=0,ee=0,ne=!1,de=0,J=null,ae=null,te=!1,N=0,pe=null,we=!1,Be=0,xe=0,qe=0,Ce=0,Se,ht=[],Ue=null,bt=-9,H=0,U=null,Q=-1,oe=[],fe=null,ue,Te=!1,be=!0,He=1,$e=C0(),_e=()=>g?.012:y===0?.097:.038,Pe=[x1,K0,s1];function Xe(k){let $=k.clone().project(i);return{x:($.x+1)*f*.5,y:(1-$.y)*p*.5}}function Ze(){ne=!1,he=_e(),ee=0}function De(){ht=L.map(se=>({i:se,x:C[se].target.x,height:C[se].height,radius:C[se].radius})),Se=F0(f,p,m,g,u,y,ht,re);let k=(x+7)/p,$=(v-24)/p,V=Math.max(...A.map(se=>se.z)),Y=Math.sin(Se.pitch)*V*m/p;Se.horizon=Math.min(Se.horizon+.038,$-Y-.012),Se.top=k,Se.bottom=$,Se.screenFocus=(k+$)*.5+.034,Se.targetH=Math.max(Se.targetH,2.55/Math.max(.36,($-k)*.75)),Ue&&(Ue.eye=W(Ue.ids))}function lt(k,$,V=0){if(te||we){pe=null,N=0;return}if(Math.abs(k-N)<1e-4){pe=null,N=k;return}pe={from:N,to:k,span:$,start:_+V}}function W(k){return V0(Se,y,k.map($=>({i:$,...A[$],height:C[$].height,radius:C[$].radius})))}function Le(k){if(te||we)return;if(!k){if(!Ue)return;if(N<.001){N=0,Ue=pe=null;return}(pe?.to!==0||pe.start>_)&&(lt(0,Math.max(.24,.48*N)),pe&&(pe.eye=J));return}Ze();let $=W(k.ids),V=!!(Ue&&J&&N>5e-4),Y=k.action==="speech",se=V?G0(J,$):Y?.92:Math.max(1.14,1.02+Math.abs($.angle-Se.yaw)*.49);Ue={...k,eye:$,span:Y?1.02:se},V?pe={from:N,to:1,start:_,span:se,eye:J}:(N=0,lt(1,se,Y?.045:.09))}function Ae(){if(!pe||_<pe.start)return;let k=xr((_-pe.start)/pe.span);pe.progress=ac(k),N=At(pe.from,pe.to,pe.progress),!(k<1)&&(pe=null,N===0?Ue=null:Ue&&lt(0,Ue.span+.135,Ue.hold))}function Ye(){Se.yaw=re;let k=Ed(Se,y===0&&!Ue?N:0);if(O0(k,(re-_e())*(1-N),y===0&&M>=6,j*(1-N),g),y===0&&!Ue&&xe>0){let se=xe*Be*N;k.height*=1+(g?.047:.236)*se,k.ty+=(g?.19:.405)*se}let $=pe?.eye,V=pe?.recover,Y=V&&_<V.start+.44?Ad(V.eye,k,ac((_-V.start)/.44)):$?Ad($,pe.to===1&&Ue?Ue.eye:k,pe.progress||0):Ue?$0(k,Ue.eye,N):k;J=Y,B0(i,Y),r.fog&&(r.fog.color.set(y===0?7828106:pa[y].fog),r.fog.near=Y.depth+(y===0?1.7:1.84),r.fog.far=Y.depth+(y===0?17:20))}function ye(k,$,V=!0){let Y=w.floor($.z,$.x);k.root.position.set($.x,Y,$.z),k.home=St($.x,Y,$.z),k.face=-Math.atan2($.x,8)*.74,k.facing=k.root.rotation.y=k.face,k.target=k.home.clone(),k.start=k.home.clone(),k.mark.position.set(0,.015,0),k.motion=null}function me(){T&&ps(T),T=tt(r),E=_d();let k=pa[y];c.color.set(k.sky),c.groundColor.set(k.bounce),c.intensity=k.ambient,n.intensity=k.light,l=null,h.intensity=y===0?1.91:1.68,h.color.set(y===0?10220031:y===1?8899071:16765081),r.fog=new Am(k.fog,47.7,69.5),R=W0(T,y,g),A=y0(y,M,g),w=Pe[y](T,g,A),C=A.map(($,V)=>{let Y=b.seats[V].avatar>=0,se=Ql(T,b.seats[V].avatar,S0(y,M,g),y===2);se.i=V,se.vacant=!Y;let ve=new sa().setFromObject(se.body,!0);return se.height=ve.max.y,se.radius=Math.max(.526,(ve.max.x-ve.min.x)*.55),y===0&&(se.props=j0(se)),y===2&&(se.gun=o1(se),se.body.traverse(Hn)),se.shadow=tr(se.root,0,.012,0,1.34,.89,1839653,.64,!0),se.mark=tr(se.root,0,.03,0,2.9,2.46,k.accent,0),ye(se,$),se}),We=Vt(T,0,y===0?1.18:1.37,y===0?-3.16:-3.85,5.34,k.accent,0),oe=[]}let We;function et(k,$,V,Y,se=!1){if(!(k>0&&$>0))return;let ve=g;f=k,p=$,x=Math.max(0,V),v=p-Math.max(0,Y);let ge=se?p+Math.min(214,f*.54):p;g=f/ge<.815||f<535&&f<ge*1.03,u=p<665,m=Math.min(w0(f,ge),(v-x-29)/12.8),m=Math.max(8,m),b&&(ve!==g?(me(),Ei()):De())}let jt=k=>-k.target.x*.27;function It(k,$=!1){let V=k?b0(L.length,g):L.map(ge=>C[ge].home),Y=C.map(ge=>ge.root.position.clone()),se=V.map(ge=>St(ge.x,w.floor(ge.z,ge.x),ge.z)),ve=$||te?null:wd(Y,L,se,g);de=0,L.forEach((ge,Me)=>{let Re=C[ge];if(Re.start.copy(Y[ge]),Re.target.copy(se[Me]),Re.motion=null,Re.hello=null,!ve)Re.root.position.copy(Re.target),Re.facing=Re.root.rotation.y=k?jt(Re):Re.face;else{let ke=ve.get(ge);Re.motion={trip:ke,at:_},de=Math.max(de,ke.delay+ke.duration)}})}function Ar(k=!1){It(!0,k)}function Ur(){Ze(),re=_e(),j=N=0,pe=Ue=J=null,d=null}function Ei(){Ur(),be=!0,He=1,Te=!1,I=_-12,de=H=0,bt=-9,U=null;for(let k of C)ye(k,A[k.i]),k.hello=k.ping=null,k.fadeLevel=0;E=_d(),P=ic(b),b.departure&&!b.verdict&&Ar(!0),b.verdict&&(Te=!0),Be=qe=["win","lose"].includes(P)?1:0,xe=Ce=P==="lose"?1:0,De()}function Zi(k){P=k,Ce=xe,qe=Be,I=_}function Go(){Ze();let k=!!Ue&&N>.001;if(Ar(te),De(),Zi("march"),Ue=null,te||we)return;if(k){for(let V of L)C[V].motion.at+=.46;de+=.46}let $=H0(Se,ht,de,(V,Y)=>{let se=C[V.i];return se.motion?Mo(se.motion.trip,Math.max(0,Y+_-se.motion.at)):se.target},w.floor);k&&(N=0,pe=null),lt(1,$.span,Math.max(k?.48:0,$.delay)),k&&(pe.recover={eye:J,start:_}),de=Math.max(de,$.span+$.delay)+.08}let Ws=1.1,Ta=1.14;function $o(){Te=!0;let k=L;if(!k.length)return;try{It(!1,te)}catch{for(let V of k)ye(C[V],A[V]);return}let $=Math.max(1,de/Ta);for(let V of k)if(C[V].motion){C[V].motion.at=I+Ws;let Y=C[V].motion.trip;Y.duration/=$,Y.delay/=$}}function Tn(){(N||Ue||pe)&&Ur();for(let k of C)(k.motion||k.root.position.distanceToSquared(k.home)>1e-4)&&ye(k,A[k.i]),k.fadeLevel=0}function Wo(k,$={}){if(!k||k.n<1||k.id<0||k.id>2)return;let V=b,Y=k.id+"|"+k.n+"|"+k.seats.map(Ge=>Ge.avatar).join("."),se=S!==Y;if(!se&&!$.restore&&V&&k.seq<V.seq)return;let ge=se||!V||V.phase==="waiting"&&k.phase!=="waiting"||$.restore;S=Y,b=k,y=k.id,M=k.n;let Me=Z,Re=!!fe;Z=$.chosen||[],fe=$.interactive||null;let ke=!!$.still,Ke=!!$.lock,dt=ke&&!te||Ke&&!we;if(te=ke,we=Ke,F=k.focus,D=new Set(k.seats.map((Ge,gt)=>Ge.out?gt:-1).filter(Ge=>Ge>=0)),G=k.route,q=new Set(k.done),B=k.caught,L=k.team.slice(),ae=k.result<0?null:k.result,se&&me(),y===0&&L.sort((Ge,gt)=>M0(A[Ge],A[gt])||Ge-gt),ge){Ei();return}dt&&(Ur(),te&&k.departure&&(Te?Tn():Ar(!0)));let nt=V.phase!==k.phase||k.seq!==V.seq;fe&&(!Re||nt)&&Tn();let Ct=ic(k)==="speak",ct=k.done.filter(Ge=>!V.done.includes(Ge));for(let Ge of ct)C[Ge].ping=_,Ct&&!k.ordered&&!te&&(C[Ge].hello=_);if(k.phase==="select")for(let Ge of Z)Me.includes(Ge)||(C[Ge].ping=_,js(Ge));k.total>V.total&&k.phase===V.phase&&(bt=_);let Ne=k.action&&k.action.no!==V.action?.no;if(!nt&&!Ne&&k.focus===V.focus)return;if(De(),k.departure){if(k.verdict)Te=!1,(!V.departure||P==="march")&&Ar(!0),Ue=null,De(),Zi(k.verdict),!te&&!we&&(N<.95?lt(1,.55):pe=null);else if(!V.departure)try{Go()}catch{Ar(!0),Zi("ready"),Ur()}return}V.departure&&(Tn(),Te=!1);let Ht=ic(k);if(Zi(Ht),!fe)if(Ct&&k.ordered&&F>=0&&!$.aiming)Le({ids:[F],hold:1.72,action:"speech"});else if(y===1&&k.verdict&&ae!=null)Le({ids:[ae],hold:1.3,action:k.verdict});else if(y===2&&k.duel&&k.duel.every(Ge=>Ge>=0))(!V.duel||k.duel.join()!=V.duel.join())&&Le({ids:k.duel,hold:1.25,action:"pair"});else if(y===2&&Ne){let Ge=k.action.by;Ge>=0&&(C[Ge].ping=_);let gt=G.find(ri=>ri.from===Ge);Q=Ge,U=null,H=_+1.04,gt&&["take","aim","taser"].includes(k.action.kind)?(U=gt.to,H=_+2.32,Le({ids:[gt.from,gt.to],hold:.86,action:"pair"})):Le(null)}else Le(null)}function js(k){let $=C[k];$&&!$.vacant&&!te&&!D.has(k)&&!$.motion&&($.hello==null||_-$.hello>=1.36)&&($.hello=_)}function lu(k,$){if(we||te||P==="march")return;if(N>.001||Ue){Le(null);return}ne=!0;let V=z0(k,$,g);he=_e()+V.yaw,ee=V.tilt}function cu(){(Ue||N>0)&&Le(null)}function uu(k){if(!Ue)return!1;if(k.gun&&G.some(Me=>Me.from===k.i))return!0;let $=i.top-i.bottom,V=Me=>Xe(Me.root.position.clone().add(St(0,Me.height*.55,0))),Y=V(k),se=p/$,ve=Xe(k.root.position).y-Xe(k.root.position.clone().add(St(0,k.height,0))).y,ge=Ue.ids.map(Me=>V(C[Me]));if(Ue.action==="speech"){let Me=C[Ue.ids[0]],Re=Xe(Me.root.position),ke=Xe(Me.root.position.clone().add(St(0,Me.height,0)));if((Y.x<ve*.33||Y.x>f-ve*.33)&&ve>(Re.y-ke.y)*.865)return!0}if(ge.length===2){let[Me,Re]=ge,ke=Re.x-Me.x,Ke=Re.y-Me.y,dt=xr(((Y.x-Me.x)*ke+(Y.y-Me.y)*Ke)/(ke*ke+Ke*Ke||1)),nt=Math.hypot(Y.x-Me.x-dt*ke,Y.y-Me.y-dt*Ke),Ct=A[Ue.ids[0]].side===A[Ue.ids[1]].side,ct=A[Ue.ids[0]].z,Ne=A[Ue.ids[1]].z;if(Ct&&A[k.i].side===A[Ue.ids[0]].side&&A[k.i].z>Math.min(ct,Ne)&&A[k.i].z<Math.max(ct,Ne)||nt<Math.max(se*1.43,ve*.76+10)||ve>se*1.98||Y.y>p*.63||Math.abs(ct-Ne)>5.5)return!0}return Y.y+ve*.45>p*.78||ve>p*.52?!0:ge.some(Me=>Math.abs(Me.x-Y.x)<se*1.61&&Math.abs(Me.y-Y.y)<se*2.16)}function hu(k,$,V){let Y=k.i,se=k.root.position,ve=!fe&&L.includes(Y)||y===0&&P==="select"&&Z.includes(Y),ge=Y===F&&!fe,Me=y===0&&!Ue&&["march","ready","win","lose","back"].includes(P),Re=Me?ve:!!Ue?.ids.includes(Y),ke=Re?0:je((N-.18)/.46),Ke=N>.055&&Ue,dt=!Re&&Ke&&uu(k),nt=Me||dt?ke:0,ct=Ue?.action==="speech"&&N>.18&&!te?At(k.fadeLevel||0,nt,1-Math.exp(-V*(Re?27:19))):nt,Ne=k.fadeLevel=ct>.994?1:ct<.006?0:ct,Ht=Ne>=1;k.root.visible=!Ht&&!k.vacant;let Ge=Re?0:je((N-.024)/.164);if(k.shadow.material.opacity=.64*(1-Ne),k.fade&&k.fade(1-Ne),Ht){oe[Y]=null,k.cover=null;return}let gt=y===2&&G.find(jr=>jr.from===Y),ri=gt&&C[gt.to].root.position,nr=0,kr=k.face;if(k.motion){let{trip:jr,at:pu}=k.motion,mu=$-pu,Ea=Sd(jr,mu);if(se.copy(Mo(jr,mu)),mu>=jr.delay&&Ea<1){nr=Math.sin(Ea*jr.length*5.17)*Math.min(1,Math.sin(Bt*Ea)*4);let $f=jr.sample(Ea-.018),Wf=jr.sample(Ea+.018);kr=Math.atan2(Wf.x-$f.x,Wf.z-$f.z)}se.y=w.floor(se.z,se.x)+.069*Math.abs(nr),(Ea>=1||te)&&(k.motion=null,se.copy(k.target),Me&&ve&&!Te&&(kr=jt(k)))}else Me&&ve&&!Te&&(kr=jt(k));y===1&&(kr=k.face*1.6,Re&&(kr=At(kr,-Math.sign(se.x)*.92,N))),y!==1&&Ue?.action==="speech"&&Re&&(kr=At(k.face,Ue.eye.angle,N)),gt&&(kr=Math.atan2(ri.x-se.x,ri.z-se.z));let $t=kr-k.facing;k.facing+=Math.atan2(Math.sin($t),Math.cos($t))*(te?1:1-Math.exp(-11*V)),k.root.rotation.y=k.facing;let Rr=te?0:Math.sin($*1.59+Y*1.72),Gr=k.ping!=null&&$-k.ping<.89&&!te?Math.pow(1-($-k.ping)/.89,2):0,Zt=D.has(Y);if(k.head.rotation.z=k.body.rotation.y=k.left.rotation.y=k.right.rotation.y=0,k.head.rotation.y=Zt?-.42:Rr*.065,k.head.rotation.x=Zt?.29:Rr*.025,k.body.position.y=Zt?-.028:Rr*.009,k.left.rotation.z=-.115-(P==="speak"&&ge?.19:0),P==="speak"&&ge&&!te&&(k.left.rotation.z-=N*(.216+.082*Math.sin(3.8*$))),k.right.rotation.z=.13,k.left.rotation.x=nr*.62,k.right.rotation.x=-nr*.62,k.gun){let jr=gt?1:0;k.cock=te?jr:At(k.cock||0,jr,1-Math.exp(-11*V)),k.right.rotation.z=.15*(1-k.cock),k.right.rotation.x=-k.cock*Bt*.492,k.gun.wrist.visible=!!gt}if(!te&&!Zt&&k.hello!=null&&!k.motion&&($-k.hello>=1.39?k.hello=null:I0(k,J,$,ve&&Me)),k.props){let jr=P==="march"&&!we&&!te?je((N-.62)/.29):1,pu=Me&&ve&&!k.motion&&!Te?jr:0;k.props(te?0:$,pu,L.indexOf(Y),L.length,xe,Be*(1-xe))}k.footA.rotation.x=-nr*.71,k.footB.rotation.x=nr*.71;let Nr=!!fe&&fe.includes(Y),qs=ve||ge&&y!==2;k.mark.material.opacity=Zt?0:(qs?.71:Nr?.22:0)+Gr*.43;let $r=Xe(se),fu=Xe(se.clone().add(St(0,k.height+.03,0))),Q2=gt&&Xe(ri.clone().add(St(0,.86,0))).y>$r.y-2,Gf=Math.max(9,($r.y-fu.y)*.395)+2;k.cover=k.root.visible?{left:$r.x-Gf,right:$r.x+Gf,top:fu.y-3,bottom:$r.y+2}:null;let ev={picked:Z.includes(Y),team:!fe&&L.includes(Y),focus:ge||Re&&N>.81,candidate:b.seats[Y].tag==="候选",done:q.has(Y),eligible:Nr,dim:!!fe&&!Nr},tv=N>.82&&Re;oe[Y]=$e.block(ue,Y,b,ev,{foot:$r,tip:fu,down:Q2,alpha:(1-Ge)*He,close:tv,hidden:Ge>=1,compact:Me&&ve&&!Te,walk:!!k.motion},{w:f,h:p,bottom:v,head:x,scale:m,zoom:N,narrow:g,id:y})}function jo(k=!1){if(y!==2||!G.length)return;T.updateMatrixWorld(!0);let $=new Map;for(let Y of G){let se=C[Y.from],ve=C[Y.to],ge=se.gun;if(!se?.root.visible||!ve)continue;let Me=G.some(gt=>gt.to===Y.from&&gt.from===Y.to),Re=ge.wrist.getWorldPosition(St()),ke=Me?ve.gun.wrist.getWorldPosition(St()):ve.root.position.clone().add(St(0,.873,0)),Ke=ke.clone().sub(Re).normalize(),dt=St(0,1,0).cross(Ke).normalize(),nt=Ke.clone().cross(dt),Ct=new Dt().makeBasis(dt,nt,Ke);if(ge.hand.quaternion.setFromRotationMatrix(Ct).premultiply(ge.wrist.getWorldQuaternion(new xi).invert()),ge.hand.updateMatrixWorld(!0),!ve.root.visible)continue;let ct=Xe(ge.tip.getWorldPosition(St())),Ne=Xe(ke),Ht=St().setFromMatrixColumn(i.matrixWorld,0).multiplyScalar(.56),Ge=Xe(ke.clone().add(Ht));$.set(Y.from,{a:ct,b:Ne,reciprocal:Me,inset:Math.hypot(Ne.x-Ge.x,Ne.y-Ge.y)+1.4})}if(k)return;let V=oe.map(Y=>Y?.visible?{left:Y.left-2,right:Y.right+2,top:Y.top-2,bottom:Y.bottom+2}:null);for(let Y of G){let se=$.get(Y.from);if(!se)continue;let ve=P0(Y.from,Y.to,se.reciprocal,b.duel);if(!ve)continue;let ge=Ue&&Ue.ids.includes(Y.from)&&Ue.ids.includes(Y.to),Me=Y.from===F||se.reciprocal&&Y.to===F,Re=(ge?1:1-je(N/.44))*(G.length>2&&!Me?.75:1);if(Re<.015)continue;let ke=se.reciprocal?$.get(Y.to)?.a:se.b;if(!ke)continue;let Ke=[];for(let nt of C)nt.i!==Y.from&&nt.i!==Y.to&&nt.root.visible&&nt.cover&&Ke.push(nt.cover),V[nt.i]&&Ke.push(V[nt.i]);let dt=se.reciprocal?3:se.inset;U0(ue,D0(se.a,ke,dt,ve.both),Ke,Re*ve.weight,g)}}function du(k,$){if(!b||!$||!f||!p)return[];ue=$;let V=d==null?0:xr((k-d)/1e3,0,.175),Y=l==null;if(Y||d==null||Math.abs(k-l)>=15e3){let Ge=nc(),gt=y===0?.62:y===1?.29:.13;l=k,a.set(12*Ge.x,12+8*Ge.altitude,4),s.set(pa[y].key).lerp(o.set(11323903),gt*(1-Ge.day)).lerp(o.set(16755817),gt*Ge.warmth).lerp(o.set(16775665),gt*Ge.white)}let se=Y||te?1:1-Math.exp(-V*1.8);n.position.lerp(a,se),n.color.lerp(s,se),_+=V,d=k;let ve=_,ge=_-I;Ae(),P==="march"&&ge>=de&&(Zi("ready"),ge=0),y===0&&(P==="win"||P==="lose")&&!Te&&(ge>=.99&&N>.001&&!pe&&lt(0,1.02),ge>=Ws&&$o());let Me=1-Math.exp(-(ne?13:8.4)*V);if(re+=Me*(he-re),j+=Me*(ee-j),y===0){let Ge=P==="win"||P==="lose";Be=At(qe,Ge?1:0,te?1:je(ge/(Ge?1.06:.66))),xe=At(Ce,P==="lose"?1:0,te?1:je(ge/(Ge?.46:.73)))}if(y===0){let Ge=xe*Be;c.intensity=pa[0].ambient*(1-.49*Ge),n.intensity=pa[0].light*(1-.42*Ge),h.intensity=1.91*(1-.17*Ge)}Ye();let Re=P==="march"?je(ge/Math.max(.1,de)):["ready","win","lose"].includes(P)?1:0,ke=!te&&y===2&&_<H,Ke=w.step(te?0:_,{shot:N,eye:J,w:f,h:p,header:x,gate:Be,publicAim:ke?U:null,march:Re,loss:xe,focus:ke?Q:F,selected:L,gone:D,state:ke?U==null?"noted":"armed":P,history:B,age:ge,active:ae,spoken:q,still:te,snapLights:be,dt:V,subjects:Ue?.ids||[],fixed:te||we,onThunder:t,cast:y===2?C:null,height:C[ke?Q:F]?.height});if(be=!1,R&&R(te?0:_,J.pitch,Ke),y===2){let Ge=Ke*(1-.33*N);c.intensity=pa[2].ambient+Ge*.87,n.intensity=pa[2].light+Ge*1.51,h.intensity=1.044+Ge*.067}We.material.opacity=y<2&&!te&&_-bt<1.04?.84*(1-je((_-bt)/1.04)):0;let dt=y===0&&b.departure&&!te,nt=dt&&(P==="march"||pe||b.verdict&&!Te||L.some(Ge=>{let gt=C[Ge];return gt.motion||Math.cos(gt.facing-(Te?gt.face:jt(gt)))<.996}));He=dt?nt?0:xr(He+V*7):1;for(let Ge of C)hu(Ge,ve,V);L0(oe,f,x,v);let ct=y===1&&ge<4.4&&ae!=null&&(P==="caught"||P==="miss")?C[ae]:null,Ne=E(ve,!!ct,ct?.root.position,te,we||te,ct?.height),Ht=()=>{jo();for(let Ge of oe)Ge&&$e.draw(ue,Ge,Ne?.power||0)};return y===2&&G.length&&jo(!0),e(r,i,y,ve,Ne,N,Ke),Ht(),oe}function z(){d=null,Ze()}function K(){T&&ps(T),T=null,C=[],b=null,oe=[],ue=null,n.shadow.dispose?.()}return{accept:Wo,resize:et,frame:du,wave:js,pan:lu,release:Ze,pause:z,overview:cu,dispose:K,hit:(k,$)=>R0(oe,k,$),zoom:()=>N,active:()=>!te&&(!!pe||!!Ue||P==="march"||!!ne||C.some(k=>k.motion||k.hello!=null)||_-I<2.5),view:()=>({phase:P,zoom:N,focus:F,gate:Be,loss:xe,actors:C.map(k=>[k.root.position.x,k.root.position.z])})}}function dc(e,t=!1){if(t)return v0(e);let r={alpha:!0,antialias:!0,powerPreference:"high-performance"},i=e.getContext("webgl2",r);if(!i)throw Error("Use software surface");let n=new Xm({canvas:e,context:i,...r});return n.shadowMap.enabled=!0,n.shadowMap.type=$h,n.outputColorSpace=sr,n.setClearColor(0,0),[n,g0(n)]}function Dd(e,{paused:t,thunder:r,preview:i=!1}={}){let n=e.parentElement,a=e.closest(".parlor"),s=document.createElement("canvas"),o=document.createElement("canvas"),l=o.getContext("2d");e.replaceChildren(s,o);let c=null,h,f,p,x=!0,v=!1,m=0,g=0,u=!0,_=null,d=null,y=[],M,b=0,S=0,E=0,T=0,w=0,R=!0,C=!1,A=1,L=[];function P(J,ae,te,N){J.addEventListener(ae,te,N),L.push(()=>J.removeEventListener(ae,te,N))}function I(J){if(c){try{h.dispose?.(),c.dispose()}catch{}c=null}if(J){let ae=document.createElement("canvas");e.replaceChildren(ae,o),[f,h]=dc(ae,!0)}else[c,h]=dc(s),f=c;e.dataset.surface=c?"gl":"cpu",S=0,E=0,u=!0}try{I(!1)}catch{I(!0)}p=_1((...J)=>h(...J),r);function F(){let J=e.getBoundingClientRect(),ae=Math.round(J.width),te=Math.round(J.height);if(!te||!ae)return!1;let N=i?null:n.querySelector(".board-inner");if(!i&&!N)return!1;let pe=N?.getBoundingClientRect()||J;return T=Math.max(0,pe.top-J.top),w=Math.max(0,J.bottom-pe.bottom),A=Math.min(devicePixelRatio||1,2,1700/Math.max(ae,te)),(S!==ae||E!==te)&&(S=ae,E=te,f.setPixelRatio(c?Math.min(A,1.75):A),f.setSize(ae,te,!1),o.width=Math.round(A*ae),o.height=Math.round(A*te)),p.resize(ae,te,T,w),d&&(d.style.cssText="left:"+(J.left-pe.left)+"px;top:"+(J.top-pe.top)+"px;width:"+ae+"px;height:"+te+"px"),u=!1,!0}function D(J){for(let[ae,te]of y.entries()){let N=J[ae],pe=!!N?.visible;if(te.hidden===pe&&(te.hidden=!pe),!pe)continue;let we=Math.floor(Math.min(N.left,N.x)),Be=Math.floor(Math.min(N.top,N.y)),xe=Math.ceil(Math.max(N.right,N.x+N.w)),qe=Math.ceil(Math.max(N.bottom,N.y+N.h)),Ce="left:"+we+"px;top:"+Be+"px;width:"+(xe-we)+"px;height:"+(qe-Be)+"px";te._bounds!==Ce&&(te._bounds=Ce,te.style.cssText=Ce)}}function B(){m&&cancelAnimationFrame(m),m=0,R=!1,p.pause(),M=null}function G(){return document.hidden||t?.()||!e.isConnected}function q(){if(x){if(c)try{I(!0),Z(performance.now());return}catch{}B(),v=!0,e.hidden=!0,n.classList.remove("painted");for(let J of y)J.hidden=!1,J.style.cssText=""}}function Z(J){if(u&&!F())return;l.setTransform(A,0,0,A,0,0),l.clearRect(0,0,S,E);let ae=p.frame(J,l);i||D(ae),n.classList.add("painted"),e.dataset.camera=p.zoom()>.06?"focus":"overview",g=J}function re(J){if(m=0,!x||v)return;if(G())return B();let ae=_?.options.still?6:c?p.active()?40:24:12;if(u||J-g>=1e3/ae)try{Z(J)}catch(te){console.warn("Scene fallback",te.name),q()}!v&&!_?.options.still&&he()}function he(){!x||v||!_||G()||(R||(R=!0,u=!0),m||(m=requestAnimationFrame(re)))}let j=typeof ResizeObserver<"u"?new ResizeObserver(()=>{u=!0,he()}):null;j?.observe(e);function ee(J,ae={}){if(!x)return;let te=n.querySelector(".scene-keys");if(d!==te&&(j?.disconnect(),j?.observe(e),d=te,d&&j?.observe(d.parentElement),y=d?[...d.children]:[],u=!0),!v){_?.options.chosen?.length&&!ae.chosen?.length&&G()&&l.clearRect(0,0,o.width,o.height),_={view:J,options:ae};try{if(u&&!F())return;p.accept(J,{...ae,restore:ae.restore||C}),C=!1,G()||Z(performance.now())}catch(N){console.warn("Scene update fallback",N.name),q()}he()}}function ne(J){let ae=e.getBoundingClientRect();return[J.clientX-ae.left,J.clientY-ae.top]}P(n,"pointerdown",J=>{!J.isPrimary||J.button!==0||J.target.closest(".seat")||!i&&!J.target.closest(".board-inner")||(M={x:J.clientX,y:J.clientY,k:J.pointerId})}),P(n,"pointermove",J=>{if(!M||J.pointerId!==M.k)return;let ae=J.clientX-M.x,te=J.clientY-M.y;Math.hypot(ae,te)<5&&!M.gesture||(M.gesture||n.setPointerCapture?.(J.pointerId),M.gesture=!0,p.pan(ae/S,te/E))});let de=()=>{M&&(M.gesture&&(b=performance.now()+308),M=null,p.release())};return P(n,"pointercancel",de),P(n,"pointerup",de),P(n,"lostpointercapture",de),P(n,"click",J=>{if(v||G()||J.detail===0||!i&&!J.target.closest(".board-inner"))return;if(performance.now()<b){J.stopPropagation();return}let ae=y.indexOf(J.target.closest(".seat")),te=p.hit(...ne(J))||(ae<0?null:{index:ae,label:!1});if(!te){p.zoom()>.01&&p.overview(),J.stopPropagation();return}let N=y[te.index];if(i||!te.label&&!_.options.aiming&&(N?.dataset.act==="guestInfo"||N?.dataset.act==="seat"||N?.dataset.act==="removeBot"||!N?.dataset.act)){p.wave(te.index),J.stopPropagation(),he();return}if(!N||N.tagName!=="BUTTON"||N.disabled){J.stopPropagation();return}J.target.closest(".seat")!==N&&(J.stopPropagation(),N.click())},!0),P(s,"webglcontextlost",J=>{J.preventDefault(),x&&c&&q()}),P(document,"visibilitychange",()=>{document.hidden?(C=!0,B()):(_&&ee(_.view,{..._.options,restore:!0}),he())}),P(window,"resize",()=>{u=!0,he()}),{update:ee,overview:p.overview,refresh(){G()?B():he()},dispose(){x&&(x=!1,B(),j?.disconnect(),L.forEach(J=>J()),p.dispose(),h.dispose?.(),c&&(c.dispose(),c.forceContextLoss?.()),e.replaceChildren(),n.classList.remove("painted"))}}}var pc=10380867,ci=15841890,Pr=16767627,To=1842476,Wr=16764530,ma=8384228,fc=16734012,b4={avalon:{rock:5588545,stone:15055475,base:3616836,edge:16300370,water:4032143,bright:16767866},undercover:{rock:2114635,stone:7391930,base:1125434,edge:14791533,water:1402741,bright:9764850},cipher:{rock:2434619,stone:13396818,base:2236727,edge:13533271,water:3159628,bright:16740430}},Gn={avalon:{title:"日蚀王庭",name:"阿瓦隆",yaw:-.42,pitch:.4,sky:"#ffb44b",light:"#ffdc85",dark:"#54251b"},undercover:{title:"假面之夜",name:"谁是卧底",yaw:-.35,pitch:.37,sky:"#46dfd3",light:"#b2fff5",dark:"#0a464e"},cipher:{title:"雾港警署",name:"无间风云",yaw:.38,pitch:.38,sky:"#ff5049",light:"#ffd7a2",dark:"#641525"}};function M4(e,t){let{drum:r,at:i,box:n}=e,a=b4[t];r(0,-57,0,123,13,pc,24,153,O),r(0,-44,0,156,7,a.base,24,158),r(0,-37,0,160,4,ci,32,171,O),r(0,-33,0,171,20,a.base,32,187),r(0,-16,0,185,4,a.edge,32,190,O),r(0,-12,0,189,10,To,40,189),r(0,-3,0,190,3,Pr,48,188,O),r(0,0,0,184,1,a.water,48,184,go);let s=On(208),o={avalon:[8436653,2910580,3571856,16109193],undercover:[3185049,1261399,1997184,16502149],cipher:[6699077,1910585,8533048,16747097]}[t];for(let l=0;l<320;l++){let c=s()*at,h=60+s()*112,f=Math.cos(c)*h,p=Math.sin(c)*h,x=2+s()*14,v=.5+s()*1.6,m=o[l%13===0?3:l%3];e.face([[f-x,1.2,p],[f,1.2,p+v],[f+x,1.2,p],[f,1.2,p-v]],m,l%13===0?Je:0)}for(let l=0;l<36;l++)i(0,0,0,at*l/36,()=>{let c=l%3===0;n(0,c?-11:-9,189,c?5:2,c?7:3,2,c?a.bright:a.edge,c?Je:O),c&&n(0,-29,180,17,8,3,a.edge,O)})}function ys(e,t,r,i,n,a=3233600){let{drum:s}=e;s(t,r,i,n*.05,n*.45,5718832,5);for(let o=0;o<3;o++)s(t,r+n*(.18+o*.2),i,n*(.23-o*.035),n*.42,o===2?a+791046:a,7,0)}function hn(e,t,r,i,n=1,a=Wr){let{drum:s,glow:o}=e;s(t,r,i,3*n,20*n,pc,6,1.4*n,O),s(t,r+18*n,i,3*n,8*n,a,6,4*n,Je),s(t,r+26*n,i,5*n,5*n,ci,6,0,O),o(t,r+22*n,i,24*n,a,.77)}function wo(e,t,r,i,n,a,s,o,l=!1){for(let c=0;c<n;c++)e.at(0,0,0,at*c/n,()=>{e.pane(0,t,r,a+3,s+2,To,0),e.pane(0,t+1,r+.6,a,s,o),l&&e.face([[-a/2,t+s,r+.6],[a/2,t+s,r+.6],[0,t+s+6,r+.6]],o,Je),c%2===0&&e.glow(0,t+s*.5,i,a*2.3,o,.42)})}function S4(e,t){let{at:r,drum:i,box:n,glow:a,beam:s,flag:o,accent:l}=e,c=On(781),h=3360090,f=14069369,p=15648130;i(0,1,-13,127,43,6837579,14,114,0,9275991);for(let v=0;v<18;v++){let m=v*at/18,g=112+c()*19,u=15+c()*28,_=Math.cos(m)*g,d=Math.sin(m)*g-13;d>58&&Math.abs(_)<42||(i(_,1,d,24+c()*10,u,c()>.4?10188628:7561547,6,18+c()*11,0,8881736,m),v%3!==1&&ys(e,_,u,d,27+c()*24))}i(0,42,-14,108,5,p,12,106,O),i(0,47,-14,100,4,8546379,12,99,0,13738352);function x(v,m,g,u,_,d,y=Wr,M=!1){r(v,g,m,0,()=>{let b=u>=20?10:8;i(0,0,0,u+4,7,pc,b,u+2,O),i(0,7,0,u,_-7,f,b,u*.88),i(0,_-8,0,u,4,Pr,b,u,O),i(0,_-4,0,u,5,6638404,b,u+3),i(0,_,0,u+4,4,p,b,u+3,O),wo(e,_-27,u*.93,u,b,u*.19,12,y,!0),_>80&&(i(0,_-50,0,u,3,ci,b,u,O),wo(e,_-81,u*.94,u,b,u*.17,17,16689225,!0)),i(0,_+4,0,u+6,d*.78,h,b,u*.21),i(0,_+4+d*.78,0,u*.27,d*.22,ci,b,0,O);for(let S=0;S<b;S+=2){let E=at*S/b;s([Math.sin(E)*(u+5),_+5,Math.cos(E)*(u+5)],[0,_+d+5,0],.95,Pr,3,O)}i(0,_+d+3,0,1.3,M?24:8,Pr,5,1,O),M?o(0,_+d+26,0,36,"#c23c28"):a(0,_+d+11,0,8,Pr,.53)})}i(-7,50,-34,56,56,9855821,8,51),i(-7,106,-34,54,6,Pr,8,55,O),x(-7,-34,109,30,75,59,Wr,!0);for(let v=0;v<10;v++)r(-7,0,-34,v*at/10,()=>{n(0,109,28,4,46,4,15122291,O),n(0,51,54,6,58,6,14724200),e.pane(7,65,54,4,25,16767857)});x(46,-48,52,16,92,44),x(-58,-31,50,19,77,48),x(12,-80,52,15,85,46),x(-87,10,42,14,53,36),x(76,16,47,20,63,54);for(let v=-3;v<=3;v++)v&&r(0,0,-11,v*.355,()=>{n(0,49,82,30,26,12,f),n(0,74,82,32,3,15,ci,O);for(let m=-1;m<=1;m++)n(m*10,77,83,5,6,11,p);e.pane(0,56,88.4,4,12,16752190)});for(let v of[-1,1])x(25*v,61,49,14,45,31);n(0,50,55,29,40,17,10972479),n(0,87,55,30,4,19,ci,O),e.pane(0,50,64,17,25,16756032),e.face([[-8.5,75,64],[8.5,75,64],[0,83,64]],Wr,Je),a(0,65,68,47,16757572,.92),t?.gate&&t.gate(e);for(let v=0;v<11;v++)n(0,42-v*3.5,76+8.4*v,28,7,9,10519392,0,15715205);for(let v of[-17,17])if(s([v,55,75],[v,20,163],2.4,ci,5,O),!t?.gate)for(let m=0;m<4;m++)hn(e,v,48-m*11,81+25*m,.64);for(let[v,m,g]of[[-99,47,41],[85,57,42],[-58,62,50],[26,84,34],[-95,-60,45]])ys(e,v,43,m,g),ys(e,v-12,44,m+4,g*.7,4744522);for(let v=0;v<8;v++){let m=v*2.41;i(160*Math.cos(m),.8,160*Math.sin(m),9+v%3,7,6447187,5,4)}l("birds",0,0,0,{count:5})}function w4(e,t){let{at:r,drum:i,box:n,roof:a,beam:s,pane:o,flag:l,glow:c,accent:h}=e,f=15190943,p=3310983,x=9684910,v=1324617;function m(_,d,y,M,b,S){n(_,d,y,M,b,S,v),n(_,d+b,y,M+4,4,S+5,ci,O,x)}function g(_,d,y,M){let b=0;for(let S=1;S<=5;S++){let E=S*Math.PI/10,T=M*(Math.sin(E)-Math.sin(b));i(_,d+M*Math.sin(b),y,M*Math.cos(b),T,p,16,S===5?0:M*Math.cos(E),Yt);for(let w=0;w<8;w++){let R=w*at/8,C=A=>[_+(M+1)*Math.cos(R)*Math.cos(A),d+(M+1)*Math.sin(A),y+(M+1)*Math.sin(R)*Math.cos(A)];s(C(b),C(E),1.15,Pr,4,O)}b=E}i(_,d+M,y,M*.22,4,ci,10,M*.24,O),i(_,d+M+4,y,M*.15,10,ma,8,M*.13,Je),i(_,d+M+14,y,M*.18,13,Pr,8,0,O),c(_,d+M+10,y,22,ma,.75)}function u(_,d,y,M,b,S){for(let E=0;E<=M;E++){let T=_+b*E;i(T,d,y,3,S,f,8,2.7),n(T,d+S-6,y,8,6,8,Pr,O),E<M&&(s([T,d+S-6,y],[T+b*.5,d+S+1,y],2,f),s([T+b*.5,d+S+1,y],[T+b,d+S-6,y],2,f),o(T+b/2,d+4,y-5,7,S*.54,Wr),c(T+b/2,d+11,y,17,Wr,.64))}n(_+M*b/2,d+S,y,M*b+8,5,8,f,O)}m(0,1,-36,209,15,131),m(-74,1,11,88,9,74),m(93,1,5,58,9,61),i(8,20,-42,64,65,v,12,62),i(8,82,-42,65,6,f,16,65,O),i(8,88,-42,58,29,6068114,16,57),r(8,88,-42,0,()=>wo(e,4,58,58,16,7,17,ma,!0)),i(8,115,-42,61,6,Pr,16,61,O),g(8,121,-42,57),n(2,19,6,118,46,54,v),n(2,63,6,128,7,61,f),a(2,70,6,122,25,59,27,8,p,Yt),u(-50,20,42,6,18,38);for(let _ of[-46,54])i(_,62,16,22,31,v,12,21),r(_,62,16,0,()=>wo(e,7,22,22,8,5,15,Wr)),i(_,90,16,24,5,Pr,12,24,O),g(_,95,16,22);r(-81,13,4,0,()=>{n(0,0,0,31,138,31,10450519);for(let _ of[-15,15])for(let d of[-15,15])n(_,0,d,4,140,4,f);for(let _=0;_<4;_++)r(0,0,0,_*at/4,()=>{for(let d=0;d<3;d++)o(0,35+27*d,15.7,5,12,3288120,0);o(0,109,15.7,14,14,ma)});n(0,135,0,40,7,40,Pr,O),t?.bell?t.bell(e):n(0,142,0,22,37,22,Wr,Je);for(let _ of[-13,13])for(let d of[-13,13])n(_,141,d,5,34,5,f);n(0,174,0,38,6,38,Pr,O),a(0,180,0,43,56,43,0,0,2653053,Yt),s([0,236,0],[0,254,0],1.5,Pr,5,O),l(0,253,0,27,"#50dfbc"),c(0,156,0,54,Wr,.86)}),r(83,19,-39,0,()=>{n(0,0,0,36,58,55,v),u(-14,0,33,2,14,34),g(0,58,0,27)}),r(8,0,-42,Math.PI,()=>{wo(e,33,63,64,16,7,27,Wr,!0);for(let _=0;_<16;_++)r(0,0,0,(_+.5)*at/16,()=>{n(0,20,63,4,62,4,f),n(0,66,63,7,9,7,ci,O)})});for(let _ of[-112,-124,-135])hn(e,-42,1,_,.95,ma);for(let _ of[-77,-50,32,58])ys(e,_,9,-99,31+Math.abs(_)/4,1527372);for(let _=-6;_<=6;_++){let d=14+28*Math.cos(_/6*Math.PI/2),y=_*15;n(y,d-5,75,15.5,6,28,7180162,0,f),_%3===0&&n(y,1,75,11,d-5,22,4681841);for(let M of[62,88])n(y,d,M,2.7,9,2.7,ci,O),_<6&&s([y,d+9,M],[y+15,23+28*Math.cos((_+1)/6*Math.PI/2),M],1.7,ci,4,O);_%4===0&&hn(e,y,d,88,.72,ma)}for(let _=0;_<5;_++)ys(e,115+_*6,1,45-_*20,37+_%2*17,1267546),ys(e,-128+_*5,1,-45-_*13,28+_*4,2313549);for(let _ of[-120,125]){let d=()=>{let y=[[-48,20,0],[-38,7,0],[-19,5,0],[19,5,0],[38,8,0],[47,19,0]];for(let M=0;M<y.length-1;M++){let[b,S]=y[M],[E,T]=y[M+1];n((b+E)/2,0,0,E-b,Math.min(S,T),10,To);for(let w of[-1,1])s([b,S,w*5],[E,T,w*5],1.4,Pr,4,O)}n(0,5,0,18,6,12,10631232),hn(e,27,8,0,.62)};_===125&&t?.gondola?t.gondola(e,d):r(_===125?10:0,1,_,.12,d)}for(let _=0;_<5;_++)hn(e,Math.cos(_*1.25)*149,2,Math.sin(_*1.25)*147,.77,_%2?Wr:ma);h("lanterns",0,0,0,{count:12})}function T4(e,t){let{at:r,drum:i,box:n,beam:a,roof:s,pane:o,face:l,glow:c,accent:h}=e,f=4666949,p=2639448,x=2368314,v=On(218),m=16733006;function g(u,_,d,y,M,b,S,E=0){r(u,0,_,0,()=>{if(n(0,6,0,d,M-6,y,b,0,6636372),n(0,M-5,0,d+1.6,4,y+1.6,To),n(0,M,0,d*.74,5,y*.78,4999256),E===1){for(let T=0;T<3;T++)n(0,M+T*8,0,d*(.8-.18*T),9,y*(.8-.18*T),8606036);a([0,M+20,0],[0,M+48,0],1.1,pc,5,O),i(0,M+45,0,2.3,4,m,5,1,Je),c(0,M+47,0,19,fc,.85)}else if(E===2){n(0,M-.4,0,d+1.2,2,y+1.2,m,Je);for(let T of[-1,1])n(T*d*.47,13,y*.501,1.5,M-12,2,m,Je)}for(let T=0;T<4;T++)r(0,0,0,at*T/4,()=>{let w=T%2===0?d:y,R=(T%2===0?y:d)/2+.28;for(let C=0;C<S;C++){let A=(C-(S-1)/2)*(w-6)/S;o(A,12,R-.18,(w-8)/S*.76,M-18,1515055,0);for(let L=19;L<M-9;L+=11){if(v()<.51)continue;let P=v();o(A,L,R,(w-6)/S*.59,4.5,P<.56?16757607:P<.8?m:7061217,Je)}}if(E===3)for(let C=0;C<2;C++){let A=C*M*.41+11,L=(C+1)*M*.41+11;for(let P of[-1,1])a([-P*w*.49,A,R+1],[P*w*.49,L,R+1],1.17,16762020,4,Je)}})})}i(0,1,-52,112,9,f,14,111),n(0,1,-9,254,12,84,p),n(0,11,-9,253,2.6,84,15114861,O);for(let u of[[-101,-42,28,33,107,p,3,1],[-68,-82,31,30,161,f,4,2],[-31,-56,37,37,210,x,4,3],[7,-95,24,28,134,p,3,0],[51,-64,46,43,221,f,5,1],[94,-42,29,32,150,x,3,2],[2,-38,33,39,103,f,4,0],[-75,-20,34,30,72,f,3,0],[61,-14,35,36,94,p,4,2],[112,-11,26,35,63,f,3,0],[-100,15,22,21,44,p,3,2],[22,1,33,28,61,To,3,1]])g(...u);for(let u=-5;u<=5;u+=2)hn(e,u*22,13,33,.69,16760691);n(0,13,28,247,3,3,m,Je),r(t?.landscape?62:-33,13,t?.landscape?24:8,0,()=>{i(0,0,0,16,63,11301203,8,11);for(let u=0;u<3;u++)i(0,15+u*17,0,15-u,4,fc,8,14-u,Je);i(0,61,0,15,6,x,10),i(0,67,0,9,14,16768151,10,10,Je),i(0,81,0,15,17,8731445,8,0),c(0,74,0,50,16760696,.96),h("beacon",0,75,0),t?.lens&&t.lens(e)}),t?.landscape||r(-16,1,98,-.09,()=>{let u=[[-55,0,-9],[46,0,-9],[51,0,0],[46,0,9],[-55,0,9],[-58,0,0]],_=[[-72,15,-15],[58,15,-15],[71,15,0],[58,15,15],[-72,15,15],[-78,15,0]];e.loft(u,_,5317677,0,13398336),n(26,15,0,38,13,21,8860466),n(26,28,0,46,4,25,2367795);for(let y=0;y<6;y++)o(y*6+11,19,11,3.8,5,Wr,Je);function d(y,M,b,S){a([y,14,0],[y,M+7,0],1.8,3941669,6);let E=6;for(let T=0;T<E;T++){let w=(P,I)=>{let F=P/E;return[y+(I?1:-.21)*b*(1-.62*F)+Math.sin(F*3.14)*6,S+F*(M-S)+(I?-10:2),5+Math.sin(F*3.14)*4]},R=w(T,!1),C=w(T,!0),A=w(T+1,!0),L=w(T+1,!1);l([R,C,A,L],T%2?15418932:16738112,Gl),a(R,C,1.25,8267811,4),a(R,L,1,Pr,4,O),a(C,A,.9,Wr,4,O)}c(y,M+5,0,12,Wr,.72)}d(-45,94,24,34),d(-13,131,35,38),hn(e,-62,16,4,.72,fc),hn(e,51,16,1,.68)});for(let u=0;u<4;u++){let _=121+u*10,d=77-u*16;t?.dock?t.dock(e,_,d,u):hn(e,_,1,d,.67,fc)}h("storm",0,0,0)}var y1={avalon:S4,undercover:w4,cipher:T4},Ud=new Map;function b1(e,t){if(!Object.hasOwn(y1,e))throw Error("Unknown miniature");return os(e,r=>{t?.landscape||M4(r,e),y1[e](r,t)})}function mc(e,t=!1){return t?b1(e,{landscape:!0}):(Ud.has(e)||Ud.set(e,b1(e)),Ud.get(e))}var kd=["avalon","undercover","cipher"];function gc(e,t,r=0,i=0){let n=Math.max(120,t-r-i),a=e/n>1.18,s=Math.max(1,Math.min(e/(a?17.6:10),n/(a?10.2:14.9))),o=Math.min(e,s*(a?23:12.25)),l=a?o*.313:o*.266,c=Math.max(0,520-n)*.039;return{zones:kd.map((f,p)=>{let x=e*.5+(p===1?-l:p===2?l:0),v=r+n*(a?p?.49:.346:p?.566:.253),m=r+n*(a?p?.685:.536:p?.706:.38)+c,g=r+n*(a?p?.153:0:p?.384:0)+(!a&&p?c:0),u=Math.floor(Math.min(e*(a?.303:p?.462:.654),a?l-4:p?l*2-4:e,Math.max(138,s*(a?6.33:p?5.33:6.3)))),_=Math.round(x-u/2);return{id:f,left:_,top:Math.round(g),width:u,height:Math.round(m)-Math.round(g),x,y:v}}),wide:a,unit:s,hub:r+n*(a?.857:.865),area:n,top:r,bottom:i,w:e,h:t}}var vc=[16763496,7667686,16744544],Eo=2502727,Nd=11893828,E4=16768914,ga=12619089,M1=[4732997,1459802,2439253],A4=[6848845,2722424,4547703],R4=new ze;function C4(e,t,r,i,n,a){e.drum(t,r,i,n*.048,n*.47,5652552,5);for(let s=0;s<3;s++)e.drum(t,r+n*(.13+.213*s),i,n*(.266-s*.046),n*.46,Ut(a,.67+.22*s),6,0,!1,s*.42)}function S1(e,t,r,i,n,a,s=.9){return t.drum(r,.035,i,.106,n,Eo,6,.076),t.drum(r,.035+n-.06,i,.1,.046,ga,6),t.drum(r,.035+n,i,.074,.165*s,a,6,.085,!0),t.drum(r,.035+n+.165*s,i,.105,.082,Nd,6,.019),Vt(e,r,.035+n+.084,i,.95,a,.81)}function w1(e){let t=new Map,r=[];e.traverse(n=>{let a=n.material;if(a&&!n.userData.beamBlocker){if(a.transparent){r.push([a,a.opacity,a.uniforms?.power?.value]);return}if(!t.has(a)){let s=a.clone();s.onBeforeCompile=a.onBeforeCompile,t.set(a,s)}n.material=t.get(a)}});let i=-1;return n=>{if(i!==n){i=n,e.visible=n>0;for(let a of t.values())a.opacity=n,a.transparent!==n<1&&(a.transparent=n<1,a.needsUpdate=!0);for(let[a,s,o]of r)a.opacity=s*n,o!=null&&(a.uniforms.power.value=o*n)}}}function T1(e,t,r,i,n,a,s){let o=tt(e),l=tt(o);l.rotation.y=a;let c=xt(l),h=xt(o),f=[],p=t(r,!0),x=n*(i===0?.0158:.0133),v=er(113+i);for(let u of p.faces){let _=u.vertices.map(S=>[S[0]*x,S[1]*x,S[2]*x]),[d,y,M]=u.rgb,b=R4.setRGB(d/255,y/255,M/255,sr);u.material===2&&b.multiplyScalar(1.03),u.material===1&&b.multiplyScalar(.83),u.material===4&&b.multiplyScalar(1.15),c.tri(_,b,u.material===1)}c.flush();for(let{at:u,color:_,r:d,strength:y}of p.glows)d<19||Vt(l,u[0]*x,u[1]*x,u[2]*x,x*d*2.04,_,y*.82);for(let{at:u,color:_,length:d}of p.flags)f.push(yo(l,u[0]*x,u[1]*x,u[2]*x,_,d*x*1.45,d*x*.66)),Hn(l.children[l.children.length-1]);let m=n*(i?1.79:2.2),g=i===0?7631705:i===1?5605762:5268859;h.drum(0,-.94,0,m*.93,.89,M1[i],14,m),h.drum(0,-.13,0,m+.016,.103,g,14,m),i===1&&h.drum(0,-.07,0,m,.085,1469817,16,m);for(let u=0;u<21;u++){let _=u*Et/21,d=Math.cos(_),y=Math.sin(_);if(y>.55&&Math.abs(d)<.58)continue;let M=.26+v()*.42,b=d*m,S=y*m;h.stone(b,-.35,S,.19+v()*.26,M,.32,Ut(M1[i],1+v()*.45),_),u%3!==2&&i!==2&&(h.stone(b,M-.41,S,.24,.17,.23,Ut(A4[i],.88+v()*.33),_+.3),y<.28&&C4(h,b,M-.31,S,.52+v()*.93,i?1532513:2382935))}if(i===2){for(let _ of[-1,1]){h.block(.97*_,0,.62,1.07,.09,.19,9919822);for(let d=0;d<6;d++)h.block((.56+d*.157)*_,.089,.62,.105,.025,.09,16755815,0,!0)}let u=p.accents.find(_=>_.type==="beacon");if(u){let[_,d,y]=u.at,M=tt(l,_*x,(d-1)*x,y*x),b=tt(M,0,0,10*x),S=M.position.clone().applyQuaternion(l.quaternion),E=s.end.x-s.x-S.x,T=s.end.z-s.z-S.z,w=Math.atan2(E,T),R=Jl(.022,.53,.59);R.scale.y=4.08*n,R.rotation.x=-Math.atan2(Math.hypot(E,T)-b.position.z,S.y-.49),R.position.set(0,-R.scale.y/2,0).applyQuaternion(R.quaternion),b.add(R),Vt(b,0,0,.004,.53,16772530,.81),f.push(C=>{M.rotation.y=w+(.75-w)*(.5+.5*Math.sin(C*.55))-a})}}return h.flush(),tr(o,0,-.505,0,m*3.5,m*3.25,464425,.83,!0),{root:o,radius:m,dim:w1(o),update(u){for(let _ of f)_(u)}}}function E1(e,t,r,i){let n=tt(e,t,0,r),a=xt(n);n.scale.setScalar(i);let s=(o,l,c,h,f=36,p=!1)=>a.drum(0,l,0,o,c,h,f,o,p);s(1.94,-.84,.53,Eo),s(2.03,-.33,.09,Nd),s(2.08,-.25,.12,2371914),s(2.075,-.134,.065,ga),s(2.025,-.074,.07,3621206),s(1.8,-.003,.017,ga),s(1.765,.014,.009,2175048),s(1.48,.023,.008,9856063),s(1.45,.031,.008,2306894);for(let o=0;o<24;o++){let l=o*Et/24,c=Math.sin(l),h=Math.cos(l);if(a.block(c*1.912,.002,h*1.912,o%3?.036:.09,.018,o%3?.095:.135,o%3?ga:E4,l,o%3===0),o%3)continue;let f=(x,v)=>[h*x+c*v,.045,-c*x+h*v],p=f(0,o%2?1.04:1.42);a.tri([f(-.31,.43),p,f(0,.256)],9922111),a.tri([f(0,.256),p,f(.31,.43)],14921065)}s(.6,.046,.016,ga,16),s(.536,.062,.01,Eo,16);for(let o of[-1,1]){S1(n,a,o*1.76,.79,.34,16761434);for(let l=0;l<4;l++){let c=.72+l*.161;a.block(Math.sin(c)*o*1.97,0,Math.cos(c)*1.97,.27,.18,.105,5325137,o*c),a.block(Math.sin(c)*o*1.97,.18,Math.cos(c)*1.97,.28,.038,.118,ga,o*c)}}return a.flush(),tr(n,0,-.51,0,6,5.82,398374,.9,!0),n}function A1(e,t,r,i,n,a){let s=r.x-t.x,o=r.z-t.z,l=Math.hypot(s,o),c=tt(e,t.x,0,t.z),h=xt(c);c.rotation.y=Math.atan2(s,o);let f=Math.min(l*.36,i*.96),p=Math.max(f+.42,l-n),x=p-f,v=a?.919:1.04,m=(p+f)/2,g=Math.ceil(x/.312),u=x/g;h.block(0,-.233,m,v,.235,x+.11,2629943),h.block(0,-.182,m,v+.026,.05,x+.08,11301185);for(let S=0;S<g;S++){let E=f+(S+.5)*u;h.block(0,.005,E,v-.1,.037,u*.956,[6180945,7100243,7494740,6312022][S%4]),S%3===1&&h.block(0,.043,E,.068,.012,.068,16764281,Bt/4,!0)}let _=p-.87,d=Math.min(_,a?Math.max(2.43,1.32*l/Math.abs(s)):4.1),y=Math.round((_-d)/2.8);for(let S of[-1,1]){let E=S*v*.5;h.block(E,.008,m,.096,.069,x+.039,Nd),h.block(E,.078,m,.025,.012,x,16764281,0,!0);for(let T=0;T<=y;T++){let w=y?d+T*(_-d)/y:(d+_)/2;h.block(E,-.92,w,.18,.997,.192,Eo),S1(c,h,E,w,.22,vc[a],.9)}}h.drum(0,-.55,p,.67,.56,Eo,12,.715),h.drum(0,.009,p,.733,.036,ga,12),h.drum(0,.046,p,.664,.019,3880770,12),h.block(0,-.32,p+.53,.82,.35,1.12,6837581),h.flush();let M=w1(c);tr(c,0,-.506,m,v*2.36,x+1.1,331294,.68,!0);let b=tr(c,0,.068,0,1.38,1.87,vc[a],0);return{dim:M,focus(S,E){b.position.z=Math.min(p,Math.max(f,S*(l-n+.047)+.16)),b.material.opacity=E*.74}}}var Fd={dawn:[2434643,16757654,1586523,5277088,6444413,16767428],day:[1059157,10216427,735590,2394513,3235449,16773071],dusk:[2366280,16749146,2105418,5455475,6437203,16761991],night:[527910,4282763,464942,737618,1518920,16768416]};function C1(e,t){return(t===1?[268842,5622713,333609,942439,1065554,16771001]:t===2?[658724,14576216,725032,2701136,2369340,16764598]:t===0?Fd.dusk:Fd[e]||Fd.night).map(i=>new ze(i))}var R1=`
 varying vec3 pt;varying vec2 clip;
 void main(){
    pt=(modelMatrix*vec4(position,1.)).xyz;
    vec4 p=projectionMatrix*viewMatrix*vec4(pt,1.);
    clip=p.xy/p.w*.5+.5;
    gl_Position=p;
 }`,L1=`
 varying vec3 pt;varying vec2 clip;
 uniform vec3 zenith,rim,deep,lagoon;
 uniform float time,night;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float noise2(vec2 p){
    vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y);
 }`,L4=L1+`
 void main(){
  vec2 q=vec2(pt.x,pt.y);
  float h=smoothstep(.69,1.,clip.y);
  vec3 col=mix(rim,zenith,h);
  vec2 cell=floor(q*18.);
  float stars=hash(cell);
  col+=smoothstep(.9975,1.,stars)*(.55+.45*sin(2.*time+cell.x))*vec3(.81,.93,1.)*night;
  vec2 u=floor(q*16.)/16.*vec2(.29,.7)+vec2(time*.021,0.);
  float f=.65*noise2(u)+.28*noise2(u*2.51)+.07*noise2(u*4.15);
  col=mix(col,rim,smoothstep(.48,.77,f)*.44);
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`,I4=L1+`
 uniform vec3 ports[3];uniform vec3 neon[3];
 uniform vec4 solar;uniform vec3 shine;
 void main(){
  vec2 cell=floor(pt.xz*vec2(10.,23.));
  vec2 q=cell/vec2(10.,23.);
  vec2 u=vec2(q.x*.66,q.y*2.5-time*.53);
  float band=noise2(u)*.74+noise2(vec2(q.x*1.7+time*.14,q.y*8.+time*.31))*.26;
  vec3 col=mix(deep,lagoon,.13+noise2(q*.39+time*.015)*.73);
  col*=.68+.49*band;
  float glimmer=.8*smoothstep(.79,.95,band)+.11*smoothstep(.71,.81,band);
  col+=vec3(.12,.27,.29)*glimmer;
  for(int i=0;i<3;i++){
    vec2 d=q-ports[i].xy;
    float r=length(d)-ports[i].z;
    float ray=d.x+sin(u.y*2.+time)*.18;
    float k=exp(-abs(ray)*1.4)*exp(-abs(d.y)*.263);
    float l=exp(-abs(r)*1.12);
    float crest=.5+.5*sin(8.*r+band*3.-time*1.28);
    col+=neon[i]*(k*(.056+glimmer*.64)+l*(.075+crest*crest*.112));
    col+=l*vec3(.026,.124,.105)*smoothstep(.45,.74,band);
    col+=neon[i]*.42*smoothstep(.94,.99,crest)*smoothstep(.56,.9,band)*l;
  }
  col=mix(col,rim,.38*smoothstep(.61,.91,clip.y)*(.81+band*.19));
  // A ruffled reflection lives in the water plane. Geometry in front of it
  // occludes it naturally, including the towers at high sun.
  vec2 d=pt.xz-solar.xy;
  float wind=sin(53.*q.y+time*1.27)*.041+(band-.49)*.115;
  float r=length(vec2(d.x+wind,d.y*.78))/solar.z;
  float trail=exp(-abs(d.x+wind*2.)*2.7-abs(d.y)*.39);
  float disc=1.-smoothstep(.88,1.02,r);
  float scatter=exp(-r*.913)*.82+trail*(glimmer*1.36+.62*smoothstep(.48,.86,band));
  col+=shine*(scatter+disc*(1.21+.28*band))*solar.w;
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`;function I1(e,t,r,i,n,a){let[s,o,l,c,h]=i,f=tt(e),p={time:{value:0},night:{value:+n},zenith:{value:s},rim:{value:o},deep:{value:l},lagoon:{value:c},ports:{value:r.map(w=>new X(w.x,w.z,w.radius))},neon:{value:vc.map(w=>new ze(w))}},x={value:new wt},v={value:new ze},m=new Nt(new Fl(102,24,12),new vr({vertexShader:R1,fragmentShader:L4,depthWrite:!1,side:gr,uniforms:{...p,slope:{value:0}}}));m.renderOrder=-4,f.add(m);let g=(a>=0?r[a].z:r[0].z)-(t.wide?4.25:5.55),u=new Nt(new yi(112,88,6,4),new vr({vertexShader:R1,fragmentShader:I4,uniforms:{...p,solar:x,shine:v,foam:{value:1}}}));u.rotation.x=-Math.PI/2,u.position.set(0,-.514,g+43.6),u.renderOrder=-2,f.add(u);let _=xt(f),d=er(1240);for(let w=0;w<3;w++)for(let R=-33;R<34;){let C=g-w*1.72-(.6+d()*1.67),A=1+d()*2.33,L=(.32+w*.417+d()*1.51)*(.44+.56*Math.min(1,Math.abs(R)/6)),P=Ut(h,.52+w*.14+d()*.28).lerp(o,.045+.054*w*w);if(_.stone(R,-1.31,C,A,L+1.08,2.08,P,d()*Et),w===0&&a!==2)for(let I=0;I<6;I++){let F=L*.54+.35+d()*1.1,D=R+d()*2.52-1.27,B=C+1.58+d()*.65;for(let G=0;G<3;G++)_.drum(D,-.62+G*F*.24,B,F*(.315-G*.06),F*.614,Ut(h,.42+G*.22).lerp(o,.025),6,0)}w===0&&a===2&&_.block(R,-1,C,1,.62+d()*3.5,2,P),R+=A*.73}let y=Math.min(19,t.w/t.unit),M=t.h/t.unit;for(let w of[-1,1])for(let R=0;R<28;R++){let C=g+R*(M*1.62+7)/28,A=.4+.6*Math.cos(R*1.11),L=.5*y+.91+.61*A,P=w*(L+d()*.52),I=.52+d()*1.35,F=Ut(h,.3+d()*.44);if(_.stone(P,-.54,C,1.55,I,1.81,F,C),R%3){let D=I-.6,B=.64+d(),G=w*(L-.39);for(let q=0;q<3;q++)_.drum(G,D+q*.31*B,C,B*(.54-.102*q),B*.95,Ut(F,.87+q*.32),6,0)}}_.flush(!1);let b=Array.from({length:17},(w,R)=>{let C=(1+R%2*.36)*(.39*y)*(R%2?-1:1),A=g+d()*M*1.5,L=d()*2;return{point:Vt(f,C,L,A,.11+d()*.16,16765842),y:L,x:C}}),S=r[a<0?0:a],E=new ze(16750386),T=new ze(16776171);return(w,R)=>{p.time.value=w;let C=S.x+.358*y*R.x,A=S.z-1.6-1.42*R.altitude;x.value.set(C,A,.427+.13*(1-R.altitude),R.day*(a===2?.38:1)),v.value.copy(E).lerp(T,R.white);for(let[L,{point:P,x:I,y:F}]of b.entries())P.position.x=I+.72*Math.sin(w*.27+L),P.position.y=F+.255*Math.cos(w*.53+L*.8),P.material.opacity=.48+.39*Math.sin(w*.92+L*4)}}var zd=.667,Od=e=>Math.atan2(Math.sin(e),Math.cos(e)),P1=(e,t)=>(e-t.h*.5)/t.unit/Math.sin(zd);function P4(e,t,r){let i=new ns(t[5],r?2.13:2.42);i.position.set(-11,18,6),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),Object.assign(i.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:58}),i.shadow.bias=-38e-5,i.shadow.normalBias=.014;let n=new Ol(r?12046847:16186367,12681829,r?1.46:1.76),a=new ns(9953279,1.46);return a.position.set(7,6,-9),e.add(i,n,a),i}function D4(e,t,r){let i=Ql(e,t,r,!0),{root:n,body:a,left:s,right:o,head:l,footA:c,footB:h}=i;a.children[0].material.color.setScalar(.83),a.traverse(Hn);let f=c.position.y,p=h.position.y;a.position.z=-6*.00558;let x=tr(n,0,.004,0,1.48,1.08,593187,.91,!0),v=-.22;function m(g,u,_,d,y,M,b){v+=Od(u-v)*(b?1:1-Math.exp(-M*17)),n.position.set(g.x,g.y,g.z),n.rotation.y=v;let S=Math.sin(_)*d,E=Math.cos(_)*d;a.position.y=82*.00558-.432+.043*Math.abs(E),a.rotation.x=d*.084,a.rotation.z=S*.032,l.rotation.y=.53*xr(Od(u-v),-.62,.62)+Math.sin(y*.63)*.126*(1-d),l.rotation.x=-.067+.032*E,c.rotation.x=S*.7,h.rotation.x=-S*.7,c.position.y=f+.158*Math.max(0,E),h.position.y=p+.158*Math.max(0,-E),s.rotation.x=-S*.82,o.rotation.x=S*.82,s.rotation.z=-.078,o.rotation.z=.078,x.material.opacity=.81-.19*Math.abs(E)}return{walk:m,root:n}}function D1(e,t,r){let i=new zn(-1,1,1,-1,.1,195),n=new is,a=new ze(16776693),s=new ze(16310723),o,l,c,h,f,p,x,v=-1,m=!0,g="night",u=0,_=!1,d=!1,y=0,M,b=-1/0,S=!1,E=null,T=1.67,w=-1,R=-1,C=0,A=0,L=!0;function P(Z,re,he=0,j=0){!Z||!re||o&&o.w===Z&&o.h===re&&o.top===he&&o.bottom===j||(o=gc(Z,re,he,j),m=!0)}function I(Z){let re=kd.indexOf(Z.focus),he=Z.result&&re>=0,j=Z.sky||"night",ee=Number(Z.avatar)||0;(g!==j||d!==!!he||he&&re!==R)&&(m=!0),h&&u!==ee&&(ps(h.root),h=null),R!==re&&(S=!!l&&re>=0&&!he&&!Z.still),g=j,u=ee,d=!!he,R=re,_=!!Z.still,y=Z.aside||0,(_||d||!l)&&(w=R,C=w===-1?0:1,A=0,L=!0),w===-1&&R>=0&&(w=R)}function F(){l&&(ps(l),f.shadow.dispose?.(),l=h=p=null)}function D(){F(),v=d?R:-1,l=tt(n);let Z=C1(g,v),re=g==="night"||v===2;f=P4(l,Z,re);let he=o.wide;c={x:0,y:.072,z:P1(o.hub,o)};let j=he?1.06:1;p=o.zones.map(({id:ee,x:ne,y:de},J)=>{let ae=(J?1.77:2.16)*j,te={x:(ne-o.w/2)/o.unit,z:P1(de,o),radius:ae};if(d&&J!==R)return te;let N=J===1?.33:J===2?-.36:0,pe=(J===0?3.03:1.97)*j,we=te.z-c.z,Be=Math.hypot(te.x,we),xe=xr(1-pe/Be);return te.end={x:te.x*xe,z:c.z+we*xe},te.length=Be*xe,te.bearing=Math.atan2(te.x,we),te.city=T1(l,t,ee,J,j,N,te),te.city.root.position.set(te.x,0,te.z),d||(te.road=A1(l,c,te,1.97,pe,J)),te}),d||E1(l,0,c.z,1),x=I1(l,o,p,Z,re,v),m=!1}function B(Z){if(A=0,w<0||_||d)return;let re=R===w,he=re?w===0?.93:.8:R>=0?.18:.51,j=xr(C+(re?1:-1)*Z/he);A=Math.sign(j-C),S&&re&&C<.84&&j>=.84&&(S=!1,r?.()),C=j,!C&&!re&&(w=R,A=0)}function G(Z){if(!o)return;let re=E==null?0:xr((Z-E)/1e3,0,.144);E=Z,m&&D(),_||(T+=re,B(re));let he=_?2:T,j=je(C),ee={x:0,z:0},ne=0,de=zd,J=o.unit,ae=.5,te=.5,N={...c};if(w>=0){let xe=p[w],qe=y>0&&!d,Se=Math.min((o.w-y)*.75/(w===0?5.28:4.74),o.h*(d?.046:qe?.103:w===0?.052:.059))/o.unit;J=o.unit*Math.pow(Se,j);let ht=je((C-.065)/.891);N.x=xe.end.x*ht,N.z=At(c.z,xe.end.z,ht),N.y=.042+.03*(1-je((ht*xe.length-.46)/.27))+.023*je((.8-(1-ht)*xe.length)/.25),ee={x:xe.x*j,z:xe.z*j},de=At(zd,d?.412:w===0?.532:.41,j),ne=[0,-.23,.23][w]*j,ae=At(.5,.5-y*.5/o.w,j),te=At(.5,d?.262:qe?.553:.294,j)-(!d&&!qe?.054*Math.sin(Bt*j):0),d||xe.road.focus(ht,Math.sin(ht*Bt))}if(!d){h||(h=D4(l,u,1.03));let xe=p[w],qe=xe?xe.bearing:-.22,Ce=A?xr(Math.min(C,1-C)*8):0,Se=-.22;xe&&(Se=A<0?qe+Bt:qe,Se+=Od((w===0?0:-.42)-Se)*je((C-.843)/.157),C<.07&&A<0&&(Se=-.22));let ht=je((C-.065)/.891)*(w===0?5.5:3.5)*Et;h.walk(N,Se,ht,Ce,he,re,L)}L=!1;for(let[xe,qe]of p.entries()){if(!qe.city||(qe.city.update(he),d))continue;let Ce=xe===w||w<0?1:1-je((C-.32)/.57);qe.city.dim(Ce),qe.road.dim(Ce)}(!M||Z-b>=15e3)&&(M=nc(),b=Z),f.position.set(14*M.x,12+10*M.altitude,6),f.color.set(16753764).lerp(a,M.white).lerp(s,1-M.day),f.intensity=1.81+.28*M.day,x(he,M);let pe=o.w/J,we=o.h/J;i.left=-ae*pe,i.right=pe*(1-ae),i.top=te*we,i.bottom=-(1-te)*we;let Be=St(ee.x,0,ee.z);i.position.set(Be.x+42*Math.sin(ne)*Math.cos(de),42*Math.sin(de),Be.z+42*Math.cos(ne)*Math.cos(de)),i.lookAt(Be),i.updateProjectionMatrix(),i.updateMatrixWorld(!0),e(n,i,v<0?g==="dusk"?0:1:v,he,null,0,0)}function q(){return!_&&!d&&(R!==w||w>=0&&C<1)}return{resize:P,accept:I,frame:G,active:q,progress:()=>C,pause(){S=!1,E=null,b=-1/0},dispose:F}}function U1(e,t){let r=e.parentElement,i=r.querySelector(".lobby-foot"),n=r.querySelector(".welcome"),a=Array.from(r.querySelectorAll('.gateways [data-act="choose"]')),s=D1((...A)=>c(...A),mc,t),o,l,c,h,f=0,p=0,x="",v=!1,m=!1,g=!1,u=()=>g||m||document.hidden||!e.isConnected;function _(){f&&cancelAnimationFrame(f),f=0,s.pause()}function d(){h?.removeEventListener("webglcontextlost",y),c?.dispose?.(),l?.dispose?.(),l?.forceContextLoss?.(),l=c=null,x=""}function y(A){A.preventDefault(),g||(d(),v=!0,T(o))}function M(){let A=e.getBoundingClientRect(),L=Math.round(A.width),P=Math.round(A.height);if(!L||!P)return!1;let I=n?Math.round(n.getBoundingClientRect().bottom-A.top)+7:0,F=i?Math.round(A.bottom-i.getBoundingClientRect().top)+8:0,D=gc(L,P,I,F);a.forEach((Z,re)=>{let{left:he,top:j,width:ee,height:ne}=D.zones[re],de="left:"+he+"px;top:"+j+"px;width:"+ee+"px;height:"+ne+"px";Z.getAttribute("style")!==de&&Z.setAttribute("style",de)});let B=0;if(o.result){let Z=r.querySelector(".play-surface")?.getBoundingClientRect();Z&&(B=Math.max(0,L-Z.width-2*(Z.left-A.left)))}else if(o.focus&&(L>=850||L>P&&P<=470)){let Z=document.querySelector("dialog[open][data-kind=config]");Z&&(B=Z.offsetWidth+Math.min(L*.062,84))}s.resize(L,P,I,F),s.accept({...o,aside:B}),l||(h=document.createElement("canvas"),[l,c]=dc(h,v),v||h.addEventListener("webglcontextlost",y),e.dataset.surface=v?"cpu":"gl");let G=Math.min(devicePixelRatio||1,1.75,1640/Math.max(L,P)),q=[L,P,G].join("/");return q!==x&&(l.setPixelRatio(G),l.setSize(L,P,!1),x=q),!0}function b(A){s.frame(A),h.parentElement!==e&&e.replaceChildren(h);let L=s.active()?"walking":"rest";e.dataset.motion!==L&&(e.dataset.motion=L);let P=!o.focus&&s.progress()>.18;e.classList.contains("returning")!==P&&e.classList.toggle("returning",P),p=A}function S(){if(_(),d(),!v)return v=!0,T(o);e.dataset.surface="unavailable"}function E(A){if(f=0,u())return _();let L=s.active()?v?16:45:v?6:20;if(A-p>1e3/L-1)try{b(A)}catch{return S()}o.still||(f=requestAnimationFrame(E))}function T(A,L=m){if(o=A,m=L,!A||u())return _();try{if(!M())return;b(performance.now())}catch{return S()}!f&&!o.still&&(f=requestAnimationFrame(E))}let w=()=>T(o),R=typeof ResizeObserver<"u"?new ResizeObserver(w):null;for(let A of[e,n,i])A&&R?.observe(A);document.addEventListener("visibilitychange",w),window.addEventListener("resize",w);function C(){g=!0,_(),R?.disconnect(),document.removeEventListener("visibilitychange",w),window.removeEventListener("resize",w),s.dispose(),d(),e.replaceChildren(),e.removeAttribute("data-motion")}return{host:e,update:T,dispose:C}}var xc=[[0,"night","今夜玩哪一局？"],[5,"dawn","早安，开一局？"],[10,"day","今天玩哪一局？"],[17,"dusk","傍晚，来一局？"],[20,"night","今晚玩哪一局？"]];function Ao(e=new Date){let t=e.getHours(),r=xc.length-1;for(;r&&t<xc[r][0];)r--;let[,i,n]=xc[r];return{id:i,title:n,file:(i==="night"?"wintergarden":i)+".webp"}}function k1(e,t=()=>new Date){let r=null;function i(){r!==null&&clearTimeout(r),r=null}function n(){i();let a=t(),s=new Date(a.getTime()),o=xc.find(([l])=>l>a.getHours());s.setHours(o?o[0]:24,0,0,0),r=setTimeout(n,Math.max(50,s.getTime()-a.getTime()+25)),typeof r?.unref=="function"&&r.unref(),e(Ao(a))}return{start:n,stop:i}}var N1={pawn:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zM8 4h4v4H8zM4 8h4v4H4zm4 4h4v4H8zm-4 4h4v4H4zM16 4h4v4h-4zm-4 4h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4z"/>',cube:'<path d="M14 4h4v2h-4zm-4-2h4v2h-4zM6 8h4v2H6zm0 10h4v2H6zm4-8h4v2h-4zm0 10h4v2h-4zm4-12h4v2h-4zm0 10h4v2h-4zM6 4h4v2H6zM2 6h4v2H2zm0 10h4v2H2zM18 6h4v2h-4zm0 10h4v2h-4z"/>  <path d="M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2z"/>',photo:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-4 8h2v2h-2zm-2 2h2v2h-2zm4 0h2v2h-2zm-8 0h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z"/>  <path d="M20 16h2v2h-2zM8 16h2v2H8zm-2 2h2v2H6zM8 6h2v2H8zM6 8h2v2H6zm2 2h2v2H8zm2-2h2v2h-2z"/>',expand:'<path d="M4 13h16v-2H4zm7-8h2V3h-2zM9 7h4V5H9zm4 0h2V5h-2zm2 2h2V7h-2zM7 9h8V7H7zm4 10h2v2h-2zm-2-2h4v2H9zm4 0h2v2h-2zm2-2h2v2h-2zm-8 0h8v2H7z"/>',pivot:'<path d="M17 5h2v2h-2zM5 17h2v2H5zm6-14h2v6h-2zM9 1h2v8H9zm0 8h2v2H9zm10 8H9v2h10zM5 7H3v10h2z"/>  <path d="M13 15h-2v6h2zm2-2h-2v8h2zm0 8h-2v2h2zM5 5h10v2H5zm14 12h2V7h-2z"/>',people:'<path d="M5 2h6v2H5zm10 0h4v2h-4zM5 10h6v2H5zm10 0h4v2h-4zm4-6h2v6h-2zm-8 0h2v6h-2zM3 4h2v6H3zM0 18h2v4H0zm14 0h2v4h-2zm8 0h2v4h-2zM4 14h8v2H4zm12 0h4v2h-4zM2 16h2v2H2zm10 0h2v2h-2zm8 0h2v2h-2z"/>',clock:'<path d="M6 2h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zm-2-2h2v2h-2zM4 4h2v2H4zm2 18h12v-2H6zm12-2h2v-2h-2zM4 20h2v-2H4zm7-14h2v7h-2zm2 7h2v2h-2zm2 2h2v2h-2z"/>',history:'<path d="M6 2h14v2H6zm0 18h14v2H6zM20 4h2v16h-2zM4 4h2v16H4z"/>  <path d="M2 7h6v2H2zm0 4h6v2H2zm0 4h6v2H2zM16 4h2v16h-2z"/>',speaker:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm10 0h-4v-2h4v2ZM7 10H5v4h2v2H3V8h4v2Zm14 6h-2V8h2v8Zm-4-2h-2v-4h2v4ZM9 8H7V6h2v2Zm10 0h-4V6h4v2Z"/>',mute:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm-2-8H5v4h2v2H3V8h4v2Zm10.001 5.224h-2v-2H17v-2h-1.999v-2h2v2H19v2h-1.999v2Zm3.999 0h-2v-2h2v2Zm0-4h-2v-2h2v2ZM9 8H7V6h2v2Z"/>',book:'<path d="M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z"/>',arrow:'<path d="M4 11v2h16v-2zm12 2v2h2v-2zm-2 2v2h2v-2zm-2 2v2h2v-2zm4-6V9h2v2z"/>  <path d="M14 15V7h2v8zm-2 2V5h2v12z"/>',right:'<path d="M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z"/>',down:'<path d="M13 16h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 10H5V8h2v2Zm12 0h-2V8h2v2Z"/>',back:'<path d="M20 11v2H4v-2zM8 13v2H6v-2zm2 2v2H8v-2zm2 2v2h-2v-2zm-4-6V9H6v2z"/>  <path d="M10 15V7H8v8zm2 2V5h-2v12z"/>',close:'<path d="M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z"/>',key:'<path d="M11 18H3V16H11V18ZM23 15H21V18H17V16H19V13H21V11H11V8H13V9H23V15ZM3 16H1V8H3V16ZM17 16H15V15H13V16H11V13H17V16ZM9 14H5V10H9V14ZM11 8H3V6H11V8Z"/>',ticket:'<path d="M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM4 8h16v4H4zm2 6h6v2H6z"/>',check:'<path d="M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z"/>',plus:'<path d="M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z"/>',copy:'<path d="M8 6h12v2H8zM4 2h12v2H4zm2 6h2v12H6zM2 4h2v12H2zm6 16h12v2H8zM20 8h2v12h-2zm-4-4h2v2h-2zM4 16h2v2H4z"/>',chat:'<path d="M20 2H4v2h16zm0 14H6v2h14zm2-12h-2v12h2zM4 4H2v18h2zm2 14H4v2h2zm0-6h4v2H6zm0-4h8v2H6z"/>',send:'<path d="M4 19h4v2H2v-8h2v6Zm8 0H8v-2h4v2Zm4-2h-4v-2h4v2Zm4-2h-4v-2h4v2Zm-10-2H4v-2h6v2Zm12 0h-2v-2h2v2ZM8 5H4v6H2V3h6v2Zm12 6h-4V9h4v2Zm-4-2h-4V7h4v2Zm-4-2H8V5h4v2Z"/>',star:'<path d="M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4z"/>',cards:'<path d="M6 8h12v2H6zm0 4h8v2H6zM4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2z"/>',eye:'<path d="M16 20H8v-2h8v2Zm-8-2H4v-2h4v2Zm12 0h-4v-2h4v2ZM4 16H2v-2h2v2Zm10-6h-2v2h2v-2h2v4h-2v2h-4v-2H8v-4h2V8h4v2Zm8 6h-2v-2h2v2ZM2 14H0v-4h2v4Zm22 0h-2v-4h2v4ZM4 10H2V8h2v2Zm18 0h-2V8h2v2ZM8 8H4V6h4v2Zm12 0h-4V6h4v2Zm-4-2H8V4h8v2Z"/>',lock:'<path d="M5 8h14v2H5zm0 12h14v2H5zM3 10h2v10H3zm16 0h2v10h-2zM7 4h2v4H7zm2-2h6v2H9zm6 2h2v4h-2z"/>',replay:'<path d="M13 20H9V18H13V20ZM19 16H21V18H19V20H17V18H15V16H17V8H19V16ZM9 18H7V16H9V18ZM7 6H9V8H7V16H5V8H3V6H5V4H7V6ZM15 16H13V14H15V16ZM23 16H21V14H23V16ZM3 10H1V8H3V10ZM11 10H9V8H11V10ZM17 8H15V6H17V8ZM15 6H11V4H15V6Z"/>',flag:'<path d="M4 2h2v20H4z"/>  <path d="M4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z"/>',play:'<path d="M15 11h-2V9h2zm0 4h-2v-2h2zm-2 2h-2v-2h2zm0-8h-2V7h2zm-2-2H9V5h2zM9 21H7V3h2zm6-8h2v-2h-2zm-6 4h2v2H9z"/>',crown:'<path d="M3 3h2v12H3zm16 0h2v12h-2zm-8 0h2v2h-2zM9 5h2v2H9zM5 5h2v2H5z"/>  <path d="M3 3h2v2H3zm4 4h2v2H7zm6-2h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2zM5 15h14v2H5zm-2 4h18v2H3z"/>',shuffle:'<path d="M10 19H2v-2h8v2Zm12 0h-8v-2h8v2Zm-10-2h-2v-6h2v6Zm6-10h2v2h2v2h-2v2h-2v2h-2v-4h-4V9h4V5h2v2ZM8 11H2V9h6v2Z"/>',spy:'<path d="M15 10h5v2h-5zM4 10h5v2H4zm16 2h2v5h-2zM9 12h2v5H9zm4 0h2v5h-2zM2 12h2v5H2zm13 5h5v2h-5zM4 17h5v2H4zm7-5h2v2h-2zM2 6h2v6H2zm18 0h2v6h-2zM4 4h2v2H4zm14 0h2v2h-2zM6 12h3v2H6zm11 0h3v2h-3zM4 14h2v3H4zm11 0h2v3h-2zm-9 2h3v1H6zm11 0h3v1h-3zm-9-2h1v2H8zm11 0h1v2h-1z"/>',shield:'<path d="M4 2h16v2H4zM2 4h2v10H2zm18 0h2v10h-2zM4 14h2v2H4zm2 2h2v2H6zm4 4h4v2h-4zm10-6h-2v2h2zm-2 2h-2v2h2zm-2 2h-2v2h2zm-6 0H8v2h2z"/>',mask:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',dossier:'<path d="M4 4h6v2H4zm0 14h16v2H4zM20 8h2v10h-2zM2 6h2v12H2zm8 0h10v2H10z"/>',case:'<path d="M2 8h2v12H2zm18 0h2v12h-2zM4 6h16v2H4zm0 14h16v2H4zM8 4h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2z"/>',focus:'<path d="M5 1h14v2H5zM3 3h2v2H3zm0 16h2v2H3zm16 0h2v2h-2zm0-16h2v2h-2zm2 2h2v14h-2zM5 21h14v2H5zM1 5h2v14H1zm8 0h6v2H9zM5 9h2v6H5zm4 8h6v2H9zm8-8h2v6h-2zm-6 0h2v2h-2zM7 7h2v2H7zm0 8h2v2H7zm8 0h2v2h-2zm0-8h2v2h-2zm-6 4h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2z"/>',menu:'<path d="M20 18H4v-2h16v2Zm0-5H4v-2h16v2Zm0-5H4V6h16v2Z"/>',pair:'<path d="M7 2h14v2H7zm0 14h14v2H7zm-4 4h14v2H3zM5 4h2v12H5zM1 8h2v12H1zm20-4h2v12h-2zm-4 6h2v2h-2zm2 2h2v2h-2zm-4 0h2v2h-2zm-2 2h2v2h-2zm-2-8h2v2h-2zM9 8h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2zM3 6h2v2H3zm14 12h2v2h-2z"/>',moon:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',undo:'<path d="M18 20h-6v-2h6v2Zm2-2h-2v-8h2v8Zm-10-4H8v-2H6v-2H4V8h2V6h2V4h2v4h8v2h-8v4Z"/>',trophy:'<path d="M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z"/>'};var Tt={avalon:{name:"阿瓦隆",type:"阵营推理",time:"30–60",min:5,max:10,intro:"三次远征成功，守住梅林。",steps:[["秘密身份","好人要完成三次任务，邪恶阵营要破坏三次。梅林认得大部分坏人，却不能暴露自己。"],["组队与投票","队长点棋子选人，讨论后分别点「发言完毕」，再投票。同意过半才出发。连续三次否决后，下一支队伍讨论完直接出发。"],["执行任务","队员秘密出牌。好人只能出成功，坏人可选失败。通常有一张失败牌就失败，7 人及以上的第四轮需要两张。"],["最后的机会","好人完成三次任务后，刺客还有一次机会指出梅林。命中则邪恶阵营翻盘，猜错则好人获胜。"]],hint:"第一次玩？当好人就观察投票，当坏人也可以先帮忙完成任务。"},undercover:{name:"谁是卧底",type:"语言推理",time:"10–20",min:3,max:8,intro:"说出线索，找出拿到不同词的人。",steps:[["看自己的暗号","多数人拿到同一个词，卧底拿到另一个相近的词。只有暗号是确定的，谁都可能是卧底。"],["描述暗号","每人说一个特征，不要直接说出暗号。说完请点「发言完毕」。线上依次发言，线下自行决定先后。"],["投出怀疑对象","点一位玩家，再确认投票。最高票出局，平票时只在并列玩家中重投。出局后可以旁观。"],["揭晓胜负","找出所有卧底，平民获胜。场上卧底人数达到平民人数，卧底获胜。"]],hint:"第一句可以从使用场景说起，给自己留一点余地。"},cipher:{name:"无间风云",type:"警匪推理",time:"15–30",min:4,max:8,intro:"查清身份，保住己方首领。",steps:[["确认阵营","每人三张底牌。探长带领忠警，主谋带领黑警，首领牌优先。没有首领牌，就看忠诚与变节哪种更多。"],["每回合选一项行动","调查一张暗牌、领装备、拿枪牌或开枪。领装备和拿枪牌都要亮一张自己的暗牌，全部已亮则免。"],["瞄准与开枪","拿枪时先选目标，下次轮到你才能开枪。持枪时若调查或领装备，行动后可以改指。开枪后 24 秒自动结算，全员表态可提前结算。开枪者可在结算前撤回。"],["保护首领","没有人阻止时，目标亮出全部底牌。普通成员出局，首领第一次受伤并补装备，第二次出局。对方首领出局即胜。一人集齐两张首领牌则独赢。"],["使用装备","共 16 种装备，每人只留一件。有人开枪时，「证人保护」能阻止开枪，旁观者可用「替身通行证」代替目标。选「不干预」后就不能再用装备。"],["咖啡接手","在别人的回合打出咖啡，等对方结束后轮到你，再从你的位置继续。"]],hint:"初次试玩先查一张牌。只看到一张忠诚，还不能确定对方是忠警。"}},yr={good:"好人",evil:"邪恶",civilian:"平民",undercover:"卧底",honest:"忠警",crooked:"黑警",solo:"双面人"},ce=(e,t=20)=>`<svg class="glyph" aria-hidden="true" width="${t}" height="${t}" fill="currentColor" viewBox="0 0 24 24">${N1[e]||""}</svg>`,Ee=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function br(e,t=""){let r=lr(e);return`<span aria-hidden="true" class="portrait ${t}" data-animal="${r.name}"><img class="portrait-strip${r.duo?" duo-strip":r.masked?" masked-strip":""}" alt="" draggable="false" src="./art/${r.photo}" style="left:-${r.x}%;top:-${r.y}%"></span>`}var bs=e=>`<span aria-hidden="true" class="illustration ${e}"></span>`,Bd=e=>`<span class="metadata">${ce("people",17)} ${e.min}–${e.max} 人<i></i>${ce("clock",16)} ${e.time} 分钟</span>`,Hd=()=>'<span class="trim" aria-hidden="true"></span>';function F1(e){let t=Tt[e];return`<div class="guide ${e}"><div class="guide-banner"><div class="minor-heading">${ce("book")} 游戏规则</div>
    <h2 id="dialog-title">${t.name}${e==="cipher"?" · 雾港对峙":""}</h2>${Bd(t)}
    <p>${t.intro}</p></div>
    <ol>${t.steps.map(([r,i])=>`<li><div><strong>${r}</strong><p>${i}</p></div></li>`).join("")}</ol>
    <aside>${ce("star",16)}${t.hint}</aside></div>`}var ie=(e,t,r="plain",i=!1,n="")=>`<button type="button" class="${r}" data-act="${e}" ${i?"disabled":""} ${n}>${t}</button>`,va=(e,t,r,i="")=>ie(e,ce(t),"tool",!1,`aria-label="${r}" title="${r}" ${i}`);function z1(e){return`<canvas width="640" height="548" data-realm="${e}" class="miniature" aria-hidden="true"></canvas>`}var U4=(e,t)=>typeof e=="string"&&e.startsWith(t)&&/^[A-Za-z0-9_-]{32}$/.test(e.slice(t.length));function k4(e){let t=crypto.getRandomValues(new Uint8Array(24));return e+btoa(String.fromCharCode(...t)).replace(/\+/g,"-").replace(/\//g,"_")}function Vd(e,t,r){let i=["avalon","undercover","cipher"].includes(r)?"invite-"+r+".html":"",n=new URL("./"+i,e);return n.searchParams.set("room",String(t)),n.href}async function _c(e,t,r=""){let i=new AbortController,n=setTimeout(()=>i.abort(),r?15e3:8500);try{let a={"Content-Type":"application/json"};r&&(a["X-Roundtable-Book"]=r);let s=await fetch(e,{method:"POST",headers:a,body:JSON.stringify(r?{...t,avatar20:!0}:t),signal:i.signal,credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer"}),o=await s.json();if(s.status>=500)throw Error("暂时无法连接房间服务。");if(!s.ok||!o.ok)throw Object.assign(new Error(o.error||"操作没有完成，请重试"),{code:o.errorCode||"REQUEST",active:o.active});return o}finally{clearTimeout(n)}}function Ms(e){return Object.assign(new Error(e),{code:"STORAGE"})}function O1(e,t){if(!e)return null;let r=new URL(e),i=["127.0.0.1","localhost"].includes(r.hostname);if(r.protocol!=="https:"&&!i)throw Error("请使用安全的连接。");let n="WX1.",a=g=>U4(g,n),s=r.href,o="roundtable.wechat.v1";function l(){try{let g=t().getItem(o);return a(g)?g:null}catch{return null}}function c(g){if(!a(g))throw Ms("存档码格式不正确。");try{if(t().setItem(o,g),l()===g)return}catch{}throw Ms("请允许当前浏览器保存网站数据，再使用云存档。")}let h=l();function f(){if(!h){let g=l()||k4(n);c(g),h=g}if(l()!==h)throw Ms("此设备已切换存档，请刷新页面。");return h}async function p(g){let u=f(),_=await _c(s,g,u);if(h!==u||l()!==u)throw Ms("此设备已切换存档，请刷新页面。");return _}async function x(g){let u=g.trim();if(!a(u))throw Ms("请输入以 "+n+" 开头的完整个人存档码。");let _=await _c(s,{op:"book"},u);if(!_.profile)throw Ms("找不到这份存档，请核对后重试。");return{key:u,profile:_.profile,active:_.active}}function v(g){c(g),h=g}function m(){h&&h===l()&&t().removeItem(o),h=null}return{call:p,preview:x,use:v,forget:m,storageName:o,exists:()=>!!h,key:()=>h&&l()===h?h:null}}function yc(){let e=crypto.getRandomValues(new Uint8Array(1))[0]%bi.length;return{avatar:e,nickname:bi[e]}}function B1(){return'<span class="edition" title="微信和网页共用同一张桌">微信同桌</span>'}function Gd(e){return!e||!Tt[e.id]?"":ie("resume",ce("replay",16)+"继续"+Tt[e.id].name+" · "+Ee(e.code),"resume-room")}function H1(e){return`<div class="archive-bar"><div class="archive-note">${ce(e?"check":"key",17)}
    <span>${e?"已连接云存档":"保存名片或开局时建立云存档"}</span></div>
    ${ie("archive",e?"备份与恢复":"找回存档","inline")}</div>`}function V1(e,t){return`<div class="sheet archive">
    <div class="minor-heading">${ce("lock",17)} 仅自己可见</div><h2 id="dialog-title">个人云存档</h2>
    <p class="note">微信与网页共用同一份 WX1 存档。</p>
    ${t?`<div class="archive-person">${br(e.avatar)}
      <div><b>${Ee(e.nickname)}</b><small>个人资料和已结束的对局自动保存</small></div></div>
      <p>换设备前请备份个人存档码。凭它就能找回名片和战绩，这也是唯一的恢复凭证。</p>
      <div class="archive-warning">${ce("lock",18)}<span>请保存在安全的地方。邀请朋友只需要房间号，别把存档码发给任何人。</span></div>
      ${ie("copyBook",ce("copy",18)+"复制个人存档码","primary")}
      ${ie("revealBook",ce("eye",16)+"显示存档码","secondary",!1,'aria-pressed="false"')}
      <div class="secret-output" hidden><input id="backup-value" aria-label="我的个人存档码" readonly autocomplete="off" spellcheck="false"></div>`:"<p>已经玩过？输入之前备份的个人存档码，在这里继续使用自己的头像、昵称和对局记录。</p>"}
    ${ie("restoreBook",ce("key",17)+(t?"使用其他存档":"输入个人存档码"),t?"secondary":"primary")}
    <p class="privacy-note">无需注册。昵称和头像会显示给同桌玩家。个人记录保存游戏、时间、人数、自己的身份和赛果，不保存聊天内容与他人身份。房间闲置约四小时后失效。</p>
    <div class="archive-actions">
       ${ie("editCard","返回名片","inline")}
       ${t?ie("bookOptions","存档管理","inline"):""}
    </div></div>`}function G1(e){return`<form class="sheet archive" id="restore-book">
    <div class="minor-heading">${ce("key",17)} 跨设备恢复</div><h2 id="dialog-title">找回个人存档</h2>
    <p>请在原设备上点右上角头像，打开「备份与恢复」并复制存档码。</p>
    <label for="restore-value">个人存档码</label>
    <input id="restore-value" type="password" class="field" name="pass" maxlength="90" placeholder="WX1. …" autocomplete="off" autocapitalize="none" spellcheck="false" required>
    ${e?"<small>这会切换本机的存档。请先备份当前存档码，原记录会保留在云端。</small>":""}
    <button class="primary">核对存档</button>${ie("archive","返回","secondary")}</form>`}function $1(e){return`<div class="sheet archive"><h2 id="dialog-title">使用这份存档？</h2>
    <div class="archive-person">${br(e.avatar)}<strong>${Ee(e.nickname)}</strong></div>
    <p>确认后，本设备将同步这份名片和对局记录。</p>
    ${ie("useBook","确认使用","primary")}${ie("archive","取消","secondary")}</div>`}function W1(){return`<div class="sheet archive"><h2 id="dialog-title">存档管理</h2>
    <p>退出后本机将不再关联这份云存档。请先备份存档码，否则无法找回。</p>
    ${ie("archive","返回备份","primary")}
    ${ie("forgetBook","仅在本机退出","secondary")}
    ${ie("erasePrompt","删除我的云存档","danger")}</div>`}function j1(){return`<form class="sheet archive" id="erase-book">
    <h2 id="dialog-title">删除云存档？</h2>
    <p>删除后，所有设备上的这份名片、战绩和存档码都将失效。此操作无法撤销。</p>
    <label for="confirm-erase">请输入「删除」以确认</label>
    <input id="confirm-erase" name="confirm" class="field" required autocomplete="off" pattern="删除" maxlength="2">
    <button class="danger" disabled>永久删除</button>
    ${ie("archive","取消","secondary")}</form>`}function q1(e){return`<div class="sheet archive"><h2 id="dialog-title">已在另一张桌边</h2>
    <p>${Ee(Tt[e.id]?.name)} · ${Ee(e.code)}。一份存档只能占一个座位，回到原桌后可以继续或离开。</p>
    ${ie("resume","回到原桌","primary")}${ie("close","返回大厅","secondary")}</div>`}var N4=e=>new Date(e).toLocaleString("zh-CN",{year:"numeric",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1});function $d(e,t,r=1){let{wins:i,total:n,entries:a,before:s}=t,o=a.map(l=>{let c=Tt[l.id],h=l.role||yr[l.side];if(!c)return"";let f=Ee(l.count)+" 人",p=l.seconds<60?"不到 1 分钟":Math.max(1,Math.round(l.seconds/60))+" 分钟",x=l.id==="avalon"?"任务 "+l.trace.filter(v=>v==="win").length+" 成 "+l.trace.filter(v=>v==="loss").length+" 败":"共 "+l.rounds+(l.id==="cipher"?" 回合":" 轮");return`<details class="past-game ${l.id}">
      <summary>
        <span class="mini-art">${bs(l.id)}</span>
        <span class="past-name"><b>${c.name}</b><small>${N4(l.at)} · ${f}</small></span>
        <span class="past-label ${l.won?"victory":""}">${l.won?"胜利":"落败"}<small>${Ee(h)}</small></span>
        ${ce("down",15)}
      </summary>
      <div class="past-result">${Ee(yr[l.winner])}胜利 · ${x}<small>${p}${l.practice?" · 单人试玩":""}${l.reason?" · "+Ee(l.reason):""}</small></div>
    </details>`}).join("");return`<div class="sheet archive results">
    <h2 id="dialog-title">对局记录</h2>
    <div class="stats">
      ${br(e.avatar)}
      <div><b>${Ee(e.nickname)}</b><small>${n?"云端记录":"个人名片"}</small></div>
      <span><strong>${n}</strong>总局数</span><span><strong>${i}</strong>获胜</span>
    </div>
    ${n?`<div class="past-list">${o}</div>`:`<div class="empty">${ce("history",37)}<p>还没有完成的对局</p><small>每次结算都会自动记录你的身份和赛果。</small>${ie("close","去选一局","secondary")}</div>`}
    ${r>1||s?`<div class="book-pages">${ie("newer","上一页","inline",r===1)}<span>${r}</span>${ie("older","下一页","inline",!s)}</div>`:""}
    ${ie("archive",ce("key",16)+"存档备份与恢复","inline archive-link")}</div>`}function bc(e=0){let t=null,r=e;return{advance(i){return t!==null&&(r+=Math.max(0,Math.min(160,i-t))),t=i,r},read(){return r},pause(){t=null}}}function wi(e,t){let r=Math.min(1,Math.max(0,e/t));return r*r*(3-2*r)}function Mc(e=0){let t=bc(e),r=bc(e),i=t;return{focus(n){let a=n?r:t;return a===i?!1:(i.pause(),i=a,i.pause(),!0)},read:()=>i.read(),pause:()=>i.pause(),advance:n=>i.advance(n)}}function X1(e,t,r="",i=!1){if(e&&e.posture===t&&e.mark===r)return e;let n={posture:t,mark:r,pose:null,lighting:[0,0,0,0],move:null};if(!e?.pose||i||r==="private"||e.mark==="private"||e.mark==="nominated"&&r!=="voting"||e.mark==="voting"&&!r)return n;let a=r==="joining"||r==="nominated",s=r==="runoff"&&e.mark!=="runoff";return!a&&!s&&e.posture===t&&!e.move||(n.move={from:e.pose.slice(),glow:e.lighting[3],raised:a,candidate:s,start:null}),n}function Z1(e,t,r,i){let n=e.move;n&&n.start==null&&(n.start=r);let a=n?Math.max(0,r-n.start):0;if(!n||i||a>=(n.raised||n.candidate?660:230))return e.pose=t,e.move=null,e.lighting[3]=0,t;let s=wi(a,220),o=t.map((h,f)=>n.from[f]+(h-n.from[f])*s),l=n.raised?.92:n.candidate?.48:0,c=a<85?n.glow+(l-n.glow)*wi(a,85):l*(1-wi(a-85,575));return e.lighting[3]=c,n.raised&&(o[2]+=.32*Math.sin(Math.PI*wi(a,395))),e.pose=o,o}var Ss=[{id:"lens",title:"显影镜",effect:"查验另一人的一张暗牌，不消耗本轮行动。",when:"任意行动阶段"},{id:"press",title:"记者证",effect:"选一张你亲自查过、仍然有效的暗牌，向全桌公开。",when:"任意行动阶段"},{id:"veil",title:"化名册",effect:"收回你的一张普通明牌，重新混排自己的暗牌。已受伤时不可用。",when:"任意行动阶段"},{id:"swap",title:"调包信",effect:"交换自己与另一人各一张暗牌。可能更换阵营，集齐两张首领牌可独赢。",when:"任意行动阶段"},{id:"seal",title:"封存令",effect:"让另一位持牌者交回枪牌，解除其指向。",when:"任意行动阶段"},{id:"witness",title:"证人保护",effect:"阻止本次开枪，开枪者交回枪牌。已表态后不能再用。",when:"开枪后、结算前"},{id:"shift",title:"换班表",effect:"改变轮转方向，此后按新方向行动。",when:"任意行动阶段"},{id:"aid",title:"急救箱",effect:"移除一名在场首领的受伤标记。已经亮出的牌仍然公开。",when:"任意行动阶段"},{id:"return",title:"接应车",effect:"令一名出局的普通成员以公开身份回到桌边。",when:"任意行动阶段"},{id:"mirror",title:"替身通行证",effect:"仅旁观者可在表态前替代目标。每次开枪限改一次，倒计时继续。",when:"开枪后、结算前"},{id:"split",title:"密令改签",effect:"把自己的一张普通暗牌在忠诚与变节间翻转，可能换队。首领牌不能改签。",when:"任意行动阶段"},{id:"coffee",title:"咖啡",effect:"当前回合结束后由你行动，再从你的位置按当前方向轮转。已有接手人时不能用。",when:"其他玩家的回合"},{id:"bag",title:"证物袋",effect:"把一位桌友的装备交给另一位桌友，不能交给自己。收到第二件时由接收者选留一件。",when:"任意行动阶段"},{id:"polygraph",title:"测谎仪",effect:"与另一人互查全部暗牌。双方只在各自的私人笔记里看到结果。",when:"任意行动阶段"},{id:"serum",title:"吐真剂",effect:"指定一位还有暗牌的玩家，由对方自己选一张公开。可以指定自己。",when:"任意行动阶段"},{id:"taser",title:"电击器",effect:"自己行动且没有枪牌时，从另一人接手枪牌并立即选定指向。本回合不能开枪。",when:"自己的行动阶段"}];var Co=Ss.map(e=>e.id),Lo=["quest","sunstone","bloodstone","approve","reject","mark","chest","crown","ballot","lantern"],F4=new Set(Co.concat(Lo)),Wd=new Map,rt=14723153,qt=11366206,rr=16771258,Xt=1974580,Ro=4605272,Sc=7484711,Ts=1209198,jd=7662559,Es=16742739,xa=9644353,ws=2181233,z4=5517387;function J1(e){return F4.has(e)?(Wd.has(e)||Wd.set(e,os(e,t=>O4(t,e))),Wd.get(e)):null}function O4(e,t){let{drum:r,box:i,beam:n,face:a,joint:s,at:o}=e,l=(v,m,g,u,_,d,y,M=0)=>i(v,m-_*.5,g,u,_,d,y,M),c=(v,m,g,u,_=0)=>n(v,m,g,u,8,_),h=(v,m,g,u,_,d,y=0,M=24)=>n([v,m,g],[v,m,g+_],u,d,M,y),f=(v,m,g,u,_,d)=>{let y=[[v-u,m,g],[v,m+_,g],[v+u,m,g],[v,m-_,g]];for(let M=0;M<4;M++)a([y[M],y[(M+1)%4],[v,m,g+u*.6]],d,M===0?Je:Yt)};function p(v,m,g,u){for(let _ of[-1,1])for(let d of[-1,1])l(_*(v-12),m+d*(u-6),g,25,9,9,rt,O),l(_*(v-6),m+d*(u-13),g,9,25,9,rt,O)}function x(v,m,g,u=rt){l(v,m,g,26,35,10,u,O),l(v,m,g+6,13,16,4,Xt),l(v,m+5,g+10,7,17,4,rt)}if(t==="lens"){c([-134,-80,0],[-15,68,0],21,qt,O),c([-133,-81,0],[-64,6,0],23,Sc),c([-144,-95,0],[-133,-81,0],26,rt,O),c([-71,-3,0],[-61,10,0],28,rt,O),h(41,119,-19,107,37,rt,O),h(41,119,18,95,5,Xt),h(41,119,23,85,6,2777963,Yt),h(41,119,29,77,4,4697780,Yt),h(41,119,-23,89,6,3843763,Yt);for(let v=0;v<3;v++)c([8+v*18,171-v*6,36],[-11+v*16,143-v*11,36],5-v,12386292,Je);f(93,69,32,7,11,rr)}else if(t==="press"){l(0,56,0,254,166,97,Xt),l(0,129,1,258,36,100,9603207,O),l(0,-24,0,256,16,100,qt,O),l(-61,169,4,78,63,58,Ro),l(-61,173,34,54,26,7,rr,Je),l(61,129,52,42,26,12,ws,Yt),r(87,146,2,19,18,xa,12,19,O);for(let v=0;v<4;v++)h(10,49,40+v*21,76-v*5,22,[qt,Ro,rt,Xt][v],O);h(10,49,126,44,7,ws,Yt),h(10,49,135,32,4,2700627,Yt),h(-2,66,139,10,2,9556450,Je);for(let v=0;v<3;v++)l(-97+v*9,36,52,4,91,6,5327186);for(let v=0;v<4;v++)l(-68+v*39,44,-51,25,37,9,Ro)}else if(t==="veil"){l(0,67,0,191,254,51,Xt),l(4,70,0,192,243,44,rr);for(let v of[-27,27])l(0,70,v,208,262,13,ws);l(-89,70,0,31,260,74,4470098);for(let v of[-40,-18,155,176])l(-89,v,0,34,8,77,rt,O);p(98,70,36,125);for(let v of[-1,1]){c([8,44,38],[v*67,112,38],11,rt,O);for(let m=0;m<3;m++)l(7+v*(35+12*m),83-m*17,39,28,7,9,rt,O)}f(8,66,48,19,40,rr),l(27,-56,1,19,49,6,xa)}else if(t==="swap"){l(0,60,0,299,187,28,14067058),l(0,61,10,288,180,20,rr),a([[-146,149,25],[146,149,25],[0,34,32]],16500621);for(let v of[-1,1])c([v*143,151,26],[0,34,34],3,qt),c([v*141,-24,26],[v*36,57,25],2,qt);h(0,43,27,39,12,xa,0,13),h(0,43,40,30,8,12399928,O,12),f(0,43,50,13,21,rr),l(0,60,-18,266,159,4,13469532),l(0,61,-22,255,149,4,rr)}else if(t==="seal")l(0,-42,0,211,55,138,qt,O),l(0,-60,0,218,15,146,5317420),l(0,-12,0,196,17,129,rt,O),r(0,-5,0,60,27,rt,12,39,O),r(0,22,0,43,42,Sc,12,27),r(0,64,0,27,64,9650476,12,60),r(0,127,0,60,45,10570036,12,48),r(0,172,0,48,15,rt,12,33,O),r(0,59,0,34,8,rt,12,33,O),f(0,-37,71,16,22,rr);else if(t==="witness"){for(let v=0;v<3;v++){let m=126-14*v,g=v*13;l(0,120,g,2*m,129-v*15,19,[qt,rr,ws][v],v<2?O:0),a([[-m,66+v*2,g+10],[m,66+v*2,g+10],[0,-86+14*v,g+10]],[qt,rr,ws][v])}h(0,82,37,54,13,1583428);for(let v=0;v<5;v++){let m=at*v/5,g=u=>[Math.sin(u)*77,82+Math.cos(u)*77,54];a([[0,82,64],g(m),g(m+2*at/5)],v%2?rt:rr,O)}f(0,82,63,25,30,rt);for(let v of[-1,1])for(let m=0;m<3;m++)l(v*(84-m*12),96-m*26,41,8,21,6,rt,O)}else if(t==="shift"){h(0,207,-10,28,17,rt,O),h(0,207,8,15,4,Xt),l(0,176,1,36,26,41,qt,O),h(0,55,-22,124,48,qt,O),h(0,55,27,121,9,rt,O),h(0,55,37,107,8,1452089);for(let v=0;v<12;v++){let m=Math.sin(v*at/12),g=Math.cos(v*at/12);c([m*80,55+g*80,49],[m*97,55+g*97,49],4,rr,O)}s(4,0,55,57,()=>c([0,55,57],[4,120,57],4,16412756,Je)),c([4,55,54],[-42,78,54],5,rt,O),h(0,55,58,13,8,rt,O)}else if(t==="bag"){l(0,43,0,218,204,64,7553066),l(0,54,5,228,173,69,13210712),l(0,85,40,222,116,9,9786423),a([[-111,134,47],[111,134,47],[94,87,47],[0,31,48],[-94,87,47]],15910797);for(let v of[-1,1])c([0,33,50],[v*96,90,50],3,qt,O),l(v*79,39,1,15,198,79,6173994),x(v*79,12,45),l(v*50,161,0,14,52,20,Xt),l(v*50,144,0,24,18,24,rt,O);l(0,188,0,110,18,22,Sc),l(0,192,0,74,18,26,6765610),h(0,43,48,36,9,8659254,0,12),h(0,43,58,29,5,13579584,0,12),f(0,43,64,12,16,rt)}else if(t==="polygraph"){l(0,56,-5,262,220,94,Xt),l(0,56,42,245,200,12,qt,O),l(0,56,50,237,192,11,4281957),l(0,86,55,211,111,13,Xt),l(0,86,63,194,96,5,931899);for(let m=-3;m<=3;m++)l(m*24,86,67,1.6,93,2,2909027);for(let m=-1;m<=1;m++)l(0,86+m*25,67,192,1.6,2,2909027);let v=[[-95,80],[-64,80],[-47,103],[-31,80],[-15,80],[2,125],[20,49],[36,94],[52,80],[93,80]];v.slice(1).forEach(([m,g],u)=>c([...v[u],71],[m,g,71],3.4,8323019,Je));for(let m of[-80,80])h(m,-4,56,21,16,Xt,O),h(m,-4,72,16,3,rt,O),l(m,-4,77,4,16,3,Xt);for(let m of[-1,0,1])l(m*23,-5,60,14,11,6,m?Ts:Es,Je);for(let m of[-89,89])l(m,-61,0,41,14,71,qt,O)}else if(t==="serum"){r(0,-74,0,66,17,qt,12,77,O),r(0,-57,0,76,127,3771804,12,83,Yt),r(0,70,0,83,49,9629413,12,35,Yt),r(0,119,0,34,48,3771804,12,34,Yt),r(0,160,0,43,17,rt,12,43,O),r(0,177,0,27,31,11890492,10,33),r(0,207,0,34,5,15316860,10),r(0,-19,0,81,61,16768949,12,84),f(0,10,86,18,25,1794662);for(let g of[-36,-22])c([g,58,74],[g,72,74],3,rr,Je);for(let g of[-.4,2.9])o(0,0,0,g,()=>l(-52,-39,58,6,17,6,9629413,Je))}else if(t==="taser"){l(0,53,0,168,268,67,Xt),l(0,60,0,184,220,79,13991465),l(0,69,41,152,172,13,3419448);for(let v of[-1,1])l(84*v,70,45,9,180,6,rt,O),l(53*v,188,0,33,25,45,qt,O),l(53*v,205,0,22,12,33,9761773,Je);for(let v=-2;v<=2;v++)l(v*22,-50,37,10,28,7,Ro);a([[6,144,50],[-51,55,50],[-6,55,50],[41,144,50]],16764214,Je),a([[-8,83,51],[50,83,51],[-26,-5,51]],16771695,Je),l(0,72,-43,111,120,8,Ro);for(let v=-2;v<=2;v++)l(0,72+v*18,-49,90,6,6,Xt)}else if(t==="coffee"){for(let[u,_,d,y,M]of[[-92,119,10,2311766,139],[-82,139,9,rt,141],[-73,141,5,16770490,134]])r(-13,u,0,_,d,y,24,M,y===rt?O:0);r(-19,-68,0,58,13,qt,16,63,O),r(-19,-55,0,63,107,16770490,16,91),r(-19,-29,0,71,51,2311766,16,84);for(let[u,_]of[[-31,71],[22,85]])r(-19,u,0,_,5,rt,16,_+1,O);r(-19,52,0,93,10,qt,16,93,O),r(-19,62,0,93,4,rr,16,91),r(-19,66,0,79,1,4858905,20),r(-19,67,0,71,1,9585442,20),r(-21,68,-3,61,1,4857877,20);let g=[[61,42,0],[111,44,0],[127,24,0],[126,-6,0],[105,-25,0],[45,-38,0]];g.slice(1).forEach((u,_)=>c(g[_],u,12,16770490,O)),e.at(-19,-2,80,0,()=>f(0,0,0,17,20,rt));for(let[u,_]of[[-46,118],[10,159]]){let d=[[u,82,2],[u-10,99,2],[u+10,116,1],[u+11,_+6,1],[u-8,_+23,0]];d.slice(1).forEach((y,M)=>c(d[M],y,5-M*.65,16768949,Je))}}else if(t==="aid"||t==="chest"){let v=t==="aid";l(0,46,0,242,177,125,v?Ts:Sc),l(0,93,0,245,8,127,Xt),l(0,-42,0,242,12,125,qt,O);for(let g of[-1,1])l(g*46,147,0,13,36,26,rt,O),l(g*95,49,0,13,185,132,v?8830130:B4),x(g*79,87,68);l(0,169,0,103,23,28,Xt),v?(l(0,25,68,115,32,9,Y1),l(0,25,68,32,115,9,Y1)):(l(0,30,66,90,73,12,qt,O),l(0,30,73,71,53,6,Xt),f(0,30,77,16,22,rt))}else if(t==="return"){l(0,24,0,320,88,146,15635526,O),l(0,1,0,326,25,156,Xt),l(-8,96,0,185,71,118,3560040,Yt),l(-8,135,0,201,13,127,rt,O),l(-8,152,0,51,21,27,Q1,Je);for(let v of[-1,1]){for(let m of[-1,1])h(m*99,0,v===1?72:-93,45,21,Xt),h(m*99,0,v===1?94:-101,28,9,qt,O),h(m*99,0,v===1?103:-106,12,4,9082531,O),l(v*160,39,m*49,7,21,28,v>0?rr:Es,Je);l(-6,103,v*60,11,62,8,rt,O);for(let m=0;m<9;m++)l(m*17-74,51+m%2*10,v*73,16,10,5,Xt)}}else if(t==="mirror"){h(0,62,-18,121,36,qt,O,12),h(0,62,20,114,7,ws,Yt,12);for(let v of[-1,1])l(v*53,86,36,90,87,20,rr),l(v*48,81,49,48,26,9,Xt),l(v*72,136,43,63,17,14,rt,O),l(v*40,37,42,47,23,15,K1),l(v*83,158,40,14,51,13,rt,O);l(0,60,45,36,112,33,K1),f(0,118,55,18,31,jd),l(0,-64,-8,26,56,26,rt,O)}else if(t==="split")for(let v of[-1,1])o(v*53,v*18,v*29,v*.32,()=>{l(0,67,0,156,232,18,rt,O),l(0,67,0,140,216,21,v===1?xa:Ts),f(0,67,14,37,57,v===1?Es:jd),p(65,67,14,97)});else H4(e,t,l,h,f,c)}var B4=5385522,Y1=15988970,Q1=16768642,K1=14259532;function H4(e,t,r,i,n,a){let{drum:s,at:o,beam:l}=e;if(t==="quest"){r(0,60,0,191,210,12,15911303);for(let c of[-1,1]){a([-114,63+c*110,0],[114,63+c*110,0],22,15314284);for(let h of[-1,1])a([h*108,63+c*110,0],[h*129,63+c*110,0],27,rt,O)}for(let c=0;c<3;c++)r(-11,139-c*17,8,122-c*31,6,7,11627078);i(10,28,9,40,13,xa),n(10,28,24,18,26,rt)}else if(t==="sunstone"||t==="bloodstone"){let c=t==="sunstone",h=c?4514765:16734277;s(0,-74,0,110,22,Xt,10,113),s(0,-52,0,115,14,rt,10,103,O),s(0,-38,0,95,17,c?Ts:xa,10,80,O),s(0,-26,0,36,104,c?2139034:13186881,6,83,Yt),s(0,78,0,83,148,h,6,0,Yt);for(let f=0;f<5;f++)o(0,0,0,f*at/5,()=>{s(0,-26,86,26,69,rt,4,0,O),n(0,-40,108,10,13,h)})}else if(["approve","reject","mark"].includes(t)){let c=t==="approve"?Ts:t==="reject"?xa:z4;if(i(0,62,-22,131,47,qt,O),i(0,62,25,132,8,rt,O),i(0,62,34,115,6,c),t==="approve")a([-64,63,52],[-15,12,52],15,rr,O),a([-15,12,52],[71,112,52],15,rr,O);else if(t==="reject")for(let h of[-1,1])a([-59*h,124,51],[59*h,1,51],15,rr,O);else{i(0,62,41,76,6,Es,Je),i(0,62,47,61,6,c),n(0,62,55,18,22,Es);for(let h=0;h<4;h++){let f=at*h/4;a([Math.cos(f)*49,62+Math.sin(f)*49,57],[Math.cos(f)*95,62+Math.sin(f)*95,57],6,rt,O)}}}else if(t==="crown"){s(0,-33,0,112,61,qt,12,121,O),s(0,-20,0,121,33,rt,12,121,O);for(let c=0;c<8;c++)o(0,0,0,at*c/8,()=>{e.roof(0,20,107,96,c%2?100:146,39,9,13,rt,O),s(0,c%2?115:160,107,13,18,rr,6,9,O),n(0,56,127,16,22,c%2?jd:Es)})}else if(t==="ballot")r(0,23,0,211,133,146,Ts),r(0,82,0,227,23,159,qt,O),r(0,94,0,139,7,22,Xt),r(0,129,0,109,111,9,rr),r(0,171,0,114,9,10,rt),n(0,18,75,20,27,rt);else if(t==="lantern"){s(0,-64,0,91,33,Xt,8,79),s(0,-33,0,84,14,rt,8,85,O),s(0,-17,0,62,146,Q1,8,61,Je);for(let c=0;c<8;c++)o(0,0,0,c*at/8,()=>r(0,48,67,10,171,10,qt,O));s(0,122,0,95,52,rt,8,41,O),s(0,174,0,42,16,Xt,8,38),i(0,209,-6,26,13,rt,O),i(0,209,7,16,4,Xt)}}function Io(e){let t=e[0],r=e[1],i=e[2];return Math.sqrt(t*t+r*r+i*i)}function Kd(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function V4(e,t,r,i){return e[0]=t,e[1]=r,e[2]=i,e}function eg(e,t,r){return e[0]=t[0]+r[0],e[1]=t[1]+r[1],e[2]=t[2]+r[2],e}function tg(e,t,r){return e[0]=t[0]-r[0],e[1]=t[1]-r[1],e[2]=t[2]-r[2],e}function G4(e,t,r){return e[0]=t[0]*r[0],e[1]=t[1]*r[1],e[2]=t[2]*r[2],e}function $4(e,t,r){return e[0]=t[0]/r[0],e[1]=t[1]/r[1],e[2]=t[2]/r[2],e}function qd(e,t,r){return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e}function W4(e,t){let r=t[0]-e[0],i=t[1]-e[1],n=t[2]-e[2];return Math.sqrt(r*r+i*i+n*n)}function j4(e,t){let r=t[0]-e[0],i=t[1]-e[1],n=t[2]-e[2];return r*r+i*i+n*n}function rg(e){let t=e[0],r=e[1],i=e[2];return t*t+r*r+i*i}function q4(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}function X4(e,t){return e[0]=1/t[0],e[1]=1/t[1],e[2]=1/t[2],e}function Jd(e,t){let r=t[0],i=t[1],n=t[2],a=r*r+i*i+n*n;return a>0&&(a=1/Math.sqrt(a)),e[0]=t[0]*a,e[1]=t[1]*a,e[2]=t[2]*a,e}function mg(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function ig(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[0],o=r[1],l=r[2];return e[0]=n*l-a*o,e[1]=a*s-i*l,e[2]=i*o-n*s,e}function Z4(e,t,r,i){let n=t[0],a=t[1],s=t[2];return e[0]=n+i*(r[0]-n),e[1]=a+i*(r[1]-a),e[2]=s+i*(r[2]-s),e}function Y4(e,t,r,i,n){let a=Math.exp(-i*n),s=t[0],o=t[1],l=t[2];return e[0]=r[0]+(s-r[0])*a,e[1]=r[1]+(o-r[1])*a,e[2]=r[2]+(l-r[2])*a,e}function K4(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[3]*i+r[7]*n+r[11]*a+r[15];return s=s||1,e[0]=(r[0]*i+r[4]*n+r[8]*a+r[12])/s,e[1]=(r[1]*i+r[5]*n+r[9]*a+r[13])/s,e[2]=(r[2]*i+r[6]*n+r[10]*a+r[14])/s,e}function J4(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[3]*i+r[7]*n+r[11]*a+r[15];return s=s||1,e[0]=(r[0]*i+r[4]*n+r[8]*a)/s,e[1]=(r[1]*i+r[5]*n+r[9]*a)/s,e[2]=(r[2]*i+r[6]*n+r[10]*a)/s,e}function Q4(e,t,r){let i=t[0],n=t[1],a=t[2];return e[0]=i*r[0]+n*r[3]+a*r[6],e[1]=i*r[1]+n*r[4]+a*r[7],e[2]=i*r[2]+n*r[5]+a*r[8],e}function e5(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[0],o=r[1],l=r[2],c=r[3],h=o*a-l*n,f=l*i-s*a,p=s*n-o*i,x=o*p-l*f,v=l*h-s*p,m=s*f-o*h,g=c*2;return h*=g,f*=g,p*=g,x*=2,v*=2,m*=2,e[0]=i+h+x,e[1]=n+f+v,e[2]=a+p+m,e}var t5=(function(){let e=[0,0,0],t=[0,0,0];return function(r,i){Kd(e,r),Kd(t,i),Jd(e,e),Jd(t,t);let n=mg(e,t);return n>1?0:n<-1?Math.PI:Math.acos(n)}})();function r5(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}var dn=class gg extends Array{constructor(t=0,r=t,i=t){return super(t,r,i),this}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(t){this[0]=t}set y(t){this[1]=t}set z(t){this[2]=t}set(t,r=t,i=t){return t.length?this.copy(t):(V4(this,t,r,i),this)}copy(t){return Kd(this,t),this}add(t,r){return r?eg(this,t,r):eg(this,this,t),this}sub(t,r){return r?tg(this,t,r):tg(this,this,t),this}multiply(t){return t.length?G4(this,this,t):qd(this,this,t),this}divide(t){return t.length?$4(this,this,t):qd(this,this,1/t),this}inverse(t=this){return X4(this,t),this}len(){return Io(this)}distance(t){return t?W4(this,t):Io(this)}squaredLen(){return rg(this)}squaredDistance(t){return t?j4(this,t):rg(this)}negate(t=this){return q4(this,t),this}cross(t,r){return r?ig(this,t,r):ig(this,this,t),this}scale(t){return qd(this,this,t),this}normalize(){return Jd(this,this),this}dot(t){return mg(this,t)}equals(t){return r5(this,t)}applyMatrix3(t){return Q4(this,this,t),this}applyMatrix4(t){return K4(this,this,t),this}scaleRotateMatrix4(t){return J4(this,this,t),this}applyQuaternion(t){return e5(this,this,t),this}angle(t){return t5(this,t)}lerp(t,r){return Z4(this,this,t,r),this}smoothLerp(t,r,i){return Y4(this,this,t,r,i),this}clone(){return new gg(this[0],this[1],this[2])}fromArray(t,r=0){return this[0]=t[r],this[1]=t[r+1],this[2]=t[r+2],this}toArray(t=[],r=0){return t[r]=this[0],t[r+1]=this[1],t[r+2]=this[2],t}transformDirection(t){let r=this[0],i=this[1],n=this[2];return this[0]=t[0]*r+t[4]*i+t[8]*n,this[1]=t[1]*r+t[5]*i+t[9]*n,this[2]=t[2]*r+t[6]*i+t[10]*n,this.normalize()}},ng=new dn,i5=1,n5=1,ag=!1,vg=class{constructor(e,t={}){e.canvas||console.error("gl not passed as first argument to Geometry"),this.gl=e,this.attributes=t,this.id=i5++,this.VAOs={},this.drawRange={start:0,count:0},this.instancedCount=0,this.gl.renderer.bindVertexArray(null),this.gl.renderer.currentGeometry=null,this.glState=this.gl.renderer.state;for(let r in t)this.addAttribute(r,t[r])}addAttribute(e,t){if(this.attributes[e]=t,t.id=n5++,t.size=t.size||1,t.type=t.type||(t.data.constructor===Float32Array?this.gl.FLOAT:t.data.constructor===Uint16Array?this.gl.UNSIGNED_SHORT:this.gl.UNSIGNED_INT),t.target=e==="index"?this.gl.ELEMENT_ARRAY_BUFFER:this.gl.ARRAY_BUFFER,t.normalized=t.normalized||!1,t.stride=t.stride||0,t.offset=t.offset||0,t.count=t.count||(t.stride?t.data.byteLength/t.stride:t.data.length/t.size),t.divisor=t.instanced||0,t.needsUpdate=!1,t.usage=t.usage||this.gl.STATIC_DRAW,t.buffer||this.updateAttribute(t),t.divisor){if(this.isInstanced=!0,this.instancedCount&&this.instancedCount!==t.count*t.divisor)return console.warn("geometry has multiple instanced buffers of different length"),this.instancedCount=Math.min(this.instancedCount,t.count*t.divisor);this.instancedCount=t.count*t.divisor}else e==="index"?this.drawRange.count=t.count:this.attributes.index||(this.drawRange.count=Math.max(this.drawRange.count,t.count))}updateAttribute(e){let t=!e.buffer;t&&(e.buffer=this.gl.createBuffer()),this.glState.boundBuffer!==e.buffer&&(this.gl.bindBuffer(e.target,e.buffer),this.glState.boundBuffer=e.buffer),t?this.gl.bufferData(e.target,e.data,e.usage):this.gl.bufferSubData(e.target,0,e.data),e.needsUpdate=!1}setIndex(e){this.addAttribute("index",e)}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}setInstancedCount(e){this.instancedCount=e}createVAO(e){this.VAOs[e.attributeOrder]=this.gl.renderer.createVertexArray(),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.bindAttributes(e)}bindAttributes(e){e.attributeLocations.forEach((t,{name:r,type:i})=>{if(!this.attributes[r]){console.warn(`active attribute ${r} not being supplied`);return}let n=this.attributes[r];this.gl.bindBuffer(n.target,n.buffer),this.glState.boundBuffer=n.buffer;let a=1;i===35674&&(a=2),i===35675&&(a=3),i===35676&&(a=4);let s=n.size/a,o=a===1?0:a*a*4,l=a===1?0:a*4;for(let c=0;c<a;c++)this.gl.vertexAttribPointer(t+c,s,n.type,n.normalized,n.stride+o,n.offset+c*l),this.gl.enableVertexAttribArray(t+c),this.gl.renderer.vertexAttribDivisor(t+c,n.divisor)}),this.attributes.index&&this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.attributes.index.buffer)}draw({program:e,mode:t=this.gl.TRIANGLES}){this.gl.renderer.currentGeometry!==`${this.id}_${e.attributeOrder}`&&(this.VAOs[e.attributeOrder]||this.createVAO(e),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.gl.renderer.currentGeometry=`${this.id}_${e.attributeOrder}`),e.attributeLocations.forEach((i,{name:n})=>{let a=this.attributes[n];a.needsUpdate&&this.updateAttribute(a)});let r=2;this.attributes.index?.type===this.gl.UNSIGNED_INT&&(r=4),this.isInstanced?this.attributes.index?this.gl.renderer.drawElementsInstanced(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*r,this.instancedCount):this.gl.renderer.drawArraysInstanced(t,this.drawRange.start,this.drawRange.count,this.instancedCount):this.attributes.index?this.gl.drawElements(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*r):this.gl.drawArrays(t,this.drawRange.start,this.drawRange.count)}getPosition(){let e=this.attributes.position;if(e.data)return e;if(!ag)return console.warn("No position buffer data found to compute bounds"),ag=!0}computeBoundingBox(e){e||(e=this.getPosition());let t=e.data,r=e.size;this.bounds||(this.bounds={min:new dn,max:new dn,center:new dn,scale:new dn,radius:1/0});let i=this.bounds.min,n=this.bounds.max,a=this.bounds.center,s=this.bounds.scale;i.set(1/0),n.set(-1/0);for(let o=0,l=t.length;o<l;o+=r){let c=t[o],h=t[o+1],f=t[o+2];i.x=Math.min(c,i.x),i.y=Math.min(h,i.y),i.z=Math.min(f,i.z),n.x=Math.max(c,n.x),n.y=Math.max(h,n.y),n.z=Math.max(f,n.z)}s.sub(n,i),a.add(i,n).divide(2)}computeBoundingSphere(e){e||(e=this.getPosition());let t=e.data,r=e.size;this.bounds||this.computeBoundingBox(e);let i=0;for(let n=0,a=t.length;n<a;n+=r)ng.fromArray(t,n),i=Math.max(i,this.bounds.center.squaredDistance(ng));this.bounds.radius=Math.sqrt(i)}remove(){for(let e in this.VAOs)this.gl.renderer.deleteVertexArray(this.VAOs[e]),delete this.VAOs[e];for(let e in this.attributes)this.gl.deleteBuffer(this.attributes[e].buffer),delete this.attributes[e]}},a5=1,sg={},xg=class{constructor(e,{vertex:t,fragment:r,uniforms:i={},transparent:n=!1,cullFace:a=e.BACK,frontFace:s=e.CCW,depthTest:o=!0,depthWrite:l=!0,depthFunc:c=e.LEQUAL}={}){e.canvas||console.error("gl not passed as first argument to Program"),this.gl=e,this.uniforms=i,this.id=a5++,t||console.warn("vertex shader not supplied"),r||console.warn("fragment shader not supplied"),this.transparent=n,this.cullFace=a,this.frontFace=s,this.depthTest=o,this.depthWrite=l,this.depthFunc=c,this.blendFunc={},this.blendEquation={},this.stencilFunc={},this.stencilOp={},this.transparent&&!this.blendFunc.src&&(this.gl.renderer.premultipliedAlpha?this.setBlendFunc(this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA):this.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA)),this.vertexShader=e.createShader(e.VERTEX_SHADER),this.fragmentShader=e.createShader(e.FRAGMENT_SHADER),this.program=e.createProgram(),e.attachShader(this.program,this.vertexShader),e.attachShader(this.program,this.fragmentShader),this.setShaders({vertex:t,fragment:r})}setShaders({vertex:e,fragment:t}){if(e&&(this.gl.shaderSource(this.vertexShader,e),this.gl.compileShader(this.vertexShader),this.gl.getShaderInfoLog(this.vertexShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${og(e)}`)),t&&(this.gl.shaderSource(this.fragmentShader,t),this.gl.compileShader(this.fragmentShader),this.gl.getShaderInfoLog(this.fragmentShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${og(t)}`)),this.gl.linkProgram(this.program),!this.gl.getProgramParameter(this.program,this.gl.LINK_STATUS))return console.warn(this.gl.getProgramInfoLog(this.program));this.uniformLocations=new Map;let r=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_UNIFORMS);for(let a=0;a<r;a++){let s=this.gl.getActiveUniform(this.program,a);this.uniformLocations.set(s,this.gl.getUniformLocation(this.program,s.name));let o=s.name.match(/(\w+)/g);s.uniformName=o[0],s.nameComponents=o.slice(1)}this.attributeLocations=new Map;let i=[],n=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let s=this.gl.getActiveAttrib(this.program,a),o=this.gl.getAttribLocation(this.program,s.name);o!==-1&&(i[o]=s.name,this.attributeLocations.set(s,o))}this.attributeOrder=i.join("")}setBlendFunc(e,t,r,i){this.blendFunc.src=e,this.blendFunc.dst=t,this.blendFunc.srcAlpha=r,this.blendFunc.dstAlpha=i,e&&(this.transparent=!0)}setBlendEquation(e,t){this.blendEquation.modeRGB=e,this.blendEquation.modeAlpha=t}setStencilFunc(e,t,r){this.stencilRef=t,this.stencilFunc.func=e,this.stencilFunc.ref=t,this.stencilFunc.mask=r}setStencilOp(e,t,r){this.stencilOp.stencilFail=e,this.stencilOp.depthFail=t,this.stencilOp.depthPass=r}applyState(){this.depthTest?this.gl.renderer.enable(this.gl.DEPTH_TEST):this.gl.renderer.disable(this.gl.DEPTH_TEST),this.cullFace?this.gl.renderer.enable(this.gl.CULL_FACE):this.gl.renderer.disable(this.gl.CULL_FACE),this.blendFunc.src?this.gl.renderer.enable(this.gl.BLEND):this.gl.renderer.disable(this.gl.BLEND),this.cullFace&&this.gl.renderer.setCullFace(this.cullFace),this.gl.renderer.setFrontFace(this.frontFace),this.gl.renderer.setDepthMask(this.depthWrite),this.gl.renderer.setDepthFunc(this.depthFunc),this.blendFunc.src&&this.gl.renderer.setBlendFunc(this.blendFunc.src,this.blendFunc.dst,this.blendFunc.srcAlpha,this.blendFunc.dstAlpha),this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB,this.blendEquation.modeAlpha),this.stencilFunc.func||this.stencilOp.stencilFail?this.gl.renderer.enable(this.gl.STENCIL_TEST):this.gl.renderer.disable(this.gl.STENCIL_TEST),this.gl.renderer.setStencilFunc(this.stencilFunc.func,this.stencilFunc.ref,this.stencilFunc.mask),this.gl.renderer.setStencilOp(this.stencilOp.stencilFail,this.stencilOp.depthFail,this.stencilOp.depthPass)}use({flipFaces:e=!1}={}){let t=-1;this.gl.renderer.state.currentProgram===this.id||(this.gl.useProgram(this.program),this.gl.renderer.state.currentProgram=this.id),this.uniformLocations.forEach((r,i)=>{let n=this.uniforms[i.uniformName];for(let a of i.nameComponents){if(!n)break;if(a in n)n=n[a];else{if(Array.isArray(n.value))break;n=void 0;break}}if(!n)return lg(`Active uniform ${i.name} has not been supplied`);if(n&&n.value===void 0)return lg(`${i.name} uniform is missing a value parameter`);if(n.value.texture)return t=t+1,n.value.update(t),Xd(this.gl,i.type,r,t);if(n.value.length&&n.value[0].texture){let a=[];return n.value.forEach(s=>{t=t+1,s.update(t),a.push(t)}),Xd(this.gl,i.type,r,a)}Xd(this.gl,i.type,r,n.value)}),this.applyState(),e&&this.gl.renderer.setFrontFace(this.frontFace===this.gl.CCW?this.gl.CW:this.gl.CCW)}remove(){this.gl.deleteProgram(this.program)}};function Xd(e,t,r,i){i=i.length?s5(i):i;let n=e.renderer.state.uniformLocations.get(r);if(i.length)if(n===void 0||n.length!==i.length)e.renderer.state.uniformLocations.set(r,i.slice(0));else{if(o5(n,i))return;n.set?n.set(i):l5(n,i),e.renderer.state.uniformLocations.set(r,n)}else{if(n===i)return;e.renderer.state.uniformLocations.set(r,i)}switch(t){case 5126:return i.length?e.uniform1fv(r,i):e.uniform1f(r,i);case 35664:return e.uniform2fv(r,i);case 35665:return e.uniform3fv(r,i);case 35666:return e.uniform4fv(r,i);case 35670:case 5124:case 35678:case 36306:case 35680:case 36289:return i.length?e.uniform1iv(r,i):e.uniform1i(r,i);case 35671:case 35667:return e.uniform2iv(r,i);case 35672:case 35668:return e.uniform3iv(r,i);case 35673:case 35669:return e.uniform4iv(r,i);case 35674:return e.uniformMatrix2fv(r,!1,i);case 35675:return e.uniformMatrix3fv(r,!1,i);case 35676:return e.uniformMatrix4fv(r,!1,i)}}function og(e){let t=e.split(`
`);for(let r=0;r<t.length;r++)t[r]=r+1+": "+t[r];return t.join(`
`)}function s5(e){let t=e.length,r=e[0].length;if(r===void 0)return e;let i=t*r,n=sg[i];n||(sg[i]=n=new Float32Array(i));for(let a=0;a<t;a++)n.set(e[a],a*r);return n}function o5(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function l5(e,t){for(let r=0,i=e.length;r<i;r++)e[r]=t[r]}var Zd=0;function lg(e){Zd>100||(console.warn(e),Zd++,Zd>100&&console.warn("More than 100 program warnings - stopping logs."))}var Yd=new dn,c5=1,_g=class{constructor({canvas:e=document.createElement("canvas"),width:t=300,height:r=150,dpr:i=1,alpha:n=!1,depth:a=!0,stencil:s=!1,antialias:o=!1,premultipliedAlpha:l=!1,preserveDrawingBuffer:c=!1,powerPreference:h="default",autoClear:f=!0,webgl:p=2}={}){let x={alpha:n,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h};this.dpr=i,this.alpha=n,this.color=!0,this.depth=a,this.stencil=s,this.premultipliedAlpha=l,this.autoClear=f,this.id=c5++,p===2&&(this.gl=e.getContext("webgl2",x)),this.isWebgl2=!!this.gl,this.gl||(this.gl=e.getContext("webgl",x)),this.gl||console.error("unable to create webgl context"),this.gl.renderer=this,this.setSize(t,r),this.state={},this.state.blendFunc={src:this.gl.ONE,dst:this.gl.ZERO},this.state.blendEquation={modeRGB:this.gl.FUNC_ADD},this.state.cullFace=!1,this.state.frontFace=this.gl.CCW,this.state.depthMask=!0,this.state.depthFunc=this.gl.LEQUAL,this.state.premultiplyAlpha=!1,this.state.flipY=!1,this.state.unpackAlignment=4,this.state.framebuffer=null,this.state.viewport={x:0,y:0,width:null,height:null},this.state.textureUnits=[],this.state.activeTextureUnit=0,this.state.boundBuffer=null,this.state.uniformLocations=new Map,this.state.currentProgram=null,this.extensions={},this.isWebgl2?(this.getExtension("EXT_color_buffer_float"),this.getExtension("OES_texture_float_linear")):(this.getExtension("OES_texture_float"),this.getExtension("OES_texture_float_linear"),this.getExtension("OES_texture_half_float"),this.getExtension("OES_texture_half_float_linear"),this.getExtension("OES_element_index_uint"),this.getExtension("OES_standard_derivatives"),this.getExtension("EXT_sRGB"),this.getExtension("WEBGL_depth_texture"),this.getExtension("WEBGL_draw_buffers")),this.getExtension("WEBGL_compressed_texture_astc"),this.getExtension("EXT_texture_compression_bptc"),this.getExtension("WEBGL_compressed_texture_s3tc"),this.getExtension("WEBGL_compressed_texture_etc1"),this.getExtension("WEBGL_compressed_texture_pvrtc"),this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),this.vertexAttribDivisor=this.getExtension("ANGLE_instanced_arrays","vertexAttribDivisor","vertexAttribDivisorANGLE"),this.drawArraysInstanced=this.getExtension("ANGLE_instanced_arrays","drawArraysInstanced","drawArraysInstancedANGLE"),this.drawElementsInstanced=this.getExtension("ANGLE_instanced_arrays","drawElementsInstanced","drawElementsInstancedANGLE"),this.createVertexArray=this.getExtension("OES_vertex_array_object","createVertexArray","createVertexArrayOES"),this.bindVertexArray=this.getExtension("OES_vertex_array_object","bindVertexArray","bindVertexArrayOES"),this.deleteVertexArray=this.getExtension("OES_vertex_array_object","deleteVertexArray","deleteVertexArrayOES"),this.drawBuffers=this.getExtension("WEBGL_draw_buffers","drawBuffers","drawBuffersWEBGL"),this.parameters={},this.parameters.maxTextureUnits=this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),this.parameters.maxAnisotropy=this.getExtension("EXT_texture_filter_anisotropic")?this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0}setSize(e,t){this.width=e,this.height=t,this.gl.canvas.width=e*this.dpr,this.gl.canvas.height=t*this.dpr,this.gl.canvas.style&&Object.assign(this.gl.canvas.style,{width:e+"px",height:t+"px"})}setViewport(e,t,r=0,i=0){this.state.viewport.width===e&&this.state.viewport.height===t||(this.state.viewport.width=e,this.state.viewport.height=t,this.state.viewport.x=r,this.state.viewport.y=i,this.gl.viewport(r,i,e,t))}setScissor(e,t,r=0,i=0){this.gl.scissor(r,i,e,t)}enable(e){this.state[e]!==!0&&(this.gl.enable(e),this.state[e]=!0)}disable(e){this.state[e]!==!1&&(this.gl.disable(e),this.state[e]=!1)}setBlendFunc(e,t,r,i){this.state.blendFunc.src===e&&this.state.blendFunc.dst===t&&this.state.blendFunc.srcAlpha===r&&this.state.blendFunc.dstAlpha===i||(this.state.blendFunc.src=e,this.state.blendFunc.dst=t,this.state.blendFunc.srcAlpha=r,this.state.blendFunc.dstAlpha=i,r!==void 0?this.gl.blendFuncSeparate(e,t,r,i):this.gl.blendFunc(e,t))}setBlendEquation(e,t){e=e||this.gl.FUNC_ADD,!(this.state.blendEquation.modeRGB===e&&this.state.blendEquation.modeAlpha===t)&&(this.state.blendEquation.modeRGB=e,this.state.blendEquation.modeAlpha=t,t!==void 0?this.gl.blendEquationSeparate(e,t):this.gl.blendEquation(e))}setCullFace(e){this.state.cullFace!==e&&(this.state.cullFace=e,this.gl.cullFace(e))}setFrontFace(e){this.state.frontFace!==e&&(this.state.frontFace=e,this.gl.frontFace(e))}setDepthMask(e){this.state.depthMask!==e&&(this.state.depthMask=e,this.gl.depthMask(e))}setDepthFunc(e){this.state.depthFunc!==e&&(this.state.depthFunc=e,this.gl.depthFunc(e))}setStencilMask(e){this.state.stencilMask!==e&&(this.state.stencilMask=e,this.gl.stencilMask(e))}setStencilFunc(e,t,r){this.state.stencilFunc===e&&this.state.stencilRef===t&&this.state.stencilFuncMask===r||(this.state.stencilFunc=e||this.gl.ALWAYS,this.state.stencilRef=t||0,this.state.stencilFuncMask=r||0,this.gl.stencilFunc(e||this.gl.ALWAYS,t||0,r||0))}setStencilOp(e,t,r){this.state.stencilFail===e&&this.state.stencilDepthFail===t&&this.state.stencilDepthPass===r||(this.state.stencilFail=e,this.state.stencilDepthFail=t,this.state.stencilDepthPass=r,this.gl.stencilOp(e,t,r))}activeTexture(e){this.state.activeTextureUnit!==e&&(this.state.activeTextureUnit=e,this.gl.activeTexture(this.gl.TEXTURE0+e))}bindFramebuffer({target:e=this.gl.FRAMEBUFFER,buffer:t=null}={}){this.state.framebuffer!==t&&(this.state.framebuffer=t,this.gl.bindFramebuffer(e,t))}getExtension(e,t,r){return t&&this.gl[t]?this.gl[t].bind(this.gl):(this.extensions[e]||(this.extensions[e]=this.gl.getExtension(e)),t?this.extensions[e]?this.extensions[e][r].bind(this.extensions[e]):null:this.extensions[e])}sortOpaque(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:e.zDepth!==t.zDepth?e.zDepth-t.zDepth:t.id-e.id}sortTransparent(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.zDepth!==t.zDepth?t.zDepth-e.zDepth:t.id-e.id}sortUI(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:t.id-e.id}getRenderList({scene:e,camera:t,frustumCull:r,sort:i}){let n=[];if(t&&r&&t.updateFrustum(),e.traverse(a=>{if(!a.visible)return!0;a.draw&&(r&&a.frustumCulled&&t&&!t.frustumIntersectsMesh(a)||n.push(a))}),i){let a=[],s=[],o=[];n.forEach(l=>{l.program.transparent?l.program.depthTest?s.push(l):o.push(l):a.push(l),l.zDepth=0,!(l.renderOrder!==0||!l.program.depthTest||!t)&&(l.worldMatrix.getTranslation(Yd),Yd.applyMatrix4(t.projectionViewMatrix),l.zDepth=Yd.z)}),a.sort(this.sortOpaque),s.sort(this.sortTransparent),o.sort(this.sortUI),n=a.concat(s,o)}return n}render({scene:e,camera:t,target:r=null,update:i=!0,sort:n=!0,frustumCull:a=!0,clear:s}){r===null?(this.bindFramebuffer(),this.setViewport(this.width*this.dpr,this.height*this.dpr)):(this.bindFramebuffer(r),this.setViewport(r.width,r.height)),(s||this.autoClear&&s!==!1)&&(this.depth&&(!r||r.depth)&&(this.enable(this.gl.DEPTH_TEST),this.setDepthMask(!0)),(this.stencil||!r||r.stencil)&&(this.enable(this.gl.STENCIL_TEST),this.setStencilMask(255)),this.gl.clear((this.color?this.gl.COLOR_BUFFER_BIT:0)|(this.depth?this.gl.DEPTH_BUFFER_BIT:0)|(this.stencil?this.gl.STENCIL_BUFFER_BIT:0))),i&&e.updateMatrixWorld(),t&&t.updateMatrixWorld(),this.getRenderList({scene:e,camera:t,frustumCull:a,sort:n}).forEach(o=>{o.draw({camera:t})})}};function u5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}function h5(e,t,r,i,n){return e[0]=t,e[1]=r,e[2]=i,e[3]=n,e}function d5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r*r+i*i+n*n+a*a;return s>0&&(s=1/Math.sqrt(s)),e[0]=r*s,e[1]=i*s,e[2]=n*s,e[3]=a*s,e}function f5(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function p5(e){return e[0]=0,e[1]=0,e[2]=0,e[3]=1,e}function m5(e,t,r){r=r*.5;let i=Math.sin(r);return e[0]=i*t[0],e[1]=i*t[1],e[2]=i*t[2],e[3]=Math.cos(r),e}function cg(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=r[0],l=r[1],c=r[2],h=r[3];return e[0]=i*h+s*o+n*c-a*l,e[1]=n*h+s*l+a*o-i*c,e[2]=a*h+s*c+i*l-n*o,e[3]=s*h-i*o-n*l-a*c,e}function g5(e,t,r){r*=.5;let i=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(r),l=Math.cos(r);return e[0]=i*l+s*o,e[1]=n*l+a*o,e[2]=a*l-n*o,e[3]=s*l-i*o,e}function v5(e,t,r){r*=.5;let i=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(r),l=Math.cos(r);return e[0]=i*l-a*o,e[1]=n*l+s*o,e[2]=a*l+i*o,e[3]=s*l-n*o,e}function x5(e,t,r){r*=.5;let i=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(r),l=Math.cos(r);return e[0]=i*l+n*o,e[1]=n*l-i*o,e[2]=a*l+s*o,e[3]=s*l-a*o,e}function _5(e,t,r,i){let n=t[0],a=t[1],s=t[2],o=t[3],l=r[0],c=r[1],h=r[2],f=r[3],p,x,v,m,g;return x=n*l+a*c+s*h+o*f,x<0&&(x=-x,l=-l,c=-c,h=-h,f=-f),1-x>1e-6?(p=Math.acos(x),v=Math.sin(p),m=Math.sin((1-i)*p)/v,g=Math.sin(i*p)/v):(m=1-i,g=i),e[0]=m*n+g*l,e[1]=m*a+g*c,e[2]=m*s+g*h,e[3]=m*o+g*f,e}function y5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r*r+i*i+n*n+a*a,o=s?1/s:0;return e[0]=-r*o,e[1]=-i*o,e[2]=-n*o,e[3]=a*o,e}function b5(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e[3]=t[3],e}function M5(e,t){let r=t[0]+t[4]+t[8],i;if(r>0)i=Math.sqrt(r+1),e[3]=.5*i,i=.5/i,e[0]=(t[5]-t[7])*i,e[1]=(t[6]-t[2])*i,e[2]=(t[1]-t[3])*i;else{let n=0;t[4]>t[0]&&(n=1),t[8]>t[n*3+n]&&(n=2);let a=(n+1)%3,s=(n+2)%3;i=Math.sqrt(t[n*3+n]-t[a*3+a]-t[s*3+s]+1),e[n]=.5*i,i=.5/i,e[3]=(t[a*3+s]-t[s*3+a])*i,e[a]=(t[a*3+n]+t[n*3+a])*i,e[s]=(t[s*3+n]+t[n*3+s])*i}return e}function S5(e,t,r="YXZ"){let i=Math.sin(t[0]*.5),n=Math.cos(t[0]*.5),a=Math.sin(t[1]*.5),s=Math.cos(t[1]*.5),o=Math.sin(t[2]*.5),l=Math.cos(t[2]*.5);return r==="XYZ"?(e[0]=i*s*l+n*a*o,e[1]=n*a*l-i*s*o,e[2]=n*s*o+i*a*l,e[3]=n*s*l-i*a*o):r==="YXZ"?(e[0]=i*s*l+n*a*o,e[1]=n*a*l-i*s*o,e[2]=n*s*o-i*a*l,e[3]=n*s*l+i*a*o):r==="ZXY"?(e[0]=i*s*l-n*a*o,e[1]=n*a*l+i*s*o,e[2]=n*s*o+i*a*l,e[3]=n*s*l-i*a*o):r==="ZYX"?(e[0]=i*s*l-n*a*o,e[1]=n*a*l+i*s*o,e[2]=n*s*o-i*a*l,e[3]=n*s*l+i*a*o):r==="YZX"?(e[0]=i*s*l+n*a*o,e[1]=n*a*l+i*s*o,e[2]=n*s*o-i*a*l,e[3]=n*s*l-i*a*o):r==="XZY"&&(e[0]=i*s*l-n*a*o,e[1]=n*a*l-i*s*o,e[2]=n*s*o+i*a*l,e[3]=n*s*l+i*a*o),e}var w5=u5,T5=h5,E5=f5,A5=d5,R5=class extends Array{constructor(e=0,t=0,r=0,i=1){super(e,t,r,i),this.onChange=()=>{},this._target=this;let n=["0","1","2","3"];return new Proxy(this,{set(a,s){let o=Reflect.set(...arguments);return o&&n.includes(s)&&a.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}get w(){return this[3]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set w(e){this._target[3]=e,this.onChange()}identity(){return p5(this._target),this.onChange(),this}set(e,t,r,i){return e.length?this.copy(e):(T5(this._target,e,t,r,i),this.onChange(),this)}rotateX(e){return g5(this._target,this._target,e),this.onChange(),this}rotateY(e){return v5(this._target,this._target,e),this.onChange(),this}rotateZ(e){return x5(this._target,this._target,e),this.onChange(),this}inverse(e=this._target){return y5(this._target,e),this.onChange(),this}conjugate(e=this._target){return b5(this._target,e),this.onChange(),this}copy(e){return w5(this._target,e),this.onChange(),this}normalize(e=this._target){return A5(this._target,e),this.onChange(),this}multiply(e,t){return t?cg(this._target,e,t):cg(this._target,this._target,e),this.onChange(),this}dot(e){return E5(this._target,e)}fromMatrix3(e){return M5(this._target,e),this.onChange(),this}fromEuler(e,t){return S5(this._target,e,e.order),t||this.onChange(),this}fromAxisAngle(e,t){return m5(this._target,e,t),this.onChange(),this}slerp(e,t){return _5(this._target,this._target,e,t),this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this._target[3]=e[t+3],this.onChange(),this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e}},C5=1e-6;function L5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function I5(e,t,r,i,n,a,s,o,l,c,h,f,p,x,v,m,g){return e[0]=t,e[1]=r,e[2]=i,e[3]=n,e[4]=a,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e[9]=h,e[10]=f,e[11]=p,e[12]=x,e[13]=v,e[14]=m,e[15]=g,e}function P5(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function D5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],x=t[11],v=t[12],m=t[13],g=t[14],u=t[15],_=r*o-i*s,d=r*l-n*s,y=r*c-a*s,M=i*l-n*o,b=i*c-a*o,S=n*c-a*l,E=h*m-f*v,T=h*g-p*v,w=h*u-x*v,R=f*g-p*m,C=f*u-x*m,A=p*u-x*g,L=_*A-d*C+y*R+M*w-b*T+S*E;return L?(L=1/L,e[0]=(o*A-l*C+c*R)*L,e[1]=(n*C-i*A-a*R)*L,e[2]=(m*S-g*b+u*M)*L,e[3]=(p*b-f*S-x*M)*L,e[4]=(l*w-s*A-c*T)*L,e[5]=(r*A-n*w+a*T)*L,e[6]=(g*y-v*S-u*d)*L,e[7]=(h*S-p*y+x*d)*L,e[8]=(s*C-o*w+c*E)*L,e[9]=(i*w-r*C-a*E)*L,e[10]=(v*b-m*y+u*_)*L,e[11]=(f*y-h*b-x*_)*L,e[12]=(o*T-s*R-l*E)*L,e[13]=(r*R-i*T+n*E)*L,e[14]=(m*d-v*M-g*_)*L,e[15]=(h*M-f*d+p*_)*L,e):null}function yg(e){let t=e[0],r=e[1],i=e[2],n=e[3],a=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=e[9],f=e[10],p=e[11],x=e[12],v=e[13],m=e[14],g=e[15],u=t*s-r*a,_=t*o-i*a,d=t*l-n*a,y=r*o-i*s,M=r*l-n*s,b=i*l-n*o,S=c*v-h*x,E=c*m-f*x,T=c*g-p*x,w=h*m-f*v,R=h*g-p*v,C=f*g-p*m;return u*C-_*R+d*w+y*T-M*E+b*S}function ug(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],f=t[8],p=t[9],x=t[10],v=t[11],m=t[12],g=t[13],u=t[14],_=t[15],d=r[0],y=r[1],M=r[2],b=r[3];return e[0]=d*i+y*o+M*f+b*m,e[1]=d*n+y*l+M*p+b*g,e[2]=d*a+y*c+M*x+b*u,e[3]=d*s+y*h+M*v+b*_,d=r[4],y=r[5],M=r[6],b=r[7],e[4]=d*i+y*o+M*f+b*m,e[5]=d*n+y*l+M*p+b*g,e[6]=d*a+y*c+M*x+b*u,e[7]=d*s+y*h+M*v+b*_,d=r[8],y=r[9],M=r[10],b=r[11],e[8]=d*i+y*o+M*f+b*m,e[9]=d*n+y*l+M*p+b*g,e[10]=d*a+y*c+M*x+b*u,e[11]=d*s+y*h+M*v+b*_,d=r[12],y=r[13],M=r[14],b=r[15],e[12]=d*i+y*o+M*f+b*m,e[13]=d*n+y*l+M*p+b*g,e[14]=d*a+y*c+M*x+b*u,e[15]=d*s+y*h+M*v+b*_,e}function U5(e,t,r){let i=r[0],n=r[1],a=r[2],s,o,l,c,h,f,p,x,v,m,g,u;return t===e?(e[12]=t[0]*i+t[4]*n+t[8]*a+t[12],e[13]=t[1]*i+t[5]*n+t[9]*a+t[13],e[14]=t[2]*i+t[6]*n+t[10]*a+t[14],e[15]=t[3]*i+t[7]*n+t[11]*a+t[15]):(s=t[0],o=t[1],l=t[2],c=t[3],h=t[4],f=t[5],p=t[6],x=t[7],v=t[8],m=t[9],g=t[10],u=t[11],e[0]=s,e[1]=o,e[2]=l,e[3]=c,e[4]=h,e[5]=f,e[6]=p,e[7]=x,e[8]=v,e[9]=m,e[10]=g,e[11]=u,e[12]=s*i+h*n+v*a+t[12],e[13]=o*i+f*n+m*a+t[13],e[14]=l*i+p*n+g*a+t[14],e[15]=c*i+x*n+u*a+t[15]),e}function k5(e,t,r){let i=r[0],n=r[1],a=r[2];return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=t[3]*i,e[4]=t[4]*n,e[5]=t[5]*n,e[6]=t[6]*n,e[7]=t[7]*n,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function N5(e,t,r,i){let n=i[0],a=i[1],s=i[2],o=Math.hypot(n,a,s),l,c,h,f,p,x,v,m,g,u,_,d,y,M,b,S,E,T,w,R,C,A,L,P;return Math.abs(o)<C5?null:(o=1/o,n*=o,a*=o,s*=o,l=Math.sin(r),c=Math.cos(r),h=1-c,f=t[0],p=t[1],x=t[2],v=t[3],m=t[4],g=t[5],u=t[6],_=t[7],d=t[8],y=t[9],M=t[10],b=t[11],S=n*n*h+c,E=a*n*h+s*l,T=s*n*h-a*l,w=n*a*h-s*l,R=a*a*h+c,C=s*a*h+n*l,A=n*s*h+a*l,L=a*s*h-n*l,P=s*s*h+c,e[0]=f*S+m*E+d*T,e[1]=p*S+g*E+y*T,e[2]=x*S+u*E+M*T,e[3]=v*S+_*E+b*T,e[4]=f*w+m*R+d*C,e[5]=p*w+g*R+y*C,e[6]=x*w+u*R+M*C,e[7]=v*w+_*R+b*C,e[8]=f*A+m*L+d*P,e[9]=p*A+g*L+y*P,e[10]=x*A+u*L+M*P,e[11]=v*A+_*L+b*P,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}function F5(e,t){return e[0]=t[12],e[1]=t[13],e[2]=t[14],e}function bg(e,t){let r=t[0],i=t[1],n=t[2],a=t[4],s=t[5],o=t[6],l=t[8],c=t[9],h=t[10];return e[0]=Math.hypot(r,i,n),e[1]=Math.hypot(a,s,o),e[2]=Math.hypot(l,c,h),e}function z5(e){let t=e[0],r=e[1],i=e[2],n=e[4],a=e[5],s=e[6],o=e[8],l=e[9],c=e[10],h=t*t+r*r+i*i,f=n*n+a*a+s*s,p=o*o+l*l+c*c;return Math.sqrt(Math.max(h,f,p))}var Mg=(function(){let e=[1,1,1];return function(t,r){let i=e;bg(i,r);let n=1/i[0],a=1/i[1],s=1/i[2],o=r[0]*n,l=r[1]*a,c=r[2]*s,h=r[4]*n,f=r[5]*a,p=r[6]*s,x=r[8]*n,v=r[9]*a,m=r[10]*s,g=o+f+m,u=0;return g>0?(u=Math.sqrt(g+1)*2,t[3]=.25*u,t[0]=(p-v)/u,t[1]=(x-c)/u,t[2]=(l-h)/u):o>f&&o>m?(u=Math.sqrt(1+o-f-m)*2,t[3]=(p-v)/u,t[0]=.25*u,t[1]=(l+h)/u,t[2]=(x+c)/u):f>m?(u=Math.sqrt(1+f-o-m)*2,t[3]=(x-c)/u,t[0]=(l+h)/u,t[1]=.25*u,t[2]=(p+v)/u):(u=Math.sqrt(1+m-o-f)*2,t[3]=(l-h)/u,t[0]=(x+c)/u,t[1]=(p+v)/u,t[2]=.25*u),t}})();function O5(e,t,r,i){let n=Io([e[0],e[1],e[2]]),a=Io([e[4],e[5],e[6]]),s=Io([e[8],e[9],e[10]]);yg(e)<0&&(n=-n),r[0]=e[12],r[1]=e[13],r[2]=e[14];let o=e.slice(),l=1/n,c=1/a,h=1/s;o[0]*=l,o[1]*=l,o[2]*=l,o[4]*=c,o[5]*=c,o[6]*=c,o[8]*=h,o[9]*=h,o[10]*=h,Mg(t,o),i[0]=n,i[1]=a,i[2]=s}function B5(e,t,r,i){let n=e,a=t[0],s=t[1],o=t[2],l=t[3],c=a+a,h=s+s,f=o+o,p=a*c,x=a*h,v=a*f,m=s*h,g=s*f,u=o*f,_=l*c,d=l*h,y=l*f,M=i[0],b=i[1],S=i[2];return n[0]=(1-(m+u))*M,n[1]=(x+y)*M,n[2]=(v-d)*M,n[3]=0,n[4]=(x-y)*b,n[5]=(1-(p+u))*b,n[6]=(g+_)*b,n[7]=0,n[8]=(v+d)*S,n[9]=(g-_)*S,n[10]=(1-(p+m))*S,n[11]=0,n[12]=r[0],n[13]=r[1],n[14]=r[2],n[15]=1,n}function H5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r+r,o=i+i,l=n+n,c=r*s,h=i*s,f=i*o,p=n*s,x=n*o,v=n*l,m=a*s,g=a*o,u=a*l;return e[0]=1-f-v,e[1]=h+u,e[2]=p-g,e[3]=0,e[4]=h-u,e[5]=1-c-v,e[6]=x+m,e[7]=0,e[8]=p+g,e[9]=x-m,e[10]=1-c-f,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function V5(e,t,r,i,n){let a=1/Math.tan(t/2),s=1/(i-n);return e[0]=a/r,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=(n+i)*s,e[11]=-1,e[12]=0,e[13]=0,e[14]=2*n*i*s,e[15]=0,e}function G5(e,t,r,i,n,a,s){let o=1/(t-r),l=1/(i-n),c=1/(a-s);return e[0]=-2*o,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*l,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*c,e[11]=0,e[12]=(t+r)*o,e[13]=(n+i)*l,e[14]=(s+a)*c,e[15]=1,e}function $5(e,t,r,i){let n=t[0],a=t[1],s=t[2],o=i[0],l=i[1],c=i[2],h=n-r[0],f=a-r[1],p=s-r[2],x=h*h+f*f+p*p;x===0?p=1:(x=1/Math.sqrt(x),h*=x,f*=x,p*=x);let v=l*p-c*f,m=c*h-o*p,g=o*f-l*h;return x=v*v+m*m+g*g,x===0&&(c?o+=1e-6:l?c+=1e-6:l+=1e-6,v=l*p-c*f,m=c*h-o*p,g=o*f-l*h,x=v*v+m*m+g*g),x=1/Math.sqrt(x),v*=x,m*=x,g*=x,e[0]=v,e[1]=m,e[2]=g,e[3]=0,e[4]=f*g-p*m,e[5]=p*v-h*g,e[6]=h*m-f*v,e[7]=0,e[8]=h,e[9]=f,e[10]=p,e[11]=0,e[12]=n,e[13]=a,e[14]=s,e[15]=1,e}function hg(e,t,r){return e[0]=t[0]+r[0],e[1]=t[1]+r[1],e[2]=t[2]+r[2],e[3]=t[3]+r[3],e[4]=t[4]+r[4],e[5]=t[5]+r[5],e[6]=t[6]+r[6],e[7]=t[7]+r[7],e[8]=t[8]+r[8],e[9]=t[9]+r[9],e[10]=t[10]+r[10],e[11]=t[11]+r[11],e[12]=t[12]+r[12],e[13]=t[13]+r[13],e[14]=t[14]+r[14],e[15]=t[15]+r[15],e}function dg(e,t,r){return e[0]=t[0]-r[0],e[1]=t[1]-r[1],e[2]=t[2]-r[2],e[3]=t[3]-r[3],e[4]=t[4]-r[4],e[5]=t[5]-r[5],e[6]=t[6]-r[6],e[7]=t[7]-r[7],e[8]=t[8]-r[8],e[9]=t[9]-r[9],e[10]=t[10]-r[10],e[11]=t[11]-r[11],e[12]=t[12]-r[12],e[13]=t[13]-r[13],e[14]=t[14]-r[14],e[15]=t[15]-r[15],e}function W5(e,t,r){return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*r,e[5]=t[5]*r,e[6]=t[6]*r,e[7]=t[7]*r,e[8]=t[8]*r,e[9]=t[9]*r,e[10]=t[10]*r,e[11]=t[11]*r,e[12]=t[12]*r,e[13]=t[13]*r,e[14]=t[14]*r,e[15]=t[15]*r,e}var wc=class extends Array{constructor(e=1,t=0,r=0,i=0,n=0,a=1,s=0,o=0,l=0,c=0,h=1,f=0,p=0,x=0,v=0,m=1){return super(e,t,r,i,n,a,s,o,l,c,h,f,p,x,v,m),this}get x(){return this[12]}get y(){return this[13]}get z(){return this[14]}get w(){return this[15]}set x(e){this[12]=e}set y(e){this[13]=e}set z(e){this[14]=e}set w(e){this[15]=e}set(e,t,r,i,n,a,s,o,l,c,h,f,p,x,v,m){return e.length?this.copy(e):(I5(this,e,t,r,i,n,a,s,o,l,c,h,f,p,x,v,m),this)}translate(e,t=this){return U5(this,t,e),this}rotate(e,t,r=this){return N5(this,r,e,t),this}scale(e,t=this){return k5(this,t,typeof e=="number"?[e,e,e]:e),this}add(e,t){return t?hg(this,e,t):hg(this,this,e),this}sub(e,t){return t?dg(this,e,t):dg(this,this,e),this}multiply(e,t){return e.length?t?ug(this,e,t):ug(this,this,e):W5(this,this,e),this}identity(){return P5(this),this}copy(e){return L5(this,e),this}fromPerspective({fov:e,aspect:t,near:r,far:i}={}){return V5(this,e,t,r,i),this}fromOrthogonal({left:e,right:t,bottom:r,top:i,near:n,far:a}){return G5(this,e,t,r,i,n,a),this}fromQuaternion(e){return H5(this,e),this}setPosition(e){return this.x=e[0],this.y=e[1],this.z=e[2],this}inverse(e=this){return D5(this,e),this}compose(e,t,r){return B5(this,e,t,r),this}decompose(e,t,r){return O5(this,e,t,r),this}getRotation(e){return Mg(e,this),this}getTranslation(e){return F5(e,this),this}getScaling(e){return bg(e,this),this}getMaxScaleOnAxis(){return z5(this)}lookAt(e,t,r){return $5(this,e,t,r),this}determinant(){return yg(this)}fromArray(e,t=0){return this[0]=e[t],this[1]=e[t+1],this[2]=e[t+2],this[3]=e[t+3],this[4]=e[t+4],this[5]=e[t+5],this[6]=e[t+6],this[7]=e[t+7],this[8]=e[t+8],this[9]=e[t+9],this[10]=e[t+10],this[11]=e[t+11],this[12]=e[t+12],this[13]=e[t+13],this[14]=e[t+14],this[15]=e[t+15],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e[t+4]=this[4],e[t+5]=this[5],e[t+6]=this[6],e[t+7]=this[7],e[t+8]=this[8],e[t+9]=this[9],e[t+10]=this[10],e[t+11]=this[11],e[t+12]=this[12],e[t+13]=this[13],e[t+14]=this[14],e[t+15]=this[15],e}};function j5(e,t,r="YXZ"){return r==="XYZ"?(e[1]=Math.asin(Math.min(Math.max(t[8],-1),1)),Math.abs(t[8])<.99999?(e[0]=Math.atan2(-t[9],t[10]),e[2]=Math.atan2(-t[4],t[0])):(e[0]=Math.atan2(t[6],t[5]),e[2]=0)):r==="YXZ"?(e[0]=Math.asin(-Math.min(Math.max(t[9],-1),1)),Math.abs(t[9])<.99999?(e[1]=Math.atan2(t[8],t[10]),e[2]=Math.atan2(t[1],t[5])):(e[1]=Math.atan2(-t[2],t[0]),e[2]=0)):r==="ZXY"?(e[0]=Math.asin(Math.min(Math.max(t[6],-1),1)),Math.abs(t[6])<.99999?(e[1]=Math.atan2(-t[2],t[10]),e[2]=Math.atan2(-t[4],t[5])):(e[1]=0,e[2]=Math.atan2(t[1],t[0]))):r==="ZYX"?(e[1]=Math.asin(-Math.min(Math.max(t[2],-1),1)),Math.abs(t[2])<.99999?(e[0]=Math.atan2(t[6],t[10]),e[2]=Math.atan2(t[1],t[0])):(e[0]=0,e[2]=Math.atan2(-t[4],t[5]))):r==="YZX"?(e[2]=Math.asin(Math.min(Math.max(t[1],-1),1)),Math.abs(t[1])<.99999?(e[0]=Math.atan2(-t[9],t[5]),e[1]=Math.atan2(-t[2],t[0])):(e[0]=0,e[1]=Math.atan2(t[8],t[10]))):r==="XZY"&&(e[2]=Math.asin(-Math.min(Math.max(t[4],-1),1)),Math.abs(t[4])<.99999?(e[0]=Math.atan2(t[6],t[5]),e[1]=Math.atan2(t[8],t[0])):(e[0]=Math.atan2(-t[9],t[10]),e[1]=0)),e}var fg=new wc,q5=class extends Array{constructor(e=0,t=e,r=e,i="YXZ"){super(e,t,r),this.order=i,this.onChange=()=>{},this._target=this;let n=["0","1","2"];return new Proxy(this,{set(a,s){let o=Reflect.set(...arguments);return o&&n.includes(s)&&a.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set(e,t=e,r=e){return e.length?this.copy(e):(this._target[0]=e,this._target[1]=t,this._target[2]=r,this.onChange(),this)}copy(e){return this._target[0]=e[0],this._target[1]=e[1],this._target[2]=e[2],this.onChange(),this}reorder(e){return this._target.order=e,this.onChange(),this}fromRotationMatrix(e,t=this.order){return j5(this._target,e,t),this.onChange(),this}fromQuaternion(e,t=this.order,r){return fg.fromQuaternion(e),this._target.fromRotationMatrix(fg,t),r||this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e}},X5=class{constructor(){this.parent=null,this.children=[],this.visible=!0,this.matrix=new wc,this.worldMatrix=new wc,this.matrixAutoUpdate=!0,this.worldMatrixNeedsUpdate=!1,this.position=new dn,this.quaternion=new R5,this.scale=new dn(1),this.rotation=new q5,this.up=new dn(0,1,0),this.rotation._target.onChange=()=>this.quaternion.fromEuler(this.rotation,!0),this.quaternion._target.onChange=()=>this.rotation.fromQuaternion(this.quaternion,void 0,!0)}setParent(e,t=!0){this.parent&&e!==this.parent&&this.parent.removeChild(this,!1),this.parent=e,t&&e&&e.addChild(this,!1)}addChild(e,t=!0){~this.children.indexOf(e)||this.children.push(e),t&&e.setParent(this,!1)}removeChild(e,t=!0){~this.children.indexOf(e)&&this.children.splice(this.children.indexOf(e),1),t&&e.setParent(null,!1)}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.worldMatrixNeedsUpdate||e)&&(this.parent===null?this.worldMatrix.copy(this.matrix):this.worldMatrix.multiply(this.parent.worldMatrix,this.matrix),this.worldMatrixNeedsUpdate=!1,e=!0);for(let t=0,r=this.children.length;t<r;t++)this.children[t].updateMatrixWorld(e)}updateMatrix(){this.matrix.compose(this.quaternion,this.position,this.scale),this.worldMatrixNeedsUpdate=!0}traverse(e){if(!e(this))for(let t=0,r=this.children.length;t<r;t++)this.children[t].traverse(e)}decompose(){this.matrix.decompose(this.quaternion._target,this.position,this.scale),this.rotation.fromQuaternion(this.quaternion)}lookAt(e,t=!1){t?this.matrix.lookAt(this.position,e,this.up):this.matrix.lookAt(e,this.position,this.up),this.matrix.getRotation(this.quaternion._target),this.rotation.fromQuaternion(this.quaternion)}};function Z5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[4],e[4]=t[5],e[5]=t[6],e[6]=t[8],e[7]=t[9],e[8]=t[10],e}function Y5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r+r,o=i+i,l=n+n,c=r*s,h=i*s,f=i*o,p=n*s,x=n*o,v=n*l,m=a*s,g=a*o,u=a*l;return e[0]=1-f-v,e[3]=h-u,e[6]=p+g,e[1]=h+u,e[4]=1-c-v,e[7]=x-m,e[2]=p-g,e[5]=x+m,e[8]=1-c-f,e}function K5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function J5(e,t,r,i,n,a,s,o,l,c){return e[0]=t,e[1]=r,e[2]=i,e[3]=n,e[4]=a,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e}function Q5(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1,e}function eS(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*s-o*c,p=-h*a+o*l,x=c*a-s*l,v=r*f+i*p+n*x;return v?(v=1/v,e[0]=f*v,e[1]=(-h*i+n*c)*v,e[2]=(o*i-n*s)*v,e[3]=p*v,e[4]=(h*r-n*l)*v,e[5]=(-o*r+n*a)*v,e[6]=x*v,e[7]=(-c*r+i*l)*v,e[8]=(s*r-i*a)*v,e):null}function pg(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],f=t[8],p=r[0],x=r[1],v=r[2],m=r[3],g=r[4],u=r[5],_=r[6],d=r[7],y=r[8];return e[0]=p*i+x*s+v*c,e[1]=p*n+x*o+v*h,e[2]=p*a+x*l+v*f,e[3]=m*i+g*s+u*c,e[4]=m*n+g*o+u*h,e[5]=m*a+g*l+u*f,e[6]=_*i+d*s+y*c,e[7]=_*n+d*o+y*h,e[8]=_*a+d*l+y*f,e}function tS(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],f=t[8],p=r[0],x=r[1];return e[0]=i,e[1]=n,e[2]=a,e[3]=s,e[4]=o,e[5]=l,e[6]=p*i+x*s+c,e[7]=p*n+x*o+h,e[8]=p*a+x*l+f,e}function rS(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],f=t[8],p=Math.sin(r),x=Math.cos(r);return e[0]=x*i+p*s,e[1]=x*n+p*o,e[2]=x*a+p*l,e[3]=x*s-p*i,e[4]=x*o-p*n,e[5]=x*l-p*a,e[6]=c,e[7]=h,e[8]=f,e}function iS(e,t,r){let i=r[0],n=r[1];return e[0]=i*t[0],e[1]=i*t[1],e[2]=i*t[2],e[3]=n*t[3],e[4]=n*t[4],e[5]=n*t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function nS(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],x=t[11],v=t[12],m=t[13],g=t[14],u=t[15],_=r*o-i*s,d=r*l-n*s,y=r*c-a*s,M=i*l-n*o,b=i*c-a*o,S=n*c-a*l,E=h*m-f*v,T=h*g-p*v,w=h*u-x*v,R=f*g-p*m,C=f*u-x*m,A=p*u-x*g,L=_*A-d*C+y*R+M*w-b*T+S*E;return L?(L=1/L,e[0]=(o*A-l*C+c*R)*L,e[1]=(l*w-s*A-c*T)*L,e[2]=(s*C-o*w+c*E)*L,e[3]=(n*C-i*A-a*R)*L,e[4]=(r*A-n*w+a*T)*L,e[5]=(i*w-r*C-a*E)*L,e[6]=(m*S-g*b+u*M)*L,e[7]=(g*y-v*S-u*d)*L,e[8]=(v*b-m*y+u*_)*L,e):null}var aS=class extends Array{constructor(e=1,t=0,r=0,i=0,n=1,a=0,s=0,o=0,l=1){return super(e,t,r,i,n,a,s,o,l),this}set(e,t,r,i,n,a,s,o,l){return e.length?this.copy(e):(J5(this,e,t,r,i,n,a,s,o,l),this)}translate(e,t=this){return tS(this,t,e),this}rotate(e,t=this){return rS(this,t,e),this}scale(e,t=this){return iS(this,t,e),this}multiply(e,t){return t?pg(this,e,t):pg(this,this,e),this}identity(){return Q5(this),this}copy(e){return K5(this,e),this}fromMatrix4(e){return Z5(this,e),this}fromQuaternion(e){return Y5(this,e),this}fromBasis(e,t,r){return this.set(e[0],e[1],e[2],t[0],t[1],t[2],r[0],r[1],r[2]),this}inverse(e=this){return eS(this,e),this}getNormalMatrix(e){return nS(this,e),this}},sS=0,Sg=class extends X5{constructor(e,{geometry:t,program:r,mode:i=e.TRIANGLES,frustumCulled:n=!0,renderOrder:a=0}={}){super(),e.canvas||console.error("gl not passed as first argument to Mesh"),this.gl=e,this.id=sS++,this.geometry=t,this.program=r,this.mode=i,this.frustumCulled=n,this.renderOrder=a,this.modelViewMatrix=new wc,this.normalMatrix=new aS,this.beforeRenderCallbacks=[],this.afterRenderCallbacks=[]}onBeforeRender(e){return this.beforeRenderCallbacks.push(e),this}onAfterRender(e){return this.afterRenderCallbacks.push(e),this}draw({camera:e}={}){e&&(this.program.uniforms.modelMatrix||Object.assign(this.program.uniforms,{modelMatrix:{value:null},viewMatrix:{value:null},modelViewMatrix:{value:null},normalMatrix:{value:null},projectionMatrix:{value:null},cameraPosition:{value:null}}),this.program.uniforms.projectionMatrix.value=e.projectionMatrix,this.program.uniforms.cameraPosition.value=e.worldPosition,this.program.uniforms.viewMatrix.value=e.viewMatrix,this.modelViewMatrix.multiply(e.viewMatrix,this.worldMatrix),this.normalMatrix.getNormalMatrix(this.modelViewMatrix),this.program.uniforms.modelMatrix.value=this.worldMatrix,this.program.uniforms.modelViewMatrix.value=this.modelViewMatrix,this.program.uniforms.normalMatrix.value=this.normalMatrix),this.beforeRenderCallbacks.forEach(r=>r&&r({mesh:this,camera:e}));let t=this.program.cullFace&&this.worldMatrix.determinant()<0;this.program.use({flipFaces:t}),this.geometry.draw({mode:this.mode,program:this.program}),this.afterRenderCallbacks.forEach(r=>r&&r({mesh:this,camera:e}))}};var ir=640,Br=548,Ec=360,Tc=1.21;function Ac(e,t){return[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t)]}function Rs([e,t,r],[i,n,a,s]){let o=e*n+r*i;return[ir/2+(e*i-r*n)*Tc,Ec-(t*a-o*s)*Tc,t*s+o*a]}var oS=`
precision highp float;
attribute vec3 position;
attribute vec3 normal;
attribute vec4 surface;
attribute vec4 joint;
uniform vec4 orbit;
uniform vec4 pose;
uniform vec4 lighting;
varying vec3 color;
varying vec3 point;
varying float kind;
vec3 eye(vec3 p){
  float h=dot(p.xz,orbit.yx);
  return vec3(p.x*orbit.x-p.z*orbit.y, p.y*orbit.z-h*orbit.w, p.y*orbit.w+h*orbit.z);
}
vec3 animate(vec3 p){
  if(joint.w<.5)return p;
  if(joint.w>4.5)return p+vec3(0.,pose.w,0.);
  float a=joint.w<1.5?pose.x:joint.w<2.5?pose.y:joint.w<3.5?pose.z:pose.w;
  float c=cos(a),s=sin(a);
  if(joint.w<1.5)return vec3(p.x*c-p.z*s,p.y,p.x*s+p.z*c);
  return vec3(p.x*c-p.y*s,p.x*s+p.y*c,p.z);
}
void main(){
  vec3 q=eye(animate(position-joint.xyz)+joint.xyz);
  vec3 n=eye(joint.w>4.5?normal:animate(normal));
  kind=surface.w;
  point=position;
  float diffuse=max(0.,dot(n,vec3(-.56,.74,.36)));
  float light=.53+.45*diffuse+.16*max(normal.y,0.);
  float sheen=pow(max(0.,dot(n,vec3(-.29,.39,.875))),14.);
  vec3 tint=surface.rgb;
  // The table's gold, dusk and moonlight weights and a short exposure
  // change. Gallery, seats and tournament pieces receive zero throughout.
  if(dot(lighting,lighting)>0. && joint.w<2.5){
    vec3 gold=kind==1.?vec3(1.,.957,.635):tint*vec3(1.10,1.,.90)+vec3(.086,.067,0.);
    vec3 dusk=kind==1.?vec3(1.,.341,.208):tint*vec3(.60,.48,.72)+vec3(.047,.012,.102);
    vec3 moon=kind==1.?vec3(.576,.867,.949):tint*vec3(.66,.81,1.)+vec3(0.,0.,.145);
    tint+=lighting.x*(gold-tint)+lighting.y*(dusk-tint)+lighting.z*(moon-tint);
    float flare=lighting.w*(kind==1.?.64:kind==3.?.20:.36);
    tint+=flare*(tint+vec3(.26,.19,.095));
  }
  color=tint*light+vec3(.035,.035,.052)*(1.-diffuse);
  if(kind==1.)color=tint;
  if(kind==2.)color=color*1.12+sheen*vec3(.68,.46,.31);
  if(kind==3.)color=tint;
  if(kind==4.)color+=vec3(.3,.63,.7)*(sheen+.12*max(0.,1.-n.z));
  if(kind==5.)color=tint*(.87+.2*diffuse);
  // A cool rear light grazes dark hair, textile and fur. Restrict it to
  // articulated detail so a night sky or distant tower stays at night value.
  if(joint.w>.5 && kind!=1. && kind!=3.){
    float edge=max(0.,dot(n,vec3(.83,.55,.03)));
    float dark=clamp(1.-max(tint.r,max(tint.g,tint.b)),0.,1.);
    color+=vec3(.071,.092,.137)*edge*dark;
  }
  gl_Position=vec4(q.x*1.21/320.,(q.y*1.21-86.)/274.,-q.z/512.,1.);
}`,lS=`
precision highp float;
varying vec3 color;
varying vec3 point;
varying float kind;
void main(){
  vec3 outColor=color;
  if(abs(kind-3.)<.05){
    float band=sin(1.26*point.z+.24*sin(point.x*.8)+sin(point.x*.11));
    float flash=smoothstep(.80,.99,band);
    float coast=smoothstep(100.,178.,length(point.xz));
    outColor*=.73+.26*coast+.13*band;
    outColor+=vec3(.16,.25,.21)*flash*coast;
  }
  gl_FragColor=vec4(outColor,1.);
}`;function Tg(e,t){let r={alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"low-power"},i=e.getContext("webgl2",r)||e.getContext("webgl",r);if(!i)return null;let n=new _g({...r,canvas:e,width:ir,height:Br}),a=new xg(i,{vertex:oS,fragment:lS,cullFace:null,uniforms:{orbit:{value:[1,0,1,0]},pose:{value:la},lighting:{value:la}}});if(!i.getProgramParameter(a.program,i.LINK_STATUS))return null;let s=new Map;function o(l){s.get(l).geometry.remove(),s.delete(l)}return e.addEventListener("webglcontextlost",l=>{l.preventDefault(),t()},{once:!0}),(l,c,h=la,f=la)=>{if(i.isContextLost())return null;if(!s.has(l)){if(l.transient)for(let x of s.keys())x.transient&&o(x);s.size>=24&&o(s.keys().next().value);let p=new vg(i,Qm(l));s.set(l,new Sg(i,{geometry:p,program:a,frustumCulled:!1}))}return a.uniforms.orbit.value=c,a.uniforms.pose.value=h,a.uniforms.lighting.value=f,n.render({scene:s.get(l),sort:!1,frustumCull:!1,update:!1}),e}}var As=e=>Math.max(0,Math.min(255,e+.5))|0,cS=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;function wg(e,t,r){return cS?4278190080|As(r)<<16|As(t)<<8|As(e):As(e)<<24|As(t)<<16|As(r)<<8|255}function uS(e,t,r,i){let[n,a,s]=r,[o,l,c,h]=t,f=n*l+s*o,p=n*o-s*l,x=a*c-f*h,v=a*h+f*c,m=Math.max(0,-p*.56+x*.74+v*.36),g=.53+.45*m+.16*Math.max(a,0),u=9*(1-m),_=u,d=u*1.48,[y,M,b]=e.rgb,S=e.material;if(i&&(!e.bone||e.bone[3]<3)){let[E,T,w,R]=i,C=S===Je;y+=E*(C?255-y:.1*y+22)+T*(C?255-y:12-.4*y)+w*(C?147-y:-.34*y),M+=E*(C?244-M:17)+T*(C?87-M:3-.52*M)+w*(C?221-M:-.19*M),b+=E*(C?162-b:-.1*b)+T*(C?53-b:26-.28*b)+w*(C?242-b:37);let A=R*(C?.64:S===go?.2:.36);y+=A*(y+66),M+=A*(M+48),b+=A*(b+24)}if(S===Je||S===go)return wg(y,M,b);if(S===Gl&&(g=.87+.2*m,u=_=d=0),S===O||S===Yt){let E=Math.pow(Math.max(0,-p*.29+x*.39+v*.875),14);if(S===O)g*=1.12,u+=173*E,_+=117*E,d+=79*E;else{let T=E+.12*Math.max(0,1-v);u+=76*T,_+=161*T,d+=178*T}}if(e.bone){let E=Math.max(0,p*.83+x*.55+v*.03)*(1-Math.max(y,M,b)/255);u+=18*E,_+=23.5*E,d+=35*E}return wg(y*g+u,M*g+_,b*g+d)}function Eg(e,t=.8){let r=e.width=Math.round(ir*t),i=e.height=Math.round(Br*t),n=e.getContext("2d"),a=n.createImageData(r,i),s=new Uint32Array(a.data.buffer),o=new Float32Array(r*i);function l(h,f,p,x){let v=h[0],m=f[0],g=p[0],u=h[1],_=f[1],d=p[1],y=Math.max(0,Math.ceil(Math.min(v,m,g))),M=Math.min(r-1,Math.floor(Math.max(v,m,g))),b=Math.max(0,Math.ceil(Math.min(u,_,d))),S=Math.min(i-1,Math.floor(Math.max(u,_,d)));if(y>M||b>S)return;let E=(m-v)*(d-u)-(_-u)*(g-v);if(Math.abs(E)<.001)return;let T=(d-u)/E,w=(v-g)/E,R=(u-_)/E,C=(m-v)/E,A=f[2]-h[2],L=p[2]-h[2];for(let P=b;P<=S;P++){let I=(y-v)*T+(P-u)*w,F=(y-v)*R+(P-u)*C,D=P*r+y;for(let B=y;B<=M;B++,I+=T,F+=R,D++){if(I<-1e-5||F<-1e-5||I+F>1.00001)continue;let G=h[2]+I*A+F*L;G>=o[D]&&(o[D]=G,s[D]=x)}}}let c=[];return(h,f,p=la,x=null)=>{let[v,m,g,u]=f;s.fill(0),o.fill(-1e5);for(let _ of h.faces){let d=ss(_.normal,_.bone,p,!0);if(!_.double&&d[1]*u+(d[0]*m+d[2]*v)*g<-1e-4)continue;let y=uS(_,f,d,x);for(let M=0;M<_.vertices.length;M++){let[b,S,E]=ss(_.vertices[M],_.bone,p),T=b*m+E*v,w=c[M]||(c[M]=[0,0,0]);w[0]=(ir/2+(b*v-E*m)*Tc)*t,w[1]=(Ec-(S*g-T*u)*Tc)*t,w[2]=S*u+T*g}for(let M=1;M<_.vertices.length-1;M++)l(c[0],c[M],c[M+1],y)}return n.putImageData(a,0,0),e}}var hS=new Set([...Zl,...Co,...Lo]);function Mr(e,t="still",r=0,i="idle",n=""){return hS.has(e)?`<span class="piece-body ${t==="spin"?"portable":""}" aria-hidden="true" style="--still:url('./art/pieces/${e}.webp')">
    <canvas width="256" height="219" class="piece-mesh" data-piece="${e}" data-mode="${t}" data-side="${r}" data-pose="${i}"${n?' data-mark="'+n+'"':""}></canvas>
  </span>`:""}var Rc=(e,t,r)=>Math.max(t,Math.min(e,r)),dS=e=>e==="sunstone"||e==="bloodstone",fS=new Set(Zl);function pS(e,t,r){let i=Math.sin(t);return e==="cheer"?[i*.19,-1.95+i*.18,2.1+i*.3,0]:e==="signal"?[i*.2,-.17,2.21+i*.27,0]:e==="ready"?[i*.14,-.18,1.36+i*.15,0]:e==="quiet"?[-.42,0,0,0]:[r?.18*i:0,-.12,.14+(r?.036*i:0),0]}function Ag(e,t){let r=Mc(),i=[],n=0,a=null,s=0,o=!1,l=new Map,c=new WeakMap;function h(d){let{canvas:y,mode:M}=d,S=M==="spin"?640:M==="moment"?410:M==="token"?244:M==="seat"?190:138;return y.width!==S&&(y.width=S,y.height=Math.round(S*Br/ir)),d}function f(d){let y=d.dataset.piece,M=d.dataset.mode,b=Number(d.dataset.side),S=fS.has(y),E=M==="spin",T=M==="seat",[w,R]=S?o0(y):[0,dS(y)?.22:.13],C=T?b*.44:S?w:b||(["lens","press","return"].includes(y)?-.37:.29),A={canvas:d,ctx:d.getContext("2d"),id:y,mode:M,key:"",free:E,human:S,isSeat:T,posture:d.dataset.pose,begin:r.read(),home:C,restPitch:R,yaw:C,goal:C,pitch:R,tilt:R,hover:0,over:!1,velocity:0,model:S?Yl(y):J1(y)};return c.set(d,A),h(A)}function p(d,y,M){let{canvas:b,id:S,human:E,mode:T,posture:w,free:R,model:C,ctx:A}=d,L=d===a?.slot;if(!C||!b.isConnected)return!1;let P=!t.matches;R&&o&&!L&&P&&(d.goal-=M*.53),!L&&Math.abs(d.velocity)>.01&&(d.goal+=d.velocity*M,d.velocity*=Math.exp(-5*M));let I=L||!P?1:1-Math.exp(-15*M);d.yaw+=(d.goal+d.hover-d.yaw)*I,d.pitch+=(d.tilt-d.pitch)*I;let F=Math.abs(d.goal+d.hover-d.yaw)>.002||Math.abs(d.tilt-d.pitch)>.002||Math.abs(d.velocity)>.01||L,D=T==="moment"&&P,B=P&&(D||d.over||R||w==="signal"||w==="cheer"),G=B?y*.0033:0,q=Rc((y-d.begin)/1480,0,1),Z=d.yaw+(D?Math.PI*2*(1-Math.pow(1-q,3)):0),re=Ac(Z,d.pitch),he=E?pS(d.over&&d.isSeat?"signal":w,G,R):[0,0,0,S==="shift"?-G*.62:0];d.hand&&(he=Z1(d.hand,he,y,!P)),si[S]&&(he[0]*=.55,he[1]*=.27,he[2]*=.27);let j=[S,T,Z.toFixed(3),d.pitch.toFixed(3),...he.map(J=>J.toFixed(2)),d.hand?.lighting[3].toFixed(3)].join("|");if(j===d.key)return F||!!d.hand?.move;d.key=j;let ee=!B&&!F&&!R&&!d.hand?.move,ne=ee&&l.get(j),de=ne||e(C,re,he,d.hand?.lighting);if(A.clearRect(0,0,b.width,b.height),A.drawImage(de,0,0,b.width,b.height),!ne&&si[S]&&re[0]>.45)for(let J of C.glows){let[ae,te]=Rs(J.at,re),N=b.width/ir,pe=A.createRadialGradient(ae*N,te*N,0,ae*N,te*N,J.r*N*1.6),we="#"+J.color.toString(16).padStart(6,"0");pe.addColorStop(0,we+"a6"),pe.addColorStop(1,we+"00"),A.save(),A.globalCompositeOperation="screen",A.fillStyle=pe,A.fillRect(ae*N-J.r*2*N,te*N-J.r*2*N,4*J.r*N,4*J.r*N),A.restore()}if(ee&&!ne){let J=document.createElement("canvas");J.width=b.width,J.height=b.height,J.getContext("2d").drawImage(b,0,0),l.size>=52&&l.delete(l.keys().next().value),l.set(j,J)}return b.classList.remove("unavailable"),b.classList.add("sculpted"),F||!!d.hand?.move}function x(d){if(n=0,document.hidden||!i.length)return;let y=a||o?17:33;if(s&&d-s<y-1){n=requestAnimationFrame(x);return}let M=Rc(s?(d-s)/1e3:.016,.001,.12),b=t.matches?r.read():r.advance(d),S=!1;s=d;for(let T of i)try{p(T,b,M)&&(S=!0)}catch{T.key="",T.canvas.classList.remove("sculpted"),T.canvas.classList.add("unavailable")}let E=i.some(T=>T.canvas.isConnected&&(T.human&&(T.free||T.over||T.posture==="signal"||T.posture==="cheer")||T.id==="shift"&&(T.free||T.over)||T.mode==="moment"&&b-T.begin<1520));!t.matches&&(S||o||a||E)?n=requestAnimationFrame(x):r.pause()}function v(){!n&&i.length&&!document.hidden&&(n=requestAnimationFrame(x))}function m(d,y=!1){r.focus(y),n&&cancelAnimationFrame(n),n=0;let M=Array.from(d.querySelectorAll("canvas[data-piece]")).filter(b=>b.getClientRects().length);i=M.map(b=>{let S=c.get(b)||f(b);return S.isSeat&&(S.posture=b.dataset.pose,S.hand=X1(S.hand,S.posture,b.dataset.mark,t.matches||document.hidden)),S}),a&&!M.includes(a.canvas)&&(a=null),(t.matches||!i.some(b=>b.free))&&(o=!1),s=0,i.length?x(performance.now()):r.pause()}function g(d=0){for(let y of i.filter(M=>M.free))y.velocity=0,d?y.goal+=d:(y.goal=y.home+Math.round((y.yaw-y.home)/(Math.PI*2))*Math.PI*2,y.tilt=y.restPitch);v()}function u(d){return o=d&&!t.matches&&i.some(y=>y.free),v(),o}document.addEventListener("pointerdown",d=>{if(!d.isPrimary||d.button!==0||a)return;let y=d.target.closest("canvas[data-piece]"),M=c.get(y);if(!M?.free)return;let b=Math.max(100,y.getBoundingClientRect().width);a={slot:M,canvas:y,pointer:d.pointerId,x:d.clientX,y:d.clientY,angle:M.yaw,pitch:M.pitch,width:b,time:performance.now(),last:d.clientX,moved:!1,speed:0},M.velocity=0,M.goal=M.yaw}),document.addEventListener("pointermove",d=>{let y=a;if(!y||d.pointerId!==y.pointer){if(t.matches||d.pointerType!=="mouse")return;let S=d.target.closest(".seat,.cast-seat,.avatar-option,.actions button");for(let E of i){if(E.free)continue;let T=S&&S.contains(E.canvas);!!T!==E.over&&(E.over=!!T,E.hover=T?.37:0,v())}return}let M=d.clientX-y.x;if(Math.abs(M)<4&&!y.moved)return;if(!y.moved){try{y.canvas.setPointerCapture(y.pointer)}catch{a=null;return}y.canvas.classList.add("held"),y.moved=!0}let b=performance.now();y.speed=(d.clientX-y.last)*5500/(y.width*Math.max(8,b-y.time)),y.last=d.clientX,y.time=b,y.slot.goal=y.angle-M*5.5/y.width,y.slot.tilt=Rc(y.pitch+(d.clientY-y.y)*.8/y.width,-.14,.52),t.matches&&(s=0),v()},{passive:!0});function _(d){if(!a||d.pointerId!==a.pointer)return;let{slot:y,canvas:M,speed:b,moved:S}=a;a=null,M.classList.remove("held"),M.hasPointerCapture(d.pointerId)&&M.releasePointerCapture(d.pointerId),S&&d.type==="pointerup"&&!t.matches&&(y.velocity=Rc(-b,-5,5)),v()}for(let d of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(d,_);return document.addEventListener("visibilitychange",()=>{document.hidden&&(n&&cancelAnimationFrame(n),n=s=0,r.pause(),a?.canvas.classList.remove("held"),a=null)}),{sync:m,auto:u,turn:g}}var mS='<span class="brand"><img alt="" width="43" height="43" src="./art/mark.svg">圆桌密令</span>',Lc=e=>va("sound",e?"speaker":"mute",e?"关闭音效":"开启音效",`aria-pressed="${e}"`);function Rg(e,t){let r=t?"<small>"+(t.linked?"云存档":"我的名片")+"</small>":"";return br(e.avatar)+"<span>"+Ee(e.nickname)+r+"</span>"+ce("down",16)}function Cg(e,t,r){let i=e.querySelector("main.lobby.theatre");if(!i||!i.classList.contains("miniatures"))return!1;let n=e.querySelector(".masthead .profile"),a=i.querySelector(".lobby-foot");if(!n||!a)return!1;let s=Rg(t,r);n.dataset.identity!==s&&(n.innerHTML=s,n.dataset.identity=s);let o=a.querySelector(".resume-room"),l=r?.active;return l?(!o||!o.textContent.includes(l.code)||!o.textContent.includes(Tt[l.id]?.name))&&(o?.remove(),a.insertAdjacentHTML("afterbegin",Gd(l))):o?.remove(),!0}function Qd(e){return`<section class="sheet hall-options"><h2 id="dialog-title">更多</h2>
    ${ie("history",ce("history",20)+"对局记录","secondary")}
    ${ie("models",ce("pawn",20)+"模型馆","secondary")}
    ${ie("sound",ce(e?"speaker":"mute",19)+(e?"关闭音效":"开启音效"),"secondary")}</section>`}function Lg(e,t=null,r=Ao()){return`<div class="atlas-host" aria-hidden="true" data-sky="${r.id}"></div><header class="masthead${t?" is-online":""}"><div class="bar"><div class="logo-line">${mS}${t?B1():""}</div>
    <nav aria-label="桌游工具">
      ${ie("toolbox",ce("menu",20)+"更多","hall-more",!1,'aria-label="更多" title="对局记录、模型馆与音效" aria-haspopup="dialog"')}
      ${ie("profile",Rg(e,t),"profile",!1,'aria-label="编辑头像和昵称" title="编辑头像和昵称"')}
    </nav></div></header>
    <main class="lobby theatre miniatures">
      <div class="welcome"><span class="flourish"></span><h1>${r.title}</h1><span class="flourish"></span></div>
      <div class="gateways">${Object.entries(Tt).map(([i,n])=>`
        <button type="button" class="destination ${i}" data-act="choose" data-id="${i}" aria-label="选择${n.name}" aria-describedby="details-${i}">
          <span class="gate-title">
            <strong>${n.name}${ce("right",15)}</strong>
            <span id="details-${i}">${n.min}–${n.max} 人 <i>·</i> ${n.time} 分钟</span>
          </span>
        </button>`).join("")}
      </div>
      <div class="lobby-foot">${t?.active?Gd(t.active):""}${ie("join",ce("ticket",21)+"输入房间号加入"+ce("arrow",18),"join-entry")}</div>
    </main>`}function Cc(e,t,r,i){return`<label class="choice-row"><span><strong>${t}</strong><small>${r}</small></span>
    <input data-opt="${e}" type="checkbox" role="switch" ${i?"checked":""}></label>`}function ef({id:e,count:t,options:r}){if(e==="avalon"){let i=t===10?4:t>=7?3:2,n=r.advanced&&i>2?i===4?"含莫德雷德和奥伯伦":"含莫德雷德":"经典阵容";return`好人 ${t-i} 人　邪恶 ${i} 人 <span>${n}</span>`}if(e==="undercover"){let i=t>=7&&r.double?2:1;return`平民 ${t-i} 人　卧底 ${i} 人 <span>${t>=7?"可选双卧底":"7 人起可选双卧底"}</span>`}return"每人 3 张底牌 <span>探长与主谋各 1 人</span>"}function Ic(e,t=5){return{id:e,count:t,options:{free:!0},expanded:!1}}function tf({count:e,options:t}){return{speechMode:t.free===!1?"ordered":"free",rolePreset:e>=7&&t.advanced?"advanced":"classic",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,undercoverCount:e>=7&&t.double?2:1}}function rf(e){let t=e?.gameType,r=e?.playerCount;if(!Object.hasOwn(Tt,t)||!Number.isInteger(r)||r<Tt[t].min||r>Tt[t].max)return null;let i=e.speechMode==="free"||e.speechMode==="ordered"?{speechMode:e.speechMode}:{};return t==="avalon"?{...i,gameType:t,playerCount:r,rolePreset:r>=7&&e.rolePreset==="advanced"?"advanced":"classic",hiddenVote:e.hiddenVote===!0,earlyAssassin:e.earlyAssassin===!0}:t==="undercover"?{...i,gameType:t,playerCount:r,undercoverCount:r>=7&&e.undercoverCount===2?2:1}:{...i,gameType:t,playerCount:r}}function Ig(e){let t=rf(e);if(!t)return null;let{gameType:r,playerCount:i}=t;return{id:r,count:i,options:{free:t.speechMode!=="ordered",advanced:t.rolePreset==="advanced",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,double:t.undercoverCount===2},expanded:!1}}function Pg(e){let t=e?Tt[e.id].name+" · "+e.count+" 人":"";return`<div class="sheet expired ${e?.id||""}">
    <div class="minor-heading">${ce("clock",16)} ${t||"重新入座"}</div>
    <h2 id="dialog-title">座位已失效</h2>
    <p>房间已关闭或座位已被替换。若朋友还在桌边，可以向房主确认最新房间号。</p>
    ${e?ie("restoreTable",ce("cards",19)+"沿用设置开新桌","primary"):""}
    ${ie("join",ce("ticket",19)+"输入房间号加入",e?"secondary":"primary")}
    ${ie("close","返回大厅","inline")}
  </div>`}function fn(e,t){let{id:r,count:i,options:n}=e,a=Tt[r],s=tf(e).speechMode==="free",o=Array.from({length:a.max-a.min+1},(f,p)=>p+a.min),l={avalon:1,cipher:4}[r],c={avalon:"角色图鉴",cipher:"雾港装备 · 16"}[r],h=l==null?"":ie("browse",ce(l===4?"case":"pair",17)+c,"inline",!1,'data-i="'+l+'"');return`<div class="configuration ${r}">
    <div class="setup-scroll">
    <div class="gateway-head">
      <div class="setting"><h2 id="dialog-title">${a.name}</h2>${Bd(a)}</div>
      ${ie("world",ce("expand",16)+"看棋盘","inline",!1,'aria-label="放大场景" data-id="'+r+'"')}
      ${ie("rules",ce("book",16)+"玩法","inline")}
    </div>
    <div class="config-main">
      <h3>${a.intro}</h3>
      <div class="roster">
        <div class="between"><strong>本桌人数 <small>含自己</small></strong>${h}</div>
        <div class="count-chooser" role="group" aria-label="选择人数">
          ${o.map(f=>ie("setCount",String(f),"",!1,`data-i="${f}" aria-label="${f} 人" aria-pressed="${f===i}"`)).join("")}
        </div>
        <small class="lineup" aria-live="polite">${ef(e)}</small>
      </div>
      ${r==="cipher"?"":`<div class="speech-options" role="group" aria-label="发言方式">
        ${ie("speechMode","线下·自由发言","",!1,'data-id="free" aria-pressed="'+s+'"')}
        ${ie("speechMode","线上·依次发言","",!1,'data-id="ordered" aria-pressed="'+!s+'"')}
      </div>`}
      ${r==="avalon"?`<details ${e.expanded?"open":""}><summary>进阶设置 ${ce("down",17)}</summary>
        ${i>=7?Cc("advanced","进阶角色","7 人起加入莫德雷德，10 人再加入奥伯伦",n.advanced):""}
        ${Cc("hiddenVote","隐藏投票","只显示票数，不公布个人选择",n.hiddenVote)}
        ${Cc("earlyAssassin","提前刺杀","猜错梅林则好人立即获胜",n.earlyAssassin)}
        </details>`:r==="undercover"&&i>=7?Cc("double","两名卧底","平民需找出两名卧底",n.double):""}

        ${r==="cipher"?`<div class="guide-entry"><span>Good Cop Bad Cop 实体版</span>
          <div>${ie("manual",ce("people",16)+"实体桌助手","inline")}${ie("library",ce("book",15)+"16 张装备","inline")}</div></div>`:""}
    </div></div>
      <div class="config-buttons">
        ${ie("create",ce("people",19)+"和朋友开桌","primary")}
        ${ie("quick",ce("play",18)+"单人试玩","secondary")}
        <p class="note">试玩将自动加入 ${i-1} 位虚拟桌友</p>
      </div>
    </div>`}function nf(e){return`<div class="pawn-preview">${Mr(lr(e).model,"spin",-.28)}</div>
    <span class="pawn-name">${oi[e]} · 左右拖动可旋转</span>`}function af(e,t){return oi.map((r,i)=>lr(i).masked===t?ie("avatar",br(i),"avatar-option",!1,`title="${r}" aria-label="${r}" aria-pressed="${i===e}" data-i="${i}"`):"").join("")}function Dg(e,t=null){return`<form id="profile" class="sheet">
    <h2 id="dialog-title">你的桌边名片</h2>
    <div id="pawn-choice">${nf(e.avatar)}</div>
    <div class="look-tabs" role="group" aria-label="头像系列">
      ${["动物","面具"].map((r,i)=>ie("avatarGroup",r,"look-tab",!1,'data-i="'+i+'" aria-pressed="'+(Number(lr(e.avatar).masked)===i)+'"')).join("")}
    </div>
    <div class="avatars" id="looks">${af(e.avatar,lr(e.avatar).masked)}</div>
    <label for="nickname">昵称</label>
    <input class="field" id="nickname" name="nickname" maxlength="10" autocomplete="nickname" placeholder="输入昵称" value="${Ee(e.nickname)}" required>
    <button class="primary">保存名片</button>${t?H1(t.linked):""}</form>`}function Pc(e,t,r=!1){return`<form id="join" class="sheet"><div class="minor-heading">${ce("ticket")} 好友邀请</div>
    <h2 id="dialog-title">加入房间</h2>

    <p class="note">${r?t?"收到好友邀请。确认昵称后就能入座。":"输入朋友分享的六位房间号。微信和网页都能加入。":"请向房主索取这个网页版的 6 位房间号。"}</p>
    <input id="room-number" name="code" required pattern="[0-9]{6}" maxlength="6" inputmode="numeric" class="field code" placeholder="000000" aria-label="6 位房间号" autocomplete="off" value="${Ee(t)}">
    <label for="nickname">我的昵称</label>
    <div class="identity-edit">${br(e.avatar)}<input class="field" name="nickname" id="nickname" value="${Ee(e.nickname)}" required maxlength="10"></div>
    <button class="primary" ${t.length===6?"":"disabled"}>加入房间 ${ce("arrow",18)}</button>
  </form>`}function Ug(e){return`<div class="sheet"><h2 id="dialog-title">对局记录</h2><p class="note">仅保留本机最近 30 局的公开结果。</p>
    ${e.length?`<div class="history-list">${e.map(({id:t,at:r,score:i,count:n,winner:a,trace:s})=>`<div class="history-card ${t}">
       <span class="mini-art">${bs(t)}</span>
       <div><strong>${Tt[t].name}</strong><small>${Ee(r)}　${Ee(n)} 人</small></div>
       <div><strong>${Ee(a)}</strong><small>${Ee(i)}</small>
         ${Array.isArray(s)&&s.length?'<div class="history-trace" aria-label="历轮任务">'+s.slice(0,5).map(o=>o==="win"?'<i title="成功">'+ce("check",12)+"</i>":'<i class="lost" title="失败">'+ce("close",12)+"</i>").join("")+"</div>":""}
       </div></div>`).join("")}</div>`:`<div class="empty">${ce("history",39)}<p>还没有完成的对局</p>${ie("close","去选一局","secondary")}</div>`}
  </div>`}var Tr=Object.freeze({done:"发言完毕",end:"结束讨论",undo:"撤销确认",again:"再次点击可撤销选择",vote:"确认投票",revote:"重新投票",voted:"你已投票",free:"自由发言",ordered:"依次发言",turn:"轮到你发言",out:"你已出局"}),sf="说完请点「"+Tr.done+"」",Dc=Object.freeze({sending:"正在提交选票",checking:"正在核对投票状态",retry:"未收到选票，请重新选择"});function Uc(e){return!!e&&(typeof e.approved=="boolean"||!!e.players?.length||!!e.mode||!!e.early)}function kc(e,t){let r=e?.room.game;return!!r&&r.phase==="vote"&&r.phaseId===t&&e.room.status==="playing"&&!!e.privateView&&e.privateView.alive!==!1&&!e.privateView.voted}var gS=e=>e==="speech"||e==="speaking"||e==="discussion";function kg(e,t){let r=e?.room,i=t?.room,n=i?.game,a=n?.lastVote;if(r?.status!=="playing"||i?.status!=="settled"||n?.gameType!=="undercover"||r.game?.gameId!==n.gameId||!a?.eliminatedId||a.tied)return null;let s=i.players.findIndex(l=>l.id===a.eliminatedId);if(s<0||!["undercover","civilian"].includes(a.eliminatedAlignment))return null;let o=a.eliminatedAlignment==="undercover";return{title:o?"抓到卧底":"未抓到卧底",detail:s+1+" 号 "+i.players[s].nickname+" 出局",type:"result",finding:o?"caught":"miss",label:"查看结果"}}function Cs(e){let{room:t,privateView:r,me:i}=e,n=t.game;if(!n||!gS(n.phase)||!r)return null;let a=r.alive!==!1&&(!n.aliveIds||n.aliveIds.includes(i)),s=!!r.speechDone,o=t.settings.speechMode==="free"||!t.settings.speechMode&&n.phase==="speech",c=(n.aliveIds?.length??n.seats?.filter(p=>!p.out).length??t.players.length)-(n.spokenCount??n.speechDoneCount??0),h=a&&!s&&(o||n.currentSpeakerId===i),f="还差 "+c+" 人发言";return{can:h,free:o,progress:f,undo:a&&s&&t.settings.speechMode==="free",finish:a&&n.phase==="discussion"&&!!r.actions?.endTalk,detail:a?h?sf+" · "+f:s&&n.phase==="discussion"&&r.actions?.endTalk?"已确认 · "+f+"，结束将跳过其余发言":s?"已确认 · "+f:f:Tr.out+" · "+f}}var Ng={select:"正在组队",speech:"队伍讨论",vote:"投票中",mission:"执行中",vote_result:"投票结束"};function Fg(e,t=0,r=""){let i=e.game;if(i?.gameType!=="avalon"||!Number.isInteger(t)||t<0||t>5)return null;let n=e.players.length,a=e.status==="playing"&&!i.winner,s=f=>e.players.findIndex(p=>p.id===f)+1,o=f=>(f||[]).map(s).filter(Boolean).map(p=>({n:p,name:e.players[p-1].nickname})),l=i.missionResults||[],c=l.filter(f=>f.success).length,h=[];for(let f=5;f>0;f--){if(t?t!==f:f>i.round)continue;let p=l.find(w=>w.round===f),x=a&&f===i.round&&!!Ng[i.phase]&&!p,v=(i.voteResults||[]).filter(w=>w.round===f),m=v.find(w=>w.approved),g=x&&["speech","vote","mission"].includes(i.phase),u=o(p?.teamIds||m?.teamIds||(g?i.selectedIds:[])),_=s(p?.captainId||m?.captainId||(x?i.captainId:null)),d=p?!!p.direct:!!(g&&i.forceNext),y=i.missionSizes[f-1],M=p?.threshold||(f===4&&n>=7?2:1),b=p?p.success?"won":"lost":x?"live":"future",S=p?p.success?"任务成功":"任务失败":x?Ng[i.phase]:a&&i.phase!=="assassination"?"尚未开始":"未执行",E="";x&&(i.phase==="select"&&(E=i.forceNext?"本次直接出发":"已否决 "+(i.rejectCount||0)+" / 3"),i.phase==="speech"&&(E="已发言 "+i.speechDoneCount+" / "+n),i.phase==="vote"&&(E="已投票 "+i.voteSubmittedCount+" / "+n),i.phase==="mission"&&(E="已出牌 "+i.missionSubmittedCount+" / "+y),i.phase==="vote_result"&&v.length&&(S=m?"提名通过":"提名未通过"));let T=v.map((w,R)=>{let C=f+"-"+(R+1),A=!e.settings.hiddenVote&&Array.isArray(w.choices)&&w.choices.length>0,L=I=>A?o(w.choices.filter(F=>F.approved===I).map(F=>F.playerId)):[],P=w.approve+w.reject;return{key:C,number:R+1,approved:w.approved,approve:w.approve,reject:w.reject,captain:s(w.captainId),width:P?Math.round(100*w.approve/P):0,team:w.approved&&u.length?[]:o(w.teamIds),visible:A,yes:L(!0),no:L(!1),open:A&&r===C}}).reverse();h.push({k:f,round:f,title:S,state:b,current:x,progress:E,team:u,captain:_,direct:d,required:y,threshold:M,rule:M===2?"两张失败牌才会失败":"一张失败牌即失败",teamLabel:g&&!m&&!d?"提名队员":"出发队员",missing:!!p&&!u.length,completed:!!p,failCards:p?.failCards??0,reports:T})}return{expedition:!0,round:t,items:h,won:c,lost:l.length-c,opened:r,heading:i.winner?"本局结束":i.phase==="assassination"?"终局 · 寻找梅林":""}}var lf={select:"组队",speech:"讨论",discussion:"讨论",vote:"投票",vote_result:"投票结果",mission:"任务",mission_result:"任务结果",assassination:"终局",speaking:"描述",round_result:"揭晓",brief:"确认底牌",turn:"行动",aim:"调整指向",keep:"选择装备",disclose:"公开底牌",duel:"开枪",settlement:"终局"},Og=(e,t)=>e.players.findIndex(r=>r.id===t)+1;function Er(e,t){let r=Og(e,t);return r?r+" 号 "+Ee(e.players[r-1].nickname):"桌友"}var vS=(e,t)=>t.map(r=>Er(e,r)).join("、");function Bg(e,t=null){let r=e.game;if(!r||r.gameType!=="avalon")return"";let i=r.phase==="select"&&Array.isArray(t);if(r.phase==="select"&&!i)return`<div class="crew" aria-hidden="true" data-slots="${r.required}">${'<span class="crew-open">—</span>'.repeat(r.required)}</div>`;if(!i&&!["speech","vote","vote_result","mission","mission_result"].includes(r.phase))return"";let n=i?t:r.selectedIds;if(!n.length&&!i)return"";let a=Array.from({length:r.required},(s,o)=>{let l=n[o],c=Og(e,l);return c?`<span class="crew-seat" title="${Er(e,l)}"><i>${c}</i><b>${Ee(e.players[c-1].nickname)}</b></span>`:'<span class="slot-empty" aria-label="待选">'+ce("plus",14)+"</span>"});return`<div class="crew" aria-label="${i?"正在选择":"本轮队伍"}" data-slots="${r.required}">
    ${a.join("")}${i&&n.length?ie("clearTeam",ce("undo",15)+"重选","redo-pick",!1,'aria-label="重新选择队员"'):""}</div>`}function zg(e){let t=e.game;if(!t)return"已有 "+e.players.length+" 人入座";let r=(i,n,a)=>i+" "+n+" / "+a;switch(t.phase){case"select":return Er(e,t.captainId)+" 选择 "+t.required+" 名队员";case"speech":case"discussion":return r("已发言",t.speechDoneCount,t.seats?.filter(i=>!i.out).length??e.players.length);case"vote":return r("已投票",t.voteSubmittedCount,t.aliveIds?.length||e.players.length);case"mission":return r("已出牌",t.missionSubmittedCount,t.required);case"speaking":return t.currentSpeakerId?Er(e,t.currentSpeakerId)+" 发言中":r("已发言",t.spokenCount,t.aliveIds.length);case"assassination":return"等待刺客指出梅林";case"vote_result":return t.lastVote.approved?"提名通过":"提名未通过";case"mission_result":return t.lastMission.success?"远征成功":"远征失败";case"round_result":return t.lastVote.tied?"最高票并列":Er(e,t.lastVote.eliminatedId)+" 出局";case"settlement":return yr[t.winner]+"胜利";case"duel":return Er(e,t.duel.from)+" 向 "+Er(e,t.duel.to)+" 开枪";case"disclose":return"等待"+Er(e,t.keeperId)+"选择公开牌";case"keep":return"等待"+Er(e,t.keeperId)+"保留装备";case"turn":case"aim":return"轮到 "+Er(e,t.actorId);default:return lf[t.phase]||"正在进行"}}function Fc(e,t=0){return e?.gameType!=="avalon"?"":`<div class="rounds" role="group" aria-label="远征记录">${e.missionSizes.map((r,i)=>{let n=e.missionResults[i],a=n?n.success?"sunstone":"bloodstone":"quest",s=!e.winner&&e.phase!=="assassination"&&e.round===i+1,o=n?n.success?"good":"bad":s?"current":"",l="第 "+(i+1)+" 轮 · "+r+" 人"+(n?n.success?" · 成功":" · 失败":s?" · 本轮":"");return ie("round",Mr(a,"icon")+"<b>"+(n?ce(n.success?"check":"close",14):r)+"</b>","stamp "+o,!1,`data-i="${i+1}" title="${l}" aria-label="查看${l}"${t?' aria-pressed="'+(t===i+1)+'"':s?' aria-current="step"':""}`)}).join("")}</div>`}function cf(e){if(!e)return"";let t=e.gameType==="cipher",r=`<span class="progress-title">第<b>${t?e.turn:e.round}</b>${t?"回合":"轮"}<em>${lf[e.phase]||"揭晓"}</em></span>`,i=e.gameType==="avalon"?Fc(e):`<div class="score">${t&&e.phase!=="brief"&&!e.duel?`<span>${e.direction===1?"顺":"逆"}时针 · 公池 ${e.supply} / ${e.capacity}</span>`:ce("people",16)+" 在场 "+(t?e.seats.filter(n=>!n.out).length:e.aliveIds.length)+" 人"}</div>`;return`<div class="timeline">${r}${i}</div>`}var Nc=(e,t,r="")=>`<div class="record ${r}"><b>${e}</b><p>${t}</p></div>`;function of(e,t){let r=e.map(i=>i.n+" 号 "+Ee(i.name)).join("、");return`<div class="quest-people" aria-label="${t}　${r}">${e.map(i=>`<span title="${i.n} 号 ${Ee(i.name)}"><i>${i.n}</i><b>${Ee(i.name)}</b></span>`).join("")}</div>`}function xS(e){let t=`<span class="vote-count" aria-label="同意 ${e.approve}　反对 ${e.reject}"><span class="agree">同意 <b>${e.approve}</b></span><span class="oppose">反对 <b>${e.reject}</b></span></span>`,i=`<span class="totals">${`<span class="balance" aria-hidden="true"><i style="width:${e.width}%"></i></span>`}${t}</span>`,n=(a,s)=>s.length?`<div class="ballot-side"><small>${a}</small>${of(s,a)}</div>`:"";return`<section class="vote-line">
    <div class="report-heading"><strong>提名 ${e.number}</strong>${e.captain?`<small>${e.captain} 号队长</small>`:""}<span class="verdict ${e.approved?"agree":"oppose"}">${e.approved?"通过":"否决"}</span></div>
    ${e.team.length?of(e.team,"提名"):""}
    ${e.visible?`<details data-report="${e.key}"><summary>${i}<span class="fold-votes">票型 ${ce("down",13)}</span></summary>
    ${n("同意",e.yes)}${n("反对",e.no)}</details>`:`<div class="hidden-tally">${i}<small>隐藏投票</small></div>`}
  </section>`}function Hg(e,t){let r=Fg(e,t);if(!r)return"";let i=n=>n.team.length?`<div class="quest-team"><small>${n.teamLabel}</small>${of(n.team,"队员")}</div>`:n.missing?'<small class="roster-gap">这轮未留存出发名单</small>':"";return`<div class="sheet journal avalon quest-log">
    <div class="minor-heading">${ce("flag",16)} 阿瓦隆 · ${e.players.length} 人</div>
    <div class="quest-heading"><h2 id="dialog-title">远征记录</h2><div class="quest-score"><span class="agree">成功 <b>${r.won}</b></span><span class="oppose">失败 <b>${r.lost}</b></span></div></div>
    <div class="quest-nav">${ie("log","全部","all-rounds",!1,'aria-pressed="'+!t+'"')}${Fc(e.game,t)}</div>
    ${!t&&r.heading?`<p class="end-caption">${r.heading}</p>`:""}
    ${r.items.map(n=>`<article class="quest-block ${n.state}">
      <div class="quest-title"><small>第 ${n.round} 轮</small><strong>${n.title}</strong>
        ${n.completed?`<span class="quest-fails">失败牌 <b>${n.failCards}</b> 张</span>`:`<small class="quest-live">${n.progress}</small>`}</div>
      <div class="quest-rule">${n.captain?n.captain+" 号队长 · ":""}${n.required} 人 · ${n.rule}${n.direct?" · 直接出发":""}</div>
      ${i(n)}${n.reports.map(xS).join("")}
    </article>`).join("")}
    ${ie("close",e.game.winner?"回到结算":"回到桌面","secondary")}
  </div>`}function _S(e){let t=e.game;if(!t)return Nc("等待开桌",zg(e),"live");let r=t.gameType,i=e.status==="settled"?"本局结束":(r==="cipher"?"第 "+t.turn+" 回合":"第 "+t.round+" 轮")+" · "+lf[t.phase],n=r==="avalon"&&t.selectedIds.length&&["speech","vote","vote_result","mission","mission_result"].includes(t.phase)?"<br>队员　"+vS(e,t.selectedIds):"";return Nc(i,zg(e)+n,"live")}function zc({room:e},t){return t?Hg(e,t):""}function Oc({room:e}){let t=e.game,r=e.settings.gameType,i=[];return t?.gameType==="avalon"?Hg(e,0):(t?.gameType==="cipher"?t.events.forEach(n=>i.push(Nc("第 "+n.turn+" 回合",Ee(n.text)))):t&&t.voteResults.forEach(n=>i.push(Nc(`第 ${n.round} 轮${n.ballot>1?" · 重投":""} · ${n.tied?"平票重投":Er(e,n.eliminatedId)+" 出局"+(n.eliminatedAlignment?" · "+yr[n.eliminatedAlignment]:"")}`,n.tally.map(a=>Er(e,a.playerId)+"　"+a.count+" 票").join("<br>")))),`<div class="sheet journal ${r}"><h2 id="dialog-title">本局记录</h2><p>${Tt[r].name} · ${e.players.length} 人在座</p>
    ${_S(e)}${i.reverse().join("")}${ie("close",t?.winner?"回到结算":"回到桌面","secondary")}</div>`)}var yS={9:[[50,13.5],[71,18],[90.5,40],[84,70],[62,86],[38,86],[16,70],[9.5,40],[29,18]],10:[[50,13.5],[71,18],[90.5,35],[90.5,65],[71,82],[50,86.5],[29,82],[9.5,65],[9.5,35],[29,18]]},bS={7:[[50,14],[75,18],[90,51],[67,84],[33,84],[10,51],[25,18]],8:[[50,14],[72,17],[90.5,50],[72,83],[50,86],[28,83],[9.5,50],[28,17]]};function uf(e,t,r=!1){let i=r?bS[t]:yS[t];if(i)return i[e];let n=2*Math.PI*e/t;return[50+41*Math.sin(n),50-(r?37:38)*Math.cos(n)]}var _a={chief:"探长",boss:"主谋",loyal:"忠诚",crooked:"变节"},Oi="ABC",MS={chief:"你是忠警首领。让同伴信任你，一起找出主谋。",boss:"你是黑警首领。隐藏身份，找出对面的探长。",officer:"保护探长。查出主谋，让主谋出局。",insider:"保护主谋。找出探长，让探长出局。"};function Bc(e,t="spin"){return Co.indexOf(e)<0?"":`<span aria-hidden="true" class="prop-art">${Mr(e,t)}</span>`}function hf(e,t=""){return`<span class="actor actor-avalon" data-art="${e.key}"><img class="figure" draggable="false" alt="${Ee(t)}" src="${e.painting}"></span>`}function df(e){return`<span class="court-seal" aria-hidden="true">
    <img class="personal-seal" draggable="false" alt="" src="${e.seal}">
    <svg viewBox="-60 -60 120 120" fill="none" stroke="currentColor" focusable="false">
      <path d="M-7-48a48.5 48.5 0 0 0-41 41m0 14a48.5 48.5 0 0 0 41 41m14 0a48.5 48.5 0 0 0 41-41m0-14a48.5 48.5 0 0 0-41-41"/>
      <path fill="currentColor" stroke="none" d="M0-59l3 10-3 6-3-6zM0 59l3-10-3-6-3 6zM-55 0l6-2 4 2-4 2zM55 0l-6-2-4 2 4 2z"/>
    </svg>
  </span>`}function Ls(e,t,r=0){if(e==="avalon"){let n=Wl[t.role];return n?`<span class="print" aria-hidden="true">${hf(n)}</span>
      <span class="crest-light" aria-hidden="true">${df(n)}</span>`:""}if(e==="cipher"&&t.roleKey==="double")return'<span class="actor two-faces" aria-hidden="true">'+Ls("cipher",{roleKey:"chief"})+Ls("cipher",{roleKey:"boss"})+"</span>";if(e!=="cipher")return"";let i=Fi[t.roleKey]?.[0]??0;return`<span class="actor actor-${e}" aria-hidden="true" style="--x:${i%4*100/3}%;--y:${Math.floor(i/4)*100}%"></span>`}function Vg(e){let t=lr(cs(2,e));return t.masked?'<span class="actor mask-art'+(t.duo?" duo-art":"")+'" aria-hidden="true" style="--x:'+t.x/(t.duo?1:3)+"%;--y:"+(t.y?100:0)+'%"></span>':""}function ya(e,t,r=!1){return`<span class="file-chip ${e||"unknown"}"><b>${Oi[t]}</b><span>${_a[e]||"未公开"}</span>${e?"<small>"+(r?"明牌":"暗牌")+"</small>":""}</span>`}function Hc(e){return e==="avalon"?"我的身份":e==="undercover"?"我的暗号":"我的档案"}var SS={avalon:["日蚀王庭","圆桌已经集结，你的誓言只属于自己。"],undercover:["假面之夜","记住你的暗号，别让其他人看到。"],cipher:["雾港警署","翻开档案，确认你真正效忠的一方。"]};function wS(e,t,r="reveal"){return`<div class="sheet secret ${t}">
    <div class="minor-heading">${ce("lock",15)} 仅你可见</div>
    <button type="button" data-act="${r}" class="sealed card-back" aria-label="轻触卡背翻开">
      <span class="foil"></span>${Hd()}<span class="token">${ce({avalon:"shield",undercover:"mask",cipher:"spy"}[t],44)}</span>
      <span class="back-setting">${SS[t][0]}</span>
      <strong id="dialog-title">${e}</strong>
      <small>请避开他人视线</small>
      <span class="back-crown" aria-hidden="true">${ce("star",14)}${ce("star",22)}${ce("star",14)}</span>
    </button>
    ${ie(r,ce("eye",18)+"翻开查看","primary")}
    <small class="peek-hint">回桌后长按「${e}」速览，松手即藏。</small>
  </div>`}function TS(e,t,r){let i=e.room.game.seats.find(s=>s.id===e.me),n=!!e.privateView.actions.lock;return`<div class="file-row">${[...t].map((s,o)=>{let l=e.privateView.files[Number(s)],c=i.face[Number(s)],h=ya(l,o,c);return n?ie("sortFile",h,r===o?"lifting":"",!1,`aria-label="交换 ${Oi[o]} ${_a[l]}" data-i="${o}" aria-pressed="${r===o}"`):h}).join("")}</div>
    ${n?"<small>"+(r==null?"可点两张牌互换位置，确认后锁定。":"再点一张牌，与 "+Oi[r]+" 交换。")+"</small>":""}`}function Jr(e,t,r="012",i=null){let{room:n,privateView:a}=e,s=n.settings.gameType,o=n.game;if(!t)return wS(Hc(s),s);let l=n.players.findIndex(u=>u.id===e.me);if(s==="undercover")return`<div class="sheet secret faceup undercover word-card">
    <div class="code-window">
      <span class="confidential">${ce("lock",14)}仅你可见</span>
      <span class="code-label">你的暗号</span>
      <h2 id="dialog-title" class="code-word">${Ee(a.word)}</h2>
      <span class="code-rule" aria-hidden="true"></span>
    </div>
    <div class="role-copy"><p>描述一个特征，别直接说出暗号。</p><small>你也可能是卧底。</small></div>
    ${ie("close",ce("lock",18)+"收起，回到桌面","primary")}
  </div>`;let c=s==="avalon",h=s==="cipher",f=a.role,p=c?a.alignment+"阵营":yr[a.alignment]+"阵营",x="";c?x=`<p class="calling">${Ee(a.summary)}</p><div class="knowledge">
      <b>${Ee(a.knowledgeTitle)}</b>
      ${a.knowledgePlayers.length?`<div class="knows">${a.knowledgePlayers.map(u=>`<span><em>${u.seatNumber}</em> ${Ee(u.nickname)}</span>`).join("")}</div>`:""}
      <small>${Ee(a.caveat)}</small></div>`:x=`<p>${MS[a.roleKey]||""}</p>${TS(e,r,i)}
      ${a.hand.length?`<div class="gear-line">${Bc(a.hand[0].id,"icon")}<span><b>${Ee(a.hand[0].title)}</b> · ${Ee(a.hand[0].effect)}</span></div>`:""}`;let v=a.canAssassinate&&n.settings.earlyAssassin&&["select","speech","vote"].includes(o.phase),m=h&&a.actions.lock,g=c?a.alignment==="邪恶":h&&a.alignment==="crooked";return`<div class="sheet secret faceup ${s} ${g?"enemy":""}">
    <div class="role-window">
      ${ff(s,a,l)}
      <div class="role-overlay" aria-hidden="true"></div><span class="foil"></span>${Hd()}
      <span class="confidential" title="离开窗口或 30 秒无操作时自动收起">${ce("lock",14)}仅你可见</span>
      <div class="role-live"><span class="affiliation">${p}</span><h2 id="dialog-title">${Ee(f)}</h2></div>
    </div>
    <div class="role-copy">${x}</div>
    ${ie(m?"lock":"close",ce("lock",18)+(m?"确认底牌，入场":"收起，回到桌面"),"primary")}
    ${v?ie("early","提前刺杀","danger"):""}
  </div>`}function ff(e,t,r){let i=fd(e,t,r),n=Ls(e,t,r);return i?`${e==="avalon"?n:`<div class="print">${n}</div>`}
    <div class="figure-display">${Mr(i,"spin",-.32)}</div>
    <div class="face-controls">
      ${ie("togglePrint",ce("photo",15)+"<span>原画</span>","print-toggle",!1,'aria-label="查看原画" aria-pressed="false"')}</div>`:n}function Gg(e,t,r,i){let n=e==="undercover"?lr(i).model:fd(e,t,r);return`<span class="final-portrait ${e}">${n?Mr(n,"token",-.19):Ls(e,t,r)}</span>`}var Vc={inspect:"调查",draw:"领装备",take:"拿枪牌",aim:"确认指向",fire:"开枪",showFile:"公开底牌",gear:"使用装备",withdraw:"撤回开枪",pass:"不干预",vouch:"替人担保",keep:"保留装备"},Gc=(e,t)=>Ee(e.room.players.find(r=>r.id===t)?.nickname||"桌友"),Bi=(e,t)=>e.room.players.findIndex(r=>r.id===t)+1,$n=(e,t)=>Bi(e,t)+" 号 · "+Gc(e,t),pn=(e,t,r="secondary",i="")=>{let n={inspect:"lens",draw:"chest",take:"mark",fire:"mark",vouch:"witness"}[e];return ie("move",(n?Mr(n,"icon"):i?ce(i,17):"")+(t||Vc[e]),r,!1,'data-command="'+e+'"')},Hr=(e,t,r="",i="")=>({title:e,detail:t,buttons:r,type:i}),$g=e=>`<div class="ack">${ce("check",16)}${e}</div>`,ES=e=>Math.max(0,Math.ceil((e.until-Date.now())/1e3)),LA=Object.fromEntries(Ss.map(e=>[e.id,e.title]));function AS(e,t,r){if(r.actions.gear)return"使用装备";let i=r.hand[0]?.id;if(i==="coffee"){if(e.nextId)return"已有下一位行动者";if(t===e.actorId)return"等其他人行动时使用"}return i==="taser"?e.actorId!==t?"限自己的行动阶段":e.seats.find(n=>n.id===t)?.markId?"已有枪牌，不能接手":"暂无可接手的枪牌":i==="bag"&&e.phase==="turn"?"需要两位其他在场玩家和一件装备":"暂无合适时机或目标"}function Wg(e,t){let r=t?.actions||{};return{notes:!!t?.notes?.length,gear:!!t?.hand?.length&&!r.keep&&!(e?.duel&&r.gear)&&!r.lock,file:!r.lock}}function jg(e,t){let{room:r,privateView:i,me:n}=e,a=r.game,s=i.actions,o=t.mode&&s[t.mode];if(!i.alive)return Hr("你已出局","留在桌边旁观，阵营获胜时你也能赢。");if(t.mode!=="fire"&&o&&o.some(p=>p.targetId)){let p={bag:"先点装备持有人，再选接收人。",taser:"先选一位持枪牌的玩家，再选新指向。",serum:"点选一人，由该玩家自行选牌公开。",polygraph:"选一位互查对象。结果只记入双方的私人笔记。"},x={inspect:"点选一名玩家，再私下查看一张暗牌。",take:o.some(v=>v.own!=null)?"点选一名玩家，再选自己的底牌公开。":"底牌已全部公开，点选一名玩家。",aim:"点选新目标，确认前保持原指向。",gear:p[i.hand[0]?.id]||i.hand[0]?.effect};return Hr(t.mode==="gear"?i.hand[0].title:t.mode==="take"?"枪牌要指向谁？":t.mode==="aim"?"改指哪一位？":Vc[t.mode]+" · 点选玩家",x[t.mode],ie("cancelMove","取消选择","secondary"),"select-agent")}if(a.phase==="brief")return s.lock?Hr("确认你的秘密身份","每人三张底牌，只有你能看到自己的完整档案。",ie("private","查看档案","primary")):Hr("等待其他人入场","你的档案已收起。",$g("已就绪"));let l=a.seats.find(p=>p.id===n);if(a.phase==="duel"){let p=a.duel,x=Bi(e,p.from),v=Bi(e,p.to),m=p.to===n?x+" 号向你开枪":p.from===n?"你"+bo(v):ec(x,v);if(s.withdraw)return Hr(m,"结算前可撤回，枪牌会归还公池。",pn("withdraw",null,"secondary"));if(!s.pass)return Hr(m,"等待其他人表态或倒计时结束。",$g("已表态"));let g=s.gear?ie("equipment","用装备","primary"):"",u=s.vouch?"亮一张暗牌可以救下对方。每人仅能担保一次。":s.gear?"可先用「"+i.hand[0].title+"」，表态后不能再用。":"倒计时结束自动结算。全员表态可提前结算。";return Hr(m,u,pn("pass",null,"secondary")+g+(s.vouch?pn("vouch",null,"primary"):""))}if(a.phase==="disclose")return s.showFile?Hr("吐真剂 · 轮到你亮牌","自行选择一张暗牌，确认后全桌可见。",pn("showFile","选择公开的牌","primary","eye")):Hr("等待"+$n(e,a.keeperId)+"亮牌","选牌公开后，继续当前回合。");if(a.phase==="keep")return s.keep?Hr("两件装备只留一件","选好之前，其他行动暂时暂停。",ie("equipment","选择保留","primary")):Hr("等待"+Gc(e,a.keeperId)+"挑选装备","每人只能保留一件。");if(a.phase==="aim")return s.aim?Hr("要更换指向吗？","当前指向 "+$n(e,l.markId),pn("aim","更换目标")+ie("sameAim","保持指向","primary")):Hr("等待"+Gc(e,a.actorId)+"确认指向","确认后轮到下一位。");if(a.actorId!==n)return Hr($n(e,a.actorId)+" 行动中",l.markId?"你正指向 "+Bi(e,l.markId)+" 号。":s.gear?"现在可以使用「"+i.hand[0].title+"」。":"");let c=(s.inspect?pn("inspect",null,"primary"):"")+(s.draw?pn("draw"):"")+(s.take?pn("take"):"")+(s.fire?pn("fire",bo(Bi(e,l.markId)),"danger"):""),h=ha(a,n).filter(p=>p.incoming),f=a.borrowed?"已用电击器，本回合不能开枪。":h.length?h.map(p=>p.from).join("、")+" 号正指向你。":l.markId?"你正指向 "+Bi(e,l.markId)+" 号，调查或领装备后可以改指。":a.supply?s.inspect?"调查结果仅你可见。":"":"枪牌已领完。";return Hr("轮到你行动",f,c)}function qg(e,t){if(e.phase==="duel"){let r=e.duel;return`<span>${r.passed.length} / ${e.seats.filter(i=>!i.out).length-1} 已表态</span><strong class="versus">${ec(Bi(t,r.from),Bi(t,r.to))}</strong>
      <span class="timer" data-until="${r.until}">${t.privateView?.remainingMs==null?ES(r):Math.ceil(t.privateView.remainingMs/1e3)} 秒</span>`}return e.phase==="brief"?`<span>档案确认</span><strong>${e.seats.filter(r=>r.locked).length} / ${e.seats.length}</strong><span>等待入场</span>`:`<span>${e.direction===1?"顺时针":"逆时针"} · 枪牌</span>
    <div class="pool">${Array.from({length:e.capacity},(r,i)=>`<i class="${i<e.supply?"available":""}">${ce("focus",17)}</i>`).join("")}</div>
    <span aria-label="公池剩余 ${e.supply} 枚，共 ${e.capacity} 枚">${e.supply} / ${e.capacity}</span>`}function Xg(e,t,r){let i=t.seats.find(c=>c.id===e.id);if(i.out)return{out:!0,tag:"出局"};let n=(t.keeperId||t.actorId)===e.id,a=t.phase==="brief"?i.locked?"已就绪":"":t.duel?.to===e.id?"开枪目标":n?t.phase==="keep"?"选装备":t.phase==="disclose"?"选明牌":"行动中":t.nextId===e.id?"下一位":i.wounded?"受伤":"",s=ha(t,r.me),o=s.find(c=>c.from===Bi(r,e.id)),l=s.filter(c=>c.to===Bi(r,e.id));return{active:n,tag:a,mark:o?.to||0,incoming:l.map(c=>c.from),wounded:i.wounded,threatened:t.duel?.to===e.id}}function Zg(e,t){let r=e.seats.find(n=>n.id===t),i={chief:"探",boss:"主",loyal:"忠",crooked:"变"};return`<span class="strips" aria-label="公开底牌">${r.face.map((n,a)=>`<i class="${n||""}" title="${Oi[a]} ${_a[n]||"未公开"}">${i[n]||Oi[a]}</i>`).join("")}</span>`}function Yg(e,t){let r=ha(e,t);if(!r.length)return"";let i=r.map((n,a)=>`<span class="route-pair${a===0?" focus-route":""}${n.live?" showdown":e.duel?"":n.mine?" own":n.incoming?" incoming":""}" aria-label="${n.label}">${n.live?"<strong>开枪</strong>":""}<b>${n.from}</b><i>→</i><b>${n.to}</b></span>`).join("");return`<div class="marker-ledger" role="group" aria-label="枪牌指向">${e.duel?"":"<strong>枪牌指向</strong>"}${i}</div>`}var RS=(e,t)=>e.privateView.actions[t]||[],pf=(e,t,r,i,n,a=!1)=>ie(e,i,"slot-option"+(n?" chosen":""),a,`data-key="${t}" data-i="${r}" aria-pressed="${n}"`),CS=(e,t,r)=>`<p class="pick-title">${t[0]?.item==="veil"?"选一张自己的普通明牌":"选一张自己的暗牌"}</p><div class="file-row">${e.privateView.files.map((i,n)=>pf("pickFile","own",n,ya(i,n,!!e.room.game.seats.find(a=>a.id===e.me).face[n]),r===n,!t.some(a=>a.own===n))).join("")}</div>`,LS={showFile:"吐真剂生效，请选择一张自己的暗牌公开。",inspect:"查验结果仅你可见，自动存进私人笔记。",draw:"如手中已有装备，抽完后必须二选一。",take:"拿枪牌后先瞄准，下次轮到你才能开枪。",fire:"其他人最多有 24 秒用装备或表态。结算前可以撤回。",vouch:"消耗本局唯一的担保机会，阻止本次开枪。",aim:"确认后本回合结束。",withdraw:"撤回后交回枪牌，本回合结束。"};function $c(e,t){let{mode:r,player:i,slot:n,own:a}=t,s=r==="gear",o=RS(e,r).filter(E=>!E.targetId||E.targetId===i),l=e.room.players[t.recipient]?.id,c=o.find(E=>(E.slot==null||E.slot===n)&&(E.own==null||E.own===a)&&(!E.recipientId||E.recipientId===l)),h=e.room.players.flatMap((E,T)=>o.some(w=>w.recipientId===E.id)?[{i:T,n:T+1,name:E.nickname}]:[]),f=o[0]?.item==="taser"?"接手后指向谁？":"转交给谁？",p=h.length?`<p class="pick-title">${f}</p>
    <div class="recipient-row">${h.map(E=>pf("pickFile","recipient",E.i,"<b>"+E.n+"</b> <span>"+Ee(E.name)+"</span>",t.recipient===E.i)).join("")}</div>`:"",x=i&&e.room.game.seats.find(E=>E.id===i),v=o.some(E=>E.own!=null),m=o.some(E=>E.slot!=null),g=v&&["vouch","draw","take","showFile"].includes(r),u=x0(e.room.game,e.me,r,i),_=u?`<div class="proposed-target"><small>${u.caption} · 确认后生效</small><strong>${u.from} 号　→　${u.to} 号</strong><span>${Gc(e,i)}</span></div>`:x?`<div class="suspect-line">${br(e.room.players.find(E=>E.id===i).avatar)}<span>${$n(e,i)}</span></div>`:"",d=s?e.privateView.hand[0].effect:LS[r]||"",y=s?e.privateView.hand[0].title:Vc[r],M=m?`<p class="pick-title">点选对方一张暗牌</p>
    <div class="file-row">${x.face.map((E,T)=>{let w=e.privateView.notes.find(A=>A.targetId===i&&A.slot===T),R=w?w.value:E,C=`<span class="file-chip ${R||"unknown"}"><b>${Oi[T]}</b><span>${_a[R]||"未查验"}</span>
        <small>${E?"公开":w?"你查过":"暗牌"}</small></span>`;return pf("pickFile","slot",T,C,T===n,!o.some(A=>A.slot===T))}).join("")}</div>`:"",b=g?"确认后全桌将看见"+(a==null?"你选的底牌":" "+Oi[a]+"「"+_a[e.privateView.files[a]]+"」")+"。":"";return{html:`<div class="sheet action-sheet cipher">
    <div class="minor-heading">${ce("lock",15)} 仅你可见</div>
    <h2 id="dialog-title">${y}</h2>${s&&!m&&!v&&!h.length?'<div class="confirm-gear">'+Bc(e.privateView.hand[0].id)+"</div>":""}<p>${d}</p>${_}${p}${M}
    ${v?CS(e,o,a):""}
    ${b?`<p class="alert-cost">${ce("eye",17)} <span data-cost>${b}</span></p>`:""}
    ${ie("commit",u?u.confirm:"确认"+(s?"使用":Vc[r]),r==="fire"?"danger":"primary",!c)}
    ${ie("cancelMove","取消","secondary")}</div>`,ready:c,plan:u,message:b,recipients:h,routeTitle:f}}function Po(e,t=!1){let r=e.privateView,i=!!r.actions.keep,n=i?"二选一，未保留的装备放回牌库底。":"装备不占一次常规行动。用完即交回牌库。";return`<div class="sheet gear-sheet cipher">
    <div class="minor-heading">${ce("case",16)} 仅你可见</div>
    <h2 id="dialog-title">${i?"选择保留一件":"我的装备"}</h2>
    <p>${r.hand.length?n:"手中没有装备。轮到你时，可以选择领装备。"}</p>
    <div class="kit-list ${i?"two":""}">${r.hand.map((a,s)=>`<div class="${t&&s===r.hand.length-1?"just-drawn":""}">
      ${i?`<span class="kit-label">${s?e.room.game.received?"新收到":"新抽到":"原有"}</span>`:""}
      ${Bc(a.id)}<h3>${Ee(a.title)}</h3><small>${Ee(a.when)}</small><p>${Ee(a.effect)}</p>
      ${i?ie("keep","保留"+a.title,"primary",!1,`data-id="${a.id}"`):ie("move",AS(e.room.game,e.me,r),"primary",!r.actions.gear,'data-command="gear"')}
    </div>`).join("")}</div></div>`}function Kg(e,t){let i=(e.room.game.seats.find(a=>a.id===t)?.face||[]).map((a,s)=>a||e.privateView.notes.find(o=>o.targetId===t&&o.slot===s)?.value),n=tc(i);return n==="blocked"?"三张已核对 · 确认黑警阵营":n==="clear"?"三张已核对 · 未发现黑警":"线索不足，暂不能确认阵营"}function Wc(e){return`<div class="sheet cipher"><div class="minor-heading">${ce("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">查验笔记</h2>
    <p>只保留仍有效的线索。换牌、改签、重排或公开后，旧线索会移除。</p>
    ${e.privateView.notes.map((t,r,i)=>`<div class="record note-row"><div><b>${$n(e,t.targetId)}</b>
      ${i.findIndex(n=>n.targetId===t.targetId)===r?"<small>"+Kg(e,t.targetId)+"</small>":""}
      <small>第 ${t.turn} 回合 · ${Oi[t.slot]} 位</small></div>
      <strong class="label-${t.value}">${_a[t.value]}</strong></div>`).join("")||"<p>还没有线索。选「调查」后，点一位玩家。</p>"}
    ${ie("close","收好笔记","secondary")}</div>`}function Jg(e,t){return`<div class="sheet cipher find"><div class="minor-heading">${ce("lock",16)} 已记入私人笔记</div>
    <h2 id="dialog-title">查验结果</h2><p>${$n(e,t.targetId)} 的 ${Oi[t.slot]} 位</p>
    <div class="evidence-card slot-${t.slot}">${ya(t.value,t.slot)}<i class="scan-line" aria-hidden="true"></i></div>
    <p>${Kg(e,t.targetId)}。请勿展示屏幕。</p>
    ${ie("close","收起情报","primary")}</div>`}function Qg(e,t){let r=e.room.game,i=r.seats.find(a=>a.id===t),n=e.privateView.actions.inspect?.some(a=>a.targetId===t);return`<div class="sheet cipher">
    <div class="guest-object suspect">${Mr(lr(e.room.players.find(a=>a.id===t).avatar).model,"spin",-.29)}</div>
    <h2 id="dialog-title">${$n(e,t)}</h2>
    <p>${i.out?"已出局":i.wounded?"首领受伤":"在场"}　·　${i.markId?"枪牌指向 "+$n(e,r.duel?.from===i.id?r.duel.to:i.markId):"没有枪牌"}</p>
    <div class="file-row">${i.face.map((a,s)=>ya(a,s,!!a)).join("")}</div>
    ${i.vouched==null?"":"<p>"+(i.vouched?"已替人担保":"尚未担保")+" · "+(i.protected?"已被担保过":"未被担保")+"</p>"}
    ${n?ie("checkSeat","调查该玩家","primary",!1,'data-id="'+t+'"'):ie("close","回到桌边","secondary")}</div>`}function e2(){return`<div class="sheet cipher">
    <div class="minor-heading">${ce("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">继续选择装备</h2>
    <p>你有两件装备待取舍。避开他人视线，再打开装备箱。</p>
    ${ie("equipment",ce("case",18)+"挑选装备","primary")}
  </div>`}var IS=(e,t)=>Ee(e.players.find(r=>r.id===t)?.nickname||"桌友"),PS=(e,t)=>t.map(r=>Er(e,r)).join("、"),Qr=(e,t,r="primary",i=!1)=>{let n={success:"sunstone",sabotage:"bloodstone",approve:"approve",reject:"reject",team:"quest",vote:"ballot"}[e];return ie(e,(n?Mr(n,"icon"):"")+t,r,i)},cr=(e,t,r="",i="")=>({title:e,detail:t,buttons:r,type:i}),mf=e=>`<div class="ack">${ce("check",17)} ${e}</div>`;function DS(e,t){let{room:r}=e,i=r.game,n=t.free?Tr.free:t.can?Tr.turn:Er(r,i.currentSpeakerId)+" 发言",a=(t.finish?ie("endTalk",ce("people",16)+Tr.end,"secondary end-talk",!1,'title="结束全桌讨论，回到你的行动"'):"")+(t.can?Qr("speak",Tr.done):t.undo?Qr("undoSpeech",Tr.undo,"secondary"):"");return cr(n,t.detail,a,"discussion")}var US=e=>Qr("target","确认刺杀","danger",!e),mn=e=>e.room.players.find(t=>t.id===e.me);function kS({room:e,privateView:t,me:r},i){let n=e.game,a=o=>Er(e,o),s=i.players;if(i.early||n.phase==="assassination")return t.canAssassinate?cr("谁是梅林？",s[0]?"已选 "+a(s[0])+" · "+Tr.again:"点选一位玩家。猜错则好人立即获胜。",(i.early?Qr("cancelEarly","取消","secondary"):"")+US(s.length),"target"):cr("刺客正在寻找梅林","等待刺杀结果，猜错则好人获胜。");switch(n.phase){case"select":return r===n.captainId?cr("选出 "+n.required+" 名远征队员",s.length?Tr.again:n.forceNext?"本次无需投票，发言后直接出发":"你是队长，也可以选自己。",Qr("team","确认队伍","primary",s.length!==n.required),"team"):cr("队长正在选人",a(n.captainId)+" 要选出 "+n.required+" 名队员");case"vote":{if(t.voted)return cr("等待其他人投票","已投票 "+n.voteSubmittedCount+" / "+e.players.length,mf(Tr.voted));let o=typeof i.approved=="boolean",l=(c,h)=>ie(c?"approve":"reject",(i.approved===c?ce("check",15):"")+h,"secondary ballot-option"+(i.approved===c?" marked":""),!1,'aria-pressed="'+(i.approved===c)+'"');return cr("同意这支队伍吗？",o?Tr.again:i.ballot==="retry"?Dc.retry:(e.settings.hiddenVote?"匿名投票":"结束后公开票型")+"，"+(Math.floor(e.players.length/2)+1)+" 票同意即通过。",l(!1,"反对")+l(!0,"同意")+ie("submitVote",Tr.vote,"primary",!o),"team-ballot")}case"vote_result":return cr(n.lastVote.approved?"提名通过":"提名未通过",`${n.lastVote.approve} 票同意 · ${n.lastVote.reject} 票反对`,"","result");case"mission":{let o=n.threshold===2?"本轮需要两张失败牌才失败。":"一张失败牌即可使任务失败。";return n.selectedIds.includes(r)?cr(t.missionSubmitted?"任务执行中":"秘密选择任务牌",o+"不公开出牌人。",t.missionSubmitted?mf("已提交任务牌"):(t.canFailMission?Qr("sabotage","失败","danger"):"")+Qr("success","成功")):cr("等待任务队员","你不在队伍中。"+o)}case"mission_result":return cr(n.lastMission.success?"任务成功":"任务失败",`失败牌 ${n.lastMission.failCards} 张 · 已成功 ${n.successCount} 次`,"","result")}return cr("正在入席","等待开局")}function NS({room:e,privateView:t,me:r},i){let n=e.game;if(n.phase==="vote"){if(!t.alive)return cr("等待在场玩家投票","你已出局，本轮仅可旁观。");if(t.voted)return cr("等待其他人投票","已投票 "+n.voteSubmittedCount+" / "+n.aliveIds.length,mf(Tr.voted));let s=i.players[0];return cr(n.ballot>1?"平票重投":"投给谁？",s?"已选 "+Er(e,s)+" · "+Tr.again:i.ballot==="retry"?Dc.retry:n.ballot>1?"只能投给 "+n.eligibleVoteIds.filter(o=>o!==r).map(o=>e.players.findIndex(l=>l.id===o)+1).sort((o,l)=>o-l).join("、")+" 号":"点选一名在场玩家，不能投给自己。",Qr("vote",n.ballot>1?Tr.revote:Tr.vote,"primary",!s),"vote")}let a=n.lastVote;return a.tied?cr("最高票并列",PS(e,a.tiedIds)+" 进入重投","","result"):{...cr(a.eliminatedAlignment==="undercover"?"抓到卧底":"未抓到卧底",IS(e,a.eliminatedId)+" 出局，继续下一轮。","","result"),finding:a.eliminatedAlignment==="undercover"?"caught":"miss"}}function FS(e,t,r){let{room:i,me:n}=e,a=i.game,s=!a,o=s?i.capacity:i.players.length,l=a&&i.settings.gameType==="cipher",c=Array.from({length:o},(h,f)=>{let[p,x]=uf(f,o,l),v=`style="left:${p}%;top:${x}%"`,m=i.players[f];if(!m)return ie("invite",'<span class="seat-face">'+(f+1)+"</span>空位","seat vacant",!1,v+' aria-label="'+(f+1)+' 号空位，邀请朋友"');let g=l?Xg(m,a,e):null,u=m.id===n,_=g?.out||a?.aliveIds&&!a.aliveIds.includes(m.id),d=_&&!l?yr[a?.eliminated?.find(q=>q.playerId===m.id)?.alignment]:"",y=m.id===a?.currentSpeakerId,M=m.id===a?.captainId&&a.phase!=="assassination",b=["vote","team","target"].includes(r.type),S=b&&t.players.includes(m.id),E=l&&t.mode&&e.privateView.actions[t.mode]?.some(q=>q.targetId===m.id),T=a?.selectedIds?.includes(m.id)&&a.phase!=="select"&&!t.early&&a.phase!=="assassination",w=a?.phase==="vote"&&a.ballot>1&&a.eligibleVoteIds?.includes(m.id),R=r.type==="team"&&!S&&t.players.length>=a.required,C=l?!t.mode||E:r.type==="team"||r.type==="vote"&&!u&&a.eligibleVoteIds.includes(m.id)||r.type==="target"&&!u,A=l?g.tag:s?m.isHost?"房主":m.ready?"已准备":"未准备":_?d||"已出局":M?"队长":y?"发言中":w?"候选":"",L=!s&&!l&&!b&&!C,P=l?(g.mark?" · 指向"+g.mark+"号":"")+(g.incoming?.length?" · 被"+g.incoming.join("、")+"号指向":""):"",I=f+1+"号 "+Ee(m.nickname)+P+(u?"（我）":"")+(A?" · "+A:"")+(d?" · 已出局":"")+(T?" · 队员":""),F=s&&mn(e).isHost&&m.bot,D='<i data-piece="'+lr(m.avatar).model+'"></i>',B=`<span class="seat-status">
        ${A?`<span class="seat-tag">${A}</span>`:""}
        ${S||T?'<span class="seat-mark" aria-hidden="true">'+ce(S?"check":"people",14)+"</span>":""}
        ${g?.wounded&&A!=="受伤"?'<span class="wound" aria-label="受伤">伤</span>':""}
        ${F?'<span class="remove-mark">'+ce("close",14)+"</span>":""}
      </span>
      <span class="seat-face">${D}</span>
      ${l?Zg(a,m.id):""}
      <span class="seat-caption"><span class="seat-number" aria-hidden="true">${f+1}</span><b>${Ee(m.nickname)}</b>${u?"<em>我</em>":""}</span>`,G=`seat ${g?.mark?"holder":""} ${C&&b?"selectable":""} ${g?.active?"acting":""} ${g?.incoming?.length?"has-incoming":""} ${g?.threatened?"threatened":""} ${E?"eligible":""} ${S||T?"picked":""} ${_?"out":""} ${y?"speaking":""} ${u?"mine":""} ${w?"candidate":""}`;return C||F||L?ie(F?"removeBot":L?"guestInfo":"seat",B,G,R,v+` data-id="${m.id}"${b?' aria-pressed="'+S+'"':""} aria-label="${F?"移除":L?"查看棋子 ":l&&!t.mode?"查看":S?"取消选择":R?"队员已选满，":"选择"}${I}"`):`<div class="${G}" ${v} title="${I}${m.bot?" · 虚拟桌友":""}">${B}</div>`});return`<div class="scene-keys" data-board="${i.settings.gameType}" aria-label="玩家座位">${c.join("")}</div>`}function zS(e){let{room:t}=e,r=mn(e),n=(t.settings.undercoverCount===2?7:Tt[t.settings.gameType].min)-t.players.length,a=t.players.filter(s=>!s.ready).length;return r.isHost?cr(n>0?"还差 "+n+" 人可以开局":a?"还差 "+a+" 人准备":"全员就绪",t.settings.undercoverCount===2&&n>0?"双卧底至少需要 7 人。可以添加虚拟桌友。":t.players.some(s=>s.bot)?"点带 × 的名牌移除虚拟桌友。":t.players.length<t.capacity?"分享房间号，或添加虚拟桌友。":"",(t.players.length<t.capacity?Qr("addBot",ce("plus",17)+"虚拟桌友","secondary"):"")+Qr("start","开始对局","primary",n>0||!!a)):cr("等待房主开局",r.ready?"已准备。":"准备好后请点「准备」。",Qr("ready",r.ready?"取消准备":"准备",r.ready?"secondary":"primary"))}function Do(e,t){if(e.room.status==="waiting")return zS(e);if(e.room.game?.phase==="vote"&&!e.privateView?.voted&&["sending","checking"].includes(t.ballot)){let i=e.room.game;return cr(Dc[t.ballot],"已投票 "+i.voteSubmittedCount+" / "+(i.aliveIds?.length||e.room.players.length),"","submitting")}let r=Cs(e);return r?DS(e,r):{avalon:kS,undercover:NS,cipher:jg}[e.room.settings.gameType](e,t)}function t2(e,t,r=null){if(r)return`<section class="stage final-moment">
    ${cf(e.room.game)}<div class="board-inner"></div>
    <div class="directive reveal"><div class="instruction" aria-live="polite"><h2 class="finding ${r.finding}">${r.title}</h2>
    <p>${Ee(r.detail)} · ${jc(e).winner}</p></div>
    <div class="actions">${ie("results",r.label,"primary")}</div></div>
  </section>`;if(e.room.status==="settled")return VS(e);let{room:i}=e,n=i.game,a=i.settings.gameType,s=!n,o=Do(e,t),l=`<div class="invite"><small>${a==="cipher"?"房间号":i.settings.speechMode==="free"?"自由发言":i.settings.speechMode==="ordered"?"依次发言":"房间号"}</small>${ie("copy",e.code+ce("copy",18),"room-code",!1,'aria-label="复制房间号 '+e.code+'"')}${i.players.length<i.capacity?ie("invite","邀请","invite-friends"):""}</div>`,c=i.players.find(x=>x.disconnected&&!x.bot&&x.id!==e.me&&(mn(e).isHost||x.isHost)),h=c?ie("replacePrompt",Ee(c.nickname)+" 已离线 · "+(s?"移出座位":"交给虚拟桌友")+ce("right",14),"absent",!1,'data-id="'+c.id+'"'):"",f=a==="cipher"&&n?.events?.at(-1),p=a==="cipher"&&n?Yg(n,e.me):"";return`<section class="stage ${n?"":"waiting"} ${n?.phase==="duel"?"showdown":""} ${o.buttons&&!o.buttons.startsWith("<div")?"new-turn":""}">
    ${h}
    ${n?cf(n):l}${n?.duel?'<div class="scene-clock">'+qg(n,e)+"</div>":""}${n?.duel?'<div class="deadline-line" aria-hidden="true"></div>':""}
    <div class="board-inner">${FS(e,t,o)}</div>
    ${p||(f?`<button class="radio-log" data-act="log">${ce("history",15)} <span>${Ee(f.text)}</span> ${ce("right",14)}</button>`:"")}
    <div class="directive ${o.type==="result"?"reveal":""}">
      <div class="instruction" aria-live="polite"><h2${o.finding?' class="finding '+o.finding+'"':""}>${o.title}</h2>${t.early?"":Bg(i,o.type==="team"?t.players:null)}<p>${o.detail}</p></div>
      <div class="actions">${o.buttons||'<div class="pending"><i></i><i></i><i></i></div>'}</div>
    </div>
  </section>`}function r2(e,t){let r=e.room.settings.gameType,i=Tt[r],n=(a,s,o)=>ie(a,ce(s,18)+"<span>"+o+"</span>","tool labeled",!1,'aria-label="'+o+'" title="'+o+'"');return`<div class="parlor scene-room ${r}">
    <div class="world-stage" aria-hidden="true"></div>
    <header class="table-bar"><div>${va("exit","back","离开房间")}<h1>${i.name}</h1>
      <span class="table-id">${ie("copy",ce("ticket",17)+e.code,"inline",!1,'title="复制房间号"')}</span></div>
      <nav>${ie("camera",ce("cube",18),"tool scene-camera",!1,'aria-label="固定视角" title="固定视角" aria-pressed="false"')}${Lc(t)}${r==="cipher"&&e.room.status==="playing"?n("notes","dossier","查验笔记"):""}${n("rules","book","玩法说明")}${n("log","history","本局记录")}${ie("discussion",ce("chat"),"tool mobile-chat",!1,'aria-label="查看聊天"')}</nav>
    </header>
    <main class="table-layout">
      <div class="play-surface"><div class="scenery" aria-hidden="true"></div><div id="game-area"></div></div>
      <aside class="sidebar">
        <div id="personal"></div>
        <button class="chat-shade" data-act="dismiss-chat" tabindex="-1" aria-label="回到牌桌"></button>
        <section class="conversation" aria-label="同桌聊天" tabindex="-1"><header><strong>${ce("chat",18)} 同桌聊天</strong><small id="roster"></small>${va("dismiss-chat","close","收起聊天")}</header>
          <button class="chat-context" type="button" data-act="dismiss-chat" hidden></button>
          <div id="messages" tabindex="0" role="log" aria-label="桌友消息"></div>
          <form id="talk"><input name="message" maxlength="100" placeholder="说点什么…" autocomplete="off" aria-label="聊天消息">
          <button aria-label="发送消息">${ce("send",18)}</button></form>
        </section>
        <button class="chat-preview" data-act="discussion"></button>
      </aside>
    </main>
  </div>`}function OS(e,t){let r=e.room.players.find(i=>i.id===t.playerId);return r?`<div class="message">${br(r.avatar)}<div><small><em>${e.room.players.indexOf(r)+1}</em> ${Ee(r.nickname)}${r.id===e.me?" · 我":r.bot?" · 虚拟桌友":""}</small><p>${Ee(t.text)}</p></div></div>`:""}function i2(e,t,r,i){let{messages:n,room:{players:a}}=e,s=n.at(-1),o=s?.id||0,l=s?a.map(x=>x.id+(x.bot?"*":"")).join("/"):"";if(t.lastMessage===o&&t.roster===l)return;let c=o>(t.lastMessage||0),h=t.scrollHeight-t.scrollTop-t.clientHeight<65,f=t.scrollTop;t.innerHTML=s?n.map(x=>OS(e,x)).join(""):'<div class="silence">'+ce("chat",30)+"<p>这里还很安静</p><small>消息仅本桌可见。</small></div>",t.scrollTop=h||c&&s.playerId===e.me?t.scrollHeight:f;let p=a.find(x=>x.id===s?.playerId);r.innerHTML=ce("chat",17)+"<span>"+(p?a.indexOf(p)+1+" 号 "+Ee(p.nickname)+"　"+Ee(s.text):"同桌聊天")+"</span>"+ce("right",16),t.lastMessage!==o&&r.classList.toggle("unread",c&&s.playerId!==e.me&&!i),t.lastMessage=o,t.roster=l}function jc(e){let t=e.room.game,r=t.gameType==="avalon"?t.missionResults.map(i=>i.success?"win":"loss"):[];return{winner:yr[t.winner]+"胜利",trace:r,score:t.gameType==="avalon"?`任务 ${t.successCount} 成 ${t.failCount} 败`:t.gameType==="cipher"?`共 ${t.turn} 回合`:`共 ${t.round} 轮`}}function BS(e){return e.wordReveal?(e.lastVote?.eliminatedAlignment==="undercover"?"抓到卧底 · ":e.lastVote?.eliminatedAlignment==="civilian"?"未抓到卧底 · ":"")+"平民词「"+e.wordReveal.civilianWord+"」　卧底词「"+e.wordReveal.undercoverWord+"」":e.gameType!=="avalon"?e.winReason:e.failCount>=3?"三次远征失败，邪恶阵营获胜。":e.assassinationEarly?e.winner==="evil"?"刺客提前认出梅林，邪恶阵营获胜。":"刺客提前出手猜错了人，好人阵营获胜。":e.successCount>=3?e.winner==="evil"?"三次远征成功，刺客最终认出梅林，邪恶阵营翻盘。":"三次远征成功，刺客没能认出梅林。":e.winReason}function HS(e){if(!mn(e).isHost)return"<small>等待房主开始下一局</small>";let t=e.room.players.length,r=e.room.settings.gameType,i=Object.entries(Tt).filter(([s])=>s!==r).map(([,s])=>s);if(i.some(s=>t>=s.min&&t<=s.max))return ie("switch",ce("shuffle",16)+"换个游戏","inline");let n=Math.min(...i.map(s=>s.min)),a=Math.max(...i.map(s=>s.max));return'<small class="switch-limit">'+(t<n?"其他游戏至少需要 "+n+" 人。":"其他游戏最多支持 "+a+" 人。")+"可返回大厅调整人数。</small>"}function VS(e){let t=e.room.game,{winner:r,score:i}=jc(e),n=t.roleReveals.find(o=>o.playerId===e.me),a=n?(n.alignment===t.winner?"你赢了":"本局落败")+" · "+(n.role||yr[n.alignment]):"",s=BS(t);return`<section class="finish">
    <div class="laurels">
      <div class="verdict"><span class="genre">${i}</span><h2>${r}</h2><span class="personal">${Ee(a)}</span></div>
    </div>
    <div class="epilogue"><p>${Ee(s)}</p></div>
    ${Fc(t)}
    <small class="cast-tip">${t.gameType==="undercover"?"点玩家":"点角色"}查看回顾 ${ce("right",14)}</small>
    <div class="cast" data-total="${t.roleReveals.length}">${t.roleReveals.map((o,l)=>{let c=e.room.players.find(p=>p.id===o.playerId),h=o.alignment===t.winner?'<i class="medal" aria-label="获胜">'+ce("crown",14)+"</i>":"",f=c.id===e.me?"我":Ee(c.nickname);return ie("curtain",Gg(t.gameType,o,l,c.avatar)+h+"<b>"+f+"</b><small>"+Ee(o.role||yr[o.alignment])+"</small>","cast-seat "+(o.alignment===t.winner?"won":"")+(c.id===e.me?" human":""),!1,`data-i="${l}" style="--rank:${l}" aria-label="查看${l+1}号 ${Ee(c.nickname)} ${Ee(o.role||yr[o.alignment])} ${h?"获胜 ":""}的个人回顾"`)}).join("")}</div>
    <div class="actions">${Qr("home","返回大厅","secondary")}${mn(e).isHost?Qr("rematch",ce("replay",17)+"再来一局"):""}</div>
    ${HS(e)}
  </section>`}function n2(e,t){let r=e.room.game,i=e.room.players.findIndex(o=>o.id===t);if(i<0||!r||e.room.status!=="playing")return"";let n=e.room.players[i],a=[];if(e.room.settings.gameType==="avalon")r.captainId===t&&a.push("本轮队长"),r.selectedIds?.includes(t)&&a.push("本轮队员");else if(r.currentSpeakerId===t&&a.push("发言中"),r.aliveIds&&!r.aliveIds.includes(t)){let o=r.eliminated?.find(l=>l.playerId===t);a.push(o?"第 "+o.round+" 轮出局 · "+yr[o.alignment]:"已出局")}a.length||a.push("在场");let s=e.messages.filter(o=>o.playerId===t).at(-1);return`<div class="sheet public-guest ${e.room.settings.gameType}">
    <div class="minor-heading">${ce("people",15)} 公开棋子 · ${i+1} 号</div>
    <div class="guest-object">${Mr(lr(n.avatar).model,"spin",-.33)}</div>
    <h2 id="dialog-title">${Ee(n.nickname)}</h2>
    <p>${a.join(" · ")}${n.bot?" · 虚拟桌友":""}</p>
    ${s?`<blockquote>“${Ee(s.text)}”</blockquote>`:""}
    ${ie("close","回到桌面","secondary")}</div>`}var ut,Is=!0,gn="lobby",ba,a2=!1,o2={lobby:[293.66,440,587.33],avalon:[196,293.66,392,493.88,587.33],undercover:[220,329.63,440,523.25,659.26],cipher:[164.81,246.94,329.63,392,493.88]},s2={select:[1,2],open:[0,1,2],phase:[1,3],duel:[2,0,2,0],done:[0,1,2,3,4],send:[3],cancel:[2,0],crest:[1,3,4],dim:[1,0],rescue:[4,2,3]};function vn(e,t,r,i,n,a="sine",s=.009){let o=ut.createOscillator(),l=ut.createGain();o.type=a,o.frequency.setValueAtTime(e,t),l.gain.setValueAtTime(1e-5,t),l.gain.exponentialRampToValueAtTime(i,t+s),l.gain.exponentialRampToValueAtTime(1e-5,t+r),o.connect(l).connect(n),o.start(t),o.stop(t+r+.05)}var qc;function GS(e){if(!ut||!["open","select","duel","done","rescue","crest","dim"].includes(e))return;if(!qc){qc=ut.createBuffer(1,Math.ceil(ut.sampleRate*.32),ut.sampleRate);let o=qc.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1}let t=e==="open",r=ut.createBufferSource(),i=ut.createBiquadFilter(),n=ut.createGain(),a=ut.currentTime;r.buffer=qc,i.type="bandpass",i.Q.value=.84,i.frequency.setValueAtTime(t?730:1680,a),i.frequency.exponentialRampToValueAtTime(t?4200:320,a+(t?.14:.06)),n.gain.setValueAtTime(1e-4,a),n.gain.exponentialRampToValueAtTime(t?.035:.018,a+(t?.055:.006)),n.gain.exponentialRampToValueAtTime(1e-4,a+(t?.25:.115)),r.connect(i).connect(n).connect(ut.destination),r.start(a),r.stop(a+.31);let s=e==="dim"?.79:e==="duel"?.65:1;vn(340*s,a+.025,.12,.014,ut.destination,"triangle",.002),vn(207*s,a+.05,.16,.019,ut.destination,"sine",.002)}function gf(){if(!ba)return;let{bus:e,room:t,loop:r,clock:i}=ba;ba=null,clearInterval(i);let n=ut.currentTime;e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(1e-5,n,.055),t.stop(n+.24),r.stop(n+.24),setTimeout(()=>e.disconnect(),500)}function $S(){if(!ut||Is||document.hidden||ba||gn==="lobby")return;let e=ut.createGain(),t=ut.currentTime;e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(.6,t+1),e.connect(ut.destination);let r=o2[gn],i=ut.createBuffer(1,2*ut.sampleRate,ut.sampleRate),n=i.getChannelData(0),a=0;for(let f=0;f<n.length;f++)a=.985*a+.015*(Math.random()*2-1),n[f]=(gn==="cipher"?a+.13*(Math.random()-.5):a)*.085;let s=ut.createBufferSource();s.buffer=i,s.loop=!0,s.connect(e),s.start();let o=ut.createOscillator(),l=ut.createGain();o.frequency.value=r[0]/2,l.gain.value=.011,o.connect(l).connect(e),o.start();let c=0;function h(){let f=ut.currentTime,p=r[[0,1,3,1,2,4][c++%6]];vn(p,f,5,.013,e,"sine",1),vn(p*1.5,f+.18,4,.008,e,"sine",.6),gn==="undercover"&&vn(p*2,f+1.1,2.8,.009,e,"sine",.18)}h(),ba={room:s,loop:o,bus:e,clock:setInterval(h,4800)}}function Xc(){if(!(Is||document.hidden))try{if(!ut&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;ut||=new AudioContext,ut.state==="suspended"&&ut.resume().catch(()=>{}),$S()}catch{}}function vf(e){Is=!e,a2||(a2=!0,document.addEventListener("visibilitychange",()=>{document.hidden?(gf(),ut?.suspend().catch(()=>{})):ut&&Xc()}),document.addEventListener("pointerdown",()=>{(!ut||ut.state==="suspended")&&Xc()},{passive:!0})),Is&&(gf(),ut?.suspend().catch(()=>{}))}function Uo(e){gn!==e&&gf(),gn=e,document.body.dataset.world=e,ut&&Xc()}function l2(){if(!ut||Is||document.hidden||gn!=="cipher"||!ba)return;let e=ut.currentTime;for(let t of[48,63,81,104])vn(t,e+Math.random()*.09,1.46,.043,ba.bus,"sine",.09)}function kt(e="select"){if(Is||document.hidden||(Xc(),!ut))return;let t=o2[gn],r=ut.currentTime;if(e==="step"||e==="land"){let i=e==="step";vn(t[i?0:2]*1.2,r,i?.18:.32,i?.03:.015,ut.destination,"sine");return}GS(e);for(let[i,n]of(s2[e]||s2.select).entries()){let a=t[n%t.length]*(e==="duel"?.5:1.4),s=r+i*(e==="done"?.105:.063);vn(a,s,.58,.035,ut.destination,gn==="avalon"?"triangle":"sine"),vn(a*2,s,.23,.006,ut.destination)}}function c2(e){let t=e.getContext("2d"),r=matchMedia("(prefers-reduced-motion: reduce)"),i=bc(),n,a=[],s=0,o=0;function l(){e.width=innerWidth,e.height=innerHeight,n=Array.from({length:Math.min(80,Math.ceil(innerWidth/17))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,t:Math.random()*8,v:Math.random()+.3})),f()}function c(p){if(s=0,document.hidden||r.matches||(s=requestAnimationFrame(c),o&&p-o<(a.length?24:40)))return;let x=Math.min(o?(p-o)/1e3:.016,.12),v=i.advance(p);o=p,t.clearRect(0,0,innerWidth,innerHeight);let m=document.body.dataset.world,g=m==="cipher";t.fillStyle=m==="undercover"?"#93ffef":m==="avalon"?"#ffbb55":"#ffda87";for(let u of n){if(g){if(u.y+=x*200*u.v,u.y>innerHeight&&(u.y-=innerHeight),u.y>=.54*innerHeight)continue;t.globalAlpha=(.07+.05*u.v)*wi(Math.min(u.y,.54*innerHeight-u.y),30),t.fillRect(u.x,u.y,.8,8*u.v);continue}u.y-=x*u.v*(m==="avalon"?15:8),u.x+=x*Math.sin(v*6e-4+u.t)*7,u.y<0&&(u.y+=innerHeight),t.globalAlpha=(.21+.18*Math.sin(u.t+v*.001*u.v))*wi(Math.min(u.y,innerHeight-u.y),27),t.fillRect(u.x,u.y,1.3*u.v,(m==="avalon"?2.2:1.3)*u.v)}a=a.filter(u=>u.life>0);for(let u of a)u.x+=u.vx*x,u.y+=u.vy*x,u.vy+=250*x,u.life-=x,t.globalAlpha=Math.max(0,u.life),t.fillStyle=u.color,t.fillRect(u.x,u.y,u.r,u.r)}function h(){document.hidden||r.matches||s||(s=requestAnimationFrame(c))}function f(){cancelAnimationFrame(s),s=o=0,i.pause(),a=[],t.clearRect(0,0,innerWidth,innerHeight),h()}return document.addEventListener("pointerdown",h,{passive:!0}),document.addEventListener("keydown",h),window.addEventListener("focus",h),window.addEventListener("resize",l),document.addEventListener("visibilitychange",f),r.addEventListener?.("change",f),l(),(p,x,v=16)=>{if(!(document.hidden||r.matches)){h(),a.length>144&&(a=a.slice(-144));for(let m=0;m<v;m++){let g=Math.random()*2*Math.PI,u=(30+Math.random()*110)*(v>30?2:1);a.push({x:p,y:x,vx:Math.cos(g)*u,vy:Math.sin(g)*u-80,life:.5+Math.random()*.45,r:1+Math.random()*2.5,color:["#ffe7a6","#d7f4dc","#eba759"][m%3]})}}}}var xf=[["勒索信","Blackmail","换牌","选自己以外的两名在场玩家，各取一张底牌对调，保留原有的明暗状态。重新判断阵营，集齐两张首领牌者立即独赢。"],["咖啡","Coffee","顺序","在别人的回合使用。该回合结束后由你接手，再从你这里按当前方向继续。"],["除颤器","Defibrillator","救援","让已经出局的普通角色重返桌面。首领出局时对局已结束。"],["证物袋","Evidence Bag","转交","选一张别人手中的装备，交给另一位桌友，不能交给自己。超出上限时由接收人先弃到上限，不能先用一张来免弃。"],["闪光弹","Flashbang","洗牌","选一位玩家，由这位玩家混排自己的三张底牌并重新摆放。旧位置的查验笔记不再可靠。"],["警犬组","K-9 Unit","枪牌","让一个持有枪牌的席位交回该标记。"],["金属探测器","Metal Detector","调查","按顺序分别调查每个持有枪牌的席位，各查一张暗牌。"],["栽赃证据","Planted Evidence","变节","指定一人，也可以选自己。此人所有普通底牌的阵营反向解读，持续至终局，首领牌不变。"],["测谎仪","Polygraph","调查","你先逐张私查对方的全部暗牌，然后对方同样查看你的全部暗牌。"],["审查报告","Report Audit","公开","每个还有暗牌的玩家各自选一张公开。此牌见于第一、二版。"],["禁制令","Restraining Order","开枪","有人开枪时使用。持枪者必须改指另一名合法目标，并继续执行开枪行动。只剩两人时无法改指。"],["烟雾弹","Smoke Grenade","顺序","反转之后的轮转方向。"],["监控摄像机","Surveillance Camera","调查","有人完成调查时立即使用，公开刚被查过的那张底牌。"],["电击器","Taser","枪牌","限自己回合且没有枪牌时。把别人的枪牌移到自己面前，本回合不能开枪。"],["吐真剂","Truth Serum","公开","指定一位玩家，由那位玩家自己选一张暗牌公开。"],["窃听器","Wiretap","调查","选两名不同玩家，各自查验一张暗牌，结果只有你知道。"]],h2=[["逸马 · 2016 中文玩法","https://gameurlife.pixnet.net/blog/posts/10326772276"],["2Plus · 中文版配件","https://2plus.com.tw/product/q096-good-cop-bad-cop/"],["发行方 · 逐牌检索","https://pullthepingames.com/CardSearch?Game=GoodCopBadCop"],["设计者 · 版本差异","https://forum.boardgamearena.com/viewtopic.php?p=145544"]];function d2(e){return"https://pullthepingames.com/CardSearch/ComponentDetails?id=GoodCopBadCop_"+e.replace(/[^A-Za-z0-9]/g,"")}var _f={"Report Audit":"第三、四版基础套牌没有这张装备。","Surveillance Camera":"第四版变为持续回查。这里按早期版本，只公开这一次调查的牌。","Truth Serum":"第四版改为由出牌者挑选具体牌位。早期版由被指定的玩家选牌。"},WS=["勒索 交換 換牌","咖啡 順序 插隊","心臟除顫器 心脏除颤器 復活 复活","證物袋 移交 轉交","閃光彈 混洗","警犬 警犬隊 警犬組 收槍","金屬探測器 調查","栽贓證據 倒戈 變節","測謊儀 調查","審查報告 審核報告 公開","禁制令 轉向","煙霧彈 反轉 換方向","監視器 監控攝像機 监视器 監控鏡頭 攝影機 监控摄像头 調查 公開","電擊器 電擊槍 轉移","吐真劑 自白劑 自白剂 公開","竊聽器 調查"],u2=e=>e.normalize("NFKC").toLowerCase().replace(/[\s·-]/g,"");function f2(e){let t=u2(e);return xf.filter((r,i)=>u2([...r,WS[i]].join(" ")).includes(t))}function yf(e){return{turn:1,actor:0,direction:1,coffee:null,count:e,players:Array.from({length:e},(t,r)=>({name:r+1+" 号",status:"active",to:null,up:[!1,!1,!1]}))}}var Zc=e=>Math.ceil(e.count/2)-e.players.filter(t=>t.to!==null).length,ei=e=>e?.status!=="out";function m2(e,t,r,i){let n=JSON.parse(JSON.stringify(e)),a=n.players[r];if(!a)return e;let s=Number(i);switch(t){case"name":if(!String(i).trim())return e;a.name=Array.from(String(i).trim()).slice(0,10).join("");break;case"face":if(![0,1,2].includes(s))return e;a.up[s]=!a.up[s];break;case"to":if(s===-1)a.to=null;else if(ei(a)&&n.players[s]&&ei(n.players[s])&&s!==r&&(Zc(n)>0||a.to!==null))a.to=s;else return e;break;case"state":if(!["out","hurt","active"].includes(i))return e;a.status=i,ei(a)&&!ei(n.players[n.actor])&&(n.actor=r),ei(a)||(n.coffee===r&&(n.coffee=null),a.to=null,n.players.forEach(o=>{o.to===r&&(o.to=null)}),n.actor===r&&(n.actor=p2(n),n.coffee=null));break;case"reverse":n.direction*=-1;break;case"coffee":if(!ei(a)||r===n.actor)return e;n.coffee=n.coffee===r?null:r;break;case"give":if(!ei(a))return e;n.actor=r,n.coffee=null;break;case"next":n.actor=p2(n),n.coffee=null,n.turn++;break;default:return e}return n}function p2(e){if(e.coffee!=null&&ei(e.players[e.coffee]))return e.coffee;for(let t=1;t<=e.count;t++){let r=(e.actor+e.direction*t+e.count)%e.count;if(ei(e.players[r]))return r}return e.actor}function bf(e,t){let r=e.players[e.actor];return`<div class="parlor cipher manual">
    <header class="table-bar"><div>${va("exitManual","back","返回开桌")}<h1>无间风云</h1><span class="physical-tag">实体桌</span></div>
      <nav>${ie("library",ce("book",17)+"装备速查","inline")}</nav></header>
    <main class="surface-cloth">
      <div class="manual-info"><strong>第 ${e.turn} 回合</strong><span>枪牌余 ${Zc(e)} / ${Math.ceil(e.count/2)}</span>
        ${ie("pf-reverse",ce("replay",16)+(e.direction===1?"顺时针":"逆时针"),"inline")}</div>
      <h2>${ei(r)?"轮到 "+Ee(r.name):"等待调整座位"}</h2>
      <p>${e.coffee!=null?"咖啡 · 下一位 "+Ee(e.players[e.coffee].name):"用实体牌发牌，点座位记录公开信息。"}</p>
      <div class="manual-cast">${e.players.map((i,n)=>ie("pf-edit",`
        <span class="manual-avatar">${Mr("guest"+n,"seat",-.15,i.status==="out"?"quiet":e.actor===n?"signal":"idle")}${i.name===n+1+" 号"?"":"<i>"+(n+1)+"</i>"}</span><b>${Ee(i.name)}</b><span class="strips">${i.up.map((a,s)=>`<i class="${a?"open":""}">${a?"明":"ABC"[s]}</i>`).join("")}</span>
        <small>${i.status==="out"?"出局":i.status==="hurt"?"受伤":"在场"}${i.to!==null?" · → "+(i.to+1)+" 号":""}</small>`,"manual-seat "+(n===e.actor?"current ":"")+(i.status==="out"?"out":""),!1,`data-i="${n}"`)).join("")}
      </div>
      <div class="actions">${ie("pf-undo",ce("back",16)+"撤销","secondary",!t)}
        ${ie("pf-next","下一位"+ce("arrow",17),"primary",!e.players.some(ei))}</div>
      ${ie("pf-reset","重新摆桌","inline")}
    </main></div>`}function Mf(e,t){let r=e.players[t];return`<div class="sheet cipher">
    <div class="minor-heading">实体桌 · ${t+1} 号位</div><h2 id="dialog-title">公开标记</h2>
    <form id="seat-name"><input class="field" name="nickname" value="${Ee(r.name)}" maxlength="10" aria-label="席位称呼" required><button type="submit" class="secondary">改名</button></form>
    <p class="row-title">状态</p><div class="manual-row">${["在场","受伤","出局"].map((i,n)=>{let a=["active","hurt","out"][n];return ie("pf-state",i,r.status===a?"chosen":"",!1,`data-value="${a}" aria-pressed="${r.status===a}"`)}).join("")}</div>
    <p class="row-title">已公开的底牌</p><div class="manual-row">${r.up.map((i,n)=>ie("pf-face","ABC"[n]+(i?" · 明":" · 暗"),i?"chosen":"",!1,`data-value="${n}" aria-pressed="${i}"`)).join("")}</div>
    ${ei(r)?`<p class="row-title">枪牌指向 · 剩余 ${Zc(e)}</p><div class="manual-row">${e.players.map((i,n)=>n===t||!ei(i)?"":ie("pf-to",Ee(i.name),r.to===n?"chosen":"",r.to===null&&!Zc(e),`data-value="${n}" aria-pressed="${r.to===n}"`)).join("")}${r.to!=null?ie("pf-to","归还","",!1,'data-value="-1"'):""}</div>
    ${e.actor!==t?ie("pf-coffee",e.coffee===t?"取消咖啡标记":"咖啡 · 下回合接手","secondary"):""}
    ${ie("pf-give","设为当前行动者","secondary",e.actor===t)}`:""}
    ${ie("close","完成","primary")}</div>`}function g2(){return`<div class="sheet library cipher">
    <div class="minor-heading">Good Cop Bad Cop · 实体桌参考</div>
    <h2 id="dialog-title">装备速查</h2>
    <p>早期基础版 16 张，按手中卡面和人数标识使用。雾港联机也有 16 种，牌表和时机不同。</p>
    <div class="catalog-filter"><input id="find-item" class="field" type="search" placeholder="搜牌名、用途或效果" autocomplete="off" aria-label="搜索实体装备">
    <div class="lookup-meta"><span>点牌名看用法</span><output id="match-count" for="find-item">16 / 16</output></div></div>
    <div class="equipment-index">${xf.map(([e,t,r,i])=>`
      <details data-item="${Ee(t)}"><summary><strong>${e}</strong><small>${t}</small><span>${r}</span>${ce("down",15)}</summary>
        <p>${i}</p>
        ${_f[t]?'<p class="edition-note">'+_f[t]+"</p>":""}
        <a class="issuer" href="${d2(t)}" target="_blank" rel="noreferrer noopener">查阅发行方说明 ${ce("right",14)}</a></details>`).join("")}
      <p class="no-hits" hidden>基础清单未找到匹配项，请核对版本或尝试英文名。</p>
    </div>
    <footer>资料来源 ${h2.map(([e,t])=>`<a href="${t}" target="_blank" rel="noreferrer noopener">${e}</a>`).join("")}</footer></div>`}function v2({canOpen:e,reveal:t,conceal:r,target:i=document,windowTarget:n=window}){let a=null,s=null,o=l=>{if(!a||l?.pointerId!=null&&a.pointer!==l.pointerId)return;let c=a;a=null,clearTimeout(c.delay),c.button.classList.remove("peeking"),c.open&&(s=c.button,r())};i.addEventListener("pointerdown",l=>{if(s=null,a){o();return}let c=l.target.closest("button.private-action");if(!c||!l.isPrimary||l.button!==0||c.disabled)return;let h=e();if(!h)return;let f={button:c,deal:h,pointer:l.pointerId,x:l.clientX,y:l.clientY,open:!1};a=f,c.classList.add("peeking"),f.delay=setTimeout(()=>{if(a!==f||!c.isConnected||e()!==h)return o();f.open=!0,t()},420)},!0),i.addEventListener("pointermove",l=>{a?.pointer===l.pointerId&&!a.open&&Math.hypot(l.clientX-a.x,l.clientY-a.y)>9&&o()},{capture:!0,passive:!0});for(let l of["pointerup","pointercancel"])i.addEventListener(l,o,!0);return i.addEventListener("visibilitychange",()=>{i.hidden&&o()}),n.addEventListener("pagehide",()=>o()),n.addEventListener("blur",()=>o()),i.documentElement.addEventListener("pointerleave",o),i.addEventListener("contextmenu",l=>{(a||l.target.closest("button.private-action"))&&l.preventDefault()}),i.addEventListener("click",l=>{s&&l.detail!==0&&(l.preventDefault(),l.stopImmediatePropagation()),s=null},!0),o}function x2({hide:e,hasDraft:t=()=>!1,timeout:r=3e4,target:i=document,win:n=window,channelFactory:a=s=>new BroadcastChannel(s)}){let s,o=!1,l=0,c=0,h=()=>{!o&&!t()||(f(),e())};function f(){o=!1,clearTimeout(l),l=0}function p(){clearTimeout(l),o&&(l=setTimeout(h,r))}function x(){if(i.hidden)return;let m=Date.now();if(!(m-c<280)){c=m;try{s?.postMessage("focus")}catch{}}}function v(){if(!s){try{s=a("roundtable-cover"),s.onmessage=m=>{m.data==="focus"&&h()}}catch{}x()}}return i.addEventListener("visibilitychange",()=>{i.hidden?h():x()}),i.addEventListener("pointerdown",()=>{p(),x()},{capture:!0,passive:!0}),i.addEventListener("keydown",()=>{p(),x()},!0),i.addEventListener("scroll",p,{capture:!0,passive:!0}),n.addEventListener("blur",h),n.addEventListener("focus",x),n.addEventListener("pagehide",()=>{h(),s?.close(),s=null}),n.addEventListener("pageshow",v),v(),{arm(){o||(o=!0,i.hidden?h():p())},disarm:f}}var jS=["任务卷轴","成功水晶","失败水晶","同意票","反对票","指向标记","装备箱","王冠","票箱","发言灯"],qS=["卷轴上的数字是这一轮需要的远征人数。","远征成功，桌上留下一枚青色水晶。","远征失败，桌上留下一枚红色水晶。","支持队长提出的队伍。同意票过半才通过。","不同意队伍时投出。票数平分也不会通过。","只记录公开指向。还没有提交的目标不会被别人看见。","雾港中每人保留一件装备。","终局揭晓胜负，点击任何角色可看个人回顾。","在卧底局中选出怀疑的对象，最高票并列则重投。","轮到你时，给出一句不直接说出词语的描述。"],Ps=[{label:"棋子",theme:"avalon",items:bi.map((e,t)=>["guest"+t,e,"棋子跟随头像，不透露你的身份。"])},{label:"王庭",theme:"avalon",items:Object.values(si).map(e=>[e.key,e.name,e.goal])},{label:"面具",theme:"undercover",items:ua.map(([e],t)=>["mask"+t,e+"面具","三款游戏通用的玩家外观，与身份无关。"])},{label:"雾港",theme:"cipher",items:[["chief","探长","忠警首领。找出主谋，争取同伴信任。"],["boss","主谋","黑警首领。隐藏身份，找出探长。"],["officer","忠警","查出主谋，保护探长。"],["insider","黑警","保护主谋，让探长出局。"],["double","双面人","同时持有两张首领牌的玩家独自获胜。"]]},{label:"装备",theme:"cipher",items:Ss.map(({id:e,title:t,when:r,effect:i})=>[e,t,r+" · "+i])},{label:"任务",theme:"avalon",items:Lo.map((e,t)=>[e,jS[t],qS[t]])}];function XS(e,t,r,i){let n=si[r];if(n)return{caption:n.signature,art:`<div class="folio-painting">${hf(n,i+"原画")}</div>
      <div class="binding">${df(n)}</div>`};if(e===0||e===2||e===3){let a=e===0?br(t):e===2?Vg(t):Ls("cipher",{roleKey:r});return{caption:e===0?r0[t]:e===2?ua[t][1]:Fi[r][1],art:`<div class="folio-plate" role="img" aria-label="${i}原画">${a}</div>
        <div class="binding">${ce("star",21)}</div>`}}return null}function _2(e,t,r,i,n=!0){let a=Ps[e],s=a.items,[o,l,c]=s[t],h=cs(e,t),f=si[o],p=XS(e,t,o,l),x=!!p&&n,v=(m,g,u,_)=>ie("pickModel",u,_,!1,'data-i="'+m+'" aria-label="'+g+'"');return`<div class="collection chapter-${e} ${a.theme} ${p?"royal-archive":""} ${x?"compare":""}" data-token="${o}">
    <div class="cab-title">${ce("pawn",20)}模型馆 <small>${Ps.reduce((m,g)=>m+g.items.length,0)} 件</small></div>
    <div class="cab-sections">${Ps.map(({label:m},g)=>ie("section",m,"",!1,'data-i="'+g+'" aria-pressed="'+(g===e)+'"')).join("")}</div>
    ${p?`<div class="pair-mode">
      ${ie("compare","立体与原画","",!1,'data-i="1" aria-pressed="'+x+'"')}
      ${ie("compare","只看棋子","",!1,'data-i="0" aria-pressed="'+!x+'"')}</div>`:""}
    <div class="turntable">
      ${v((t+s.length-1)%s.length,"上一件",ce("back",18),"tool prev")}
      <div class="orb"></div>
      ${x?p.art:""}
      <div class="folio-figure">${Mr(o,"spin")}</div>
      ${v((t+1)%s.length,"下一件",ce("arrow",18),"tool next")}
    </div>
    <div class="cab-heading" aria-live="polite" aria-atomic="true">${f?`<span class="royal-team ${f.side}">${f.side==="good"?"好人":"邪恶"}</span>`:""}<h2 id="dialog-title">${l}</h2><small>${t+1} / ${s.length}</small></div>
    <p>${p?`<strong>${p.caption}</strong> <span>${c}</span>`:c}</p>
    <div class="cab-controls">
      ${i?"":ie("spinPiece",ce("pivot",18)+"<span>自动旋转</span>","inline",!1,'aria-pressed="false"')}
      ${ie("homePiece",ce("replay",17)+"回正","inline")}
      ${h>=0?ie("adopt",h===r?"已选用":"选作头像和棋子","inline adopt",h===r,'data-i="'+h+'"'):""}
    </div>
    <div class="drawers" aria-label="选择模型">${s.map(([m,g],u)=>ie("pickModel",'<img src="./art/pieces/'+m+'.webp" alt="">'+(p?"<span>"+(e===2?ua[u][0]:g)+"</span>":""),"model-chip",!1,'aria-label="'+g+'" title="'+g+'" data-i="'+u+'" aria-pressed="'+(u===t)+'"')).join("")}</div>
    <small class="cab-help">${x?"左侧原画 · 右侧可拖动旋转":"拖动模型旋转 · 左右切换"}</small>
  </div>`}function y2(e,t,r){let i=e?.game,n=i?.roleReveals?.[r];if(e?.status!=="settled"||!n)return"";let a=n.playerId,s=e.players.find(y=>y.id===a),o=e.settings.gameType,l=n.role||yr[n.alignment],c=i.winner===n.alignment,h=[],f="";if(o==="avalon"){let y=i.voteResults.filter(S=>S.teamIds.includes(a)),M=y.filter(S=>S.approved).length;i.voteResults.length&&h.push(y.length?"曾在 "+y.length+" 次提名中入选，其中 "+M+" 次通过。":"这局没有入选过参与投票的队伍。");let b=i.voteResults.flatMap(S=>S.choices||[]).filter(S=>S.playerId===a);b.length?h.push("公开投票中，同意 "+b.filter(S=>S.approved).length+" 次，反对 "+b.filter(S=>!S.approved).length+" 次。"):i.voteResults.length&&h.push("本局采用隐藏投票，只公布总票数。"),i.voteResults.length||h.push("本局在首次投票前结束。")}else if(o==="undercover"){let y=n.alignment==="undercover"?i.wordReveal.undercoverWord:i.wordReveal.civilianWord,M=i.eliminated.find(S=>S.playerId===a),b=i.voteResults.reduce((S,E)=>S+(E.tally.find(T=>T.playerId===a)?.count||0),0);h.push("暗号「"+y+"」 · "+(M?"第 "+M.round+" 轮出局":"留在了最后")+"。"),h.push("全局收到 "+b+" 票，含平票后的重投。")}else{f='<div class="file-row">'+i.seats.find(b=>b.id===a).face.map((b,S)=>ya(b,S,!0)).join("")+"</div>";let M=i.events.filter(b=>b.by===a||b.target===a).slice(-3);for(let b of M)h.push("第 "+b.turn+" 回合 · "+b.text);M.length||h.push("本局没有相关的公开行动记录。")}let p=t.filter(y=>y.playerId===a).at(-1),x=i.roleReveals.length,v=(y,M,b)=>ie("curtain",ce(b,19),"tool",!1,'aria-label="'+M+'" data-i="'+(r+y+x)%x+'"'),m=o==="avalon",g=m&&n.alignment==="evil",u=o==="undercover"?"":yr[n.alignment]+"阵营",_=m?u:`${r+1} 号 · ${Ee(s.nickname)}${u?" · "+u:""}`,d=`<div class="turn-page">${v(-1,"上一位","back")}
    ${m?`<b>${Ee(s.nickname)}</b>`:""}<span>${r+1} / ${x}</span>
    ${v(1,"下一位","arrow")}</div>`;return o==="undercover"?`<div class="sheet recap undercover word-recap">
      <div class="recap-person">${br(s.avatar)}<div><small>${_}</small><h2 id="dialog-title">${Ee(l)} · ${c?"获胜":"落败"}</h2></div></div>
      <div class="role-copy">${h.map(y=>"<p>"+Ee(y)+"</p>").join("")}${p?"<blockquote>“"+Ee(p.text)+"”</blockquote>":""}</div>
      ${d}${ie("close","回到结算","secondary")}
    </div>`:`<div class="sheet secret faceup recap ${o} ${c?"winner":""}${g?" enemy":""}" data-seat="${r}">
    <div class="role-window">
      ${ff(o,n,r)}<div class="role-overlay"></div><span class="foil"></span>
      <span class="confidential">${ce(c?"crown":"book",15)}${c?"获胜":"个人回顾"}</span>
      <div class="role-live"><span class="affiliation">${_}</span>
        <h2 id="dialog-title">${Ee(l)}</h2></div>
    </div>
    ${m?d:""}
    <div class="role-copy">${f}${h.map(y=>"<p>"+Ee(y)+"</p>").join("")}
      ${p?"<blockquote>“"+Ee(p.text)+"”</blockquote>":""}</div>
    ${m?"":d}
    ${ie("close","回到结算","secondary")}
  </div>`}function Ds(e){let t=e?.game;if(!t||e.status!=="playing")return null;let r=e.settings.gameType;if(r==="avalon"){let n=Array.from({length:5},(a,s)=>{let o=t.missionResults[s];return o?o.success?"win":"loss":t.round===s+1?"active":"dark"});return{id:r,beads:n,caption:"远征记录 · 青灯成功，红灯失败，金灯是本轮。"}}if(r==="undercover"){let n=e.players.map(a=>t.aliveIds.includes(a.id)?t.phase==="speaking"&&t.currentSpeakerId===a.id?"active":"win":"dark");return{id:r,beads:n,caption:"每盏灯代表一个座位。金灯正在发言，暗灯已出局。"}}let i=Array.from({length:t.capacity},(n,a)=>a<t.supply?"active":"dark");return{id:r,beads:i,caption:"亮灯表示公池里剩余的枪牌。"}}function b2(e,t,r){let i=t.length,n=Math.min(.335,1.38/Math.max(i-1,1));e.save();for(let a=0;a<i;a++){let s=(a-(i-1)/2)*n,o=320+199*Math.sin(s),l=346+77*Math.cos(s),c=t[a],h={active:"#ffe19a",dark:"#2f2735",win:"#77ffdc",loss:"#ff5e54"}[c],f=c==="active";if(c!=="dark"){let x=f?31+5*Math.sin(r*2.1):22,v=e.createRadialGradient(o,l,0,o,l,x);v.addColorStop(0,h+"ee"),v.addColorStop(1,h+"00"),e.fillStyle=v,e.fillRect(o-x,l-x,x*2,x*2)}e.save(),e.translate(o,l),e.rotate(Math.PI*.25),e.fillStyle="#160e17",e.fillRect(-12,-12,24,24),e.lineWidth=1.5,e.strokeStyle=c==="dark"?"#998478":"#ffebbd",e.strokeRect(-12,-12,24,24),e.fillStyle=h;let p=f?9:7;e.fillRect(-p,-p,p*2,p*2),e.restore()}e.restore()}function Sf(e,t,r,i){e.beginPath(),e.arc(t,r,i,0,at)}function xn(e,t,r,i,n,a=.7){let s=e.createRadialGradient(t,r,0,t,r,i);s.addColorStop(0,n),s.addColorStop(.38,n+"80"),s.addColorStop(1,n+"00"),e.globalAlpha=a,e.fillStyle=s,e.fillRect(t-i,r-i,i*2,i*2),e.globalAlpha=1}function wf(e,t,r,i,n){e.fillStyle=n,e.beginPath(),e.moveTo(t,r-i),e.lineTo(t+i*.19,r-i*.17),e.lineTo(t+i*.83,r),e.lineTo(t+i*.18,r+i*.17),e.lineTo(t,r+i),e.lineTo(t-i*.17,r+i*.18),e.lineTo(t-i*.87,r),e.lineTo(t-i*.17,r-i*.15),e.closePath(),e.fill()}function S2(e,t){let r=Gn[t],{light:i,sky:n}=r,a=t==="avalon",s=t==="undercover",o=a?244:s?383:276,l=a?147:s?145:168,c=a?90:s?96:121;e.save(),xn(e,ir/2,255,292,n,.38),xn(e,o,l,183,n,.68),e.globalAlpha=1;let h=e.createLinearGradient(0,l-c,0,l+c);if(h.addColorStop(0,s?"#fff7dd":a?"#ffe690":"#ffb585"),h.addColorStop(.42,i),h.addColorStop(1,n),Sf(e,o,l,c),e.fillStyle=h,e.fill(),e.save(),e.clip(),a){Sf(e,o+14,l-11,c*.92);let p=e.createRadialGradient(o+14,l-16,0,o+10,l-8,c);p.addColorStop(0,"#2a2333"),p.addColorStop(.8,"#603326"),p.addColorStop(1,"#ba6d32"),e.fillStyle=p,e.fill()}else if(s){let p=On(385);for(let x=0;x<19;x++)e.fillStyle=x%2===0?"#1e9fa31a":"#fdf5c143",Sf(e,o+(p()-.5)*182,l+(p()-.5)*180,2+p()*27),e.fill()}else{e.fillStyle="#9d233568";for(let p=0;p<17;p++)e.fillRect(o-c,l-42+p*10,2*c,1+p*.38)}e.restore();for(let p=0;p<3;p++){e.beginPath();let x=c+9+p*(p===1?7:19);e.arc(o,l,x,-Math.PI*.99,-Math.PI*.08),e.strokeStyle=i+(p===0?"ca":"80"),e.setLineDash(p===2?[2,7]:[]),e.lineWidth=p===2?2:1,e.stroke()}e.setLineDash([]);let f=On(781);for(let p=0;p<68;p++){let x=f()*at,v=136+f()*127,m=320+v*Math.cos(x),g=246+v*Math.sin(x)*.83;e.globalAlpha=.37+f()*.6,wf(e,m,g,p%9===0?6:f()*2.4,i)}e.globalAlpha=1,e.strokeStyle=i+"61",e.beginPath(),e.ellipse(320,373,260,95,0,0,at),e.stroke(),e.setLineDash([4,9]),e.beginPath(),e.ellipse(320,373,269,100,0,0,at),e.stroke(),e.restore()}function w2(e,t,r,i){if(!i)return;let n=t.id,a=Gn[n];e.save(),e.clearRect(0,0,ir,Br),e.drawImage(i,0,0,ir,Br),e.globalCompositeOperation="source-atop";let s=e.createLinearGradient(0,95,0,485);s.addColorStop(0,a.light+"18"),s.addColorStop(.47,a.dark+"18"),s.addColorStop(.82,"#14172530"),s.addColorStop(1,"#090b2155"),e.fillStyle=s,e.fillRect(0,0,ir,Br);let o=e.createLinearGradient(60,280,570,280);o.addColorStop(0,a.sky+"1d"),o.addColorStop(.48,"#1d183000"),o.addColorStop(.85,"#05091b36"),o.addColorStop(1,a.light+"1e"),e.fillStyle=o,e.fillRect(0,0,ir,Br),e.globalCompositeOperation="screen";for(let l of t.glows){let[c,h,f]=Rs(l.at,r);if(f<-10&&l.at[1]<145)continue;let p="#"+l.color.toString(16).padStart(6,"0");xn(e,c,h,l.r*1.46,p,l.strength*.78)}xn(e,178,235,146,a.sky,.14),xn(e,336,440,90,a.light,.16),e.restore()}function ZS(e,t,r,i){let[n,a]=Rs(t.at,r),s=t.length*1.17;e.save(),e.translate(n,a),e.beginPath();let o=l=>3.7*Math.sin(l*.73-i*4)*l/14+l*.43;for(let l=0;l<2;l++)for(let c=0;c<=14;c++){let h=l?14-c:c;e.lineTo(s*h/14,o(h)+(l?(1-h/17)*14:0))}e.closePath(),e.fillStyle=t.color,e.fill(),e.lineWidth=1,e.strokeStyle="#ffdc8f",e.stroke(),e.restore()}function YS(e,t,r,i){let[n,a,s]=Rs(t.at,r);if(s<-22||r[0]<.06)return;let o=-.46+Math.sin(i*.61)*.42;e.save(),e.translate(n,a),e.rotate(o),e.globalCompositeOperation="screen";let l=e.createLinearGradient(0,0,235,0);l.addColorStop(0,"#ffe2aadd"),l.addColorStop(.27,"#ffb38d59"),l.addColorStop(1,"#ff876900"),e.fillStyle=l,e.beginPath(),e.moveTo(0,-4),e.lineTo(232,-44),e.lineTo(232,46),e.lineTo(0,4),e.fill(),xn(e,0,0,19,"#fff7d8",1),e.restore()}function KS(e,t,r,i,n){e.beginPath(),e.moveTo(t-i,r+n),e.quadraticCurveTo(t-i*.6,r-3,t,r),e.quadraticCurveTo(t+i*.45,r-3,t+i,r+n*.83),e.lineWidth=2,e.strokeStyle="#34242a",e.stroke()}var M2=(()=>{let e=On(5917);return Array.from({length:64},()=>[e(),e(),e()])})();function T2(e,t,r,i,n=0){let{light:a,sky:s}=Gn[t.id];e.save();for(let x of t.flags)ZS(e,x,r,i);for(let x of t.accents)if(x.type==="beacon"&&YS(e,x,r,i),x.type==="birds")for(let v=0;v<x.count;v++){let m=(v*13+i*23)%390;e.globalAlpha=wi(Math.min(m,390-m),45),KS(e,119+m,131-v*8+20*Math.sin(m*.025+v*.22),5+v*.7,Math.sin(v+i*6)*4),e.globalAlpha=1}let o=t.id==="cipher",l=t.id==="undercover";for(let x=0;x<M2.length;x++){let[v,m,g]=M2[x],u=(m*414+(o?i*210*(.7+g):-i*(13+12*g))%414+414)%414,_=76+v*484+(o?-u*.093:Math.sin(m*29+i*.86)*18),d=Math.sin(u/414*Math.PI);e.globalAlpha=d*(.3+.55*g),o?(e.fillStyle="#ffcbb951",e.beginPath(),e.moveTo(_,u),e.lineTo(_+1.35,u-15*g),e.lineTo(_+1.5,u-10*g),e.fill()):l&&x%9===0?(xn(e,_,u,18,"#ffb84c",d*.7),e.globalAlpha=d,e.fillStyle="#ffca73",e.fillRect(_-2.7,u-4,5.4,8)):wf(e,_,u,1.6+g*2.3,a)}e.globalAlpha=1;let c=i*.65,h=ir/2+227*Math.cos(c),f=Ec+227*r[3]*Math.sin(c),p=wi(Math.sin(c),.32);p>0&&(e.globalCompositeOperation="screen",xn(e,h,f,31,s,.7*p),e.globalAlpha=p,wf(e,h,f,11,"#fffad9"),e.globalAlpha=1),n&&(e.globalCompositeOperation="screen",e.strokeStyle=a,e.globalAlpha=n*.79,e.lineWidth=2,e.beginPath(),e.ellipse(320,375,214+83*(1-n),86+36*(1-n),0,0,at),e.stroke(),xn(e,320,273,220,s,n*.38)),e.restore()}var Yc=(e,t,r)=>Math.min(r,Math.max(t,e)),Kc=(e=ir,t=Br)=>{let r=document.createElement("canvas");return r.width=e,r.height=t,r};function E2(){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=new Map,r=new WeakMap,i=Mc(2250),n=[],a=1,s=0,o=0,l=!0,c,h,f,p,x=!1,v=!1,m=null,g=Ag(d,e),u=()=>document.hidden||!n.length;function _(){c=null;for(let D of t.values())D.key="";T()}function d(D,B,G,q){let Z;if(c===void 0){c=null;try{c=Tg(Kc(),_)}catch{c=null}}try{Z=c?.(D,B,G,q)}catch{c=null}return Z||(h||=Eg(Kc(),.86),Z=h(D,B,G,q)),Z}function y(D){let B=Ac(D.yaw,D.pitch),G=d(D.model,B);w2(D.island.getContext("2d"),D.model,B,G),D.camera=B,D.key=D.yaw+"_"+D.pitch}function M(D,B=!1){let G=B?"cover-"+D:D;if(t.has(G))return t.get(G);let q=Gn[D],Z={id:D,theme:q,model:mc(D),key:"",sky:Kc(),island:Kc(),yaw:q.yaw,pitch:q.pitch,goal:q.yaw,target:q.pitch,rate:0,pulse:-2e3};return S2(Z.sky.getContext("2d"),D),t.set(G,Z),Z}function b(D,B){let G=D.getBoundingClientRect(),q=Math.min(2,Math.max(devicePixelRatio||1,1.33)),Z=Yc(Math.ceil(Math.min(D.clientWidth||G.width,(D.clientHeight||G.height)*ir/Br)*q),156,ir);D.width!==Z&&(D.width=Z,D.height=Math.round(Br*Z/ir)),B.ctx.setTransform(D.width/ir,0,0,D.height/Br,0,0)}function S(D,B,G){let{state:q,canvas:Z,ctx:re}=D,he=i.read()/1e3,j=f?.s!==q;v&&D.zoom&&j&&!e.matches&&(q.goal+=G*.28),j&&Math.abs(q.rate)>.008&&(q.goal+=q.rate*G,q.rate*=Math.exp(-5*G));let ee=q.goal-q.yaw,ne=q.target-q.pitch,de=e.matches||!j?1:1-Math.exp(-13*G);q.yaw+=Math.abs(ee)<5e-4?ee:ee*de,q.pitch+=Math.abs(ne)<5e-4?ne:ne*de,q.key!==q.yaw+"_"+q.pitch&&y(q),re.clearRect(0,0,ir,Br),re.drawImage(q.sky,0,0),re.drawImage(q.island,0,0);let ae=Math.max(0,1-(B-q.pulse)/1e3);T2(re,q.model,q.camera,e.matches?2.25:he,e.matches?0:ae),m?.id===q.id&&b2(re,m.beads,e.matches?0:he),Z.classList.add("painted")}function E(D){if(s=0,u()){i.pause();return}let G=!!f||v||n.some(({state:j})=>Math.abs(j.goal-j.yaw)>.002)?x?38:17:1e3/(x?16:30);if(!l&&D-o<G-2){s=requestAnimationFrame(E);return}let q=performance.now(),Z=Yc(o?(D-o)/1e3:.016,.001,.12);o=D,e.matches||i.advance(D);let re=!1;for(let j of n)if(j.canvas.isConnected)try{S(j,D,Z),re=!0}catch{j.canvas.classList.remove("painted")}l=!1;let he=performance.now()-q;a=.87*a+.13*he,a>15&&(x=!0),a<5&&(x=!1),!e.matches&&re?s=requestAnimationFrame(E):i.pause()}function T(){!u()&&!s&&(s=requestAnimationFrame(E))}function w(){let D=document.querySelector("dialog[open]"),B=D||document;if(i.focus(!!D)&&(o=0,D))for(let{state:q,canvas:Z}of n)q.goal=q.yaw,q.target=q.pitch,q.rate=0,Z.classList.remove("held");g.sync(B,!!D);let G=Array.from(B.querySelectorAll("canvas[data-realm]")).filter(q=>q.getClientRects().length);G.some(q=>q.closest(".observatory"))||(v=!1),f&&!G.includes(f.canvas)&&(f=null),n=G.map(q=>{let Z=r.get(q);return Z||(Z={canvas:q,state:M(q.dataset.realm,!!q.closest(".exhibit")),ctx:q.getContext("2d"),zoom:!!q.closest(".observatory")},r.set(q,Z)),b(q,Z),Z}),l=!0,n.length?n.some(q=>!q.state.camera||!q.canvas.classList.contains("painted"))&&!document.hidden?(s&&cancelAnimationFrame(s),E(performance.now())):T():(cancelAnimationFrame(s),s=0,o=0,i.pause())}let R=D=>n.find(B=>B.zoom&&B.state.id===D)?.state||M(D);function C(D,B){let G=R(D);G.goal+=B,G.rate=0,G.pulse=performance.now(),l=!0,T()}function A(D){let B=R(D),G=Math.round((B.goal-B.theme.yaw)/(2*Math.PI));B.goal=B.theme.yaw+G*2*Math.PI,B.target=B.theme.pitch,B.rate=0,l=!0,T()}function L(D){return v=D&&!e.matches,T(),v}function P(D){let B=t.get(D);!B||e.matches||(B.pulse=performance.now(),T())}function I(D){if(!f||D.pointerId!==f.pointer)return;let{s:B,canvas:G,drag:q,velocity:Z}=f;f=null,q&&D.type==="pointerup"&&(p={button:G.closest("button")||G,time:performance.now()},B.rate=e.matches?0:Yc(Z,-3.8,3.8)),G.classList.remove("held"),G.hasPointerCapture(D.pointerId)&&G.releasePointerCapture(D.pointerId),l=!0,T()}document.addEventListener("pointerdown",D=>{if(p=null,D.button!==0||!D.isPrimary||f)return;let B=D.target.closest("canvas[data-realm]"),G=r.get(B);if(!G)return;let q=G.state,Z=B.getBoundingClientRect();f={canvas:B,s:q,pointer:D.pointerId,x:D.clientX,y:D.clientY,yaw:q.yaw,pitch:q.pitch,last:D.clientX,at:performance.now(),drag:!1,velocity:0,width:Math.max(100,Z.width)},q.rate=0,q.goal=q.yaw,q.pulse=performance.now(),T()}),document.addEventListener("pointermove",D=>{let B=f;if(B&&D.pointerId===B.pointer){let G=D.clientX-B.x,q=D.clientY-B.y;if(!B.drag&&Math.abs(G)<6)return;if(!B.canvas.isConnected||!B.canvas.getClientRects().length){f=null;return}if(!B.drag){B.drag=!0;try{B.canvas.setPointerCapture(D.pointerId)}catch{f=null;return}B.canvas.classList.add("held")}let Z=performance.now();B.velocity=(D.clientX-B.last)*4200/(B.width*Math.max(8,Z-B.at)),B.last=D.clientX,B.at=Z,B.s.goal=B.yaw+G*4.2/B.width,B.s.target=Yc(B.pitch+q*.55/B.width,.18,.56),l=!0,T();return}},{passive:!0}),document.addEventListener("pointerup",I),document.addEventListener("pointercancel",I),document.addEventListener("lostpointercapture",I),document.addEventListener("click",D=>{p&&performance.now()-p.time<550&&p.button.contains(D.target)&&D.detail!==0&&(D.preventDefault(),D.stopImmediatePropagation()),p=null},!0),document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(s),s=o=0,i.pause(),f?.canvas.classList.remove("held"),f=null):w()}),e.addEventListener?.("change",()=>{e.matches&&(v=!1),w()}),window.addEventListener("resize",w,{passive:!0});function F(D){m=Ds(D)}return{sync:w,spin:C,reset:A,auto:L,pulse:P,score:F,pieces:g}}function A2(e,t){let r=e?.room.game,i=t?.room.game;if(!r||!i||r.gameId!==i.gameId||t.room.status!=="playing")return{};if(i.gameType==="avalon"&&i.missionResults.length>r.missionResults.length)return{seal:i.missionResults.length};if(i.gameType==="undercover"&&i.phase==="vote"&&i.ballot>1&&r.phase!=="vote")return{runoff:!0};if(r.phaseId!==i.phaseId||r.phase!==i.phase)return{};let n={vote:"voted",mission:"missionSubmitted",speech:"speechDone",speaking:"speechDone",discussion:"speechDone"}[i.phase];return n&&!e.privateView?.[n]&&t.privateView?.[n]?{received:!0}:{}}function R2(e,t,r){if(!e||!t||e.gameId!==t.gameId||t.phaseId===e.phaseId||t.seats?.find(a=>a.id===r)?.out)return"";let i=t.duel,n=e.duel;if(i)return!n||n.to!==i.to?"duel":"";if(t.phase==="keep"||t.phase==="disclose")return t.keeperId===r?"phase":"";if(t.phase==="discussion")return t.actorId===r?"send":"phase";if(t.phase==="turn"&&t.actorId===r&&(t.actorId!==e.actorId||e.phase==="brief"||n))return"phase";if(n){let a=t.events||[],s=a[a.length-1]?.code;return["vouch","witness","withdraw"].includes(s)?"rescue":"dim"}return t.phase==="aim"?t.actorId===r?"send":"":t.phase==="turn"&&(e.actorId!==t.actorId||e.phase==="discussion")&&e.actorId===r?"send":""}function Tf(e,t){return e==="inspect"||e==="gear"&&t?.item==="lens"?"find":e==="gear"&&t?.item==="polygraph"?"notes":e==="draw"?"equipment":e==="keep"?"kept":""}function C2(e,t,r){if(!t||!r||t.gameId!==r.gameId||t.phase===r.phase)return"";let i={selectTeam:"组队已确认",finishSpeech:"发言完毕",speechDone:"发言完毕",vote:"你已投票",mission:"任务牌已提交",showFile:"已公开底牌",lock:"档案已确认",keep:"装备已保留"}[e],n={speech:"开始讨论",vote:"开始投票",speaking:"下一位发言",vote_result:"查看投票结果",round_result:"查看揭晓",mission:"执行任务",mission_result:"查看任务结果",turn:"继续行动",aim:"确认指向",settlement:"查看结果"}[r.phase];return i&&n?i+" · "+n:""}function L2(e,t){return e.privateView.notes.find(r=>r.targetId===t.targetId&&r.slot===t.slot)}function I2(e,t){return!e?.hand||!t?.hand?!1:!!e.actions?.keep==!!t.actions?.keep&&!!e.actions?.gear==!!t.actions?.gear&&e.hand.length===t.hand.length&&e.hand.every((r,i)=>r.id===t.hand[i].id)}var JS={avalon:"王庭已点亮烽火，谁值得托付下一次远征？",undercover:"月色隐去面孔，只有言语会留下痕迹。",cipher:"灯塔扫过雾港。今晚，谁会替你作证？"};function ko(e,t,r,i="",n=t,a=0){if(n)return`<div class="observatory scene-look ${e}" data-id="${e}">
    <h2 id="dialog-title">${Tt[e].name}${a?" · "+a+" 人":""}</h2>
    <div class="preview-port"><div class="scene-preview complete-board" data-ensemble="${e}"></div></div>
    <div class="preview-bar"><small>拖动空地调整视角</small>${ie("close",t?"回到桌面":"返回开桌设置","secondary")}</div>
  </div>`;let s=(o,l,c)=>ie("rotate",ce(l,19),"tool rotate-world",!1,'aria-label="'+o+'" data-dir="'+c+'"');return`<div class="observatory ${e}" data-id="${e}">
    ${t||a?`<div class="exhibit-tabs">${ie("showTable","对局场景","inline",!1,'aria-pressed="'+n+'"')}${ie("showIsland","场景模型","inline",!1,'aria-pressed="'+!n+'"')}</div>`:`<div class="small-type">${Tt[e].name}</div>`}
    <h2 id="dialog-title">${Gn[e].title}${n&&a?" · "+a+" 人桌":""}</h2>
    <div class="globe"><div class="plinth-shadow"></div>${z1(e)}</div>
    <div class="orbit-controls">
    ${s("向左转动场景","back","-1")}
    ${r?"":ie("autoOrbit",ce("pivot",18)+"<span>自动旋转</span>","inline auto-orbit",!1,'aria-pressed="false"')}
    ${s("向右转动场景","arrow","1")}
    ${s("恢复默认视角","replay","0")}
    </div>
    <small>左右拖动或用方向键转动</small>
    <p class="${i?"legend":""}">${i||JS[e]}</p>
    ${ie("close",t?"回到桌面":"返回开桌设置","secondary")}
  </div>`}var P2=e=>Math.max(-1,Math.min(1,e));function D2(e){let t,r,i=0,n=0,a=0,s=0,o=0,l=0,c=0,h=!1;function f(){if(t)for(let g of["--rx","--ry","--mx","--my","--gloss"])t.style.removeProperty(g);cancelAnimationFrame(r),r=0,s=o=l=c=n=a=0,t=null}function p(g){if(r=0,!t?.isConnected||document.hidden||e.matches)return f();let u=Math.max(.002,Math.min(.032,(g-i)/1e3));i=g;for(let _=0;_<2;_++){let d=u*.5;l+=(290*(n-s)-27*l)*d,c+=(290*(a-o)-27*c)*d,s+=l*d,o+=c*d}t.style.setProperty("--mx",50+50*s+"%"),t.style.setProperty("--my",50+50*o+"%"),t.style.setProperty("--rx",-o*4.2+"deg"),t.style.setProperty("--ry",s*6.4+"deg"),t.style.setProperty("--gloss",h?".9":"0"),Math.abs(s-n)+Math.abs(o-a)+Math.abs(l)+Math.abs(c)>.005?r=requestAnimationFrame(p):h||f()}function x(g,u,_){g&&g!==t&&(f(),t=g),t&&(h=!!g,n=u,a=_,r||(i=performance.now()-16,r=requestAnimationFrame(p)))}function v(g){if(e.matches||document.hidden||!g.isPrimary)return;let u=g.target.closest(".poster,.role-window,.card-back,.kit-list>div");if(u&&!u.querySelector(".miniature.held,.piece-mesh.held")){let _=u.getBoundingClientRect();x(u,P2(2*(g.clientX-_.left)/_.width-1),P2(2*(g.clientY-_.top)/_.height-1))}else h&&x(null,0,0)}function m(){h&&x(null,0,0)}return document.addEventListener("pointermove",v,{passive:!0}),document.addEventListener("pointerdown",v,{passive:!0}),document.addEventListener("pointerup",g=>{g.pointerType!=="mouse"&&m()}),document.documentElement.addEventListener("pointerleave",m),document.addEventListener("pointercancel",m),document.addEventListener("visibilitychange",f),e.addEventListener?.("change",f),f}var ot=e=>document.querySelector(e),Ie=ot("#panel"),Vr=ot("#shell");function QS({target:e}){e?.classList?.contains("portrait-strip")&&e.naturalWidth>0&&(e.classList.add("ready"),e.parentElement?.classList.add("has-art"))}document.addEventListener("load",QS,!0);window.addEventListener("online",()=>{for(let e of document.querySelectorAll(".portrait-strip:not(.ready)"))e.complete&&!e.naturalWidth&&(e.src=e.src)});var F2=location.pathname.replace(/invite-(avalon|undercover|cipher)\.html$/,""),st=O1(ot('meta[name="roundtable-service"]')?.content,()=>localStorage),Rf=st?"rt.wechat.":"rt.",ti=0,Ti=null,Os=null,zs=0,Fo=!1,ks=[null],zo=null,ew=c2(ot("#dust")),Sr=matchMedia("(prefers-reduced-motion: reduce)"),hi=E2(),z2=matchMedia("(max-width:860px)"),Nf=D2(Sr),U2=0,yn=null,Jc=null,Cf=null,Ns=fi("fixedView",!1),qi=null,iu=0;function O2(){clearTimeout(iu),qi&&(qi=null,le?.room.status==="settled"&&Dr())}function Ff(){yn?.dispose(),yn=null}function tw(){let e=Ie.open&&Ie.querySelector(".scene-preview")||null;if(e!==Cf&&(Jc?.dispose(),Jc=null,Cf=e,e&&(Jc=Dd(e,{preview:!0}))),e&&yt){let t=le?rc(le.room,le.me):T0(yt.id,yt.count,Rt.avatar);Jc.update(t,{still:Sr.matches})}}function rw(){return Ie.open||document.body.classList.contains("chat-open")}function nu(e){let t=ot(".play-surface");if(!t)return;let r=le.room.status==="settled"&&!qi;t.classList.toggle("result-page",r);let i=ot(".scene-camera");if(i){i.hidden=r;let o=Ns||Sr.matches,l=Sr.matches?"已减少动态效果":o?"开启自动运镜":"固定视角";i.disabled=Sr.matches,i.title=l,i.setAttribute("aria-label",l),i.setAttribute("aria-pressed",String(o))}if(r){Ff(),(!_n||!_n.host.isConnected)&&Xi();return}let n=qi?"result":Do(le,Qe).type,a=!!Qe.mode||["team","vote","target"].includes(n),s=[...t.querySelectorAll(".scene-keys .seat")];yn||(yn=Dd(t.querySelector(".scenery"),{paused:rw,thunder:l2})),yn.update(rc(le.room,le.me),{restore:e,still:Sr.matches,lock:Ns,aiming:a,chosen:E0(le.room,Qe,n),interactive:a?s.map((o,l)=>o.tagName==="BUTTON"&&!o.disabled?l:-1).filter(o=>o>=0):null}),(Qe.mode||Qe.early)&&yn.overview?.()}var _n=null;function iw(){let e=ot(".result-page")&&le?.room.status==="settled",t=e?ot(".parlor .world-stage"):Vr.querySelector(".atlas-host");if(_n&&_n.host!==t&&(_n.dispose(),_n=null),!t)return;_n||(_n=U1(t,()=>kt("land")));let r=e?le.room.settings.gameType:Oe==="config"?yt?.id:"",i=Ie.open&&(Oe!=="config"||!!e);e||t.classList.toggle("in-world",Oe==="config"),_n.update({sky:t.dataset.sky,focus:r,result:!!e,avatar:Rt.avatar,still:Sr.matches},i)}function Xi(){cancelAnimationFrame(U2),U2=requestAnimationFrame(()=>{iw(),yn?.refresh();try{tw()}catch{Cf?.classList.add("unavailable")}try{hi.sync()}catch{document.body.classList.add("static-worlds")}})}function fi(e,t,r="localStorage"){try{return JSON.parse(window[r].getItem(Rf+e))??t}catch{return t}}function hr(e,t,r="localStorage"){try{t===null?window[r].removeItem(Rf+e):window[r].setItem(Rf+e,JSON.stringify(t))}catch{}}function nw(){return[...crypto.getRandomValues(new Uint8Array(20))].map(e=>e.toString(16).padStart(2,"0")).join("")}function aw(){if(!st)return{nickname:"赤狐",avatar:0};try{for(let e of["seat","preset","paper-open"])sessionStorage.removeItem("rt.night."+e);if(!st.exists()){let e=JSON.parse(localStorage.getItem("rt.night.profile")||"null");if(typeof e?.nickname=="string"&&e.nickname.trim()&&Number.isInteger(e.avatar)&&oi[e.avatar])return{nickname:Array.from(e.nickname.trim()).slice(0,10).join(""),avatar:e.avatar}}}catch{}return yc()}var Rt=fi("profile",aw());st&&st.exists()&&(ti=fi("revision",0));var Hi=fi("sound",!1),le=null,yt=null,Fs=null,Oe="",Ho="",au="",Mn=null,k2,Lf,No,ur=fi("seat",null,"sessionStorage"),Qe={},If,Ef=!1,Oo=0,jn=0,Wn="012",Vi=null,Wt=null,Gi=[],Qc=0,tu,Ma,Sa,B2=0,eu=null,ru="",Us=0,ji=0,wa=0,H2=!0,su="";vf(Hi);var Bs=x2({hide:sw,hasDraft:()=>le?.room.status==="playing"&&Uc(Qe)});function sw(){if(Uc(Qe)&&ot("#game-area")?.contains(document.activeElement)&&document.activeElement.blur(),["archive","restoreBook","confirmBook","eraseBook"].includes(Oe)){Os=null,Pt();return}let e=Oe==="revealed";Df(),Oe&&["move","notes","find","equipment","assassinate","peek"].includes(Oe)&&Pt(),Wn="012",Vi=null,e&&le?.room.status==="playing"&&Ve("private",Jr(le,!1)),le?.room.status==="playing"&&Uc(Qe)&&(wn(),Dr())}function Gt(e){clearTimeout(k2);let t=ot("#alerts");t.replaceChildren(),Ie.querySelector(".local-alert")?.remove();let r=Ie.open?document.createElement("div"):t;Ie.open&&(r.className="local-alert",r.role="status",Ie.append(r)),r.textContent=e,k2=setTimeout(()=>{r===t?r.replaceChildren():r.remove()},le&&e.includes(" · ")?1500:3100)}function Pt(){Sa=null,Os=null,Bs.disarm(),Oe==="move"&&le&&(wn(),Dr()),Oe="",Ma=null,Ie.close(),Ie.replaceChildren(),Nf(),Xi(),Lf?.isConnected&&Lf.focus({preventScroll:!0})}function $i(e=0,t=0){if(!Ps[e]?.items[t]||le||Wt)return;ji=e,wa=t,hi.pieces.auto(!1),Ve("models",_2(ji,wa,Rt.avatar,Sr.matches,H2));let r=Ie.querySelector(".model-chip[aria-pressed=true]");if(r){let i=r.parentElement;i.scrollLeft=r.offsetLeft-i.offsetLeft-(i.clientWidth-r.clientWidth)/2}}function Ve(e,t,r=!1){Sa=null,document.body.classList.contains("chat-open")&&bn(!1),Ie.open||(Lf=document.activeElement);let i=(Ie.querySelector(".setup-scroll")||Ie).scrollTop,n=e==="config"&&!Ie.open&&!!Vr.querySelector(".atlas-host"),a=Oe===e,s=a?document.activeElement:null,o=s?.dataset?.act,l=a&&e==="revealed"&&Ie.querySelector(".role-window"),c=a&&(e==="revealed"||e==="curtain")&&!!Ie.querySelector(".role-window.original");Oe==="config"&&e!=="config"&&yt&&(yt.expanded=!!Ie.querySelector("details")?.open),e!=="confirmBook"&&(Os=null),Oe=e,Ie.className=r?"wide":"",n&&Ie.classList.add("departing"),Ie.dataset.kind=e;let h=le?.room.game?.duel&&e!=="leave",f=h?'<div class="duel-watch">'+ce("clock",15)+'开枪结算还剩 <strong data-side-clock role="timer"></strong></div>':"";Ie.innerHTML=ie("close",ce("close",20),"tool dismiss",!1,'aria-label="关闭"')+f+t;let p=l&&Ie.querySelector(".role-window");if(p&&l.querySelector("[data-piece]")?.dataset.piece===p.querySelector("[data-piece]")?.dataset.piece&&l.querySelector(".role-live")?.textContent===p.querySelector(".role-live")?.textContent)p.replaceWith(l),l.parentElement.classList.add("updated");else if(c){let v=Ie.querySelector(".print-toggle");v&&V2(v,!0)}h&&j2(),Ie.open||Ie.showModal();let x=Ie.querySelector(".setup-scroll")||Ie;if(x.scrollTop=a?i:0,Nf(),Xi(),a){if(o){let m=[...Ie.querySelectorAll("button[data-act]:not(:disabled)")].find(u=>u.dataset.act===o&&u.dataset.i===s.dataset.i&&u.dataset.id===s.dataset.id&&u.dataset.dir===s.dataset.dir&&u.dataset.key===s.dataset.key&&u.dataset.value===s.dataset.value),g=m;if(e==="models"&&o==="pickModel"){let u=s.classList.contains("model-chip")?".model-chip[aria-pressed=true]":s.classList.contains("next")?".tool.next":".tool.prev";g=Ie.querySelector(u)||m}g?.focus({preventScroll:!0})}}else{let v=e==="join"&&Ie.querySelector("input:not([type=checkbox])")||Ie.querySelector("#dialog-title")||Ie.querySelector(".dismiss");v?.matches("h2,strong")&&(v.tabIndex=-1),v?.focus({preventScroll:!0})}["revealed","move","notes","find","equipment","assassinate","peek","restoreBook","confirmBook","eraseBook"].includes(e)?Bs.arm():Bs.disarm()}function V2(e,t){e.closest(".role-window").classList.toggle("original",t),e.setAttribute("aria-pressed",String(t)),e.setAttribute("aria-label",t?"查看立体棋子":"查看原画"),e.innerHTML=ce(t?"cube":"photo",15)+"<span>"+(t?"立体":"原画")+"</span>"}function zf(){if(Oe==="resumePrompt"){Pt(),Vs();return}if(["restoreBook","confirmBook","bookOptions","eraseBook"].includes(Oe))return $2();if(Oe==="models"&&su==="config"&&yt&&!le){su="",Ve("config",fn(yt,Rt),!0),Ie.querySelector("[data-act=browse]")?.focus({preventScroll:!0});return}if(Oe==="world"&&!le)return Ve("config",fn(yt,Rt),!0);if(Oe==="library"&&au==="guide")return Pf("cipher",Ho);if(Oe==="library"&&au==="config"||Oe==="guide"&&Ho==="config")return Ve("config",fn(yt,Rt),!0);Pt()}Ie.addEventListener("cancel",e=>{e.preventDefault(),zf()});Ie.addEventListener("click",e=>{if(e.target!==Ie)return;let t=Ie.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&zf()});function Sn(){di=!1,qi=null,clearTimeout(iu),Ff(),jn++,clearTimeout(If),le=null,ur=null,Qe={},Oo=0,Ti=null,clearInterval(tu),ru="",Uo("lobby"),hi.score(null),hr("seat",null,"sessionStorage"),hr("preset",null,"sessionStorage"),Pt(),document.title="圆桌密令 · 游戏大厅",document.body.classList.remove("chat-open"),ot("#connection").textContent="",Vs()}var Hs=k1(e=>{let t=Vr.querySelector(".atlas-host");if(!t||le||Wt){Hs.stop();return}let r=Vr.querySelector(".welcome h1");r&&r.textContent!==e.title&&(r.textContent=e.title),t.dataset.sky!==e.id&&(t.dataset.sky=e.id),Xi()});function Vo(){!document.hidden&&Vr.querySelector(".atlas-host")?Hs.start():Hs.stop()}window.addEventListener("pageshow",Vo);window.addEventListener("pagehide",Hs.stop);window.addEventListener("online",Vo);document.addEventListener("visibilitychange",Vo);function Vs(){let e=st?{active:Ti,linked:ti>0}:null;if(Cg(Vr,Rt,e))return Vo();Nf(),Vr.innerHTML=Lg(Rt,e,Ao()),Vo(),Xi()}function Gs(e){Rt={nickname:e.nickname,avatar:e.avatar},ti=e.revision||0,hr("profile",Rt),st&&hr("revision",ti)}async function ou(){if(!st?.exists())return;let e=++zs;try{let t=await $s({op:"book"});if(e!==zs||le||Wt||ur)return;t.profile?Gs(t.profile):ti&&(st.forget(),Gs(yc()),Gt("原存档已失效，请重新保存名片。")),Ti=t.active,(!Ie.open||Ti)&&Vs()}catch{e===zs&&Gt("云存档暂时无法连接，网络恢复后会重试。")}}async function Of(e){if(!st){Gs(e);return}if(ti&&Rt.nickname===e.nickname&&Rt.avatar===e.avatar)return;++zs;let t=await $s({op:"save",nickname:e.nickname,avatar:e.avatar,revision:ti});Gs(t.profile)}function G2(){Fs={...Rt},Ve("profile",Dg(Rt,st?{linked:!!ti}:null))}function $2(){!st||le||Wt||Ve("archive",V1(Rt,ti>0))}function W2(){++zs,st.forget(),hr("profile",null),hr("revision",null),Rt=yc(),ti=0,Ti=null,ks=[null],zo=null,Sn()}async function Bo(e){if(Fo||Mn)return;let t=document.activeElement;Fo=!0,document.body.classList.add("busy"),t?.setAttribute("aria-busy","true");try{await e()}catch(r){r.code==="PROFILE_CHANGED"&&(await ou(),Oe==="profile"&&G2()),Gt(typeof r.code=="string"?r.message:"暂时连接不上云存档，请重试。")}finally{t?.removeAttribute("aria-busy"),document.body.classList.remove("busy"),Fo=!1}}async function Af(e){if(!st)return Ve("history",Ug(fi("history",[]).filter(r=>Object.hasOwn(Tt,r.id))));let t={ok:!0,total:0,wins:0,before:null,entries:[]};return st.exists()?Bo(async()=>{let r=await $s({op:"history",before:e.at(-1)});le||Wt||(ks=e,zo=r.before,Ve("history",$d(Rt,r,e.length)),Ie.scrollTop=0)}):Ve("history",$d(Rt,t))}function ow(){!st||!Ti?.token||le||Wt||(++jn,Pt(),ur=Ti.token,hr("seat",ur,"sessionStorage"),Ti=null,history.replaceState(null,"",F2),Vr.innerHTML='<main class="lobby">'+Vf()+"</main>",Hf())}function N2(e){yt=Ic(e),Ve("config",fn(yt,Rt),!0)}function Pf(e,t){Ho=t;let r=e==="cipher"?ie("library",ce("book",16)+"实体版装备索引","inline physical-help"):"";Ve("guide",F1(e)+r+`<div class="guide-bottom">${ie("rulesBack",t==="game"?"回到桌面":t==="config"?"返回开桌设置":"开始游戏","primary",!1,'data-id="'+e+'"')}</div>`)}function lw(e){if(st)return;let{room:t}=e,r=t.game,i=fi("history",[]);i.some(n=>n.key===r.gameId)||(i.unshift({key:r.gameId,id:t.settings.gameType,at:new Date().toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),count:t.players.length,...jc(e)}),hr("history",i.slice(0,30)))}function bn(e){let t=ot(".conversation");if(!t)return;e=!!e&&z2.matches;let r=document.body.classList.contains("chat-open");document.body.classList.toggle("chat-open",e),yn?.refresh();for(let i of Vr.querySelectorAll(".table-bar, #game-area, #personal, .chat-preview"))i.inert=e;e?(r||(eu=document.activeElement),t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),ot("#messages").scrollTop=ot("#messages").scrollHeight,ot(".chat-preview")?.classList.remove("unread"),t.focus({preventScroll:!0})):r&&(t.removeAttribute("role"),t.removeAttribute("aria-modal"),eu?.isConnected&&eu.focus({preventScroll:!0}),eu=null)}z2.addEventListener?.("change",()=>bn(!1));document.addEventListener("keydown",e=>{if(e.key!=="Tab"||!document.body.classList.contains("chat-open"))return;let t=ot(".conversation"),r=Array.from(t.querySelectorAll('button:enabled,input:enabled,[tabindex="0"],#messages')).filter(a=>a.getClientRects().length),i=r[0],n=r.at(-1);(document.activeElement===t||document.activeElement===(e.shiftKey?i:n))&&(e.preventDefault(),(e.shiftKey?n:i)?.focus())});function cw(e){let t=ot(".chat-context"),r=e.room.game;if(!t)return;let i=r?.phase,n=e.room.status==="playing"&&(Cs(e)?.can||i==="vote"&&e.privateView.alive!==!1&&!e.privateView.voted||i==="select"&&r.captainId===e.me||i==="mission"&&r.selectedIds.includes(e.me)&&!e.privateView.missionSubmitted||i==="turn"&&r.actorId===e.me||i==="aim"&&r.actorId===e.me||(i==="keep"||i==="disclose")&&r.keeperId===e.me||i==="duel");if(t.hidden=!n,!n)return;let a={vote:"轮到你投票",select:"你是队长，请选队",mission:"轮到你出牌",turn:"轮到你行动",aim:"请确认指向",keep:"请选择保留的装备",disclose:"请选择要公开的底牌",duel:"开枪后等待表态"},s=Cs(e)?.can?sf:a[i];t.dataset.phase!==i&&(t.dataset.phase=i,t.innerHTML=ce("flag",16)+"<span>"+s+"</span>回桌"+ce("right",15))}function wn(){Qe={mode:"",player:"",slot:null,own:null,players:[],early:!1}}function j2(){let e=Ie.querySelector("[data-side-clock]");if(!e)return;let t=Math.max(0,Math.ceil((Us-performance.now())/1e3)),r=t?t+" 秒":"结算中";e.textContent!==r&&(e.textContent=r),e.parentElement.classList.toggle("urgent",t<6)}function Bf(){clearInterval(tu);let e=ot("[data-until]");if(!e){ru="";return}let t=Math.max(0,le.privateView?.remainingMs??Number(e.dataset.until)-Date.now()),r=le.room.game.gameId+":"+e.dataset.until,i=performance.now()+t;Us=r===ru?Math.min(Us,i):i,ru=r;let n=ot(".deadline-line"),a=e.closest(".center-mark");function s(){let o=Math.max(0,Math.ceil((Us-performance.now())/1e3)),l=o?o+" 秒":"结算中";if(e.textContent!==l&&(e.textContent=l),Ie.open&&j2(),n){let c=Math.min(1,Math.max(0,(Us-performance.now())/24e3));n.style.setProperty("--left",c),a?.style.setProperty("--life",c),a?.classList.toggle("urgent",o<6),n.classList.toggle("last",o<6)}(!o||!e.isConnected)&&clearInterval(tu)}s(),Us>performance.now()&&(tu=setInterval(s,200))}var di=!1;function uw(e,t){let r=new Map;for(let i of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let n=i.dataset.piece;r.has(n)||r.set(n,[]),r.get(n).push(i)}if(e.innerHTML=t,!!r.size)for(let i of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let n=r.get(i.dataset.piece)?.shift();n&&n.dataset.side===i.dataset.side&&n.dataset.pose===i.dataset.pose&&i.replaceWith(n)}}function Dr(e=!1,t={}){let r=ot("#game-area"),{room:i,me:n}=le,a=i.game,s=di;hi.score(i),di=!1;let o=r.contains(document.activeElement)?document.activeElement.dataset:null,l=t2(le,Qe,qi);if(r.source===l){nu(s);return}let c=new Set([...r.querySelectorAll(".crew-seat i")].map(f=>f.textContent));r.source=l,uw(r,l),nu(s);let h=r.querySelector(".actions .ack");if(!Sr.matches&&!document.hidden&&!Ie.open&&(t.received&&h?.classList.add("received"),t.seal&&r.querySelector('.stamp[data-i="'+t.seal+'"]')?.classList.add("sealed-now"),t.runoff&&r.querySelector(".scene-keys")?.classList.add("runoff"),a?.phase==="select"&&a.captainId===n&&Qe.players.length))for(let f of r.querySelectorAll(".crew-seat"))c.has(f.querySelector("i").textContent)||f.classList.add("joined");Xi(),Bf(),e&&!yn&&i.status!=="settled"&&r.firstElementChild.classList.add("arrive"),o?.act&&[...r.querySelectorAll("button")].find(p=>p.dataset.act===o.act&&p.dataset.id===o.id&&p.dataset.i===o.i)?.focus({preventScroll:!0})}function q2(e){try{return dw(e),!0}catch(t){return console.error("Table view could not be rendered:",t.name),Ie.close(),Ie.replaceChildren(),Oe="",le=null,ur=e.token,hr("seat",ur,"sessionStorage"),Vr.innerHTML='<main class="lobby"><h2>桌面暂时无法显示</h2>'+ie("retry","重新载入本桌","primary")+ie("home","返回大厅","secondary")+"</main>",!1}}function hw(e,t){let r=e.room.game;return r?r.phase==="duel"||r.currentSpeakerId===e.me&&t?.currentSpeakerId!==e.me||r.phaseId!==t?.phaseId&&(["vote","mission","speech","assassination"].includes(r.phase)||r.actorId===e.me||r.keeperId===e.me||r.captainId===e.me):!1}function dw(e){if(le&&(e.token!==le.token||e.version<le.version))return;if(le&&e.version===le.version){e.room.game?.duel&&(le=e,Bf());return}let t=le,r=e.room.game,i=t?.room.game,n=e.room.settings.gameType;if(n==="cipher"&&r&&r.variant!=="harbour-1"){Sn(),Gt(st?"规则版本已更新，请刷新后再试。":"本机服务仍在使用旧规则，请从新版启动器进入。");return}let a=!le||i?.gameId!==r?.gameId,s=a&&!di,o=a||r?.phaseId!==i?.phaseId,l=n==="cipher"&&r,c=e.room.status==="settled";(a||!c)&&(qi=null,clearTimeout(iu)),c&&!a&&!di&&!Sr.matches&&!document.hidden&&t.room.status==="playing"&&(qi=kg(t,e),qi&&(iu=setTimeout(O2,2500))),le=e,(!ur||ur!==e.token)&&(ur=e.token,hr("seat",ur,"sessionStorage")),a&&(hr("preset",rf(e.room.settings),"sessionStorage"),Pt(),au="",bn(!1),document.title=Tt[n].name+" · 圆桌密令",Uo(n),Wn="012",Vi=null,Hs.stop(),Ff(),Vr.innerHTML=r2(e,Hi));let h=l&&r.phase==="duel"&&(!i?.duel||i.duel.to!==r.duel.to||a);if((h||c&&(a||t?.room.status!=="settled"))&&(bn(!1),Oe&&Oe!=="leave"&&Pt(),h&&ot("#alerts").replaceChildren()),l&&!e.privateView?.actions?.lock&&(Wn="012",Vi=null),r?.phase==="vote"&&e.privateView?.voted&&!Qe.early&&(Qe.players=[],Qe.approved=null,delete Qe.ballot),i?.duel&&r&&!r.duel&&!c&&Ie.open&&Ie.querySelector("[data-side-clock]")){let y=!Mn&&["move","equipment"].includes(Oe);Pt(),y&&Gt("开枪已结算，未提交的操作已收起")}if(Oe==="peek"&&o&&Df(),(Oe==="world"||Oe==="seat")&&hw(e,i)&&Pt(),o){wn();let y=Sa&&l&&Sa.gameId===r.gameId&&!h&&!r.duel&&e.privateView.alive&&!c;if((["assassinate","replace","seat","equipment-cover"].includes(Oe)||Oe==="move"&&!y||c)&&Pt(),l&&!y&&["equipment","notes"].includes(Oe)&&(e.privateView.alive!==t?.privateView.alive||i?.duel||h?Pt():Oe==="equipment"?I2(t.privateView,e.privateView)||Ve("equipment",Po(e)):e.privateView.actions.keep?Ve("equipment",Po(e,!0)):JSON.stringify(e.privateView.notes)!==JSON.stringify(t.privateView.notes)&&Ve("notes",Wc(e))),c)lw(e),di||kt("done"),!qi&&!Sr.matches&&ew(innerWidth*.42,innerHeight*.36,24);else if(l&&!a){let M=!di&&R2(i,r,e.me);M&&kt(M)}else if(!di&&(a||r?.phase!==i?.phase||r?.actorId!==i?.actorId)){let M=a?"open":"phase";!a&&r?.phase==="mission_result"?M=r.lastMission.success?"crest":"dim":!a&&r?.phase==="vote_result"?M=r.lastVote.approved?"crest":"dim":!a&&r?.phase==="round_result"&&(M=r.lastVote.tied?"phase":"dim"),kt(M)}}else!di&&r?.phase==="speaking"&&r.currentSpeakerId===e.me&&i?.currentSpeakerId!==e.me&&kt("phase");let f=mn(e),p=e.room.status==="playing",x=l?Wg(r,e.privateView):null,v=p&&(!l||x.file)?ie("private",ce("lock",16)+Hc(n),"private-action",!1,'title="点按打开，长按快速查看，松开收起"'):"",m=p&&x?.gear?ie("equipment",ce("case",16)+"装备","gear-action"):"",g=`<div class="my-seat">${br(f.avatar)}<span>${Ee(f.nickname)}<small>${f.isHost?"房主":"玩家"} · ${e.room.players.indexOf(f)+1} 号位</small></span>${v}${m}</div>`,u=ot("#personal");u.source!==g&&(u.innerHTML=g,u.source=g);let _=e.room.players.filter(y=>y.bot).length;ot("#roster").textContent=e.room.players.length+" 人"+(_?" · "+_+" 位虚拟桌友":"");let d=p&&e.privateView?.alive===!1;ot("#talk input").disabled=ot("#talk button").disabled=d,ot("#talk input").placeholder=d?"出局后仅可旁观":"说点什么…",ot('.table-bar [data-act="notes"]')?.toggleAttribute("hidden",!p||!x?.notes),Dr(a||i?.phase!==r?.phase,A2(t,e)),i2(e,ot("#messages"),ot(".chat-preview"),document.body.classList.contains("chat-open")),cw(e),p&&s&&!h&&l&&e.privateView.actions.keep?Ve("equipment-cover",e2()):p&&s&&!h?(bn(!1),Ve("private",Jr(e,!1))):p&&l&&["revealed","peek"].includes(Oe)&&JSON.stringify(t?.privateView?.files)!==JSON.stringify(e.privateView.files)?(Df(),Ve("private",Jr(e,!1))):p&&Oe==="revealed"&&o?l?Ve("revealed",Jr(e,!0)):!l&&i?.phase!==r?.phase&&Ve("revealed",Jr(e,!0)):(Oe==="log"||Oe==="round")&&fw(),p&&l&&!a&&e.privateView.roleKey!==t.privateView.roleKey&&!h&&Oe!=="leave"&&(bn(!1),Ve("private",Jr(e,!1)),Gt("你的档案发生变化，请重新确认身份")),p&&l&&Oe==="find"&&Ma&&!e.privateView.notes.some(y=>y.targetId===Ma.targetId&&y.slot===Ma.slot&&y.value===Ma.value&&y.turn===Ma.turn)&&(Pt(),Gt("底牌已变化，这条线索已移除"))}async function $s(e){return st?st.call(e):_c("/api/table",e)}function X2(){Oo=0,ot("#connection").textContent=""}function qn(e=st?1050:700){clearTimeout(If),ur&&(If=setTimeout(Hf,document.hidden?15e3:e))}function Z2(){let e=Ig(le?.room.settings||fi("preset",null,"sessionStorage"));Sn(),yt=e,Ve("expired",Pg(e))}async function Hf(){if(!ur)return;if(Ef){qn();return}Ef=!0;let e=ur,t=jn,r=Qe.ballot==="checking"?le?.room.game?.phaseId:null;try{let i=st?le?.version:void 0,n=await $s({op:"sync",token:e,version:i});if(t!==jn||e!==ur)return;(Oo||!le)&&(di=!0),X2(),document.hidden||(n.unchanged?(di=!1,le?.version===n.version&&le?.room.game?.duel&&Number.isFinite(n.remainingMs)&&(le.privateView.remainingMs=n.remainingMs,Bf())):q2(n),r&&Qe.ballot==="checking"&&n.version===le?.version&&kc(le,r)&&(Qe.ballot="retry",Dr()))}catch(i){if(t!==jn||e!==ur)return;["NO_ROOM","NO_SESSION"].includes(i.code)?Z2():(Oo++,ot("#connection").textContent="连接中断，正在重新连接…",!le&&!ot("#reconnect")&&(Vr.innerHTML='<main class="lobby" id="reconnect">'+Vf()+ie("home","返回大厅","secondary")+"</main>"))}finally{Ef=!1;let i=st?le?.room.game?.duel?600:le?.room.status==="settled"?2600:le?.room.status==="waiting"?1350:1100:650;qn(Math.min(7500,i*2**Oo))}}function Vf(){return"<h2>正在回到房间…</h2>"}async function Wi(e,t={}){if(Mn)return!1;let r=e==="create"||e==="join",i={op:e,...t};r||(i.token=ur);let n=r?JSON.stringify(i):null;i.requestId=r&&No?.signature===n&&Date.now()-No.time<115e3?No.id:nw();let a=jn;Mn=i,document.body.classList.add("busy");let s=document.activeElement;s?.setAttribute("aria-busy","true");try{r&&st&&await Of({nickname:t.nickname,avatar:t.avatar});let o=await $s(i);if(a!==jn)return!1;if(No=null,e==="leave")return Sn(),!0;X2();let l=q2(o);return qn(),l}catch(o){if(a!==jn)return!1;if(r&&o.code==="ACTIVE_ROOM"&&o.active)return Ti=o.active,Ve("resumePrompt",q1(Ti)),!1;o.code==="PROFILE_CHANGED"&&await ou();let l=typeof o.code=="string";return r&&!l&&(No={signature:n,id:i.requestId,time:Date.now()}),!r&&["NO_SESSION","NO_ROOM"].includes(o.code)?(e==="leave"?Sn():Z2(),!1):e==="leave"&&!l?(Gt("连接中断，请稍后再试"),!1):(r||qn(0),(e!=="play"||t.action!=="vote"||l&&!["TEMPORARY","NETWORK"].includes(o.code))&&Gt(l?o.message:"网络连接失败，请重试"),!1)}finally{Mn=null,s?.removeAttribute("aria-busy"),document.body.classList.remove("busy")}}function ui(e,t={}){let r=le.room.game,{phaseId:i,gameId:n}=r;if(e==="vote"){if(Mn||!kc(le,i)||["sending","checking"].includes(Qe.ballot))return Promise.resolve(!1);wn(),Qe.ballot="sending",Dr()}return Wi("play",{action:e,payload:t,phaseId:i,gameId:n}).then(a=>{!a&&e==="vote"&&kc(le,i)&&(Qe.ballot="checking",Dr(),qn(0)),a&&le?.room.game?.phaseId===i&&kt("send");let s=a&&C2(e,r,le?.room.game);return s&&!Oe&&Gt(s),a})}function fw(){let e=Oe==="round"?zc(le,B2):Oc(le);if(!e||Ie.source===e)return;let t=[...Ie.querySelectorAll("details[open]")].map(n=>n.dataset.report),r=document.activeElement?.closest("details")?.dataset.report,i=Ie.scrollTop;Ve(Oe,e),Ie.source=e;for(let n of Ie.querySelectorAll("[data-report]"))t.includes(n.dataset.report)&&(n.open=!0),n.dataset.report===r&&n.querySelector("summary")?.focus({preventScroll:!0});Ie.scrollTop=i}function pw(){if(Hi=!Hi,vf(Hi),Uo(Wt?"cipher":le?.room.settings.gameType||"lobby"),hr("sound",Hi),kt(),Oe==="tools"){Ve("tools",Qd(Hi));return}let e=ot('[data-act="sound"]'),t=document.activeElement===e;e.outerHTML=Lc(Hi),t&&ot('[data-act="sound"]')?.focus({preventScroll:!0}),Gt(Hi?"音效已开启":"音效已关闭")}function mw(){let{players:e,settings:t}=le.room,r=Object.entries(Tt).filter(([i])=>i!==t.gameType).map(([i,n])=>{let a=e.length<n.min||e.length>n.max;return ie("other",`<span class="mini-art">${bs(i)}</span><span>${n.name}<small>${n.min}–${n.max} 人${a?" · 当前人数不符":""}</small></span>${ce("right")}`,"game-row",a,'data-id="'+i+'"')}).join("");Ve("switch",`<div class="sheet"><h2 id="dialog-title">换个游戏</h2><p>保留本桌 ${e.length} 人，选好后直接开始下一局。</p>${r}</div>`)}function gw(e){let{room:t}=le,r=Do(le,Qe);if(t.settings.gameType==="cipher")return Qe.mode?kf(Qe.mode,e):Ve("seat",Qg(le,e));if(["team","vote","target"].includes(r.type)){if(Qe.players.includes(e))Qe.players=Qe.players.filter(i=>i!==e);else if(r.type==="team"){if(Qe.players.length===t.game.required){Gt("队员已选满");return}Qe.players.push(e)}else Qe.players=[e];kt("select"),Dr()}}async function vw(){if(!le){Sn();return}if(le.room.status==="settled"){await Wi("leave");return}Ve("leave",`<div class="sheet"><h2 id="dialog-title">离开房间？</h2><p>${le.room.status==="playing"?"离开后无法重返本局。有其他真人在场时，虚拟桌友会接替你。":"你的座位会被释放。"}${mn(le).isHost?"房主将自动交给下一位真人，最后一位离开后房间关闭。":""}</p>${ie("close","留在桌边","primary")}${ie("leave","确认离开","secondary")}</div>`)}function xw(){let e=ot("#talk input"),t=e.value.trim();t&&Wi("chat",{text:t}).then(r=>{r&&(e.value.trim()===t&&(e.value=""),kt("send"))})}var Df=v2({canOpen(){return Mn||document.hidden||Ie.open||le?.room.status!=="playing"||le.privateView?.actions?.lock||le.room.game?.duel?null:le.room.game.gameId},reveal(){Ve("peek",Jr(le,!0))},conceal(){Oe==="peek"&&Pt()}});document.addEventListener("click",async e=>{let t=e.target.closest("button[data-act]");if(!t||t.disabled)return;let{act:r,id:i,i:n}=t.dataset;if(r.startsWith("pf-"))return K2(r.slice(3),t.dataset);if((Mn||Fo)&&!["close","sound","dismiss-chat"].includes(r))return;let a=le?.room.settings.gameType;switch(r){case"retry":return location.reload();case"results":return O2();case"toolbox":return Ve("tools",Qd(Hi));case"camera":Ns=!Ns,hr("fixedView",Ns),nu(!1),Gt(Ns?"已固定视角":"已开启自动运镜");return;case"sound":return pw();case"models":return su="lobby",kt("open"),$i(1,0);case"browse":return Oe!=="config"?void 0:(su="config",kt("open"),$i(Number(n),0));case"compare":return Oe!=="models"||ji>3?void 0:(H2=n==="1",kt("select"),$i(ji,wa));case"section":return kt("select"),$i(Number(n),0);case"pickModel":return kt("select"),$i(ji,Number(n));case"adopt":{let s=cs(ji,wa);if(Oe!=="models"||s<0||Number(n)!==s)return;let o=Rt.nickname===oi[Rt.avatar]?oi[s]:Rt.nickname;return Bo(async()=>{await Of({nickname:o,avatar:s}),Vs(),kt("open"),Oe==="models"&&$i(ji,wa)})}case"homePiece":{let s=Ie.querySelector("[data-act=spinPiece]");return hi.pieces.auto(!1),s&&(s.setAttribute("aria-pressed","false"),s.querySelector("span").textContent="自动旋转"),hi.pieces.turn()}case"spinPiece":{let s=hi.pieces.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"togglePrint":{V2(t,!t.closest(".role-window").classList.contains("original")),Xi();return}case"curtain":{let s=y2(le?.room,le?.messages||[],Number(n));if(!s)return;kt("select"),Ve("curtain",s),Ie.scrollTop=0;return}case"world":return Oe==="config"&&(yt.expanded=!!Ie.querySelector("details")?.open),Object.hasOwn(Tt,i)?(kt("open"),Ve("world",ko(i,!!le,Sr.matches,Ds(le?.room)?.caption,!0,le?0:yt.count))):void 0;case"showIsland":case"showTable":return Oe!=="world"?void 0:(Uf(),Ve("world",ko(a||yt.id,!!le,Sr.matches,Ds(le?.room)?.caption,r==="showTable",le?0:yt.count)));case"rotate":{let s=Ie.querySelector(".observatory")?.dataset.id;if(!s)return;let o=Number(t.dataset.dir);return o?hi.spin(s,o*Math.PI/4):(Uf(),hi.reset(s)),kt("select")}case"autoOrbit":{let s=hi.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"close":return zf();case"manual":return Y2();case"exitManual":return hr("paper-open",null,"sessionStorage"),Wt=null,Gi=[],Sn(),Ve("config",fn(yt,Rt),!0);case"library":return au=Oe,Ve("library",g2());case"move":return kf(t.dataset.command);case"equipment":return Ve("equipment",Po(le));case"notes":return Ve("notes",Wc(le));case"checkSeat":return kf("inspect",i);case"sameAim":return ui("aim",{targetId:le.room.game.seats.find(s=>s.id===le.me).markId});case"sortFile":{let s=Number(n);if(Vi==null)Vi=s;else{let o=[...Wn];[o[s],o[Vi]]=[o[Vi],o[s]],Wn=o.join(""),Vi=null}return Ve("revealed",Jr(le,!0,Wn,Vi))}case"lock":return Pt(),ui("lock",{order:Wn});case"keep":return Oe==="equipment"&&le.privateView.actions.keep?.some(s=>s.item===i)?J2("keep",{item:i},t):void 0;case"pickFile":return _w(t);case"cancelMove":return Pt(),wn(),Dr();case"commit":return yw();case"choose":return kt("step"),N2(i);case"instructions":return Pf(i,"lobby");case"history":return Af([null]);case"older":return zo?Af([...ks,zo]):void 0;case"newer":return ks.length>1?Af(ks.slice(0,-1)):void 0;case"profile":case"editCard":return G2();case"archive":return $2();case"resume":return ow();case"restoreBook":return Ve("restoreBook",G1(!!ti));case"useBook":{if(Oe!=="confirmBook"||!Os||!st)return;++zs;let s=Os;try{st.use(s.key)}catch(o){return Gt(o.message)}Gs(s.profile),ks=[null],zo=null,Sn(),Ti=s.active,Vs(),Gt("已恢复名片和对局记录");return}case"copyBook":{if(Oe!=="archive"||!ti||!st?.key())return;try{await navigator.clipboard.writeText(st.key()),Gt("存档码已复制。请妥善保存，不要转发。")}catch{Gt("请点「显示存档码」后手动复制。")}return}case"revealBook":{if(Oe!=="archive"||!ti||!st?.key())return;let s=ot("#backup-value"),o=s.parentElement.hidden;s.parentElement.hidden=!o,t.setAttribute("aria-pressed",String(o)),t.innerHTML=ce("eye",16)+(o?"隐藏存档码":"显示存档码"),s.value=o?st.key():"",o?(s.select(),Bs.arm()):Bs.disarm();return}case"bookOptions":return Ve("bookOptions",W1());case"erasePrompt":return Ve("eraseBook",j1());case"forgetBook":st&&Oe==="bookOptions"&&(W2(),Gt("已在本机退出，原云存档仍保留。"));return;case"avatarGroup":return Oe!=="profile"||t.getAttribute("aria-pressed")==="true"?void 0:(Ie.querySelectorAll(".look-tab").forEach(s=>s.setAttribute("aria-pressed",s===t)),ot("#looks").innerHTML=af(Fs.avatar,n==="1"),kt("select"));case"avatar":{if(Oe!=="profile"||!xo(Number(n)))return;let s=ot("#nickname");return s.value===oi[Fs.avatar]&&(s.value=oi[n]),Fs.avatar=Number(n),ot("#pawn-choice").innerHTML=nf(Fs.avatar),Xi(),Ie.querySelectorAll(".avatar-option").forEach(o=>o.setAttribute("aria-pressed",o===t)),kt()}case"restoreTable":return Oe==="expired"&&yt?Ve("config",fn(yt,Rt),!0):void 0;case"join":return Ve("join",Pc(Rt,"",!!st));case"rules":return Pf(a||yt.id,a?"game":"config");case"rulesBack":return Ho==="game"?Pt():Ho==="config"?Ve("config",fn(yt,Rt),!0):N2(i);case"speechMode":{if(Oe!=="config"||yt.id==="cipher")return;yt.options.free=i==="free";for(let s of Ie.querySelectorAll(".speech-options button"))s.setAttribute("aria-pressed",String(s===t));return kt("select")}case"setCount":{if(Oe!=="config")return;let{min:s,max:o}=Tt[yt.id],l=Number(n);return!Number.isInteger(l)||l<s||l>o||l===yt.count?void 0:(yt.count=l,yt.expanded=!!Ie.querySelector("details")?.open,Ve("config",fn(yt,Rt),!0),kt("select"))}case"quick":case"create":{let{id:s,count:o}=yt,l=tf(yt);await Wi("create",{gameType:s,count:o,settings:l,...Rt,quick:r==="quick"});return}case"invite":{let s=["127.0.0.1","localhost","[::1]"].includes(location.hostname),o=Vd(location.href,le.code,st?a:null);return Ve("invite",`<div class="sheet"><h2 id="dialog-title">邀请同桌</h2>
        <p>${st?"朋友可在微信输入房间号，也可以通过链接在网页入座。":s?"当前是本机试玩。可在新标签页打开链接，模拟另一位玩家。若要用多部手机，请用局域网入口开桌。":"把链接分享给同一网络的朋友。打开后只需确认昵称，就能入座。"}</p>
        <label for="invite-link">房间号　${le.code}</label>
        <input class="field" id="invite-link" value="${Ee(o)}" readonly>
        ${ie("copy-link",ce("copy")+"复制邀请链接","primary")}
        ${st&&navigator.share?ie("sendInvite","系统分享","secondary"):""}</div>`)}case"sendInvite":{if(!st||Oe!=="invite"||!navigator.share||!le)return;try{await navigator.share({title:Tt[a].name+" · 圆桌密令",text:"一起玩"+Tt[a].name+" · 房间号 "+le.code,url:Vd(location.href,le.code,a)})}catch(s){s.name!=="AbortError"&&Gt("可改用复制邀请链接")}return}case"copy-link":{let s=ot("#invite-link");s.focus(),s.select();try{await navigator.clipboard.writeText(s.value),Gt("已复制邀请链接")}catch{Gt("链接已选中，可长按或用快捷键复制")}return}case"copy":try{await navigator.clipboard.writeText(le.code),Gt("已复制房间号 "+le.code)}catch{Gt("在相同网页输入房间号 "+le.code)}return;case"exit":case"home":return vw();case"addBot":case"start":case"leave":case"rematch":return Wi(r);case"ready":return Wi("ready",{ready:!mn(le).ready});case"replacePrompt":{let s=le.room.players.find(l=>l.id===i&&l.disconnected);if(!s)return;let o=le.room.status==="waiting";return Ve("replace",`<div class="sheet"><h2 id="dialog-title">${o?"移出":"替换"}离线玩家？</h2>
        <p>${Ee(s.nickname)} 已超过 90 秒未连接。${o?"移出后座位将空出。":"将由虚拟桌友接手，原玩家无法再回到本局。"}${s.isHost?"你将成为新房主。":""}此操作无法撤销。</p>
        ${ie("replace",o?"确认移出":"确认替换","danger",!1,'data-id="'+i+'"')}${ie("close","再等等","secondary")}</div>`)}case"replace":return Pt(),Wi("replace",{targetId:i,gameId:le.room.game?.gameId||""});case"removeBot":return Wi("removeBot",{targetId:i});case"switch":return mw();case"other":return Wi("rematch",{gameType:i});case"log":return Ie.source=Oc(le),Ve("log",Ie.source);case"round":{let s=zc(le,Number(n));if(!s)return;B2=Number(n),Ie.source=s,kt("select"),Ve("round",s),Ie.scrollTop=0;return}case"discussion":return bn(!0);case"dismiss-chat":return bn(!1);case"private":return Ve("private",Jr(le,!1));case"reveal":return Vi=null,kt("open"),Ve("revealed",Jr(le,!0,Wn));case"early":return Pt(),Qe.early=!0,Qe.players=[],Dr();case"cancelEarly":return wn(),Dr();case"guestInfo":{let s=n2(le,i);s&&Ve("seat",s);return}case"seat":return gw(i);case"vote":return ui("vote",{targetId:Qe.players[0]});case"clearTeam":return Do(le,Qe).type!=="team"?void 0:(Qe.players=[],kt("select"),Dr(),ot(".seat.selectable")?.focus({preventScroll:!0}));case"team":return ui("selectTeam",{selectedIds:Qe.players});case"approve":case"reject":{let s=r==="approve";return Qe.approved=Qe.approved===s?null:s,kt("select"),Dr()}case"submitVote":return typeof Qe.approved=="boolean"&&ui("vote",{approved:Qe.approved});case"undoSpeech":case"endTalk":return ui(r,{});case"success":case"sabotage":return ui("mission",{success:r==="success"});case"target":{let s=le.room.players.find(o=>o.id===Qe.players[0]);return s?Ve("assassinate",`<div class="sheet"><h2 id="dialog-title">确认刺杀${Ee(s.nickname)}？</h2><p>猜错则好人获胜。确认后本局立即结束，无法撤销。</p>
        ${ie("assassinate","确认刺杀","danger")}${ie("close","重新选择","secondary")}</div>`):void 0}case"assassinate":return Pt(),ui("assassinate",{targetId:Qe.players[0],early:Qe.early});case"speak":return Cs(le)?.can&&ui(a==="undercover"?"finishSpeech":"speechDone",{})}});document.addEventListener("input",e=>{if(e.target.id==="confirm-erase"&&(ot("#erase-book .danger").disabled=e.target.value!=="删除"),e.target.id==="find-item"){let t=new Set(f2(e.target.value).map(i=>i[1])),r=Array.from(Ie.querySelectorAll("details"));r.forEach(i=>{i.hidden=!t.has(i.dataset.item)}),ot("#match-count").textContent=t.size+" / "+r.length,Ie.querySelector(".no-hits").hidden=t.size>0}e.target.id==="room-number"&&(e.target.value=e.target.value.replace(/\D/g,"").slice(0,6),ot("#join .primary").disabled=e.target.value.length!==6)});document.addEventListener("change",e=>{Oe==="config"&&e.target.dataset.opt&&(yt.options[e.target.dataset.opt]=e.target.checked,Ie.querySelector(".lineup").innerHTML=ef(yt),kt("select"))});document.addEventListener("submit",async e=>{if(e.preventDefault(),Mn||Fo)return;let t=e.target;if(t.id==="restore-book"&&st&&Oe==="restoreBook")return Bo(async()=>{let n=await st.preview(t.elements.pass.value);Oe!=="restoreBook"||!t.isConnected||document.hidden||(Os=n,Ve("confirmBook",$1(n.profile)))});if(t.id==="erase-book"&&st&&Oe==="eraseBook"&&t.elements.confirm.value==="删除")return Bo(async()=>{await $s({op:"erase",confirm:"erase-my-archive"}),W2(),Gt("你的云存档已删除")});if(t.id==="talk")return xw();if(t.id==="seat-name")return K2("name",{value:t.elements.nickname.value});let r=t.elements.nickname?.value.trim();if(!r||!r.replace(/[<>]/g,"").trim())return Gt("请输入昵称");let i={nickname:r.replace(/[<>]/g,"").trim(),avatar:t.id==="join"?Rt.avatar:Fs.avatar};if(t.id==="join"){if(!await Wi("join",{...i,code:t.elements.code.value}))return;history.replaceState(null,"",F2)}if(t.id==="join"&&!st&&Gs(i),t.id==="profile")return Bo(async()=>{await Of(i),t.isConnected&&Pt(),Vs(),Gt(st?"名片已保存到云端":"名片已更新")})});function Uf(){hi.auto(!1);let e=Ie.querySelector(".auto-orbit");e&&(e.setAttribute("aria-pressed","false"),e.querySelector("span").textContent="自动旋转")}Sr.addEventListener?.("change",()=>{if(Sr.matches&&Uf(),le&&nu(!0),Oe==="models"&&$i(ji,wa),Oe==="world"){let e=le?.room.settings.gameType||yt.id,t=!!Ie.querySelector(".complete-board");Ve("world",ko(e,!!le,Sr.matches,Ds(le?.room)?.caption,t,le?0:yt.count))}});document.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){if(Oe==="models"){e.preventDefault();let t=Ps[ji].items.length;$i(ji,(wa+t+(e.key==="ArrowLeft"?-1:1))%t);return}if(Oe==="curtain"){e.preventDefault(),Ie.querySelectorAll("[data-act=curtain]")[e.key==="ArrowLeft"?0:1]?.click();return}Oe==="world"&&(e.preventDefault(),hi.spin(Ie.querySelector(".observatory").dataset.id,(e.key==="ArrowLeft"?-1:1)*Math.PI/5))}});document.addEventListener("visibilitychange",()=>{document.hidden?(di=!!ur,Oe==="seat"&&Pt(),qn()):ur&&qn(0)});window.addEventListener("online",()=>{ur?qn(0):Wt||ou()});window.addEventListener("storage",e=>{st&&(e.key===st.storageName||e.key===null)&&(hr("seat",null,"sessionStorage"),hr("profile",null),hr("revision",null),location.reload())});document.addEventListener("keydown",e=>{e.key==="Escape"&&!Ie.open&&bn(!1)});if(ur)Vr.innerHTML='<main class="lobby">'+Vf()+"</main>",Hf();else{Sn();let e=new URL(location.href).searchParams,t=e.get("room"),r=fi("paper-open",null,"sessionStorage");if(/^\d{6}$/.test(t||""))Ve("join",Pc(Rt,t,!!st));else if(e.get("view")==="join")Ve("join",Pc(Rt,"",!!st));else if(e.get("view")==="court")$i(1,0);else if(e.get("view")==="models")$i(lr(Rt.avatar).chapter,lr(Rt.avatar).index);else if(Object.hasOwn(Tt,e.get("table")||"")){let i=e.get("table"),n=Tt[i],a=Number(e.get("count")),s=Number.isInteger(a)&&a>=n.min&&a<=n.max?a:5;yt=Ic(i,s),Ve("world",ko(i,!1,Sr.matches,"",!0,s))}else Number.isInteger(r)&&r>=4&&r<=8&&(yt=Ic("cipher",r),Y2());Wt||ou()}function Y2(e=!1){Pt();let t=yt.count,r=fi("assistant."+t,fi("assistant",null,"sessionStorage"),"sessionStorage");Wt=!e&&r?.count===t&&r.players?.length===t?r:yf(t),hr("paper-open",t,"sessionStorage");let i=fi("undo."+t,[],"sessionStorage");Gi=Array.isArray(i)&&!e?i.filter(n=>n?.count===t&&n.players?.length===t).slice(-50):[],Hs.stop(),Uo("cipher"),document.title="实体桌助手 · 无间风云",Vr.innerHTML=bf(Wt,Gi.length>0),Xi()}function K2(e,{i:t,value:r}){if(Wt){if(e==="edit")return Qc=Number(t),Ve("manualSeat",Mf(Wt,Qc));if(e==="reset")return Ve("reset",`<div class="sheet"><h2 id="dialog-title">重新摆桌？</h2><p>将重置本桌公开标记，保留称呼。可撤销上一步。</p>
      ${ie("pf-new","确认重置","primary")}${ie("close","取消","secondary")}</div>`);if(e==="undo"){if(!Gi.length)return;Wt=Gi.pop()}else{let i=e==="new"?yf(Wt.count):m2(Wt,e,Qc,r);if(i===Wt)return;e==="new"&&(i.players.forEach((n,a)=>{n.name=Wt.players[a].name}),Pt()),Gi.push(Wt),Gi.length>50&&Gi.shift(),Wt=i}hr("assistant."+Wt.count,Wt,"sessionStorage"),hr("undo."+Wt.count,Gi,"sessionStorage"),Vr.innerHTML=bf(Wt,!!Gi.length),Xi(),(e==="give"||e==="name"||e==="coffee")&&Pt(),Oe==="manualSeat"&&Ve("manualSeat",Mf(Wt,Qc)),kt(e==="next"?"phase":"select")}}function kf(e,t=""){let r=le?.privateView?.actions?.[e];if(!r?.length)return Pt(),Gt("当前行动已更新，请重新选择");if(e==="pass")return ui("pass");if(e==="fire"&&(t=r[0].targetId),!(t&&!r.some(i=>i.targetId===t))){if(Pt(),wn(),Qe.mode=e,Qe.player=t,!t&&r.some(i=>i.targetId)){Dr();return}Ve("move",$c(le,Qe).html)}}function _w(e){if(Oe!=="move"||e.disabled)return;let{key:t,i:r}=e.dataset,i=Number(r);if(!["own","slot","recipient"].includes(t)||Qe[t]===i)return;Bs.arm(),Qe[t]=i;let{ready:n,message:a}=$c(le,Qe);for(let o of Ie.querySelectorAll('[data-act="pickFile"]')){let l=Qe[o.dataset.key]===Number(o.dataset.i);o.setAttribute("aria-pressed",String(l)),o.classList.toggle("chosen",l)}let s=Ie.querySelector("[data-cost]");s&&(s.textContent=a),Ie.querySelector('[data-act="commit"]').disabled=!n}async function J2(e,t,r){let i=Tf(e,t),n=le.room.game,a=Sa={gameId:n.gameId},s=r?.closest(".kit-list>div"),o=r||Ie.querySelector('[data-act="commit"]'),l=o.textContent;o.textContent=i==="kept"?"正在收好…":i==="equipment"?"正在领取…":"正在查验…",s?.classList.add("keeping"),Ie.classList.add("submitting");let c=await ui(e,t);if(a!==Sa)return;Sa=null,o.textContent=l,Ie.classList.remove("submitting"),s?.classList.remove("keeping");let h=le?.room.game;if(document.hidden||h?.gameId!==n.gameId||h.duel||le.room.status!=="playing"||!le.privateView.alive){Pt();return}if(!c){n.phaseId!==h.phaseId&&Pt();return}if(wn(),Dr(),i==="notes")return Ve("notes",Wc(le));if(i==="find"){let f=L2(le,t);if(f)return Ma=f,Ve("find",Jg(le,f))}else if(i==="equipment")return Ve("equipment",Po(le,!0));if(Pt(),i==="kept"&&le.privateView.hand[0]?.id===t.item&&!Sr.matches){let f=ot(".my-seat .gear-action");f?.classList.add("stowed"),f?.addEventListener("animationend",()=>f.classList.remove("stowed"),{once:!0})}}async function yw(){if(Oe!=="move")return;let{ready:e}=$c(le,Qe);if(!e)return;let t=Qe.mode,r=le.room.game.gameId;if(Tf(t,e))return J2(t,e);Pt(),wn(),Dr(),!(!await ui(t,e)||le?.room.game?.gameId!==r||le.room.status!=="playing"||le.room.game.duel||document.hidden)&&(e.item==="split"||e.item==="swap")&&Ve("private",Jr(le,!1))}
