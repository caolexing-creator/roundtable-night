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
*/var J2=0,Gf=1,Q2=2,Zp=1,Gh=2,tn=3,Nn=0,vr=1,Zt=2,Pn=0,Dn=1,$r=2,$f=3,Wf=4,ev=5,ia=100,tv=101,rv=102,iv=103,nv=104,av=200,sv=201,ov=202,lv=203,Ku=204,Ju=205,cv=206,uv=207,hv=208,dv=209,fv=210,pv=211,mv=212,gv=213,vv=214,Qu=0,eh=1,th=2,Qa=3,rh=4,ih=5,nh=6,ah=7,$h=0,xv=1,_v=2,Un=0,yv=1,bv=2,Mv=3,Sv=4,wv=5,Tv=6,Ev=7,Yp=300,es=301,ts=302,sh=303,oh=304,Nl=306,lh=1e3,aa=1001,ch=1002,Kr=1003,Av=1004,Yo=1005,ai=1006,mu=1007,sa=1008,Ri=1009,Kp=1010,Jp=1011,so=1012,Wh=1013,an=1014,rn=1015,ho=1016,jh=1017,qh=1018,oo=1020,Qp=35902,em=35899,tm=1021,rm=1022,vi=1023,lo=1026,co=1027,im=1028,Xh=1029,nm=1030,Zh=1031,Yh=1033,Sl=33776,wl=33777,Tl=33778,El=33779,uh=35840,hh=35841,dh=35842,fh=35843,ph=36196,mh=37492,gh=37496,vh=37808,xh=37809,_h=37810,yh=37811,bh=37812,Mh=37813,Sh=37814,wh=37815,Th=37816,Eh=37817,Ah=37818,Ch=37819,Rh=37820,Lh=37821,Ih=36492,Ph=36494,Dh=36495,Uh=36283,kh=36284,Nh=36285,Fh=36286,Ll=2300,zh=2301,gu=2302,jf=2400,qf=2401,Xf=2402,Cv=3200,Rv=3201,am=0,Lv=1,In="",lr="srgb",rs="srgb-linear",Il="linear",zt="srgb",Ra=7680,Zf=519,Iv=512,Pv=513,Dv=514,sm=515,Uv=516,kv=517,Nv=518,Fv=519,Oh=35044,on=35048,Yf="300 es",Ci=2e3,Pl=2001,ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let i=r[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let i=r.slice(0);for(let n=0,a=i.length;n<a;n++)i[n].call(this,e);e.target=null}}},Ir=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vu=Math.PI/180,Bh=180/Math.PI;function kn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ir[e&255]+Ir[e>>8&255]+Ir[e>>16&255]+Ir[e>>24&255]+"-"+Ir[t&255]+Ir[t>>8&255]+"-"+Ir[t>>16&15|64]+Ir[t>>24&255]+"-"+Ir[r&63|128]+Ir[r>>8&255]+"-"+Ir[r>>16&255]+Ir[r>>24&255]+Ir[i&255]+Ir[i>>8&255]+Ir[i>>16&255]+Ir[i>>24&255]).toLowerCase()}function St(e,t,r){return Math.max(t,Math.min(r,e))}function zv(e,t){return(e%t+t)%t}function xu(e,t,r){return(1-r)*e+r*t}function Ai(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Ot(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var ct=class om{constructor(t=0,r=0){om.prototype.isVector2=!0,this.x=t,this.y=r}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,r){return this.x=t,this.y=r,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let r=this.x,i=this.y,n=t.elements;return this.x=n[0]*r+n[3]*i+n[6],this.y=n[1]*r+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,r){return this.x=St(this.x,t.x,r.x),this.y=St(this.y,t.y,r.y),this}clampScalar(t,r){return this.x=St(this.x,t,r),this.y=St(this.y,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(St(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y;return r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this}rotateAround(t,r){let i=Math.cos(r),n=Math.sin(r),a=this.x-t.x,s=this.y-t.y;return this.x=a*i-s*n+t.x,this.y=a*n+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xi=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,n,a,s){let o=r[i+0],l=r[i+1],c=r[i+2],h=r[i+3],p=n[a+0],f=n[a+1],x=n[a+2],v=n[a+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(s===1){e[t+0]=p,e[t+1]=f,e[t+2]=x,e[t+3]=v;return}if(h!==v||o!==p||l!==f||c!==x){let g=1-s,m=o*p+l*f+c*x+h*v,u=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let y=Math.sqrt(_),M=Math.atan2(y,m*u);g=Math.sin(g*M)/y,s=Math.sin(s*M)/y}let d=s*u;if(o=o*g+p*d,l=l*g+f*d,c=c*g+x*d,h=h*g+v*d,g===1-s){let y=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=y,l*=y,c*=y,h*=y}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,r,i,n,a){let s=r[i],o=r[i+1],l=r[i+2],c=r[i+3],h=n[a],p=n[a+1],f=n[a+2],x=n[a+3];return e[t]=s*x+c*h+o*f-l*p,e[t+1]=o*x+c*p+l*h-s*f,e[t+2]=l*x+c*f+s*p-o*h,e[t+3]=c*x-s*h-o*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,n=e._z,a=e._order,s=Math.cos,o=Math.sin,l=s(r/2),c=s(i/2),h=s(n/2),p=o(r/2),f=o(i/2),x=o(n/2);switch(a){case"XYZ":this._x=p*c*h+l*f*x,this._y=l*f*h-p*c*x,this._z=l*c*x+p*f*h,this._w=l*c*h-p*f*x;break;case"YXZ":this._x=p*c*h+l*f*x,this._y=l*f*h-p*c*x,this._z=l*c*x-p*f*h,this._w=l*c*h+p*f*x;break;case"ZXY":this._x=p*c*h-l*f*x,this._y=l*f*h+p*c*x,this._z=l*c*x+p*f*h,this._w=l*c*h-p*f*x;break;case"ZYX":this._x=p*c*h-l*f*x,this._y=l*f*h+p*c*x,this._z=l*c*x-p*f*h,this._w=l*c*h+p*f*x;break;case"YZX":this._x=p*c*h+l*f*x,this._y=l*f*h+p*c*x,this._z=l*c*x-p*f*h,this._w=l*c*h-p*f*x;break;case"XZY":this._x=p*c*h-l*f*x,this._y=l*f*h-p*c*x,this._z=l*c*x+p*f*h,this._w=l*c*h+p*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],n=t[8],a=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],p=r+s+h;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(c-o)*f,this._y=(n-l)*f,this._z=(a-i)*f}else if(r>s&&r>h){let f=2*Math.sqrt(1+r-s-h);this._w=(c-o)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(n+l)/f}else if(s>h){let f=2*Math.sqrt(1+s-r-h);this._w=(n-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(o+c)/f}else{let f=2*Math.sqrt(1+h-r-s);this._w=(a-i)/f,this._x=(n+l)/f,this._y=(o+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,n=e._z,a=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=r*c+a*s+i*l-n*o,this._y=i*c+a*o+n*s-r*l,this._z=n*c+a*l+r*o-i*s,this._w=a*c-r*s-i*o-n*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let r=this._x,i=this._y,n=this._z,a=this._w,s=a*e._w+r*e._x+i*e._y+n*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=r,this._y=i,this._z=n,this;let o=1-s*s;if(o<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*r+t*this._x,this._y=f*i+t*this._y,this._z=f*n+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,s),h=Math.sin((1-t)*c)/l,p=Math.sin(t*c)/l;return this._w=a*h+this._w*p,this._x=r*h+this._x*p,this._y=i*h+this._y*p,this._z=n*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),n=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class lm{constructor(t=0,r=0,i=0){lm.prototype.isVector3=!0,this.x=t,this.y=r,this.z=i}set(t,r,i){return i===void 0&&(i=this.z),this.x=t,this.y=r,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,r){return this.x=t.x*r.x,this.y=t.y*r.y,this.z=t.z*r.z,this}applyEuler(t){return this.applyQuaternion(Kf.setFromEuler(t))}applyAxisAngle(t,r){return this.applyQuaternion(Kf.setFromAxisAngle(t,r))}applyMatrix3(t){let r=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*r+a[3]*i+a[6]*n,this.y=a[1]*r+a[4]*i+a[7]*n,this.z=a[2]*r+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let r=this.x,i=this.y,n=this.z,a=t.elements,s=1/(a[3]*r+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*r+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*r+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*r+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(t){let r=this.x,i=this.y,n=this.z,a=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*n-o*i),h=2*(o*r-a*n),p=2*(a*i-s*r);return this.x=r+l*c+s*p-o*h,this.y=i+l*h+o*c-a*p,this.z=n+l*p+a*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let r=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*r+a[4]*i+a[8]*n,this.y=a[1]*r+a[5]*i+a[9]*n,this.z=a[2]*r+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,r){return this.x=St(this.x,t.x,r.x),this.y=St(this.y,t.y,r.y),this.z=St(this.z,t.z,r.z),this}clampScalar(t,r){return this.x=St(this.x,t,r),this.y=St(this.y,t,r),this.z=St(this.z,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,r){let i=t.x,n=t.y,a=t.z,s=r.x,o=r.y,l=r.z;return this.x=n*l-a*o,this.y=a*s-i*l,this.z=i*o-n*s,this}projectOnVector(t){let r=t.lengthSq();if(r===0)return this.set(0,0,0);let i=t.dot(this)/r;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return _u.copy(this).projectOnVector(t),this.sub(_u)}reflect(t){return this.sub(_u.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(St(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return r*r+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,r,i){let n=Math.sin(r)*t;return this.x=n*Math.sin(i),this.y=Math.cos(r)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,r,i){return this.x=t*Math.sin(r),this.y=i,this.z=t*Math.cos(r),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(t){let r=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=r,this.y=i,this.z=n,this}setFromMatrixColumn(t,r){return this.fromArray(t.elements,r*4)}setFromMatrix3Column(t,r){return this.fromArray(t.elements,r*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,r=Math.random()*2-1,i=Math.sqrt(1-r*r);return this.x=i*Math.cos(t),this.y=r,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_u=new Z,Kf=new xi,ft=class cm{constructor(t,r,i,n,a,s,o,l,c){cm.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,r,i,n,a,s,o,l,c)}set(t,r,i,n,a,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=r,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],this}extractBasis(t,r,i){return t.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let r=t.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,n=r.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],p=i[7],f=i[2],x=i[5],v=i[8],g=n[0],m=n[3],u=n[6],_=n[1],d=n[4],y=n[7],M=n[2],b=n[5],S=n[8];return a[0]=s*g+o*_+l*M,a[3]=s*m+o*d+l*b,a[6]=s*u+o*y+l*S,a[1]=c*g+h*_+p*M,a[4]=c*m+h*d+p*b,a[7]=c*u+h*y+p*S,a[2]=f*g+x*_+v*M,a[5]=f*m+x*d+v*b,a[8]=f*u+x*y+v*S,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[3]*=t,r[6]*=t,r[1]*=t,r[4]*=t,r[7]*=t,r[2]*=t,r[5]*=t,r[8]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return r*s*h-r*o*c-i*a*h+i*o*l+n*a*c-n*s*l}invert(){let t=this.elements,r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*s-o*c,f=o*l-h*a,x=c*a-s*l,v=r*p+i*f+n*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return t[0]=p*g,t[1]=(n*c-h*i)*g,t[2]=(o*i-n*s)*g,t[3]=f*g,t[4]=(h*r-n*l)*g,t[5]=(n*a-o*r)*g,t[6]=x*g,t[7]=(i*l-c*r)*g,t[8]=(s*r-i*a)*g,this}transpose(){let t,r=this.elements;return t=r[1],r[1]=r[3],r[3]=t,t=r[2],r[2]=r[6],r[6]=t,t=r[5],r[5]=r[7],r[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let r=this.elements;return t[0]=r[0],t[1]=r[3],t[2]=r[6],t[3]=r[1],t[4]=r[4],t[5]=r[7],t[6]=r[2],t[7]=r[5],t[8]=r[8],this}setUvTransform(t,r,i,n,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+t,-n*c,n*l,-n*(-c*s+l*o)+o+r,0,0,1),this}scale(t,r){return this.premultiply(yu.makeScale(t,r)),this}rotate(t){return this.premultiply(yu.makeRotation(-t)),this}translate(t,r){return this.premultiply(yu.makeTranslation(t,r)),this}makeTranslation(t,r){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,r,0,0,1),this}makeRotation(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,i,r,0,0,0,1),this}makeScale(t,r){return this.set(t,0,0,0,r,0,0,0,1),this}equals(t){let r=this.elements,i=t.elements;for(let n=0;n<9;n++)if(r[n]!==i[n])return!1;return!0}fromArray(t,r=0){for(let i=0;i<9;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},yu=new ft;function um(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Dl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Ov(){let e=Dl("canvas");return e.style.display="block",e}var Jf={};function uo(e){e in Jf||(Jf[e]=!0,console.warn(e))}function Bv(e,t,r){return new Promise(function(i,n){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:n();break;case e.TIMEOUT_EXPIRED:setTimeout(a,r);break;default:i()}}setTimeout(a,r)})}var Qf=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ep=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hv(){let e={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===zt&&(n.r=nn(n.r),n.g=nn(n.g),n.b=nn(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===zt&&(n.r=Ja(n.r),n.g=Ja(n.g),n.b=Ja(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===In?Il:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return uo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return uo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(n,a)}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[rs]:{primaries:t,whitePoint:i,transfer:Il,toXYZ:Qf,fromXYZ:ep,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:lr},outputColorSpaceConfig:{drawingBufferColorSpace:lr}},[lr]:{primaries:t,whitePoint:i,transfer:zt,toXYZ:Qf,fromXYZ:ep,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:lr}}}),e}var It=Hv();function nn(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ja(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var La,Vv=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{La===void 0&&(La=Dl("canvas")),La.width=e.width,La.height=e.height;let i=La.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),r=La}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dl("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),n=i.data;for(let a=0;a<n.length;a++)n[a]=nn(n[a]/255)*255;return r.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(nn(t[r]/255)*255):t[r]=nn(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gv=0,Kh=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gv++}),this.uuid=kn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let n;if(Array.isArray(i)){n=[];for(let a=0,s=i.length;a<s;a++)i[a].isDataTexture?n.push(bu(i[a].image)):n.push(bu(i[a]))}else n=bu(i);r.url=n}return t||(e.images[this.uuid]=r),r}};function bu(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Vv.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $v=0,Mu=new Z,_i=class Al extends ns{constructor(t=Al.DEFAULT_IMAGE,r=Al.DEFAULT_MAPPING,i=aa,n=aa,a=ai,s=sa,o=vi,l=Ri,c=Al.DEFAULT_ANISOTROPY,h=In){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$v++}),this.uuid=kn(),this.name="",this.source=new Kh(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Mu).x}get height(){return this.source.getSize(Mu).y}get depth(){return this.source.getSize(Mu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let i=t[r];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let n=this[r];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${r}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[r]=i}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case lh:t.x=t.x-Math.floor(t.x);break;case aa:t.x=t.x<0?0:1;break;case ch:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case lh:t.y=t.y-Math.floor(t.y);break;case aa:t.y=t.y<0?0:1;break;case ch:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=Yp;_i.DEFAULT_ANISOTROPY=1;var wt=class hm{constructor(t=0,r=0,i=0,n=1){hm.prototype.isVector4=!0,this.x=t,this.y=r,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,r,i,n){return this.x=t,this.y=r,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this.w=t.w+r.w,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this.w+=t.w*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this.w=t.w-r.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let r=this.x,i=this.y,n=this.z,a=this.w,s=t.elements;return this.x=s[0]*r+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*r+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*r+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*r+s[7]*i+s[11]*n+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let r=Math.sqrt(1-t.w*t.w);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let r,i,n,a,s=t.elements,o=s[0],l=s[4],c=s[8],h=s[1],p=s[5],f=s[9],x=s[2],v=s[6],g=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-x)<.01&&Math.abs(f-v)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+x)<.1&&Math.abs(f+v)<.1&&Math.abs(o+p+g-3)<.1)return this.set(1,0,0,0),this;r=Math.PI;let u=(o+1)/2,_=(p+1)/2,d=(g+1)/2,y=(l+h)/4,M=(c+x)/4,b=(f+v)/4;return u>_&&u>d?u<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(u),n=y/i,a=M/i):_>d?_<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(_),i=y/n,a=b/n):d<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(d),i=M/a,n=b/a),this.set(i,n,a,r),this}let m=Math.sqrt((v-f)*(v-f)+(c-x)*(c-x)+(h-l)*(h-l));return Math.abs(m)<.001&&(m=1),this.x=(v-f)/m,this.y=(c-x)/m,this.z=(h-l)/m,this.w=Math.acos((o+p+g-1)/2),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,r){return this.x=St(this.x,t.x,r.x),this.y=St(this.y,t.y,r.y),this.z=St(this.z,t.z,r.z),this.w=St(this.w,t.w,r.w),this}clampScalar(t,r){return this.x=St(this.x,t,r),this.y=St(this.y,t,r),this.z=St(this.z,t,r),this.w=St(this.w,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this.w+=(t.w-this.w)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this.w=t.w+(r.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this.w=t[r+3],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t[r+3]=this.w,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this.w=t.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Wv=class extends ns{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let i={width:e,height:t,depth:r.depth},n=new _i(i);this.textures=[];let a=r.count;for(let s=0;s<a;s++)this.textures[s]=n.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,n=this.textures.length;i<n;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=r,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Kh(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Wv{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},dm=class extends _i{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Kr,this.minFilter=Kr,this.wrapR=aa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},jv=class extends _i{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Kr,this.minFilter=Kr,this.wrapR=aa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},oa=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let n=r.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=n.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(n,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ko.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Ko.copy(r.boundingBox)),Ko.applyMatrix4(e.matrixWorld),this.union(Ko)}let i=e.children;for(let n=0,a=i.length;n<a;n++)this.expandByObject(i[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ys),Jo.subVectors(this.max,Ys),Ia.subVectors(e.a,Ys),Pa.subVectors(e.b,Ys),Da.subVectors(e.c,Ys),Tn.subVectors(Pa,Ia),En.subVectors(Da,Pa),Zn.subVectors(Ia,Da);let t=[0,-Tn.z,Tn.y,0,-En.z,En.y,0,-Zn.z,Zn.y,Tn.z,0,-Tn.x,En.z,0,-En.x,Zn.z,0,-Zn.x,-Tn.y,Tn.x,0,-En.y,En.x,0,-Zn.y,Zn.x,0];return!Su(t,Ia,Pa,Da,Jo)||(t=[1,0,0,0,1,0,0,0,1],!Su(t,Ia,Pa,Da,Jo))?!1:(Qo.crossVectors(Tn,En),t=[Qo.x,Qo.y,Qo.z],Su(t,Ia,Pa,Da,Jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],pi=new Z,Ko=new oa,Ia=new Z,Pa=new Z,Da=new Z,Tn=new Z,En=new Z,Zn=new Z,Ys=new Z,Jo=new Z,Qo=new Z,Yn=new Z;function Su(e,t,r,i,n){for(let a=0,s=e.length-3;a<=s;a+=3){Yn.fromArray(e,a);let o=n.x*Math.abs(Yn.x)+n.y*Math.abs(Yn.y)+n.z*Math.abs(Yn.z),l=t.dot(Yn),c=r.dot(Yn),h=i.dot(Yn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var qv=new oa,Ks=new Z,wu=new Z,Fl=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):qv.setFromPoints(e).getCenter(r);let i=0;for(let n=0,a=e.length;n<a;n++)i=Math.max(i,r.distanceToSquared(e[n]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let t=Ks.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(Ks,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(wu)),this.expandByPoint(Ks.copy(e.center).sub(wu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ki=new Z,Tu=new Z,el=new Z,An=new Z,Eu=new Z,tl=new Z,Au=new Z,fm=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,t),Ki.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){Tu.copy(e).add(t).multiplyScalar(.5),el.copy(t).sub(e).normalize(),An.copy(this.origin).sub(Tu);let n=e.distanceTo(t)*.5,a=-this.direction.dot(el),s=An.dot(this.direction),o=-An.dot(el),l=An.lengthSq(),c=Math.abs(1-a*a),h,p,f,x;if(c>0)if(h=a*o-s,p=a*s-o,x=n*c,h>=0)if(p>=-x)if(p<=x){let v=1/c;h*=v,p*=v,f=h*(h+a*p+2*s)+p*(a*h+p+2*o)+l}else p=n,h=Math.max(0,-(a*p+s)),f=-h*h+p*(p+2*o)+l;else p=-n,h=Math.max(0,-(a*p+s)),f=-h*h+p*(p+2*o)+l;else p<=-x?(h=Math.max(0,-(-a*n+s)),p=h>0?-n:Math.min(Math.max(-n,-o),n),f=-h*h+p*(p+2*o)+l):p<=x?(h=0,p=Math.min(Math.max(-n,-o),n),f=p*(p+2*o)+l):(h=Math.max(0,-(a*n+s)),p=h>0?n:Math.min(Math.max(-n,-o),n),f=-h*h+p*(p+2*o)+l);else p=a>0?-n:n,h=Math.max(0,-(a*p+s)),f=-h*h+p*(p+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Tu).addScaledVector(el,p),f}intersectSphere(e,t){Ki.subVectors(e.center,this.origin);let r=Ki.dot(this.direction),i=Ki.dot(Ki)-r*r,n=e.radius*e.radius;if(i>n)return null;let a=Math.sqrt(n-i),s=r-a,o=r+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,n,a,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(r=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l):(r=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l),c>=0?(n=(e.min.y-p.y)*c,a=(e.max.y-p.y)*c):(n=(e.max.y-p.y)*c,a=(e.min.y-p.y)*c),r>a||n>i||((n>r||isNaN(r))&&(r=n),(a<i||isNaN(i))&&(i=a),h>=0?(s=(e.min.z-p.z)*h,o=(e.max.z-p.z)*h):(s=(e.max.z-p.z)*h,o=(e.min.z-p.z)*h),r>o||s>i)||((s>r||r!==r)&&(r=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,t,r,i,n){Eu.subVectors(t,e),tl.subVectors(r,e),Au.crossVectors(Eu,tl);let a=this.direction.dot(Au),s;if(a>0){if(i)return null;s=1}else if(a<0)s=-1,a=-a;else return null;An.subVectors(this.origin,e);let o=s*this.direction.dot(tl.crossVectors(An,tl));if(o<0)return null;let l=s*this.direction.dot(Eu.cross(An));if(l<0||o+l>a)return null;let c=-s*An.dot(Au);return c<0?null:this.at(c/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ut=class Hh{constructor(t,r,i,n,a,s,o,l,c,h,p,f,x,v,g,m){Hh.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,n,a,s,o,l,c,h,p,f,x,v,g,m)}set(t,r,i,n,a,s,o,l,c,h,p,f,x,v,g,m){let u=this.elements;return u[0]=t,u[4]=r,u[8]=i,u[12]=n,u[1]=a,u[5]=s,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=p,u[14]=f,u[3]=x,u[7]=v,u[11]=g,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Hh().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){let r=this.elements,i=t.elements,n=1/Ua.setFromMatrixColumn(t,0).length(),a=1/Ua.setFromMatrixColumn(t,1).length(),s=1/Ua.setFromMatrixColumn(t,2).length();return r[0]=i[0]*n,r[1]=i[1]*n,r[2]=i[2]*n,r[3]=0,r[4]=i[4]*a,r[5]=i[5]*a,r[6]=i[6]*a,r[7]=0,r[8]=i[8]*s,r[9]=i[9]*s,r[10]=i[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,n=t.y,a=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),p=Math.sin(a);if(t.order==="XYZ"){let f=s*h,x=s*p,v=o*h,g=o*p;r[0]=l*h,r[4]=-l*p,r[8]=c,r[1]=x+v*c,r[5]=f-g*c,r[9]=-o*l,r[2]=g-f*c,r[6]=v+x*c,r[10]=s*l}else if(t.order==="YXZ"){let f=l*h,x=l*p,v=c*h,g=c*p;r[0]=f+g*o,r[4]=v*o-x,r[8]=s*c,r[1]=s*p,r[5]=s*h,r[9]=-o,r[2]=x*o-v,r[6]=g+f*o,r[10]=s*l}else if(t.order==="ZXY"){let f=l*h,x=l*p,v=c*h,g=c*p;r[0]=f-g*o,r[4]=-s*p,r[8]=v+x*o,r[1]=x+v*o,r[5]=s*h,r[9]=g-f*o,r[2]=-s*c,r[6]=o,r[10]=s*l}else if(t.order==="ZYX"){let f=s*h,x=s*p,v=o*h,g=o*p;r[0]=l*h,r[4]=v*c-x,r[8]=f*c+g,r[1]=l*p,r[5]=g*c+f,r[9]=x*c-v,r[2]=-c,r[6]=o*l,r[10]=s*l}else if(t.order==="YZX"){let f=s*l,x=s*c,v=o*l,g=o*c;r[0]=l*h,r[4]=g-f*p,r[8]=v*p+x,r[1]=p,r[5]=s*h,r[9]=-o*h,r[2]=-c*h,r[6]=x*p+v,r[10]=f-g*p}else if(t.order==="XZY"){let f=s*l,x=s*c,v=o*l,g=o*c;r[0]=l*h,r[4]=-p,r[8]=c*h,r[1]=f*p+g,r[5]=s*h,r[9]=x*p-v,r[2]=v*p-x,r[6]=o*h,r[10]=g*p+f}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xv,t,Zv)}lookAt(t,r,i){let n=this.elements;return Zr.subVectors(t,r),Zr.lengthSq()===0&&(Zr.z=1),Zr.normalize(),Cn.crossVectors(i,Zr),Cn.lengthSq()===0&&(Math.abs(i.z)===1?Zr.x+=1e-4:Zr.z+=1e-4,Zr.normalize(),Cn.crossVectors(i,Zr)),Cn.normalize(),rl.crossVectors(Zr,Cn),n[0]=Cn.x,n[4]=rl.x,n[8]=Zr.x,n[1]=Cn.y,n[5]=rl.y,n[9]=Zr.y,n[2]=Cn.z,n[6]=rl.z,n[10]=Zr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,n=r.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],p=i[5],f=i[9],x=i[13],v=i[2],g=i[6],m=i[10],u=i[14],_=i[3],d=i[7],y=i[11],M=i[15],b=n[0],S=n[4],E=n[8],T=n[12],w=n[1],C=n[5],R=n[9],A=n[13],L=n[2],U=n[6],I=n[10],F=n[14],D=n[3],O=n[7],V=n[11],X=n[15];return a[0]=s*b+o*w+l*L+c*D,a[4]=s*S+o*C+l*U+c*O,a[8]=s*E+o*R+l*I+c*V,a[12]=s*T+o*A+l*F+c*X,a[1]=h*b+p*w+f*L+x*D,a[5]=h*S+p*C+f*U+x*O,a[9]=h*E+p*R+f*I+x*V,a[13]=h*T+p*A+f*F+x*X,a[2]=v*b+g*w+m*L+u*D,a[6]=v*S+g*C+m*U+u*O,a[10]=v*E+g*R+m*I+u*V,a[14]=v*T+g*A+m*F+u*X,a[3]=_*b+d*w+y*L+M*D,a[7]=_*S+d*C+y*U+M*O,a[11]=_*E+d*R+y*I+M*V,a[15]=_*T+d*A+y*F+M*X,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],n=t[8],a=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],x=t[14],v=t[3],g=t[7],m=t[11],u=t[15];return v*(+a*l*p-n*c*p-a*o*f+i*c*f+n*o*x-i*l*x)+g*(+r*l*x-r*c*f+a*s*f-n*s*x+n*c*h-a*l*h)+m*(+r*c*p-r*o*x-a*s*p+i*s*x+a*o*h-i*c*h)+u*(-n*o*h-r*l*p+r*o*f+n*s*p-i*s*f+i*l*h)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=r,n[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],x=t[11],v=t[12],g=t[13],m=t[14],u=t[15],_=p*m*c-g*f*c+g*l*x-o*m*x-p*l*u+o*f*u,d=v*f*c-h*m*c-v*l*x+s*m*x+h*l*u-s*f*u,y=h*g*c-v*p*c+v*o*x-s*g*x-h*o*u+s*p*u,M=v*p*l-h*g*l-v*o*f+s*g*f+h*o*m-s*p*m,b=r*_+i*d+n*y+a*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return t[0]=_*S,t[1]=(g*f*a-p*m*a-g*n*x+i*m*x+p*n*u-i*f*u)*S,t[2]=(o*m*a-g*l*a+g*n*c-i*m*c-o*n*u+i*l*u)*S,t[3]=(p*l*a-o*f*a-p*n*c+i*f*c+o*n*x-i*l*x)*S,t[4]=d*S,t[5]=(h*m*a-v*f*a+v*n*x-r*m*x-h*n*u+r*f*u)*S,t[6]=(v*l*a-s*m*a-v*n*c+r*m*c+s*n*u-r*l*u)*S,t[7]=(s*f*a-h*l*a+h*n*c-r*f*c-s*n*x+r*l*x)*S,t[8]=y*S,t[9]=(v*p*a-h*g*a-v*i*x+r*g*x+h*i*u-r*p*u)*S,t[10]=(s*g*a-v*o*a+v*i*c-r*g*c-s*i*u+r*o*u)*S,t[11]=(h*o*a-s*p*a-h*i*c+r*p*c+s*i*x-r*o*x)*S,t[12]=M*S,t[13]=(h*g*n-v*p*n+v*i*f-r*g*f-h*i*m+r*p*m)*S,t[14]=(v*o*n-s*g*n-v*i*l+r*g*l+s*i*m-r*o*m)*S,t[15]=(s*p*n-h*o*n+h*i*l-r*p*l-s*i*f+r*o*f)*S,this}scale(t){let r=this.elements,i=t.x,n=t.y,a=t.z;return r[0]*=i,r[4]*=n,r[8]*=a,r[1]*=i,r[5]*=n,r[9]*=a,r[2]*=i,r[6]*=n,r[10]*=a,r[3]*=i,r[7]*=n,r[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,n))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),n=Math.sin(r),a=1-i,s=t.x,o=t.y,l=t.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*s,0,c*l-n*o,h*l+n*s,a*l*l+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,n,a,s){return this.set(1,i,a,0,t,1,s,0,r,n,1,0,0,0,0,1),this}compose(t,r,i){let n=this.elements,a=r._x,s=r._y,o=r._z,l=r._w,c=a+a,h=s+s,p=o+o,f=a*c,x=a*h,v=a*p,g=s*h,m=s*p,u=o*p,_=l*c,d=l*h,y=l*p,M=i.x,b=i.y,S=i.z;return n[0]=(1-(g+u))*M,n[1]=(x+y)*M,n[2]=(v-d)*M,n[3]=0,n[4]=(x-y)*b,n[5]=(1-(f+u))*b,n[6]=(m+_)*b,n[7]=0,n[8]=(v+d)*S,n[9]=(m-_)*S,n[10]=(1-(f+g))*S,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,r,i){let n=this.elements,a=Ua.set(n[0],n[1],n[2]).length(),s=Ua.set(n[4],n[5],n[6]).length(),o=Ua.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],mi.copy(this);let l=1/a,c=1/s,h=1/o;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=c,mi.elements[5]*=c,mi.elements[6]*=c,mi.elements[8]*=h,mi.elements[9]*=h,mi.elements[10]*=h,r.setFromRotationMatrix(mi),i.x=a,i.y=s,i.z=o,this}makePerspective(t,r,i,n,a,s,o=Ci,l=!1){let c=this.elements,h=2*a/(r-t),p=2*a/(i-n),f=(r+t)/(r-t),x=(i+n)/(i-n),v,g;if(l)v=a/(s-a),g=s*a/(s-a);else if(o===Ci)v=-(s+a)/(s-a),g=-2*s*a/(s-a);else if(o===Pl)v=-s/(s-a),g=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,r,i,n,a,s,o=Ci,l=!1){let c=this.elements,h=2/(r-t),p=2/(i-n),f=-(r+t)/(r-t),x=-(i+n)/(i-n),v,g;if(l)v=1/(s-a),g=s/(s-a);else if(o===Ci)v=-2/(s-a),g=-(s+a)/(s-a);else if(o===Pl)v=-1/(s-a),g=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let n=0;n<16;n++)if(r[n]!==i[n])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},Ua=new Z,mi=new Ut,Xv=new Z(0,0,0),Zv=new Z(1,1,1),Cn=new Z,rl=new Z,Zr=new Z,tp=new Ut,rp=new xi,Li=class pm{constructor(t=0,r=0,i=0,n=pm.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,n=this._order){return this._x=t,this._y=r,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let n=t.elements,a=n[0],s=n[4],o=n[8],l=n[1],c=n[5],h=n[9],p=n[2],f=n[6],x=n[10];switch(r){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,a),this._z=0);break;case"ZXY":this._x=Math.asin(St(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,x),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-St(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,a)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-St(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return tp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tp,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return rp.setFromEuler(this),this.setFromQuaternion(rp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Li.DEFAULT_ORDER="XYZ";var mm=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yv=0,ip=new Z,ka=new xi,Ji=new Ut,il=new Z,Js=new Z,Kv=new Z,Jv=new xi,np=new Z(1,0,0),ap=new Z(0,1,0),sp=new Z(0,0,1),op={type:"added"},Qv={type:"removed"},Na={type:"childadded",child:null},Cu={type:"childremoved",child:null},Or=class Cl extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yv++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cl.DEFAULT_UP.clone();let t=new Z,r=new Li,i=new xi,n=new Z(1,1,1);function a(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ut},normalMatrix:{value:new ft}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=Cl.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cl.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return ka.setFromAxisAngle(t,r),this.quaternion.multiply(ka),this}rotateOnWorldAxis(t,r){return ka.setFromAxisAngle(t,r),this.quaternion.premultiply(ka),this}rotateX(t){return this.rotateOnAxis(np,t)}rotateY(t){return this.rotateOnAxis(ap,t)}rotateZ(t){return this.rotateOnAxis(sp,t)}translateOnAxis(t,r){return ip.copy(t).applyQuaternion(this.quaternion),this.position.add(ip.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(np,t)}translateY(t){return this.translateOnAxis(ap,t)}translateZ(t){return this.translateOnAxis(sp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?il.copy(t):il.set(t,r,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Js,il,this.up):Ji.lookAt(il,Js,this.up),this.quaternion.setFromRotationMatrix(Ji),n&&(Ji.extractRotation(n.matrixWorld),ka.setFromRotationMatrix(Ji),this.quaternion.premultiply(ka.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(op),Na.child=t,this.dispatchEvent(Na),Na.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(Qv),Cu.child=t,this.dispatchEvent(Cu),Cu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ji.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ji),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(op),Na.child=t,this.dispatchEvent(Na),Na.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,r);if(a!==void 0)return a}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,t,Kv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,Jv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}traverse(t){t(this);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].updateMatrixWorld(t)}updateWorldMatrix(t,r){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),r===!0){let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];a(t.shapes,p)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(t.animations,l))}}if(r){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),p=s(t.shapes),f=s(t.skeletons),x=s(t.animations),v=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),p.length>0&&(i.shapes=p),f.length>0&&(i.skeletons=f),x.length>0&&(i.animations=x),v.length>0&&(i.nodes=v)}return i.object=n,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Or.DEFAULT_UP=new Z(0,1,0);Or.DEFAULT_MATRIX_AUTO_UPDATE=!0;Or.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new Z,Qi=new Z,Ru=new Z,en=new Z,Fa=new Z,za=new Z,lp=new Z,Lu=new Z,Iu=new Z,Pu=new Z,Du=new wt,Uu=new wt,ku=new wt,qa=class Xa{constructor(t=new Z,r=new Z,i=new Z){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,n){n.subVectors(i,r),gi.subVectors(t,r),n.cross(gi);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,r,i,n,a){gi.subVectors(n,r),Qi.subVectors(i,r),Ru.subVectors(t,r);let s=gi.dot(gi),o=gi.dot(Qi),l=gi.dot(Ru),c=Qi.dot(Qi),h=Qi.dot(Ru),p=s*c-o*o;if(p===0)return a.set(0,0,0),null;let f=1/p,x=(c*l-o*h)*f,v=(s*h-o*l)*f;return a.set(1-x-v,v,x)}static containsPoint(t,r,i,n){return this.getBarycoord(t,r,i,n,en)===null?!1:en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(t,r,i,n,a,s,o,l){return this.getBarycoord(t,r,i,n,en)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,en.x),l.addScaledVector(s,en.y),l.addScaledVector(o,en.z),l)}static getInterpolatedAttribute(t,r,i,n,a,s){return Du.setScalar(0),Uu.setScalar(0),ku.setScalar(0),Du.fromBufferAttribute(t,r),Uu.fromBufferAttribute(t,i),ku.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(Du,a.x),s.addScaledVector(Uu,a.y),s.addScaledVector(ku,a.z),s}static isFrontFacing(t,r,i,n){return gi.subVectors(i,r),Qi.subVectors(t,r),gi.cross(Qi).dot(n)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,n){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,r,i,n){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),gi.cross(Qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return Xa.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,i,n,a){return Xa.getInterpolation(t,this.a,this.b,this.c,r,i,n,a)}containsPoint(t){return Xa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,n=this.b,a=this.c,s,o;Fa.subVectors(n,i),za.subVectors(a,i),Lu.subVectors(t,i);let l=Fa.dot(Lu),c=za.dot(Lu);if(l<=0&&c<=0)return r.copy(i);Iu.subVectors(t,n);let h=Fa.dot(Iu),p=za.dot(Iu);if(h>=0&&p<=h)return r.copy(n);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0)return s=l/(l-h),r.copy(i).addScaledVector(Fa,s);Pu.subVectors(t,a);let x=Fa.dot(Pu),v=za.dot(Pu);if(v>=0&&x<=v)return r.copy(a);let g=x*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),r.copy(i).addScaledVector(za,o);let m=h*v-x*p;if(m<=0&&p-h>=0&&x-v>=0)return lp.subVectors(a,n),o=(p-h)/(p-h+(x-v)),r.copy(n).addScaledVector(lp,o);let u=1/(m+g+f);return s=g*u,o=f*u,r.copy(i).addScaledVector(Fa,s).addScaledVector(za,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},nl={h:0,s:0,l:0};function Nu(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var Ne=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,r,i=It.workingColorSpace){return this.r=e,this.g=t,this.b=r,It.colorSpaceToWorking(this,i),this}setHSL(e,t,r,i=It.workingColorSpace){if(e=zv(e,1),t=St(t,0,1),r=St(r,0,1),t===0)this.r=this.g=this.b=r;else{let n=r<=.5?r*(1+t):r+t-r*t,a=2*r-n;this.r=Nu(a,n,e+1/3),this.g=Nu(a,n,e),this.b=Nu(a,n,e-1/3)}return It.colorSpaceToWorking(this,i),this}setStyle(e,t=lr){function r(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=i[1],s=i[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=i[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lr){let r=gm[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nn(e.r),this.g=nn(e.g),this.b=nn(e.b),this}copyLinearToSRGB(e){return this.r=Ja(e.r),this.g=Ja(e.g),this.b=Ja(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lr){return It.workingToColorSpace(Pr.copy(this),e),Math.round(St(Pr.r*255,0,255))*65536+Math.round(St(Pr.g*255,0,255))*256+Math.round(St(Pr.b*255,0,255))}getHexString(e=lr){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(Pr.copy(this),t);let r=Pr.r,i=Pr.g,n=Pr.b,a=Math.max(r,i,n),s=Math.min(r,i,n),o,l,c=(s+a)/2;if(s===a)o=0,l=0;else{let h=a-s;switch(l=c<=.5?h/(a+s):h/(2-a-s),a){case r:o=(i-n)/h+(i<n?6:0);break;case i:o=(n-r)/h+2;break;case n:o=(r-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(Pr.copy(this),t),e.r=Pr.r,e.g=Pr.g,e.b=Pr.b,e}getStyle(e=lr){It.workingToColorSpace(Pr.copy(this),e);let t=Pr.r,r=Pr.g,i=Pr.b;return e!==lr?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,t,r){return this.getHSL(Rn),this.setHSL(Rn.h+e,Rn.s+t,Rn.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Rn),e.getHSL(nl);let r=xu(Rn.h,nl.h,t),i=xu(Rn.s,nl.s,t),n=xu(Rn.l,nl.l,t);return this.setHSL(r,i,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,n=e.elements;return this.r=n[0]*t+n[3]*r+n[6]*i,this.g=n[1]*t+n[4]*r+n[7]*i,this.b=n[2]*t+n[5]*r+n[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pr=new Ne;Ne.NAMES=gm;var ex=0,la=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=Dn,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ku,this.blendDst=Ju,this.blendEquation=ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Dn&&(r.blending=this.blending),this.side!==Nn&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ku&&(r.blendSrc=this.blendSrc),this.blendDst!==Ju&&(r.blendDst=this.blendDst),this.blendEquation!==ia&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Qa&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zf&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ra&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ra&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ra&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(n){let a=[];for(let s in n){let o=n[s];delete o.metadata,a.push(o)}return a}if(t){let n=i(e.textures),a=i(e.images);n.length>0&&(r.textures=n),a.length>0&&(r.images=a)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=new Array(i);for(let n=0;n!==i;++n)r[n]=t[n].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ln=class extends la{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},or=new Z,al=new ct,tx=0,Qt=class{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Oh,this.updateRanges=[],this.gpuType=rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,n=this.itemSize;i<n;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)al.fromBufferAttribute(this,t),al.applyMatrix3(e),this.setXY(t,al.x,al.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)or.fromBufferAttribute(this,t),or.applyMatrix3(e),this.setXYZ(t,or.x,or.y,or.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)or.fromBufferAttribute(this,t),or.applyMatrix4(e),this.setXYZ(t,or.x,or.y,or.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)or.fromBufferAttribute(this,t),or.applyNormalMatrix(e),this.setXYZ(t,or.x,or.y,or.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)or.fromBufferAttribute(this,t),or.transformDirection(e),this.setXYZ(t,or.x,or.y,or.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Ai(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Ot(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ai(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ai(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ai(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ai(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array),i=Ot(i,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Oh&&(e.usage=this.usage),e}},vm=class extends Qt{constructor(e,t,r){super(new Uint16Array(e),t,r)}},xm=class extends Qt{constructor(e,t,r){super(new Uint32Array(e),t,r)}},Bt=class extends Qt{constructor(e,t,r){super(new Float32Array(e),t,r)}},rx=0,ii=new Ut,Fu=new Or,Oa=new Z,Yr=new oa,Qs=new oa,gr=new Z,tr=class _m extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(um(t)?xm:vm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new ft().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,r,i){return ii.makeTranslation(t,r,i),this.applyMatrix4(ii),this}scale(t,r,i){return ii.makeScale(t,r,i),this.applyMatrix4(ii),this}lookAt(t){return Fu.lookAt(t),Fu.updateMatrix(),this.applyMatrix4(Fu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oa).negate(),this.translate(Oa.x,Oa.y,Oa.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let i=[];for(let n=0,a=t.length;n<a;n++){let s=t[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(t.length,r.count);for(let n=0;n<i;n++){let a=t[n];r.setXYZ(n,a.x,a.y,a.z||0)}t.length>r.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,n=r.length;i<n;i++){let a=r[i];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(gr.addVectors(this.boundingBox.min,Yr.min),this.boundingBox.expandByPoint(gr),gr.addVectors(this.boundingBox.max,Yr.max),this.boundingBox.expandByPoint(gr)):(this.boundingBox.expandByPoint(Yr.min),this.boundingBox.expandByPoint(Yr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fl);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let i=this.boundingSphere.center;if(Yr.setFromBufferAttribute(t),r)for(let a=0,s=r.length;a<s;a++){let o=r[a];Qs.setFromBufferAttribute(o),this.morphTargetsRelative?(gr.addVectors(Yr.min,Qs.min),Yr.expandByPoint(gr),gr.addVectors(Yr.max,Qs.max),Yr.expandByPoint(gr)):(Yr.expandByPoint(Qs.min),Yr.expandByPoint(Qs.max))}Yr.getCenter(i);let n=0;for(let a=0,s=t.count;a<s;a++)gr.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(gr));if(r)for(let a=0,s=r.length;a<s;a++){let o=r[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gr.fromBufferAttribute(o,c),l&&(Oa.fromBufferAttribute(t,c),gr.add(Oa)),n=Math.max(n,i.distanceToSquared(gr))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=r.position,n=r.normal,a=r.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new Z,l[E]=new Z;let c=new Z,h=new Z,p=new Z,f=new ct,x=new ct,v=new ct,g=new Z,m=new Z;function u(E,T,w){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,T),p.fromBufferAttribute(i,w),f.fromBufferAttribute(a,E),x.fromBufferAttribute(a,T),v.fromBufferAttribute(a,w),h.sub(c),p.sub(c),x.sub(f),v.sub(f);let C=1/(x.x*v.y-v.x*x.y);isFinite(C)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(p,-x.y).multiplyScalar(C),m.copy(p).multiplyScalar(x.x).addScaledVector(h,-v.x).multiplyScalar(C),o[E].add(g),o[T].add(g),o[w].add(g),l[E].add(m),l[T].add(m),l[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,T=_.length;E<T;++E){let w=_[E],C=w.start,R=w.count;for(let A=C,L=C+R;A<L;A+=3)u(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let d=new Z,y=new Z,M=new Z,b=new Z;function S(E){M.fromBufferAttribute(n,E),b.copy(M);let T=o[E];d.copy(T),d.sub(M.multiplyScalar(M.dot(T))).normalize(),y.crossVectors(b,T);let w=y.dot(l[E])<0?-1:1;s.setXYZW(E,d.x,d.y,d.z,w)}for(let E=0,T=_.length;E<T;++E){let w=_[E],C=w.start,R=w.count;for(let A=C,L=C+R;A<L;A+=3)S(t.getX(A+0)),S(t.getX(A+1)),S(t.getX(A+2))}}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let f=0,x=i.count;f<x;f++)i.setXYZ(f,0,0,0);let n=new Z,a=new Z,s=new Z,o=new Z,l=new Z,c=new Z,h=new Z,p=new Z;if(t)for(let f=0,x=t.count;f<x;f+=3){let v=t.getX(f+0),g=t.getX(f+1),m=t.getX(f+2);n.fromBufferAttribute(r,v),a.fromBufferAttribute(r,g),s.fromBufferAttribute(r,m),h.subVectors(s,a),p.subVectors(n,a),h.cross(p),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,x=r.count;f<x;f+=3)n.fromBufferAttribute(r,f+0),a.fromBufferAttribute(r,f+1),s.fromBufferAttribute(r,f+2),h.subVectors(s,a),p.subVectors(n,a),h.cross(p),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)gr.fromBufferAttribute(t,r),gr.normalize(),t.setXYZ(r,gr.x,gr.y,gr.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,f=new c.constructor(l.length*h),x=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?x=l[g]*o.data.stride+o.offset:x=l[g]*h;for(let u=0;u<h;u++)f[v++]=c[x++]}return new Qt(f,h,p)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new _m,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);r.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,p=c.length;h<p;h++){let f=c[h],x=t(f,i);l.push(x)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];r.addGroup(c.start,c.count,c.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let x=c[p];h.push(x.toJSON(t.data))}h.length>0&&(n[l]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(r))}let a=t.morphAttributes;for(let c in a){let h=[],p=a[c];for(let f=0,x=p.length;f<x;f++)h.push(p[f].clone(r));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let p=s[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cp=new Ut,Kn=new fm,sl=new Fl,up=new Z,ol=new Z,ll=new Z,cl=new Z,zu=new Z,ul=new Z,hp=new Z,hl=new Z,Pt=class extends Or{constructor(e=new tr,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,n=r.length;i<n;i++){let a=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let r=this.geometry,i=r.attributes.position,n=r.morphAttributes.position,a=r.morphTargetsRelative;t.fromBufferAttribute(i,e);let s=this.morphTargetInfluences;if(n&&s){ul.set(0,0,0);for(let o=0,l=n.length;o<l;o++){let c=s[o],h=n[o];c!==0&&(zu.fromBufferAttribute(h,e),a?ul.addScaledVector(zu,c):ul.addScaledVector(zu.sub(t),c))}t.add(ul)}return t}raycast(e,t){let r=this.geometry,i=this.material,n=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),sl.copy(r.boundingSphere),sl.applyMatrix4(n),Kn.copy(e.ray).recast(e.near),!(sl.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(sl,up)===null||Kn.origin.distanceToSquared(up)>(e.far-e.near)**2))&&(cp.copy(n).invert(),Kn.copy(e.ray).applyMatrix4(cp),!(r.boundingBox!==null&&Kn.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Kn)))}_computeIntersections(e,t,r){let i,n=this.geometry,a=this.material,s=n.index,o=n.attributes.position,l=n.attributes.uv,c=n.attributes.uv1,h=n.attributes.normal,p=n.groups,f=n.drawRange;if(s!==null)if(Array.isArray(a))for(let x=0,v=p.length;x<v;x++){let g=p[x],m=a[g.materialIndex],u=Math.max(g.start,f.start),_=Math.min(s.count,Math.min(g.start+g.count,f.start+f.count));for(let d=u,y=_;d<y;d+=3){let M=s.getX(d),b=s.getX(d+1),S=s.getX(d+2);i=dl(this,m,e,r,l,c,h,M,b,S),i&&(i.faceIndex=Math.floor(d/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),v=Math.min(s.count,f.start+f.count);for(let g=x,m=v;g<m;g+=3){let u=s.getX(g),_=s.getX(g+1),d=s.getX(g+2);i=dl(this,a,e,r,l,c,h,u,_,d),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,v=p.length;x<v;x++){let g=p[x],m=a[g.materialIndex],u=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let d=u,y=_;d<y;d+=3){let M=d,b=d+1,S=d+2;i=dl(this,m,e,r,l,c,h,M,b,S),i&&(i.faceIndex=Math.floor(d/3),i.face.materialIndex=g.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=x,m=v;g<m;g+=3){let u=g,_=g+1,d=g+2;i=dl(this,a,e,r,l,c,h,u,_,d),i&&(i.faceIndex=Math.floor(g/3),t.push(i))}}}};function ix(e,t,r,i,n,a,s,o){let l;if(t.side===vr?l=i.intersectTriangle(s,a,n,!0,o):l=i.intersectTriangle(n,a,s,t.side===Nn,o),l===null)return null;hl.copy(o),hl.applyMatrix4(e.matrixWorld);let c=r.ray.origin.distanceTo(hl);return c<r.near||c>r.far?null:{distance:c,point:hl.clone(),object:e}}function dl(e,t,r,i,n,a,s,o,l,c){e.getVertexPosition(o,ol),e.getVertexPosition(l,ll),e.getVertexPosition(c,cl);let h=ix(e,t,r,i,ol,ll,cl,hp);if(h){let p=new Z;qa.getBarycoord(hp,ol,ll,cl,p),n&&(h.uv=qa.getInterpolatedAttribute(n,o,l,c,p,new ct)),a&&(h.uv1=qa.getInterpolatedAttribute(a,o,l,c,p,new ct)),s&&(h.normal=qa.getInterpolatedAttribute(s,o,l,c,p,new Z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new Z,materialIndex:0};qa.getNormal(ol,ll,cl,f.normal),h.face=f,h.barycoord=p}return h}var fo=class ym extends tr{constructor(t=1,r=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],p=[],f=0,x=0;v("z","y","x",-1,-1,i,r,t,s,a,0),v("z","y","x",1,-1,i,r,-t,s,a,1),v("x","z","y",1,1,t,i,r,n,s,2),v("x","z","y",1,-1,t,i,-r,n,s,3),v("x","y","z",1,-1,t,r,i,n,a,4),v("x","y","z",-1,-1,t,r,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(p,2));function v(g,m,u,_,d,y,M,b,S,E,T){let w=y/S,C=M/E,R=y/2,A=M/2,L=b/2,U=S+1,I=E+1,F=0,D=0,O=new Z;for(let V=0;V<I;V++){let X=V*C-A;for(let Q=0;Q<U;Q++){let ae=Q*w-R;O[g]=ae*_,O[m]=X*d,O[u]=L,c.push(O.x,O.y,O.z),O[g]=0,O[m]=0,O[u]=b>0?1:-1,h.push(O.x,O.y,O.z),p.push(Q/S),p.push(1-V/E),F+=1}}for(let V=0;V<E;V++)for(let X=0;X<S;X++){let Q=f+X+U*V,ae=f+X+U*(V+1),de=f+(X+1)+U*(V+1),q=f+(X+1)+U*V;l.push(Q,ae,q),l.push(ae,de,q),D+=6}o.addGroup(x,D,T),x+=D,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ym(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function is(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let n=e[r][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=n.clone():Array.isArray(n)?t[r][i]=n.slice():t[r][i]=n}}return t}function zr(e){let t={};for(let r=0;r<e.length;r++){let i=is(e[r]);for(let n in i)t[n]=i[n]}return t}function nx(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function bm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:It.workingColorSpace}var ax={clone:is,merge:zr},sx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,er=class extends la{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sx,this.fragmentShader=ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=nx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let n=this.uniforms[i].value;n&&n.isTexture?t.uniforms[i]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[i]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[i]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[i]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[i]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[i]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[i]={type:"m4",value:n.toArray()}:t.uniforms[i]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}},Mm=class extends Or{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ln=new Z,dp=new ct,fp=new ct,ni=class extends Mm{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Bh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bh*2*Math.atan(Math.tan(vu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ln.x,Ln.y).multiplyScalar(-e/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Ln.x,Ln.y).multiplyScalar(-e/Ln.z)}getViewSize(e,t){return this.getViewBounds(e,dp,fp),t.subVectors(fp,dp)}setViewOffset(e,t,r,i,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vu*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,n=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;n+=a.offsetX*i/o,t-=a.offsetY*r/l,i*=a.width/o,r*=a.height/l}let s=this.filmOffset;s!==0&&(n+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+i,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ba=-90,Ha=1,lx=class extends Or{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ni(Ba,Ha,e,t);i.layers=this.layers,this.add(i);let n=new ni(Ba,Ha,e,t);n.layers=this.layers,this.add(n);let a=new ni(Ba,Ha,e,t);a.layers=this.layers,this.add(a);let s=new ni(Ba,Ha,e,t);s.layers=this.layers,this.add(s);let o=new ni(Ba,Ha,e,t);o.layers=this.layers,this.add(o);let l=new ni(Ba,Ha,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,n,a,s,o]=t;for(let l of t)this.remove(l);if(e===Ci)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Pl)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,s,o,l,c]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,i),e.render(t,n),e.setRenderTarget(r,1,i),e.render(t,a),e.setRenderTarget(r,2,i),e.render(t,s),e.setRenderTarget(r,3,i),e.render(t,o),e.setRenderTarget(r,4,i),e.render(t,l),r.texture.generateMipmaps=v,e.setRenderTarget(r,5,i),e.render(t,c),e.setRenderTarget(h,p,f),e.xr.enabled=x,r.texture.needsPMREMUpdate=!0}},Sm=class extends _i{constructor(e=[],t=es,r,i,n,a,s,o,l,c){super(e,t,r,i,n,a,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},cx=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new Sm(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new fo(5,5,5),n=new er({name:"CubemapFromEquirect",uniforms:is(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:vr,blending:Pn});n.uniforms.tEquirect.value=t;let a=new Pt(i,n),s=t.minFilter;return t.minFilter===sa&&(t.minFilter=ai),new lx(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,r=!0,i=!0){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,r,i);e.setRenderTarget(n)}},Ya=class extends Or{constructor(){super(),this.isGroup=!0,this.type="Group"}},ux={type:"move"},Ou=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ya,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ya,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ya,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,n=null,a=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,r),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=c.position.distanceTo(h.position),f=.02,x=.005;l.inputState.pinching&&p>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&n!==null&&(i=n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(ux)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Ya;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},wm=class Tm{constructor(t,r=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ne(t),this.near=r,this.far=i}clone(){return new Tm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},as=class extends Or{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Li,this.environmentIntensity=1,this.environmentRotation=new Li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},hx=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Oh,this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let i=0,n=this.stride;i<n;i++)this.array[e+i]=t.array[r+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fr=new Z,pp=class Em{constructor(t,r,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=r,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let r=0,i=this.data.count;r<i;r++)Fr.fromBufferAttribute(this,r),Fr.applyMatrix4(t),this.setXYZ(r,Fr.x,Fr.y,Fr.z);return this}applyNormalMatrix(t){for(let r=0,i=this.count;r<i;r++)Fr.fromBufferAttribute(this,r),Fr.applyNormalMatrix(t),this.setXYZ(r,Fr.x,Fr.y,Fr.z);return this}transformDirection(t){for(let r=0,i=this.count;r<i;r++)Fr.fromBufferAttribute(this,r),Fr.transformDirection(t),this.setXYZ(r,Fr.x,Fr.y,Fr.z);return this}getComponent(t,r){let i=this.array[t*this.data.stride+this.offset+r];return this.normalized&&(i=Ai(i,this.array)),i}setComponent(t,r,i){return this.normalized&&(i=Ot(i,this.array)),this.data.array[t*this.data.stride+this.offset+r]=i,this}setX(t,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[t*this.data.stride+this.offset]=r,this}setY(t,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[t*this.data.stride+this.offset+1]=r,this}setZ(t,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[t*this.data.stride+this.offset+2]=r,this}setW(t,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[t*this.data.stride+this.offset+3]=r,this}getX(t){let r=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(r=Ai(r,this.array)),r}getY(t){let r=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(r=Ai(r,this.array)),r}getZ(t){let r=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(r=Ai(r,this.array)),r}getW(t){let r=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(r=Ai(r,this.array)),r}setXY(t,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(r=Ot(r,this.array),i=Ot(i,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this}setXYZ(t,r,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(r=Ot(r,this.array),i=Ot(i,this.array),n=Ot(n,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,r,i,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(r=Ot(r,this.array),i=Ot(i,this.array),n=Ot(n,this.array),a=Ot(a,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)r.push(this.data.array[n+a])}return new Qt(new this.array.constructor(r),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Em(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)r.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:r,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jh=class extends la{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ne(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Va,eo=new Z,Ga=new Z,$a=new Z,Wa=new ct,to=new ct,Am=new Ut,fl=new Z,ro=new Z,pl=new Z,mp=new ct,Bu=new ct,gp=new ct,Cm=class extends Or{constructor(e=new Jh){if(super(),this.isSprite=!0,this.type="Sprite",Va===void 0){Va=new tr;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new hx(t,5);Va.setIndex([0,1,2,0,2,3]),Va.setAttribute("position",new pp(r,3,0,!1)),Va.setAttribute("uv",new pp(r,2,3,!1))}this.geometry=Va,this.material=e,this.center=new ct(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ga.setFromMatrixScale(this.matrixWorld),Am.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$a.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ga.multiplyScalar(-$a.z);let r=this.material.rotation,i,n;r!==0&&(n=Math.cos(r),i=Math.sin(r));let a=this.center;ml(fl.set(-.5,-.5,0),$a,a,Ga,i,n),ml(ro.set(.5,-.5,0),$a,a,Ga,i,n),ml(pl.set(.5,.5,0),$a,a,Ga,i,n),mp.set(0,0),Bu.set(1,0),gp.set(1,1);let s=e.ray.intersectTriangle(fl,ro,pl,!1,eo);if(s===null&&(ml(ro.set(-.5,.5,0),$a,a,Ga,i,n),Bu.set(0,1),s=e.ray.intersectTriangle(fl,pl,ro,!1,eo),s===null))return;let o=e.ray.origin.distanceTo(eo);o<e.near||o>e.far||t.push({distance:o,point:eo.clone(),uv:qa.getInterpolation(eo,fl,ro,pl,mp,Bu,gp,new ct),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ml(e,t,r,i,n,a){Wa.subVectors(e,r).addScalar(.5).multiply(i),n!==void 0?(to.x=a*Wa.x-n*Wa.y,to.y=n*Wa.x+a*Wa.y):to.copy(Wa),e.copy(t),e.x+=to.x,e.y+=to.y,e.applyMatrix4(Am)}var Rm=class extends _i{constructor(e=null,t=1,r=1,i,n,a,s,o,l=Kr,c=Kr,h,p){super(null,a,s,o,l,c,i,n,h,p),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hu=new Z,dx=new Z,fx=new ft,ta=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=Hu.subVectors(r,t).cross(dx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let r=e.delta(Hu),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/i;return n<0||n>1?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||fx.getNormalMatrix(e),i=this.coplanarPoint(Hu).applyMatrix4(e),n=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jn=new Fl,px=new ct(.5,.5),gl=new Z,po=class{constructor(e=new ta,t=new ta,r=new ta,i=new ta,n=new ta,a=new ta){this.planes=[e,t,r,i,n,a]}set(e,t,r,i,n,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(i),s[4].copy(n),s[5].copy(a),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ci,r=!1){let i=this.planes,n=e.elements,a=n[0],s=n[1],o=n[2],l=n[3],c=n[4],h=n[5],p=n[6],f=n[7],x=n[8],v=n[9],g=n[10],m=n[11],u=n[12],_=n[13],d=n[14],y=n[15];if(i[0].setComponents(l-a,f-c,m-x,y-u).normalize(),i[1].setComponents(l+a,f+c,m+x,y+u).normalize(),i[2].setComponents(l+s,f+h,m+v,y+_).normalize(),i[3].setComponents(l-s,f-h,m-v,y-_).normalize(),r)i[4].setComponents(o,p,g,d).normalize(),i[5].setComponents(l-o,f-p,m-g,y-d).normalize();else if(i[4].setComponents(l-o,f-p,m-g,y-d).normalize(),t===Ci)i[5].setComponents(l+o,f+p,m+g,y+d).normalize();else if(t===Pl)i[5].setComponents(o,p,g,d).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){Jn.center.set(0,0,0);let t=px.distanceTo(e.center);return Jn.radius=.7071067811865476+t,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(gl.x=i.normal.x>0?e.max.x:e.min.x,gl.y=i.normal.y>0?e.max.y:e.min.y,gl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(gl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zl=class extends la{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ul=new Z,kl=new Z,vp=new Ut,io=new fm,vl=new Fl,Vu=new Z,xp=new Z,mx=class extends Or{constructor(e=new tr,t=new zl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[0];for(let i=1,n=t.count;i<n;i++)Ul.fromBufferAttribute(t,i-1),kl.fromBufferAttribute(t,i),r[i]=r[i-1],r[i]+=Ul.distanceTo(kl);e.setAttribute("lineDistance",new Bt(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let r=this.geometry,i=this.matrixWorld,n=e.params.Line.threshold,a=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),vl.copy(r.boundingSphere),vl.applyMatrix4(i),vl.radius+=n,e.ray.intersectsSphere(vl)===!1)return;vp.copy(i).invert(),io.copy(e.ray).applyMatrix4(vp);let s=n/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,c=r.index,h=r.attributes.position;if(c!==null){let p=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=p,v=f-1;x<v;x+=l){let g=c.getX(x),m=c.getX(x+1),u=xl(this,e,io,o,g,m,x);u&&t.push(u)}if(this.isLineLoop){let x=c.getX(f-1),v=c.getX(p),g=xl(this,e,io,o,x,v,f-1);g&&t.push(g)}}else{let p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=p,v=f-1;x<v;x+=l){let g=xl(this,e,io,o,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=xl(this,e,io,o,f-1,p,f-1);x&&t.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,n=r.length;i<n;i++){let a=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function xl(e,t,r,i,n,a,s){let o=e.geometry.attributes.position;if(Ul.fromBufferAttribute(o,n),kl.fromBufferAttribute(o,a),r.distanceSqToSegment(Ul,kl,Vu,xp)>i)return;Vu.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(Vu);if(!(l<t.near||l>t.far))return{distance:l,point:xp.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var _p=new Z,yp=new Z,Qh=class extends mx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[];for(let i=0,n=t.count;i<n;i+=2)_p.fromBufferAttribute(t,i),yp.fromBufferAttribute(t,i+1),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+_p.distanceTo(yp);e.setAttribute("lineDistance",new Bt(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ol=class extends _i{constructor(e,t,r=an,i,n,a,s=Kr,o=Kr,l,c=lo,h=1){if(c!==lo&&c!==co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:h};super(p,i,n,a,s,o,c,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Kh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Lm=class extends _i{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ca=class Im extends tr{constructor(t=1,r=1,i=1,n=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:i,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),a=Math.floor(a);let h=[],p=[],f=[],x=[],v=0,g=[],m=i/2,u=0;_(),s===!1&&(t>0&&d(!0),r>0&&d(!1)),this.setIndex(h),this.setAttribute("position",new Bt(p,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(x,2));function _(){let y=new Z,M=new Z,b=0,S=(r-t)/i;for(let E=0;E<=a;E++){let T=[],w=E/a,C=w*(r-t)+t;for(let R=0;R<=n;R++){let A=R/n,L=A*l+o,U=Math.sin(L),I=Math.cos(L);M.x=C*U,M.y=-w*i+m,M.z=C*I,p.push(M.x,M.y,M.z),y.set(U,S,I).normalize(),f.push(y.x,y.y,y.z),x.push(A,1-w),T.push(v++)}g.push(T)}for(let E=0;E<n;E++)for(let T=0;T<a;T++){let w=g[T][E],C=g[T+1][E],R=g[T+1][E+1],A=g[T][E+1];(t>0||T!==0)&&(h.push(w,C,A),b+=3),(r>0||T!==a-1)&&(h.push(C,R,A),b+=3)}c.addGroup(u,b,0),u+=b}function d(y){let M=v,b=new ct,S=new Z,E=0,T=y===!0?t:r,w=y===!0?1:-1;for(let R=1;R<=n;R++)p.push(0,m*w,0),f.push(0,w,0),x.push(.5,.5),v++;let C=v;for(let R=0;R<=n;R++){let A=R/n*l+o,L=Math.cos(A),U=Math.sin(A);S.x=T*U,S.y=m*w,S.z=T*L,p.push(S.x,S.y,S.z),f.push(0,w,0),b.x=L*.5+.5,b.y=U*.5*w+.5,x.push(b.x,b.y),v++}for(let R=0;R<n;R++){let A=M+R,L=C+R;y===!0?h.push(L,L+1,A):h.push(L+1,L,A),E+=3}c.addGroup(u,E,y===!0?1:2),u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Im(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gx=class Pm extends tr{constructor(t=[],r=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:r,radius:i,detail:n};let a=[],s=[];o(n),c(i),h(),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(a.slice(),3)),this.setAttribute("uv",new Bt(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let d=new Z,y=new Z,M=new Z;for(let b=0;b<r.length;b+=3)x(r[b+0],d),x(r[b+1],y),x(r[b+2],M),l(d,y,M,_)}function l(_,d,y,M){let b=M+1,S=[];for(let E=0;E<=b;E++){S[E]=[];let T=_.clone().lerp(y,E/b),w=d.clone().lerp(y,E/b),C=b-E;for(let R=0;R<=C;R++)R===0&&E===b?S[E][R]=T:S[E][R]=T.clone().lerp(w,R/C)}for(let E=0;E<b;E++)for(let T=0;T<2*(b-E)-1;T++){let w=Math.floor(T/2);T%2===0?(f(S[E][w+1]),f(S[E+1][w]),f(S[E][w])):(f(S[E][w+1]),f(S[E+1][w+1]),f(S[E+1][w]))}}function c(_){let d=new Z;for(let y=0;y<a.length;y+=3)d.x=a[y+0],d.y=a[y+1],d.z=a[y+2],d.normalize().multiplyScalar(_),a[y+0]=d.x,a[y+1]=d.y,a[y+2]=d.z}function h(){let _=new Z;for(let d=0;d<a.length;d+=3){_.x=a[d+0],_.y=a[d+1],_.z=a[d+2];let y=m(_)/2/Math.PI+.5,M=u(_)/Math.PI+.5;s.push(y,1-M)}v(),p()}function p(){for(let _=0;_<s.length;_+=6){let d=s[_+0],y=s[_+2],M=s[_+4],b=Math.max(d,y,M),S=Math.min(d,y,M);b>.9&&S<.1&&(d<.2&&(s[_+0]+=1),y<.2&&(s[_+2]+=1),M<.2&&(s[_+4]+=1))}}function f(_){a.push(_.x,_.y,_.z)}function x(_,d){let y=_*3;d.x=t[y+0],d.y=t[y+1],d.z=t[y+2]}function v(){let _=new Z,d=new Z,y=new Z,M=new Z,b=new ct,S=new ct,E=new ct;for(let T=0,w=0;T<a.length;T+=9,w+=6){_.set(a[T+0],a[T+1],a[T+2]),d.set(a[T+3],a[T+4],a[T+5]),y.set(a[T+6],a[T+7],a[T+8]),b.set(s[w+0],s[w+1]),S.set(s[w+2],s[w+3]),E.set(s[w+4],s[w+5]),M.copy(_).add(d).add(y).divideScalar(3);let C=m(M);g(b,w+0,_,C),g(S,w+2,d,C),g(E,w+4,y,C)}}function g(_,d,y,M){M<0&&_.x===1&&(s[d]=_.x-1),y.x===0&&y.z===0&&(s[d]=M/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function u(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pm(t.vertices,t.indices,t.radius,t.details)}},Dm=class Um extends gx{constructor(t=1,r=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,r),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:r}}static fromJSON(t){return new Um(t.radius,t.detail)}},Ii=class km extends tr{constructor(t=1,r=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:n};let a=t/2,s=r/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,p=t/o,f=r/l,x=[],v=[],g=[],m=[];for(let u=0;u<h;u++){let _=u*f-s;for(let d=0;d<c;d++){let y=d*p-a;v.push(y,-_,0),g.push(0,0,1),m.push(d/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let _=0;_<o;_++){let d=_+c*u,y=_+c*(u+1),M=_+1+c*(u+1),b=_+1+c*u;x.push(d,y,b),x.push(y,M,b)}this.setIndex(x),this.setAttribute("position",new Bt(v,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new km(t.width,t.height,t.widthSegments,t.heightSegments)}},Bl=class Nm extends tr{constructor(t=1,r=32,i=16,n=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:i,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},r=Math.max(3,Math.floor(r)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],p=new Z,f=new Z,x=[],v=[],g=[],m=[];for(let u=0;u<=i;u++){let _=[],d=u/i,y=0;u===0&&s===0?y=.5/r:u===i&&l===Math.PI&&(y=-.5/r);for(let M=0;M<=r;M++){let b=M/r;p.x=-t*Math.cos(n+b*a)*Math.sin(s+d*o),p.y=t*Math.cos(s+d*o),p.z=t*Math.sin(n+b*a)*Math.sin(s+d*o),v.push(p.x,p.y,p.z),f.copy(p).normalize(),g.push(f.x,f.y,f.z),m.push(b+y,1-d),_.push(c++)}h.push(_)}for(let u=0;u<i;u++)for(let _=0;_<r;_++){let d=h[u][_+1],y=h[u][_],M=h[u+1][_],b=h[u+1][_+1];(u!==0||s>0)&&x.push(d,y,b),(u!==i-1||l<Math.PI)&&x.push(y,M,b)}this.setIndex(x),this.setAttribute("position",new Bt(v,3)),this.setAttribute("normal",new Bt(g,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nm(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},mo=class extends la{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=am,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Li,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vx=class extends la{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xx=class extends la{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _l(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function _x(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Hl=class{constructor(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],n=t[r-1];r:{e:{let a;t:{i:if(!(e<i)){for(let s=r+2;;){if(i===void 0){if(e<n)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(n=i,i=t[++r],e<i)break e}a=t.length;break t}if(!(e>=n)){let s=t[1];e<s&&(r=2,n=s);for(let o=r-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(i=n,n=t[--r-1],e>=n)break e}a=r,r=0;break t}break r}for(;r<a;){let s=r+a>>>1;e<t[s]?a=s:r=s+1}if(i=t[r],n=t[r-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,n,i)}return this.interpolate_(r,n,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,n=e*i;for(let a=0;a!==i;++a)t[a]=r[n+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},yx=class extends Hl{constructor(e,t,r,i){super(e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jf,endingEnd:jf}}intervalChanged_(e,t,r){let i=this.parameterPositions,n=e-2,a=e+1,s=i[n],o=i[a];if(s===void 0)switch(this.getSettings_().endingStart){case qf:n=e,s=2*t-r;break;case Xf:n=i.length-2,s=t+i[n]-i[n+1];break;default:n=e,s=r}if(o===void 0)switch(this.getSettings_().endingEnd){case qf:a=e,o=2*r-t;break;case Xf:a=1,o=r+i[1]-i[0];break;default:a=e-1,o=t}let l=(r-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-r),this._offsetPrev=n*c,this._offsetNext=a*c}interpolate_(e,t,r,i){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,p=this._weightPrev,f=this._weightNext,x=(r-t)/(i-t),v=x*x,g=v*x,m=-p*g+2*p*v-p*x,u=(1+p)*g+(-1.5-2*p)*v+(-.5+p)*x+1,_=(-1-f)*g+(1.5+f)*v+.5*x,d=f*g-f*v;for(let y=0;y!==s;++y)n[y]=m*a[c+y]+u*a[l+y]+_*a[o+y]+d*a[h+y];return n}},bx=class extends Hl{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(r-t)/(i-t),h=1-c;for(let p=0;p!==s;++p)n[p]=a[l+p]*h+a[o+p]*c;return n}},Mx=class extends Hl{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Pi=class{constructor(e,t,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_l(t,this.TimeBufferType),this.values=_l(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:_l(e.times,Array),values:_l(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i)}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new Mx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ll:t=this.InterpolantFactoryMethodDiscrete;break;case zh:t=this.InterpolantFactoryMethodLinear;break;case gu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ll;case this.InterpolantFactoryMethodLinear:return zh;case this.InterpolantFactoryMethodSmooth:return gu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e}return this}trim(e,t){let r=this.times,i=r.length,n=0,a=i-1;for(;n!==i&&r[n]<e;)++n;for(;a!==-1&&r[a]>t;)--a;if(++a,n!==0||a!==i){n>=a&&(a=Math.max(a,1),n=a-1);let s=this.getValueSize();this.times=r.slice(n,a),this.values=this.values.slice(n*s,a*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,n=r.length;n===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==n;s++){let o=r[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,a),e=!1;break}a=o}if(i!==void 0&&_x(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===gu,n=e.length-1,a=1;for(let s=1;s<n;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(i)o=!0;else{let h=s*r,p=h-r,f=h+r;for(let x=0;x!==r;++x){let v=t[h+x];if(v!==t[p+x]||v!==t[f+x]){o=!0;break}}}if(o){if(s!==a){e[a]=e[s];let h=s*r,p=a*r;for(let f=0;f!==r;++f)t[p+f]=t[h+f]}++a}}if(n>0){e[a]=e[n];for(let s=n*r,o=a*r,l=0;l!==r;++l)t[o+l]=t[s+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,i=new r(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=zh;var go=class extends Pi{constructor(e,t,r){super(e,t,r)}};go.prototype.ValueTypeName="bool";go.prototype.ValueBufferType=Array;go.prototype.DefaultInterpolation=Ll;go.prototype.InterpolantFactoryMethodLinear=void 0;go.prototype.InterpolantFactoryMethodSmooth=void 0;var Sx=class extends Pi{constructor(e,t,r,i){super(e,t,r,i)}};Sx.prototype.ValueTypeName="color";var wx=class extends Pi{constructor(e,t,r,i){super(e,t,r,i)}};wx.prototype.ValueTypeName="number";var Tx=class extends Hl{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=(r-t)/(i-t),l=e*s;for(let c=l+s;l!==c;l+=4)xi.slerpFlat(n,0,a,l-s,a,l,o);return n}},Fm=class extends Pi{constructor(e,t,r,i){super(e,t,r,i)}InterpolantFactoryMethodLinear(e){return new Tx(this.times,this.values,this.getValueSize(),e)}};Fm.prototype.ValueTypeName="quaternion";Fm.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends Pi{constructor(e,t,r){super(e,t,r)}};vo.prototype.ValueTypeName="string";vo.prototype.ValueBufferType=Array;vo.prototype.DefaultInterpolation=Ll;vo.prototype.InterpolantFactoryMethodLinear=void 0;vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ex=class extends Pi{constructor(e,t,r,i){super(e,t,r,i)}};Ex.prototype.ValueTypeName="vector";var Ax=class{constructor(e,t,r){let i=this,n=!1,a=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.abortController=new AbortController,this.itemStart=function(c){s++,n===!1&&i.onStart!==void 0&&i.onStart(c,a,s),n=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,s),a===s&&(n=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,p=l.length;h<p;h+=2){let f=l[h],x=l[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Cx=new Ax,Rx=class{constructor(e){this.manager=e!==void 0?e:Cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let r=this;return new Promise(function(i,n){r.load(e,i,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Rx.DEFAULT_MATERIAL_NAME="__DEFAULT";var ed=class extends Or{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vl=class extends ed{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Or.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gu=new Ut,bp=new Z,Mp=new Z,zm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new po,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,r=this.matrix;bp.setFromMatrixPosition(e.matrixWorld),t.position.copy(bp),Mp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Mp),t.updateMatrixWorld(),Gu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Gu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Sp=new Ut,no=new Z,$u=new Z,Lx=class extends zm{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(e,t=0){let r=this.camera,i=this.matrix,n=e.distance||r.far;n!==r.far&&(r.far=n,r.updateProjectionMatrix()),no.setFromMatrixPosition(e.matrixWorld),r.position.copy(no),$u.copy(r.position),$u.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt($u),r.updateMatrixWorld(),i.makeTranslation(-no.x,-no.y,-no.z),Sp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sp,r.coordinateSystem,r.reversedDepth)}},Om=class extends ed{constructor(e,t,r=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=i,this.shadow=new Lx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Fn=class extends Mm{constructor(e=-1,t=1,r=1,i=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,n=r-e,a=r+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=l*this.view.offsetX,a=n+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(n,a,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ix=class extends zm{constructor(){super(new Fn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends ed{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Or.DEFAULT_UP),this.updateMatrix(),this.target=new Or,this.shadow=new Ix}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Px=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},td="\\[\\]\\.:\\/",Dx=new RegExp("["+td+"]","g"),rd="[^"+td+"]",Ux="[^"+td.replace("\\.","")+"]",kx=/((?:WC+[\/:])*)/.source.replace("WC",rd),Nx=/(WCOD+)?/.source.replace("WCOD",Ux),Fx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rd),zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rd),Ox=new RegExp("^"+kx+Nx+Fx+zx+"$"),Bx=["material","materials","bones","map"],Hx=class{constructor(e,t,r){let i=r||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=r.length;i!==n;++i)r[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},Kt=class Za{constructor(t,r,i){this.path=r,this.parsedPath=i||Za.parseTrackName(r),this.node=Za.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,i){return t&&t.isAnimationObjectGroup?new Za.Composite(t,r,i):new Za(t,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dx,"")}static parseTrackName(t){let r=Ox.exec(t);if(r===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=i.nodeName.substring(n+1);Bx.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(r);if(i!==void 0)return i}if(t.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===r||o.uuid===r)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)t[r++]=i[n]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,i=r.objectName,n=r.propertyName,a=r.propertyIndex;if(t||(t=Za.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=r.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[n];if(s===void 0){let c=r.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=Hx;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _w=new Float32Array(1);function wp(e,t,r,i){let n=Vx(i);switch(r){case tm:return e*t;case im:return e*t/n.components*n.byteLength;case Xh:return e*t/n.components*n.byteLength;case nm:return e*t*2/n.components*n.byteLength;case Zh:return e*t*2/n.components*n.byteLength;case rm:return e*t*3/n.components*n.byteLength;case vi:return e*t*4/n.components*n.byteLength;case Yh:return e*t*4/n.components*n.byteLength;case Sl:case wl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tl:case El:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case hh:case fh:return Math.max(e,16)*Math.max(t,8)/4;case uh:case dh:return Math.max(e,8)*Math.max(t,8)/2;case ph:case mh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case gh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case vh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case _h:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case yh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case bh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case wh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Th:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ch:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Rh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Lh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ih:case Ph:case Dh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Uh:case kh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Nh:case Fh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function Vx(e){switch(e){case Ri:case Kp:return{byteLength:1,components:1};case so:case Jp:case ho:return{byteLength:2,components:1};case jh:case qh:return{byteLength:2,components:4};case an:case Wh:case rn:return{byteLength:4,components:1};case Qp:case em:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bm(){let e=null,t=!1,r=null,i=null;function n(a,s){r(a,s),i=e.requestAnimationFrame(n)}return{start:function(){t!==!0&&r!==null&&(i=e.requestAnimationFrame(n),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){r=a},setContext:function(a){e=a}}}function Gx(e){let t=new WeakMap;function r(o,l){let c=o.array,h=o.usage,p=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,h),o.onUploadCallback();let x;if(c instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=e.HALF_FLOAT:x=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=e.SHORT;else if(c instanceof Uint32Array)x=e.UNSIGNED_INT;else if(c instanceof Int32Array)x=e.INT;else if(c instanceof Int8Array)x=e.BYTE;else if(c instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function i(o,l,c){let h=l.array,p=l.updateRanges;if(e.bindBuffer(c,o),p.length===0)e.bufferSubData(c,0,h);else{p.sort((x,v)=>x.start-v.start);let f=0;for(let x=1;x<p.length;x++){let v=p[f],g=p[x];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++f,p[f]=g)}p.length=f+1;for(let x=0,v=p.length;x<v;x++){let g=p[x];e.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,r(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:s}}var $x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wx=`#ifdef USE_ALPHAHASH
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
#endif`,jx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yx=`#ifdef USE_AOMAP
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
#endif`,Kx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jx=`#ifdef USE_BATCHING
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
#endif`,Qx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,i_=`#ifdef USE_IRIDESCENCE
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
#endif`,n_=`#ifdef USE_BUMPMAP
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
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,c_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,u_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,d_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,f_=`#define PI 3.141592653589793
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
} // validated`,p_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,m_=`vec3 transformedNormal = objectNormal;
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
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,__=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y_="gl_FragColor = linearToOutputTexel( gl_FragColor );",b_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M_=`#ifdef USE_ENVMAP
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
#endif`,S_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,T_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E_=`#ifdef USE_ENVMAP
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
#endif`,A_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,C_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,R_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I_=`#ifdef USE_GRADIENTMAP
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
}`,P_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,U_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k_=`uniform bool receiveShadow;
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
#endif`,N_=`#ifdef USE_ENVMAP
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
#endif`,F_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,O_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,B_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H_=`PhysicalMaterial material;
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
#endif`,V_=`struct PhysicalMaterial {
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
}`,G_=`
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
#endif`,$_=`#if defined( RE_IndirectDiffuse )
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
#endif`,W_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,J_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Q_=`#if defined( USE_POINTS_UV )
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
#endif`,e3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,r3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,n3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a3=`#ifdef USE_MORPHTARGETS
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
#endif`,s3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,d3=`#ifdef USE_NORMALMAP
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
#endif`,f3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,b3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C3=`float getShadowMask() {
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
}`,R3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L3=`#ifdef USE_SKINNING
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
#endif`,I3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,P3=`#ifdef USE_SKINNING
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
#endif`,D3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,F3=`#ifdef USE_TRANSMISSION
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
#endif`,z3=`#ifdef USE_TRANSMISSION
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
#endif`,O3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,G3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$3=`uniform sampler2D t2D;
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
}`,W3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z3=`#include <common>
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
}`,Y3=`#if DEPTH_PACKING == 3200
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
}`,K3=`#define DISTANCE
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
}`,J3=`#define DISTANCE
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
}`,Q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ey=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ty=`uniform float scale;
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
}`,ry=`uniform vec3 diffuse;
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
}`,iy=`#include <common>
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
}`,ny=`uniform vec3 diffuse;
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
}`,ay=`#define LAMBERT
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
}`,sy=`#define LAMBERT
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
}`,oy=`#define MATCAP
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
}`,ly=`#define MATCAP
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
}`,cy=`#define NORMAL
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
}`,uy=`#define NORMAL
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
}`,hy=`#define PHONG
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
}`,dy=`#define PHONG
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
}`,fy=`#define STANDARD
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
}`,py=`#define STANDARD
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
}`,my=`#define TOON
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
}`,gy=`#define TOON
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
}`,vy=`uniform float size;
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
}`,xy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,yy=`uniform vec3 color;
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
}`,by=`uniform float rotation;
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
}`,My=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:$x,alphahash_pars_fragment:Wx,alphamap_fragment:jx,alphamap_pars_fragment:qx,alphatest_fragment:Xx,alphatest_pars_fragment:Zx,aomap_fragment:Yx,aomap_pars_fragment:Kx,batching_pars_vertex:Jx,batching_vertex:Qx,begin_vertex:e_,beginnormal_vertex:t_,bsdfs:r_,iridescence_fragment:i_,bumpmap_pars_fragment:n_,clipping_planes_fragment:a_,clipping_planes_pars_fragment:s_,clipping_planes_pars_vertex:o_,clipping_planes_vertex:l_,color_fragment:c_,color_pars_fragment:u_,color_pars_vertex:h_,color_vertex:d_,common:f_,cube_uv_reflection_fragment:p_,defaultnormal_vertex:m_,displacementmap_pars_vertex:g_,displacementmap_vertex:v_,emissivemap_fragment:x_,emissivemap_pars_fragment:__,colorspace_fragment:y_,colorspace_pars_fragment:b_,envmap_fragment:M_,envmap_common_pars_fragment:S_,envmap_pars_fragment:w_,envmap_pars_vertex:T_,envmap_physical_pars_fragment:N_,envmap_vertex:E_,fog_vertex:A_,fog_pars_vertex:C_,fog_fragment:R_,fog_pars_fragment:L_,gradientmap_pars_fragment:I_,lightmap_pars_fragment:P_,lights_lambert_fragment:D_,lights_lambert_pars_fragment:U_,lights_pars_begin:k_,lights_toon_fragment:F_,lights_toon_pars_fragment:z_,lights_phong_fragment:O_,lights_phong_pars_fragment:B_,lights_physical_fragment:H_,lights_physical_pars_fragment:V_,lights_fragment_begin:G_,lights_fragment_maps:$_,lights_fragment_end:W_,logdepthbuf_fragment:j_,logdepthbuf_pars_fragment:q_,logdepthbuf_pars_vertex:X_,logdepthbuf_vertex:Z_,map_fragment:Y_,map_pars_fragment:K_,map_particle_fragment:J_,map_particle_pars_fragment:Q_,metalnessmap_fragment:e3,metalnessmap_pars_fragment:t3,morphinstance_vertex:r3,morphcolor_vertex:i3,morphnormal_vertex:n3,morphtarget_pars_vertex:a3,morphtarget_vertex:s3,normal_fragment_begin:o3,normal_fragment_maps:l3,normal_pars_fragment:c3,normal_pars_vertex:u3,normal_vertex:h3,normalmap_pars_fragment:d3,clearcoat_normal_fragment_begin:f3,clearcoat_normal_fragment_maps:p3,clearcoat_pars_fragment:m3,iridescence_pars_fragment:g3,opaque_fragment:v3,packing:x3,premultiplied_alpha_fragment:_3,project_vertex:y3,dithering_fragment:b3,dithering_pars_fragment:M3,roughnessmap_fragment:S3,roughnessmap_pars_fragment:w3,shadowmap_pars_fragment:T3,shadowmap_pars_vertex:E3,shadowmap_vertex:A3,shadowmask_pars_fragment:C3,skinbase_vertex:R3,skinning_pars_vertex:L3,skinning_vertex:I3,skinnormal_vertex:P3,specularmap_fragment:D3,specularmap_pars_fragment:U3,tonemapping_fragment:k3,tonemapping_pars_fragment:N3,transmission_fragment:F3,transmission_pars_fragment:z3,uv_pars_fragment:O3,uv_pars_vertex:B3,uv_vertex:H3,worldpos_vertex:V3,background_vert:G3,background_frag:$3,backgroundCube_vert:W3,backgroundCube_frag:j3,cube_vert:q3,cube_frag:X3,depth_vert:Z3,depth_frag:Y3,distanceRGBA_vert:K3,distanceRGBA_frag:J3,equirect_vert:Q3,equirect_frag:ey,linedashed_vert:ty,linedashed_frag:ry,meshbasic_vert:iy,meshbasic_frag:ny,meshlambert_vert:ay,meshlambert_frag:sy,meshmatcap_vert:oy,meshmatcap_frag:ly,meshnormal_vert:cy,meshnormal_frag:uy,meshphong_vert:hy,meshphong_frag:dy,meshphysical_vert:fy,meshphysical_frag:py,meshtoon_vert:my,meshtoon_frag:gy,points_vert:vy,points_frag:xy,shadow_vert:_y,shadow_frag:yy,sprite_vert:by,sprite_frag:My},De={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Ei={basic:{uniforms:zr([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:zr([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ne(0)}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:zr([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:zr([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:zr([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new Ne(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:zr([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:zr([De.points,De.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:zr([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:zr([De.common,De.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:zr([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:zr([De.sprite,De.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distanceRGBA:{uniforms:zr([De.common,De.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distanceRGBA_vert,fragmentShader:vt.distanceRGBA_frag},shadow:{uniforms:zr([De.lights,De.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Ei.physical={uniforms:zr([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var yl={r:0,b:0,g:0},Qn=new Li,Sy=new Ut;function wy(e,t,r,i,n,a,s){let o=new Ne(0),l=a===!0?0:1,c,h,p=null,f=0,x=null;function v(d){let y=d.isScene===!0?d.background:null;return y&&y.isTexture&&(y=(d.backgroundBlurriness>0?r:t).get(y)),y}function g(d){let y=!1,M=v(d);M===null?u(o,l):M&&M.isColor&&(u(M,1),y=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(d,y){let M=v(y);M&&(M.isCubeTexture||M.mapping===Nl)?(h===void 0&&(h=new Pt(new fo(1,1,1),new er({name:"BackgroundCubeMaterial",uniforms:is(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Qn.copy(y.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sy.makeRotationFromEuler(Qn)),h.material.toneMapped=It.getTransfer(M.colorSpace)!==zt,(p!==M||f!==M.version||x!==e.toneMapping)&&(h.material.needsUpdate=!0,p=M,f=M.version,x=e.toneMapping),h.layers.enableAll(),d.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Pt(new Ii(2,2),new er({name:"BackgroundMaterial",uniforms:is(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=It.getTransfer(M.colorSpace)!==zt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(p!==M||f!==M.version||x!==e.toneMapping)&&(c.material.needsUpdate=!0,p=M,f=M.version,x=e.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function u(d,y){d.getRGB(yl,bm(e)),i.buffers.color.setClear(yl.r,yl.g,yl.b,y,s)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(d,y=1){o.set(d),l=y,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,u(o,l)},render:g,addToRenderList:m,dispose:_}}function Ty(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},n=f(null),a=n,s=!1;function o(w,C,R,A,L){let U=!1,I=p(A,R,C);a!==I&&(a=I,c(a.object)),U=x(w,A,R,L),U&&v(w,A,R,L),L!==null&&t.update(L,e.ELEMENT_ARRAY_BUFFER),(U||s)&&(s=!1,y(w,C,R,A),L!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return e.createVertexArray()}function c(w){return e.bindVertexArray(w)}function h(w){return e.deleteVertexArray(w)}function p(w,C,R){let A=R.wireframe===!0,L=i[w.id];L===void 0&&(L={},i[w.id]=L);let U=L[C.id];U===void 0&&(U={},L[C.id]=U);let I=U[A];return I===void 0&&(I=f(l()),U[A]=I),I}function f(w){let C=[],R=[],A=[];for(let L=0;L<r;L++)C[L]=0,R[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:A,object:w,attributes:{},index:null}}function x(w,C,R,A){let L=a.attributes,U=C.attributes,I=0,F=R.getAttributes();for(let D in F)if(F[D].location>=0){let O=L[D],V=U[D];if(V===void 0&&(D==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),D==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),O===void 0||O.attribute!==V||V&&O.data!==V.data)return!0;I++}return a.attributesNum!==I||a.index!==A}function v(w,C,R,A){let L={},U=C.attributes,I=0,F=R.getAttributes();for(let D in F)if(F[D].location>=0){let O=U[D];O===void 0&&(D==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),D==="instanceColor"&&w.instanceColor&&(O=w.instanceColor));let V={};V.attribute=O,O&&O.data&&(V.data=O.data),L[D]=V,I++}a.attributes=L,a.attributesNum=I,a.index=A}function g(){let w=a.newAttributes;for(let C=0,R=w.length;C<R;C++)w[C]=0}function m(w){u(w,0)}function u(w,C){let R=a.newAttributes,A=a.enabledAttributes,L=a.attributeDivisors;R[w]=1,A[w]===0&&(e.enableVertexAttribArray(w),A[w]=1),L[w]!==C&&(e.vertexAttribDivisor(w,C),L[w]=C)}function _(){let w=a.newAttributes,C=a.enabledAttributes;for(let R=0,A=C.length;R<A;R++)C[R]!==w[R]&&(e.disableVertexAttribArray(R),C[R]=0)}function d(w,C,R,A,L,U,I){I===!0?e.vertexAttribIPointer(w,C,R,L,U):e.vertexAttribPointer(w,C,R,A,L,U)}function y(w,C,R,A){g();let L=A.attributes,U=R.getAttributes(),I=C.defaultAttributeValues;for(let F in U){let D=U[F];if(D.location>=0){let O=L[F];if(O===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),O!==void 0){let V=O.normalized,X=O.itemSize,Q=t.get(O);if(Q===void 0)continue;let ae=Q.buffer,de=Q.type,q=Q.bytesPerElement,ee=de===e.INT||de===e.UNSIGNED_INT||O.gpuType===Wh;if(O.isInterleavedBufferAttribute){let re=O.data,he=re.stride,K=O.offset;if(re.isInstancedInterleavedBuffer){for(let ne=0;ne<D.locationSize;ne++)u(D.location+ne,re.meshPerAttribute);w.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ne=0;ne<D.locationSize;ne++)m(D.location+ne);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let ne=0;ne<D.locationSize;ne++)d(D.location+ne,X/D.locationSize,de,V,he*q,(K+X/D.locationSize*ne)*q,ee)}else{if(O.isInstancedBufferAttribute){for(let re=0;re<D.locationSize;re++)u(D.location+re,O.meshPerAttribute);w.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let re=0;re<D.locationSize;re++)m(D.location+re);e.bindBuffer(e.ARRAY_BUFFER,ae);for(let re=0;re<D.locationSize;re++)d(D.location+re,X/D.locationSize,de,V,X*q,X/D.locationSize*re*q,ee)}}else if(I!==void 0){let V=I[F];if(V!==void 0)switch(V.length){case 2:e.vertexAttrib2fv(D.location,V);break;case 3:e.vertexAttrib3fv(D.location,V);break;case 4:e.vertexAttrib4fv(D.location,V);break;default:e.vertexAttrib1fv(D.location,V)}}}}_()}function M(){E();for(let w in i){let C=i[w];for(let R in C){let A=C[R];for(let L in A)h(A[L].object),delete A[L];delete C[R]}delete i[w]}}function b(w){if(i[w.id]===void 0)return;let C=i[w.id];for(let R in C){let A=C[R];for(let L in A)h(A[L].object),delete A[L];delete C[R]}delete i[w.id]}function S(w){for(let C in i){let R=i[C];if(R[w.id]===void 0)continue;let A=R[w.id];for(let L in A)h(A[L].object),delete A[L];delete R[w.id]}}function E(){T(),s=!0,a!==n&&(a=n,c(a.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function Ey(e,t,r){let i;function n(c){i=c}function a(c,h){e.drawArrays(i,c,h),r.update(h,i,1)}function s(c,h,p){p!==0&&(e.drawArraysInstanced(i,c,h,p),r.update(h,i,p))}function o(c,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,p);let f=0;for(let x=0;x<p;x++)f+=h[x];r.update(f,i,1)}function l(c,h,p,f){if(p===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<c.length;v++)s(c[v],h[v],f[v]);else{x.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,p);let v=0;for(let g=0;g<p;g++)v+=h[g]*f[g];r.update(v,i,1)}}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ay(e,t,r,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=e.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(S){return!(S!==vi&&i.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let E=S===ho&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Ri&&i.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==rn&&!E)}function l(S){if(S==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=r.precision!==void 0?r.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=r.logarithmicDepthBuffer===!0,f=r.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),d=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:x,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:_,maxVaryings:d,maxFragmentUniforms:y,vertexTextures:M,maxSamples:b}}function Cy(e){let t=this,r=null,i=0,n=!1,a=!1,s=new ta,o=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let x=p.length!==0||f||i!==0||n;return n=f,i=p.length,x},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(p,f){r=h(p,f,0)},this.setState=function(p,f,x){let v=p.clippingPlanes,g=p.clipIntersection,m=p.clipShadows,u=e.get(p);if(!n||v===null||v.length===0||a&&!m)a?h(null):c();else{let _=a?0:i,d=_*4,y=u.clippingState||null;l.value=y,y=h(v,f,d,x);for(let M=0;M!==d;++M)y[M]=r[M];u.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(p,f,x,v){let g=p!==null?p.length:0,m=null;if(g!==0){if(m=l.value,v!==!0||m===null){let u=x+g*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<u)&&(m=new Float32Array(u));for(let d=0,y=x;d!==g;++d,y+=4)s.copy(p[d]).applyMatrix4(_,o),s.normal.toArray(m,y),m[y+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Ry(e){let t=new WeakMap;function r(s,o){return o===sh?s.mapping=es:o===oh&&(s.mapping=ts),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===sh||o===oh)if(t.has(s)){let l=t.get(s).texture;return r(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new cx(l.height);return c.fromEquirectangularTexture(e,s),t.set(s,c),s.addEventListener("dispose",n),r(c.texture,s.mapping)}else return null}}return s}function n(s){let o=s.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var Ka=4,Tp=[.125,.215,.35,.446,.526,.582],na=20,Wu=new Fn,Ep=new Ne,ju=null,qu=0,Xu=0,Zu=!1,ra=(1+Math.sqrt(5))/2,ja=1/ra,Ap=[new Z(-ra,ja,0),new Z(ra,ja,0),new Z(-ja,0,ra),new Z(ja,0,ra),new Z(0,ra,-ja),new Z(0,ra,ja),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Ly=new Z,Cp=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,i=100,n={}){let{size:a=256,position:s=Ly}=n;ju=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Xu=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,r,i,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ju,qu,Xu),this._renderer.xr.enabled=Zu,e.scissorTest=!1,bl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ju=this._renderer.getRenderTarget(),qu=this._renderer.getActiveCubeFace(),Xu=this._renderer.getActiveMipmapLevel(),Zu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:ho,format:vi,colorSpace:rs,depthBuffer:!1},i=Rp(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rp(e,t,r);let{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Iy(n)),this._blurMaterial=Py(n,e,t)}return i}_compileMaterial(e){let t=new Pt(this._lodPlanes[0],e);this._renderer.compile(t,Wu)}_sceneToCubeUV(e,t,r,i,n){let a=new ni(90,1,t,r),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Ep),l.toneMapping=Un,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null));let p=new ln({name:"PMREM.Background",side:vr,depthWrite:!1,depthTest:!1}),f=new Pt(new fo,p),x=!1,v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,x=!0):(p.color.copy(Ep),x=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(a.up.set(0,s[g],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x+o[g],n.y,n.z)):m===1?(a.up.set(0,0,s[g]),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y+o[g],n.z)):(a.up.set(0,s[g],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y,n.z+o[g]));let u=this._cubeSize;bl(i,m*u,g>2?u:0,u,u),l.setRenderTarget(i),x&&l.render(f,a),l.render(e,a)}f.geometry.dispose(),f.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=v}_textureToCubeUV(e,t){let r=this._renderer,i=e.mapping===es||e.mapping===ts;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lp());let n=i?this._cubemapMaterial:this._equirectMaterial,a=new Pt(this._lodPlanes[0],n),s=n.uniforms;s.envMap.value=e;let o=this._cubeSize;bl(t,0,0,3*o,2*o),r.setRenderTarget(t),r.render(a,Wu)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let n=1;n<i;n++){let a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),s=Ap[(i-n-1)%Ap.length];this._blur(e,n-1,n,a,s)}t.autoClear=r}_blur(e,t,r,i,n){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,r,i,"latitudinal",n),this._halfBlur(a,e,r,r,i,"longitudinal",n)}_halfBlur(e,t,r,i,n,a,s){let o=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Pt(this._lodPlanes[i],l),p=l.uniforms,f=this._sizeLods[r]-1,x=isFinite(n)?Math.PI/(2*f):2*Math.PI/(2*na-1),v=n/x,g=isFinite(n)?1+Math.floor(c*v):na;g>na&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${na}`);let m=[],u=0;for(let b=0;b<na;++b){let S=b/v,E=Math.exp(-S*S/2);m.push(E),b===0?u+=E:b<g&&(u+=2*E)}for(let b=0;b<m.length;b++)m[b]=m[b]/u;p.envMap.value=e.texture,p.samples.value=g,p.weights.value=m,p.latitudinal.value=a==="latitudinal",s&&(p.poleAxis.value=s);let{_lodMax:_}=this;p.dTheta.value=x,p.mipInt.value=_-r;let d=this._sizeLods[i],y=3*d*(i>_-Ka?i-_+Ka:0),M=4*(this._cubeSize-d);bl(t,y,M,3*d,2*d),o.setRenderTarget(t),o.render(h,Wu)}};function Iy(e){let t=[],r=[],i=[],n=e,a=e-Ka+1+Tp.length;for(let s=0;s<a;s++){let o=Math.pow(2,n);r.push(o);let l=1/o;s>e-Ka?l=Tp[s-e+Ka-1]:s===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,p=1+c,f=[h,h,p,h,p,p,h,h,p,p,h,p],x=6,v=6,g=3,m=2,u=1,_=new Float32Array(g*v*x),d=new Float32Array(m*v*x),y=new Float32Array(u*v*x);for(let b=0;b<x;b++){let S=b%3*2/3-1,E=b>2?0:-1,T=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];_.set(T,g*v*b),d.set(f,m*v*b);let w=[b,b,b,b,b,b];y.set(w,u*v*b)}let M=new tr;M.setAttribute("position",new Qt(_,g)),M.setAttribute("uv",new Qt(d,m)),M.setAttribute("faceIndex",new Qt(y,u)),t.push(M),n>Ka&&n--}return{lodPlanes:t,sizeLods:r,sigmas:i}}function Rp(e,t,r){let i=new sn(e,t,r);return i.texture.mapping=Nl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bl(e,t,r,i,n){e.viewport.set(t,r,i,n),e.scissor.set(t,r,i,n)}function Py(e,t,r){let i=new Float32Array(na),n=new Z(0,1,0);return new er({name:"SphericalGaussianBlur",defines:{n:na,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:id(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Lp(){return new er({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:id(),fragmentShader:`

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
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function Ip(){return new er({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pn,depthTest:!1,depthWrite:!1})}function id(){return`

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
	`}function Dy(e){let t=new WeakMap,r=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===sh||l===oh,h=l===es||l===ts;if(c||h){let p=t.get(o),f=p!==void 0?p.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return r===null&&(r=new Cp(e)),p=c?r.fromEquirectangular(o,p):r.fromCubemap(o,p),p.texture.pmremVersion=o.pmremVersion,t.set(o,p),p.texture;if(p!==void 0)return p.texture;{let x=o.image;return c&&x&&x.height>0||h&&x&&n(x)?(r===null&&(r=new Cp(e)),p=c?r.fromEquirectangular(o):r.fromCubemap(o),p.texture.pmremVersion=o.pmremVersion,t.set(o,p),o.addEventListener("dispose",a),p.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function s(){t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:s}}function Uy(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=e.getExtension(i)}return t[i]=n,n}return{has:function(i){return r(i)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(i){let n=r(i);return n===null&&uo("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function ky(e,t,r,i){let n={},a=new WeakMap;function s(p){let f=p.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",s),delete n[f.id];let x=a.get(f);x&&(t.remove(x),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,r.memory.geometries--}function o(p,f){return n[f.id]===!0||(f.addEventListener("dispose",s),n[f.id]=!0,r.memory.geometries++),f}function l(p){let f=p.attributes;for(let x in f)t.update(f[x],e.ARRAY_BUFFER)}function c(p){let f=[],x=p.index,v=p.attributes.position,g=0;if(x!==null){let _=x.array;g=x.version;for(let d=0,y=_.length;d<y;d+=3){let M=_[d+0],b=_[d+1],S=_[d+2];f.push(M,b,b,S,S,M)}}else if(v!==void 0){let _=v.array;g=v.version;for(let d=0,y=_.length/3-1;d<y;d+=3){let M=d+0,b=d+1,S=d+2;f.push(M,b,b,S,S,M)}}else return;let m=new(um(f)?xm:vm)(f,1);m.version=g;let u=a.get(p);u&&t.remove(u),a.set(p,m)}function h(p){let f=a.get(p);if(f){let x=p.index;x!==null&&f.version<x.version&&c(p)}else c(p);return a.get(p)}return{get:o,update:l,getWireframeAttribute:h}}function Ny(e,t,r){let i;function n(f){i=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function l(f,x){e.drawElements(i,x,a,f*s),r.update(x,i,1)}function c(f,x,v){v!==0&&(e.drawElementsInstanced(i,x,a,f*s,v),r.update(x,i,v))}function h(f,x,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,a,f,0,v);let g=0;for(let m=0;m<v;m++)g+=x[m];r.update(g,i,1)}function p(f,x,v,g){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/s,x[u],g[u]);else{m.multiDrawElementsInstancedWEBGL(i,x,0,a,f,0,g,0,v);let u=0;for(let _=0;_<v;_++)u+=x[_]*g[_];r.update(u,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function Fy(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=o*(a/3);break;case e.LINES:r.lines+=o*(a/2);break;case e.LINE_STRIP:r.lines+=o*(a-1);break;case e.LINE_LOOP:r.lines+=o*a;break;case e.POINTS:r.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:n,update:i}}function zy(e,t,r){let i=new WeakMap,n=new wt;function a(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==p){let x=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],d=o.morphAttributes.color||[],y=0;v===!0&&(y=1),g===!0&&(y=2),m===!0&&(y=3);let M=o.attributes.position.count*y,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*p),E=new dm(S,M,b,p);E.type=rn,E.needsUpdate=!0;let T=y*4;for(let w=0;w<p;w++){let C=u[w],R=_[w],A=d[w],L=M*b*4*w;for(let U=0;U<C.count;U++){let I=U*T;v===!0&&(n.fromBufferAttribute(C,U),S[L+I+0]=n.x,S[L+I+1]=n.y,S[L+I+2]=n.z,S[L+I+3]=0),g===!0&&(n.fromBufferAttribute(R,U),S[L+I+4]=n.x,S[L+I+5]=n.y,S[L+I+6]=n.z,S[L+I+7]=0),m===!0&&(n.fromBufferAttribute(A,U),S[L+I+8]=n.x,S[L+I+9]=n.y,S[L+I+10]=n.z,S[L+I+11]=A.itemSize===4?n.w:1)}}f={count:p,texture:E,size:new ct(M,b)},i.set(o,f),o.addEventListener("dispose",x)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let x=0;for(let g=0;g<c.length;g++)x+=c[g];let v=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:a}}function Oy(e,t,r,i){let n=new WeakMap;function a(l){let c=i.render.frame,h=l.geometry,p=t.get(l,h);if(n.get(p)!==c&&(t.update(p),n.set(p,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(r.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&r.update(l.instanceColor,e.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;n.get(f)!==c&&(f.update(),n.set(f,c))}return p}function s(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),r.remove(c.instanceMatrix),c.instanceColor!==null&&r.remove(c.instanceColor)}return{update:a,dispose:s}}var Hm=new _i,Pp=new Ol(1,1),Vm=new dm,Gm=new jv,$m=new Sm,Dp=[],Up=[],kp=new Float32Array(16),Np=new Float32Array(9),Fp=new Float32Array(4);function os(e,t,r){let i=e[0];if(i<=0||i>0)return e;let n=t*r,a=Dp[n];if(a===void 0&&(a=new Float32Array(n),Dp[n]=a),t!==0){i.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=r,e[s].toArray(a,o)}return a}function fr(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function pr(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function Gl(e,t){let r=Up[t];r===void 0&&(r=new Int32Array(t),Up[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function By(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function Hy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(fr(r,t))return;e.uniform2fv(this.addr,t),pr(r,t)}}function Vy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(fr(r,t))return;e.uniform3fv(this.addr,t),pr(r,t)}}function Gy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(fr(r,t))return;e.uniform4fv(this.addr,t),pr(r,t)}}function $y(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(fr(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),pr(r,t)}else{if(fr(r,i))return;Fp.set(i),e.uniformMatrix2fv(this.addr,!1,Fp),pr(r,i)}}function Wy(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(fr(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),pr(r,t)}else{if(fr(r,i))return;Np.set(i),e.uniformMatrix3fv(this.addr,!1,Np),pr(r,i)}}function jy(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(fr(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),pr(r,t)}else{if(fr(r,i))return;kp.set(i),e.uniformMatrix4fv(this.addr,!1,kp),pr(r,i)}}function qy(e,t){let r=this.cache;r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function Xy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(fr(r,t))return;e.uniform2iv(this.addr,t),pr(r,t)}}function Zy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(fr(r,t))return;e.uniform3iv(this.addr,t),pr(r,t)}}function Yy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(fr(r,t))return;e.uniform4iv(this.addr,t),pr(r,t)}}function Ky(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function Jy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(fr(r,t))return;e.uniform2uiv(this.addr,t),pr(r,t)}}function Qy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(fr(r,t))return;e.uniform3uiv(this.addr,t),pr(r,t)}}function eb(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(fr(r,t))return;e.uniform4uiv(this.addr,t),pr(r,t)}}function tb(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n);let a;this.type===e.SAMPLER_2D_SHADOW?(Pp.compareFunction=sm,a=Pp):a=Hm,r.setTexture2D(t||a,n)}function rb(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTexture3D(t||Gm,n)}function ib(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTextureCube(t||$m,n)}function nb(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTexture2DArray(t||Vm,n)}function ab(e){switch(e){case 5126:return By;case 35664:return Hy;case 35665:return Vy;case 35666:return Gy;case 35674:return $y;case 35675:return Wy;case 35676:return jy;case 5124:case 35670:return qy;case 35667:case 35671:return Xy;case 35668:case 35672:return Zy;case 35669:case 35673:return Yy;case 5125:return Ky;case 36294:return Jy;case 36295:return Qy;case 36296:return eb;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return rb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return nb}}function sb(e,t){e.uniform1fv(this.addr,t)}function ob(e,t){let r=os(t,this.size,2);e.uniform2fv(this.addr,r)}function lb(e,t){let r=os(t,this.size,3);e.uniform3fv(this.addr,r)}function cb(e,t){let r=os(t,this.size,4);e.uniform4fv(this.addr,r)}function ub(e,t){let r=os(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function hb(e,t){let r=os(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function db(e,t){let r=os(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function fb(e,t){e.uniform1iv(this.addr,t)}function pb(e,t){e.uniform2iv(this.addr,t)}function mb(e,t){e.uniform3iv(this.addr,t)}function gb(e,t){e.uniform4iv(this.addr,t)}function vb(e,t){e.uniform1uiv(this.addr,t)}function xb(e,t){e.uniform2uiv(this.addr,t)}function _b(e,t){e.uniform3uiv(this.addr,t)}function yb(e,t){e.uniform4uiv(this.addr,t)}function bb(e,t,r){let i=this.cache,n=t.length,a=Gl(r,n);fr(i,a)||(e.uniform1iv(this.addr,a),pr(i,a));for(let s=0;s!==n;++s)r.setTexture2D(t[s]||Hm,a[s])}function Mb(e,t,r){let i=this.cache,n=t.length,a=Gl(r,n);fr(i,a)||(e.uniform1iv(this.addr,a),pr(i,a));for(let s=0;s!==n;++s)r.setTexture3D(t[s]||Gm,a[s])}function Sb(e,t,r){let i=this.cache,n=t.length,a=Gl(r,n);fr(i,a)||(e.uniform1iv(this.addr,a),pr(i,a));for(let s=0;s!==n;++s)r.setTextureCube(t[s]||$m,a[s])}function wb(e,t,r){let i=this.cache,n=t.length,a=Gl(r,n);fr(i,a)||(e.uniform1iv(this.addr,a),pr(i,a));for(let s=0;s!==n;++s)r.setTexture2DArray(t[s]||Vm,a[s])}function Tb(e){switch(e){case 5126:return sb;case 35664:return ob;case 35665:return lb;case 35666:return cb;case 35674:return ub;case 35675:return hb;case 35676:return db;case 5124:case 35670:return fb;case 35667:case 35671:return pb;case 35668:case 35672:return mb;case 35669:case 35673:return gb;case 5125:return vb;case 36294:return xb;case 36295:return _b;case 36296:return yb;case 35678:case 36198:case 36298:case 36306:case 35682:return bb;case 35679:case 36299:case 36307:return Mb;case 35680:case 36300:case 36308:case 36293:return Sb;case 36289:case 36303:case 36311:case 36292:return wb}}var Eb=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=ab(t.type)}},Ab=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tb(t.type)}},Cb=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let n=0,a=i.length;n!==a;++n){let s=i[n];s.setValue(e,t[s.id],r)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function zp(e,t){e.seq.push(t),e.map[t.id]=t}function Rb(e,t,r){let i=e.name,n=i.length;for(Yu.lastIndex=0;;){let a=Yu.exec(i),s=Yu.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===n){zp(r,c===void 0?new Eb(o,e,t):new Ab(o,e,t));break}else{let h=r.map[o];h===void 0&&(h=new Cb(o),zp(r,h)),r=h}}}var Rl=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<r;++i){let n=e.getActiveUniform(t,i),a=e.getUniformLocation(t,n.name);Rb(n,a,this)}}setValue(e,t,r,i){let n=this.map[t];n!==void 0&&n.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let n=0,a=t.length;n!==a;++n){let s=t[n],o=r[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,n=e.length;i!==n;++i){let a=e[i];a.id in t&&r.push(a)}return r}};function Op(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}var Lb=37297,Ib=0;function Pb(e,t){let r=e.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,r.length);for(let s=n;s<a;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${r[s]}`)}return i.join(`
`)}var Bp=new ft;function Db(e){It._getMatrix(Bp,It.workingColorSpace,e);let t=`mat3( ${Bp.elements.map(r=>r.toFixed(4))} )`;switch(It.getTransfer(e)){case Il:return[t,"LinearTransferOETF"];case zt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Hp(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),n=(e.getShaderInfoLog(t)||"").trim();if(i&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return r.toUpperCase()+`

`+n+`

`+Pb(e.getShaderSource(t),s)}else return n}function Ub(e,t){let r=Db(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( value.rgb * ${r[0]}, value.a ) );`,"}"].join(`
`)}function kb(e,t){let r;switch(t){case yv:r="Linear";break;case bv:r="Reinhard";break;case Mv:r="Cineon";break;case Sv:r="ACESFilmic";break;case Tv:r="AgX";break;case Ev:r="Neutral";break;case wv:r="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),r="Linear"}return"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var Ml=new Z;function Nb(){It.getLuminanceCoefficients(Ml);let e=Ml.x.toFixed(4),t=Ml.y.toFixed(4),r=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fb(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function zb(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function Ob(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let a=e.getActiveAttrib(t,n),s=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),r[s]={type:a.type,location:e.getAttribLocation(t,s),locationSize:o}}return r}function ao(e){return e!==""}function Vp(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Bb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vh(e){return e.replace(Bb,Vb)}var Hb=new Map;function Vb(e,t){let r=vt[t];if(r===void 0){let i=Hb.get(t);if(i!==void 0)r=vt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Vh(r)}var Gb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $p(e){return e.replace(Gb,$b)}function $b(e,t,r,i){let n="";for(let a=parseInt(t);a<parseInt(r);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Wp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function Wb(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===Zp?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Gh?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===tn&&(t="SHADOWMAP_TYPE_VSM"),t}function jb(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case es:case ts:t="ENVMAP_TYPE_CUBE";break;case Nl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qb(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===ts&&(t="ENVMAP_MODE_REFRACTION"),t}function Xb(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case $h:t="ENVMAP_BLENDING_MULTIPLY";break;case xv:t="ENVMAP_BLENDING_MIX";break;case _v:t="ENVMAP_BLENDING_ADD";break}return t}function Zb(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let r=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,r),112)),texelHeight:i,maxMip:r}}function Yb(e,t,r,i){let n=e.getContext(),a=r.defines,s=r.vertexShader,o=r.fragmentShader,l=Wb(r),c=jb(r),h=qb(r),p=Xb(r),f=Zb(r),x=Fb(r),v=zb(a),g=n.createProgram(),m,u,_=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(m=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v].filter(ao).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v].filter(ao).join(`
`),u.length>0&&(u+=`
`)):(m=[Wp(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),u=[Wp(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+c:"",r.envMap?"#define "+h:"",r.envMap?"#define "+p:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor||r.batchingColor?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==Un?"#define TONE_MAPPING":"",r.toneMapping!==Un?vt.tonemapping_pars_fragment:"",r.toneMapping!==Un?kb("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,Ub("linearToOutputTexel",r.outputColorSpace),Nb(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(ao).join(`
`)),s=Vh(s),s=Vp(s,r),s=Gp(s,r),o=Vh(o),o=Vp(o,r),o=Gp(o,r),s=$p(s),o=$p(o),r.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",r.glslVersion===Yf?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===Yf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let d=_+m+s,y=_+u+o,M=Op(n,n.VERTEX_SHADER,d),b=Op(n,n.FRAGMENT_SHADER,y);n.attachShader(g,M),n.attachShader(g,b),r.index0AttributeName!==void 0?n.bindAttribLocation(g,0,r.index0AttributeName):r.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function S(C){if(e.debug.checkShaderErrors){let R=n.getProgramInfoLog(g)||"",A=n.getShaderInfoLog(M)||"",L=n.getShaderInfoLog(b)||"",U=R.trim(),I=A.trim(),F=L.trim(),D=!0,O=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(D=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(n,g,M,b);else{let V=Hp(n,M,"vertex"),X=Hp(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+V+`
`+X)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||F==="")&&(O=!1);O&&(C.diagnostics={runnable:D,programLog:U,vertexShader:{log:I,prefix:m},fragmentShader:{log:F,prefix:u}})}n.deleteShader(M),n.deleteShader(b),E=new Rl(n,g),T=Ob(n,g)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let w=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=n.getProgramParameter(g,Lb)),w},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=Ib++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}var Kb=0,Jb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,r=e.fragmentShader,i=this._getShaderStage(t),n=this._getShaderStage(r),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new Qb(e),t.set(e,r)),r}},Qb=class{constructor(e){this.id=Kb++,this.code=e,this.usedTimes=0}};function eM(e,t,r,i,n,a,s){let o=new mm,l=new Jb,c=new Set,h=[],p=n.logarithmicDepthBuffer,f=n.vertexTextures,x=n.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,w,C,R,A){let L=R.fog,U=A.geometry,I=T.isMeshStandardMaterial?R.environment:null,F=(T.isMeshStandardMaterial?r:t).get(T.envMap||I),D=F&&F.mapping===Nl?F.image.height:null,O=v[T.type];T.precision!==null&&(x=n.getMaxPrecision(T.precision),x!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",x,"instead."));let V=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,X=V!==void 0?V.length:0,Q=0;U.morphAttributes.position!==void 0&&(Q=1),U.morphAttributes.normal!==void 0&&(Q=2),U.morphAttributes.color!==void 0&&(Q=3);let ae,de,q,ee;if(O){let At=Ei[O];ae=At.vertexShader,de=At.fragmentShader}else ae=T.vertexShader,de=T.fragmentShader,l.update(T),q=l.getVertexShaderID(T),ee=l.getFragmentShaderID(T);let re=e.getRenderTarget(),he=e.state.buffers.depth.getReversed(),K=A.isInstancedMesh===!0,ne=A.isBatchedMesh===!0,ie=!!T.map,N=!!T.matcap,me=!!F,Ue=!!T.aoMap,Xe=!!T.lightMap,ge=!!T.bumpMap,He=!!T.normalMap,Ce=!!T.displacementMap,we=!!T.emissiveMap,dt=!!T.metalnessMap,Pe=!!T.roughnessMap,Mt=T.anisotropy>0,B=T.clearcoat>0,k=T.dispersion>0,J=T.iridescence>0,se=T.sheen>0,fe=T.transmission>0,ue=Mt&&!!T.anisotropyMap,Le=B&&!!T.clearcoatMap,be=B&&!!T.clearcoatNormalMap,Ve=B&&!!T.clearcoatRoughnessMap,Ge=J&&!!T.iridescenceMap,_e=J&&!!T.iridescenceThicknessMap,Me=se&&!!T.sheenColorMap,Je=se&&!!T.sheenRoughnessMap,Ze=!!T.specularMap,Ie=!!T.specularColorMap,gt=!!T.specularIntensityMap,j=fe&&!!T.transmissionMap,ke=fe&&!!T.thicknessMap,Ae=!!T.gradientMap,$e=!!T.alphaMap,ye=T.alphaTest>0,pe=!!T.alphaHash,qe=!!T.extensions,tt=Un;T.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(tt=e.toneMapping);let $t={shaderID:O,shaderType:T.type,shaderName:T.name,vertexShader:ae,fragmentShader:de,defines:T.defines,customVertexShaderID:q,customFragmentShaderID:ee,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:x,batching:ne,batchingColor:ne&&A._colorsTexture!==null,instancing:K,instancingColor:K&&A.instanceColor!==null,instancingMorph:K&&A.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?e.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:rs,alphaToCoverage:!!T.alphaToCoverage,map:ie,matcap:N,envMap:me,envMapMode:me&&F.mapping,envMapCubeUVHeight:D,aoMap:Ue,lightMap:Xe,bumpMap:ge,normalMap:He,displacementMap:f&&Ce,emissiveMap:we,normalMapObjectSpace:He&&T.normalMapType===Lv,normalMapTangentSpace:He&&T.normalMapType===am,metalnessMap:dt,roughnessMap:Pe,anisotropy:Mt,anisotropyMap:ue,clearcoat:B,clearcoatMap:Le,clearcoatNormalMap:be,clearcoatRoughnessMap:Ve,dispersion:k,iridescence:J,iridescenceMap:Ge,iridescenceThicknessMap:_e,sheen:se,sheenColorMap:Me,sheenRoughnessMap:Je,specularMap:Ze,specularColorMap:Ie,specularIntensityMap:gt,transmission:fe,transmissionMap:j,thicknessMap:ke,gradientMap:Ae,opaque:T.transparent===!1&&T.blending===Dn&&T.alphaToCoverage===!1,alphaMap:$e,alphaTest:ye,alphaHash:pe,combine:T.combine,mapUv:ie&&g(T.map.channel),aoMapUv:Ue&&g(T.aoMap.channel),lightMapUv:Xe&&g(T.lightMap.channel),bumpMapUv:ge&&g(T.bumpMap.channel),normalMapUv:He&&g(T.normalMap.channel),displacementMapUv:Ce&&g(T.displacementMap.channel),emissiveMapUv:we&&g(T.emissiveMap.channel),metalnessMapUv:dt&&g(T.metalnessMap.channel),roughnessMapUv:Pe&&g(T.roughnessMap.channel),anisotropyMapUv:ue&&g(T.anisotropyMap.channel),clearcoatMapUv:Le&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:be&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ve&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Ge&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:Je&&g(T.sheenRoughnessMap.channel),specularMapUv:Ze&&g(T.specularMap.channel),specularColorMapUv:Ie&&g(T.specularColorMap.channel),specularIntensityMapUv:gt&&g(T.specularIntensityMap.channel),transmissionMapUv:j&&g(T.transmissionMap.channel),thicknessMapUv:ke&&g(T.thicknessMap.channel),alphaMapUv:$e&&g(T.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(He||Mt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!U.attributes.uv&&(ie||$e),fog:!!L,useFog:T.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:he,skinning:A.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:Q,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:T.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:tt,decodeVideoTexture:ie&&T.map.isVideoTexture===!0&&It.getTransfer(T.map.colorSpace)===zt,decodeVideoTextureEmissive:we&&T.emissiveMap.isVideoTexture===!0&&It.getTransfer(T.emissiveMap.colorSpace)===zt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Zt,flipSided:T.side===vr,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:qe&&T.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&T.extensions.multiDraw===!0||ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return $t.vertexUv1s=c.has(1),$t.vertexUv2s=c.has(2),$t.vertexUv3s=c.has(3),c.clear(),$t}function u(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let C in T.defines)w.push(C),w.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(_(w,T),d(w,T),w.push(e.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function _(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function d(T,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let w=v[T.type],C;if(w){let R=Ei[w];C=ax.clone(R.uniforms)}else C=T.uniforms;return C}function M(T,w){let C;for(let R=0,A=h.length;R<A;R++){let L=h[R];if(L.cacheKey===w){C=L,++C.usedTimes;break}}return C===void 0&&(C=new Yb(e,w,T,a),h.push(C)),C}function b(T){if(--T.usedTimes===0){let w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function S(T){l.remove(T)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:E}}function tM(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function n(s,o,l){e.get(s)[o]=l}function a(){e=new WeakMap}return{has:t,get:r,remove:i,update:n,dispose:a}}function rM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function jp(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function qp(){let e=[],t=0,r=[],i=[],n=[];function a(){t=0,r.length=0,i.length=0,n.length=0}function s(p,f,x,v,g,m){let u=e[t];return u===void 0?(u={id:p.id,object:p,geometry:f,material:x,groupOrder:v,renderOrder:p.renderOrder,z:g,group:m},e[t]=u):(u.id=p.id,u.object=p,u.geometry=f,u.material=x,u.groupOrder=v,u.renderOrder=p.renderOrder,u.z=g,u.group=m),t++,u}function o(p,f,x,v,g,m){let u=s(p,f,x,v,g,m);x.transmission>0?i.push(u):x.transparent===!0?n.push(u):r.push(u)}function l(p,f,x,v,g,m){let u=s(p,f,x,v,g,m);x.transmission>0?i.unshift(u):x.transparent===!0?n.unshift(u):r.unshift(u)}function c(p,f){r.length>1&&r.sort(p||rM),i.length>1&&i.sort(f||jp),n.length>1&&n.sort(f||jp)}function h(){for(let p=t,f=e.length;p<f;p++){let x=e[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:r,transmissive:i,transparent:n,init:a,push:o,unshift:l,finish:h,sort:c}}function iM(){let e=new WeakMap;function t(i,n){let a=e.get(i),s;return a===void 0?(s=new qp,e.set(i,[s])):n>=a.length?(s=new qp,a.push(s)):s=a[n],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function nM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={direction:new Z,color:new Ne};break;case"SpotLight":r={position:new Z,direction:new Z,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new Z,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":r={direction:new Z,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":r={color:new Ne,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return e[t.id]=r,r}}}function aM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var sM=0;function oM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function lM(e){let t=new nM,r=aM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Z);let n=new Z,a=new Ut,s=new Ut;function o(c){let h=0,p=0,f=0;for(let T=0;T<9;T++)i.probe[T].set(0,0,0);let x=0,v=0,g=0,m=0,u=0,_=0,d=0,y=0,M=0,b=0,S=0;c.sort(oM);for(let T=0,w=c.length;T<w;T++){let C=c[T],R=C.color,A=C.intensity,L=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=R.r*A,p+=R.g*A,f+=R.b*A;else if(C.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(C.sh.coefficients[I],A);S++}else if(C.isDirectionalLight){let I=t.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,D=r.get(C);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,i.directionalShadow[x]=D,i.directionalShadowMap[x]=U,i.directionalShadowMatrix[x]=C.shadow.matrix,_++}i.directional[x]=I,x++}else if(C.isSpotLight){let I=t.get(C);I.position.setFromMatrixPosition(C.matrixWorld),I.color.copy(R).multiplyScalar(A),I.distance=L,I.coneCos=Math.cos(C.angle),I.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),I.decay=C.decay,i.spot[g]=I;let F=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,F.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[g]=F.matrix,C.castShadow){let D=r.get(C);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,i.spotShadow[g]=D,i.spotShadowMap[g]=U,y++}g++}else if(C.isRectAreaLight){let I=t.get(C);I.color.copy(R).multiplyScalar(A),I.halfWidth.set(C.width*.5,0,0),I.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=I,m++}else if(C.isPointLight){let I=t.get(C);if(I.color.copy(C.color).multiplyScalar(C.intensity),I.distance=C.distance,I.decay=C.decay,C.castShadow){let F=C.shadow,D=r.get(C);D.shadowIntensity=F.intensity,D.shadowBias=F.bias,D.shadowNormalBias=F.normalBias,D.shadowRadius=F.radius,D.shadowMapSize=F.mapSize,D.shadowCameraNear=F.camera.near,D.shadowCameraFar=F.camera.far,i.pointShadow[v]=D,i.pointShadowMap[v]=U,i.pointShadowMatrix[v]=C.shadow.matrix,d++}i.point[v]=I,v++}else if(C.isHemisphereLight){let I=t.get(C);I.skyColor.copy(C.color).multiplyScalar(A),I.groundColor.copy(C.groundColor).multiplyScalar(A),i.hemi[u]=I,u++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=p,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==x||E.pointLength!==v||E.spotLength!==g||E.rectAreaLength!==m||E.hemiLength!==u||E.numDirectionalShadows!==_||E.numPointShadows!==d||E.numSpotShadows!==y||E.numSpotMaps!==M||E.numLightProbes!==S)&&(i.directional.length=x,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=u,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=d,i.pointShadowMap.length=d,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=d,i.spotLightMatrix.length=y+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=S,E.directionalLength=x,E.pointLength=v,E.spotLength=g,E.rectAreaLength=m,E.hemiLength=u,E.numDirectionalShadows=_,E.numPointShadows=d,E.numSpotShadows=y,E.numSpotMaps=M,E.numLightProbes=S,i.version=sM++)}function l(c,h){let p=0,f=0,x=0,v=0,g=0,m=h.matrixWorldInverse;for(let u=0,_=c.length;u<_;u++){let d=c[u];if(d.isDirectionalLight){let y=i.directional[p];y.direction.setFromMatrixPosition(d.matrixWorld),n.setFromMatrixPosition(d.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),p++}else if(d.isSpotLight){let y=i.spot[x];y.position.setFromMatrixPosition(d.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(d.matrixWorld),n.setFromMatrixPosition(d.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),x++}else if(d.isRectAreaLight){let y=i.rectArea[v];y.position.setFromMatrixPosition(d.matrixWorld),y.position.applyMatrix4(m),s.identity(),a.copy(d.matrixWorld),a.premultiply(m),s.extractRotation(a),y.halfWidth.set(d.width*.5,0,0),y.halfHeight.set(0,d.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),v++}else if(d.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(d.matrixWorld),y.position.applyMatrix4(m),f++}else if(d.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(d.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Xp(e){let t=new lM(e),r=[],i=[];function n(h){c.camera=h,r.length=0,i.length=0}function a(h){r.push(h)}function s(h){i.push(h)}function o(){t.setup(r)}function l(h){t.setupView(r,h)}let c={lightsArray:r,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function cM(e){let t=new WeakMap;function r(n,a=0){let s=t.get(n),o;return s===void 0?(o=new Xp(e),t.set(n,[o])):a>=s.length?(o=new Xp(e),s.push(o)):o=s[a],o}function i(){t=new WeakMap}return{get:r,dispose:i}}var uM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hM=`uniform sampler2D shadow_pass;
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
}`;function dM(e,t,r){let i=new po,n=new ct,a=new ct,s=new wt,o=new vx({depthPacking:Rv}),l=new xx,c={},h=r.maxTextureSize,p={[Nn]:vr,[vr]:Nn,[Zt]:Zt},f=new er({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:uM,fragmentShader:hM}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let v=new tr;v.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Pt(v,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zp;let u=this.type;this.render=function(b,S,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let T=e.getRenderTarget(),w=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),R=e.state;R.setBlending(Pn),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let A=u!==tn&&this.type===tn,L=u===tn&&this.type!==tn;for(let U=0,I=b.length;U<I;U++){let F=b[U],D=F.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;n.copy(D.mapSize);let O=D.getFrameExtents();if(n.multiply(O),a.copy(D.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/O.x),n.x=a.x*O.x,D.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/O.y),n.y=a.y*O.y,D.mapSize.y=a.y)),D.map===null||A===!0||L===!0){let X=this.type!==tn?{minFilter:Kr,magFilter:Kr}:{};D.map!==null&&D.map.dispose(),D.map=new sn(n.x,n.y,X),D.map.texture.name=F.name+".shadowMap",D.camera.updateProjectionMatrix()}e.setRenderTarget(D.map),e.clear();let V=D.getViewportCount();for(let X=0;X<V;X++){let Q=D.getViewport(X);s.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),R.viewport(s),D.updateMatrices(F,X),i=D.getFrustum(),y(S,E,D.camera,F,this.type)}D.isPointLightShadow!==!0&&this.type===tn&&_(D,E),D.needsUpdate=!1}u=this.type,m.needsUpdate=!1,e.setRenderTarget(T,w,C)};function _(b,S){let E=t.update(g);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,x.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new sn(n.x,n.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(S,null,E,f,g,null),x.uniforms.shadow_pass.value=b.mapPass.texture,x.uniforms.resolution.value=b.mapSize,x.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(S,null,E,x,g,null)}function d(b,S,E,T){let w=null,C=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)w=C;else if(w=E.isPointLight===!0?l:o,e.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let R=w.uuid,A=S.uuid,L=c[R];L===void 0&&(L={},c[R]=L);let U=L[A];U===void 0&&(U=w.clone(),L[A]=U,S.addEventListener("dispose",M)),w=U}if(w.visible=S.visible,w.wireframe=S.wireframe,T===tn?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:p[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=e.properties.get(w);R.light=E}return w}function y(b,S,E,T,w){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===tn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let R=t.update(b),A=b.material;if(Array.isArray(A)){let L=R.groups;for(let U=0,I=L.length;U<I;U++){let F=L[U],D=A[F.materialIndex];if(D&&D.visible){let O=d(b,D,T,w);b.onBeforeShadow(e,b,S,E,R,O,F),e.renderBufferDirect(E,null,R,O,b,F),b.onAfterShadow(e,b,S,E,R,O,F)}}}else if(A.visible){let L=d(b,A,T,w);b.onBeforeShadow(e,b,S,E,R,L,null),e.renderBufferDirect(E,null,R,L,b,null),b.onAfterShadow(e,b,S,E,R,L,null)}}let C=b.children;for(let R=0,A=C.length;R<A;R++)y(C[R],S,E,T,w)}function M(b){b.target.removeEventListener("dispose",M);for(let S in c){let E=c[S],T=b.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}var fM={[Qu]:eh,[th]:nh,[rh]:ah,[Qa]:ih,[eh]:Qu,[nh]:th,[ah]:rh,[ih]:Qa};function pM(e,t){function r(){let j=!1,ke=new wt,Ae=null,$e=new wt(0,0,0,0);return{setMask:function(ye){Ae!==ye&&!j&&(e.colorMask(ye,ye,ye,ye),Ae=ye)},setLocked:function(ye){j=ye},setClear:function(ye,pe,qe,tt,$t){$t===!0&&(ye*=tt,pe*=tt,qe*=tt),ke.set(ye,pe,qe,tt),$e.equals(ke)===!1&&(e.clearColor(ye,pe,qe,tt),$e.copy(ke))},reset:function(){j=!1,Ae=null,$e.set(-1,0,0,0)}}}function i(){let j=!1,ke=!1,Ae=null,$e=null,ye=null;return{setReversed:function(pe){if(ke!==pe){let qe=t.get("EXT_clip_control");pe?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),ke=pe;let tt=ye;ye=null,this.setClear(tt)}},getReversed:function(){return ke},setTest:function(pe){pe?re(e.DEPTH_TEST):he(e.DEPTH_TEST)},setMask:function(pe){Ae!==pe&&!j&&(e.depthMask(pe),Ae=pe)},setFunc:function(pe){if(ke&&(pe=fM[pe]),$e!==pe){switch(pe){case Qu:e.depthFunc(e.NEVER);break;case eh:e.depthFunc(e.ALWAYS);break;case th:e.depthFunc(e.LESS);break;case Qa:e.depthFunc(e.LEQUAL);break;case rh:e.depthFunc(e.EQUAL);break;case ih:e.depthFunc(e.GEQUAL);break;case nh:e.depthFunc(e.GREATER);break;case ah:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}$e=pe}},setLocked:function(pe){j=pe},setClear:function(pe){ye!==pe&&(ke&&(pe=1-pe),e.clearDepth(pe),ye=pe)},reset:function(){j=!1,Ae=null,$e=null,ye=null,ke=!1}}}function n(){let j=!1,ke=null,Ae=null,$e=null,ye=null,pe=null,qe=null,tt=null,$t=null;return{setTest:function(At){j||(At?re(e.STENCIL_TEST):he(e.STENCIL_TEST))},setMask:function(At){ke!==At&&!j&&(e.stencilMask(At),ke=At)},setFunc:function(At,qr,Cr){(Ae!==At||$e!==qr||ye!==Cr)&&(e.stencilFunc(At,qr,Cr),Ae=At,$e=qr,ye=Cr)},setOp:function(At,qr,Cr){(pe!==At||qe!==qr||tt!==Cr)&&(e.stencilOp(At,qr,Cr),pe=At,qe=qr,tt=Cr)},setLocked:function(At){j=At},setClear:function(At){$t!==At&&(e.clearStencil(At),$t=At)},reset:function(){j=!1,ke=null,Ae=null,$e=null,ye=null,pe=null,qe=null,tt=null,$t=null}}}let a=new r,s=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},p={},f=new WeakMap,x=[],v=null,g=!1,m=null,u=null,_=null,d=null,y=null,M=null,b=null,S=new Ne(0,0,0),E=0,T=!1,w=null,C=null,R=null,A=null,L=null,U=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,F=0,D=e.getParameter(e.VERSION);D.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(D)[1]),I=F>=1):D.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),I=F>=2);let O=null,V={},X=e.getParameter(e.SCISSOR_BOX),Q=e.getParameter(e.VIEWPORT),ae=new wt().fromArray(X),de=new wt().fromArray(Q);function q(j,ke,Ae,$e){let ye=new Uint8Array(4),pe=e.createTexture();e.bindTexture(j,pe),e.texParameteri(j,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(j,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let qe=0;qe<Ae;qe++)j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?e.texImage3D(ke,0,e.RGBA,1,1,$e,0,e.RGBA,e.UNSIGNED_BYTE,ye):e.texImage2D(ke+qe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ye);return pe}let ee={};ee[e.TEXTURE_2D]=q(e.TEXTURE_2D,e.TEXTURE_2D,1),ee[e.TEXTURE_CUBE_MAP]=q(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ee[e.TEXTURE_2D_ARRAY]=q(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ee[e.TEXTURE_3D]=q(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),re(e.DEPTH_TEST),s.setFunc(Qa),ge(!1),He(Gf),re(e.CULL_FACE),Ue(Pn);function re(j){h[j]!==!0&&(e.enable(j),h[j]=!0)}function he(j){h[j]!==!1&&(e.disable(j),h[j]=!1)}function K(j,ke){return p[j]!==ke?(e.bindFramebuffer(j,ke),p[j]=ke,j===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=ke),j===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=ke),!0):!1}function ne(j,ke){let Ae=x,$e=!1;if(j){Ae=f.get(ke),Ae===void 0&&(Ae=[],f.set(ke,Ae));let ye=j.textures;if(Ae.length!==ye.length||Ae[0]!==e.COLOR_ATTACHMENT0){for(let pe=0,qe=ye.length;pe<qe;pe++)Ae[pe]=e.COLOR_ATTACHMENT0+pe;Ae.length=ye.length,$e=!0}}else Ae[0]!==e.BACK&&(Ae[0]=e.BACK,$e=!0);$e&&e.drawBuffers(Ae)}function ie(j){return v!==j?(e.useProgram(j),v=j,!0):!1}let N={[ia]:e.FUNC_ADD,[tv]:e.FUNC_SUBTRACT,[rv]:e.FUNC_REVERSE_SUBTRACT};N[iv]=e.MIN,N[nv]=e.MAX;let me={[av]:e.ZERO,[sv]:e.ONE,[ov]:e.SRC_COLOR,[Ku]:e.SRC_ALPHA,[fv]:e.SRC_ALPHA_SATURATE,[hv]:e.DST_COLOR,[cv]:e.DST_ALPHA,[lv]:e.ONE_MINUS_SRC_COLOR,[Ju]:e.ONE_MINUS_SRC_ALPHA,[dv]:e.ONE_MINUS_DST_COLOR,[uv]:e.ONE_MINUS_DST_ALPHA,[pv]:e.CONSTANT_COLOR,[mv]:e.ONE_MINUS_CONSTANT_COLOR,[gv]:e.CONSTANT_ALPHA,[vv]:e.ONE_MINUS_CONSTANT_ALPHA};function Ue(j,ke,Ae,$e,ye,pe,qe,tt,$t,At){if(j===Pn){g===!0&&(he(e.BLEND),g=!1);return}if(g===!1&&(re(e.BLEND),g=!0),j!==ev){if(j!==m||At!==T){if((u!==ia||y!==ia)&&(e.blendEquation(e.FUNC_ADD),u=ia,y=ia),At)switch(j){case Dn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $r:e.blendFunc(e.ONE,e.ONE);break;case $f:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Wf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Dn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case $r:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case $f:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}_=null,d=null,M=null,b=null,S.set(0,0,0),E=0,m=j,T=At}return}ye=ye||ke,pe=pe||Ae,qe=qe||$e,(ke!==u||ye!==y)&&(e.blendEquationSeparate(N[ke],N[ye]),u=ke,y=ye),(Ae!==_||$e!==d||pe!==M||qe!==b)&&(e.blendFuncSeparate(me[Ae],me[$e],me[pe],me[qe]),_=Ae,d=$e,M=pe,b=qe),(tt.equals(S)===!1||$t!==E)&&(e.blendColor(tt.r,tt.g,tt.b,$t),S.copy(tt),E=$t),m=j,T=!1}function Xe(j,ke){j.side===Zt?he(e.CULL_FACE):re(e.CULL_FACE);let Ae=j.side===vr;ke&&(Ae=!Ae),ge(Ae),j.blending===Dn&&j.transparent===!1?Ue(Pn):Ue(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),s.setFunc(j.depthFunc),s.setTest(j.depthTest),s.setMask(j.depthWrite),a.setMask(j.colorWrite);let $e=j.stencilWrite;o.setTest($e),$e&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),we(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):he(e.SAMPLE_ALPHA_TO_COVERAGE)}function ge(j){w!==j&&(j?e.frontFace(e.CW):e.frontFace(e.CCW),w=j)}function He(j){j!==J2?(re(e.CULL_FACE),j!==C&&(j===Gf?e.cullFace(e.BACK):j===Q2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):he(e.CULL_FACE),C=j}function Ce(j){j!==R&&(I&&e.lineWidth(j),R=j)}function we(j,ke,Ae){j?(re(e.POLYGON_OFFSET_FILL),(A!==ke||L!==Ae)&&(e.polygonOffset(ke,Ae),A=ke,L=Ae)):he(e.POLYGON_OFFSET_FILL)}function dt(j){j?re(e.SCISSOR_TEST):he(e.SCISSOR_TEST)}function Pe(j){j===void 0&&(j=e.TEXTURE0+U-1),O!==j&&(e.activeTexture(j),O=j)}function Mt(j,ke,Ae){Ae===void 0&&(O===null?Ae=e.TEXTURE0+U-1:Ae=O);let $e=V[Ae];$e===void 0&&($e={type:void 0,texture:void 0},V[Ae]=$e),($e.type!==j||$e.texture!==ke)&&(O!==Ae&&(e.activeTexture(Ae),O=Ae),e.bindTexture(j,ke||ee[j]),$e.type=j,$e.texture=ke)}function B(){let j=V[O];j!==void 0&&j.type!==void 0&&(e.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function k(){try{e.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function J(){try{e.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function se(){try{e.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function fe(){try{e.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ue(){try{e.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Le(){try{e.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function be(){try{e.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ve(){try{e.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Ge(){try{e.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _e(){try{e.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Me(j){ae.equals(j)===!1&&(e.scissor(j.x,j.y,j.z,j.w),ae.copy(j))}function Je(j){de.equals(j)===!1&&(e.viewport(j.x,j.y,j.z,j.w),de.copy(j))}function Ze(j,ke){let Ae=c.get(ke);Ae===void 0&&(Ae=new WeakMap,c.set(ke,Ae));let $e=Ae.get(j);$e===void 0&&($e=e.getUniformBlockIndex(ke,j.name),Ae.set(j,$e))}function Ie(j,ke){let Ae=c.get(ke).get(j);l.get(ke)!==Ae&&(e.uniformBlockBinding(ke,Ae,j.__bindingPointIndex),l.set(ke,Ae))}function gt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},O=null,V={},p={},f=new WeakMap,x=[],v=null,g=!1,m=null,u=null,_=null,d=null,y=null,M=null,b=null,S=new Ne(0,0,0),E=0,T=!1,w=null,C=null,R=null,A=null,L=null,ae.set(0,0,e.canvas.width,e.canvas.height),de.set(0,0,e.canvas.width,e.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:re,disable:he,bindFramebuffer:K,drawBuffers:ne,useProgram:ie,setBlending:Ue,setMaterial:Xe,setFlipSided:ge,setCullFace:He,setLineWidth:Ce,setPolygonOffset:we,setScissorTest:dt,activeTexture:Pe,bindTexture:Mt,unbindTexture:B,compressedTexImage2D:k,compressedTexImage3D:J,texImage2D:Ge,texImage3D:_e,updateUBOMapping:Ze,uniformBlockBinding:Ie,texStorage2D:be,texStorage3D:Ve,texSubImage2D:se,texSubImage3D:fe,compressedTexSubImage2D:ue,compressedTexSubImage3D:Le,scissor:Me,viewport:Je,reset:gt}}function mM(e,t,r,i,n,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,p,f=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(B,k){return x?new OffscreenCanvas(B,k):Dl("canvas")}function g(B,k,J){let se=1,fe=Mt(B);if((fe.width>J||fe.height>J)&&(se=J/Math.max(fe.width,fe.height)),se<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ue=Math.floor(se*fe.width),Le=Math.floor(se*fe.height);p===void 0&&(p=v(ue,Le));let be=k?v(ue,Le):p;return be.width=ue,be.height=Le,be.getContext("2d").drawImage(B,0,0,ue,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+ue+"x"+Le+")."),be}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),B;return B}function m(B){return B.generateMipmaps}function u(B){e.generateMipmap(B)}function _(B){return B.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?e.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function d(B,k,J,se,fe=!1){if(B!==null){if(e[B]!==void 0)return e[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ue=k;if(k===e.RED&&(J===e.FLOAT&&(ue=e.R32F),J===e.HALF_FLOAT&&(ue=e.R16F),J===e.UNSIGNED_BYTE&&(ue=e.R8)),k===e.RED_INTEGER&&(J===e.UNSIGNED_BYTE&&(ue=e.R8UI),J===e.UNSIGNED_SHORT&&(ue=e.R16UI),J===e.UNSIGNED_INT&&(ue=e.R32UI),J===e.BYTE&&(ue=e.R8I),J===e.SHORT&&(ue=e.R16I),J===e.INT&&(ue=e.R32I)),k===e.RG&&(J===e.FLOAT&&(ue=e.RG32F),J===e.HALF_FLOAT&&(ue=e.RG16F),J===e.UNSIGNED_BYTE&&(ue=e.RG8)),k===e.RG_INTEGER&&(J===e.UNSIGNED_BYTE&&(ue=e.RG8UI),J===e.UNSIGNED_SHORT&&(ue=e.RG16UI),J===e.UNSIGNED_INT&&(ue=e.RG32UI),J===e.BYTE&&(ue=e.RG8I),J===e.SHORT&&(ue=e.RG16I),J===e.INT&&(ue=e.RG32I)),k===e.RGB_INTEGER&&(J===e.UNSIGNED_BYTE&&(ue=e.RGB8UI),J===e.UNSIGNED_SHORT&&(ue=e.RGB16UI),J===e.UNSIGNED_INT&&(ue=e.RGB32UI),J===e.BYTE&&(ue=e.RGB8I),J===e.SHORT&&(ue=e.RGB16I),J===e.INT&&(ue=e.RGB32I)),k===e.RGBA_INTEGER&&(J===e.UNSIGNED_BYTE&&(ue=e.RGBA8UI),J===e.UNSIGNED_SHORT&&(ue=e.RGBA16UI),J===e.UNSIGNED_INT&&(ue=e.RGBA32UI),J===e.BYTE&&(ue=e.RGBA8I),J===e.SHORT&&(ue=e.RGBA16I),J===e.INT&&(ue=e.RGBA32I)),k===e.RGB&&(J===e.UNSIGNED_INT_5_9_9_9_REV&&(ue=e.RGB9_E5),J===e.UNSIGNED_INT_10F_11F_11F_REV&&(ue=e.R11F_G11F_B10F)),k===e.RGBA){let Le=fe?Il:It.getTransfer(se);J===e.FLOAT&&(ue=e.RGBA32F),J===e.HALF_FLOAT&&(ue=e.RGBA16F),J===e.UNSIGNED_BYTE&&(ue=Le===zt?e.SRGB8_ALPHA8:e.RGBA8),J===e.UNSIGNED_SHORT_4_4_4_4&&(ue=e.RGBA4),J===e.UNSIGNED_SHORT_5_5_5_1&&(ue=e.RGB5_A1)}return(ue===e.R16F||ue===e.R32F||ue===e.RG16F||ue===e.RG32F||ue===e.RGBA16F||ue===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ue}function y(B,k){let J;return B?k===null||k===an||k===oo?J=e.DEPTH24_STENCIL8:k===rn?J=e.DEPTH32F_STENCIL8:k===so&&(J=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):k===null||k===an||k===oo?J=e.DEPTH_COMPONENT24:k===rn?J=e.DEPTH_COMPONENT32F:k===so&&(J=e.DEPTH_COMPONENT16),J}function M(B,k){return m(B)===!0||B.isFramebufferTexture&&B.minFilter!==Kr&&B.minFilter!==ai?Math.log2(Math.max(k.width,k.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?k.mipmaps.length:1}function b(B){let k=B.target;k.removeEventListener("dispose",b),E(k),k.isVideoTexture&&h.delete(k)}function S(B){let k=B.target;k.removeEventListener("dispose",S),w(k)}function E(B){let k=i.get(B);if(k.__webglInit===void 0)return;let J=B.source,se=f.get(J);if(se){let fe=se[k.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&T(B),Object.keys(se).length===0&&f.delete(J)}i.remove(B)}function T(B){let k=i.get(B);e.deleteTexture(k.__webglTexture);let J=B.source,se=f.get(J);delete se[k.__cacheKey],s.memory.textures--}function w(B){let k=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(k.__webglFramebuffer[se]))for(let fe=0;fe<k.__webglFramebuffer[se].length;fe++)e.deleteFramebuffer(k.__webglFramebuffer[se][fe]);else e.deleteFramebuffer(k.__webglFramebuffer[se]);k.__webglDepthbuffer&&e.deleteRenderbuffer(k.__webglDepthbuffer[se])}else{if(Array.isArray(k.__webglFramebuffer))for(let se=0;se<k.__webglFramebuffer.length;se++)e.deleteFramebuffer(k.__webglFramebuffer[se]);else e.deleteFramebuffer(k.__webglFramebuffer);if(k.__webglDepthbuffer&&e.deleteRenderbuffer(k.__webglDepthbuffer),k.__webglMultisampledFramebuffer&&e.deleteFramebuffer(k.__webglMultisampledFramebuffer),k.__webglColorRenderbuffer)for(let se=0;se<k.__webglColorRenderbuffer.length;se++)k.__webglColorRenderbuffer[se]&&e.deleteRenderbuffer(k.__webglColorRenderbuffer[se]);k.__webglDepthRenderbuffer&&e.deleteRenderbuffer(k.__webglDepthRenderbuffer)}let J=B.textures;for(let se=0,fe=J.length;se<fe;se++){let ue=i.get(J[se]);ue.__webglTexture&&(e.deleteTexture(ue.__webglTexture),s.memory.textures--),i.remove(J[se])}i.remove(B)}let C=0;function R(){C=0}function A(){let B=C;return B>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+n.maxTextures),C+=1,B}function L(B){let k=[];return k.push(B.wrapS),k.push(B.wrapT),k.push(B.wrapR||0),k.push(B.magFilter),k.push(B.minFilter),k.push(B.anisotropy),k.push(B.internalFormat),k.push(B.format),k.push(B.type),k.push(B.generateMipmaps),k.push(B.premultiplyAlpha),k.push(B.flipY),k.push(B.unpackAlignment),k.push(B.colorSpace),k.join()}function U(B,k){let J=i.get(B);if(B.isVideoTexture&&dt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&J.__version!==B.version){let se=B.image;if(se===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(J,B,k);return}}else B.isExternalTexture&&(J.__webglTexture=B.sourceTexture?B.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,J.__webglTexture,e.TEXTURE0+k)}function I(B,k){let J=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&J.__version!==B.version){ee(J,B,k);return}r.bindTexture(e.TEXTURE_2D_ARRAY,J.__webglTexture,e.TEXTURE0+k)}function F(B,k){let J=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&J.__version!==B.version){ee(J,B,k);return}r.bindTexture(e.TEXTURE_3D,J.__webglTexture,e.TEXTURE0+k)}function D(B,k){let J=i.get(B);if(B.version>0&&J.__version!==B.version){re(J,B,k);return}r.bindTexture(e.TEXTURE_CUBE_MAP,J.__webglTexture,e.TEXTURE0+k)}let O={[lh]:e.REPEAT,[aa]:e.CLAMP_TO_EDGE,[ch]:e.MIRRORED_REPEAT},V={[Kr]:e.NEAREST,[Av]:e.NEAREST_MIPMAP_NEAREST,[Yo]:e.NEAREST_MIPMAP_LINEAR,[ai]:e.LINEAR,[mu]:e.LINEAR_MIPMAP_NEAREST,[sa]:e.LINEAR_MIPMAP_LINEAR},X={[Iv]:e.NEVER,[Fv]:e.ALWAYS,[Pv]:e.LESS,[sm]:e.LEQUAL,[Dv]:e.EQUAL,[Nv]:e.GEQUAL,[Uv]:e.GREATER,[kv]:e.NOTEQUAL};function Q(B,k){if(k.type===rn&&t.has("OES_texture_float_linear")===!1&&(k.magFilter===ai||k.magFilter===mu||k.magFilter===Yo||k.magFilter===sa||k.minFilter===ai||k.minFilter===mu||k.minFilter===Yo||k.minFilter===sa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(B,e.TEXTURE_WRAP_S,O[k.wrapS]),e.texParameteri(B,e.TEXTURE_WRAP_T,O[k.wrapT]),(B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY)&&e.texParameteri(B,e.TEXTURE_WRAP_R,O[k.wrapR]),e.texParameteri(B,e.TEXTURE_MAG_FILTER,V[k.magFilter]),e.texParameteri(B,e.TEXTURE_MIN_FILTER,V[k.minFilter]),k.compareFunction&&(e.texParameteri(B,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(B,e.TEXTURE_COMPARE_FUNC,X[k.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(k.magFilter===Kr||k.minFilter!==Yo&&k.minFilter!==sa||k.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(k.anisotropy>1||i.get(k).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");e.texParameterf(B,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(k.anisotropy,n.getMaxAnisotropy())),i.get(k).__currentAnisotropy=k.anisotropy}}}function ae(B,k){let J=!1;B.__webglInit===void 0&&(B.__webglInit=!0,k.addEventListener("dispose",b));let se=k.source,fe=f.get(se);fe===void 0&&(fe={},f.set(se,fe));let ue=L(k);if(ue!==B.__cacheKey){fe[ue]===void 0&&(fe[ue]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,J=!0),fe[ue].usedTimes++;let Le=fe[B.__cacheKey];Le!==void 0&&(fe[B.__cacheKey].usedTimes--,Le.usedTimes===0&&T(k)),B.__cacheKey=ue,B.__webglTexture=fe[ue].texture}return J}function de(B,k,J){return Math.floor(Math.floor(B/J)/k)}function q(B,k,J,se){let fe=B.updateRanges;if(fe.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,k.width,k.height,J,se,k.data);else{fe.sort((Ge,_e)=>Ge.start-_e.start);let ue=0;for(let Ge=1;Ge<fe.length;Ge++){let _e=fe[ue],Me=fe[Ge],Je=_e.start+_e.count,Ze=de(Me.start,k.width,4),Ie=de(_e.start,k.width,4);Me.start<=Je+1&&Ze===Ie&&de(Me.start+Me.count-1,k.width,4)===Ze?_e.count=Math.max(_e.count,Me.start+Me.count-_e.start):(++ue,fe[ue]=Me)}fe.length=ue+1;let Le=e.getParameter(e.UNPACK_ROW_LENGTH),be=e.getParameter(e.UNPACK_SKIP_PIXELS),Ve=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,k.width);for(let Ge=0,_e=fe.length;Ge<_e;Ge++){let Me=fe[Ge],Je=Math.floor(Me.start/4),Ze=Math.ceil(Me.count/4),Ie=Je%k.width,gt=Math.floor(Je/k.width),j=Ze;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Ie),e.pixelStorei(e.UNPACK_SKIP_ROWS,gt),r.texSubImage2D(e.TEXTURE_2D,0,Ie,gt,j,1,J,se,k.data)}B.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,Le),e.pixelStorei(e.UNPACK_SKIP_PIXELS,be),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ve)}}function ee(B,k,J){let se=e.TEXTURE_2D;(k.isDataArrayTexture||k.isCompressedArrayTexture)&&(se=e.TEXTURE_2D_ARRAY),k.isData3DTexture&&(se=e.TEXTURE_3D);let fe=ae(B,k),ue=k.source;r.bindTexture(se,B.__webglTexture,e.TEXTURE0+J);let Le=i.get(ue);if(ue.version!==Le.__version||fe===!0){r.activeTexture(e.TEXTURE0+J);let be=It.getPrimaries(It.workingColorSpace),Ve=k.colorSpace===In?null:It.getPrimaries(k.colorSpace),Ge=k.colorSpace===In||be===Ve?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,k.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,k.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let _e=g(k.image,!1,n.maxTextureSize);_e=Pe(k,_e);let Me=a.convert(k.format,k.colorSpace),Je=a.convert(k.type),Ze=d(k.internalFormat,Me,Je,k.colorSpace,k.isVideoTexture);Q(se,k);let Ie,gt=k.mipmaps,j=k.isVideoTexture!==!0,ke=Le.__version===void 0||fe===!0,Ae=ue.dataReady,$e=M(k,_e);if(k.isDepthTexture)Ze=y(k.format===co,k.type),ke&&(j?r.texStorage2D(e.TEXTURE_2D,1,Ze,_e.width,_e.height):r.texImage2D(e.TEXTURE_2D,0,Ze,_e.width,_e.height,0,Me,Je,null));else if(k.isDataTexture)if(gt.length>0){j&&ke&&r.texStorage2D(e.TEXTURE_2D,$e,Ze,gt[0].width,gt[0].height);for(let ye=0,pe=gt.length;ye<pe;ye++)Ie=gt[ye],j?Ae&&r.texSubImage2D(e.TEXTURE_2D,ye,0,0,Ie.width,Ie.height,Me,Je,Ie.data):r.texImage2D(e.TEXTURE_2D,ye,Ze,Ie.width,Ie.height,0,Me,Je,Ie.data);k.generateMipmaps=!1}else j?(ke&&r.texStorage2D(e.TEXTURE_2D,$e,Ze,_e.width,_e.height),Ae&&q(k,_e,Me,Je)):r.texImage2D(e.TEXTURE_2D,0,Ze,_e.width,_e.height,0,Me,Je,_e.data);else if(k.isCompressedTexture)if(k.isCompressedArrayTexture){j&&ke&&r.texStorage3D(e.TEXTURE_2D_ARRAY,$e,Ze,gt[0].width,gt[0].height,_e.depth);for(let ye=0,pe=gt.length;ye<pe;ye++)if(Ie=gt[ye],k.format!==vi)if(Me!==null)if(j){if(Ae)if(k.layerUpdates.size>0){let qe=wp(Ie.width,Ie.height,k.format,k.type);for(let tt of k.layerUpdates){let $t=Ie.data.subarray(tt*qe/Ie.data.BYTES_PER_ELEMENT,(tt+1)*qe/Ie.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ye,0,0,tt,Ie.width,Ie.height,1,Me,$t)}k.clearLayerUpdates()}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,ye,0,0,0,Ie.width,Ie.height,_e.depth,Me,Ie.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,ye,Ze,Ie.width,Ie.height,_e.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Ae&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,ye,0,0,0,Ie.width,Ie.height,_e.depth,Me,Je,Ie.data):r.texImage3D(e.TEXTURE_2D_ARRAY,ye,Ze,Ie.width,Ie.height,_e.depth,0,Me,Je,Ie.data)}else{j&&ke&&r.texStorage2D(e.TEXTURE_2D,$e,Ze,gt[0].width,gt[0].height);for(let ye=0,pe=gt.length;ye<pe;ye++)Ie=gt[ye],k.format!==vi?Me!==null?j?Ae&&r.compressedTexSubImage2D(e.TEXTURE_2D,ye,0,0,Ie.width,Ie.height,Me,Ie.data):r.compressedTexImage2D(e.TEXTURE_2D,ye,Ze,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Ae&&r.texSubImage2D(e.TEXTURE_2D,ye,0,0,Ie.width,Ie.height,Me,Je,Ie.data):r.texImage2D(e.TEXTURE_2D,ye,Ze,Ie.width,Ie.height,0,Me,Je,Ie.data)}else if(k.isDataArrayTexture)if(j){if(ke&&r.texStorage3D(e.TEXTURE_2D_ARRAY,$e,Ze,_e.width,_e.height,_e.depth),Ae)if(k.layerUpdates.size>0){let ye=wp(_e.width,_e.height,k.format,k.type);for(let pe of k.layerUpdates){let qe=_e.data.subarray(pe*ye/_e.data.BYTES_PER_ELEMENT,(pe+1)*ye/_e.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,pe,_e.width,_e.height,1,Me,Je,qe)}k.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,Me,Je,_e.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,Ze,_e.width,_e.height,_e.depth,0,Me,Je,_e.data);else if(k.isData3DTexture)j?(ke&&r.texStorage3D(e.TEXTURE_3D,$e,Ze,_e.width,_e.height,_e.depth),Ae&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,Me,Je,_e.data)):r.texImage3D(e.TEXTURE_3D,0,Ze,_e.width,_e.height,_e.depth,0,Me,Je,_e.data);else if(k.isFramebufferTexture){if(ke)if(j)r.texStorage2D(e.TEXTURE_2D,$e,Ze,_e.width,_e.height);else{let ye=_e.width,pe=_e.height;for(let qe=0;qe<$e;qe++)r.texImage2D(e.TEXTURE_2D,qe,Ze,ye,pe,0,Me,Je,null),ye>>=1,pe>>=1}}else if(gt.length>0){if(j&&ke){let ye=Mt(gt[0]);r.texStorage2D(e.TEXTURE_2D,$e,Ze,ye.width,ye.height)}for(let ye=0,pe=gt.length;ye<pe;ye++)Ie=gt[ye],j?Ae&&r.texSubImage2D(e.TEXTURE_2D,ye,0,0,Me,Je,Ie):r.texImage2D(e.TEXTURE_2D,ye,Ze,Me,Je,Ie);k.generateMipmaps=!1}else if(j){if(ke){let ye=Mt(_e);r.texStorage2D(e.TEXTURE_2D,$e,Ze,ye.width,ye.height)}Ae&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,Me,Je,_e)}else r.texImage2D(e.TEXTURE_2D,0,Ze,Me,Je,_e);m(k)&&u(se),Le.__version=ue.version,k.onUpdate&&k.onUpdate(k)}B.__version=k.version}function re(B,k,J){if(k.image.length!==6)return;let se=ae(B,k),fe=k.source;r.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+J);let ue=i.get(fe);if(fe.version!==ue.__version||se===!0){r.activeTexture(e.TEXTURE0+J);let Le=It.getPrimaries(It.workingColorSpace),be=k.colorSpace===In?null:It.getPrimaries(k.colorSpace),Ve=k.colorSpace===In||Le===be?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,k.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,k.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let Ge=k.isCompressedTexture||k.image[0].isCompressedTexture,_e=k.image[0]&&k.image[0].isDataTexture,Me=[];for(let pe=0;pe<6;pe++)!Ge&&!_e?Me[pe]=g(k.image[pe],!0,n.maxCubemapSize):Me[pe]=_e?k.image[pe].image:k.image[pe],Me[pe]=Pe(k,Me[pe]);let Je=Me[0],Ze=a.convert(k.format,k.colorSpace),Ie=a.convert(k.type),gt=d(k.internalFormat,Ze,Ie,k.colorSpace),j=k.isVideoTexture!==!0,ke=ue.__version===void 0||se===!0,Ae=fe.dataReady,$e=M(k,Je);Q(e.TEXTURE_CUBE_MAP,k);let ye;if(Ge){j&&ke&&r.texStorage2D(e.TEXTURE_CUBE_MAP,$e,gt,Je.width,Je.height);for(let pe=0;pe<6;pe++){ye=Me[pe].mipmaps;for(let qe=0;qe<ye.length;qe++){let tt=ye[qe];k.format!==vi?Ze!==null?j?Ae&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,0,0,tt.width,tt.height,Ze,tt.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,gt,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Ae&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,0,0,tt.width,tt.height,Ze,Ie,tt.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe,gt,tt.width,tt.height,0,Ze,Ie,tt.data)}}}else{if(ye=k.mipmaps,j&&ke){ye.length>0&&$e++;let pe=Mt(Me[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,$e,gt,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(_e){j?Ae&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Me[pe].width,Me[pe].height,Ze,Ie,Me[pe].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,gt,Me[pe].width,Me[pe].height,0,Ze,Ie,Me[pe].data);for(let qe=0;qe<ye.length;qe++){let tt=ye[qe].image[pe].image;j?Ae&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,0,0,tt.width,tt.height,Ze,Ie,tt.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,gt,tt.width,tt.height,0,Ze,Ie,tt.data)}}else{j?Ae&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Ze,Ie,Me[pe]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,gt,Ze,Ie,Me[pe]);for(let qe=0;qe<ye.length;qe++){let tt=ye[qe];j?Ae&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,0,0,Ze,Ie,tt.image[pe]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,qe+1,gt,Ze,Ie,tt.image[pe])}}}m(k)&&u(e.TEXTURE_CUBE_MAP),ue.__version=fe.version,k.onUpdate&&k.onUpdate(k)}B.__version=k.version}function he(B,k,J,se,fe,ue){let Le=a.convert(J.format,J.colorSpace),be=a.convert(J.type),Ve=d(J.internalFormat,Le,be,J.colorSpace),Ge=i.get(k),_e=i.get(J);if(_e.__renderTarget=k,!Ge.__hasExternalTextures){let Me=Math.max(1,k.width>>ue),Je=Math.max(1,k.height>>ue);fe===e.TEXTURE_3D||fe===e.TEXTURE_2D_ARRAY?r.texImage3D(fe,ue,Ve,Me,Je,k.depth,0,Le,be,null):r.texImage2D(fe,ue,Ve,Me,Je,0,Le,be,null)}r.bindFramebuffer(e.FRAMEBUFFER,B),we(k)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,se,fe,_e.__webglTexture,0,Ce(k)):(fe===e.TEXTURE_2D||fe>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,se,fe,_e.__webglTexture,ue),r.bindFramebuffer(e.FRAMEBUFFER,null)}function K(B,k,J){if(e.bindRenderbuffer(e.RENDERBUFFER,B),k.depthBuffer){let se=k.depthTexture,fe=se&&se.isDepthTexture?se.type:null,ue=y(k.stencilBuffer,fe),Le=k.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=Ce(k);we(k)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,be,ue,k.width,k.height):J?e.renderbufferStorageMultisample(e.RENDERBUFFER,be,ue,k.width,k.height):e.renderbufferStorage(e.RENDERBUFFER,ue,k.width,k.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Le,e.RENDERBUFFER,B)}else{let se=k.textures;for(let fe=0;fe<se.length;fe++){let ue=se[fe],Le=a.convert(ue.format,ue.colorSpace),be=a.convert(ue.type),Ve=d(ue.internalFormat,Le,be,ue.colorSpace),Ge=Ce(k);J&&we(k)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ge,Ve,k.width,k.height):we(k)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ge,Ve,k.width,k.height):e.renderbufferStorage(e.RENDERBUFFER,Ve,k.width,k.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ne(B,k){if(k&&k.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(r.bindFramebuffer(e.FRAMEBUFFER,B),!(k.depthTexture&&k.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(k.depthTexture);J.__renderTarget=k,(!J.__webglTexture||k.depthTexture.image.width!==k.width||k.depthTexture.image.height!==k.height)&&(k.depthTexture.image.width=k.width,k.depthTexture.image.height=k.height,k.depthTexture.needsUpdate=!0),U(k.depthTexture,0);let se=J.__webglTexture,fe=Ce(k);if(k.depthTexture.format===lo)we(k)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0,fe):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,se,0);else if(k.depthTexture.format===co)we(k)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0,fe):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function ie(B){let k=i.get(B),J=B.isWebGLCubeRenderTarget===!0;if(k.__boundDepthTexture!==B.depthTexture){let se=B.depthTexture;if(k.__depthDisposeCallback&&k.__depthDisposeCallback(),se){let fe=()=>{delete k.__boundDepthTexture,delete k.__depthDisposeCallback,se.removeEventListener("dispose",fe)};se.addEventListener("dispose",fe),k.__depthDisposeCallback=fe}k.__boundDepthTexture=se}if(B.depthTexture&&!k.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");let se=B.texture.mipmaps;se&&se.length>0?ne(k.__webglFramebuffer[0],B):ne(k.__webglFramebuffer,B)}else if(J){k.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(r.bindFramebuffer(e.FRAMEBUFFER,k.__webglFramebuffer[se]),k.__webglDepthbuffer[se]===void 0)k.__webglDepthbuffer[se]=e.createRenderbuffer(),K(k.__webglDepthbuffer[se],B,!1);else{let fe=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=k.__webglDepthbuffer[se];e.bindRenderbuffer(e.RENDERBUFFER,ue),e.framebufferRenderbuffer(e.FRAMEBUFFER,fe,e.RENDERBUFFER,ue)}}else{let se=B.texture.mipmaps;if(se&&se.length>0?r.bindFramebuffer(e.FRAMEBUFFER,k.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,k.__webglFramebuffer),k.__webglDepthbuffer===void 0)k.__webglDepthbuffer=e.createRenderbuffer(),K(k.__webglDepthbuffer,B,!1);else{let fe=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=k.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ue),e.framebufferRenderbuffer(e.FRAMEBUFFER,fe,e.RENDERBUFFER,ue)}}r.bindFramebuffer(e.FRAMEBUFFER,null)}function N(B,k,J){let se=i.get(B);k!==void 0&&he(se.__webglFramebuffer,B,B.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),J!==void 0&&ie(B)}function me(B){let k=B.texture,J=i.get(B),se=i.get(k);B.addEventListener("dispose",S);let fe=B.textures,ue=B.isWebGLCubeRenderTarget===!0,Le=fe.length>1;if(Le||(se.__webglTexture===void 0&&(se.__webglTexture=e.createTexture()),se.__version=k.version,s.memory.textures++),ue){J.__webglFramebuffer=[];for(let be=0;be<6;be++)if(k.mipmaps&&k.mipmaps.length>0){J.__webglFramebuffer[be]=[];for(let Ve=0;Ve<k.mipmaps.length;Ve++)J.__webglFramebuffer[be][Ve]=e.createFramebuffer()}else J.__webglFramebuffer[be]=e.createFramebuffer()}else{if(k.mipmaps&&k.mipmaps.length>0){J.__webglFramebuffer=[];for(let be=0;be<k.mipmaps.length;be++)J.__webglFramebuffer[be]=e.createFramebuffer()}else J.__webglFramebuffer=e.createFramebuffer();if(Le)for(let be=0,Ve=fe.length;be<Ve;be++){let Ge=i.get(fe[be]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=e.createTexture(),s.memory.textures++)}if(B.samples>0&&we(B)===!1){J.__webglMultisampledFramebuffer=e.createFramebuffer(),J.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let be=0;be<fe.length;be++){let Ve=fe[be];J.__webglColorRenderbuffer[be]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,J.__webglColorRenderbuffer[be]);let Ge=a.convert(Ve.format,Ve.colorSpace),_e=a.convert(Ve.type),Me=d(Ve.internalFormat,Ge,_e,Ve.colorSpace,B.isXRRenderTarget===!0),Je=Ce(B);e.renderbufferStorageMultisample(e.RENDERBUFFER,Je,Me,B.width,B.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+be,e.RENDERBUFFER,J.__webglColorRenderbuffer[be])}e.bindRenderbuffer(e.RENDERBUFFER,null),B.depthBuffer&&(J.__webglDepthRenderbuffer=e.createRenderbuffer(),K(J.__webglDepthRenderbuffer,B,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ue){r.bindTexture(e.TEXTURE_CUBE_MAP,se.__webglTexture),Q(e.TEXTURE_CUBE_MAP,k);for(let be=0;be<6;be++)if(k.mipmaps&&k.mipmaps.length>0)for(let Ve=0;Ve<k.mipmaps.length;Ve++)he(J.__webglFramebuffer[be][Ve],B,k,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+be,Ve);else he(J.__webglFramebuffer[be],B,k,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);m(k)&&u(e.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(Le){for(let be=0,Ve=fe.length;be<Ve;be++){let Ge=fe[be],_e=i.get(Ge),Me=e.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Me=B.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(Me,_e.__webglTexture),Q(Me,Ge),he(J.__webglFramebuffer,B,Ge,e.COLOR_ATTACHMENT0+be,Me,0),m(Ge)&&u(Me)}r.unbindTexture()}else{let be=e.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(be=B.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(be,se.__webglTexture),Q(be,k),k.mipmaps&&k.mipmaps.length>0)for(let Ve=0;Ve<k.mipmaps.length;Ve++)he(J.__webglFramebuffer[Ve],B,k,e.COLOR_ATTACHMENT0,be,Ve);else he(J.__webglFramebuffer,B,k,e.COLOR_ATTACHMENT0,be,0);m(k)&&u(be),r.unbindTexture()}B.depthBuffer&&ie(B)}function Ue(B){let k=B.textures;for(let J=0,se=k.length;J<se;J++){let fe=k[J];if(m(fe)){let ue=_(B),Le=i.get(fe).__webglTexture;r.bindTexture(ue,Le),u(ue),r.unbindTexture()}}}let Xe=[],ge=[];function He(B){if(B.samples>0){if(we(B)===!1){let k=B.textures,J=B.width,se=B.height,fe=e.COLOR_BUFFER_BIT,ue=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Le=i.get(B),be=k.length>1;if(be)for(let Ge=0;Ge<k.length;Ge++)r.bindFramebuffer(e.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ge,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,Le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ge,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Ve=B.texture.mipmaps;Ve&&Ve.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ge=0;Ge<k.length;Ge++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(fe|=e.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(fe|=e.STENCIL_BUFFER_BIT)),be){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Le.__webglColorRenderbuffer[Ge]);let _e=i.get(k[Ge]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,_e,0)}e.blitFramebuffer(0,0,J,se,0,0,J,se,fe,e.NEAREST),l===!0&&(Xe.length=0,ge.length=0,Xe.push(e.COLOR_ATTACHMENT0+Ge),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Xe.push(ue),ge.push(ue),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ge)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Xe))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),be)for(let Ge=0;Ge<k.length;Ge++){r.bindFramebuffer(e.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ge,e.RENDERBUFFER,Le.__webglColorRenderbuffer[Ge]);let _e=i.get(k[Ge]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,Le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+Ge,e.TEXTURE_2D,_e,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let k=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[k])}}}function Ce(B){return Math.min(n.maxSamples,B.samples)}function we(B){let k=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&k.__useRenderToTexture!==!1}function dt(B){let k=s.render.frame;h.get(B)!==k&&(h.set(B,k),B.update())}function Pe(B,k){let J=B.colorSpace,se=B.format,fe=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||J!==rs&&J!==In&&(It.getTransfer(J)===zt?(se!==vi||fe!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),k}function Mt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=R,this.setTexture2D=U,this.setTexture2DArray=I,this.setTexture3D=F,this.setTextureCube=D,this.rebindTextures=N,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=he,this.useMultisampledRTT=we}function gM(e,t){function r(i,n=In){let a,s=It.getTransfer(n);if(i===Ri)return e.UNSIGNED_BYTE;if(i===jh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===qh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Qp)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===em)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Kp)return e.BYTE;if(i===Jp)return e.SHORT;if(i===so)return e.UNSIGNED_SHORT;if(i===Wh)return e.INT;if(i===an)return e.UNSIGNED_INT;if(i===rn)return e.FLOAT;if(i===ho)return e.HALF_FLOAT;if(i===tm)return e.ALPHA;if(i===rm)return e.RGB;if(i===vi)return e.RGBA;if(i===lo)return e.DEPTH_COMPONENT;if(i===co)return e.DEPTH_STENCIL;if(i===im)return e.RED;if(i===Xh)return e.RED_INTEGER;if(i===nm)return e.RG;if(i===Zh)return e.RG_INTEGER;if(i===Yh)return e.RGBA_INTEGER;if(i===Sl||i===wl||i===Tl||i===El)if(s===zt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Sl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===El)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Sl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===El)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===uh||i===hh||i===dh||i===fh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===uh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===dh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===fh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ph||i===mh||i===gh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ph||i===mh)return s===zt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===gh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===vh||i===xh||i===_h||i===yh||i===bh||i===Mh||i===Sh||i===wh||i===Th||i===Eh||i===Ah||i===Ch||i===Rh||i===Lh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===vh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_h)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===yh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Mh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Sh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===wh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Th)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Eh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ah)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ch)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Rh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Lh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ih||i===Ph||i===Dh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Ih)return s===zt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ph)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uh||i===kh||i===Nh||i===Fh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Uh)return a.COMPRESSED_RED_RGTC1_EXT;if(i===kh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Nh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===oo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:r}}var vM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xM=`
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

}`,_M=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new Lm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new er({vertexShader:vM,fragmentShader:xM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new Ii(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yM=class extends ns{constructor(e,t){super();let r=this,i=null,n=1,a=null,s="local-floor",o=1,l=null,c=null,h=null,p=null,f=null,x=null,v=typeof XRWebGLBinding<"u",g=new _M,m={},u=t.getContextAttributes(),_=null,d=null,y=[],M=[],b=new ct,S=null,E=new ni;E.viewport=new wt;let T=new ni;T.viewport=new wt;let w=[E,T],C=new Px,R=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ee=y[q];return ee===void 0&&(ee=new Ou,y[q]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(q){let ee=y[q];return ee===void 0&&(ee=new Ou,y[q]=ee),ee.getGripSpace()},this.getHand=function(q){let ee=y[q];return ee===void 0&&(ee=new Ou,y[q]=ee),ee.getHandSpace()};function L(q){let ee=M.indexOf(q.inputSource);if(ee===-1)return;let re=y[ee];re!==void 0&&(re.update(q.inputSource,q.frame,l||a),re.dispatchEvent({type:q.type,data:q.inputSource}))}function U(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",I);for(let q=0;q<y.length;q++){let ee=M[q];ee!==null&&(M[q]=null,y[q].disconnect(ee))}R=null,A=null,g.reset();for(let q in m)delete m[q];e.setRenderTarget(_),f=null,p=null,h=null,i=null,d=null,de.stop(),r.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){n=q,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){s=q,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(_=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",U),i.addEventListener("inputsourceschange",I),u.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,re=null,he=null;u.depth&&(he=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=u.stencil?co:lo,re=u.stencil?oo:an);let K={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:n};h=this.getBinding(),p=h.createProjectionLayer(K),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),d=new sn(p.textureWidth,p.textureHeight,{format:vi,type:Ri,depthTexture:new Ol(p.textureWidth,p.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let ee={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:n};f=new XRWebGLLayer(i,t,ee),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),d=new sn(f.framebufferWidth,f.framebufferHeight,{format:vi,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}d.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(s),de.setContext(i),de.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function I(q){for(let ee=0;ee<q.removed.length;ee++){let re=q.removed[ee],he=M.indexOf(re);he>=0&&(M[he]=null,y[he].disconnect(re))}for(let ee=0;ee<q.added.length;ee++){let re=q.added[ee],he=M.indexOf(re);if(he===-1){for(let ne=0;ne<y.length;ne++)if(ne>=M.length){M.push(re),he=ne;break}else if(M[ne]===null){M[ne]=re,he=ne;break}if(he===-1)break}let K=y[he];K&&K.connect(re)}}let F=new Z,D=new Z;function O(q,ee,re){F.setFromMatrixPosition(ee.matrixWorld),D.setFromMatrixPosition(re.matrixWorld);let he=F.distanceTo(D),K=ee.projectionMatrix.elements,ne=re.projectionMatrix.elements,ie=K[14]/(K[10]-1),N=K[14]/(K[10]+1),me=(K[9]+1)/K[5],Ue=(K[9]-1)/K[5],Xe=(K[8]-1)/K[0],ge=(ne[8]+1)/ne[0],He=ie*Xe,Ce=ie*ge,we=he/(-Xe+ge),dt=we*-Xe;if(ee.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(dt),q.translateZ(we),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),K[10]===-1)q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Pe=ie+we,Mt=N+we,B=He-dt,k=Ce+(he-dt),J=me*N/Mt*Pe,se=Ue*N/Mt*Pe;q.projectionMatrix.makePerspective(B,k,J,se,Pe,Mt),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function V(q,ee){ee===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ee.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(i===null)return;let ee=q.near,re=q.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(re=g.depthFar)),C.near=T.near=E.near=ee,C.far=T.far=E.far=re,(R!==C.near||A!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,A=C.far),C.layers.mask=q.layers.mask|6,E.layers.mask=C.layers.mask&3,T.layers.mask=C.layers.mask&5;let he=q.parent,K=C.cameras;V(C,he);for(let ne=0;ne<K.length;ne++)V(K[ne],he);K.length===2?O(C,E,T):C.projectionMatrix.copy(E.projectionMatrix),X(q,C,he)};function X(q,ee,re){re===null?q.matrix.copy(ee.matrixWorld):(q.matrix.copy(re.matrixWorld),q.matrix.invert(),q.matrix.multiply(ee.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ee.projectionMatrix),q.projectionMatrixInverse.copy(ee.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Bh*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(p===null&&f===null))return o},this.setFoveation=function(q){o=q,p!==null&&(p.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(q){return m[q]};let Q=null;function ae(q,ee){if(c=ee.getViewerPose(l||a),x=ee,c!==null){let re=c.views;f!==null&&(e.setRenderTargetFramebuffer(d,f.framebuffer),e.setRenderTarget(d));let he=!1;re.length!==C.cameras.length&&(C.cameras.length=0,he=!0);for(let ne=0;ne<re.length;ne++){let ie=re[ne],N=null;if(f!==null)N=f.getViewport(ie);else{let Ue=h.getViewSubImage(p,ie);N=Ue.viewport,ne===0&&(e.setRenderTargetTextures(d,Ue.colorTexture,Ue.depthStencilTexture),e.setRenderTarget(d))}let me=w[ne];me===void 0&&(me=new ni,me.layers.enable(ne),me.viewport=new wt,w[ne]=me),me.matrix.fromArray(ie.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(ie.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(N.x,N.y,N.width,N.height),ne===0&&(C.matrix.copy(me.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),he===!0&&C.cameras.push(me)}let K=i.enabledFeatures;if(K&&K.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=r.getBinding();let ne=h.getDepthInformation(re[0]);ne&&ne.isValid&&ne.texture&&g.init(ne,i.renderState)}if(K&&K.includes("camera-access")&&v){e.state.unbindTexture(),h=r.getBinding();for(let ne=0;ne<re.length;ne++){let ie=re[ne].camera;if(ie){let N=m[ie];N||(N=new Lm,m[ie]=N);let me=h.getCameraImage(ie);N.sourceTexture=me}}}}for(let re=0;re<y.length;re++){let he=M[re],K=y[re];he!==null&&K!==void 0&&K.update(he,ee,l||a)}Q&&Q(q,ee),ee.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ee}),x=null}let de=new Bm;de.setAnimationLoop(ae),this.setAnimationLoop=function(q){Q=q},this.dispose=function(){}}},ea=new Li,bM=new Ut;function MM(e,t){function r(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,bm(e)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function n(m,u,_,d,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(m,u):u.isMeshToonMaterial?(a(m,u),p(m,u)):u.isMeshPhongMaterial?(a(m,u),h(m,u)):u.isMeshStandardMaterial?(a(m,u),f(m,u),u.isMeshPhysicalMaterial&&x(m,u,y)):u.isMeshMatcapMaterial?(a(m,u),v(m,u)):u.isMeshDepthMaterial?a(m,u):u.isMeshDistanceMaterial?(a(m,u),g(m,u)):u.isMeshNormalMaterial?a(m,u):u.isLineBasicMaterial?(s(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,_,d):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,r(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,r(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,r(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===vr&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,r(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===vr&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,r(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,r(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,r(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let _=t.get(u),d=_.envMap,y=_.envMapRotation;d&&(m.envMap.value=d,ea.copy(y),ea.x*=-1,ea.y*=-1,ea.z*=-1,d.isCubeTexture&&d.isRenderTargetTexture===!1&&(ea.y*=-1,ea.z*=-1),m.envMapRotation.value.setFromMatrix4(bM.makeRotationFromEuler(ea)),m.flipEnvMap.value=d.isCubeTexture&&d.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,r(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,r(u.aoMap,m.aoMapTransform))}function s(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,r(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,_,d){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*_,m.scale.value=d*.5,u.map&&(m.map.value=u.map,r(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,r(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,r(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,r(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function p(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,r(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,r(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function x(m,u,_){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,r(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,r(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,r(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,r(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,r(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===vr&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,r(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,r(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,r(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,r(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,r(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,r(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,r(u.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,u){u.matcap&&(m.matcap.value=u.matcap)}function g(m,u){let _=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function SM(e,t,r,i){let n={},a={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,d){let y=d.program;i.uniformBlockBinding(_,y)}function c(_,d){let y=n[_.id];y===void 0&&(v(_),y=h(_),n[_.id]=y,_.addEventListener("dispose",m));let M=d.program;i.updateUBOMapping(_,M);let b=t.render.frame;a[_.id]!==b&&(f(_),a[_.id]=b)}function h(_){let d=p();_.__bindingPointIndex=d;let y=e.createBuffer(),M=_.__size,b=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,M,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,d,y),y}function p(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let d=n[_.id],y=_.uniforms,M=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,d);for(let b=0,S=y.length;b<S;b++){let E=Array.isArray(y[b])?y[b]:[y[b]];for(let T=0,w=E.length;T<w;T++){let C=E[T];if(x(C,b,T,M)===!0){let R=C.__offset,A=Array.isArray(C.value)?C.value:[C.value],L=0;for(let U=0;U<A.length;U++){let I=A[U],F=g(I);typeof I=="number"||typeof I=="boolean"?(C.__data[0]=I,e.bufferSubData(e.UNIFORM_BUFFER,R+L,C.__data)):I.isMatrix3?(C.__data[0]=I.elements[0],C.__data[1]=I.elements[1],C.__data[2]=I.elements[2],C.__data[3]=0,C.__data[4]=I.elements[3],C.__data[5]=I.elements[4],C.__data[6]=I.elements[5],C.__data[7]=0,C.__data[8]=I.elements[6],C.__data[9]=I.elements[7],C.__data[10]=I.elements[8],C.__data[11]=0):(I.toArray(C.__data,L),L+=F.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,R,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function x(_,d,y,M){let b=_.value,S=d+"_"+y;if(M[S]===void 0)return typeof b=="number"||typeof b=="boolean"?M[S]=b:M[S]=b.clone(),!0;{let E=M[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[S]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function v(_){let d=_.uniforms,y=0,M=16;for(let S=0,E=d.length;S<E;S++){let T=Array.isArray(d[S])?d[S]:[d[S]];for(let w=0,C=T.length;w<C;w++){let R=T[w],A=Array.isArray(R.value)?R.value:[R.value];for(let L=0,U=A.length;L<U;L++){let I=A[L],F=g(I),D=y%M,O=D%F.boundary,V=D+O;y+=O,V!==0&&M-V<F.storage&&(y+=M-V),R.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=F.storage}}}let b=y%M;return b>0&&(y+=M-b),_.__size=y,_.__cache={},this}function g(_){let d={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(d.boundary=4,d.storage=4):_.isVector2?(d.boundary=8,d.storage=8):_.isVector3||_.isColor?(d.boundary=16,d.storage=12):_.isVector4?(d.boundary=16,d.storage=16):_.isMatrix3?(d.boundary=48,d.storage=48):_.isMatrix4?(d.boundary=64,d.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),d}function m(_){let d=_.target;d.removeEventListener("dispose",m);let y=s.indexOf(d.__bindingPointIndex);s.splice(y,1),e.deleteBuffer(n[d.id]),delete n[d.id],delete a[d.id]}function u(){for(let _ in n)e.deleteBuffer(n[_]);s=[],n={},a={}}return{bind:l,update:c,dispose:u}}var Wm=class{constructor(e={}){let{canvas:t=Ov(),context:r=null,depth:i=!0,stencil:n=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=r.getContextAttributes().alpha}else f=a;let x=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,u=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Un,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let d=this,y=!1;this._outputColorSpace=lr;let M=0,b=0,S=null,E=-1,T=null,w=new wt,C=new wt,R=null,A=new Ne(0),L=0,U=t.width,I=t.height,F=1,D=null,O=null,V=new wt(0,0,U,I),X=new wt(0,0,U,I),Q=!1,ae=new po,de=!1,q=!1,ee=new Ut,re=new Z,he=new wt,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ne=!1;function ie(){return S===null?F:1}let N=r;function me(P,H){return t.getContext(P,H)}try{let P={alpha:!0,depth:i,stencil:n,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",ke,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",$e,!1),N===null){let H="webgl2";if(N=me(H,P),N===null)throw me(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let Ue,Xe,ge,He,Ce,we,dt,Pe,Mt,B,k,J,se,fe,ue,Le,be,Ve,Ge,_e,Me,Je,Ze,Ie;function gt(){Ue=new Uy(N),Ue.init(),Je=new gM(N,Ue),Xe=new Ay(N,Ue,e,Je),ge=new pM(N,Ue),Xe.reversedDepthBuffer&&p&&ge.buffers.depth.setReversed(!0),He=new Fy(N),Ce=new tM,we=new mM(N,Ue,ge,Ce,Xe,Je,He),dt=new Ry(d),Pe=new Dy(d),Mt=new Gx(N),Ze=new Ty(N,Mt),B=new ky(N,Mt,He,Ze),k=new Oy(N,B,Mt,He),Ge=new zy(N,Xe,we),Le=new Cy(Ce),J=new eM(d,dt,Pe,Ue,Xe,Ze,Le),se=new MM(d,Ce),fe=new iM,ue=new cM(Ue),Ve=new wy(d,dt,Pe,ge,k,f,o),be=new dM(d,k,Xe),Ie=new SM(N,He,Xe,ge),_e=new Ey(N,Ue,He),Me=new Ny(N,Ue,He),He.programs=J.programs,d.capabilities=Xe,d.extensions=Ue,d.properties=Ce,d.renderLists=fe,d.shadowMap=be,d.state=ge,d.info=He}gt();let j=new yM(d,N);this.xr=j,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let P=Ue.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ue.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(P){P!==void 0&&(F=P,this.setSize(U,I,!1))},this.getSize=function(P){return P.set(U,I)},this.setSize=function(P,H,$=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=P,I=H,t.width=Math.floor(P*F),t.height=Math.floor(H*F),$===!0&&(t.style.width=P+"px",t.style.height=H+"px"),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(U*F,I*F).floor()},this.setDrawingBufferSize=function(P,H,$){U=P,I=H,F=$,t.width=Math.floor(P*$),t.height=Math.floor(H*$),this.setViewport(0,0,P,H)},this.getCurrentViewport=function(P){return P.copy(w)},this.getViewport=function(P){return P.copy(V)},this.setViewport=function(P,H,$,Y){P.isVector4?V.set(P.x,P.y,P.z,P.w):V.set(P,H,$,Y),ge.viewport(w.copy(V).multiplyScalar(F).round())},this.getScissor=function(P){return P.copy(X)},this.setScissor=function(P,H,$,Y){P.isVector4?X.set(P.x,P.y,P.z,P.w):X.set(P,H,$,Y),ge.scissor(C.copy(X).multiplyScalar(F).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(P){ge.setScissorTest(Q=P)},this.setOpaqueSort=function(P){D=P},this.setTransparentSort=function(P){O=P},this.getClearColor=function(P){return P.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,$=!0){let Y=0;if(P){let G=!1;if(S!==null){let oe=S.texture.format;G=oe===Yh||oe===Zh||oe===Xh}if(G){let oe=S.texture.type,xe=oe===Ri||oe===an||oe===so||oe===oo||oe===jh||oe===qh,ve=Ve.getClearColor(),Se=Ve.getClearAlpha(),Ye=ve.r,ze=ve.g,Ke=ve.b;xe?(x[0]=Ye,x[1]=ze,x[2]=Ke,x[3]=Se,N.clearBufferuiv(N.COLOR,0,x)):(v[0]=Ye,v[1]=ze,v[2]=Ke,v[3]=Se,N.clearBufferiv(N.COLOR,0,v))}else Y|=N.COLOR_BUFFER_BIT}H&&(Y|=N.DEPTH_BUFFER_BIT),$&&(Y|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ke,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",$e,!1),Ve.dispose(),fe.dispose(),ue.dispose(),Ce.dispose(),dt.dispose(),Pe.dispose(),k.dispose(),Ze.dispose(),Ie.dispose(),J.dispose(),j.dispose(),j.removeEventListener("sessionstart",qr),j.removeEventListener("sessionend",Cr),Xi.stop()};function ke(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let P=He.autoReset,H=be.enabled,$=be.autoUpdate,Y=be.needsUpdate,G=be.type;gt(),He.autoReset=P,be.enabled=H,be.autoUpdate=$,be.needsUpdate=Y,be.type=G}function $e(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ye(P){let H=P.target;H.removeEventListener("dispose",ye),pe(H)}function pe(P){qe(P),Ce.remove(P)}function qe(P){let H=Ce.get(P).programs;H!==void 0&&(H.forEach(function($){J.releaseProgram($)}),P.isShaderMaterial&&J.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,$,Y,G,oe){H===null&&(H=K);let xe=G.isMesh&&G.matrixWorld.determinant()<0,ve=Zo(P,H,$,Y,G);ge.setMaterial(Y,xe);let Se=$.index,Ye=1;if(Y.wireframe===!0){if(Se=B.getWireframeAttribute($),Se===void 0)return;Ye=2}let ze=$.drawRange,Ke=$.attributes.position,lt=ze.start*Ye,We=(ze.start+ze.count)*Ye;oe!==null&&(lt=Math.max(lt,oe.start*Ye),We=Math.min(We,(oe.start+oe.count)*Ye)),Se!==null?(lt=Math.max(lt,0),We=Math.min(We,Se.count)):Ke!=null&&(lt=Math.max(lt,0),We=Math.min(We,Ke.count));let yt=We-lt;if(yt<0||yt===1/0)return;Ze.setup(G,Y,ve,$,Se);let Qe,ut=_e;if(Se!==null&&(Qe=Mt.get(Se),ut=Me,ut.setIndex(Qe)),G.isMesh)Y.wireframe===!0?(ge.setLineWidth(Y.wireframeLinewidth*ie()),ut.setMode(N.LINES)):ut.setMode(N.TRIANGLES);else if(G.isLine){let Oe=Y.linewidth;Oe===void 0&&(Oe=1),ge.setLineWidth(Oe*ie()),G.isLineSegments?ut.setMode(N.LINES):G.isLineLoop?ut.setMode(N.LINE_LOOP):ut.setMode(N.LINE_STRIP)}else G.isPoints?ut.setMode(N.POINTS):G.isSprite&&ut.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)uo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ue.get("WEBGL_multi_draw"))ut.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Oe=G._multiDrawStarts,Jt=G._multiDrawCounts,Rr=G._multiDrawCount,sr=Se?Mt.get(Se).bytesPerElement:1,Zi=Ce.get(Y).currentProgram.getUniforms();for(let Sr=0;Sr<Rr;Sr++)Zi.setValue(N,"_gl_DrawID",Sr),ut.render(Oe[Sr]/sr,Jt[Sr])}else if(G.isInstancedMesh)ut.renderInstances(lt,yt,G.count);else if($.isInstancedBufferGeometry){let Oe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Jt=Math.min($.instanceCount,Oe);ut.renderInstances(lt,yt,Jt)}else ut.render(lt,yt)};function tt(P,H,$){P.transparent===!0&&P.side===Zt&&P.forceSinglePass===!1?(P.side=vr,P.needsUpdate=!0,Aa(P,H,$),P.side=Nn,P.needsUpdate=!0,Aa(P,H,$),P.side=Zt):Aa(P,H,$)}this.compile=function(P,H,$=null){$===null&&($=P),m=ue.get($),m.init(H),_.push(m),$.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),P!==$&&P.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let Y=new Set;return P.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let oe=G.material;if(oe)if(Array.isArray(oe))for(let xe=0;xe<oe.length;xe++){let ve=oe[xe];tt(ve,$,G),Y.add(ve)}else tt(oe,$,G),Y.add(oe)}),m=_.pop(),Y},this.compileAsync=function(P,H,$=null){let Y=this.compile(P,H,$);return new Promise(G=>{function oe(){if(Y.forEach(function(xe){Ce.get(xe).currentProgram.isReady()&&Y.delete(xe)}),Y.size===0){G(P);return}setTimeout(oe,10)}Ue.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let $t=null;function At(P){$t&&$t(P)}function qr(){Xi.stop()}function Cr(){Xi.start()}let Xi=new Bm;Xi.setAnimationLoop(At),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(P){$t=P,j.setAnimationLoop(P),P===null?Xi.stop():Xi.start()},j.addEventListener("sessionstart",qr),j.addEventListener("sessionend",Cr),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(H),H=j.getCamera()),P.isScene===!0&&P.onBeforeRender(d,P,H,S),m=ue.get(P,_.length),m.init(H),_.push(m),ee.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ae.setFromProjectionMatrix(ee,Ci,H.reversedDepth),q=this.localClippingEnabled,de=Le.init(this.clippingPlanes,q),g=fe.get(P,u.length),g.init(),u.push(g),j.enabled===!0&&j.isPresenting===!0){let oe=d.xr.getDepthSensingMesh();oe!==null&&qs(oe,H,-1/0,d.sortObjects)}qs(P,H,0,d.sortObjects),g.finish(),d.sortObjects===!0&&g.sort(D,O),ne=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ne&&Ve.addToRenderList(g,P),this.info.render.frame++,de===!0&&Le.beginShadows();let $=m.state.shadowsArray;be.render($,P,H),de===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,G=g.transmissive;if(m.setupLights(),H.isArrayCamera){let oe=H.cameras;if(G.length>0)for(let xe=0,ve=oe.length;xe<ve;xe++){let Se=oe[xe];Wo(Y,G,P,Se)}ne&&Ve.render(P);for(let xe=0,ve=oe.length;xe<ve;xe++){let Se=oe[xe];Xs(g,P,Se,Se.viewport)}}else G.length>0&&Wo(Y,G,P,H),ne&&Ve.render(P),Xs(g,P,H);S!==null&&b===0&&(we.updateMultisampleRenderTarget(S),we.updateRenderTargetMipmap(S)),P.isScene===!0&&P.onAfterRender(d,P,H),Ze.resetDefaultState(),E=-1,T=null,_.pop(),_.length>0?(m=_[_.length-1],de===!0&&Le.setGlobalState(d.clippingPlanes,m.state.camera)):m=null,u.pop(),u.length>0?g=u[u.length-1]:g=null};function qs(P,H,$,Y){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)$=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)m.pushLight(P),P.castShadow&&m.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||ae.intersectsSprite(P)){Y&&he.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ee);let oe=k.update(P),xe=P.material;xe.visible&&g.push(P,oe,xe,$,he.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||ae.intersectsObject(P))){let oe=k.update(P),xe=P.material;if(Y&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),he.copy(P.boundingSphere.center)):(oe.boundingSphere===null&&oe.computeBoundingSphere(),he.copy(oe.boundingSphere.center)),he.applyMatrix4(P.matrixWorld).applyMatrix4(ee)),Array.isArray(xe)){let ve=oe.groups;for(let Se=0,Ye=ve.length;Se<Ye;Se++){let ze=ve[Se],Ke=xe[ze.materialIndex];Ke&&Ke.visible&&g.push(P,oe,Ke,$,he.z,ze)}}else xe.visible&&g.push(P,oe,xe,$,he.z,null)}}let G=P.children;for(let oe=0,xe=G.length;oe<xe;oe++)qs(G[oe],H,$,Y)}function Xs(P,H,$,Y){let G=P.opaque,oe=P.transmissive,xe=P.transparent;m.setupLightsView($),de===!0&&Le.setGlobalState(d.clippingPlanes,$),Y&&ge.viewport(w.copy(Y)),G.length>0&&qn(G,H,$),oe.length>0&&qn(oe,H,$),xe.length>0&&qn(xe,H,$),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Wo(P,H,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Y.id]===void 0&&(m.state.transmissionRenderTarget[Y.id]=new sn(1,1,{generateMipmaps:!0,type:Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float")?ho:Ri,minFilter:sa,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:It.workingColorSpace}));let G=m.state.transmissionRenderTarget[Y.id],oe=Y.viewport||w;G.setSize(oe.z*d.transmissionResolutionScale,oe.w*d.transmissionResolutionScale);let xe=d.getRenderTarget(),ve=d.getActiveCubeFace(),Se=d.getActiveMipmapLevel();d.setRenderTarget(G),d.getClearColor(A),L=d.getClearAlpha(),L<1&&d.setClearColor(16777215,.5),d.clear(),ne&&Ve.render($);let Ye=d.toneMapping;d.toneMapping=Un;let ze=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),m.setupLightsView(Y),de===!0&&Le.setGlobalState(d.clippingPlanes,Y),qn(P,$,Y),we.updateMultisampleRenderTarget(G),we.updateRenderTargetMipmap(G),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let lt=0,We=H.length;lt<We;lt++){let yt=H[lt],Qe=yt.object,ut=yt.geometry,Oe=yt.material,Jt=yt.group;if(Oe.side===Zt&&Qe.layers.test(Y.layers)){let Rr=Oe.side;Oe.side=vr,Oe.needsUpdate=!0,jo(Qe,$,Y,ut,Oe,Jt),Oe.side=Rr,Oe.needsUpdate=!0,Ke=!0}}Ke===!0&&(we.updateMultisampleRenderTarget(G),we.updateRenderTargetMipmap(G))}d.setRenderTarget(xe,ve,Se),d.setClearColor(A,L),ze!==void 0&&(Y.viewport=ze),d.toneMapping=Ye}function qn(P,H,$){let Y=H.isScene===!0?H.overrideMaterial:null;for(let G=0,oe=P.length;G<oe;G++){let xe=P[G],ve=xe.object,Se=xe.geometry,Ye=xe.group,ze=xe.material;ze.allowOverride===!0&&Y!==null&&(ze=Y),ve.layers.test($.layers)&&jo(ve,H,$,Se,ze,Ye)}}function jo(P,H,$,Y,G,oe){P.onBeforeRender(d,H,$,Y,G,oe),P.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),G.onBeforeRender(d,H,$,Y,P,oe),G.transparent===!0&&G.side===Zt&&G.forceSinglePass===!1?(G.side=vr,G.needsUpdate=!0,d.renderBufferDirect($,H,Y,G,P,oe),G.side=Nn,G.needsUpdate=!0,d.renderBufferDirect($,H,Y,G,P,oe),G.side=Zt):d.renderBufferDirect($,H,Y,G,P,oe),P.onAfterRender(d,H,$,Y,G,oe)}function Aa(P,H,$){H.isScene!==!0&&(H=K);let Y=Ce.get(P),G=m.state.lights,oe=m.state.shadowsArray,xe=G.state.version,ve=J.getParameters(P,G.state,oe,H,$),Se=J.getProgramCacheKey(ve),Ye=Y.programs;Y.environment=P.isMeshStandardMaterial?H.environment:null,Y.fog=H.fog,Y.envMap=(P.isMeshStandardMaterial?Pe:dt).get(P.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,Ye===void 0&&(P.addEventListener("dispose",ye),Ye=new Map,Y.programs=Ye);let ze=Ye.get(Se);if(ze!==void 0){if(Y.currentProgram===ze&&Y.lightsStateVersion===xe)return Xo(P,ve),ze}else ve.uniforms=J.getUniforms(P),P.onBeforeCompile(ve,d),ze=J.acquireProgram(ve,Se),Ye.set(Se,ze),Y.uniforms=ve.uniforms;let Ke=Y.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ke.clippingPlanes=Le.uniform),Xo(P,ve),Y.needsLights=hu(P),Y.lightsStateVersion=xe,Y.needsLights&&(Ke.ambientLightColor.value=G.state.ambient,Ke.lightProbe.value=G.state.probe,Ke.directionalLights.value=G.state.directional,Ke.directionalLightShadows.value=G.state.directionalShadow,Ke.spotLights.value=G.state.spot,Ke.spotLightShadows.value=G.state.spotShadow,Ke.rectAreaLights.value=G.state.rectArea,Ke.ltc_1.value=G.state.rectAreaLTC1,Ke.ltc_2.value=G.state.rectAreaLTC2,Ke.pointLights.value=G.state.point,Ke.pointLightShadows.value=G.state.pointShadow,Ke.hemisphereLights.value=G.state.hemi,Ke.directionalShadowMap.value=G.state.directionalShadowMap,Ke.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ke.spotShadowMap.value=G.state.spotShadowMap,Ke.spotLightMatrix.value=G.state.spotLightMatrix,Ke.spotLightMap.value=G.state.spotLightMap,Ke.pointShadowMap.value=G.state.pointShadowMap,Ke.pointShadowMatrix.value=G.state.pointShadowMatrix),Y.currentProgram=ze,Y.uniformsList=null,ze}function qo(P){if(P.uniformsList===null){let H=P.currentProgram.getUniforms();P.uniformsList=Rl.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function Xo(P,H){let $=Ce.get(P);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function Zo(P,H,$,Y,G){H.isScene!==!0&&(H=K),we.resetTextureUnits();let oe=H.fog,xe=Y.isMeshStandardMaterial?H.environment:null,ve=S===null?d.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:rs,Se=(Y.isMeshStandardMaterial?Pe:dt).get(Y.envMap||xe),Ye=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ze=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ke=!!$.morphAttributes.position,lt=!!$.morphAttributes.normal,We=!!$.morphAttributes.color,yt=Un;Y.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(yt=d.toneMapping);let Qe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ut=Qe!==void 0?Qe.length:0,Oe=Ce.get(Y),Jt=m.state.lights;if(de===!0&&(q===!0||P!==T)){let Xt=P===T&&Y.id===E;Le.setState(Y,P,Xt)}let Rr=!1;Y.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Jt.state.version||Oe.outputColorSpace!==ve||G.isBatchedMesh&&Oe.batching===!1||!G.isBatchedMesh&&Oe.batching===!0||G.isBatchedMesh&&Oe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Oe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Oe.instancing===!1||!G.isInstancedMesh&&Oe.instancing===!0||G.isSkinnedMesh&&Oe.skinning===!1||!G.isSkinnedMesh&&Oe.skinning===!0||G.isInstancedMesh&&Oe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Oe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Oe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Oe.instancingMorph===!1&&G.morphTexture!==null||Oe.envMap!==Se||Y.fog===!0&&Oe.fog!==oe||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==Le.numPlanes||Oe.numIntersection!==Le.numIntersection)||Oe.vertexAlphas!==Ye||Oe.vertexTangents!==ze||Oe.morphTargets!==Ke||Oe.morphNormals!==lt||Oe.morphColors!==We||Oe.toneMapping!==yt||Oe.morphTargetsCount!==ut)&&(Rr=!0):(Rr=!0,Oe.__version=Y.version);let sr=Oe.currentProgram;Rr===!0&&(sr=Aa(Y,H,G));let Zi=!1,Sr=!1,Xn=!1,Ft=sr.getUniforms(),Lr=Oe.uniforms;if(ge.useProgram(sr.program)&&(Zi=!0,Sr=!0,Xn=!0),Y.id!==E&&(E=Y.id,Sr=!0),Zi||T!==P){ge.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ft.setValue(N,"projectionMatrix",P.projectionMatrix),Ft.setValue(N,"viewMatrix",P.matrixWorldInverse);let Xt=Ft.map.cameraPosition;Xt!==void 0&&Xt.setValue(N,re.setFromMatrixPosition(P.matrixWorld)),Xe.logarithmicDepthBuffer&&Ft.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ft.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),T!==P&&(T=P,Sr=!0,Xn=!0)}if(G.isSkinnedMesh){Ft.setOptional(N,G,"bindMatrix"),Ft.setOptional(N,G,"bindMatrixInverse");let Xt=G.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Ft.setValue(N,"boneTexture",Xt.boneTexture,we))}G.isBatchedMesh&&(Ft.setOptional(N,G,"batchingTexture"),Ft.setValue(N,"batchingTexture",G._matricesTexture,we),Ft.setOptional(N,G,"batchingIdTexture"),Ft.setValue(N,"batchingIdTexture",G._indirectTexture,we),Ft.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&Ft.setValue(N,"batchingColorTexture",G._colorsTexture,we));let Gr=$.morphAttributes;if((Gr.position!==void 0||Gr.normal!==void 0||Gr.color!==void 0)&&Ge.update(G,$,sr),(Sr||Oe.receiveShadow!==G.receiveShadow)&&(Oe.receiveShadow=G.receiveShadow,Ft.setValue(N,"receiveShadow",G.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Lr.envMap.value=Se,Lr.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&H.environment!==null&&(Lr.envMapIntensity.value=H.environmentIntensity),Sr&&(Ft.setValue(N,"toneMappingExposure",d.toneMappingExposure),Oe.needsLights&&uu(Lr,Xn),oe&&Y.fog===!0&&se.refreshFogUniforms(Lr,oe),se.refreshMaterialUniforms(Lr,Y,F,I,m.state.transmissionRenderTarget[P.id]),Rl.upload(N,qo(Oe),Lr,we)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(Rl.upload(N,qo(Oe),Lr,we),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ft.setValue(N,"center",G.center),Ft.setValue(N,"modelViewMatrix",G.modelViewMatrix),Ft.setValue(N,"normalMatrix",G.normalMatrix),Ft.setValue(N,"modelMatrix",G.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Xt=Y.uniformsGroups;for(let Nr=0,Zs=Xt.length;Nr<Zs;Nr++){let Ti=Xt[Nr];Ie.update(Ti,sr),Ie.bind(Ti,sr)}}return sr}function uu(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function hu(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(P,H,$){let Y=Ce.get(P);Y.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ce.get(P.texture).__webglTexture=H,Ce.get(P.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){let $=Ce.get(P);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0};let du=N.createFramebuffer();this.setRenderTarget=function(P,H=0,$=0){S=P,M=H,b=$;let Y=!0,G=null,oe=!1,xe=!1;if(P){let ve=Ce.get(P);if(ve.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(N.FRAMEBUFFER,null),Y=!1;else if(ve.__webglFramebuffer===void 0)we.setupRenderTarget(P);else if(ve.__hasExternalTextures)we.rebindTextures(P,Ce.get(P.texture).__webglTexture,Ce.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ze=P.depthTexture;if(ve.__boundDepthTexture!==ze){if(ze!==null&&Ce.has(ze)&&(P.width!==ze.image.width||P.height!==ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(P)}}let Se=P.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(xe=!0);let Ye=Ce.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ye[H])?G=Ye[H][$]:G=Ye[H],oe=!0):P.samples>0&&we.useMultisampledRTT(P)===!1?G=Ce.get(P).__webglMultisampledFramebuffer:Array.isArray(Ye)?G=Ye[$]:G=Ye,w.copy(P.viewport),C.copy(P.scissor),R=P.scissorTest}else w.copy(V).multiplyScalar(F).floor(),C.copy(X).multiplyScalar(F).floor(),R=Q;if($!==0&&(G=du),ge.bindFramebuffer(N.FRAMEBUFFER,G)&&Y&&ge.drawBuffers(P,G),ge.viewport(w),ge.scissor(C),ge.setScissorTest(R),oe){let ve=Ce.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,ve.__webglTexture,$)}else if(xe){let ve=H;for(let Se=0;Se<P.textures.length;Se++){let Ye=Ce.get(P.textures[Se]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Se,Ye.__webglTexture,$,ve)}}else if(P!==null&&$!==0){let ve=Ce.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ve.__webglTexture,$)}E=-1},this.readRenderTargetPixels=function(P,H,$,Y,G,oe,xe,ve=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se){ge.bindFramebuffer(N.FRAMEBUFFER,Se);try{let Ye=P.textures[ve],ze=Ye.format,Ke=Ye.type;if(!Xe.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-Y&&$>=0&&$<=P.height-G&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ve),N.readPixels(H,$,Y,G,Je.convert(ze),Je.convert(Ke),oe))}finally{let Ye=S!==null?Ce.get(S).__webglFramebuffer:null;ge.bindFramebuffer(N.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(P,H,$,Y,G,oe,xe,ve=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&xe!==void 0&&(Se=Se[xe]),Se)if(H>=0&&H<=P.width-Y&&$>=0&&$<=P.height-G){ge.bindFramebuffer(N.FRAMEBUFFER,Se);let Ye=P.textures[ve],ze=Ye.format,Ke=Ye.type;if(!Xe.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,lt),N.bufferData(N.PIXEL_PACK_BUFFER,oe.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ve),N.readPixels(H,$,Y,G,Je.convert(ze),Je.convert(Ke),0);let We=S!==null?Ce.get(S).__webglFramebuffer:null;ge.bindFramebuffer(N.FRAMEBUFFER,We);let yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Bv(N,yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,lt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,oe),N.deleteBuffer(lt),N.deleteSync(yt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,$=0){let Y=Math.pow(2,-$),G=Math.floor(P.image.width*Y),oe=Math.floor(P.image.height*Y),xe=H!==null?H.x:0,ve=H!==null?H.y:0;we.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,xe,ve,G,oe),ge.unbindTexture()};let W=N.createFramebuffer(),Te=N.createFramebuffer();this.copyTextureToTexture=function(P,H,$=null,Y=null,G=0,oe=null){oe===null&&(G!==0?(uo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=G,G=0):oe=0);let xe,ve,Se,Ye,ze,Ke,lt,We,yt,Qe=P.isCompressedTexture?P.mipmaps[oe]:P.image;if($!==null)xe=$.max.x-$.min.x,ve=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,Ye=$.min.x,ze=$.min.y,Ke=$.isBox3?$.min.z:0;else{let Gr=Math.pow(2,-G);xe=Math.floor(Qe.width*Gr),ve=Math.floor(Qe.height*Gr),P.isDataArrayTexture?Se=Qe.depth:P.isData3DTexture?Se=Math.floor(Qe.depth*Gr):Se=1,Ye=0,ze=0,Ke=0}Y!==null?(lt=Y.x,We=Y.y,yt=Y.z):(lt=0,We=0,yt=0);let ut=Je.convert(H.format),Oe=Je.convert(H.type),Jt;H.isData3DTexture?(we.setTexture3D(H,0),Jt=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(we.setTexture2DArray(H,0),Jt=N.TEXTURE_2D_ARRAY):(we.setTexture2D(H,0),Jt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);let Rr=N.getParameter(N.UNPACK_ROW_LENGTH),sr=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Zi=N.getParameter(N.UNPACK_SKIP_PIXELS),Sr=N.getParameter(N.UNPACK_SKIP_ROWS),Xn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Qe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Qe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ye),N.pixelStorei(N.UNPACK_SKIP_ROWS,ze),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ke);let Ft=P.isDataArrayTexture||P.isData3DTexture,Lr=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){let Gr=Ce.get(P),Xt=Ce.get(H),Nr=Ce.get(Gr.__renderTarget),Zs=Ce.get(Xt.__renderTarget);ge.bindFramebuffer(N.READ_FRAMEBUFFER,Nr.__webglFramebuffer),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,Zs.__webglFramebuffer);for(let Ti=0;Ti<Se;Ti++)Ft&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(P).__webglTexture,G,Ke+Ti),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(H).__webglTexture,oe,yt+Ti)),N.blitFramebuffer(Ye,ze,xe,ve,lt,We,xe,ve,N.DEPTH_BUFFER_BIT,N.NEAREST);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||P.isRenderTargetTexture||Ce.has(P)){let Gr=Ce.get(P),Xt=Ce.get(H);ge.bindFramebuffer(N.READ_FRAMEBUFFER,W),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,Te);for(let Nr=0;Nr<Se;Nr++)Ft?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gr.__webglTexture,G,Ke+Nr):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gr.__webglTexture,G),Lr?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xt.__webglTexture,oe,yt+Nr):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Xt.__webglTexture,oe),G!==0?N.blitFramebuffer(Ye,ze,xe,ve,lt,We,xe,ve,N.COLOR_BUFFER_BIT,N.NEAREST):Lr?N.copyTexSubImage3D(Jt,oe,lt,We,yt+Nr,Ye,ze,xe,ve):N.copyTexSubImage2D(Jt,oe,lt,We,Ye,ze,xe,ve);ge.bindFramebuffer(N.READ_FRAMEBUFFER,null),ge.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Lr?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Jt,oe,lt,We,yt,xe,ve,Se,ut,Oe,Qe.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(Jt,oe,lt,We,yt,xe,ve,Se,ut,Qe.data):N.texSubImage3D(Jt,oe,lt,We,yt,xe,ve,Se,ut,Oe,Qe):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,oe,lt,We,xe,ve,ut,Oe,Qe.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,oe,lt,We,Qe.width,Qe.height,ut,Qe.data):N.texSubImage2D(N.TEXTURE_2D,oe,lt,We,xe,ve,ut,Oe,Qe);N.pixelStorei(N.UNPACK_ROW_LENGTH,Rr),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,sr),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Zi),N.pixelStorei(N.UNPACK_SKIP_ROWS,Sr),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Xn),oe===0&&H.generateMipmaps&&N.generateMipmap(Jt),ge.unbindTexture()},this.initRenderTarget=function(P){Ce.get(P).__webglFramebuffer===void 0&&we.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?we.setTextureCube(P,0):P.isData3DTexture?we.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?we.setTexture2DArray(P,0):we.setTexture2D(P,0),ge.unbindTexture()},this.resetState=function(){M=0,b=0,S=null,ge.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};function jm(e,t,r,i,n,a=0){if(!e||a>=.52)return null;let s=r<670,o=t/r<.815,l=r/e.height,h=r*e.offset-l*(8.09*Math.sin(e.pitch)+2.38*Math.cos(e.pitch))-i,p=Math.max(.29,Math.min(o?.548:.654,(h-5)/(l*1.72))),f=i+Math.max((s?7:8)+p*l*.8,h*(o?.415:.407)),x=(o?s?3.71:2.54:4.05)+Math.sin(e.angle)*(o?1.75:3.38),v=((f/r-e.offset)*e.height+(n-e.ty)*Math.cos(e.pitch))/Math.sin(e.pitch),g=Math.cos(e.angle),m=Math.sin(e.angle),u=e.tx+x*g+v*m,_=e.tz-x*m+v*g;return{x:u,z:Math.min(-8.91,_),r:p,energy:(1-Math.min(1,a/.52))**2}}var qm=`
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
  }`;var at=2*Math.PI,et=1,z=2,xo=3,Yt=4,jl=5,$l=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],wM=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],nd=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],ad=e=>{let t=Math.hypot(...e);return t<1e-7?null:e.map(r=>r/t)},Xm=e=>[0,1,2].map(t=>e.reduce((r,i)=>r+i[t],0)/e.length),Zm=(e,t,r,i,n,a)=>Array.from({length:n},(s,o)=>{let l=o*at/n+a;return[e+Math.cos(l)*i,t,r+Math.sin(l)*i]}),Wl=(e,t,r,i,n)=>[[e-i/2,t,r-n/2],[e+i/2,t,r-n/2],[e+i/2,t,r+n/2],[e-i/2,t,r+n/2]],TM=e=>[e>>16&255,e>>8&255,e&255];function zn(e){let t=e>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function cs(e,t){let r=[],i=[],n=[],a=[],s=[0,0,0,0],o=null,l=([b,S,E])=>{let[T,w,C,R]=s,A=Math.cos(R),L=Math.sin(R);return[T+b*A-E*L,w+S,C+b*L+E*A]},c=(b,S,E,T,w)=>{let C=s;s=[...l([b,S,E]),T+C[3]],w(),s=C};function h(b,S,E,T,w){let C=o;o=[...l([S,E,T]),b],w(),o=C}function p(b,S,E=0,T=null){let w=b.map(l),C=Xm(w),R=ad(nd($l(w[1],w[0]),$l(w[2],w[0])));R&&(T&&wM(R,$l(C,l(T)))<0&&(w.reverse(),R=R.map(A=>-A)),r.push({vertices:w,normal:R,center:C,rgb:TM(S),material:E,double:!T,bone:o}))}function f(b,S,E,T=0,w=E){let C=Xm(b.concat(S)),R=b.length;R>2&&p(b,E,T,C),S.length>2&&p(S,w,T,C);for(let A=0;A<R;A++){let L=(A+1)%R,U=S.length===1?[b[A],b[L],S[0]]:[b[A],b[L],S[L],S[A]];p(U,E,T,C)}}function x(b,S,E,T,w,C,R,A=0,L=R){f(Wl(b,S,E,T,C),Wl(b,S+w,E,T,C),R,A,L)}function v(b,S,E,T,w,C,R,A,L,U=0){f(Wl(b,S,E,T,C),R&&A?Wl(b,S+w,E,R,A):[[b,S+w,E]],L,U)}function g(b,S,E,T,w,C,R=12,A=T,L=0,U=C,I=0){f(Zm(b,S,E,T,R,I),A>0?Zm(b,S+w,E,A,R,I):[[b,S+w,E]],C,L,U)}function m(b,S,E,T,w=5,C=0){let R=ad($l(S,b));if(!R)return;let A=ad(nd(R,Math.abs(R[1])>.95?[1,0,0]:[0,1,0])),L=nd(R,A),U=[b,S].map(I=>Array.from({length:w},(F,D)=>{let O=D*at/w;return I.map((V,X)=>V+E*(Math.cos(O)*A[X]+Math.sin(O)*L[X]))}));f(U[0],U[1],T,C)}function u(b,S,E,T,w,C,R=et){p([[b-T/2,S,E],[b+T/2,S,E],[b+T/2,S+w,E],[b-T/2,S+w,E]],C,R)}function _(b,S,E,T,w,C=.7){i.push({at:l([b,S,E]),r:T,color:w,strength:C})}function d(b,S,E,T,w){n.push({at:l([b,S,E]),length:T,color:w})}function y(b,S,E,T,w={}){a.push({type:b,at:l([S,E,T]),...w})}function M(b,S,E,T,w,C,R=ua){let A=Math.cos(w+s[3]),L=Math.sin(w+s[3]),U=l([S,E,T]),I=([D,O,V])=>[D*A-V*L,O,D*L+V*A],F=D=>I(D).map((O,V)=>U[V]+C*O);for(let D of b.faces){let O=D.vertices.map(X=>F(ls(X,D.bone,R))),V=I(ls(D.normal,D.bone,R,!0));r.push({...D,vertices:O,normal:V,center:F(ls(D.center,D.bone,R)),bone:null})}for(let D of b.glows)i.push({...D,at:F(D.at),r:D.r*C});for(let D of b.flags)n.push({...D,at:F(D.at),length:D.length*C})}return t({at:c,joint:h,place:M,face:p,loft:f,drum:g,box:x,roof:v,beam:m,pane:u,glow:_,flag:d,accent:y}),{id:e,faces:r,glows:i,flags:n,accents:a}}var ua=Object.freeze([0,0,0,0]);function ls(e,t,r,i=!1){if(t&&t[3]===5)return i||!r[3]?e:[e[0],e[1]+r[3],e[2]];if(!t||!r[t[3]-1])return e;let n=r[t[3]-1],a=Math.cos(n),s=Math.sin(n),o=i?0:t[0],l=i?0:t[1],c=i?0:t[2],h=e[0]-o,p=e[1]-l,f=e[2]-c;return t[3]===1?[o+h*a-f*s,e[1],c+h*s+f*a]:[o+h*a-p*s,l+h*s+p*a,e[2]]}function Ym(e){let t=0;for(let l of e.faces)t+=(l.vertices.length-2)*3;let r=new Float32Array(t*3),i=new Float32Array(t*3),n=new Float32Array(t*4),a=new Float32Array(t*4),s=0,o=0;for(let l of e.faces){let c=l.vertices,h=l.rgb[0]/255,p=l.rgb[1]/255,f=l.rgb[2]/255;for(let x=1;x<c.length-1;x++)for(let v=0;v<3;v++){let g=c[v?x+v-1:0];r[s]=g[0],r[s+1]=g[1],r[s+2]=g[2],i[s]=l.normal[0],i[s+1]=l.normal[1],i[s+2]=l.normal[2],n[o]=h,n[o+1]=p,n[o+2]=f,n[o+3]=l.material,l.bone&&(a[o]=l.bone[0],a[o+1]=l.bone[1],a[o+2]=l.bone[2],a[o+3]=l.bone[3]),s+=3,o+=4}}return{position:{size:3,data:r},normal:{size:3,data:i},joint:{size:4,data:a},surface:{size:4,data:n}}}var EM=[["merlin","梅林","good","兜帽下的一点星光，金绶斜披过肩。","辨认潜伏的邪恶同伴，暗中引导远征。"],["percival","派西维尔","good","银盔如隼，双手拢在身前。","辨别梅林和莫甘娜，掩护梅林。"],["servant","忠臣","good","兜帽下是整面鸢盾，盾心有金色徽记。","观察组队和投票，协助远征成功。"],["assassin","刺客","evil","暗红兜帽与交叠的短披肩，斗篷斜落。","隐藏立场，寻找真正的梅林。"],["morgana","莫甘娜","evil","覆面长纱，月牙杖中悬着一颗星。","让派西维尔误认你是梅林。"],["mordred","莫德雷德","evil","尖冠与面甲连为一体，双肩如峰。","梅林看不见你。隐藏立场，阻碍远征。"],["oberon","奥伯伦","evil","兜帽下衣褶层叠，肩章上有独冠。","不与其他邪恶角色相认，独自寻找同伴。"],["minion","爪牙","evil","玄铁兜帽，手持一柄长矛。","与邪恶同伴配合，设法阻碍远征。"]],si=Object.fromEntries(EM.map(([e,t,r,i,n])=>{let a=e==="servant"?"loyal-servant":e;return[e,{key:e,name:t,side:r,signature:i,goal:n,painting:"./art/avalon/figures/"+a+"-v6.webp",seal:"./art/avalon/seals/"+a+(e==="percival"?"-v10":"-v5")+".jpg"}]})),Xl=Object.fromEntries(Object.values(si).map(e=>[e.name,e])),cn=1512995,sd=592146,ql=16771241,AM={merlin:[2368310,4210769,5325878,11632976,16700547,16772783],percival:[2499377,3684423,6510944,11704956,16772034,16768398],servant:[2564914,4340033,6574918,12029022,15912342,16769442],assassin:[2169127,4403261,5845306,10041394,14841936,16750709],morgana:[2627879,4990005,8989754,12872019,16755327,16763801],mordred:[2365735,4337984,4470077,8929851,13793106,16733748],oberon:[2367538,4207942,5587014,9921355,15243630,16759418],minion:[2104105,3551804,6308410,9982020,15045479,16738367]};function Km(e,t,r,i,n,a=.2){let s=i/2,o=n/2,l=Math.min(s,o)*a;return[[e-s+l,t,r-o],[e+s-l,t,r-o],[e+s,t,r-o+l],[e+s,t,r+o-l],[e+s-l,t,r+o],[e-s+l,t,r+o],[e-s,t,r+o-l],[e-s,t,r-o+l]]}function Jm(e,t){let[r,i,n,a,s,o]=AM[t],{box:l,loft:c,beam:h,drum:p,face:f,at:x,joint:v,glow:g}=e,m=(A,L,U,I,F,D)=>g(A,L,U,I,F,D),u=(A,L,U,I,F,D,O=r,V=0)=>l(A,L-F/2,U,I,F,D,O,V),_=(A,L,U,I,F,D,O,V=0,X=.22)=>c(Km(A,L,U,I,D,X),Km(A,L+F,U,I,D,X),O,V),d=(A,L,U,I,F=z)=>h(A,L,U,I,5,F),y=(A,L,U,I,F,D,O=z)=>{let V=[[A-I,L,U],[A,L+F,U],[A+I,L,U],[A,L-F,U]];for(let X=0;X<4;X++)f([V[X],V[(X+1)%4],[A,L,U+I*.6]],X===0?o:D,X===0?et:O)},M=(A,L,U,I,F=o)=>{u(A,L,U,I*1.7,I*.24,4,F,et),u(A,L,U,I*.24,I*2.5,4,F,et),y(A,L,U+2,I*.43,I*.58,ql,et)},b=(A,L,U,I,F,D,O,V,X=1,Q=26)=>{for(let ae=0;ae<Q;ae++){let de=D+(O-D)*ae/Q,q=D+(O-D)*(ae+1)/Q,ee=(he,K)=>[A+Math.cos(he)*K,L+Math.sin(he)*K*X,U],re=ae<Q*.44?V:s;f([ee(de,I-F),ee(de,I),ee(q,I),ee(q,I-F)],re,z),f([ee(de,I),[...ee(de,I).slice(0,2),U-4],[...ee(q,I).slice(0,2),U-4],ee(q,I)],a,z)}};function S(A,L,U,I,F){if(A==="merlin"||A==="minion"||A==="percival"){for(let D of[-1,1])d([L-D*F,U,I],[L,U+F*.49,I],1.7,s),d([L-D*F,U,I],[L,U-F*.49,I],1.7,a);y(L,U,I+1,F*.23,F*.41,o),A==="merlin"&&b(L,U,I-1,F*.74,1.5,0,at,a)}else if(A==="servant"){d([L-F,U+F*.65,I],[L+F,U+F*.65,I],2.2,s);for(let D of[-1,1])d([L+D*F,U+F*.65,I],[L+D*F*.76,U-F*.24,I],2,a),d([L+D*F*.76,U-F*.24,I],[L,U-F,I],2,s);d([L,U+F*.95,I+1],[L,U-F*1.28,I+1],1.9,s)}else if(A==="morgana")b(L,U+F*.98,I,F*.87,3,Math.PI*.95,at+.16,a),b(L,U-F*.98,I,F*.87,3,-.16,Math.PI+.16,a),M(L,U,I+2,F*.28);else if(A==="mordred"){b(L,U,I,F*.62,F*.17,0,at,s);for(let D=0;D<8;D++){let O=X=>[L+Math.cos(X)*F*.57,U+Math.sin(X)*F*.57,I],V=D*at/8;f([O(V-.21),O(V+.21),[L+Math.cos(V)*F,U+Math.sin(V)*F,I]],s,z)}y(L,U,I+1,F*.16,F*.26,o)}else if(A==="oberon"){for(let D=-1;D<=1;D++)u(L+D*F*.61,U,I,4,D===0?1.5*F:F,4,s,z);u(L,U-F*.34,I,F*1.44,4,4,a,z),M(L+F*.88,U+F*.83,I+2,3)}else A==="assassin"&&(b(L,U,I,F,F*.24,.7,5.7,a),M(L+F,U,I,5))}let E=["merlin","morgana","mordred","oberon"].includes(t),T=t==="merlin"||t==="morgana"||t==="oberon";p(0,-110,0,98,7,cn,16,106),p(0,-103,0,106,5,a,16,106,z),p(0,-98,0,106,11,r,16,99,z),p(0,-87,0,99,3,s,16,95,z),p(0,-84,0,95,2,cn,16,95);for(let A=0;A<16;A++)x(0,0,0,A*at/16,()=>u(0,-93,102,A%4?4:10,4,4,A%4?a:o,z));let w=t==="assassin"?-32:t==="morgana"?-24:t==="percival"?-13:0;for(let A=-5;A<=5;A++){let L=A*.344,U=t==="assassin"?9-Math.max(0,A)*.8:9;for(let I=0;I<U;I++){let F=I/8,D=68+F*F*34+(A%2===0?8:0),O=Math.sin(L)*D+w*F*F,V=-Math.cos(L)*D*.85-12,X=87-I*19.1,Q=A%2?r:i;x(O,X,V,-L,()=>{u(0,0,0,36+F*10,24,19,Q),u(0,1,-9,12,23,4,A%2?cn:r),Math.abs(A)===5&&u(A<0?-11:11,0,-1,5,23,22,a,z),I===8&&(u(0,-10,0,42,4,20,a,z),u(0,-14,0,41,7,21,r))})}}x(w*.09,0,-90,Math.PI,()=>{for(let A=0;A<6;A++)u(0,74-A*12,0,54-A*4,15,5,cn);S(t,0,54,5,17),t==="merlin"&&d([0,81,6],[0,29,6],2,a);for(let A of[-1,1])for(let L=0;L<9;L++){let U=L/8,I=A*(46+U*U*23)-w*U*U+w*.09;u(I,86-L*19,22*U*U-12,4,20,4,L===7?s:n,z),L===7&&y(I,86-L*19,23*U*U-8,5,8,a)}});for(let A of[-1,1])u(A*26,-22,0,35,99,42,r),u(A*26,-49,5,40,52,47,n,z),u(A*26,-64,11,41,29,62,cn),u(A*26,-76,15,44,11,67,i),u(A*26,-70,32,38,6,26,a,z);if(E)for(let A=0;A<8;A++){let L=16-A*12;_(0,L,-5,90+7*A,14,61+A*6,r),u(-23-A*3,L+6,29+A*3,10,14,5,i),u(4+A*.6,L+6,28+A*3,7,14,4,n),u(6+A*.6,L+6,31+A*3,2.5,14,2.5,a,z),u(39+A*2,L+6,27+A*3,9,14,8,i),A===7&&_(0,L,-4,140,4,101,a,z)}if(_(0,3,-3,101,90,70,i),_(0,1,0,104,16,74,cn),u(0,9,39,21,13,6,a,z),!T){for(let A=0;A<5;A++){let L=42+A*4;u(0,25+A*14,24,L*2,16,29,A%2?i:n,z),u(0,19+A*14,39,L*2,4,5,a,z)}u(0,47,42,7,69,6,s,z)}for(let A of[-1,1]){let L=A*63;v(A<0?2:3,L,84,-6,()=>{u(L,45,-1,32,102,46,r),u(L,2,8,33,30,40,i,z),u(L,-16,16,28,17,28,cn);for(let U=0;U<3;U++){let I=t==="mordred"?U*4:0;_(L+A*(6+I),68+U*10,-4,51-U*3,12,70-U*3,U===2?n:i,z),u(L+A*(6+I),70+U*10,31-U*1.4,48-U*3,3,3,U===2?s:a,z)}if(t==="mordred"){for(let U=0;U<3;U++)u(A*(88+U*8),95+U*6,1,22-U*4,11,46-U*13,n,z);u(A*107,111,2,10,4,20,s,z)}t==="oberon"&&A===1&&S("oberon",70,80,34,13)})}let C=t==="percival"||t==="mordred",R=t==="morgana";if(v(1,0,105,0,()=>{if(C){let A=t==="mordred",L=A?2828084:6512481;_(0,101,1,135,104,113,L,z,.33),_(0,204,-2,115,21,99,n,z,.36),_(0,221,-2,82,12,74,i,z);for(let U of[-1,1]){_(U*62,128,-5,22,70,78,n,z),u(U*58,145,40,20,81,41,L,z),u(U*56,144,61,5,76,7,a,z),u(U*26,158,58,52,14,6,sd);for(let I=0;I<5;I++){let F=U*(11+I*10),D=165+I*4;u(F,D,64,13,8,8,I<3?s:a,z),u(F,D-9,64,14,9,5,sd),u(F,D-8,67,10,3,5,A?14894393:16768931,et)}for(let I=0;I<3;I++)u(U*(18+I*12),125,61,6,27+I*5,5,A?cn:i);if(!A){for(let I=0;I<4;I++)u(U*(9+I*13),181+I*6,57-I*3,14,18,13,n,z);u(U*69,171,11,11,24,22,s,z)}}u(0,151,67,14,106,18,A?cn:s,z),u(0,171,77,6,75,8,A?a:ql,z);for(let U=0;U<5;U++){_(0,110+U*16,-51,118-U*3,7,18,U%2?n:i,z);for(let I of[-1,1])u(I*69,134+13*U,-8-U*4,9,6,40,U%2?i:a,z)}if(A){_(0,200,0,155,12,137,n,z),_(0,209,0,149,4,126,a,z),_(0,213,0,145,6,119,i,z);for(let U=0;U<10;U++)x(0,0,0,U*at/10,()=>{let I=U===0?59:U%2===0?50:26;u(0,221+I*.27,54,21,I*.64,20,n,z),u(0,221+I*.7,55,12,I*.36,13,a,z),u(0,220+I*.94,54,5,I*.26,6,s,z),u(0,211+I*.46,65,4,I*.72,3,a,z)});y(0,209,74,10,14,14895672)}else{for(let U=0;U<6;U++)u(0,191+U*10,57-U*7,17,14,19,a,z),u(0,197+U*10,65-U*7,7,11,10,ql,z);y(0,149,78,12,32,s);for(let U of[-1,1])for(let I=0;I<4;I++)u(U*(14+I*11),139-I*4,66-I*2,13,29-I*3,7,n,z),u(U*(14+I*11),147-I*5,69-I*2,14,4,4,a,z)}}else{let A=R?2693414:t==="assassin"?3153971:r,L=t==="merlin"?7:t==="assassin"?6:5,U=t==="assassin"?-11:R?3:0;_(0,102,-14,146,103,111,A,0,.34);for(let I=0;I<L;I++){let F=I/(L-1),D=144-110*F;_(U*F,200+I*9,-9+15*F,D,11,124-79*F,I===L-1?n:i,0,.28),F>.65&&u(U*F,204+I*9,49-22*F,D*.52,7,6,n,z)}u(0,150,46,117,99,27,sd);for(let I of[-1,1])for(let F=0;F<4;F++)u(I*(35+6*F),190-19*F,-68,12,24,7,F%2?r:i),u(I*72,187-17*F,-21+F*7,8,20,15,F%2?r:i);u(0,152,-70,6,105,6,i),y(0,184,-74,5,8,n);for(let I of[-1,1]){u(I*58,147,44,25,101,39,A);for(let F=0;F<6;F++){let D=I*(57-F*10)+U*F/7,O=171+F*7;u(D,O+9,52,22,26,30,i),u(D,O,67,16,6,6,F>3?s:a,z),u(D,O-5,66,15,5,4,n,z)}for(let F=0;F<6;F++){let D=I*(58+(F<3?1:4));u(D,105+11*F,64,7,13,7,F>=4?a:n,z),u(I*72,130+F*11,9,6,16,60,i)}}if(u(U*.6,212,67,13,11,9,s,z),t==="merlin"){M(0,154,64,18);for(let I of[-1,1])u(21*I,154,65,3,3,3,s,et);for(let I=0;I<4;I++)u(0,219+I*9,50-I*7,8,11,10,a,z)}if(t==="assassin"){for(let I of[-1,1])u(I*21,147,60,11,3,3,13522240,et);for(let I=0;I<3;I++)u(-14+I*8,111+9*I,61,104-I*5,10,9,i)}if(R){for(let I=-3;I<=3;I++){let F=I===0?43:Math.abs(I)===2?31:17;u(I*18,206+F*.45,44,12,F,23,a,z),y(I*18,206+F,47,6,9,s)}for(let I of[-1,1])u(I*68,115,24,23,127,65,r),u(I*70,127,59,6,100,7,n),u(I*50,149,64,6,55,5,a,z),u(I*28,158,61,19,4,4,s,z),u(I*21,130,61,8,42,5,i);y(0,191,70,10,19,15231315),u(0,131,64,5,52,5,a,z)}t==="oberon"&&(b(0,160,-50,110,4,0,at,a,1,40),b(0,160,-48,95,2,0,at,s,1,36),M(88,222,-46,10)),t==="minion"&&(u(0,125,61,85,10,5,i),u(-24,121,65,21,8,3,n))}}),t==="merlin"){m(0,154,66,28,16760142,.5);for(let A=0;A<10;A++)u(-49+A*10,89-A*11,42,23,16,14,a,z),u(-55+A*10,90-A*11,50,9,12,5,s,z),u(55+A*2,62-A*14,39,14,23,15,i),u(45+A*2,62-A*14,46,5,19,6,a,z);S("merlin",-41,84,57,19);for(let A=0;A<7;A++)u(-53-A*4,35-A*17,38+A*2,14,21,16,i)}else if(t==="servant"){for(let A=0;A<11;A++){let L=A<4?102:102-(A-4)*14,U=53-A*12;u(24,U,66,L,14,17,a,z),u(24,U,76,Math.max(3,L-12),12,6,5325623,z)}u(24,54,72,111,6,21,s,z),u(24,2,83,5,90,5,s,z),u(24,29,84,29,4,5,s,z);for(let A of[-1,1])d([24+28*A,13,82],[24+21*A,-14,82],2.2,s),d([24+21*A,-14,82],[24,-29,82],2.2,s);for(let A=0;A<3;A++)u(10+A*11,59,72,9,16,17,i,z)}else if(t==="percival"){for(let A of[-1,1])for(let L=0;L<4;L++)u(A*(58-L*13),27+L*5,30+L*11,28,22,24,n,z),u(A*(56-L*13),34+L*5,39+L*11,26,5,7,a,z);u(0,43,76,43,21,20,n,z);for(let A=0;A<4;A++)u(-15+10*A,42,86,6,16,5,a,z);u(0,-14,71,9,119,9,i,z),u(0,-18,79,4,103,5,ql,z),u(0,21,76,63,7,12,a,z),S("percival",0,20,86,14)}else if(t==="morgana"){for(let A=0;A<11;A++){let L=-31+Math.sin(A*.58)*21;u(L,69-A*14,47,23,16,14,n),u(L+11,69-A*14,54,5,14,6,s,z)}d([110,-77,42],[110,185,42],3.8,a),b(110,217,42,38,8,-Math.PI*1.26,Math.PI*.26,s),M(110,218,43,11),m(110,218,43,23,16741960,.58),y(110,170,46,8,13,s),u(91,34,39,57,25,19,n,z);for(let A=0;A<3;A++)u(109,26+A*8,52,19,6,10,i,z);for(let A=0;A<8;A++)u(-58-A*6,65-16*A,17+A*3,18+A*2,19,23,i),u(-64-A*6,59-16*A,27+A*3,6,17,6,a,z)}else if(t==="mordred"){S("mordred",0,62,62,24),m(0,158,69,24,14037032,.33),u(0,-24,56,5,97,6,10699320,z);for(let A of[-1,1])for(let L=0;L<7;L++)u(A*(53+3*L),47-17*L,34,13,21,13,r),u(A*(58+3*L),47-17*L,39,4,18,5,a,z)}else if(t==="oberon")for(let A=0;A<5;A++)for(let L of[-1,1]){let U=77-A*24,I=57+A*2;d([L*I,U+12,39],[0,U-16,61],9,i,0),d([L*I,U+16,47],[0,U-11,67],2.6,A===0?s:n)}else if(t==="minion"){u(-97,49,47,8,255,8,n,z),y(-97,194,48,15,34,a),S("minion",-97,180,59,18),u(-82,9,42,44,24,22,i);for(let A=0;A<4;A++)u(-96,-2+A*7,57,18,6,12,n,z);for(let A=0;A<4;A++)u(6,32-A*17,49,83-A*7,6,6,i,z)}else{for(let A=0;A<10;A++)u(-56+A*13,96-A*5,49,20,28,22,i),u(-56+A*13,90-A*5,61,17,5,7,n,z);S("assassin",31,61,66,15);for(let A=0;A<4;A++)u(-67+9*A,87-17*A,52,19,20,14,i);d([68,2,44],[40,-53,65],4,s),u(69,4,43,16,10,11,a,z);for(let A=0;A<7;A++)u(-66-A*6,41-A*15,13,19,22,53,i)}}var mt=14654531,Di=16771244,mr=16773584,Ui=10444845,_t=1052700,Zl=2104880,us=4014675,ki=11978975,Yl=8579041,pt=[-1,1];function ha(e){let{box:t,loft:r,beam:i,face:n,drum:a,joint:s}=e,o=(g,m,u,_,d,y,M,b=0,S=M)=>t(g,m-d/2,u,_,d,y,M,b,S);function l(g,m,u,_,d,y){let M=_/2,b=d/2,S=Math.min(M,b,y);return[[g-M+S,m,u-b],[g+M-S,m,u-b],[g+M,m,u-b+S],[g+M,m,u+b-S],[g+M-S,m,u+b],[g-M+S,m,u+b],[g-M,m,u+b-S],[g-M,m,u-b+S]]}function c(g,m,u,_,d,y,M,b=0,S=8,E=M){r(l(g,m-d/2,u,_,y,S),l(g,m+d/2,u,_,y,S),M,b,E)}function h(g,m,u,_,d=0){r(g.map(([y,M])=>[y,M,m-u/2]),g.map(([y,M])=>[y,M,m+u/2]),_,d)}function p(g,m,u,_,d,y=mr){let M=[[g-_,m,u],[g,m+_*1.25,u],[g+_,m,u],[g,m-_*1.25,u]];for(let b=0;b<4;b++)n([M[b],M[(b+1)%4],[g,m,u+_*.65]],b===0?y:d,b===0?et:z)}function f(g,m,u,_,d,y,M=14){let b=S=>[g+Math.cos(S*at/M)*_,m+Math.sin(S*at/M)*_,u];for(let S=0;S<M;S++)i(b(S),b(S+1),d,y,4,z)}function x(g,m){a(0,-111,0,93,7,_t,20,101),a(0,-104,0,101,5,m,20,101,z),a(0,-99,0,101,11,g,20,95),a(0,-88,0,95,3,m,20,92,z),a(0,-85,0,91,1,2630962,20);for(let u of pt)o(u*22,-94,97,11,4,4,m,z);p(0,-94,99,6,m)}function v({cloth:g,trim:m,lining:u,hand:_,accent:d=mt,shoes:y=3481642}){x(u,d);for(let M of pt){let b=24*M;o(b,-36,0,35,68,40,u),c(b,-67,6,40,30,58,y),c(b,-81,6,42,6,60,_t),o(b,-56,1,39,9,48,m),o(b,-55,26,9,7,3,d,z);let S=65*M;s(M<0?2:3,S,66,0,()=>{c(S,33,0,34,77,46,g),c(S,68,0,40,24,51,g),o(S,5,2,36,13,48,u),o(S,10,2,37,5,49,d,z),o(S,-11,5,31,24,36,_),o(S-11*M,-8,24,12,14,11,_)})}c(0,29,0,96,111,61,g),c(0,-15,0,102,22,65,u),c(0,-24,0,103,5,66,m),o(0,20,32,27,81,6,u),o(0,83,1,83,20,59,m);for(let M of pt){o(M*32,27,33,27,98,9,g),o(M*42,8,34,10,33,7,u);for(let b=0;b<3;b++)o(M*24,3+b*17,40,5,5,4,d,z);o(M*27,31,-31,5,98,5,u)}o(0,4,-35,70,11,8,u),o(0,4,-40,19,15,5,d,z),o(0,4,-43,10,7,5,_t)}return{b:o,step:c,panel:h,gem:p,hoop:f,pedestal:x,suit:v}}var od=[[16743990,9911334,16770749,1398615,2525561,16768432,9367211],[2697022,1381665,7365504,4272470,8665429,10363961,16701011],[16775143,12363662,16776172,2377601,4285856,16774872,7684375],[8029331,3751505,14866629,7877942,11422020,3221818,16763216],[16771288,12484989,16774875,9908550,13060955,16764300,9450569],[2304063,1250853,4671588,3228792,4745112,9404510,11790079],[11361072,7026984,15314030,3686965,5857349,10360886,16757836],[9994611,3550005,16769465,5386298,8671317,2365220,8768447],[15330288,2434611,16775148,1597012,2257260,16772543,8572401],[16758599,9911577,16770732,2253412,2850944,15704894,13336897]],Qm=["赤耳白颊，孔雀绿外套搭象牙色领巾。","琥珀眼、金单片镜与暗红领结。","心形白面，蓝金披肩上扣着苍蓝宝石。","灰白鬓毛与深色高领。","粉耳长长，石榴红绒装配金别针。","黑羽长喙，外套一抹靛蓝。","圆耳棕毛，酒红领结。","眼周有深色斑纹，尾巴上有横纹。","黑色额纹、冰蓝眼，墨绿燕尾服。","鬃毛一层叠一层，围着金色领巾。"];function e0(e,t){let[r,i,n,a,s,o,l]=od[t],{b:c,step:h,gem:p,suit:f,panel:x,hoop:v}=ha(e),g=t===0,m=t===1,u=t===2,_=t===3,d=t===4,y=t===5,M=t===6,b=t===7,S=t===8,E=t===9,T=_||y?ki:mt;f({cloth:a,trim:s,lining:2367799,hand:r,accent:T});for(let w of pt)if(x([[w*17,19],[w*54,76],[w*28,92],[w*11,64]],41,12,s),e.beam([w*16,20,48],[w*50,75,48],2.5,T,4,z),h(w*42,58,-27,33,40,35,s),u||y)for(let C=0;C<4;C++)h(w*(29+5*C),44-C*23,-42-C*4,44,39,17,C%2?a:s);if(M||m){c(0,37,41,24,72,7,mr);for(let w of pt)x([[w*4,59],[w*29,76],[w*31,44]],54,12,o);c(0,60,57,19,19,14,11680316)}else if(_){for(let w=0;w<3;w++)h(0,65+9*w,0,106+w*4,10,93,w%2?4734280:o);for(let w=0;w<5;w++)c(-17,57-w*14,44,24,13,12,w%2?o:6902362)}else{for(let w=0;w<4;w++)h(w%2?4:0,71-w*13,45,57-w*10,15,13,o);p(0,65,54,11,u?1465026:T)}if(!u&&!y&&!M){let w=d?2:g||b||m?6:4;for(let C=0;C<w;C++){let R=g||d?33:m?17:23,A=b&&C%2?i:r;g&&C>=4&&(A=n),S&&C%2&&(A=_t),c(19+C*10,-28+C*8,-36-C*9,R,R+6,R,A)}}e.joint(1,0,98,0,()=>{let w=d?-7:0;h(0,157+w,0,150,130,126,r,0,14);for(let C of pt)c(C*35,141+w,-61,41,43,13,r);if(h(0,217+w,-3,126,18,108,r),d)for(let C of pt)c(C*37,239,-9,34,71,37,r),c(C*38,273,-9,23,13,28,r),c(C*37,241,12,17,51,7,14979979),c(C*37,263,14,10,11,5,16762535);else if(g||m||_)for(let C of pt){for(let R=0;R<4;R++)c(C*(50+5*R),219+R*16,0,52-R*12,19,46-R*6,R===3?g?_t:i:r);c(C*55,233,24,22,22,8,m?12546938:14054480),c(C*62,246,20,11,15,7,16034945),c(C*69,147,38,24,29,48,n),c(C*74,134,27,20,17,43,n)}else if(!u&&!y)for(let C of pt)h(C*56,220,0,45,41,41,S?_t:i),c(C*56,225,19,29,25,9,r),c(C*56,225,26,16,16,6,M?4334641:14385787);if(E){for(let C of pt){for(let R=0;R<6;R++){let A=R===0||R===5?66:R===3?91:81;h(C*A,99+R*26,-4,34-R*.4,44,125+R,R%2?11290909:13395494),c(C*(A-5),105+R*26,61+R*.6,29-R*.4,33,26,R%2?16623154:14843171)}h(C*34,238,-3,71,32,117,14711590),c(C*33,248,44,63,20,47,16229423)}c(0,245,15,51,47,95,15239214),c(0,231,60,38,27,27,16759105)}if(u){for(let C of pt){for(let R=0;R<4;R++)c(C*(38-6*R),176-R*22,64,73-R*11,29,16,R%2?mr:n),c(C*(68-11*R),170-R*22,70,11,27,17,15257514);h(C*38,195,63,59,22,29,n);for(let R=0;R<4;R++)c(C*(14+R*11),201-R*4,82,12,8,5,14335114);c(C*37,161,76,46,44,13,i),c(C*37,159,83,38,36,10,_t),c(C*33,165,90,10,12,4,mr,et);for(let R=0;R<3;R++)c(C*(76-R),184-R*26,-7-R*4,18,37,57-R*3,R%2?n:15586219)}c(0,126,84,19,38,31,mt),c(0,108,95,11,19,22,Ui);return}if(y){for(let C of pt)for(let R=0;R<4;R++)c(C*(57+R*5),198-R*24,-20,35,34,80,R%2?3555681:r),c(C*(44-R*7),221+R*7,-46-R*13,24,19,35,R%2?us:r);c(0,128,82,70,31,63,_t),c(0,139,99,49,24,66,3356743),c(0,128,128,29,20,35,2564913),c(0,120,140,18,19,20,_t),c(0,152,111,16,5,44,5726852);for(let C of pt)for(let R=0;R<3;R++)c(C*(24+R*16),182+4*R,64,22,7,9,4806265)}for(let C of pt){if(!y){if((g||_||m||b||S)&&(c(C*41,133,62,54,19,15,n),c(C*55,145,62,29,19,12,n),c(C*29,118,65,48,28,20,n)),(g||_)&&(c(C*47,199,63,44,9,9,n),c(C*34,187,65,32,8,9,i),c(C*64,177,33,25,12,76,i)),b&&(c(C*41,167,71,64,39,16,i),c(C*48,154,76,48,18,12,i),c(C*51,193,64,42,9,13,n),c(C*64,144,47,35,26,49,i),c(C*49,122,61,18,13,9,n)),S){c(C*19,213,55,15,23,27,_t),c(C*34,196,62,23,7,11,i);for(let L=0;L<3;L++)c(C*(61+L*3),185-L*21,36,30,9,71,i);c(C*19,122,93,14,6,7,_t)}if(d&&c(C*47,138,65,27,9,6,16034966),(m||M||E)&&c(C*36,190,64,26,6,7,m?6706032:i),E)for(let L=0;L<3;L++)c(C*(48+L*5),125+L*26,66,11,11,12,16233289);if(g||_||b||m||M)for(let L=0;L<3;L++)c(C*(74+L),168-L*20,-16+L*5,8,12,34-L*6,L===0?i:n)}let R=b?82:66,A=165+(d?-4:0);c(C*34,A,R,23,27,8,_t),c(C*34,A-3,R+5,15,16,5,l,z),c(C*34,A,R+8,7,15,4,_t),c(C*30,A+7,R+11,7,7,4,mr,et)}if(!y){let C=g||_?56:d?22:33;h(0,117,69,57,29,34,n);for(let R of pt)c(R*14,132,69+C*.36,30,27,C,n);if(c(0,145,69+C*.83,27,15,14,d?13260903:_t),c(0,138,69+C*.88,14,9,10,d?12740463:_t),S||m||d)for(let R of pt)for(let A=0;A<2;A++)e.beam([R*27,129+A*7,89],[R*76,124+A*16,83],1.4,m?Di:8481385,4);d&&c(0,113,86,15,12,11,mr),S&&c(0,214,62,8,38,13,_t),m&&(v(35,163,83,26,3,mt,12),e.beam([61,161,84],[73,186,51],3,mt,4,z),e.beam([57,143,85],[72,85,59],1.7,mt,4,z),p(72,94,60,6,Di))}})}var da=[["新月","象牙白面具，额前一弯月，黑羽簇成冠。",1271139,534843,16770734,2497838,16765828],["金狮","金鬃团成卷，狮面下是一层层丝质领巾。",2109517,1055278,15904334,6305563,15579748],["长喙","三角帽镶着金边，银白长喙向下弯。",2179408,1516088,16772562,12102307,15841639],["翠蝶","鎏金线勾出四片翡翠蝶翼。",1402469,730683,1620136,3153968,16764793],["曜日","兜帽围着一整圈金色日芒。",1269873,1058103,16434015,3219769,16301908],["丑角","黑白菱格交错，尖帽两端各坠一枚铃。",3748936,1775659,16772033,3416879,14789470],["银鸮","银羽层叠，眼角上扬，肩上披着孔雀羽。",484199,599611,14738403,11511968,14476522],["蔷薇","黑金卷纹面具，发鬓别着一朵红玫瑰。",6697274,2235698,3416882,2496040,15248723],["霜鹿","银角分枝，蓝珐琅面具下系着白色领巾。",1527448,860227,1467839,1055025,14281983],["朱羽","红羽缀金，眉心嵌着一枚琥珀。",9970482,4919846,12854067,2168357,16761424]],Kl=1153415,_o=12154166,ld=10298676;function t0(e,t){let[,,r,i,n,a,s]=da[t],{b:o,step:l,panel:c,gem:h,suit:p}=ha(e),f=t===1||t===4||t===6?z:0,x=t===8?2202866:t===9||t===7?13705798:t===6?Yl:t===5?Di:Kl,v=(m,u,_,d)=>e.beam(m,u,_,d,5,z),g=t===4||t===0||t===3||t>=7;p({cloth:r,lining:i,trim:s,accent:s,hand:t===5?mr:i});for(let m=0;m<5;m++){l(0,56-m*24,-39-m*6,117+m*8,32,18,i),o(0,48-m*24,-49-m*6,93+m*8,4,4,r);for(let u of pt)o(u*(50+4*m),56-m*24,-49-m*6,8,26,5,s,z)}o(0,-50,-73,141,6,8,s,z);for(let m of pt){c([[18*m,9],[m*76,97],[m*45,104],[m*17,64]],41,11,r),v([m*16,8,49],[m*71,91,49],2.6,s);for(let u=0;u<5;u++)o(m*(42-u*5),62-u*7,51,5,5,4,s,z);if(g)for(let u=0;u<3;u++)l(m*(46+8*u),81+u*9,-11-u*10,43,39-u*5,89,r),o(m*(44+10*u),96+u*8,27-u*8,38,5,19,s,z)}if(t===1||t===2||t===8)for(let m=0;m<4;m++){l(0,71-m*15,56,40+m*7,17,12,m%2?16047542:mr);for(let u of pt)o(u*(13+m*2),70-m*15,64,6,15,5,13612945)}else if(t===5){for(let m=0;m<13;m++){let u=at*m/13;l(72*Math.cos(u),76+6*Math.sin(u),58*Math.sin(u),33,23,29,mr),o(72*Math.cos(u),66+6*Math.sin(u),58*Math.sin(u),24,5,25,s,z)}for(let m of pt)for(let u=0;u<3;u++)h(m*30,44-u*26,41,12,u%2?mr:s)}else if(t===6)for(let m of pt)for(let u=0;u<5;u++){let _=m*(47+u*11),d=57+u*4;c([[_-m*16,d+13],[_,d+33],[_+m*18,d+28],[_+m*9,d-13]],36-u*2,14,u%2?Kl:r),h(_,d+18,49-u*2,7,Yl)}else{o(0,44,42,27,60,11,i);for(let m=0;m<3;m++)h(0,48-m*22,51,6,s)}h(0,66,70,13,x,Di),e.joint(1,0,103,0,()=>{l(0,156,-8,149,129,119,a,0,15),l(0,219,-9,115,16,101,a),o(0,133,19,108,77,68,t===3?16108697:i);for(let _ of pt){if(o(_*70,165,2,23,16,109,s,z),t!==1&&t!==4)for(let d=0;d<3;d++)l(_*81,148+d*29,d%2?-16:-28,20,26,28,a),o(_*91,149+d*29,d%2?-16:-28,8,10,15,d===1?s:t===6?ki:r,z);l(_*69,146,-13,30,98,89,a);for(let d=0;d<3;d++){let y=t===2||t===6?14800062:t===1?_o:t===8?1848921:4863297;l(_*(71+3*(d%2)),177-29*d,22,25-d,31,44,d%2?a:y),o(_*72,186-29*d,45,17,5,6,y),l(_*(47-d*5),173-28*d,-64,40,28,23,a)}(g||t===6)&&(o(_*73,109,40,5,24,6,s,z),h(_*73,100,48,9,x))}if(g||t===6){for(let _=0;_<4;_++)l(0,192-_*28,-64,70-_*12,30,46-_*4,a);o(0,139,-85,58,14,11,s,z),h(0,141,-93,12,x)}if(t>=8)return CM(e,t===8,n,s);let u=t!==3?n:16770495;l(0,163,52,129,96,36,u,f,15),l(0,112,54,101,28,39,u,f),l(0,100,58,66,12,32,u,f);for(let _ of pt)if(o(_*32,159,71,41,21,8,_t),o(_*51,166,72,13,17,8,_t),o(_*39,165,76,16,3,3,5394788),o(_*48,178,71,33,6,5,s,z),o(_*29,174,71,23,6,6,s,z),t!==6&&t!==2&&t!==3)for(let d=0;d<4;d++)o(_*(44-6*d),143-d*5,75,9,6,5,s,z),o(_*(56-3*d),125+d*6,74,5,8,4,s,z);if(t!==2&&t!==6&&t!==1&&(l(0,145,75,18,31,20,u,f),o(0,131,86,20,7,10,s,z),o(0,115,75,26,6,7,t===5?_t:Ui),o(0,110,76,17,5,6,s,z)),t===0){for(let _ of pt){for(let d=0;d<6;d++){let y=(41+11*d)*_,M=211+Math.sin(d*.44)*(_<0?53:44);l(y,M,17-d*4,21,23,25,_t),o(y+8*_,M+6,28-d*4,15,14,9,r),o(y-6*_,M-9,27-d*4,14,12,7,1523021),l((29+d*9)*_,219+Math.sin(d*.41)*37,37,16,19,23,3156035),o((32+d*9)*_,227+Math.sin(d*.41)*37,52,9,9,7,d%2?r:Ui)}l(_*48,211,35,36,20,26,Ui,z),h(_*49,213,50,12,s);for(let d=0;d<3;d++)o(_*(23+12*d),207,65,8,6,9,mt,z)}for(let _ of pt)for(let d=0;d<4;d++)o(_*(22-3*d),200-d*5,73,8+d*2,7,6,Ui,z);o(0,182,74,20,8,6,_o,z),h(0,214,68,8,x)}else if(t===1){for(let _=0;_<16;_++){let d=_*at/16,y=83*Math.cos(d),M=171+79*Math.sin(d),b=_%2?mt:_o;l(y,M,11,38,38,117+_*.17,b,z),l(y,M,69,31,29,19,s,z),o(y+4,M-2,81,14,15,7,Ui),o(y+6,M+2,87,8,6,7,Di,z)}for(let _ of pt)l(_*17,125,80,33,28,29,16039012,z),o(_*29,178,82,40,12,12,_o,z),o(_*19,113,95,14,6,4,Ui);l(0,156,80,25,53,21,s,z),l(0,139,98,36,16,17,5976614),l(0,105,80,49,13,26,_o,z)}else if(t===2){l(0,215,-3,194,19,159,i),l(0,222,-5,154,35,112,i),c([[-94,209],[0,193],[96,209],[0,253]],69,23,1516856);for(let _ of pt){v([_*95,209,84],[0,251,84],5,mt),c([[_*72,211],[_*106,228],[_*98,266],[_*57,225]],28,37,i);for(let d=0;d<5;d++){let y=-53-d*12,M=218+d*11;_<0&&o(y,M,-7,24,22,19,d%2?Kl:r)}o(_*54,142,73,10,19,5,mt,z)}h(0,223,87,13,s);for(let _=0;_<6;_++)l(0,150-_*8,76+_*14,51-7*_,34-_*3,30,n),o(0,167-_*9,86+_*14,7,5,16,s,z);o(0,99,154,10,14,14,Ui,z);for(let _ of pt)v([_*21,147,94],[_*6,111,155],2.3,mt)}else if(t===3){for(let _ of pt){let d=(y,M,b)=>c(y.map(([S,E])=>[_*S,E]),M,10,b,z);d([[4,151],[12,195],[99,233],[87,185],[49,157]],80,s),d([[11,155],[16,190],[91,224],[81,190],[44,164]],87,Kl),d([[10,150],[55,162],[84,143],[58,109],[23,115]],79,mt),d([[17,145],[54,157],[76,142],[55,115],[26,121]],85,1281932),d([[17,154],[30,170],[69,181],[55,158],[33,152]],94,_t);for(let y=0;y<3;y++){let M=56+y*11,b=201-y*9;h(_*M,b,96,5,Yl),h(_*(62-y*14),133,92,5,Di)}v([_*6,175,90],[_*33,212,85],2,mt),h(_*33,212,87,6,mt)}h(0,158,98,12,mt)}else if(t===4){l(0,164,-27,176,148,115,r,0,24),l(0,235,-25,126,35,106,r);for(let d=0;d<5;d++){l(0,225-d*20,-61-d*8,113-d*19,27,50,i);for(let y of pt)l(y*(84-d),210-d*24,-7,16,13,79,d%2?i:2257268)}for(let d of pt)v([d*84,207,31],[d*76,111,31],3,mt);let _=(d,y)=>[y*Math.cos(d),159+y*Math.sin(d)];for(let d=0;d<20;d++){let y=at*d/20,M=(E,T,w)=>c([_(y-.14,63),_(y+.14,63),_(y+.09,83),_(y+.035,E)],T,10,w,z);M(d%2?106:118,66,11889707),M(d%2?99:111,74,s);let[b,S]=_(y,71);h(b,S,80,6,Di)}for(let d=0;d<3;d++)h(0,188+12*d,77,8,mt)}else if(t===5){for(let _ of pt){for(let d=0;d<5;d++)l(_*(34+d*16),222+Math.sin(d*.78)*35,5,56-d*7,37-d*3,108-d*17,(_>0?d%2:!(d%2))?mr:Zl);v([_*99,226,15],[_*102,195,16],3,mt),e.drum(_*102,182,16,12,19,mt,10,9,z),o(_*102,184,18,27,5,25,Di,z);for(let[d,y]of[[29,195],[52,136],[26,116]])c([[d*_-13,y],[d*_,y+18],[d*_+13,y],[d*_,y-18]],78,6,Zl)}l(0,216,15,54,61,104,2499648),h(0,195,79,14,mt),o(0,218,66,92,8,15,s,z)}else if(t===6){for(let _ of pt){for(let d=0;d<5;d++){let y=_*(29+12*d),M=185+10*d;c([[y-13,M-28],[y+13,M-28],[y+_*17,M+23]],70-d,13,d%2?ki:n,z),v([y,M-16,78-d],[y+_*9,M+10,78-d],2,9280689)}for(let d=0;d<4;d++)for(let y=0;y<2;y++){let M=_*(22+14*d),b=142-y*20+d*2;c([[M-11,b],[M+11,b],[M,b-24]],82-d-y*2,12,y%2?ki:n,z)}o(37*_,158,78,44,19,9,_t),o(59*_,166,76,16,17,9,_t),l(79*_,183,-9,23,104,88,a)}c([[-19,166],[19,166],[0,100]],91,26,10267322,z),c([[-7,158],[7,158],[0,112]],107,8,mr,z)}else{for(let _ of pt){for(let d=0;d<4;d++){let y=_*(19+d*13);o(y,188+Math.sin(d*1.1)*11,75,14,8,5,s,z),o(_*(19+d*9),107+d*3,74,10,6,4,mt,z)}v([_*12,140,80],[_*13,174,80],3,s),v([_*50,188,76],[_*59,153,75],3,s),h(_*11,179,77,8,mt)}for(let[_,d,y]of[[-61,213,34],[-78,173,19],[-34,234,19]]){for(let M=0;M<6;M++){let b=at*M/6;l(_+Math.cos(b)*y*.56,d+Math.sin(b)*y*.54,62+M,y,y*.84,y,M%2?ld:13382468)}l(_,d,89,y,y,21,7805234),h(_,d+2,104,y*.28,16738400)}h(0,192,83,12,ld)}})}function CM(e,t,r,i){let{b:n,step:a,panel:s,gem:o}=ha(e),l=(p,f,x=2.6)=>e.beam(p,f,x,i,5,z);function c(p,f){let x,v;p.forEach(([g,m,u,_],d)=>{let y=p[d-1]||p[d],M=p[d+1]||p[d],b=Math.atan2(M[1]-y[1],M[0]-y[0]),S=Math.sin(b)*_,E=Math.cos(b)*_,T=t?_:_*.45,w=[g,m,u+T],C=_?[[g-S,m+E,u],w,[g+S,m-E,u],[g,m,u-T]]:[w];x&&(e.loft(x,C,f,z),t||l(v,w,_?2.2:1.5)),x=C,v=w})}let h=t?15067629:16770743;a(0,165,54,132,98,37,r,z,14),a(0,116,59,96,35,37,h),a(0,100,59,69,13,32,h);for(let p of pt){let f=(x,v,g)=>s(x.map(([m,u])=>[p*m,u]),v,7,g,z);for(let x=0;x<3;x++){let v=p*(59-18*x),g=197+x*8;a(v,g,-55-x*8,46,39,45,t?1189965:Zl),n(v,g+8,-78-x*8,21,5,4,t?2442361:4793395)}if(l([p*64,172,-66],[0,141,-90],3),f([[4,146],[15,174],[67,186],[59,155],[33,143]],78,i),f([[10,150],[19,168],[60,178],[54,157],[31,148]],83,_t),f([[10,143],[54,144],[51,126],[27,108]],77,r),l([13*p,140,82],[31*p,110,82]),l([11*p,182,77],[58*p,199,70]),l([27*p,187,76],[43*p,202,76],2),l([44*p,202,76],[52*p,202,76],2),o(p*54,191,76,4,i),o(49*p,136,83,5,i),t){let x=(...v)=>c(v.map(([g,m,u,_])=>[g*p,m,u,_]),i);x([36,199,48,10],[58,226,45,10],[89,232,37,9],[108,245,28,7],[112,262,18,4],[106,271,13,0]),x([56,225,45,7],[47,244,47,5],[52,260,47,0]),x([81,229,39,8],[72,250,32,6],[82,271,22,0]),x([100,239,30,5],[95,255,26,0]),f([[51,195],[85,201],[93,220],[62,214]],49,i),f([[61,199],[81,205],[87,215],[67,210]],54,r),l([p*8,174,86],[p*18,137,96])}else{for(let x=0;x<3;x++){let v=140+x*23;c([[p*53,v,62,10],[p*76,v+6,51,13],[p*(91+x*4),v+26,36,0]],x===1?ld:r)}o(p*73,101,49,12,i),o(p*73,101,53,8,15214383)}}if(t)a(0,147,79,19,70,21,h,z),a(0,124,89,51,33,38,h,z),a(0,134,108,31,15,17,_t),n(-5,138,117,11,3,2,6648207),n(0,118,109,4,14,6,_t),n(0,111,108,38,4,6,_t),o(0,197,90,17,i),o(0,197,95,13,567551,ki);else{c([[-9,193,55,9],[-27,222,54,22],[-58,244,38,20],[-93,246,20,11],[-115,229,4,0]],r),c([[12,196,59,13],[48,219,38,21],[72,246,27,12],[75,266,15,0]],14695208),c([[0,200,62,12],[11,231,52,24],[-2,256,34,15],[-41,270,19,0]],r);for(let p=0;p<3;p++)l([-34-14*p,225+9*p,60-p*9],[-52-14*p,218+8*p,46-p*8],1.9),l([7,218+13*p,70-8*p],[-11,228+12*p,59-8*p],1.9);e.loft([[-12,173,77],[12,173,77],[20,136,78],[-20,136,78]],[[0,124,109]],i,z),n(0,112,79,27,7,8,mt,z),o(0,197,81,20,i),o(0,197,88,14,16745493)}}var Ni={chief:[0,"深蓝制服、金肩章，银色的额发向一侧梳起。",2635610,1120300,5400718,2696503,16168322],officer:[1,"卷起衬衫袖口，黑背带之间垂着一枚金徽。",15590089,2828858,11836293,2169896,14525296],boss:[2,"金边墨镜、短须与敞开的酒红衬衫。",3679535,1775400,7222336,2958386,13865317],insider:[3,"齐耳黑发、金耳坠和一片绯红的高领。",2170673,1381670,4605013,1578280,16758670],double:[4,"一半金边墨镜，一半银色额发。",2564921,1250085,6501443,2892597,14389604]},r0=10362935,RM=13948638,LM=16771479,cd=2703457;function i0(e,t){let[,,r,i,n,a,s]=Ni[t],{b:o,step:l,panel:c,gem:h,suit:p,hoop:f}=ha(e),x=t==="officer",v=t==="insider",g=t==="double",m=d=>t==="chief"||g&&d<0,u=d=>t==="boss"||g&&d>0,_=(d,y,M,b)=>e.beam(d,y,M,b,5,z);p({cloth:r,trim:n,lining:i,hand:s,accent:x?9859154:v?10188945:mt,shoes:_t});for(let d of pt){let y=d*65,M=m(d)?Ni.chief[4]:n,b=m(d)?cd:r,S=x?r:m(d)?mr:u(d)?r0:7607595;if(o(d*13,50,41,26,65,16,S),c([[d*5,70],[d*18,48],[d*42,80],[d*9,94]],53,8,m(d)||x?mr:S),!x){o(d*30,23,42,36,91,11,b),c([[d*13,11],[d*47,57],[d*30,82],[d*9,49]],52,8,M),e.beam([d*13,11,57],[d*45,55,57],2,m(d)?ki:v?7168628:10309972,4);for(let E=0;E<2;E++)o(d*21,5-E*16,50,6,6,5,m(d)?mt:7890544,z)}if(m(d)){l(y,73,0,41,12,52,cd);for(let E=0;E<3;E++)o(d*(49+10*E),79,4,5,5,47,mt,z);o(d*33,34,52,23,6,5,7637406),(d>0||g)&&(c([[d*21,53],[d*41,53],[d*39,39],[d*30,32],[d*22,39]],59,6,mt,z),h(d*31,45,64,6,LM)),o(d*29,-6,49,54,14,11,_t),o(d*4,-6,56,11,12,7,mt,z),o(d*6,36,51,12,67,4,_t);for(let E=0;E<2;E++)o(d*36,26,-35,4,82,6,cd)}u(d)&&(o(d*16,57,56,9,41,6,12399696),c([[0,47],[d*12,75],[d*10,85],[0,88]],59,6,s),d===1&&c([[21,32],[30,42],[44,34]],58,5,r0),o(d*28,31,-35,28,78,8,4793137)),x&&(o(d*35,32,48,13,108,9,2565169),o(d*34,13,54,16,10,4,8480333,z),o(d*35,12,56,10,4,4,_t),o(d*33,30,-37,16,102,7,3746105),e.beam([d*42,74,-41],[0,6,-47],6,3221553,4),_([d*30,81,56],[0,21,66],2.2,_t),e.joint(d<0?2:3,y,66,0,()=>{l(y,22,0,41,16,55,15919313),l(y,1,1,37,30,51,s),l(y,-14,1,34,15,41,s)})),v&&(l(d*60,65,-4,51,24,66,us),e.beam([d*39,70,58],[d*52,75,33],3.4,9785426),o(d*33,30,-35,6,92,9,us),e.beam([d*46,56,-40],[0,11,-43],3,5518664))}x&&(o(0,46,50,15,61,9,2565684),o(0,71,56,22,17,12,2696755),l(0,13,66,28,36,8,_t),h(0,15,73,13,mt,mr),l(0,-7,0,105,15,102,_t),o(0,-7,59,23,17,7,11176025,z)),v&&(l(0,80,0,99,23,82,8919090),e.beam([-36,58,62],[14,-15,60],2,8816796,4,z)),e.joint(1,0,97,0,()=>{l(0,153,3,139,117,113,s,0,12),l(0,102,15,103,19,85,s),l(0,190,-5,150,56,128,a),l(0,222,-14,119,28,96,a),l(0,143,-47,142,88,44,a);for(let d of pt){let y=d*69,M=m(d)&&g?Ni.chief[6]:s;if(g&&o(d*31,147,57,62,89,10,M),o(y,143,5,18,26,31,M),o(y,142,22,13,12,8,12746860),o(d*63,174,28,24,46,66,a),o(d*55,169,56,14,27,19,a),o(d*29,145,65,21,23,6,_t),o(d*30,141,68,13,10,5,x?3363419:6304066),o(d*25,149,71,7,7,4,mr,et),o(d*28,164,65,29,5,6,a),o(d*41,128,65,12,5,5,14846056),o(d*6,114,65,12,5,6,m(d)||v?10559802:8536884),(m(d)||v)&&(o(d*40,149,69,10,6,5,a),o(d*42,152,70,7,5,4,a),o(y,127,24,12,10,8,mt,z),h(y,116,29,7,mt)),m(d)&&(l(y,169,-8,25,85,87,3157056),o(d*64,167,44,13,52,18,8749972),o(d*55,174,55,12,32,22,RM),d<0))for(let b=0;b<6;b++){let S=-60+b*12;o(S,182+Math.sin(.4*b)*31,66,14,26,19,10920364),o(S,174+Math.sin(.4*b)*32,74,14,11,11,16314076),o(S,196+Math.sin(.4*b)*28,49,15,16,37,13618385)}if(u(d)){l(d*63,178,0,27,41,111,7762051),o(d*55,174,56,14,26,14,12235690),o(d*29,151,80,55,34,16,857123),o(d*29,147,88,47,24,5,3153199,Yt),o(d*29,167,87,57,4,5,mt,z),o(d*27,133,87,44,3,4,mt,z),o(d*57,151,87,4,31,4,12287825,z),o(d*68,152,46,7,7,81,mt,z);for(let b=0;b<3;b++)o(d*(40-b*6),155-b*3,92,7,4,4,11043965);for(let b=0;b<4;b++)o(d*(30-b*7),106-b*3,61,12,12,15,a);o(d*14,119,67,27,8,7,a),o(d*22,115,67,12,7,7,a),o(d*12,191,57,46,27,21,a),o(d*9,144,68,19,7,8,_t)}v&&(l(d*70,148,0,26,111,129,a),o(d*65,106,13,36,24,112,a),o(d*60,151,63,21,81,18,a),o(d*52,125,68,8,41,11,4665412),o(d*77,162,54,7,94,26,d<0?12071241:3420227),f(d*60,121,78,9,2,mt,9))}if((t==="chief"||g)&&(l(-19,168,-72,80,73,53,a),l(-19,168,-99,62,51,16,4405063),o(-19,165,-106,70,6,9,mt,z),l(-13,227,-1,81,27,106,a),h(-16,165,-114,10,ki)),t==="boss"||g){let d=g?0:-2;for(let y=d;y<3;y++)l(y*23,216-y*4,21,31,28,82,a),o(y*23,206-y*4,64,26,8,9,5914181);if(o(0,154,86,18,5,8,mt,z),g)for(let y=0;y<5;y++)o(0,116+y*24,94,4,11,5,mt,z)}if(x){for(let d=0;d<7;d++){let y=-62+d*20,M=204+14*Math.sin(d*.96);l(y,M,39,27,63,62,a),o(y+4,M-23,70+d*.2,21,28,10,2828601),o(y-6,M+21,65,20,7,13,us),o(y,M-39,68,9,15,7,a)}l(-13,233,14,91,26,97,a),l(-29,244,28,61,21,69,2893104),o(39,195,63,28,6,7,6505290);for(let d of pt)for(let y=0;y<3;y++)l(d*(69+y*3),202-y*21,-8-y*10,21,25,75,a)}if(v){l(0,151,-48,164,114,63,a),l(0,99,-51,168,27,60,a),o(0,192,60,115,42,18,a);for(let d=0;d<6;d++)o(-49+d*19,176+Math.sin(d*1.6)*6,67,17,26,12,a);o(-39,199,69,10,30,9,9318472),o(-16,206,67,31,6,8,6175049),o(0,115,67,24,7,5,12262460),o(-78,162,-27,14,86,86,5709880)}})}function hd(e,t,r=0){if(e==="cipher")return Object.hasOwn(Ni,t.roleKey)?t.roleKey:void 0;if(e==="avalon")return Xl[t.role]?.key}var Jl=[...od.map((e,t)=>"guest"+t),...Object.keys(si),...Object.keys(Ni),...da.map((e,t)=>"mask"+t)],IM=new Set(Jl),ud=new Map;function Ql(e){if(!IM.has(e))return null;if(!ud.has(e)){let t=cs(e,r=>{si[e]?Jm(r,e):e.startsWith("guest")?e0(r,Number(e.slice(5))):e.startsWith("mask")?t0(r,Number(e.slice(4))):i0(r,e)});ud.set(e,t)}return ud.get(e)}function n0(e){return si[e]?[.29,.102]:e==="mask2"?[-.65,.12]:e==="mask3"||e==="mask4"?[-.16,.09]:e==="mask8"||e==="mask9"?[-.31,.11]:e==="guest5"?[-.54,.12]:e==="double"?[.08,.14]:e==="chief"||e==="insider"?[.21,.12]:[.29,.145]}var yi=["赤狐","墨猫","雪鸮","灰狼","白兔","夜鸦","棕熊","浣熊","白虎","雄狮"],a0=["新月","金狮","长喙","翠蝶","曜日","丑角","银鸮","蔷薇","霜鹿","朱羽"],oi=[...yi,...a0],yo=e=>Number.isInteger(e)&&e>=0&&e<oi.length;function cr(e){let t=yo(e)?e:0,r=t>=yi.length,i=r?t-yi.length:t,n=r&&i>=8,a=n?i-8:i,s=n?2:r?4:5;return{i:t,masked:r,duo:n,index:i,name:oi[t],model:(r?"mask":"guest")+i,chapter:r?2:0,x:a%s*100,y:Math.floor(a/s)*(r?133.333333:100),photo:n?"cast-venice-duo.webp":r?"cast-venice.jpg":"guests.jpg"}}function hs(e,t){return!Number.isInteger(t)||t<0?-1:e===0&&t<yi.length?t:e===2&&t<a0.length?yi.length+t:-1}var Ht=Math.PI,Ct=2*Ht,Tt=(e=0,t=0,r=0)=>new Z(e,t,r),wr=(e,t=0,r=1)=>Math.min(r,Math.max(t,e)),Rt=(e,t,r)=>e+(t-e)*r;function je(e){return e=wr(e),e*e*(3-2*e)}function rr(e){let t=e;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function kt(e,t){return new Ne(e).multiplyScalar(t)}var s0=new fo,PM=new Dm(1,0),dd=new Map,o0=Tt(0,1,0);function l0(e,t){return dd.has(e)||dd.set(e,t()),dd.get(e)}var c0=new Ut,bo=Tt(),DM=Tt(),ec=new xi,On=new Ne,UM=new Li,fs=new mo({vertexColors:!0,flatShading:!0,side:Zt});fs.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vPatina;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPatina=position;`),e.fragmentShader=`varying vec3 vPatina;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 cells=floor(vPatina*12.0);
    float grain=fract(52.982*fract(dot(cells,vec3(.06711056,.00583715,.0281994))));
    vec3 grainCoarse=floor(vPatina*3.);
    float mottle=fract(50.12*fract(dot(grainCoarse,vec3(.01236,.074821,.036746))));
    diffuseColor.rgb*=.93+grain*.082+mottle*.066;
  `)};var gd=new ln({vertexColors:!0,side:Zt});function Bn(e){if(!e.isMesh||e.material.map||e.material.isShaderMaterial)return;let t=e.material;(t===fs||t===gd)&&(e.material=t.clone(),e.material.onBeforeCompile=t.onBeforeCompile,t=e.material),e.userData.beamBlocker=!0,e.renderOrder=3,t.transparent=!0,t.blending=0,t.depthTest=t.depthWrite=t.forceSinglePass=!0}function xt(e){let t=[[],[]],r=[[],[]];function i(f,x,v,g,m,u,_){t[f].push(x,v,g),r[f].push(m,u,_)}function n(f,x,v,g,m,u,_,d,y=0,M=!1){let b=+!!M,S=f.attributes.position,E=f.index,T=E?E.count:S.count;typeof y=="number"?ec.setFromAxisAngle(o0,y):y?.isQuaternion?ec.copy(y):ec.setFromEuler(UM.set(...y)),c0.compose(bo.set(x,v,g),ec,DM.set(m,u,_)),On.set(d);for(let w=0;w<T;w++)bo.fromBufferAttribute(S,E?E.getX(w):w).applyMatrix4(c0),i(b,bo.x,bo.y,bo.z,On.r,On.g,On.b)}function a(f,x,v=!1){On.set(x);for(let g=2;g<f.length;g++)for(let m of[f[0],f[g-1],f[g]])i(+v,...m,On.r,On.g,On.b)}function s(f,x,v,g,m,u,_,d=0,y=!1){n(s0,f,x+m*.5,v,g,m,u,_,d,y)}function o(f,x,v,g,m,u,_=12,d=g,y=!1,M=0){let b=d/g,S=l0("d"+_+"_"+b,()=>new ca(b,1,1,_));n(S,f,x+m/2,v,g,m,g,u,M,y)}function l(f,x,v,g,m,u,_,d=0){n(PM,f,x,v,g,m,u,_,[.13+Math.sin(d*2)*.32,d,.14])}function c(f,x,v,g,m=!1,u=!1){let _=Tt(...f),d=Tt(...x),y=d.clone().sub(_),M=y.length();if(M<1e-4)return;let b=_.lerp(d,.5),S=new xi().setFromUnitVectors(o0,y.normalize()),E=u?s0:l0("beam",()=>new ca(1,1,1,6));n(E,b.x,b.y,b.z,v,M,v,g,S,m)}function h(f,x,v,g,m,u,_,d,y,M=0){let b=Math.sin(M),S=Math.cos(M);function E(C,R,A){return[[-C,-R],[C,-R],[C,R],[-C,R]].map(([L,U])=>[f+.5*(L*S+U*b),A,v+.5*(U*S-L*b)])}let T=E(g,u,x),w=E(_,d,x+m);for(let C=0;C<4;C++){let R=(C+1)%4;a([T[R],T[C],w[C],w[R]],y)}a(w.slice().reverse(),y)}function p(f=!0){for(let x=0;x<2;x++){if(!t[x].length)continue;let v=new tr;v.setAttribute("position",new Bt(t[x],3)),v.setAttribute("color",new Bt(r[x],3)),v.computeVertexNormals();let g=new Pt(v,x?gd:fs);g.castShadow=f&&x===0,g.receiveShadow=x===0,e.add(g),t[x].length=r[x].length=0}}return{block:s,drum:o,beam:c,roof:h,stone:l,tri:a,geom:n,flush:p}}function it(e,t=0,r=0,i=0){let n=new Ya;return e.add(n),n.position.set(t,r,i),n}var fd=new Map;function tc(e,t,r=1,i=!1){let n=cr(t).model,a=it(e),s=it(a),o=.00558;if(!fd.has(n)){let x=Array.from({length:6},()=>({p:[],colors:[],origin:null}));for(let v of Ql(n).faces){if(v.center[1]<-78)continue;let g=v.bone?.[3]||(v.center[1]<-36?v.center[0]<0?4:5:0),m=x[g];m.origin||(m.origin=v.bone?.slice(0,3)||(g>=4?[g===4?-23:23,-27,0]:[0,0,0]));let u=new Ne().setRGB(...v.rgb.map(_=>_/255),lr).multiplyScalar(1.2);for(let _=2;_<v.vertices.length;_++)for(let d of[v.vertices[0],v.vertices[_-1],v.vertices[_]])m.p.push(...d.map((y,M)=>(y-m.origin[M])*o)),m.colors.push(u.r,u.g,u.b)}fd.set(n,x.map(v=>{let g=new tr;return g.setAttribute("position",new Bt(v.p,3)),g.setAttribute("color",new Bt(v.colors,3)),g.computeVertexNormals(),g.userData.player=!0,{g,origin:(v.origin||[0,0,0]).map(m=>m*o)}}))}let l=fs.clone(),c={value:1},h={value:i?1:0},p=new wt(0,1,0,0);l.userData.keyLight=p,l.onBeforeCompile=x=>{fs.onBeforeCompile(x),x.uniforms.matte=c,x.uniforms.harbourRim=h,x.uniforms.pawnLight={value:p},x.fragmentShader=`uniform vec4 pawnLight; uniform float harbourRim;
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
      #include <dithering_fragment>`)};let f=fd.get(n).map(({g:x,origin:v})=>{let g=new Pt(x,l);return g.position.set(...v),g.position.y+=.432,g.castShadow=g.receiveShadow=!0,s.add(g),g});return a.scale.setScalar(r),l.userData.matte=c,{root:a,body:s,fade:x=>{c.value=x},head:f[1],left:f[2],right:f[3],footA:f[4],footB:f[5]}}function md(e=!1){let t=new Uint8Array(65536),r=e?[[0,1],[.48,.84],[.86,.26],[1,0]]:[[0,1],[.13,.76],[.38,.21],[.74,.043],[1,0]];for(let n=0;n<128;n++)for(let a=0;a<128;a++){let s=Math.min(1,Math.hypot(a-63.5,n-63.5)/64),o=(a+128*n)*4,l=Math.max(1,r.findIndex(p=>p[0]>=s)),c=r[l-1],h=r[l];t[o]=t[o+1]=t[o+2]=255,t[o+3]=Math.round(255*Rt(c[1],h[1],(s-c[0])/(h[0]-c[0])))}let i=new Rm(t,128,128);return i.magFilter=i.minFilter=ai,i.needsUpdate=!0,i}var ds,pd,u0=new Ii;function Vt(e,t,r,i,n,a,s=.6){ds||(ds=md());let o=new Cm(new Jh({map:ds,color:a,transparent:!0,blending:$r,depthWrite:!1,opacity:s,fog:!1}));return o.position.set(t,r,i),o.scale.set(n,n,1),e.add(o),o}function ir(e,t,r,i,n,a,s,o=.54,l=!1){ds||(ds=md()),pd||(pd=md(!0));let c=new ln({map:l?pd:ds,color:s,transparent:!0,blending:l?Dn:$r,depthWrite:!1,opacity:o}),h=new Pt(u0,c);return h.rotation.x=-Ht/2,h.scale.set(n,a,1),h.position.set(t,r,i),e.add(h),h}function Hn(e,t,r,i,n,a=.6,s=16761968,o=!0,l=!1){let c=a;o&&(t.drum(r,i,n,.18*c,.18*c,3747640,6,.13*c),t.drum(r,i+.16*c,n,.064*c,1.16*c,4665913,6),i+=c*1.27),t.block(r,i,n,c*.3,.09*c,c*.3,4992032),t.block(r,i+.09*c,n,c*.22,.36*c,c*.22,s,0,!0);for(let p of[-1,1])t.block(r+.12*c*p,i+.04*c,n+.09*c,.025*c,.41*c,.03*c,6829354);return t.roof(r,i+.45*c,n,.39*c,.18*c,.39*c,.09*c,.09*c,11037490),t.drum(r,i+.59*c,n,.031*c,.09*c,16760158,6),Vt(e,r,i+(l?.27:.24)*c,n+(l?0:.14*c),2.3*c,s,.84)}function ps(e,t,r,i,n=-.63,a=-11,s=!1,o=!1){let l=o,c=l?125:70,h=new Ii(110,c,8,14);h.rotateX(-Ht*.5);let p={time:{value:0},storm:{value:s?1:0},deep:{value:l?1:0},poolMoon:{value:new wt},flash:{value:0},dark:{value:new Ne(t)},foam:{value:new Ne(r)},spec:{value:new Ne(i)}},f=new er({transparent:!0,depthWrite:!0,uniforms:p,vertexShader:`
    varying vec3 pt;
    void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}
  `,fragmentShader:`
    varying vec3 pt;uniform float time,storm,flash,deep;uniform vec3 dark,foam,spec;
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    ${qm}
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
  `}),x=new Pt(h,f);return x.position.set(0,n,l?-4.2:a+35),x.renderOrder=-1,e.add(x),(v,g=0,m=null)=>{p.time.value=v,p.flash.value=g;let u=l&&m?jm(m.eye,m.w,m.h,m.header,n,m.shot):null;p.poolMoon.value.set(u?.x||0,u?.z||0,u?.r||1,u?.energy||0)}}function Mo(e,t,r,i,n,a=.9,s=.42,o=1){let l=new Ii(a,s,9,3);l.translate(a*.5,-s*.5,0);let c=new Pt(l,new mo({color:n,side:Zt}));e.add(c),c.position.set(t,r,i),c.scale.x=o;let h=l.attributes.position,p=h.array.slice();return f=>{for(let x=0;x<h.count;x++){let v=p[x*3],g=v/a;h.setY(x,p[x*3+1]+g*.063*Math.sin(4*g+f*1.85)),h.setZ(x,.128*g*Math.cos(6*g+f*2.32+v+i))}h.needsUpdate=!0}}function ms(e,t,r,i,n,a,s,o,l=15){for(let c=0;c<l;c++){let h=c*Ht/l,p=(c+1)*Ht/l,f=(m,u,_)=>[t+Math.cos(m)*u,r+Math.sin(m)*u,i+_*s/2],x=f(p,n+a,1),v=f(h,n+a,1),g=kt(o,.84+c*17%5*.047);e.tri([f(h,n,1),v,x,f(p,n,1)],g),e.tri([f(h,n,-1),f(h,n,1),f(p,n,1),f(p,n,-1)],g),e.tri([v,f(h,n+a,-1),f(p,n+a,-1),x],g)}}function gs(e){e.traverse(t=>{!t.isMesh&&!t.isSprite&&!t.isLineSegments||(!t.isSprite&&t.geometry!==u0&&!t.geometry.userData.player&&t.geometry.dispose(),t.material!==fs&&t.material!==gd&&t.material.dispose())}),e.removeFromParent()}function vd(){let e=null;return function(r,i,n,a,s,o){if(i&&n){(!e||e.target!==n||e.exit!=null)&&(e={target:n,start:r,power:0});let l=r-e.start,c=s?1.92:3.03,h=s?.11:.34,p=a?1:je((l-h)/.47),f=a?1:je((l-h*.45)/.38)*(1-je((l-c)/.73));e.power=f,e.front=p,e.height=o}else e&&(e.exit==null&&(e.exit=r,e.strength=e.power),e.power=e.strength*(1-je((r-e.exit)/.31)),e.power<.001&&(e=null));return!e||e.power<=0?null:{point:e.target,power:e.power,front:e.front,fixed:s,height:e.height}}}var h0=`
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
`;function kM(e,t,r,i){let n=t.point.clone().project(e),a=t.point.clone().add(Tt(0,t.height||2.15,0)).project(e),s=(n.x+1)*r/2,o=(1-n.y)*i/2,l=(a.x-n.x)*r*.5,c=Math.max(8,(a.y-n.y)*i*.5),h=Math.max(6,c*.54),p=t.fixed?Math.max(0,o-h*3.8):0,f=p+(o-p)*t.front;return{x:s,y:o,r:h,origin:p,height:f,topX:s+l*(o-p)/c,frontX:s+l*(o-f)/c,midX:s+l*.5,midY:o-c*.5}}function d0(e,t,r,i,n,a){if(!r?.power)return;let{x:s,y:o,r:l,origin:c,height:h,topX:p,frontX:f,midX:x,midY:v}=kM(t,r,i,n),g=r.power;e.save(),e.setTransform(1,0,0,1,0,0),e.scale(1,1.22);let m=e.createRadialGradient(x,v/1.22,l*.31,x,v/1.22,l*1.43);m.addColorStop(0,"rgba(20,22,37,0)"),m.addColorStop(.5,"rgba(20,22,37,.09)"),m.addColorStop(1,"rgba(3,8,24,.69)"),e.globalAlpha=g,e.fillStyle=m,e.fillRect(0,0,i,n/1.22),e.setTransform(1,0,0,1,0,0),a?.();let u=e.createLinearGradient(0,c,0,Math.max(c+1,h));u.addColorStop(0,r.fixed?"rgba(255,242,201,0)":"rgba(255,242,201,.43)"),r.fixed&&u.addColorStop(.42,"rgba(255,242,201,.17)"),u.addColorStop(1,"rgba(255,224,159,.024)"),e.globalAlpha=g,e.fillStyle=u,e.beginPath();let _=(.17+.73*r.front)*l;e.moveTo(p-.17*l,c),e.lineTo(p+.17*l,c),e.lineTo(f+_,h),e.lineTo(f-_,h),e.closePath(),e.fill(),e.globalAlpha=g*(r.fixed?1:r.front),e.beginPath(),e.ellipse(s,o,l,.31*l,0,0,2*Math.PI),e.fillStyle="rgba(255,221,142,.31)",e.fill(),e.restore()}function f0(e){let t=new Ol(2,2,an),r=new sn(2,2,{depthTexture:t,depthBuffer:!0});r.texture.colorSpace=lr;let i=new as,n=new Fn(-1,1,1,-1,0,1),a={shaft:{value:new wt},worldFromClip:{value:new Ut},fixedSpot:{value:0},groundY:{value:0},depthTerms:{value:new wt},tex:{value:r.texture},depth:{value:t},metre:{value:new ct(.05,.05)},flash:{value:0},shade:{value:0},phase:{value:0},focusAmount:{value:0},sun:{value:new ct(.78,.9)}},s=new er({depthWrite:!1,depthTest:!1,uniforms:a,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tex,depth;uniform vec4 depthTerms;varying vec2 v;uniform vec2 metre,sun;uniform float shade,phase,focusAmount,flash;
    ${h0}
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
    }`}),o=new Pt(new Ii(2,2),s);o.frustumCulled=!1,i.add(o);function l(c,h,p,f,x,v,g=0){a.flash.value=g,a.focusAmount.value=v||0,x?(a.fixedSpot.value=x.fixed?1:0,a.groundY.value=x.point.y,a.worldFromClip.value.multiplyMatrices(h.matrixWorld,h.projectionMatrixInverse),a.shaft.value.set(x.point.x,x.point.z,x.power,x.front)):a.shaft.value.set(0,0,0,0);let m=e.domElement;(m.width!==r.width||m.height!==r.height)&&r.setSize(m.width,m.height);let u=h.projectionMatrix.elements;a.depthTerms.value.set(u[10],u[14],u[11],u[15]),a.metre.value.set(h.zoom/(h.right-h.left),h.zoom/(h.top-h.bottom)),a.shade.value=p,a.phase.value=f,a.sun.value.set(p===0?.26:.65,.86),e.setRenderTarget(r),e.render(c,h),e.setRenderTarget(null),e.render(i,n)}return l.dispose=()=>{r.dispose(),s.dispose(),o.geometry.dispose()},l}var vs=e=>Math.max(0,Math.min(1,e)),xd=Uint8Array.from({length:1025},(e,t)=>Math.round(255*Math.pow(t/1024,1/2.23)));function _d(e,t,r){return 255<<24|xd[Math.floor(1024*vs(r))]<<16|xd[Math.floor(1024*vs(t))]<<8|xd[Math.floor(1024*vs(e))]}var NM=[["#232542","#ce8a74","#234655"],["#071d36","#24696e","#052e42"],["#050b1c","#15304f","#193955"]];function p0(e){let t=e.getContext("2d",{alpha:!1,willReadFrequently:!0}),r,i,n,a,s,o,l,c,h,p=new Ut,f=new Ut,x=new po,v=new ft,g=new Z,m=new Z,u=new Z,_=1,d,y,M={domElement:e,shadowMap:{},setClearColor(){},setPixelRatio(I){_=I},setSize(I,F){let D=Math.min(_,847/Math.max(I,F),Math.sqrt(34e4/(I*F)));r=Math.max(1,Math.round(I*D)),i=Math.max(1,Math.round(F*D)),e.width!==r&&(e.width=r),e.height!==i&&(e.height=i),n=new Float32Array(r*i),o=new Uint8Array(r*i),d=null}},b=new Float32Array(9);function S(I,F,D){let O=I[0],V=I[1],X=I[3],Q=I[4],ae=I[6],de=I[7],q=Math.max(0,Math.ceil(Math.min(O,X,ae))),ee=Math.min(r-1,Math.floor(Math.max(O,X,ae))),re=Math.max(0,Math.ceil(Math.min(V,Q,de))),he=Math.min(i-1,Math.floor(Math.max(V,Q,de)));if(q>ee||re>he)return;let K=X-O,ne=Q-V,ie=ae-O,N=de-V,me=K*N-ne*ie;if(Math.abs(me)<.005)return;let Ue=N/me,Xe=-ie/me,ge=-ne/me,He=K/me,Ce=I[2],we=I[5]-Ce,dt=I[8]-Ce;for(let Pe=re;Pe<=he;Pe++){let Mt=(q-O)*Ue+(Pe-V)*Xe,B=(q-O)*ge+(Pe-V)*He,k=Pe*r+q;for(let J=q;J<=ee;J++,Mt+=Ue,B+=ge,k++){if(Mt<-2e-4||B<-2e-4||Mt+B>1.0002)continue;let se=Ce+Mt*we+B*dt;se>n[k]||se<-1||(n[k]=se,a[k]=F,o[k]=D)}}}function E(I,F){let D=I.material,O=I.geometry,V=D.uniforms;if(!D.visible||D.opacity===0||I.isSprite||V?.slope||V?.power||D.map||I.frustumCulled&&!x.intersectsObject(I))return;let X=V?.foam;X&&(l=V?.poolMoon?.value,c=V.solar?.value);let Q=O.attributes.position.array,ae=O.attributes.normal?.array,de=O.attributes.color?.array,q=I.userData.beamBlocker||O.userData.player;if(!de&&!X&&!(q&&D.color))return;let ee=v.getNormalMatrix(I.matrixWorld).elements,re=f.multiplyMatrices(p,I.matrixWorld).elements,he=O.index?.array,K=Math.min(O.drawRange.count,he?he.length:Q.length/3),ne=D.isMeshBasicMaterial;for(let ie=0;ie<K;ie+=3){let N=he?he[ie]*3:ie*3,me=!0;for(let Le=0;Le<3;Le++){let be=he?he[ie+Le]*3:N+Le*3,Ve=Q[be],Ge=Q[be+1],_e=Q[be+2],Me=Ve*re[3]+Ge*re[7]+_e*re[11]+re[15];if(Me<.015){me=!1;break}b[Le*3]=(1+(re[0]*Ve+re[4]*Ge+re[8]*_e+re[12])/Me)*r*.5,b[Le*3+1]=(1-(re[1]*Ve+re[5]*Ge+re[9]*_e+re[13])/Me)*i*.5,b[Le*3+2]=(re[2]*Ve+re[6]*Ge+re[10]*_e+re[14])/Me}if(!me)continue;if(X){S(b,F===0?4285026585:F===1?4283646227:4282855964,1);continue}if(b[0]<0&&b[3]<0&&b[6]<0||b[0]>r&&b[3]>r&&b[6]>r)continue;let Ue=ae[N],Xe=ae[N+1],ge=ae[N+2],He=Ue*ee[0]+Xe*ee[3]+ge*ee[6],Ce=Ue*ee[1]+Xe*ee[4]+ge*ee[7],we=Ue*ee[2]+Xe*ee[5]+ge*ee[8],dt=h,Pe=ne?1:.485+.49*Math.max(0,(dt?dt.x*He+dt.y*Ce+dt.z*we:-.55*He+.77*Ce+.31*we)/Math.max(1e-4,Math.hypot(He,Ce,we))),Mt=D.color,B=de?de[N]:Mt.r,k=de?de[N+1]:Mt.g,J=de?de[N+2]:Mt.b,se=D.userData?.keyLight,fe=se?.w?se.w*Math.max(0,(se.x*He+se.y*Ce+se.z*we)/Math.max(1e-4,Math.hypot(He,Ce,we))):0,ue=se?.w?.026*se.w*(1-vs((B+k+J)*.88)):0;S(b,_d(B*Pe+.01+fe*(.084+B*.53)+ue,k*Pe+.012+fe*(.058+k*.37)+ue*.695,J*Pe+.026+fe*(.026+J*.16)+ue*.31),q?2:0)}}function T(I,F){if(!I.isSprite&&!I.material?.map||(I.getWorldPosition(u),m.copy(u).project(F),Math.abs(m.x)>1.05||Math.abs(m.y)>1.05||m.z>1||m.z<-1))return;let D=(m.x+1)*r/2,O=(1-m.y)*i/2,V=I.material.opacity;if(V<.016||I.isSprite&&m.z>n[Math.floor(O)*r+Math.floor(D)]+.009)return;let X=u.clone().add(g).project(F),ae=Math.hypot(X.x-m.x,(X.y-m.y)*i/r)*r*.5*I.scale.x*.5;if(ae<.3||ae>r)return;let de=I.material.blending===$r,q="#"+I.material.color.getHexString();t.save(),t.translate(D,O);let ee=I.userData.deckClip;if(ee){let he=m.set(1,0,0).applyMatrix4(I.matrixWorld).project(F),K=(he.x+1)*r/2-D,ne=(1-he.y)*i/2-O,ie=m.set(0,1,0).applyMatrix4(I.matrixWorld).project(F),N=(ie.x+1)*r/2-D,me=(1-ie.y)*i/2-O;if(Math.abs(K*me-ne*N)<.1){t.restore();return}t.transform(K/(2*ae),ne/(2*ae),N/(2*ae),me/(2*ae),0,0),t.beginPath(),t.rect(ee.left*2*ae,ee.low*2*ae,(ee.right-ee.left)*2*ae,(ee.high-ee.low)*2*ae),t.clip()}else t.scale(1,I.isSprite?1:.54);t.globalCompositeOperation=de?"lighter":"multiply",t.globalAlpha=vs(V*(de?.38:.72));let re=t.createRadialGradient(0,0,0,0,0,ae);re.addColorStop(0,q),re.addColorStop(.34,q+"55"),re.addColorStop(1,q+"00"),t.fillStyle=re,t.fillRect(-ae,-ae,ae*2,ae*2),t.restore()}function w(I,F,D=!1){let O=(K,ne)=>{let ie=m.set(K,-.54,ne).applyMatrix4(p);return{x:(ie.x+1)*r/2,y:(1-ie.y)*i/2}};if(!F||F.w<.03)return;let V=O(F.x,F.y),X=O(F.x+F.z,F.y),Q=O(F.x,F.y+F.z/.81),ae=X.x-V.x,de=X.y-V.y,q=Q.x-V.x,ee=Q.y-V.y,re=ae*ee-de*q;if(Math.abs(re)<1)return;let he=Math.ceil(Math.max(Math.hypot(ae,de),Math.hypot(q,ee))*1.5);for(let K=Math.max(0,Math.floor(V.y-he));K<Math.min(i,V.y+he);K++){let ne=.093*Math.sin(K*.65+1.65*I);for(let ie=Math.max(0,Math.floor(V.x-he));ie<Math.min(r,V.x+he);ie++){let N=K*r+ie;if(o[N]!==1)continue;let me=ie-V.x,Ue=K-V.y,Xe=(me*ee-Ue*q)/re+ne,ge=(Ue*ae-me*de)/re;if(Xe*Xe+ge*ge<1){let He=(.59+.32*Math.sin(K*1.75+I))*F.w;a[N]=D?_d(He,He*.92,He*.72):_d(He*(.37+ne-ge*.092),He*(.62+.81*ne),He*(.57+.53*ne))}}}}function C(I){if(!I.isLineSegments||!I.material.opacity)return;let F=I.geometry.attributes.position,D=f.multiplyMatrices(p,I.matrixWorld).elements,O=F.count<200;t.save(),t.globalAlpha=I.material.opacity*(O?.86:.41),t.strokeStyle=O?"#deebff":"#85aadb",t.lineWidth=O?1.42:.84,t.beginPath();for(let V=0;V<F.count;V+=O?2:4){let X=Q=>{let ae=F.getX(Q),de=F.getY(Q),q=F.getZ(Q),ee=ae*D[3]+de*D[7]+q*D[11]+D[15];if(ee<=0)return!1;let re=(1+(D[0]*ae+D[4]*de+D[8]*q+D[12])/ee)*r*.5,he=(1-(D[1]*ae+D[5]*de+D[9]*q+D[13])/ee)*i*.5;if(Q===V){if(re<0||he<0||re>=r||he>=i||(ae*D[2]+de*D[6]+q*D[10]+D[14])/ee>n[Math.floor(he)*r+Math.floor(re)])return!1;t.moveTo(re,he)}else t.lineTo(re,he);return!0};X(V)&&X(V+1)}t.stroke(),t.restore()}function R(I){let F=I.material?.uniforms,D=I.geometry?.parameters;if(!I.isMesh||!F?.power||!D?.radiusBottom||F.power.value<.015)return;let O=(K,ne)=>{let ie=m.set(0,K,0).applyMatrix4(I.matrixWorld),N=ie.clone().applyMatrix4(p),me=ie.addScaledVector(g,ne).applyMatrix4(p);return{x:(1+N.x)*r*.5,y:(1-N.y)*i*.5,r:Math.max(1,Math.abs(me.x-N.x)*r*.5)}},V=O(.5,D.radiusTop*I.scale.x),X=O(-.5,D.radiusBottom*I.scale.x),Q=X.x-V.x,ae=X.y-V.y,de=Math.hypot(Q,ae);if(de<2)return;let q=-ae/de,ee=Q/de,re=D.radiusBottom<1&&!I.userData.harbour?"156,211,255":"255,211,136",he=t.createLinearGradient(V.x,V.y,X.x,X.y);he.addColorStop(0,"rgba("+re+",.82)"),he.addColorStop(.84,"rgba("+re+",.24)"),he.addColorStop(1,"rgba("+re+",0)"),t.save(),t.globalAlpha=vs(F.power.value),t.globalCompositeOperation="lighter",t.fillStyle=he,t.beginPath(),t.moveTo(V.x+q*V.r,V.y+ee*V.r),t.lineTo(X.x+q*X.r,X.y+ee*X.r),t.lineTo(X.x-q*X.r,X.y-ee*X.r),t.lineTo(V.x-q*V.r,V.y-ee*V.r),t.closePath(),t.fill(),t.restore()}function A(){let I=o.indexOf(2);if(!(I<0)){for(t.beginPath(),t.rect(0,0,r,i);I>=0;){let F=Math.floor(I/r),D=I+1;for(;D<(F+1)*r&&o[D]===2;)D++;t.rect(D-F*r,F,I-D,1),I=o.indexOf(2,D)}t.clip()}}function L(I,F,D,O,V,X,Q=0){if(!d||y!==D){let ae=t.createLinearGradient(0,0,0,i);NM[D].forEach((de,q)=>ae.addColorStop(q*.445,de)),t.fillStyle=ae,t.fillRect(0,0,r,i),s=t.getImageData(0,0,r,i),a=new Uint32Array(s.data.buffer),d=a.slice(),y=D}a.set(d),n.fill(2),o.fill(0),I.updateMatrixWorld(!0),c=l=null,h=I.getObjectByProperty("isDirectionalLight",!0)?.position.clone().normalize(),p.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),x.setFromProjectionMatrix(p),g.setFromMatrixColumn(F.matrixWorld,0).normalize(),I.traverseVisible(ae=>{ae.isMesh&&E(ae,D)});for(let ae=1;ae<i;ae+=2){let de=1.7*O+ae*.411;for(let q=Math.abs(Math.floor(Math.sin(de)*34));q<r;q+=61){let ee=ae*r+q;o[ee]===1&&(a[ee]=4287788368),o[ee+1]===1&&(a[ee+1]=4287788368)}}D===1&&w(O,l),c&&w(O,c,!0),t.putImageData(s,0,0),t.save(),A(),I.traverseVisible(ae=>{(ae.isMesh||ae.isSprite)&&T(ae,F)}),(D===2||c)&&I.traverseVisible(R),D===2&&(I.traverseVisible(C),Q>0&&(t.fillStyle="rgba(115,167,245,"+Q*.29+")",t.fillRect(0,0,r,i))),t.restore(),d0(t,F,V,r,i,A)}function U(...I){t.save();try{t.setTransform(1,0,0,1,0,0),L(...I)}finally{t.restore()}}return[M,U]}function fa(e,t=""){if(!e?.seats||e.phase==="settlement")return[];let r=e.seats,i=e.duel,n=[];for(let a=0;a<r.length;a++){let s=r[a];if(s.out||!s.id)continue;let o=i?.from===s.id,l=o?i.to:s.markId;if(!l||l===s.id)continue;let c=r.findIndex(x=>x.id===l&&!x.out);if(c<0)continue;let h=t===s.id,p=t===l,f=o?rc(a+1,c+1):a+1+" 号指向 "+(c+1)+" 号";n.push({from:a+1,to:c+1,live:o,mine:h,incoming:p,label:f,priority:o?0:h?1:p?2:s.id===e.actorId?3:4})}return n.sort((a,s)=>a.priority-s.priority||a.from-s.from)}var So=e=>"向 "+e+" 号开枪",rc=(e,t)=>e+" 号"+So(t);function m0(e,t,r,i){if(!["take","aim","fire"].includes(r)||!e?.seats)return null;let n=e.seats.findIndex(h=>h.id===t&&!h.out)+1,a=e.seats.findIndex(h=>h.id===i&&!h.out)+1;if(!n||!a||n===a)return null;let s=fa(e,t).find(h=>h.mine)?.to||0,o=s===a,l=r==="fire",c=l?"开枪":r==="take"?"拿牌并指向":o?"保持指向":"改指";return{from:n,to:a,before:s,verb:c,caption:l?"开枪目标":r==="take"?"即将指向":o?"保持原指向":"即将改指",confirm:l?So(a):c+" "+a+" 号",text:n+" 号 → "+a+" 号"}}function ic(e){return!Array.isArray(e)||e.length!==3||!e.every(t=>["loyal","crooked","chief","boss"].includes(t))?"":e.includes("boss")?e.includes("chief")?"":"blocked":e.includes("chief")||e.filter(t=>t==="loyal").length>=2?"clear":"blocked"}var g0=["avalon","undercover","cipher"];function FM(e,t){let r=t?3.78:5.25,i=t?3.38:5.84,n=t?2.34:3.46,a=[{x:-r,z:-2.39},{x:r,z:-2.42}],s=(h,p)=>[{x:-h,z:p+.05},{x:h,z:p+.17}],o=(h,p,f=.4)=>[{x:-h,z:p+.08},{x:0,z:p+f},{x:h,z:p+.05}],l=t?8.13:7.39;return{5:[...o(i*.83,1.86,1.26),...s(n,l-.45)],6:[...a,...s(i*.81,2.39),...s(n,l-.48)],7:[...a,...o(i,2.52,-1.21),...s(n,l-.34)],8:[...a,...o(i,1.44,.49),...o(i*.82,l-.42,.58)],9:[...a,...s(n,1.02),...o(i,4.15,.13),...s(n,l)],10:[...a,...o(i,1.25,.39),...s(t?1.78:2.93,4.39),...o(i,l,.33)]}[e]}function zM(e,t,r){let i=Math.ceil(e/2),n=e-i;return Array.from({length:e},(a,s)=>{let o=s<i?-1:1,l=s<i?s:e-1-s,c=o<0?i:n,h=c===1?3:c===2?[-.04,5.22][l]:c===3?[-.87,2.94,6.63][l]:[-1.66,1.29,4.35,7.28][l];return{x:o*((t?r===1?2.36:2.85:r===1?3.64:4.63)+(r===1?l%2?.28:-.25:-.24*Math.sin(l*2.12))),z:h*(t?1.128:1.037),side:o}})}function v0(e,t,r){return e===0?FM(t,r):zM(t,r,e)}function x0(e,t){let r=e>=4?t?1.24:1.57:t?1.5:1.65;return Array.from({length:e},(i,n)=>{let a=n-(e-1)*.5;return{x:a*r,z:-2.55+Math.abs(a)*(e>=4?.21:.12)}})}var _0=(e,t)=>(e.z<0?2:1)*e.x-(t.z<0?2:1)*t.x,yd=e=>e<0?.165+Math.min(3.4,-e)*.074:.154,y0=(e,t,r)=>r?t>8?.89:.965:e===0?1.12:1.019;function b0(e,t){let r=t<670,i=e/t<.815;return e/t>=.815&&e/t<1.22?Math.min(e/18,t/19.85):Math.min(e/(i?10.15:19.8),t/(i?r?25.3:23.35:r?21.3:20.1))}function nc(e,t=""){let r=e.game,i=e.settings.gameType,n=g0.indexOf(i),a=r?e.players.length:e.capacity,s=b=>b?e.players.findIndex(S=>S.id===b):-1,o=r?.phase||"waiting",l=b=>r?.seats?.[b],c=o==="speech"||o==="speaking"||o==="discussion",h=c?(r.spokenNumbers||r.speechNumbers||[]).map(b=>b-1):[],p=n===0&&["speech","vote","vote_result","mission","mission_result"].includes(o)?(r.selectedIds||[]).map(s).filter(b=>b>=0):[],f=o==="round_result"||o==="settlement",v=(n===1&&r?r.eliminated||[]:[]).filter(b=>b.alignment==="undercover").map(b=>s(b.playerId)),g=r?c?s(r.currentSpeakerId):n===2&&o!=="brief"?s(r.keeperId||r.actorId):n===0&&o==="select"?s(r.captainId):-1:-1,m=!r&&e.players.some(b=>b.id===t&&b.isHost),u=h.slice(),_=Array.from({length:a},(b,S)=>{let E=e.players[S],T=l(S);if(!E)return{name:"空位",avatar:-1,tag:"",out:!1};let w=!!T?.out||!!r?.aliveIds&&!r.aliveIds.includes(E.id);(r?o==="brief"&&T?.locked:E.ready)&&u.push(S);let R=E.disconnected?"离线":r?w?"出局":E.id===r.captainId&&o!=="assassination"?"队长":T?.wounded?"受伤":r.nextId===E.id?"下位":o==="vote"&&r.ballot>1&&r.eligibleVoteIds?.includes(E.id)?"候选":"":E.isHost?"房主":E.bot?"桌友":E.ready?"就绪":"",A=T&&o!=="settlement"?T.face.map(L=>({chief:"探",boss:"主",loyal:"忠",crooked:"变"})[L]||""):[];return{name:E.nickname,avatar:yo(E.avatar)?E.avatar:0,tag:R,out:w,me:E.id===t,remove:!!(m&&E.bot),face:A.some(Boolean)?A:[],confirmed:A.length?ic(T.face):""}}),d=fa(r).map(b=>({from:b.from-1,to:b.to-1})).sort((b,S)=>b.from-S.from),y=n===2&&r?.events?.[r.events.length-1],M=n===1&&f&&!r.lastVote?.tied?s(r.lastVote?.eliminatedId):-1;return{id:n,n:a,phase:o,round:r?.round||0,seq:r?.phaseSeq||0,ordered:e.settings.speechMode==="ordered"||!e.settings.speechMode&&n===1,seats:_,team:p,done:u,caught:v,focus:g,route:d,result:M,verdict:M>=0?v.includes(M)?"caught":"miss":o==="mission_result"?r.lastMission?.success?"win":"lose":"",departure:n===0&&(o==="mission"||o==="mission_result"||o==="vote_result"&&r.lastVote?.approved===!0),action:y?{no:y.number,kind:y.code,by:s(y.by)}:null,duel:o==="duel"?[s(r.duel.from),s(r.duel.to)]:null,total:r?.missionSubmittedCount&&o==="mission"?r.missionSubmittedCount:o==="vote"&&r.voteSubmittedCount||0}}function M0(e,t,r=0){let i=Array.from({length:t},(n,a)=>({id:String(a+1),nickname:a?"桌友":"本人",avatar:a?(r+a)%10:r}));return nc({capacity:t,settings:{gameType:e},players:i})}function S0(e,t,r){return["team","vote","target"].includes(r)?(t?.players||[]).map(i=>e.players.findIndex(n=>n.id===i)).filter(i=>i>=0):[]}function ac(e){return e.verdict?e.verdict:e.departure?"ready":["speech","speaking","discussion"].includes(e.phase)?"speak":e.phase==="vote"?"ballot":e.duel?"armed":e.phase}var OM=["#ffd579","#91f0d9","#ffb180"],xs=(e,t,r)=>Math.max(t,Math.min(r,e));function T0(e,t,r){let i=null,n=1/0;for(let a of e){if(!a||!a.visible)continue;if(t>=a.left-2&&t<=a.right+2&&r>=a.top-3&&r<=a.bottom+3)return{index:a.i,label:!0};if(t<a.x||r<a.y||t>a.x+a.w||r>a.y+a.h)continue;let s=Math.abs((t-a.cx)/(a.w/2))+Math.abs((r-a.cy)/(a.h/2));s<n&&(n=s,i={index:a.i,label:!1})}return i}function w0(e,t,r,i,n,a){e.beginPath(),e.moveTo(t+a,r),e.lineTo(t+i-a,r),e.quadraticCurveTo(t+i,r,t+i,r+a),e.lineTo(t+i,r+n-a),e.quadraticCurveTo(t+i,r+n,t+i-a,r+n),e.lineTo(t+a,r+n),e.quadraticCurveTo(t,r+n,t,r+n-a),e.lineTo(t,r+a),e.quadraticCurveTo(t,r,t+a,r),e.closePath()}function E0(){let e=new Map;function t(n,a,s){let o=s+"-"+a;return e.has(o)||(e.size>280&&e.clear(),e.set(o,Math.ceil(n.measureText(a).width))),e.get(o)}function r(n,a,s,o,l,c){let{w:h,h:p,bottom:f,head:x,scale:v,zoom:g,narrow:m,id:u}=c,{foot:_,tip:d,down:y,alpha:M,close:b,hidden:S,compact:E,walk:T}=l,w=s.seats[a],C=w.avatar<0,R=xs(_.y-d.y,20,p*.6),A=f-x<315||m&&(p<700&&s.n>=7||h<368),L=b?14:A?10.5:m?11.6:h<700?11.5:13,U=Math.round(L*1.81),I=u?Math.sign(_.x-h/2):0,F=C?"":w.out?"出局":w.tag,D=!!w.face?.length,O=F==="桌友"?"":F,V=E&&!b?Math.max(25,v*1.15):A?Math.min(h*.27,84):m?Math.min(h*.27,104):Math.min(h*.16,120),X=E&&v<44&&!b,Q=X?"":Array.from(w.name||"").slice(0,m?3:5).join(""),ae=String(a+1),de=o.done||o.picked,q=X?"":w.remove?"×":[w.me?"我":"",O].filter(Boolean).join("·"),ee=X||w.remove?"":de?"✓":o.eligible?"○":"",re=ee?Math.ceil(L+3):0;n.font="bold "+L+"px sans-serif";let he=Math.max(42,Math.min(R*.83,106)),K=t(n,ae,L)+t(n,q,L)+14+(q?4:0)+re;for(;Q&&t(n,Q,L)+K>V;)Q=Array.from(Q).slice(0,-1).join("");w.me&&O&&Q.length===1&&w.name.length>1&&(Q="");let ne=Math.max(25,K+t(n,Q,L)-(Q?0:4)),ie=xs(R*.48,15,h*.3)+4,N=_.x+I*(ie+ne*.5),me=N>ne/2+3&&N+ne/2<h-3,Ue=I&&!b&&g<.28&&me&&(A||!m||y||s.route.length||D||s.n>=7),Xe=D?10:0,ge=ne/2,He=C?_.y-R*.43:_.y+3;Ue?He=_.y-R*.41-U/2:y&&d.y>x+U+Xe+8&&(He=d.y-U-Xe-5);let Ce=(Ue?N:_.x)-ge,we=Math.round(xs(He,x+1,f-U-Xe-2)),dt=Math.round(xs(Ce,2,h-ne-2)),Pe=M>.04&&!S&&!T&&d.y>x-9&&_.y<f+1&&_.x>8&&_.x<h-8&&(!b||Math.abs(Ce-dt)<4);return{i:a,visible:Pe,left:dt,right:dt+ne,top:we,bottom:we+U+Xe,width:ne,height:U,x:_.x-he*.5,y:d.y-4,w:he,h:R+8,cx:_.x,cy:_.y-R*.5,size:L,number:ae,nick:Q,suffix:q,symbol:ee,actionWidth:re,minWidth:Math.max(25,K-4),seat:w,mark:o,alpha:M,empty:C,files:D,accent:OM[u]}}function i(n,a,s){if(!a.visible)return;let{left:o,top:l,width:c,height:h,mark:p,seat:f,size:x,accent:v}=a;n.save(),n.globalAlpha=a.alpha*(p.dim?.78:1)*(p.focus?1:1-.64*s),n.font="bold "+x+"px sans-serif",n.textBaseline="middle",n.textAlign="left";let g=(p.picked||p.focus||p.team)&&!f.out,m=p.eligible||!p.dim&&(f.me||p.done||p.candidate||p.team);w0(n,o+.5,l+.5,c-1,h-1,Math.min(7,h*.32)),n.fillStyle=g?v:f.out?"rgba(13,21,36,.82)":"rgba(8,16,32,.93)",n.fill(),n.lineWidth=p.eligible?1.55:m?1.3:.83,n.strokeStyle=g?"#ffeac5":m?v:"rgba(229,211,184,.56)",a.empty&&n.setLineDash([3,2]),n.stroke(),n.setLineDash([]);let u=l+h*.53,_=Math.round(u),d=g?"#171927":f.out?"#bac7d2":"#fffbef",y=g?"#292132":p.done?"#96f1d5":v;if(n.fillStyle=y,n.fillText(a.number,o+5,_),a.nick&&(n.fillStyle=d,n.fillText(a.nick,o+9+t(n,a.number,x),_)),a.suffix&&(n.textAlign="right",n.fillStyle=f.remove||!g&&f.confirmed==="blocked"?"#ffb29b":y,n.fillText(a.suffix,o+c-5-a.actionWidth,_)),a.symbol){let M=o+c-5-x*.5;a.symbol==="✓"?(n.textAlign="center",n.fillStyle=y,n.fillText("✓",M,_)):(n.strokeStyle=v,n.lineWidth=1.3,n.beginPath(),n.arc(M,_,x*.32,0,Math.PI*2),n.stroke())}if(a.files){n.textAlign="center",n.font="bold 9px sans-serif";let M=o+c/2,b=l+h+4;for(let S=0;S<3;S++){let E=f.face[S];n.fillStyle=E==="主"||E==="变"?"#fba88e":E?"#94edd9":"#243345",w0(n,M+(S-1)*14-6,b-5,12,11,2),n.fill(),n.fillStyle=E?"#0b1826":"#a0b6c7",n.fillText(E||"·",M+(S-1)*14,b+.5)}}n.restore()}return{block:r,draw:i}}function A0(e,t,r,i){let n=e.filter(l=>l&&!l.empty),a=[],s=(l,c)=>Math.max(0,Math.min(l.right,c.right)-Math.max(l.left,c.left))*Math.max(0,Math.min(l.bottom,c.bottom)-Math.max(l.top,c.top)),o=n.map(l=>{let c=(l.h-8)*.29+1;return{left:l.cx-c,right:l.cx+c,top:l.y+2,bottom:l.y+l.h-2}});for(let l of e){if(!l||!l.visible)continue;let c=l.bottom-l.top,h=l.cx>t/2?1:-1,p=l.y+l.h-4,f=l.y+4,x=(l.h-8)*.32+3,v,g=1/0,m=Math.max(26,Math.ceil(l.size*(l.symbol?3.2:2.25)));for(let u of[l.width,l.minWidth,Math.min(l.width,m)]){let _=x+u/2,d=[[l.left+l.width/2,l.top],[l.cx,p+3],[l.cx+h*_,l.cy-c/2],[l.cx-h*_,l.cy-c/2],[l.cx,f-c-3],[l.cx+h*_,p-c],[l.cx-h*_,p-c],[l.cx+h*_,f],[l.cx-h*_,f],[l.cx+u*.28,p+3],[l.cx-u*.28,p+3]];for(let[y,M]of d){let b=xs(Math.round(y-u*.5),2,t-u-2),S=xs(Math.round(M),Math.ceil(r+1),Math.floor(i-c-2)),E={left:b,top:S,right:b+u,bottom:S+c,width:u},T=0;for(let w of o)T+=s(E,w)*3;for(let w of a)T+=s(E,w)*2;if(T<g&&(v=E,g=T),!g)break}if(!g)break}v.width<l.width&&(l.nick="",v.width<l.minWidth&&(l.suffix="")),Object.assign(l,v),a.push({left:l.left-2,right:l.right+2,top:l.top-2,bottom:l.bottom+2})}}function BM(e){if(e<0||e>=1.39)return null;let t=je(e/.296)*(1-je((e-.924)/.466)),r=je((e-.101)/.307)*(1-je((e-.804)/.391)),i=je((e-.301)/.59)*Math.PI*2.8;return{look:t,arm:r,bend:r*(2.261+.238*Math.sin(i-.66)),nod:t*(.049*Math.sin((e-.095)*6.4)),turn:r*(.29+.113*Math.cos(i))}}function C0(e,t,r,i){let n=BM(r-e.hello);if(!n)return;let a=e.root.position,s=t.tx-a.x+t.depth*Math.cos(t.pitch)*Math.sin(t.angle),o=t.ty-a.y-1.13+t.depth*Math.sin(t.pitch),l=t.tz-a.z+t.depth*Math.cos(t.pitch)*Math.cos(t.angle),c=Rt(t.angle,Math.atan2(s,l),t.blend),h=Rt(t.pitch,Math.atan2(o,Math.hypot(s,l)),t.blend),p=c-e.facing,x=wr(Math.atan2(Math.sin(p),Math.cos(p)),-1.07,1.07)*n.look;if(e.body.rotation.y=x*.31,e.head.rotation.y=e.head.rotation.y*(1-n.look)+x*.69,e.head.rotation.x=Rt(e.head.rotation.x,-wr(h*.72,.04,.51),n.look)+n.nod,e.head.rotation.z=.052*n.look,i)return;let v=e.gun||a.x>0?-1:1,g=v===1?e.right:e.left;g.rotation.z=g.rotation.z*(1-n.arm)+v*n.bend,g.rotation.y=-v*n.turn,g.rotation.x=Rt(g.rotation.x,.073,n.arm)}function R0(e,t,r,i){let n=!!i&&i[0]===e&&i[1]===t,a=!!i&&i[0]===t&&i[1]===e;return r&&(a||!n&&e>t)?null:{both:r&&!n,weight:i&&!n?.56:1}}function L0(e,t,r,i=!1){let n=t.x-e.x,a=t.y-e.y,s=Math.hypot(n,a);if(s<.25)return null;let o=n/s,l=a/s,c=i?Math.min(3.25,s*.08):Math.min(.95,s*.06),h=i?c:Math.min(r,s*.56),p=f=>({x:e.x+f*o,y:e.y+f*l});return{start:p(c),end:p(s-h),ux:o,uy:l,length:s-c-h,angle:Math.atan2(a,n),mutual:i}}function HM(e,t){let{start:r,ux:i,uy:n,length:a}=e,s=[];for(let{left:c,right:h,top:p,bottom:f}of t){let x=0,v=a;if(Math.abs(i)<1e-6){if(r.x<c||r.x>h)continue}else{let g=(c-r.x)/i,m=(h-r.x)/i;x=Math.max(x,Math.min(g,m)),v=Math.min(v,Math.max(g,m))}if(Math.abs(n)<1e-6){if(r.y<p||r.y>f)continue}else{let g=(p-r.y)/n,m=(f-r.y)/n;x=Math.max(x,Math.min(g,m)),v=Math.min(v,Math.max(g,m))}v>x&&s.push([x,v])}let o=[],l=0;for(let[c,h]of s.sort((p,f)=>p[0]-f[0]))c>l+.25&&o.push([l,c]),l=Math.max(l,h);return l<a-.25&&o.push([l,a]),o}function I0(e,t,r,i,n){if(!t||i<.015)return;let{start:a,length:s,angle:o,mutual:l}=t,c=HM(t,r);if(!c.length)return;e.save(),e.globalAlpha=i,e.translate(a.x,a.y),e.rotate(o),e.lineCap="round",e.lineJoin="round";let h=Math.min(n?4.6:5.85,s*(l?.231:.47)),p=s<38?[2.5,3.3]:n?[4,5]:[6,7];function f(x,v){e.strokeStyle=v,e.lineWidth=x,e.setLineDash(p);for(let[_,d]of c)e.lineDashOffset=_,e.beginPath(),e.moveTo(_,0),e.lineTo(d,0),e.stroke();e.setLineDash([]),e.lineDashOffset=0;let g=(_,d,y)=>{let M=Math.min(h,y*.69);M<.65||(e.beginPath(),e.moveTo(_-d*M*1.2,M*.83),e.lineTo(_,0),e.lineTo(_-d*M*1.2,-M*.83),e.stroke())},[m,u]=c[c.length-1];u===s&&g(s,1,u-m),l&&c[0][0]===0&&g(0,-1,c[0][1])}f(n?3.6:4.2,"rgba(9,17,30,.85)"),f(n?1.8:2.04,"#cdd1d6"),e.restore()}function sc(e=new Date){let t=e.getHours()+(e.getMinutes()+e.getSeconds()/60)/60,r=(t-12.5)*Math.PI/12,i=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),n=i((t-4.9)/1.95)*i((20-t)/1.85),a=Math.max(0,Math.cos(r*.825)),s=n*i((a-.53)/.39);return{x:Math.sin(r-.565),altitude:a,day:n,warmth:(1-s)*n,white:s}}var Jr=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Fi=(e,t,r)=>Tt(e.x+(t.x-e.x)*r,0,e.z+(t.z-e.z)*r);function D0(e,t,r){let i=Math.abs(e);return t<-2.97||t>(r?9.68:8.72)?!1:t<-1.83?i<(r?4.42:6.12):t<.55?i<=2.1:i<(r?4.17:7.29)}function P0(e,t,r,i){let n=Jr(e,t),a=t.x-e.x,s=t.z-e.z;if(n<1e-4)return!1;for(let l of i){let c=Fi(e,t,wr(((l.x-e.x)*a+(l.z-e.z)*s)/(n*n)));if(Jr(l,c)<1.075)return!1}let o=Math.ceil(n/.068);for(let l=1;l<o;l++){let c=Fi(e,t,l/o);if(!D0(c.x,c.z,r)||c.z<.64&&c.z>-1.95&&Math.abs(c.x)>1.94)return!1}return!0}function VM(e,t,r,i){if(P0(e,t,r,i))return[e,t];let n=[],a=h=>{D0(h.x,h.z,r)&&i.every(p=>Jr(p,h)>1.08)&&n.push(h)};for(let h of[-1.84,-1.22,0,1.22,1.84])for(let p of[-2.03,-1.23,.71,1.7])a(Tt(h,0,p));for(let h of i)if(!(h.z<0))for(let p=0;p<12;p++){let f=2*Math.PI*p/12;a(Tt(h.x+1.25*Math.cos(f),0,h.z+1.25*Math.sin(f)))}let s=[e,t,...n],o=new Map([[0,0]]),l=new Map,c=new Set;for(;o.size;){let h=-1,p=1/0;for(let[x,v]of o){let g=v+Jr(s[x],t);g<p&&(p=g,h=x)}if(h===1){let x=[t];for(;h!==0;)h=l.get(h),x.unshift(s[h]);return x}let f=o.get(h);o.delete(h),c.add(h);for(let x=1;x<s.length;x++){if(c.has(x))continue;let v=f+Jr(s[h],s[x])+.018;v>=(o.get(x)??1/0)||!P0(s[h],s[x],r,i)||(l.set(x,h),o.set(x,v))}}throw Error("No safe crossing")}function GM(e){let t=[e[0]];for(let a=1;a<e.length-1;a++){let s=e[a],o=Fi(s,e[a-1],.088),l=Fi(s,e[a+1],.088),c=.166;Jr(o,s)>c&&o.copy(Fi(s,o,c/Jr(s,o))),Jr(l,s)>c&&l.copy(Fi(s,l,c/Jr(s,l)));for(let h=0;h<=4;h++){let p=h/4;t.push(Fi(Fi(o,s,p),Fi(s,l,p),p))}}t.push(e[e.length-1]);let r=0,i=[0];for(let a=1;a<t.length;a++)r+=Jr(t[a-1],t[a]),i.push(r);function n(a){let s=r*wr(a),o=1;for(;o<i.length-1&&i[o]<s;)o++;return Fi(t[o-1],t[o],(s-i[o-1])/(i[o]-i[o-1]||1))}return{sample:n,length:r}}function bd(e,t){return je((t-e.delay)/e.duration)}function wo(e,t){return e.sample(bd(e,t))}function Md(e,t,r,i){if(r.some(o=>o.z>-.33)&&t.every(o=>e[o].z<-.33)){let o=e.map((h,p)=>t.includes(p)?r[t.indexOf(p)]:h),l=Md(o,t,t.map(h=>e[h]),i),c=Math.max(...[...l.values()].map(h=>h.duration+h.delay));return new Map([...l].map(([h,p])=>[h,{...p,delay:c-p.duration-p.delay,sample:f=>p.sample(1-f)}]))}let n=t.map((o,l)=>({i:o,start:e[o],end:r[l]}));n.sort((o,l)=>(t.length>3?Math.abs(l.end.x)-Math.abs(o.end.x):0)||Jr(o.start,o.end)-Jr(l.start,l.end));let a=new Map,s=(o,l)=>{for(let c=0;c<Math.max(o.delay+o.duration,l.delay+l.duration);c+=1/27)if(Jr(wo(o,c),wo(l,c))<1.02)return!0;return!1};for(let{i:o,start:l,end:c}of n){let h=e.map((f,x)=>a.has(x)?a.get(x).end:f).filter((f,x)=>x!==o),p=GM(VM(l,c,i,h));p.end=c,p.delay=.105*a.size,p.duration=.53+p.length*.149;for(let f of a.values()){let x=0;for(;s(p,f)&&x++<54;)p.delay+=.095}a.set(o,p)}return a}var $M=e=>Math.max(0,Math.min(1,e)),xr=(e,t,r)=>e+(t-e)*r,oc=e=>{let t=$M(e);return t*t*(3-2*t)*.35+.325*(1-Math.cos(Math.PI*t))};function U0(e,t,r,i,n,a,s,o){let l=e/t,c=t/r,h=i?.716:l>1.6?.69:.705,p=i?n?.505:.525:t<=490?.481:a===0?.536:.549,f=Math.min(.28,(i?132:85)/t),x=1-Math.min(.305,(i?n?150:168:t<=490?84:n?114:139)/t),v=Math.max(1.73,...s.map(S=>S.height)),g=Math.max(2,...s.map(S=>2*(Math.abs(S.x)+S.radius))),m=Math.max(g/(i?.804:.737),s.length===2?4.71:5.69),u=Math.max(m/l,(v+.14)/Math.min(.41,(x-f)*.69)),_=.365+v*.5,d=(f+x)*.5+(i?.084:.039),y=u*l,M=s.length===2?.085:.06,b=Math.max(6.38,y*.89,u*.62);return{w:e,h:t,ratio:l,scale:r,overhead:c,pitch:h,horizon:p,yaw:o,focusY:_,targetH:u,distance:b,screenFocus:d,shotAngle:M,top:f,bottom:x}}function wd(e,t,r=0,i=0,n=0){let a=e,s=a.overhead*Math.pow(a.targetH/a.overhead,t)/(1+n),o=1-(1-t)**1.44,l=a.distance+(45-a.distance)*(1-t)**1.7,c=xr(a.yaw,a.shotAngle,t),h=xr(a.pitch,.086,t)+.036*Math.sin(Math.PI*t),p=-2.49*o+i;return{pitch:h,angle:c,depth:l,ratio:a.ratio,height:s,blend:t*.92,tx:r,ty:a.focusY*o,tz:p,offset:xr(a.horizon,a.screenFocus,t)}}function k0(e,t,r){return{yaw:(r?.134:.172)*Math.tanh(3.15*e),tilt:.079*Math.tanh(3.45*t)}}function N0(e,t,r=!1,i=0,n=!0){let a=e.angle,s=(n?3.02:2.36)*Math.sin(t);e.tx-=s*Math.cos(a),e.tz+=s*Math.sin(a),e.height*=1+(n?r?2.25:1.22:.32)*t*t+.88*i*i;let o=e.pitch;return e.pitch+=i,e.offset-=3.45*(Math.sin(e.pitch)-Math.sin(o))/e.height,e}function Sd(e,t,r,i){let n=t-e.tx,a=r-e.ty,s=i-e.tz,o=Math.cos(e.angle),l=Math.sin(e.angle),c=Math.cos(e.pitch),h=Math.sin(e.pitch),p=n*l+s*o,f=a*h+p*c,x=1-e.blend*f/e.depth,v=x*e.height;return{x:.5+(n*o-s*l)/(v*e.ratio),y:e.offset-(a*c-p*h)/v,scale:x}}function F0(e,t){let{tx:r,ty:i,tz:n,angle:a,pitch:s,offset:o,depth:l,ratio:c,height:h,blend:p}=t;e.position.set(r+Math.sin(a)*l*Math.cos(s),i+Math.sin(s)*l,n+Math.cos(a)*l*Math.cos(s)),e.lookAt(r,i,n),e.updateMatrixWorld(),e.left=-c*h*.5,e.right=-e.left,e.top=h*.5,e.bottom=-e.top;let f=.135,x=l+79,v=-p/l,g=1-p,m=1-2*o,u=g-v*f,_=g-v*x,d=-(u+_)/(x-f),y=d*f-u;e.projectionMatrix.set(2/(c*h),0,0,0,0,2/h,m*v,m*g,0,0,d,y,0,0,v,g),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function z0(e,t,r,i,n){let a=Math.max(1.5,Math.min(2.25,1.18+r*.37)),s=.17,o=()=>{for(let l=1;l<=48;l++){let c=l/48,h=s+a*c,p=wd(e,oc(c));for(let f of t){let x=i(f,h),v=n(x.z,x.x),g=Sd(p,x.x,v,x.z),m=Sd(p,x.x,v+f.height+.065,x.z),u=f.radius/(p.height*p.ratio*m.scale);if(g.y>e.bottom-.009||m.y<e.top+.02||Math.min(m.x,g.x)<.045+u||Math.max(m.x,g.x)>.955-u)return!1}}return!0};for(;s<r&&!o();)s+=.0825;return{delay:s,span:a}}function O0(e,t,r){let i=r[0],n=r[r.length-1],a=r.length===1,s=t===1,o=e.ratio<.815,l=Math.sign(i.x),c=(i.x+n.x)*.5,h=(i.z+n.z)*.5,p=-l*[.235,.619,.37][t],f=n.x-i.x,x=n.z-i.z,v=!a&&Math.abs(x)>5.39;if(!a)if(Math.abs(f)<1.35)p=-l*(o?v?.484:1.14:1.115);else{let T=Math.atan2(x*Math.sign(f),Math.abs(f));if(o&&v){let w=Math.acos(Math.min(.89,4.22/Math.hypot(f,x)));p=Math.sign(T)*w-T}else p=-Math.max(-.94,Math.min(.94,T))*(o?.51:.84)}let g=a?[.279,.206,.289][t]:o?v?.708:.4:v?.369:.283,m=s?c+l*.09:c,u=s?h-.09:h,_=Math.max(...r.map(T=>T.height)),d=s?1.126:t===0?1.21:1.177,y=(e.top+e.bottom)/2+(o?v?.013:.046:.04),M=Math.hypot(n.x-i.x,n.z-i.z),b=a?5.33:Math.max(6.35,(o&&v?2.34:1.47)*M),S={pitch:g,angle:p,depth:b,ratio:e.ratio,height:1,blend:o&&v?.44:.76,tx:m,ty:d,tz:u,offset:y},E=a?Math.max(3.62/e.ratio,4.72):Math.max(_/.419,4.65);for(let T of r)for(let w of[.09,T.height+.27])for(let C of[-1,1]){let R=Math.max(T.radius,.51),A=Sd(S,T.x+R*C*Math.cos(p),w,T.z-R*C*Math.sin(p));E=Math.max(E,Math.abs(A.x-.5)/(o?.405:.383),(A.y-y)/Math.max(.128,e.bottom-y-.022),(y-A.y)/Math.max(.128,y-e.top-.018))}return S.height=E,S.ids=r.map(T=>T.i),S}function B0(e,t){let r=Math.hypot(t.tx-e.tx,t.tz-e.tz);return Math.min(.89,.39+.028*r+.145*Math.abs(e.angle-t.angle)+.16*Math.abs(Math.log(t.height/e.height)))}function Td(e,t,r){let i=Math.max(0,Math.min(1,r)),n=Math.hypot(t.tx-e.tx,t.tz-e.tz),a=4*i*(1-i)*Math.min(1,n/7.7);return{pitch:xr(e.pitch,t.pitch,i)+.115*a,angle:xr(e.angle,t.angle,i),depth:xr(e.depth,t.depth,i)+1.45*a,ratio:t.ratio,height:e.height*Math.pow(t.height/e.height,i)*(1+.169*a),blend:xr(e.blend,t.blend,i)-.13*a,tx:xr(e.tx,t.tx,i),ty:xr(e.ty,t.ty,i),tz:xr(e.tz,t.tz,i),offset:xr(e.offset,t.offset,i)}}function H0(e,t,r){let i=1-(1-r)**2.03;return{pitch:xr(e.pitch,t.pitch,r),angle:xr(e.angle,t.angle,r),depth:t.depth+(e.depth-t.depth)*(1-r)**1.53,ratio:e.ratio,height:e.height*Math.pow(t.height/e.height,r),blend:xr(e.blend,t.blend,r),tx:xr(e.tx,t.tx,i),ty:xr(e.ty,t.ty,i),tz:xr(e.tz,t.tz,i),offset:xr(e.offset,t.offset,r)}}var WM=[[1185838,7891332,16427688],[332072,479339,4700339],[133148,729414,3691380]];function jM(e,t){let r=WM[t],i={top:{value:new Ne(r[0])},middle:{value:new Ne(r[1])},rim:{value:new Ne(r[2])},time:{value:0},storm:{value:0},slope:{value:.68},power:{value:t===0?1:t===1?0:2}},n=new er({side:vr,depthWrite:!1,uniforms:i,vertexShader:`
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
      }`}),a=new Pt(new Bl(61,40,22),n);return a.renderOrder=-100,e.add(a),(s,o,l=0)=>{n.uniforms.time.value=s,n.uniforms.slope.value=o,n.uniforms.storm.value=l}}function qM(e,t){let r=it(e),i=xt(r),n=rr(183),{block:a,roof:s,drum:o}=i,l=t===2;for(let c=0;c<3;c++){let h=(l?[-10.43,-17.95,-28.52]:[-20.53,-25.92,-35.71])[c],p=l?[1.47,4.05,7.76]:[.75,2.72,4.65],f=c===2?1449275:c?1580599:l?1451580:1388868;a(0,-4.6,h,65,4.02,3.04,1513521);for(let x=-27;x<27;){let v=.82+n()*(.745+c*.39),g=h-n()*1.24,m=(.7+n()*.82)*p[c],u=kt(f,.73+n()*.61),_=l&&c>0&&n()>.53,d=1/(1+c*.2);if(a(x,-.69,g,v,m+.63,v*.78,u),l){a(x,m-.17,g,v*1.03,.127,v*.83,3752025);let M=_?m*.29:.24+n()*.42;if(a(x,m-.05,g,v*.71,M,v*.62,u),_){a(x,m+M-.08,g,v*.45,.47,v*.36,u),o(x,m+M+.35,g,.068,.86,5067623,5,.019),o(x,m+M+1.2,g,.052,.067,16738871,6,.03,!0);for(let b of[-1,1])a(x+b*v*.296,m-.01,g+v*.316,.04,M*.91,.036,16749906,0,!0)}}else s(x,m-.09,g,v+.11,.47,v*.85,v*.53,.091,2183786),c&&n()>.51&&o(x,m+.23,g,.19,.8,2314857,6,0);let y=Math.max(1,Math.floor(m/.39));for(let M of[0,1,-1]){if(!c&&M)continue;let b=(S,E,T,w,C,R,A=!1)=>{let L=M?x+M*(v*.501+T):x+S,U=M?g+S*.78:g+v*.391+T;a(L,E,U,M?.035:w,C,M?w*.74:.038,R,0,A)};for(let S=-1;S<=1;S++){let E=S*v*.255;b(E,.03,.015,v*.18,m-.18,989486);for(let T=0;T<y;T++)n()<(l?.62:.4)||b(E,.076+T*(m-.15)/y,.045,l?.099:.133,l?.088:.172,l&&n()>.23?7978205:n()>.33?16492650:16767620,!0);_&&S&&b(E+.126*v,.06,.032,.033,m-.2,7360595)}}x+=v+.12+n()*.42}}i.flush(!1),r.traverse(c=>{c.isMesh&&(c.material=c.material.clone(),c.material.fog=!1,c.material.isMeshBasicMaterial&&c.material.color.set(l?7508924:13411211))})}function V0(e,t,r){let i=it(e),n=jM(i,t);return t>0&&qM(i,t),n}function G0(e){let t=it(e.body,0,.736,.52);e.body.userData.seat=e.i,t.name="quest-map";let r=xt(t);r.block(0,-.203,0,.856,.418,.035,16764803);for(let l of[-.348,-.18,.064,.2]){let c=l<0?.073:-.15;r.tri([[l,c,.02],[l+.07,c+.103,.023],[l+.156,c,.026]],l>0?5011022:10384462)}r.block(.327,.089,.056,.052,.035,.023,11351600);for(let l of[-1,1])r.drum(l*.429,-.247,0,.041,.506,16767889,9),r.drum(l*.429,-.192,0,.046,.034,9517097,9),r.drum(l*.429,.168,0,.046,.034,9517097,9),r.block(0,.172*l,.024,.8,.012,.013,11430972);for(let l=0;l<11;l++){let c=-.35+l*.067,h=.074*Math.sin(l*.91);r.block(c,h,.034,.042,.024,.014,8861995)}r.block(.31,.012,.03,.075,.081,.025,6505536);for(let l of[-1,1])r.block(.31+.039*l,.07,.03,.034,.074,.034,6898232);r.flush(!1);let i=it(e.body);i.name="quest-torch";let n=xt(i);n.drum(0,-.165,0,.034,.63,6897706,8),n.drum(0,.22,0,.05,.041,14921045,8),n.drum(0,.34,0,.096,.116,11036990,8,.133),n.drum(0,.431,0,.124,.03,16764519,8,.166),n.flush(!1);let a=it(i,0,.46,0),s=xt(a);s.drum(0,0,0,.113,.122,16751650,6,.142,!0),s.drum(0,.122,0,.14,.233,16760115,6,.024,!0),s.drum(.014,.04,.074,.078,.217,16774576,6,.009,!0),s.flush(!1);let o=Vt(a,0,.17,0,1.64,16753717,.66);for(let l of[t,i])for(let c of l.children)c.isMesh&&(c.userData.beamBlocker=!0);return t.visible=i.visible=!1,(l,c,h,p,f,x)=>{let v=h===Math.floor((p-1)*.5);if(t.visible=c>.01&&v,i.visible=c>.01&&!v&&(h===0||h===p-1),!i.visible&&!t.visible)return;let g=h<p/2?-1:1,m=v?[e.left,e.right]:[g<0?e.left:e.right];for(let u of m)u.rotation.z=Rt(u.rotation.z,v?0:g*(.65+x*.1),c),u.rotation.x=Rt(u.rotation.x,-1.32-x*.18+f*.69,c);e.head.rotation.x+=c*(.14+f*.17-x*.17),v?(t.scale.setScalar(c),t.rotation.x=-.22+.018*Math.cos(l*1.4)-f*.23,t.position.y=.64+.077*x-.194*f):(i.position.set(g*(.61+.038*x),.749+x*.06-.206*f,.34-.101*f),i.rotation.z=-g*(.195+.263*f),i.scale.setScalar(c),a.scale.y=(.91+.107*Math.cos(l*11.25+h))*(1-f),a.visible=f<.985,a.rotation.z=.109*Math.sin(l*5.53+h),o.material.opacity=(.73+.067*Math.cos(l*8.8))*(1-f))}}function XM(e,{period:t,offset:r,on:i,dusk:n,idle:a}){let s=(e+r)%t;return a+(1-a)*je(s/n)*(1-je((s-i)/n))}function Ed(e,t){let r=it(e),i=xt(r),n=[],a=rr(t);function s(l,c,h,p,f,x,v,g=0,m=!1){let u=10.7+a()*12.5,_={period:u,offset:a()*u,on:u*(.57+a()*.25),dusk:.78+a()*.85,idle:m?1:.009+a()*.016,last:-1};n.push(_),i.block(l,c,h,p,f,x,v,g,!0)}function o(){i.flush(!1);let l=r.children[0].geometry.getAttribute("color"),c=l.array.slice(),h=c.length/n.length;return p=>{let f=!1;for(let x=0;x<n.length;x++){let v=n[x],g=XM(p,v);if(Math.abs(v.last-g)<.0016)continue;let m=h*x;for(let u=m;u<m+h;u+=3)l.array[u]=.0028+c[u]*g,l.array[u+1]=.0051+c[u+1]*g,l.array[u+2]=.016+c[u+2]*g;f=!0,v.last=g}f&&(l.needsUpdate=!0)}}return{add:s,finish:o}}var q0=11098935,Tr=15181137,ZM=1658214,YM=2329479,KM=16755782,bi=14333829,_s=1581369,$0=[12876883,13471837,10506832,12230789,9987429,13204575,13282705];function W0(e,t,r,i,n,a,s,o,l=0){let{block:c,roof:h,drum:p}=e;c(r,i,n,a,s,a*.69,o);let f=n+a*.345;c(r,i+s-.28,n,a+.13,.11,a*.69+.1,bi),c(r,i+s-.15,n,a+.21,.18,a*.69+.23,_s),h(r,i+s,n,a+.32,.64,a*.69+.29,a*.61,.13,l%3===0?YM:8404786),c(r,i+s+.59,n,a*.65,.11,.16,Tr);let x=Math.max(2,Math.floor(a/.62)),v=a/x,g=Math.max(1,Math.floor((s-.16)/1.03));for(let m=0;m<g;m++){let u=i+.31+(s-.15)*m/g;for(let _=0;_<x;_++){let d=r-a*.5+(_+.5)*v;c(d,u,f+.018,v*.57,.62,.056,_s),(m+2*_+l)%5!==0&&(t.add(d,u+.045,f+.052,v*.4,.51,.034,(_+m)%2===0?16758619:16765828,0,m===0&&_===1),c(d,u,f+.082,.032,.61,.025,5451561)),c(d,u-.093,f+.084,v*.72,.12,.14,bi),_%2&&m===g-1&&ms(e,d,u+.46,f+.06,v*.235,.06,.1,bi,7)}}l%2&&c(r+a*.32,i+s+.12,n,.33,.73,.42,10376249)}function JM(e,t,r,i){let{block:n,drum:a,beam:s}=t,o=1.2,l=-7.78,c=(v,g,m,u)=>{a(v,g,m,u*.92,.93*u,14396787,16),a(v,g+u*.91,m,u*1.03,.13,Tr,16);let _=[[0,1],[.23,.98],[.54,.81],[.73,.55],[.89,.18]];for(let d=0;d<_.length-1;d++){let[y,M]=_[d],[b,S]=_[d+1];a(v,g+u+.06+y*u,m,M*u,(b-y)*u,2128773,16,S*u);for(let E=0;E<16;E+=2){let T=(w,C)=>[v+Math.cos(Ct*E/16)*u*C,g+u+.065+w*u,m+Math.sin(Ct*E/16)*u*C];s(T(y,M),T(b,S),.023,14987367)}}a(v,g+1.88*u,m,.175*u,.21,Tr,8,.1*u),a(v,g+1.96*u,m,.061,.39,Tr,6,.02);for(let d=0;d<12;d++){let y=d*Ct/12,M=u*.92*Math.sin(y),b=u*.92*Math.cos(y);n(v+M,g+.16,m+b,u*.16,u*.46,.042,16761449,y,!0)}};n(o,.24,l,5.2,2.63,3.25,14855538),n(o,2.79,l,5.38,.21,3.47,Tr);for(let v=-3;v<=3;v++){let g=o+v*.712;n(g,.36,l+1.65,.53,1.94,.11,2701132),r.add(g,.56,l+1.72,.287,1.38,.08,v%2?16758886:16765580,0,v===0),n(g,1.41,l+1.772,.295,.04,.02,7817290),n(g+.32,.32,l+1.87,.112,2.24,.25,16179106),ms(t,g,2.08,l+1.79,.268,.074,.28,bi,9)}c(o,2.96,l,1.6),c(o-1.99,2.91,l-.06,.777),c(o+1.92,2.91,l-.09,.769);let h=-2.66,p=-7.65;n(h,.21,p,1.51,5.42,1.59,11298129);for(let v of[-1,1])n(h+v*.69,.32,p+.79,.17,4.43,.16,bi);for(let v=0;v<4;v++)n(h,.98+v*.78,p+.8,.24,.49,.063,_s),r.add(h,.99+v*.78,p+.84,.108,.43,.024,KM,0,v===3);n(h,4.33,p,1.7,.21,1.73,bi),n(h,4.54,p,1.51,1.17,1.69,ZM);for(let v of[-1,1])for(let g=-1;g<2;g++)n(h+g*.61,4.58,p+v*.79,.116,1.17,.162,bi);n(h,5.61,p,1.66,.16,1.85,bi),t.roof(h,5.77,p,2.04,1.52,2.15,.087,.087,1143413),a(h,7.26,p,.035,.44,Tr,6);let f=it(e,h,5.5,p+.7),x=xt(f);x.drum(0,-.58,0,.298,.115,Tr,12,.28),x.drum(0,-.48,0,.267,.39,16760152,12,.135),x.drum(0,-.65,0,.075,.12,16764261,6),x.flush(),i.push((v,g)=>f.rotation.z=Math.sin(v*9)*g*.46)}function j0(e,t,r=!1){let{block:i}=e,n=r?11569775:14199160,a=r?.42:.13,s=r?10:7;for(let o=-s;o<=s;o++){let l=o*.215,c=a+Math.cos(o*Ht/(s*2+1))*(r?.522:.33);i(l,c-.34,t,.226,.34,1.32,kt(n,o%2?.96:.89));for(let h of[-1,1])i(l,c-.09,t+h*.6,.223,.146,.225,bi),!(!r&&Math.abs(o)>5)&&(o%2||i(l,c+.053,t+h*.6,.112,.33,.097,12290907),i(l,c+.367,t+h*.6,.217,.093,.155,Tr))}}function QM(e,t){let r=it(e,-.15,-.47,4.71),i=xt(r);for(let n=-8;n<=8;n++){let a=Math.abs(n)/8,s=Math.sin(n*.31)*.09;i.block(s,.11*a,0+n*.201,.87-.61*a*a,.19+.18*a**4,.21,_s);for(let o of[-1,1])i.block(s+o*(.397-.298*a*a),.19+.11*a+.18*a**4,n*.201,.07,.097,.205,Tr)}i.block(0,.26,0,.62,.099,.6,10237760),i.beam([-.24,.28,-.5],[.33,1,-.5],.039,Tr),i.beam([.34,1,-.5],[.36,-.19,1],.034,q0),i.beam([.05,.24,1.58],[.18,.83,1.71],.046,Tr),i.beam([.05,.24,-1.58],[-.18,.92,-1.71],.052,Tr),Hn(r,i,0,.32,-.89,.53,16762218,!0),i.flush(),t.push(n=>{r.rotation.y=.143+Math.cos(n*.29)*.074,r.rotation.z=.044*Math.sin(n*.89),r.position.y=-.53+.046*Math.sin(n*1.43),r.position.z=4.81+.37*Math.cos(n*.41)})}function e4(e,t,r,i,n,a){let s=[14189366,2918301,10046557,3507828,9716298,2396297,13994056,5596067][a],o=it(e,r,.124,i-.47);o.rotation.y=-n*.87;let l=xt(o);l.block(0,.03,-.27,1.76,2.01,.56,9326903),l.block(0,.14,.04,1.54,1.71,.06,5713206),l.block(0,.49,.074,1.45,1.17,.039,16758602,0,!0);for(let f=-2;f<=2;f++)l.block(.263*f,.39,.124,.055,1.39,.079,_s);for(let f=0;f<4;f++)l.block(0,.41+.29*f,.113,1.44,.043,.07,q0);for(let f of[-1,1])l.block(f*.83,.04,.12,.117,1.97,.18,5647409);l.block(0,.18,.29,1.84,.54,.59,7026480),l.block(0,.67,.36,1.96,.11,.72,bi);for(let f=-3;f<=3;f++){let x=f%2?s:16764816;l.block(f*.296,1.91,.28,.296,.086,1.33,x,[.34,0,0]),l.block(f*.296,1.54,.89,.298,.25,.093,x),l.stone(f*.22,.87,.42,.125,.128,.13,15897385,f)}for(let f of[-1,0,1]){let x=f*.426;a%4===1?(l.block(x,.75,.51,.379,.118,.34,9521220),l.block(x,.875,.52,.334,.129,.31,15978644),l.block(x,.998,.5,.355,.09,.355,3552333)):a%4===2?(l.drum(x,.789,.417,.14,.209,10044458,6,.172),l.stone(x,.971,.4,.153,.21,.141,4626798,f),l.stone(x+.055,1.087,.415,.075,.111,.091,15716699,f)):a%4===3&&(l.block(x,.792,.411,.272,.31,.25,11826492),l.block(x,.8,.54,.055,.31,.019,16765044))}l.flush();let c=it(o,0,1.81,.178),h=xt(c);for(let f=0;f<9;f++)h.block(0,-.121*(f+1),0,1.51,.108,.053,f%2?9064505:5779770);for(let f of[-1,1])h.block(f*.54,-1.04,.067,.09,.97,.08,Tr);h.block(0,-.68,.08,1.54,.113,.08,15381094),h.block(0,-.69,.159,.221,.266,.06,15313987),h.block(0,-.685,.194,.071,.115,.023,4993076),h.flush(!1);let p=Vt(o,0,1.22,.39,2.6,16757592,.46);return f=>{c.scale.y=Math.max(.011,f),p.material.opacity=.44*(1-f)}}function X0(e,t,r){let i=xt(e),n=rr(293),a=[],s=ps(e,405575,1277569,16759371,-.54,-14,!1,!0),o=t?4.77:6.74,{block:l,beam:c}=i,h=it(e,0,.135,-1.03);h.scale.set(1,.61,.766);let p=xt(h),f=Ed(h,248),x=Ed(e,895);JM(h,p,f,a);for(let g of[-1,1]){for(let _=0;_<7;_++){let d=g*(4.56+_*2.31),y=-7.44-n()*1.27;W0(p,f,d,.21,y,2.26,1.94+n()*2.82,$0[(_+(g>0?1:3))%7],_+3)}p.block(g*9,-1,-7.38,18,1.22,3.8,5388106);for(let _=0;_<23;_++)p.block(g*(.4+_*.81),-.49,-5.45,.79,.75,.31,_%2?7889240:9990753),_%3===0&&Hn(h,p,g*(.4+_*.81),.24,-5.45,.72,16757581);for(let _=0;_<10;_++){let d=g*(o+1.55+.23*Math.sin(_)),y=-4.58+_*2.19,M=2+n()*.54;W0(i,x,d,.09,y,M,1.88+n()*2.06,$0[(_+(g>0?5:2))%7],_+2)}let m=1.135,u=o+1.55;l(g*(m+u)*.5,-1.3,4.33,u-m,1.38,17.6,7689050);for(let _=0;_<36;_++){let d=-4.17+_*.495,y=g*1.23;l(y,-.36,d,.23,.54,.495,_%2?bi:12423788);for(let M=0;M<9;M++){let b=1.67+.6*M;if(b>u-.25)continue;let S=b<o-.32;l(b*g,.074,d,.598,.052,.49,kt(S?4351095:6569289,.75+.39*n())),M===0&&l(b*g,.129,d,.058,.01,.49,12682825),M===4&&_%2===0&&l(b*g,.13,d,.12,.01,.12,13474402,.78)}_%6===1&&(i.drum(y,-.81,d,.086,1.21,_s,8),i.drum(y,.31,d,.1,.083,Tr,8))}}a.push(f.finish(),x.finish()),p.flush(),j0(i,-3.82,!0),j0(i,r.length<7?2.24:1.42),QM(e,a);for(let g of[-1,1]){for(let m=0;m<4;m++){let u=g*(4.78+m*2.26);Vt(e,u,1.08,-5.52,2.9,16756810,.45)}for(let m=0;m<13;m++){let u=g*(o+.2),_=-3.2+m*1.13;i.drum(u,.12,_,.24,.34,11362120,7,.29);for(let d=0;d<5;d++)i.stone(u+(n()-.5)*.54,.54+n()*.29,_+(n()-.5)*.52,.22,.24,.18,d%2?5150310:3636572,d)}}let v=r.map(({x:g,z:m,side:u},_)=>{let d=u*(t?4.42:5.98),y=e4(e,i,d,m,u,_);ir(e,d-u*.95,.161,m,3.1,2.71,16750142,.55);let M=g-u*(t?.79:1.18),b=m-.51,S=it(e,M,.11,b),E=xt(S);E.drum(0,0,0,.055,1.51,4271153,6),E.beam([0,1.51,0],[-u*.41,1.51,0],.041,Tr),E.flush(!1);let T=it(S,-u*.31,1.5,0),w=xt(T);w.drum(0,-.623,0,.165,.082,8474928,8),w.drum(0,-.546,0,.194,.331,_%2?16760153:16750918,8,.2,!0),w.drum(0,-.212,0,.16,.055,Tr,8),w.drum(0,-.16,0,.026,.16,Tr);for(let U=0;U<3;U++)w.drum(0,-.51+U*.124,0,.202,.018,13327134,8);w.drum(0,-.695,0,.032,.098,9317422,6),w.flush();let C=Vt(T,0,-.36,.15,1.99,16756808,.42),R=ir(e,g,.155,m,3.28,3.82,16695139,.11),A=Vt(e,g,.78,m,2.72,7798753,0),L=0;return(U,I)=>{let F=I.focus===_&&I.state==="speak",D=I.gone.has(_),O=D&&I.history.includes(_),V=I.active===_&&["caught","miss"].includes(I.state),X=F?.68+.26*(1-je(I.age/1.3)):0;L=I.still||I.snapLights?X:Rt(L,X,1-Math.exp(-(F?32:12)*I.dt));let Q=L,ae=I.subjects.length&&!I.subjects.includes(_)?je((I.shot-.17)/.55):0;S.position.y=.11-ae*1.89,T.rotation.z=.112*Math.sin(U*1.8+1.1*_),C.material.opacity=D?.05:Math.min(1,(I.spoken.has(_)?.42:.24)+Q+.07*Math.sin(U*2+_)),C.scale.setScalar(1.5+Q*1.9),R.material.opacity=D?.09:.12+Q,A.material.opacity=F?Q*.44:0,y(O?V?je((I.age-(I.fixed?.23:1.51))/.42):1:0)}});for(let g=0;g<19;g++){let m=g/18,u=(g+1)/18,_=E=>[(E-.5)*14,2.26+5.34*(E-.5)**2,-4.72-.2*Math.cos(E*Ct)];if(i.beam(_(m),_(u),.017,3680056),g%2!==1)continue;let[d,y,M]=_(m),b=it(e,d,y,M),S=xt(b);Hn(b,S,0,-.49,0,.76,16757590,!1),S.flush(!1),a.push(E=>b.rotation.z=.133*Math.sin(E*1.59+g))}return i.flush(),{floor:()=>.149,step(g,m){s(g,0,m),a.forEach(u=>u(g,m.state==="speak"?1-je(m.age):0)),v.forEach(u=>u(g,m))}}}var lc=[6.08,26.76,52.55,75.22,96.15];function t4(e,t=!1){if(t)return{power:0,rumble:-1};let r=Math.floor(e/119),i=e-r*119,n=lc.length-1;for(;n>=0&&lc[n]>i;)n--;if(n<0)return{power:0,rumble:-1};let a=i-lc[n],s=r*lc.length+n;return{power:a>=1.37?0:je(a/.17)*(1-je((a-.17)/1.2))**2,age:a,event:s,rumble:a>.83&&a<1.58?s:-1}}function r4(e){let t=rr(1204),r=[0,1,2].map(i=>{let n=[],a=(h,p,f,x,v)=>{let g=[[h,p,f]];for(let m=0;m<x;m++){let u=g[g.length-1];g.push([u[0]+(t()-.5)*v+.097,u[1]-.27-.36*t(),u[2]+t()*.072]),n.push(...u,...g[g.length-1])}return g},s=a(0,8,0,16,1.22);for(let h of[4,8,11])a(...s[h],4,1.54);let o=new tr;o.setAttribute("position",new Bt(n,3));let l=new zl({color:12970751,transparent:!0,opacity:0,depthWrite:!1,blending:$r,fog:!1}),c=new Qh(o,l);return c.position.set([1.73,-3.76,.06][i],.05,-9.07),e.add(c),c});return i=>{r.forEach((n,a)=>{n.visible=i.power>.01&&i.event%3===a,n.visible&&(n.material.opacity=i.power*.84*(1-je((i.age-.23)/.35)))})}}function i4(e,t,r,i,n,a){let l=[],c=[],h=[],p=it(e,t,i,r),f=new Ne(15058069),x=new Ne(n),v=new tr;for(let u=0;u<=5;u++)for(let _=0;_<=11;_++){let d=_/11,y=u/5;l.push(0,0,0);let M=_<1||_===3||_===4&&u===2?f:x;if(c.push(M.r,M.g,M.b),_&&u){let b=u*12+_,S=b-1,E=S-11-1,T=E+1;h.push(b,S,E,b,E,T)}}v.setIndex(h);let g=new Bt(l,3);g.setUsage(on),v.setAttribute("position",g),v.setAttribute("color",new Bt(c,3));let m=new Pt(v,new mo({side:Zt,vertexColors:!0,flatShading:!0}));return m.frustumCulled=!1,p.add(m),u=>{let _=.54+.22*Math.sin(.93*u+a)+.19*Math.sin(1.85*u-.4*a);for(let d=0;d<=5;d++)for(let y=0;y<=11;y++){let M=y/11,b=d/5,S=1.47-.32*Math.sin(Math.PI*b),E=6.9*M-4.9*u+.33*b+a+.86*Math.sin(1.1*u);g.setXYZ(d*12+y,-M*(S-.079*Math.sin(E)-.04*b),-.633*b-.23*M*(.98-_)+M*.066*Math.cos(E),M*(.07+Math.sin(E)*.23+_*Math.cos(E*1.42)*.049))}g.needsUpdate=!0,v.computeVertexNormals()}}function Z0(e,t,r){let i=[];for(let n of[-1,1]){let a=n*(r+1.04),s=-4.16+(n>0?.26:.05),o=n>0?2.72:2.51;t.drum(a,.14,s,.101,.29,1057075,8),t.drum(a,.41,s,.032,o-.29,11637090,7,.023),t.drum(a,o+.08,s,.063,.096,16767866,7,.039,!0),i.push(i4(e,a,s,o,n>0?14242109:13519422,n*3.66))}return n=>i.forEach(a=>a(n))}function n4(e,t){let r=rr(1326),i=t?910:1420,n=t?19:33,a=Array.from({length:i},()=>[(r()-.5)*n,r()*26-12.26,r()*13.4,8.1+3.7*r(),.082+r()*.257,r()]),s=new tr,o=new Qt(new Float32Array(i*6),3).setUsage(on);s.setAttribute("position",o);let l=[];for(let p of a){let f=.11+.69*p[5];l.push(f*.31,f*.49,f*.7,f*.07,f*.11,f*.19)}s.setAttribute("color",new Bt(l,3));let c=new zl({vertexColors:!0,transparent:!0,opacity:.54,blending:$r,fog:!1,depthWrite:!1}),h=new Qh(s,c);return h.frustumCulled=!1,h.renderOrder=5,e.add(h),(p,f,x)=>{if(h.visible=!f.still,!h.visible)return;let v=.24+.063*Math.sin(p*.91)+.031*Math.cos(p*.43);for(let g=0;g<i;g++){let[m,u,_,d,y]=a[g],M=(_+p*d)%13.4,b=12.64-M,S=m-v*(M-7),E=u+M*.047;o.setXYZ(g*2,S,b,E),o.setXYZ(g*2+1,S+v*y,b+y,E-.047*y)}o.needsUpdate=!0,c.opacity=(.53+x.power*.14)*(1-.34*f.shot)}}function Y0(e,t){let r=n4(e,t),i=r4(e),n=null,a=-1;return(s,o)=>{n===null&&(n=s);let l=t4(s-n,o.still);return r(s,o,l),i(l),l.rumble>=0&&l.rumble!==a&&(a=l.rumble,o.onThunder?.()),l.power}}var Dr=1515573,pa=3359573,uc=9978426,un=13469516;var ys=16762216,K0=12749918,Q0=.001,e1=.156,hc=Q0+e1,Cd=1.27,Rd=-4.65,t1=.36,r1=47,Ld=.177;function a4(e,t,r,i,n){let a=r*i,s=a+r*1.09,o=Hn(e,t,s,hc,n,.87,ys,!0,!0),l=ir(e,o.position.x,hc+.006,o.position.z,3.18,3.18,16756050,.43),c={left:Math.max(-.5,(a-Cd-s)/l.scale.x),right:Math.min(.5,(a+Cd-s)/l.scale.x),low:Math.max(-.5,(n-Rd-(r1-1)*t1-Ld)/l.scale.y),high:Math.min(.5,(n-Rd+Ld)/l.scale.y)},h=l.geometry=l.geometry.clone(),{position:p,uv:f}=h.attributes;for(let x=0;x<p.count;x++){let v=p.getX(x)<0?c.left:c.right,g=p.getY(x)<0?c.low:c.high;p.setXY(x,v,g),f.setXY(x,v+.5,g+.5)}l.userData.deckClip=c}function J0(e,t,r,i=1){let{beam:n,block:a}=e;for(let o of[-1,1]){let l=t+1.06*o;n([l,.27,r],[t+.31*o,3.05,r],.14,12278070,!1,!0),n([l,.27,r-.7],[t+.31*o,3.05,r-.7],.14,12278070,!1,!0),n([t-.9,.8,r],[t+.42,2.64,r],.055,pa)}a(t,3,r-.36,1.95,.18,1.46,Dr),a(t-.64*i,3.18,r-.41,.61,.74,1.1,10240303),a(t-.64*i,3.37,r+.17,.37,.35,.05,16758602,0,!0);let s=(o,l=0)=>[t+i*(o*5.41-.62),3.38+o*2.4+l,r];for(let o of[0,.36])n(s(0,o),s(1,o),.071,un,!1,!0);for(let o=0;o<11;o++)n(s(o/11,o%2?.36:0),s((o+1)/11,o%2?0:.36),.046,uc);n(s(.08,.33),[t,5.6,r],.091,uc),n([t,5.6,r],s(.9,.38),.018,Dr),n(s(.98,.25),[t+i*4.68,4.1,r],.018,Dr),a(t+i*4.68,3.86,r,.19,.27,.16,un)}function s4(e,t){let{drum:n,block:a,beam:s}=t;n(-1.18,0,-6.23,1.7,.36,pa,14),n(-1.18,.36,-6.23,1.32,.52,7693157,12,1.22);for(let v=0;v<4;v++){let g=1.13-v*.102;n(-1.18,.88+v*.86,-6.23,g,.86,v%2?11877171:13686483,14,g-.1);let m=.91+v*.86;for(let u of[.05,1.28,-1.27]){let _=-1.18+g*Math.sin(u),d=-6.23+g*Math.cos(u);a(_,m+.18,d,.18,.45,.064,Dr,u),a(_+.04*Math.sin(u),m+.23,d+.04*Math.cos(u),.095,.31,.03,ys,u,!0)}}n(-1.18,4.32,-6.23,.77,.26,Dr,14,1.27),n(-1.18,4.58,-6.23,1.27,.09,14787412,14),n(-1.18,4.67,-6.23,.768,.89,15308343,16,.768,!0);for(let v=0;v<14;v++){let g=Ct*v/14,m=Ct*(v+1)/14,u=(_,d,y)=>[-1.18+y*Math.sin(_),d,-6.23+y*Math.cos(_)];s(u(g,4.88,1.13),u(m,4.88,1.13),.018,Dr),s(u(g,4.64,1.13),u(g,4.88,1.13),.023,Dr),v%2||s(u(g,4.68,.79),u(g,5.63,.79),.063,Dr)}n(-1.18,5.55,-6.23,1.06,.16,Dr,14),n(-1.18,5.71,-6.23,1.07,.82,uc,14,.16),n(-1.18,6.48,-6.23,.091,.4,un,7,.03);let o=it(e,-1.18,5.135,-6.23),l=it(o,0,0,.969),c=xt(l);c.block(0,-.247,-.085,.644,.49,.335,pa),c.block(0,-.216,.094,.526,.43,.047,un),c.block(0,-.164,.13,.432,.328,.029,16775116,0,!0),c.flush(!1);let h=it(l,0,0,.15),p=Vt(h,0,0,.017,3.83,16767124,.96),f=Tt(),x=Tt();return{source:f,halo:p,aim(v){e.worldToLocal(x.copy(v)),o.rotation.y=Math.atan2(x.x- -1.18,x.z- -6.23);let g=Math.hypot(x.x- -1.18,x.z- -6.23)-l.position.z;return l.rotation.x=Math.atan2(o.position.y-x.y,g),h.getWorldPosition(f),f}}}function Ad(e,t,r,i,n,a){let{block:s,roof:o,beam:l}=e;s(t,0,r,i,n,2.75,a);for(let c=-2;c<=2;c++){let h=t+c*.17*i;s(h,.09,r+1.38,.058,n*.91,.096,7943983),s(h+.03,n+.03,r+.84,.039,.47,1.35,5465210,[.53,0,0])}s(t,.24,r+1.53,i+.12,.16,.17,7816515),s(t,.15,r+1.38,i+.07,.27,.14,pa),s(t,n-.2,r,i+.05,.21,2.83,Dr);for(let c=0;c<5;c++){let h=t+(c-2)*i*.19;s(h,.59,r+1.422,i*.138,n-.97,.094,Dr),c%3!==0&&(s(h,.73,r+1.478,i*.094,n-1.24,.039,ys,0,!0),s(h,n*.52,r+1.517,i*.097,.082,.037,pa))}o(t,n,r,i+.31,.85,3.19,i+.29,.21,3621979),s(t,n+.81,r,i+.43,.12,.26,un);for(let c=0;c<8;c++){let h=t+i*(c-3.5)/8;l([h,n,r+1.59],[h,n+.83,r+.11],.026,pa)}s(t+.23*i,n+.39,r-.2,.36,.94,.41,6895928)}function o4(e,t,r){let i=it(e,t,-.61,r),n=xt(i);for(let a=-7;a<=7;a++){let s=Math.abs(a)/7,o=1.59-s**3*.89;n.block(0,0,.296*a,o,.43+.28*s,.302,Dr),n.block(0,.4+.28*s,.296*a,o,.12,.304,11817520),n.block(0,.52+.28*s,.296*a,o,.07,.304,13276506)}return n.block(0,.54,0,1.23,.76,1.46,8933444),n.block(0,.87,0,1.25,.31,1.48,ys,0,!0),n.block(0,1.19,0,1.43,.17,1.71,pa),n.block(.12,1.35,-.18,.43,.45,.47,11875636),n.beam([0,.64,1.06],[0,2.3,1.06],.039,13737570),n.beam([0,2.21,1.08],[0,.79,-1.83],.014,Dr),Hn(i,n,0,1.95,1.08,.44,ys,!1),n.flush(),a=>{i.rotation.y=-.46+Math.cos(a*.32)*.046,i.rotation.z=Math.sin(a*1.42)*.043,i.position.y=-.62+.049*Math.sin(a*1.84)}}function cc(e,t,r,i,n){e.block(t,r,i,n,n,n,10048306);for(let a of[-1,1])e.block(t+a*n*.41,r,i+n*.52,.081,n,.07,13079383),e.block(t,r+n*(.5+.39*a),i+n*.52,n,.089,.07,13603412);e.beam([t-n*.34,r+.07,i+n*.54],[t+n*.34,r+n-.07,i+n*.54],.071,15510883,!1,!0);for(let a=-1;a<2;a++)e.block(t+a*n*.33,r+n,i,n*.302,.023,n*.98,11892040)}function l4(e,t,r,i){let n=t.x-e.x,a=t.y-e.y,s=Math.hypot(n,a);if(s<1)return 1;let o=1;for(let{i:l,vacant:c,cover:h}of r){if(!h||c||l===i)continue;let p=(h.left+h.right)/2-e.x,f=h.bottom-h.top,x=(h.right-h.left)*.46;for(let v of[.32,.66]){let g=h.top+f*v-e.y,m=(n*p+a*g)/s;if(m<0||m>s+x)continue;let u=Math.abs(n*g-a*p)/s,_=1-je((u/x-.82)/.69),d=Math.max(.045,(m-x)/s);o=Math.min(o,1-_*(1-d))}}return o}function c4(e,t){let r=new ca(.12,1.45,1,26,1,!0),i=new er({transparent:!0,depthWrite:!1,side:Zt,blending:$r,uniforms:{power:{value:.35}},vertexShader:`varying vec2 st;varying vec3 slope;void main(){
    slope=normalMatrix*normal;st=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }`,fragmentShader:`uniform float power;varying vec2 st;varying vec3 slope;void main(){
  float path=abs(normalize(slope).z);
  float a=(.084+.31*pow(st.y,1.92))*smoothstep(.14,.85,path)*smoothstep(.0,.25,st.y);
  gl_FragColor=vec4(.99,.85,.565,a*power);
  }`}),n=new Pt(r,i),a=Tt(0,1,0);return e.add(n),(s,o)=>{let l=t.clone().sub(s);n.quaternion.setFromUnitVectors(a,l.clone().normalize()),n.scale.set(.57,l.length(),.57),n.position.copy(s).lerp(t,.5),i.uniforms.power.value=o,n.visible=o>.001}}function i1(e,t,r){let i=rr(901),n=xt(e),a=ps(e,464171,2711685,16756582,-.56,-13.5,!0),s=Y0(e,t),o=t?2.89:4.69,{beam:l,block:c,drum:h}=n,p=it(e),f=xt(p),x=Z0(p,f,o);f.flush(),p.traverse(Bn),c(0,-1,-6.8,36,1.15,4.44,1976634),c(0,.09,-6.8,36,.18,4.56,3293261);for(let S=0;S<45;S++)c(S*.8-17.6,0,-4.52,.49,.23,.18,S%2?un:Dr);let v=it(e,0,.08,-1.91);v.scale.set(1,.798,.652);let g=xt(v),m=s4(v,g);Ad(g,1.96,-6.78,3.78,1.99,uc),Ad(g,-5.51,-6.86,4.44,2.25,6374231),Ad(g,10.08,-7.47,4.8,1.75,5325139),J0(g,6,-6.46,-1),J0(g,-9.36,-6.4,1);for(let S=-7;S<=7;S++){let E=S*1.77;S%3===0&&Hn(v,g,E,(.27-v.position.y)/v.scale.y,-4.69,.81,16763494,!0,!0),Math.abs(S)>3&&(cc(g,E,.269,-5.05,.81),S%3===0&&cc(g,E,1.08,-5.05,.71))}g.flush();let u=[];for(let S of[-1,1]){c(S*o,-.254,3.62,2.47,.29,16.95,4074293);for(let E=0;E<r1;E++){let T=Rd+t1*E;c(S*o,Q0,T,2*Cd,e1,Ld*2,kt(E%2?7164512:8610134,.82+i()*.24));for(let w of[-1,1]){let C=S*o+w*1.11;c(C,.156,T,.028,.011,.041,un),E%5===1&&(h(C,-.9,T,.128,1.51,4730422,9),h(C,.44,T,.142,.097,12552791,9),h(C,.56,T,.133,.06,13146986,9))}if(E%5===1&&E<46){let w=S*(o+1.11),C=.459,R=[w,C-.26,T+.9];l([w,C,T],R,.029,K0),l(R,[w,C,T+1.8],.029,K0)}}for(let E=0;E<7;E++){let T=S*(o+1.62+i()*.45),w=1.4*E-1.45;E===3||E===4||(c(T,-.34,w,1.44,.46,1.35,7818040),cc(n,T,.13,w,.88),E===2&&cc(n,T,1.04,w,.64))}for(let E of[-3.7,3.32,9.31])a4(e,n,S,o,E);t||u.push(o4(e,8.9*S,2.25+S*1.3))}for(let S of[-2.79,9.37]){c(0,-.315,S,o*2,.36,1.48,5388354);let E=2*o-2.61,T=Math.round(E/.36);for(let w=0;w<T;w++)c((w-(T-1)/2)*E/T,.041,S,E/T-.009,.117,1.52,w%2?7492966:5588054);for(let w of[-1,1])for(let C=0;C<10;C++){let R=(C-4.5)*E/10;c(R,.167,S+w*.69,E/10,.048,.1,C%2?15643481:3880768)}}let _=r.map(S=>{let E=S.x-.89*S.side,T=S.z+.22;n.block(E,.16,T,.169,.24,.28,Dr);let w=it(e,E,.4,T),C=xt(w);return C.block(0,0,0,.14,.16,.24,ys,0,!0),C.flush(!1),Vt(w,0,.08,0,1.16,16763248,.5)});n.flush();let d=Tt(0,.38,1),y=c4(e,m.source),M=Vt(e,0,0,0,1.25,16762734,.17),b=ir(e,0,hc+.007,0,2.38,2.38,16764549,0);return{floor:()=>.188,step(S,E){let T=s(S,E);x(S),a(S,T,E),u.forEach(F=>F(S));let w=r[E.focus],C=w||{x:0,z:1},R=Tt(C.x,w?.188+(E.height||1.94):.38,C.z);d.lerp(R,E.still||E.snapLights?1:1-Math.exp(-6.6*E.dt));let A=1-je(E.age/1.27);m.aim(d);let L=Math.hypot(d.x-C.x,d.z-C.z),U=E.project?l4(E.project(m.source),E.project(d),E.cast,E.focus):1,I=(w?.41+A*.18:.13)*(1-E.shot*.38);if(y(d,I*(.26+.74*U)),E.cast)for(let F of E.cast){let D=F.head.material.userData.keyLight;if(D.w=0,F.i!==E.focus||F.vacant)continue;let O=m.source.clone().sub(R).normalize();D.set(O.x,O.y,O.z,(1-je(L/1.45))*(.82+.29*A))}return M.position.copy(d),M.material.opacity=w?(.1+A*.06)*(1-je(L/1.5)):0,m.halo.material.opacity=(.63+.066*Math.sin(S*1.22)+A*.12)*(1-E.shot*.54),b.position.set(d.x,hc+.007,d.z),b.material.opacity=E.focus<0?0:(.48+A*.24)*(1-je(L/.67)),_.forEach((F,D)=>{F.material.opacity=D===E.focus?.65:.05}),T}}}function n1(e){let t=it(e.right,0,-.427,.028),r=it(t),i=xt(r);i.block(0,-.087,.12,.148,.151,.52,3158335),i.block(0,.044,.166,.164,.125,.69,14082787),i.block(0,.072,.49,.142,.084,.134,5595770),i.block(0,.079,.57,.087,.072,.025,2303546),i.block(0,-.241,-.02,.118,.25,.151,6895149),i.block(0,-.153,.177,.063,.082,.11,un),i.block(0,.17,.426,.053,.036,.035,Dr),i.block(0,-.011,.055,.17,.061,.381,un),i.flush();for(let a of r.children)a.material=e.right.material;r.scale.setScalar(1.23),t.visible=!1;let n=it(r,0,.084,.61);return{wrist:t,hand:r,tip:n}}function a1(e,t){let r=[];function s(d){t.block(d,.464+1.02,-3.13,.195,.55,.076,3351347);for(let T of[.464+1.071,.464+1.49])t.block(d,T,-3.13+.046,.091,.046,.027,12880970);t.beam([d,.464+1.16,-3.13],[d,.464+1.35,-3.13+.3],.046,3351347),t.beam([d,.464+1.31,-3.13],[d,.464+1.35,-3.13+.3],.037,3351347),t.beam([d,.464+.94,-3.13+.19],[d,.464+1.73,-3.13+.378],.058,7880755,!1,!0),t.drum(d,.464+1.285,-3.13+.272,.096,.106,3351347,8),t.drum(d,.464+1.58,-3.13+.353,.085,.197,3351347,8,.161),t.drum(d,.464+1.636,-3.13+.354,.126,.046,12880970,8,.142),t.drum(d,.464+1.764,-3.13+.365,.162,.069,3351347,8,.176);for(let T=0;T<5;T++){let w=T*Ct/5,C=.133*Math.cos(w),R=.133*Math.sin(w);t.drum(d+C,.464+1.791,-3.13+.36+R,.026,.109,12880970,5,.011)}let b=1.809+.464,S=Vt(e,d,b+.239,-3.13+.418,2.52,16747301,.68),E=Vt(e,d,b+.03,-3.13+.246,2.94,16349212,.31);r.push({x:d,y:b,z:-3.13+.356,halo:S,light:E,seed:r.length*2.37,power:1})}let o=new tr,l=new Qt(new Float32Array(1080),3).setUsage(on),c=new Qt(new Float32Array(l.array.length),3).setUsage(on);o.setAttribute("position",l),o.setAttribute("color",c),o.setAttribute("normal",new Qt(new Float32Array(l.array.length),3));let h=new Pt(o,new ln({vertexColors:!0,side:Zt}));h.frustumCulled=!1,e.add(h);let p=new Ne(16732950),f=new Ne(16755995),x=new Ne(16766023),v=new Ne(16774318),g=0,m=(d,y,M,b)=>{l.setXYZ(g,d,y,M),c.setXYZ(g,b.r,b.g,b.b),g++};function u(d,y,M,b,S,E,T,w){for(let R=0;R<5;R++){let A=Ct*R/5,L=Ct*(R+1)/5,U=d+S*Math.sin(A),I=M+S*Math.cos(A),F=d+S*Math.sin(L),D=M+S*Math.cos(L),O=y+.32*b,V=E*.23;m(U,y,I,T),m(F,y,D,T),m(U+V,O,I,T),m(U+V,O,I,T),m(F,y,D,T),m(F+V,O,D,T),m(U+V,O,I,T),m(F+V,O,D,T),m(d+E,y+b,M-.031,w)}}function _(d,y){g=0;for(let M of r){let{x:b,y:S,z:E,seed:T}=M,w=y.still?1:je((y.age-.118)/.315);y.state==="lose"?M.power=1-w:y.still||y.dt===0?M.power=1-y.loss:M.power+=(1-M.power)*(1-Math.exp(-7*y.dt));let C=.082*Math.sin(d*9.22+T)+.064*Math.sin(d*14.7+.71*T),R=Math.sin(2.36*d+.37*E)*.071+.049*Math.sin(d*6.34+T),A=M.power*1.055,L=A*(.558+C+y.march*.081),U=A*.129;M.halo.material.opacity=M.power*(.72+C+y.march*.15),M.light.material.opacity=M.power*(.29+C*.39),!(A<.008)&&(u(b,S,E,L,U,A*(.084+R),p,f),u(b-U*.695,S,E+.018,L*(.67-.96*C),U*.56,A*(-.071+R),f,p),u(b+U*.792,S,E+.041,L*(.49+.81*C),U*.47,A*(.086+R),x,f),u(b,S+.013,E+U*.74,L*.682,U*.608,A*(.032+R*.61),v,x))}h.visible=g>0,o.setDrawRange(0,g),g&&(l.needsUpdate=!0,c.needsUpdate=!0)}return{sconce:s,update:_}}function s1(e,t,r){let i=new tr,n=new Float32Array(t*56*9),a=new Float32Array(n.length),s=new Qt(n,3).setUsage(on),o=new Qt(a,3).setUsage(on),l=new Qt(new Float32Array(n.length),3);i.setAttribute("position",s),i.setAttribute("color",o),i.setAttribute("normal",l);let c=new Pt(i,new ln({vertexColors:!0,side:Zt}));c.frustumCulled=!1,e.add(c);let h=(r?[1183266,3019819,4594486,8793155,2496565,12272208]:[3156803,16048036,16773327,12695731,6842757,16755516]).map(v=>new Ne(v)),p=0;function f(v,g,m,u){let _=h[u];for(let d of[v,g,m])s.setXYZ(p,d.x,d.y,d.z),o.setXYZ(p,_.r,_.g,_.b),p++}function x({x:v,y:g,z:m,yaw:u,bank:_,scale:d,beat:y,fold:M}){let b=Math.cos(u),S=Math.sin(u),E=Math.cos(_),T=Math.sin(_),w=(D,O,V)=>{let X=E*D-T*O;return{x:v+d*(b*X+S*V),y:g+d*(T*D+E*O),z:m+d*(b*V-S*X)}},C=w(0,.099,.241),R=w(0,-.141,.034),A=w(0,.129,-.073),L=w(0,.016,-.412),U=Math.sin(y),I=Math.cos(y-.43),F=1-M;for(let D of[-1,1]){let O=(N,me,Ue)=>w(D*N,me,Ue),V=O(.129,.01,.035),X=O(r?.125:.188,-.064,r?-.4:-.57);f(R,C,V,0),f(V,C,A,1),f(R,V,X,r?0:3),f(A,V,X,r?4:1),f(L,X,A,0),r?(f(O(.101,.048,.132),C,O(.119,.259,.092),0),f(O(.101,.052,.119),O(.115,.231,.106),A,2)):(f(O(.065,.066,.19),C,w(0,.046,.39),5),f(R,O(.061,-.205,0),O(.108,-.207,.065),0));let Q=(N,me,Ue)=>O(Rt(.09+(N-.1)*.086,N,F),Rt(.05-N*.106,me+(.26+.71*N)*U*N*.64,F),Rt(.08-N*.546,Ue+.11*N*I,F)),ae=Q(.36,.204,.065),de=Q(.596,.29,.179),q=Q(1.04,r?.051:.172,-.269),ee=Q(.824,r?.033:.08,-.195),re=Q(.72,r?-.123:.043,-.348),he=Q(.534,r?-.039:.013,-.213),K=Q(.421,r?-.174:.014,-.357),ne=Q(.285,-.091,-.224);f(V,ae,ne,1),f(ne,ae,de,r?1:2),f(ne,de,K,r?0:3),f(K,de,he,r?1:3),f(de,he,re,r?2:4),f(de,re,ee,r?1:0),f(de,ee,q,r?0:4);let ie=Q(.592,.248,.126);f(V,ae,ie,2),f(ae,de,ie,r?3:1),f(de,q,ie,r?3:4)}}return v=>{p=0;for(let g of v)g&&g.scale>.003&&x(g);c.visible=p>0,i.setDrawRange(0,p),p&&(s.needsUpdate=!0,o.needsUpdate=!0)}}var Mi=rr(143705),l1=Array.from({length:32},(e,t)=>({start:.46+t*.047+Mi()*.109,life:1.14+.41*Mi(),x:(Mi()-.5)*.51,y:1.886+.193*Mi(),z:-3.98-.14*Mi(),arc:2.81+Mi()*4.97,rise:.61+Mi()*2.48,side:t%2?-1:1,depth:4.38+Mi()*1.31,seed:Mi()*Ct,speed:21+Mi()*10,size:.167+Mi()*.119+(t%7===4?.076:0)}));function u4(e){let t=[];for(let r of l1){let i=(e-r.start)/r.life;if(i<0||i>1)continue;let n=Math.sin(i*9+r.seed),a=je((i-.06)/.69),s=r.size*(.68+.81*a)*je(i/.09)*(1-je((i-.813)/.187)),o=r.x+r.side*(r.arc*i**1.62+n*.17*a),l=r.y+1.39*i+r.rise*i**1.71+.133*a*Math.sin(14*i+r.seed),c=r.z+i*r.depth;t.push({x:o,y:l,z:c,scale:s,beat:i*r.speed+r.seed,fold:0,yaw:r.side*(.078+.47*a),bank:r.side*(.14+.29*n)})}return t}var o1=[[-1.65,3.32,-3.65],[1.65,3.32,-3.65],[-3.55,2.65,-5.61],[3.55,2.65,-5.61],[-.55,3.32,-3.65],[1.1,3.32,-3.65]];function h4(e){return[0,1,2,3].map(t=>{let r=11.6+t*.95,i=e/r+[.095,.017,.578,.857][t],n=Math.floor(i),a=(i-n)*r,s=t<2?t:4+t%2,o=t<2?3-t:2+t%2,l=o1[n%2?o:s],c=o1[n%2?s:o],h=3.11+t*.18,p=Math.min(1,a/h),f=je(p),x=Math.sin(p*Ht),v=je(p*8)*(1-je((p-.81)/.19)),g=x*(1.35+t*.22)+v*.072*Math.sin(e*10.4+t),m=Math.sign(c[0]-l[0]);return{x:Rt(l[0],c[0],f),y:Rt(l[1],c[1],f)+g+.075,z:Rt(l[2],c[2],f)+x*(1.69+.22*t),yaw:m*(.72+v*.52)+.13*Math.sin(e*1.84+t),bank:v*Math.cos(Ht*p)*.246,scale:.368+t*.021,beat:e*(11.38+t*.47)+t*.531,fold:1-v}})}function c1(e){let t=s1(e,l1.length,!0),r=s1(e,4,!1);return(i,n)=>{let s=(n.still?0:1-je(n.shot*2.2))*(1-je(n.loss*2));r(s>0?h4(i).map(o=>({...o,scale:o.scale*s})):[]),t(!n.still&&n.state==="lose"?u4(n.age):[])}}function u1(e,t){let r=-t-8;return-.28+Math.min(4,r*.206)+.56*Math.sin(e*.39+t*.33)+.26*Math.sin(e*.82-t*.27)+.33*Math.cos(e*.24-t*.69)}function h1(e){let t=it(e),r=rr(2702),i=xt(t),{drum:n,beam:a,stone:s,tri:o}=i,l=(p,f,x,v,g)=>{n(p,f-.38*v,x,.081*v,1.19*v,3157303,5,.047*v);let m=4;for(let u=0;u<m;u++){let _=(.56-.083*u)*v,d=f+(.18+.38*u)*v,y=r()*Ht;n(p,d,x,_,v*(.81-.031*u),kt(g,.82+u*.136),7,_*.09,!1,y),n(p,d-.07*v,x,_*.65,v*.11,kt(g,.57),7,_*.97,!1,y)}},c=(p,f,x,v,g)=>{n(p,f-.37,x,.136*v,1.48*v,4928561,5,.073*v);for(let m=0;m<5;m++){let u=m*Ct/5,_=p+Math.cos(u)*v*.41,d=x+Math.sin(u)*v*.44;a([p,f+.36*v,x],[_,f+.87*v,d],.041*v,3681589),s(_,f+(1.06+r()*.31)*v,d,.54*v,.65*v,.61*v,kt(g,.82+r()*.42),u)}s(p,f+1.52*v,x,.724*v,.72*v,.71*v,kt(g,1.38),.29)};for(let p=-30;p<30;p++)for(let f=0;f<21;f++){let x=(g,m)=>[g*1.55,u1(g*1.55,-7.3-m*1.36),-7.3-m*1.36],v=kt(f<3?4607285:1851205,.8+r()*.4);o([x(p,f),x(p+1,f),x(p+1,f+1)],v),o([x(p+1,f+1),x(p,f+1),x(p,f)],v)}let h=[{z:-22,h:2.19,t:[2504275,2570581,3230050],step:2.25},{z:-18.4,h:2.08,t:[2374222,2048075,3560298],step:1.87},{z:-15.45,h:1.85,t:[1786184,1261123,2511708],step:1.37},{z:-13.12,h:1.72,t:[2115396,3434078,1851717],step:1.14},{z:-11.28,h:1.51,t:[2318667,2314572,2643027],step:1.05},{z:-9.55,h:1.23,t:[3428161,4285255,6321990],step:1.18}];for(let[p,f]of h.entries())for(let x=-28;x<28;x+=f.step*(r()*.43+.78)){let v=f.z+r()*1.33-.5,g=u1(x,v)-.15,m=f.h*(.54+r()*.58+Math.abs(Math.sin(x*.47))*.3),u=f.t[Math.floor(r()*3)];p>2&&r()<.23&&Math.abs(x)>3.8?c(x,g,v,m*.92,r()>.5?10764330:11363113):l(x,g,v,m,u)}for(let p of[-1,1])for(let f=0;f<42;f++){let x=p*(11+r()*13),v=-7.5+r()*5.4,g=.69+r()*1.78;s(x,-.44,v,g*1.31,g*.96,g*1.34,4542794,f),f%6===0?c(x,.31,v,g*.72,12609585):l(x,.12,v,g*.78,f%2?2311236:3366226)}i.flush(!1)}var fc=11569266,bs=16768930,f1=16761699,li=14660708,d4=2574195,p1=2303044,f4=3746881,p4=7970130,To=[6247523,5785172,7953764,7692139,9663331];function ma(e,t,r,i,n,a,s,o=!1){let{drum:l,box:c,block:h,beam:p}=e,f=10,x=r+a;l(t,r,i,n*1.12,.41,8938588,f,n),l(t,r+.4,i,n,a-.38,13872518,f,n*.91),l(t,x-.32,i,n*.96,.095,14922603,f,n*1.04),l(t,x-.1,i,n*1.05,.16,bs,f,n*1.18),l(t,x+.06,i,n*1.19,.14,p1,f,n*1.26),l(t,x+.18,i,n*1.26,.09,li,f,n*1.25);for(let g=0;g<f;g++){let m=(g+.5)*Ct/f,u=Math.cos(m),_=Math.sin(m),d=t+n*.9*_,y=i+n*.9*u;h(d,x-n*1.38,y,n*.25,n*.88,n*.05,f4,m),(g%3||o)&&h(d+_*.027,x-n*1.29,y+u*.027,n*.13,n*.65,n*.052,f1,m,!0),a>2.55&&(h(d,x-n*2.5,y,n*.21,n*.47,n*.11,6047829,m),h(d+_*.065,x-n*2.5,y+u*.065,n*.08,n*.4,n*.03,16760938,m,!0))}for(let g=0;g<3;g++)l(t,r+.5+g*.27,i,n*(1.01-g*.008),.038,11831657,f);for(let g=0;g<f;g+=2){let m=Ct*g/f;h(t+n*.977*Math.sin(m),r+.06,i+n*.977*Math.cos(m),.12,a-.37,.16,14335125,m)}let v=x+.27;l(t,v,i,n*1.25,s*.26,d4,f,n*.77),l(t,v+.26*s,i,n*.79,s*.68,3101827,f,n*.11);for(let g=0;g<4;g++){let m=.29+g*.143,u=n*(.8-(m-.26)*1.016);l(t,v+m*s,i,u+.025,.057,4612487,f,u+.015)}l(t,v+.94*s,i,n*.145,.2,li,f,.01);for(let g=0;g<f;g+=2){let m=g*Ct/f,u=(_,d)=>[t+Math.sin(m)*n*d,_,i+Math.cos(m)*n*d];p(u(v,1.252),u(v+s*.26,.795),.018,li),p(u(v+s*.26,.795),u(v+s*.94,.11),.016,li)}return l(t,v+s,i,.025,o?.72:.29,16170337,6,.018),v+s}function m4(e,t,r,i,n,a){let{block:s}=e;s(t,i,a,r,n,1.44,fc),s(t,i+n-.18,a,r+.1,.15,1.54,bs),s(t,i+n-.4,a,r+.11,.12,1.58,9267029);for(let l=0;l<6;l++)for(let c=0;c<12;c++){if((l+5)*(c+11)%4===0)continue;let h=t-r/2+(c+.5+l%2*.38)*r/12;s(h,i+.12+l*.34,a+.721,.46,.31,.022,kt(11834240,.81+(c+36)*l%13*.028))}let o=Math.max(1,Math.round(r/.64));for(let l=0;l<o;l++){let c=t-r/2+(l+.5)*r/o;s(c,i+n,a+.54,.36,.42,.46,14859405),l%2===1&&(s(c,i+.55,a+.735,.14,.68,.06,4666440),s(c,i+.68,a+.77,.066,.45,.04,16495441,0,!0),s(c-.54,i,a+.81,.18,n-.45,.29,13411451))}}function d1(e,t,r,i,n,a,s){e.block(t,r-a,i,n,a,.044,s),e.tri([[t-n*.5,r-a,i+.001],[t+n*.5,r-a,i+.001],[t,r-a-.35,i+.001]],s),e.block(t,r,i,n+.24,.08,.12,li);for(let l of[-1,1])e.block(t+l*(n*.5-.04),r-a,i+.031,.033,a,.023,li);let o=r-a*.49;e.tri([[t,o+.28,i+.034],[t-.129,o,i+.034],[t,o-.28,i+.034],[t+.129,o,i+.034]],bs,!0),e.block(t,o-.02,i+.04,.43,.04,.025,li)}function g4(e,t,r){let{block:n,drum:a,beam:s}=t;for(let b of[-1,1]){m4(t,5.8*b,6,.33,2.66,-4.65-1.5),ma(t,5.72*b,.24,-4.65-1.33,.88,3.26,1.46),ma(t,9.83*b,.09,-4.65-1.98,1.1,3.14,2),ma(t,3.5*b,.37,-4.65-2.37,.62,3.65,1.83),n(1.96*b,.31,-4.65,1.16,3.25,2.35,12884597),n(1.7*b,.33,-4.65+1.26,.32,2.14,.44,15710845),n(1.7*b,2.28,-4.65+1.25,.48,.18,.62,bs),n(1.64*b,.28,-4.65+1.3,.47,.35,.61,fc);let S=ma(t,2.58*b,.34,-4.65+.05,.72,3.12,1.67);r.push(Mo(e,2.58*b,S+.32,-4.65,11872056,.76,.32,b)),d1(t,b*2.58,3.02,-4.65+.82,.65,1.17,9450308)}n(0,3.15,-4.65,3.8,.6,2.84,11831141),n(0,3.74,-4.65,4.52,.19,2.45,12292202),t.roof(0,3.92,-4.65-.1,4.19,1.21,1.85,3.51,.16,2111589),n(0,5.13,-4.65-.12,3.77,.08,.19,li);for(let b=-2;b<=2;b++){let S=b*.73;n(S,4.02,-4.65+.71,.38,.52,.21,13078627),n(S,4.14,-4.65+.84,.18,.29,.065,f1,0,!0),t.roof(S,4.54,-4.65+.68,.52,.26,.61,.12,.18,3161438)}for(let b of[-1,1])d1(t,b*1.85,3.78,-4.65+1.32,.54,1.31,10039602);t.tri([[-.25,3.55,-4.65+1.57],[0,3.81,-4.65+1.57],[.25,3.55,-4.65+1.57],[0,3.26,-4.65+1.57]],16764785,!0);for(let b=-3;b<=3;b++)n(b*.55,3.91,-4.65+1,.33,.32,.52,13014897);n(0,3.385,-4.65,3.04,.2,2.27,12028529);for(let b=0;b<21;b++){let S=Ht*b/21,E=Ht*(b+1)/21,T=(w,C)=>[C*Math.cos(w),2.02+C*Math.sin(w),-4.65+1.465];t.tri([T(S,1.36),T(S,1.6),T(E,1.6),T(E,1.36)],b%2?16305807:13931367)}ms(t,0,1.99,-4.65+1.175,1.36,.28,.5,16306331,17);let o=it(e),l=xt(o),c=-4.65-.5;l.block(0,.21,c,2.78,3.09,.12,13525293,0,!0);for(let b=0;b<8;b++)l.block(0,.293+b*.075,-4.65+.82-b*.175,2.67,.091,.191,kt(16762485,.74+b*.045),0,!0),l.block(0,.369+b*.075,-4.65+.921-b*.175,2.5,.016,.015,16768920,0,!0);let h=[];for(let b=0;b<25;b++){let S=Ht*b/24;h.push([1.12*Math.cos(S),1.96+1.12*Math.sin(S),c+.08])}l.tri(h,16764006,!0),l.block(0,.86,c+.063,2.23,1.11,.04,16762213,0,!0);let p=[];for(let b of[-1,1]){for(let w=0;w<3;w++){let C=b*(.69+.237*w);l.block(C,.865,c+.147,.11,1.24-.053*w,.099,11818795),l.block(C,.87,c+.204,.027,1.18,.021,16771730,0,!0)}let S=it(e,b*1.332,.285,-4.65+1.112);p.push({leaf:S,sign:b});let E=xt(S),T=-b;for(let w=0;w<7;w++){let C=(w+.5)*.19,R=1.77+Math.sqrt(Math.max(.025,1.355**2-(1.332-C)**2));E.block(T*C,0,0,.19,R,.115,w%2?6896948:7685688),E.block(T*(C-.092),.002,.06,.009,R-.004,.011,4926514)}for(let w=0;w<3;w++){E.block(T*.664,.22+w*.72,.082,1.328,.103,.078,3220787);for(let C of[.185,.53,.89,1.18])E.block(T*C,.238+w*.72,.131,.064,.064,.035,li)}E.block(T*1.301,0,.08,.058,3.08,.071,li),E.drum(T*1.1,.897,.156,.086,.155,li,6),E.flush()}for(let b=0;b<8;b++){let S=b*Ht/4,E=(T,w)=>[w*Math.cos(T),1.95+w*Math.sin(T),c+.177];l.tri([E(S,0),E(S-.28,.253),E(S,b%2?.39:.606),E(S+.28,.253)],16773045,!0)}l.flush(!1);let f=o.children.map(({geometry:b,material:S})=>{let E=b.getAttribute("color"),T=E.array.slice(),w=new Float32Array(T.length);for(let C=0;C<T.length;C+=3){let R=T[C+1],A=b.getAttribute("position"),L=A.getY(C/3),U=A.getX(C/3),I=(1-.49*Math.min(1,Math.abs(U)/1.2))*(1-.21*Math.min(1,Math.abs(L-1.65))),F=R>.79,D=R>.68;w[C]=S.isMeshBasicMaterial?F?.045:D?.97:(.082+1.43*R*R)*I:.078,w[C+1]=F?.002:D?.089:.006+.016*R,w[C+2]=F?.018:D?.052:.031+.033*R}return{paint:E,gold:T,crimson:w}}),x=-1,v=new Ne(16719941),g=new Ne(16749363),m=Vt(e,0,2.52,-4.65+1.61,5.38,16713254,0),u=[-1,1].map(b=>Vt(e,b*1.17,1.77,-4.65+1.57,2.14,16714274,0));for(let b=0;b<11;b++){let S=Ct*b/11,E=Ct*(b+1)/11,T=(w,C)=>[Math.cos(w)*C,4.59+Math.sin(w)*C,-4.65+.98];t.tri([T(S,0),T(S,.42),T(E,.42)],b%2?14977848:16768124,!0),s(T(S,.43),T(E,.43),.047,li),s(T(S,.05),T(S,.4),.022,p1)}for(let b of[-1,1]){for(let S=0;S<4;S++){let E=b*(3.21+S*.62);n(E,.33,-4.65-.68,.42,1.71,.21,6768199),n(E,.58,-4.65-.56,.28,1.27,.1,3745081),n(E,.66,-4.65-.503,.17,1.07,.04,16757580,0,!0),n(E,1.15,-4.65-.473,.19,.061,.03,7422516),ms(t,E,2.05,-4.65-.67,.18,.057,.25,bs,7)}for(let S=0;S<23;S++){let E=b*(2.92+S*.19),T=1.81+.3*Math.sin(S*.73);S%4&&t.stone(E,T,-4.65-.71,.17,.42+.14*(S%3),.17,S%3?4544306:8623432,S*.41)}}let _=Vt(e,0,1.58,-4.65+1.63,5.1,16753203,.1),d=ir(e,0,.39,-4.65+2.38,5,4,16756304,.24),y=new Om(16749363,4.5,6,1.35);e.add(y),y.position.set(0,1.9,-4.65+2.35),n(-.44,.44,-4.65-2.22,4.75,3.83,2.29,fc),t.roof(-.44,4.23,-4.65-2.22,4.92,.68,2.4,4.49,.1,3425643),ma(t,1.22,.54,-4.65-2.57,.74,3.72,1.87);let M=ma(t,-.74,.32,-4.65-1.8,.96,4.98,1.96,!0);return r.push(Mo(e,-.74,M+.72,-4.65-1.8,12595768,1.27,.5)),ma(t,-1.23,.31,-4.65-3.22,.52,3.8,1.24),(b,S,E,T,w)=>{if(E!==x){for(let{paint:A,gold:L,crimson:U}of f){for(let I=0;I<L.length;I++)A.array[I]=Rt(L[I],U[I],E);A.needsUpdate=!0}x=E,y.color.copy(g).lerp(v,E),_.material.color.copy(y.color),d.material.color.copy(y.color)}for(let{leaf:A,sign:L}of p)A.rotation.y=-L*S*1.448;let C=w?0:je((T-.14)/.61)*(1-je((T-1.13)/1.47)),R=E*S*(.63+.33*C+(w?0:.04*Math.sin(b*5.4)));_.material.opacity=(.111+.37*S)*(1-.7*E),d.material.opacity=.16+S*.68,m.material.opacity=R*.35,u.forEach(A=>A.material.opacity=R*.3),y.intensity=2+S*(8.15-3.1*E)+R*4.4}}function dc(e,t,r,i,n,a){e.drum(t,r,i,.12*n,n*.7,4664628,6);let s=a(),o=s>.72?[1453628,1593420,2650196]:s>.26?[1455672,2122583,5870940]:[2702660,3234640,5864257];for(let l=0;l<3;l++)e.drum(t,r+(.29+l*.46)*n,i,(.65-.12*l)*n,(.99-.07*l)*n,o[l],7,0,!1,a()*.82)}function v4(e,t,r,i,n,a){e.drum(t,r,i,.19*n,n*1.46,7355698,6,.12*n);for(let s=0;s<5;s++){let o=s*Ct/5,l=Math.cos(o)*.51*n,c=Math.sin(o)*.52*n;e.beam([t,r+.66*n,i],[t+l,r+1.32*n,i+c],.074*n,6108463),e.stone(t+l,r+1.45*n,i+c,.71*n,.7*n,.74*n,s%2?12143661:14709293,o)}e.stone(t,r+1.94*n,i,n*.91,.79*n,n*.9,15834425,.22);for(let s=0;s<5;s++)e.stone(t+(a()-.5)*n*1.55,r+(1.82+a()*.4)*n,i+(a()-.5)*n*1.6,n*.39,n*.31,n*.45,16760149,s)}function m1(e,t){h1(e);let r=xt(e),i=rr(181),n=[],a=a1(e,r),{block:s,drum:o,beam:l}=r,c=ps(e,869984,4230297,16562544,-.77,-9.95),h=it(e,0,.07,0),p=xt(h),f=g4(h,p,n),x=c1(e);for(let d of[-1,1])a.sconce(d*2.054);p.flush(),h.scale.set(1,.766,1),s(0,-2.3,-6.24,22,2.61,5.54,7821413),s(0,.24,-5.15,20,.09,4.2,10912103);for(let d=0;d<11;d++){let y=.34-d*.026;for(let M=-2;M<=2;M++)s(M*1.01,y-.15,-3.18+.34*d,.995,.15,.33,kt(14923136,.83+i()*.21));s(0,y+.012,-3.18+.34*d,2.69,.012,.338,8991549);for(let M of[-1,1])s(1.178*M,y+.026,-3.18+.34*d,.053,.012,.336,14987105);for(let M of[-1,1])d===2||d===3||(s(M*2.61,y-.38,-3.18+d*.34,.32,.63,.35,9925471),s(M*2.61,y+.23,-3.18+d*.34,.39,.12,.35,15118464))}for(let d of[-1,1]){let y=t?4.82:6.52,M=.5*(y+2.45);s(M*d,-.74,-2.55,y-2.4,.95,2.13,7229522);for(let b=0;b<5;b++){let S=-3.41+b*.416;s(d*M,.143,S,y-2.45,.14+(4-b)*.02,.403,b%2?11637880:11438196)}s(d*M,.126,-1.39,y-2.45,.27,.22,14267261);for(let b=0;b<5;b++){let S=d*(2.86+b*(y-3.26)/4);s(S,.32,-1.38,.22,.26,.21,13410418)}ir(e,d*(y-.9),.357,-2.4,2.82,2.16,16760648,.22)}let v=t?4.94:8.44,g=t?11.35:9.3;s(0,-1.43,(g+.02)*.5,v*2,1.48,g+.18,7498072),s(0,.033,(g+.02)*.5,v*2,.046,g+.18,6516300);let m=Math.ceil(g/.58);for(let d=0;d<m;d++){let y=.18+d*.58;for(let M=-11;M<=11;M++){let b=(M+(d%2?.5:0))*.805;if(Math.abs(b)>v-.31)continue;let S=Math.abs(b),E=S<2.09||[.8,4.45,7.86].some(C=>Math.abs(y-C)<1.15),T=E?10649712:6709611,w=Math.abs(S-2.13)<.29;S>v-1.3&&!E&&i()<.43||s(b,.076,y,.804,.04+i()*.013,.578,kt(w?11769461:T,.86+i()*.24))}}for(let d=0;d<18;d++)for(let y of[-1,1]){let M=.34+d*.523;if(M>g)continue;let b=y*1.62;s(b,.132,M,.038,.008,.52,12883552),d%3===0&&s(b,.137,M,.144,.01,.144,14922852,.78539)}let u=t?4.3:3.83;for(let d=0;d<8;d++){let y=d*Ht/4,M=(S,E,T)=>[S*Math.sin(y+E),T,u+S*Math.cos(y+E)],b=d%2?1.31:1.89;r.tri([M(.09,0,.14),M(.62,-.4,.14),M(b,0,.14)],11175783),r.tri([M(.09,0,.14),M(b,0,.14),M(.62,.4,.14)],7624536)}for(let d of[-1,1]){for(let y=0;y<21;y++){let M=-6.95+y*.93,b=d*((M<-.4?10.4:v)+i()*.9),S=M<-.4?1.23:i()*.53;r.stone(b,S-1.7,M,1.6,1.82,1.9,To[y%5],i()*Ht),r.stone(b,S-.06,M,1.15,.34,1.62,kt(p4,.77+i()*.28),y),(y+(d<0?1:0))%6===1?v4(r,b+d*.37,S,M,.89+i()*.46,i):y%4!==2&&dc(r,b+d*.31,S,M,.75+i()*.72,i)}for(let y=0;y<13;y++){let M=d*(3.3+y*.8);r.stone(M,-.58,-4.18,1.04,1.26,1.09,To[y%To.length],i()*3),y%3===1&&M*d>6&&dc(r,M,.49,-4.12,.6+i()*.48,i)}for(let y=0;y<11;y++){let M=.62+y*.89;if(M>g)continue;let b=d*(v-.19);if(s(b,.09,M,.31,.25,.83,8480340),s(b,.34,M,.36,.06,.85,13019e3),y%3===1)for(let S=0;S<8;S++){let E=i()*6.28,T=i()*.63;r.stone(b+Math.sin(E)*T,.26,M+Math.cos(E)*T,.24,.24,.2,kt(6920536,.7+i()*.5),E)}}for(let y of[.35,3.62,6.93,9.9]){if(y>g)continue;let M=d*(v-.38);s(M,.1,y,.47,.7,.48,fc),s(M,.8,y,.56,.11,.58,bs)}for(let y=0;y<80;y++){let M=d*(v-1.07+i()*1.35),b=i()*g,S=.12+i()*.19;r.stone(M,.126,b,.085,S,.1,i()<.25?16169030:6782542,i()*Ct)}for(let y=0;y<24;y++){let M=d*(1+i()*12);if(r.stone(M,-.99,g+.1+i()*1.8,1.4,1.06+i(),1.79,To[y%5],i()*Ct),y%6===0){let b=i()+.74,S=!t&&Math.abs(M)<v;dc(r,M,.06,g+1.22,S?.26*b:b,i)}}}for(let d=0;d<27;d++){let y=(i()>.5?1:-1)*(10.8+i()*11),M=i()*13-7;r.stone(y,-.59,M,2,1.3+i()*2,2.8,To[d%4],i()*Ct),dc(r,y,1.4,M,.77+i()*1.1,i)}r.flush();let _=[];for(let d=0;d<10;d++){let y=(d%2?1:-1)*(.68+i()*.39);ir(e,y,.27,-1.7+i()*.47,.49,.36,16764015,.14)}for(let d=0;d<8;d++){let y=-.16-d*.365,M=yd(y)+.048,b=ir(e,0,M,y,1.5,.42,16760656,0);_.push(b)}return{floor:yd,step(d,y){c(d);let M=y.gate||0;f(d,M,y.loss,y.age,y.still),x(d,y),a.update(d,y),n.forEach(b=>b(d)),_.forEach((b,S)=>b.material.opacity=je(y.march*1.6-S*.085)*(.46+M*.42)*(1-y.loss))}}}var ga=[{sky:12111615,bounce:12940649,key:16765847,fog:12287364,accent:16761417,light:2.49,ambient:1.03},{sky:7916287,bounce:16755826,key:16766098,fog:480106,accent:6422495,light:1.91,ambient:1.27},{sky:9484525,bounce:6314640,key:10076668,fog:1585738,accent:16758113,light:1.31,ambient:1.08}];function g1(e,t){let r=new as,i=new Fn(-12,12,8,-8,.05,120),n=new ss(16770748,2.2),a=Tt(),s=new Ne,o=new Ne,l=null;n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:48}),n.shadow.bias=-36e-5,n.shadow.normalBias=.022;let c=new Vl(14939391,15438952,1.9),h=new ss(9364223,1.63);h.position.set(4,8,11),r.add(n,c,h);let p=0,f=0,x=0,v=0,g=1,m=!1,u=!1,_=0,d=null,y=0,M=0,b=null,S="",E,T,w,C,R=[],A=[],L=[],U="",I=0,F=-1,D=new Set,O=[],V=[],X=new Set,Q=[],ae=0,de=0,q=0,ee=0,re=!1,he=0,K=null,ne=null,ie=!1,N=0,me=null,Ue=!1,Xe=0,ge=0,He=0,Ce=0,we,dt=[],Pe=null,Mt=-9,B=0,k=null,J=-1,se=[],fe=null,ue,Le=!1,be=!0,Ve=E0(),Ge=()=>m?.012:y===0?.097:.038,_e=[m1,X0,i1];function Me(W){let Te=W.clone().project(i);return{x:(Te.x+1)*p*.5,y:(1-Te.y)*f*.5}}function Je(){re=!1,de=Ge(),ee=0}function Ze(){dt=L.map($=>({i:$,x:R[$].target.x,height:R[$].height,radius:R[$].radius})),we=U0(p,f,g,m,u,y,dt,ae);let W=(x+7)/f,Te=(v-24)/f,P=Math.max(...A.map($=>$.z)),H=Math.sin(we.pitch)*P*g/f;we.horizon=Math.min(we.horizon+.038,Te-H-.012),we.top=W,we.bottom=Te,we.screenFocus=(W+Te)*.5+.034,we.targetH=Math.max(we.targetH,2.55/Math.max(.36,(Te-W)*.75)),Pe&&(Pe.eye=gt(Pe.ids))}function Ie(W,Te,P=0){if(ie||Ue){me=null,N=0;return}if(Math.abs(W-N)<1e-4){me=null,N=W;return}me={from:N,to:W,span:Te,start:_+P}}function gt(W){return O0(we,y,W.map(Te=>({i:Te,...A[Te],height:R[Te].height,radius:R[Te].radius})))}function j(W){if(ie||Ue)return;if(!W){if(!Pe)return;if(N<.001){N=0,Pe=me=null;return}(me?.to!==0||me.start>_)&&(Ie(0,Math.max(.24,.48*N)),me&&(me.eye=K));return}Je();let Te=gt(W.ids),P=!!(Pe&&K&&N>5e-4),H=W.action==="speech",$=P?B0(K,Te):H?.92:Math.max(1.14,1.02+Math.abs(Te.angle-we.yaw)*.49);Pe={...W,eye:Te,span:H?1.02:$},P?me={from:N,to:1,start:_,span:$,eye:K}:(N=0,Ie(1,$,H?.045:.09))}function ke(){if(!me||_<me.start)return;let W=wr((_-me.start)/me.span);me.progress=oc(W),N=Rt(me.from,me.to,me.progress),!(W<1)&&(me=null,N===0?Pe=null:Pe&&Ie(0,Pe.span+.135,Pe.hold))}function Ae(){we.yaw=ae;let W=wd(we,y===0&&!Pe?N:0);if(N0(W,(ae-Ge())*(1-N),y===0&&M>=6,q*(1-N),m),y===0&&!Pe&&ge>0){let $=ge*Xe*N;W.height*=1+(m?.047:.236)*$,W.ty+=(m?.19:.405)*$}let Te=me?.eye,P=me?.recover,H=P&&_<P.start+.44?Td(P.eye,W,oc((_-P.start)/.44)):Te?Td(Te,me.to===1&&Pe?Pe.eye:W,me.progress||0):Pe?H0(W,Pe.eye,N):W;K=H,F0(i,H),r.fog&&(r.fog.color.set(y===0?7828106:ga[y].fog),r.fog.near=H.depth+(y===0?1.7:1.84),r.fog.far=H.depth+(y===0?17:20))}function $e(W,Te,P=!0){let H=w.floor(Te.z,Te.x);W.root.position.set(Te.x,H,Te.z),W.home=Tt(Te.x,H,Te.z),W.face=-Math.atan2(Te.x,8)*.74,W.facing=W.root.rotation.y=W.face,W.target=W.home.clone(),W.start=W.home.clone(),W.mark.position.set(0,.015,0),W.motion=null}function ye(){T&&gs(T),T=it(r),E=vd();let W=ga[y];c.color.set(W.sky),c.groundColor.set(W.bounce),c.intensity=W.ambient,n.intensity=W.light,l=null,h.intensity=y===0?1.91:1.68,h.color.set(y===0?10220031:y===1?8899071:16765081),r.fog=new wm(W.fog,47.7,69.5),C=V0(T,y,m),A=v0(y,M,m),w=_e[y](T,m,A),R=A.map((Te,P)=>{let H=b.seats[P].avatar>=0,$=tc(T,b.seats[P].avatar,y0(y,M,m),y===2);$.i=P,$.vacant=!H;let Y=new oa().setFromObject($.body,!0);return $.height=Y.max.y,$.radius=Math.max(.526,(Y.max.x-Y.min.x)*.55),y===0&&($.props=G0($)),y===2&&($.gun=n1($),$.body.traverse(Bn)),$.shadow=ir($.root,0,.012,0,1.34,.89,1839653,.64,!0),$.mark=ir($.root,0,.03,0,2.9,2.46,W.accent,0),$e($,Te),$}),pe=Vt(T,0,y===0?1.18:1.37,y===0?-3.16:-3.85,5.34,W.accent,0),se=[]}let pe;function qe(W,Te,P,H,$=!1){if(!(W>0&&Te>0))return;let Y=m;p=W,f=Te,x=Math.max(0,P),v=f-Math.max(0,H);let G=$?f+Math.min(214,p*.54):f;m=p/G<.815||p<535&&p<G*1.03,u=f<665,g=Math.min(b0(p,G),(v-x-29)/12.8),g=Math.max(8,g),b&&(Y!==m?(ye(),qr()):Ze())}function tt(W,Te=!1){let P=W?x0(L.length,m):L.map(G=>R[G].home),H=R.map(G=>G.root.position.clone()),$=P.map(G=>Tt(G.x,w.floor(G.z,G.x),G.z)),Y=Te||ie?null:Md(H,L,$,m);he=0,L.forEach((G,oe)=>{let xe=R[G];if(xe.start.copy(H[G]),xe.target.copy($[oe]),xe.motion=null,xe.hello=null,!Y)xe.root.position.copy(xe.target);else{let ve=Y.get(G);xe.motion={trip:ve,at:_},he=Math.max(he,ve.delay+ve.duration)}})}function $t(W=!1){tt(!0,W)}function At(){Je(),ae=Ge(),q=N=0,me=Pe=K=null,d=null}function qr(){At(),be=!0,Le=!1,I=_-12,he=B=0,Mt=-9,k=null;for(let W of R)$e(W,A[W.i]),W.hello=W.ping=null,W.fadeLevel=0;E=vd(),U=ac(b),b.departure&&!b.verdict&&$t(!0),b.verdict&&(Le=!0),Xe=He=["win","lose"].includes(U)?1:0,ge=Ce=U==="lose"?1:0,Ze()}function Cr(W){U=W,Ce=ge,He=Xe,I=_}function Xi(){Je();let W=!!Pe&&N>.001;if($t(ie),Ze(),Cr("march"),Pe=null,ie||Ue)return;if(W){for(let P of L)R[P].motion.at+=.46;he+=.46}let Te=z0(we,dt,he,(P,H)=>{let $=R[P.i];return $.motion?wo($.motion.trip,Math.max(0,H+_-$.motion.at)):$.target},w.floor);W&&(N=0,me=null),Ie(1,Te.span,Math.max(W?.48:0,Te.delay)),W&&(me.recover={eye:K,start:_}),he=Math.max(he,Te.span+Te.delay)+.08}function qs(){Le=!0;let W=L;if(!W.length)return;try{tt(!1,ie)}catch{for(let P of W)$e(R[P],A[P]);return}let Te=Math.max(1,he/1.38);for(let P of W)if(R[P].motion){let H=R[P].motion.trip;H.duration/=Te,H.delay/=Te}}function Xs(){(N||Pe||me)&&At();for(let W of R)(W.motion||W.root.position.distanceToSquared(W.home)>1e-4)&&$e(W,A[W.i]),W.fadeLevel=0}function Wo(W,Te={}){if(!W||W.n<1||W.id<0||W.id>2)return;let P=b,H=W.id+"|"+W.n+"|"+W.seats.map(Qe=>Qe.avatar).join("."),$=S!==H;if(!$&&!Te.restore&&P&&W.seq<P.seq)return;let G=$||!P||P.phase==="waiting"&&W.phase!=="waiting"||Te.restore;S=H,b=W,y=W.id,M=W.n;let oe=Q,xe=!!fe;Q=Te.chosen||[],fe=Te.interactive||null;let ve=!!Te.still,Se=!!Te.lock,Ye=ve&&!ie||Se&&!Ue;if(ie=ve,Ue=Se,F=W.focus,D=new Set(W.seats.map((Qe,ut)=>Qe.out?ut:-1).filter(Qe=>Qe>=0)),V=W.route,X=new Set(W.done),O=W.caught,L=W.team.slice(),ne=W.result<0?null:W.result,$&&ye(),y===0&&L.sort((Qe,ut)=>_0(A[Qe],A[ut])||Qe-ut),G){qr();return}Ye&&(At(),ie&&W.departure&&$t(!0));let ze=P.phase!==W.phase||W.seq!==P.seq;fe&&(!xe||ze)&&Xs();let Ke=ac(W)==="speak",lt=W.done.filter(Qe=>!P.done.includes(Qe));for(let Qe of lt)R[Qe].ping=_,Ke&&!W.ordered&&!ie&&(R[Qe].hello=_);if(W.phase==="select")for(let Qe of Q)oe.includes(Qe)||(R[Qe].ping=_,qn(Qe));W.total>P.total&&W.phase===P.phase&&(Mt=_);let We=W.action&&W.action.no!==P.action?.no;if(!ze&&!We&&W.focus===P.focus)return;if(Ze(),W.departure){if(W.verdict)Le=!1,(!P.departure||U==="march")&&$t(!0),Pe=null,Ze(),Cr(W.verdict),!ie&&!Ue&&(N<.95?Ie(1,.55):me=null);else if(!P.departure)try{Xi()}catch{$t(!0),Cr("ready"),At()}return}P.departure&&(Xs(),Le=!1);let yt=ac(W);if(Cr(yt),!fe)if(Ke&&W.ordered&&F>=0&&!Te.aiming)j({ids:[F],hold:1.72,action:"speech"});else if(y===1&&W.verdict&&ne!=null)j({ids:[ne],hold:1.3,action:W.verdict});else if(y===2&&W.duel&&W.duel.every(Qe=>Qe>=0))(!P.duel||W.duel.join()!=P.duel.join())&&j({ids:W.duel,hold:1.25,action:"pair"});else if(y===2&&We){let Qe=W.action.by;Qe>=0&&(R[Qe].ping=_);let ut=V.find(Oe=>Oe.from===Qe);J=Qe,k=null,B=_+1.04,ut&&["take","aim","taser"].includes(W.action.kind)?(k=ut.to,B=_+2.32,j({ids:[ut.from,ut.to],hold:.86,action:"pair"})):j(null)}else j(null)}function qn(W){let Te=R[W];Te&&!Te.vacant&&!ie&&!D.has(W)&&!Te.motion&&(Te.hello==null||_-Te.hello>=1.36)&&(Te.hello=_)}function jo(W,Te){if(Ue||ie||U==="march")return;if(N>.001||Pe){j(null);return}re=!0;let P=k0(W,Te,m);de=Ge()+P.yaw,ee=P.tilt}function Aa(){(Pe||N>0)&&j(null)}function qo(W){if(!Pe)return!1;if(W.gun&&V.some(oe=>oe.from===W.i))return!0;let Te=i.top-i.bottom,P=oe=>Me(oe.root.position.clone().add(Tt(0,oe.height*.55,0))),H=P(W),$=f/Te,Y=Me(W.root.position).y-Me(W.root.position.clone().add(Tt(0,W.height,0))).y,G=Pe.ids.map(oe=>P(R[oe]));if(Pe.action==="speech"){let oe=R[Pe.ids[0]],xe=Me(oe.root.position),ve=Me(oe.root.position.clone().add(Tt(0,oe.height,0)));if((H.x<Y*.33||H.x>p-Y*.33)&&Y>(xe.y-ve.y)*.865)return!0}if(G.length===2){let[oe,xe]=G,ve=xe.x-oe.x,Se=xe.y-oe.y,Ye=wr(((H.x-oe.x)*ve+(H.y-oe.y)*Se)/(ve*ve+Se*Se||1)),ze=Math.hypot(H.x-oe.x-Ye*ve,H.y-oe.y-Ye*Se),Ke=A[Pe.ids[0]].side===A[Pe.ids[1]].side,lt=A[Pe.ids[0]].z,We=A[Pe.ids[1]].z;if(Ke&&A[W.i].side===A[Pe.ids[0]].side&&A[W.i].z>Math.min(lt,We)&&A[W.i].z<Math.max(lt,We)||ze<Math.max($*1.43,Y*.76+10)||Y>$*1.98||H.y>f*.63||Math.abs(lt-We)>5.5)return!0}return H.y+Y*.45>f*.78||Y>f*.52?!0:G.some(oe=>Math.abs(oe.x-H.x)<$*1.61&&Math.abs(oe.y-H.y)<$*2.16)}function Xo(W,Te,P,H){let $=W.i,Y=W.root.position,G=!fe&&L.includes($)||y===0&&U==="select"&&Q.includes($),oe=$===F&&!fe,xe=y===0&&!Pe&&["march","ready","win","lose","back"].includes(U),ve=xe?G:!!Pe?.ids.includes($),Se=ve?0:je((N-.18)/.46),Ye=N>.055&&Pe,ze=!ve&&Ye&&qo(W),Ke=xe||ze?Se:0,We=Pe?.action==="speech"&&N>.18&&!ie?Rt(W.fadeLevel||0,Ke,1-Math.exp(-P*(ve?27:19))):Ke,yt=W.fadeLevel=We>.994?1:We<.006?0:We,Qe=yt>=1;W.root.visible=!Qe&&!W.vacant;let ut=ve?0:je((N-.024)/.164);if(W.shadow.material.opacity=.64*(1-yt),W.fade&&W.fade(1-yt),Qe){se[$]=null,W.cover=null;return}let Oe=y===2&&V.find(Xr=>Xr.from===$),Jt=Oe&&R[Oe.to].root.position,Rr=0,sr=W.face;if(W.motion){let{trip:Xr,at:fu}=W.motion,pu=Te-fu,Ca=bd(Xr,pu);if(Y.copy(wo(Xr,pu)),pu>=Xr.delay&&Ca<1){Rr=Math.sin(Ca*Xr.length*5.17)*Math.min(1,Math.sin(Ht*Ca)*4);let Hf=Xr.sample(Ca-.018),Vf=Xr.sample(Ca+.018);sr=Math.atan2(Vf.x-Hf.x,Vf.z-Hf.z)}Y.y=w.floor(Y.z,Y.x)+.069*Math.abs(Rr),(Ca>=1||ie)&&(W.motion=null,Y.copy(W.target))}else xe&&G&&!Le&&(sr=-W.target.x*.27);y===1&&(sr=W.face*1.6,ve&&(sr=Rt(sr,-Math.sign(Y.x)*.92,N))),y!==1&&Pe?.action==="speech"&&ve&&(sr=Rt(W.face,Pe.eye.angle,N)),Oe&&(sr=Math.atan2(Jt.x-Y.x,Jt.z-Y.z));let Zi=sr-W.facing;W.facing+=Math.atan2(Math.sin(Zi),Math.cos(Zi))*(ie?1:1-Math.exp(-11*P)),W.root.rotation.y=W.facing;let Sr=ie?0:Math.sin(Te*1.59+$*1.72),Xn=W.ping!=null&&Te-W.ping<.89&&!ie?Math.pow(1-(Te-W.ping)/.89,2):0,Ft=D.has($);if(W.head.rotation.z=W.body.rotation.y=W.left.rotation.y=W.right.rotation.y=0,W.head.rotation.y=Ft?-.42:Sr*.065,W.head.rotation.x=Ft?.29:Sr*.025,W.body.position.y=Ft?-.028:Sr*.009,W.left.rotation.z=-.115-(U==="speak"&&oe?.19:0),U==="speak"&&oe&&!ie&&(W.left.rotation.z-=N*(.216+.082*Math.sin(3.8*Te))),W.right.rotation.z=.13,W.left.rotation.x=Rr*.62,W.right.rotation.x=-Rr*.62,W.gun){let Xr=Oe?1:0;W.cock=ie?Xr:Rt(W.cock||0,Xr,1-Math.exp(-11*P)),W.right.rotation.z=.15*(1-W.cock),W.right.rotation.x=-W.cock*Ht*.492,W.gun.wrist.visible=!!Oe}if(!ie&&!Ft&&W.hello!=null&&!W.motion&&(Te-W.hello>=1.39?W.hello=null:C0(W,K,Te,G&&xe)),W.props){let Xr=U==="march"&&!Ue&&!ie?je((N-.62)/.29):1,fu=xe&&G&&!W.motion&&!Le?Xr:0;W.props(ie?0:Te,fu,L.indexOf($),L.length,ge,Xe*(1-ge))}W.footA.rotation.x=-Rr*.71,W.footB.rotation.x=Rr*.71;let Lr=!!fe&&fe.includes($),Gr=G||oe&&y!==2;W.mark.material.opacity=Ft?0:(Gr?.71:Lr?.22:0)+Xn*.43;let Xt=Me(Y),Nr=Me(Y.clone().add(Tt(0,W.height+.03,0))),Zs=Oe&&Me(Jt.clone().add(Tt(0,.86,0))).y>Xt.y-2,Ti=Math.max(9,(Xt.y-Nr.y)*.395)+2;W.cover=W.root.visible?{left:Xt.x-Ti,right:Xt.x+Ti,top:Nr.y-3,bottom:Xt.y+2}:null;let Y2={picked:Q.includes($),team:!fe&&L.includes($),focus:oe||ve&&N>.81,candidate:b.seats[$].tag==="候选",done:X.has($),eligible:Lr,dim:!!fe&&!Lr},K2=N>.82&&ve;se[$]=Ve.block(ue,$,b,Y2,{foot:Xt,tip:Nr,down:Zs,alpha:1-ut,close:K2,hidden:ut>=1,compact:xe&&G,walk:!!W.motion},{w:p,h:f,bottom:v,head:x,scale:g,zoom:N,narrow:m,id:y})}function Zo(W=!1){if(y!==2||!V.length)return;T.updateMatrixWorld(!0);let Te=new Map;for(let H of V){let $=R[H.from],Y=R[H.to],G=$.gun;if(!$?.root.visible||!Y)continue;let oe=V.some(ut=>ut.to===H.from&&ut.from===H.to),xe=G.wrist.getWorldPosition(Tt()),ve=oe?Y.gun.wrist.getWorldPosition(Tt()):Y.root.position.clone().add(Tt(0,.873,0)),Se=ve.clone().sub(xe).normalize(),Ye=Tt(0,1,0).cross(Se).normalize(),ze=Se.clone().cross(Ye),Ke=new Ut().makeBasis(Ye,ze,Se);if(G.hand.quaternion.setFromRotationMatrix(Ke).premultiply(G.wrist.getWorldQuaternion(new xi).invert()),G.hand.updateMatrixWorld(!0),!Y.root.visible)continue;let lt=Me(G.tip.getWorldPosition(Tt())),We=Me(ve),yt=Tt().setFromMatrixColumn(i.matrixWorld,0).multiplyScalar(.56),Qe=Me(ve.clone().add(yt));Te.set(H.from,{a:lt,b:We,reciprocal:oe,inset:Math.hypot(We.x-Qe.x,We.y-Qe.y)+1.4})}if(W)return;let P=se.map(H=>H?.visible?{left:H.left-2,right:H.right+2,top:H.top-2,bottom:H.bottom+2}:null);for(let H of V){let $=Te.get(H.from);if(!$)continue;let Y=R0(H.from,H.to,$.reciprocal,b.duel);if(!Y)continue;let G=Pe&&Pe.ids.includes(H.from)&&Pe.ids.includes(H.to),oe=H.from===F||$.reciprocal&&H.to===F,xe=(G?1:1-je(N/.44))*(V.length>2&&!oe?.75:1);if(xe<.015)continue;let ve=$.reciprocal?Te.get(H.to)?.a:$.b;if(!ve)continue;let Se=[];for(let ze of R)ze.i!==H.from&&ze.i!==H.to&&ze.root.visible&&ze.cover&&Se.push(ze.cover),P[ze.i]&&Se.push(P[ze.i]);let Ye=$.reciprocal?3:$.inset;I0(ue,L0($.a,ve,Ye,Y.both),Se,xe*Y.weight,m)}}function uu(W,Te){if(!b||!Te||!p||!f)return[];ue=Te;let P=d==null?0:wr((W-d)/1e3,0,.175),H=l==null;if(H||d==null||Math.abs(W-l)>=15e3){let We=sc(),yt=y===0?.62:y===1?.29:.13;l=W,a.set(12*We.x,12+8*We.altitude,4),s.set(ga[y].key).lerp(o.set(11323903),yt*(1-We.day)).lerp(o.set(16755817),yt*We.warmth).lerp(o.set(16775665),yt*We.white)}let $=H||ie?1:1-Math.exp(-P*1.8);n.position.lerp(a,$),n.color.lerp(s,$),_+=P,d=W;let Y=_,G=_-I;ke(),U==="march"&&G>=he&&(Cr("ready"),G=0),y===0&&(U==="win"||U==="lose")&&!Le&&(G>1.16&&N>.001&&!me&&Ie(0,1.02),G>=1.53&&qs());let oe=1-Math.exp(-(re?13:8.4)*P);if(ae+=oe*(de-ae),q+=oe*(ee-q),y===0){let We=U==="win"||U==="lose";Xe=Rt(He,We?1:0,ie?1:je(G/(We?1.06:.66))),ge=Rt(Ce,U==="lose"?1:0,ie?1:je(G/(We?.46:.73)))}if(y===0){let We=ge*Xe;c.intensity=ga[0].ambient*(1-.49*We),n.intensity=ga[0].light*(1-.42*We),h.intensity=1.91*(1-.17*We)}Ae();let xe=U==="march"?je(G/Math.max(.1,he)):["ready","win","lose"].includes(U)?1:0,ve=!ie&&y===2&&_<B,Se=w.step(ie?0:_,{shot:N,eye:K,w:p,h:f,header:x,gate:Xe,publicAim:ve?k:null,march:xe,loss:ge,focus:ve?J:F,selected:L,gone:D,state:ve?k==null?"noted":"armed":U,history:O,age:G,active:ne,spoken:X,still:ie,snapLights:be,dt:P,subjects:Pe?.ids||[],fixed:ie||Ue,onThunder:t,cast:y===2?R:null,project:Me,height:R[ve?J:F]?.height});if(be=!1,C&&C(ie?0:_,K.pitch,Se),y===2){let We=Se*(1-.33*N);c.intensity=ga[2].ambient+We*.87,n.intensity=ga[2].light+We*1.51,h.intensity=1.044+We*.067}pe.material.opacity=y<2&&!ie&&_-Mt<1.04?.84*(1-je((_-Mt)/1.04)):0;for(let We of R)Xo(We,Y,P,G);A0(se,p,x,v);let ze=y===1&&G<4.4&&ne!=null&&(U==="caught"||U==="miss")?R[ne]:null,Ke=E(Y,!!ze,ze?.root.position,ie,Ue||ie,ze?.height),lt=()=>{Zo();for(let We of se)We&&Ve.draw(ue,We,Ke?.power||0)};return y===2&&V.length&&Zo(!0),e(r,i,y,Y,Ke,N,Se),lt(),se}function hu(){d=null,Je()}function du(){T&&gs(T),T=null,R=[],b=null,se=[],ue=null,n.shadow.dispose?.()}return{accept:Wo,resize:qe,frame:uu,wave:qn,pan:jo,release:Je,pause:hu,overview:Aa,dispose:du,hit:(W,Te)=>T0(se,W,Te),zoom:()=>N,active:()=>!ie&&(!!me||!!Pe||U==="march"||!!re||R.some(W=>W.motion||W.hello!=null)||_-I<2.5),view:()=>({phase:U,zoom:N,focus:F,gate:Xe,loss:ge,actors:R.map(W=>[W.root.position.x,W.root.position.z])})}}function pc(e,t=!1){if(t)return p0(e);let r={alpha:!0,antialias:!0,powerPreference:"high-performance"},i=e.getContext("webgl2",r);if(!i)throw Error("Use software surface");let n=new Wm({canvas:e,context:i,...r});return n.shadowMap.enabled=!0,n.shadowMap.type=Gh,n.outputColorSpace=lr,n.setClearColor(0,0),[n,f0(n)]}function Id(e,{paused:t,thunder:r,preview:i=!1}={}){let n=e.parentElement,a=e.closest(".parlor"),s=document.createElement("canvas"),o=document.createElement("canvas"),l=o.getContext("2d");e.replaceChildren(s,o);let c=null,h,p,f,x=!0,v=!1,g=0,m=0,u=!0,_=null,d=null,y=[],M,b=0,S=0,E=0,T=0,w=0,C=!0,R=!1,A=1,L=[];function U(K,ne,ie,N){K.addEventListener(ne,ie,N),L.push(()=>K.removeEventListener(ne,ie,N))}function I(K){if(c){try{h.dispose?.(),c.dispose()}catch{}c=null}if(K){let ne=document.createElement("canvas");e.replaceChildren(ne,o),[p,h]=pc(ne,!0)}else[c,h]=pc(s),p=c;e.dataset.surface=c?"gl":"cpu",S=0,E=0,u=!0}try{I(!1)}catch{I(!0)}f=g1((...K)=>h(...K),r);function F(){let K=e.getBoundingClientRect(),ne=Math.round(K.width),ie=Math.round(K.height);if(!ie||!ne)return!1;let N=i?null:n.querySelector(".board-inner");if(!i&&!N)return!1;let me=N?.getBoundingClientRect()||K;return T=Math.max(0,me.top-K.top),w=Math.max(0,K.bottom-me.bottom),A=Math.min(devicePixelRatio||1,2,1700/Math.max(ne,ie)),(S!==ne||E!==ie)&&(S=ne,E=ie,p.setPixelRatio(c?Math.min(A,1.75):A),p.setSize(ne,ie,!1),o.width=Math.round(A*ne),o.height=Math.round(A*ie)),f.resize(ne,ie,T,w),d&&(d.style.cssText="left:"+(K.left-me.left)+"px;top:"+(K.top-me.top)+"px;width:"+ne+"px;height:"+ie+"px"),u=!1,!0}function D(K){for(let[ne,ie]of y.entries()){let N=K[ne],me=!!N?.visible;if(ie.hidden===me&&(ie.hidden=!me),!me)continue;let Ue=Math.floor(Math.min(N.left,N.x)),Xe=Math.floor(Math.min(N.top,N.y)),ge=Math.ceil(Math.max(N.right,N.x+N.w)),He=Math.ceil(Math.max(N.bottom,N.y+N.h)),Ce="left:"+Ue+"px;top:"+Xe+"px;width:"+(ge-Ue)+"px;height:"+(He-Xe)+"px";ie._bounds!==Ce&&(ie._bounds=Ce,ie.style.cssText=Ce)}}function O(){g&&cancelAnimationFrame(g),g=0,C=!1,f.pause(),M=null}function V(){return document.hidden||t?.()||!e.isConnected}function X(){if(x){if(c)try{I(!0),Q(performance.now());return}catch{}O(),v=!0,e.hidden=!0,n.classList.remove("painted");for(let K of y)K.hidden=!1,K.style.cssText=""}}function Q(K){if(u&&!F())return;l.setTransform(A,0,0,A,0,0),l.clearRect(0,0,S,E);let ne=f.frame(K,l);i||D(ne),n.classList.add("painted"),e.dataset.camera=f.zoom()>.06?"focus":"overview",m=K}function ae(K){if(g=0,!x||v)return;if(V())return O();let ne=_?.options.still?6:c?f.active()?40:24:12;if(u||K-m>=1e3/ne)try{Q(K)}catch(ie){console.warn("Scene fallback",ie.name),X()}!v&&!_?.options.still&&de()}function de(){!x||v||!_||V()||(C||(C=!0,u=!0),g||(g=requestAnimationFrame(ae)))}let q=typeof ResizeObserver<"u"?new ResizeObserver(()=>{u=!0,de()}):null;q?.observe(e);function ee(K,ne={}){if(!x)return;let ie=n.querySelector(".scene-keys");if(d!==ie&&(q?.disconnect(),q?.observe(e),d=ie,d&&q?.observe(d.parentElement),y=d?[...d.children]:[],u=!0),!v){_?.options.chosen?.length&&!ne.chosen?.length&&V()&&l.clearRect(0,0,o.width,o.height),_={view:K,options:ne};try{if(u&&!F())return;f.accept(K,{...ne,restore:ne.restore||R}),R=!1,V()||Q(performance.now())}catch(N){console.warn("Scene update fallback",N.name),X()}de()}}function re(K){let ne=e.getBoundingClientRect();return[K.clientX-ne.left,K.clientY-ne.top]}U(n,"pointerdown",K=>{!K.isPrimary||K.button!==0||K.target.closest(".seat")||!i&&!K.target.closest(".board-inner")||(M={x:K.clientX,y:K.clientY,k:K.pointerId})}),U(n,"pointermove",K=>{if(!M||K.pointerId!==M.k)return;let ne=K.clientX-M.x,ie=K.clientY-M.y;Math.hypot(ne,ie)<5&&!M.gesture||(M.gesture||n.setPointerCapture?.(K.pointerId),M.gesture=!0,f.pan(ne/S,ie/E))});let he=()=>{M&&(M.gesture&&(b=performance.now()+308),M=null,f.release())};return U(n,"pointercancel",he),U(n,"pointerup",he),U(n,"lostpointercapture",he),U(n,"click",K=>{if(v||V()||K.detail===0||!i&&!K.target.closest(".board-inner"))return;if(performance.now()<b){K.stopPropagation();return}let ne=y.indexOf(K.target.closest(".seat")),ie=f.hit(...re(K))||(ne<0?null:{index:ne,label:!1});if(!ie){f.zoom()>.01&&f.overview(),K.stopPropagation();return}let N=y[ie.index];if(i||!ie.label&&!_.options.aiming&&(N?.dataset.act==="guestInfo"||N?.dataset.act==="seat"||N?.dataset.act==="removeBot"||!N?.dataset.act)){f.wave(ie.index),K.stopPropagation(),de();return}if(!N||N.tagName!=="BUTTON"||N.disabled){K.stopPropagation();return}K.target.closest(".seat")!==N&&(K.stopPropagation(),N.click())},!0),U(s,"webglcontextlost",K=>{K.preventDefault(),x&&c&&X()}),U(document,"visibilitychange",()=>{document.hidden?(R=!0,O()):(_&&ee(_.view,{..._.options,restore:!0}),de())}),U(window,"resize",()=>{u=!0,de()}),{update:ee,overview:f.overview,refresh(){V()?O():de()},dispose(){x&&(x=!1,O(),q?.disconnect(),L.forEach(K=>K()),f.dispose(),h.dispose?.(),c&&(c.dispose(),c.forceContextLoss?.()),e.replaceChildren(),n.classList.remove("painted"))}}}var gc=10380867,ci=15841890,Ur=16767627,Ao=1842476,jr=16764530,va=8384228,mc=16734012,x4={avalon:{rock:5588545,stone:15055475,base:3616836,edge:16300370,water:4032143,bright:16767866},undercover:{rock:2114635,stone:7391930,base:1125434,edge:14791533,water:1402741,bright:9764850},cipher:{rock:2434619,stone:13396818,base:2236727,edge:13533271,water:3159628,bright:16740430}},Vn={avalon:{title:"日蚀王庭",name:"阿瓦隆",yaw:-.42,pitch:.4,sky:"#ffb44b",light:"#ffdc85",dark:"#54251b"},undercover:{title:"假面之夜",name:"谁是卧底",yaw:-.35,pitch:.37,sky:"#46dfd3",light:"#b2fff5",dark:"#0a464e"},cipher:{title:"雾港警署",name:"无间风云",yaw:.38,pitch:.38,sky:"#ff5049",light:"#ffd7a2",dark:"#641525"}};function _4(e,t){let{drum:r,at:i,box:n}=e,a=x4[t];r(0,-57,0,123,13,gc,24,153,z),r(0,-44,0,156,7,a.base,24,158),r(0,-37,0,160,4,ci,32,171,z),r(0,-33,0,171,20,a.base,32,187),r(0,-16,0,185,4,a.edge,32,190,z),r(0,-12,0,189,10,Ao,40,189),r(0,-3,0,190,3,Ur,48,188,z),r(0,0,0,184,1,a.water,48,184,xo);let s=zn(208),o={avalon:[8436653,2910580,3571856,16109193],undercover:[3185049,1261399,1997184,16502149],cipher:[6699077,1910585,8533048,16747097]}[t];for(let l=0;l<320;l++){let c=s()*at,h=60+s()*112,p=Math.cos(c)*h,f=Math.sin(c)*h,x=2+s()*14,v=.5+s()*1.6,g=o[l%13===0?3:l%3];e.face([[p-x,1.2,f],[p,1.2,f+v],[p+x,1.2,f],[p,1.2,f-v]],g,l%13===0?et:0)}for(let l=0;l<36;l++)i(0,0,0,at*l/36,()=>{let c=l%3===0;n(0,c?-11:-9,189,c?5:2,c?7:3,2,c?a.bright:a.edge,c?et:z),c&&n(0,-29,180,17,8,3,a.edge,z)})}function Ms(e,t,r,i,n,a=3233600){let{drum:s}=e;s(t,r,i,n*.05,n*.45,5718832,5);for(let o=0;o<3;o++)s(t,r+n*(.18+o*.2),i,n*(.23-o*.035),n*.42,o===2?a+791046:a,7,0)}function hn(e,t,r,i,n=1,a=jr){let{drum:s,glow:o}=e;s(t,r,i,3*n,20*n,gc,6,1.4*n,z),s(t,r+18*n,i,3*n,8*n,a,6,4*n,et),s(t,r+26*n,i,5*n,5*n,ci,6,0,z),o(t,r+22*n,i,24*n,a,.77)}function Eo(e,t,r,i,n,a,s,o,l=!1){for(let c=0;c<n;c++)e.at(0,0,0,at*c/n,()=>{e.pane(0,t,r,a+3,s+2,Ao,0),e.pane(0,t+1,r+.6,a,s,o),l&&e.face([[-a/2,t+s,r+.6],[a/2,t+s,r+.6],[0,t+s+6,r+.6]],o,et),c%2===0&&e.glow(0,t+s*.5,i,a*2.3,o,.42)})}function y4(e,t){let{at:r,drum:i,box:n,glow:a,beam:s,flag:o,accent:l}=e,c=zn(781),h=3360090,p=14069369,f=15648130;i(0,1,-13,127,43,6837579,14,114,0,9275991);for(let v=0;v<18;v++){let g=v*at/18,m=112+c()*19,u=15+c()*28,_=Math.cos(g)*m,d=Math.sin(g)*m-13;d>58&&Math.abs(_)<42||(i(_,1,d,24+c()*10,u,c()>.4?10188628:7561547,6,18+c()*11,0,8881736,g),v%3!==1&&Ms(e,_,u,d,27+c()*24))}i(0,42,-14,108,5,f,12,106,z),i(0,47,-14,100,4,8546379,12,99,0,13738352);function x(v,g,m,u,_,d,y=jr,M=!1){r(v,m,g,0,()=>{let b=u>=20?10:8;i(0,0,0,u+4,7,gc,b,u+2,z),i(0,7,0,u,_-7,p,b,u*.88),i(0,_-8,0,u,4,Ur,b,u,z),i(0,_-4,0,u,5,6638404,b,u+3),i(0,_,0,u+4,4,f,b,u+3,z),Eo(e,_-27,u*.93,u,b,u*.19,12,y,!0),_>80&&(i(0,_-50,0,u,3,ci,b,u,z),Eo(e,_-81,u*.94,u,b,u*.17,17,16689225,!0)),i(0,_+4,0,u+6,d*.78,h,b,u*.21),i(0,_+4+d*.78,0,u*.27,d*.22,ci,b,0,z);for(let S=0;S<b;S+=2){let E=at*S/b;s([Math.sin(E)*(u+5),_+5,Math.cos(E)*(u+5)],[0,_+d+5,0],.95,Ur,3,z)}i(0,_+d+3,0,1.3,M?24:8,Ur,5,1,z),M?o(0,_+d+26,0,36,"#c23c28"):a(0,_+d+11,0,8,Ur,.53)})}i(-7,50,-34,56,56,9855821,8,51),i(-7,106,-34,54,6,Ur,8,55,z),x(-7,-34,109,30,75,59,jr,!0);for(let v=0;v<10;v++)r(-7,0,-34,v*at/10,()=>{n(0,109,28,4,46,4,15122291,z),n(0,51,54,6,58,6,14724200),e.pane(7,65,54,4,25,16767857)});x(46,-48,52,16,92,44),x(-58,-31,50,19,77,48),x(12,-80,52,15,85,46),x(-87,10,42,14,53,36),x(76,16,47,20,63,54);for(let v=-3;v<=3;v++)v&&r(0,0,-11,v*.355,()=>{n(0,49,82,30,26,12,p),n(0,74,82,32,3,15,ci,z);for(let g=-1;g<=1;g++)n(g*10,77,83,5,6,11,f);e.pane(0,56,88.4,4,12,16752190)});for(let v of[-1,1])x(25*v,61,49,14,45,31);n(0,50,55,29,40,17,10972479),n(0,87,55,30,4,19,ci,z),e.pane(0,50,64,17,25,16756032),e.face([[-8.5,75,64],[8.5,75,64],[0,83,64]],jr,et),a(0,65,68,47,16757572,.92),t?.gate&&t.gate(e);for(let v=0;v<11;v++)n(0,42-v*3.5,76+8.4*v,28,7,9,10519392,0,15715205);for(let v of[-17,17])if(s([v,55,75],[v,20,163],2.4,ci,5,z),!t?.gate)for(let g=0;g<4;g++)hn(e,v,48-g*11,81+25*g,.64);for(let[v,g,m]of[[-99,47,41],[85,57,42],[-58,62,50],[26,84,34],[-95,-60,45]])Ms(e,v,43,g,m),Ms(e,v-12,44,g+4,m*.7,4744522);for(let v=0;v<8;v++){let g=v*2.41;i(160*Math.cos(g),.8,160*Math.sin(g),9+v%3,7,6447187,5,4)}l("birds",0,0,0,{count:5})}function b4(e,t){let{at:r,drum:i,box:n,roof:a,beam:s,pane:o,flag:l,glow:c,accent:h}=e,p=15190943,f=3310983,x=9684910,v=1324617;function g(_,d,y,M,b,S){n(_,d,y,M,b,S,v),n(_,d+b,y,M+4,4,S+5,ci,z,x)}function m(_,d,y,M){let b=0;for(let S=1;S<=5;S++){let E=S*Math.PI/10,T=M*(Math.sin(E)-Math.sin(b));i(_,d+M*Math.sin(b),y,M*Math.cos(b),T,f,16,S===5?0:M*Math.cos(E),Yt);for(let w=0;w<8;w++){let C=w*at/8,R=A=>[_+(M+1)*Math.cos(C)*Math.cos(A),d+(M+1)*Math.sin(A),y+(M+1)*Math.sin(C)*Math.cos(A)];s(R(b),R(E),1.15,Ur,4,z)}b=E}i(_,d+M,y,M*.22,4,ci,10,M*.24,z),i(_,d+M+4,y,M*.15,10,va,8,M*.13,et),i(_,d+M+14,y,M*.18,13,Ur,8,0,z),c(_,d+M+10,y,22,va,.75)}function u(_,d,y,M,b,S){for(let E=0;E<=M;E++){let T=_+b*E;i(T,d,y,3,S,p,8,2.7),n(T,d+S-6,y,8,6,8,Ur,z),E<M&&(s([T,d+S-6,y],[T+b*.5,d+S+1,y],2,p),s([T+b*.5,d+S+1,y],[T+b,d+S-6,y],2,p),o(T+b/2,d+4,y-5,7,S*.54,jr),c(T+b/2,d+11,y,17,jr,.64))}n(_+M*b/2,d+S,y,M*b+8,5,8,p,z)}g(0,1,-36,209,15,131),g(-74,1,11,88,9,74),g(93,1,5,58,9,61),i(8,20,-42,64,65,v,12,62),i(8,82,-42,65,6,p,16,65,z),i(8,88,-42,58,29,6068114,16,57),r(8,88,-42,0,()=>Eo(e,4,58,58,16,7,17,va,!0)),i(8,115,-42,61,6,Ur,16,61,z),m(8,121,-42,57),n(2,19,6,118,46,54,v),n(2,63,6,128,7,61,p),a(2,70,6,122,25,59,27,8,f,Yt),u(-50,20,42,6,18,38);for(let _ of[-46,54])i(_,62,16,22,31,v,12,21),r(_,62,16,0,()=>Eo(e,7,22,22,8,5,15,jr)),i(_,90,16,24,5,Ur,12,24,z),m(_,95,16,22);r(-81,13,4,0,()=>{n(0,0,0,31,138,31,10450519);for(let _ of[-15,15])for(let d of[-15,15])n(_,0,d,4,140,4,p);for(let _=0;_<4;_++)r(0,0,0,_*at/4,()=>{for(let d=0;d<3;d++)o(0,35+27*d,15.7,5,12,3288120,0);o(0,109,15.7,14,14,va)});n(0,135,0,40,7,40,Ur,z),t?.bell?t.bell(e):n(0,142,0,22,37,22,jr,et);for(let _ of[-13,13])for(let d of[-13,13])n(_,141,d,5,34,5,p);n(0,174,0,38,6,38,Ur,z),a(0,180,0,43,56,43,0,0,2653053,Yt),s([0,236,0],[0,254,0],1.5,Ur,5,z),l(0,253,0,27,"#50dfbc"),c(0,156,0,54,jr,.86)}),r(83,19,-39,0,()=>{n(0,0,0,36,58,55,v),u(-14,0,33,2,14,34),m(0,58,0,27)}),r(8,0,-42,Math.PI,()=>{Eo(e,33,63,64,16,7,27,jr,!0);for(let _=0;_<16;_++)r(0,0,0,(_+.5)*at/16,()=>{n(0,20,63,4,62,4,p),n(0,66,63,7,9,7,ci,z)})});for(let _ of[-112,-124,-135])hn(e,-42,1,_,.95,va);for(let _ of[-77,-50,32,58])Ms(e,_,9,-99,31+Math.abs(_)/4,1527372);for(let _=-6;_<=6;_++){let d=14+28*Math.cos(_/6*Math.PI/2),y=_*15;n(y,d-5,75,15.5,6,28,7180162,0,p),_%3===0&&n(y,1,75,11,d-5,22,4681841);for(let M of[62,88])n(y,d,M,2.7,9,2.7,ci,z),_<6&&s([y,d+9,M],[y+15,23+28*Math.cos((_+1)/6*Math.PI/2),M],1.7,ci,4,z);_%4===0&&hn(e,y,d,88,.72,va)}for(let _=0;_<5;_++)Ms(e,115+_*6,1,45-_*20,37+_%2*17,1267546),Ms(e,-128+_*5,1,-45-_*13,28+_*4,2313549);for(let _ of[-120,125]){let d=()=>{let y=[[-48,20,0],[-38,7,0],[-19,5,0],[19,5,0],[38,8,0],[47,19,0]];for(let M=0;M<y.length-1;M++){let[b,S]=y[M],[E,T]=y[M+1];n((b+E)/2,0,0,E-b,Math.min(S,T),10,Ao);for(let w of[-1,1])s([b,S,w*5],[E,T,w*5],1.4,Ur,4,z)}n(0,5,0,18,6,12,10631232),hn(e,27,8,0,.62)};_===125&&t?.gondola?t.gondola(e,d):r(_===125?10:0,1,_,.12,d)}for(let _=0;_<5;_++)hn(e,Math.cos(_*1.25)*149,2,Math.sin(_*1.25)*147,.77,_%2?jr:va);h("lanterns",0,0,0,{count:12})}function M4(e,t){let{at:r,drum:i,box:n,beam:a,roof:s,pane:o,face:l,glow:c,accent:h}=e,p=4666949,f=2639448,x=2368314,v=zn(218),g=16733006;function m(u,_,d,y,M,b,S,E=0){r(u,0,_,0,()=>{if(n(0,6,0,d,M-6,y,b,0,6636372),n(0,M-5,0,d+1.6,4,y+1.6,Ao),n(0,M,0,d*.74,5,y*.78,4999256),E===1){for(let T=0;T<3;T++)n(0,M+T*8,0,d*(.8-.18*T),9,y*(.8-.18*T),8606036);a([0,M+20,0],[0,M+48,0],1.1,gc,5,z),i(0,M+45,0,2.3,4,g,5,1,et),c(0,M+47,0,19,mc,.85)}else if(E===2){n(0,M-.4,0,d+1.2,2,y+1.2,g,et);for(let T of[-1,1])n(T*d*.47,13,y*.501,1.5,M-12,2,g,et)}for(let T=0;T<4;T++)r(0,0,0,at*T/4,()=>{let w=T%2===0?d:y,C=(T%2===0?y:d)/2+.28;for(let R=0;R<S;R++){let A=(R-(S-1)/2)*(w-6)/S;o(A,12,C-.18,(w-8)/S*.76,M-18,1515055,0);for(let L=19;L<M-9;L+=11){if(v()<.51)continue;let U=v();o(A,L,C,(w-6)/S*.59,4.5,U<.56?16757607:U<.8?g:7061217,et)}}if(E===3)for(let R=0;R<2;R++){let A=R*M*.41+11,L=(R+1)*M*.41+11;for(let U of[-1,1])a([-U*w*.49,A,C+1],[U*w*.49,L,C+1],1.17,16762020,4,et)}})})}i(0,1,-52,112,9,p,14,111),n(0,1,-9,254,12,84,f),n(0,11,-9,253,2.6,84,15114861,z);for(let u of[[-101,-42,28,33,107,f,3,1],[-68,-82,31,30,161,p,4,2],[-31,-56,37,37,210,x,4,3],[7,-95,24,28,134,f,3,0],[51,-64,46,43,221,p,5,1],[94,-42,29,32,150,x,3,2],[2,-38,33,39,103,p,4,0],[-75,-20,34,30,72,p,3,0],[61,-14,35,36,94,f,4,2],[112,-11,26,35,63,p,3,0],[-100,15,22,21,44,f,3,2],[22,1,33,28,61,Ao,3,1]])m(...u);for(let u=-5;u<=5;u+=2)hn(e,u*22,13,33,.69,16760691);n(0,13,28,247,3,3,g,et),r(t?.landscape?62:-33,13,t?.landscape?24:8,0,()=>{i(0,0,0,16,63,11301203,8,11);for(let u=0;u<3;u++)i(0,15+u*17,0,15-u,4,mc,8,14-u,et);i(0,61,0,15,6,x,10),i(0,67,0,9,14,16768151,10,10,et),i(0,81,0,15,17,8731445,8,0),c(0,74,0,50,16760696,.96),h("beacon",0,75,0),t?.lens&&t.lens(e)}),t?.landscape||r(-16,1,98,-.09,()=>{let u=[[-55,0,-9],[46,0,-9],[51,0,0],[46,0,9],[-55,0,9],[-58,0,0]],_=[[-72,15,-15],[58,15,-15],[71,15,0],[58,15,15],[-72,15,15],[-78,15,0]];e.loft(u,_,5317677,0,13398336),n(26,15,0,38,13,21,8860466),n(26,28,0,46,4,25,2367795);for(let y=0;y<6;y++)o(y*6+11,19,11,3.8,5,jr,et);function d(y,M,b,S){a([y,14,0],[y,M+7,0],1.8,3941669,6);let E=6;for(let T=0;T<E;T++){let w=(U,I)=>{let F=U/E;return[y+(I?1:-.21)*b*(1-.62*F)+Math.sin(F*3.14)*6,S+F*(M-S)+(I?-10:2),5+Math.sin(F*3.14)*4]},C=w(T,!1),R=w(T,!0),A=w(T+1,!0),L=w(T+1,!1);l([C,R,A,L],T%2?15418932:16738112,jl),a(C,R,1.25,8267811,4),a(C,L,1,Ur,4,z),a(R,A,.9,jr,4,z)}c(y,M+5,0,12,jr,.72)}d(-45,94,24,34),d(-13,131,35,38),hn(e,-62,16,4,.72,mc),hn(e,51,16,1,.68)});for(let u=0;u<4;u++){let _=121+u*10,d=77-u*16;t?.dock?t.dock(e,_,d,u):hn(e,_,1,d,.67,mc)}h("storm",0,0,0)}var v1={avalon:y4,undercover:b4,cipher:M4},Pd=new Map;function x1(e,t){if(!Object.hasOwn(v1,e))throw Error("Unknown miniature");return cs(e,r=>{t?.landscape||_4(r,e),v1[e](r,t)})}function vc(e,t=!1){return t?x1(e,{landscape:!0}):(Pd.has(e)||Pd.set(e,x1(e)),Pd.get(e))}var Dd=["avalon","undercover","cipher"];function xc(e,t,r=0,i=0){let n=Math.max(120,t-r-i),a=e/n>1.18,s=Math.max(1,Math.min(e/(a?17.6:10),n/(a?10.2:14.9))),o=Math.min(e,s*(a?23:12.25)),l=a?o*.313:o*.266,c=Math.max(0,520-n)*.039;return{zones:Dd.map((p,f)=>{let x=e*.5+(f===1?-l:f===2?l:0),v=r+n*(a?f?.49:.346:f?.566:.253),g=r+n*(a?f?.685:.536:f?.706:.38)+c,m=r+n*(a?f?.153:0:f?.384:0)+(!a&&f?c:0),u=Math.floor(Math.min(e*(a?.303:f?.462:.654),a?l-4:f?l*2-4:e,Math.max(138,s*(a?6.33:f?5.33:6.3)))),_=Math.round(x-u/2);return{id:p,left:_,top:Math.round(m),width:u,height:Math.round(g)-Math.round(m),x,y:v}}),wide:a,unit:s,hub:r+n*(a?.857:.865),area:n,top:r,bottom:i,w:e,h:t}}var _c=[16763496,7667686,16744544],Co=2502727,Ud=11893828,S4=16768914,xa=12619089,_1=[4732997,1459802,2439253],w4=[6848845,2722424,4547703],T4=new Ne;function E4(e,t,r,i,n,a){e.drum(t,r,i,n*.048,n*.47,5652552,5);for(let s=0;s<3;s++)e.drum(t,r+n*(.13+.213*s),i,n*(.266-s*.046),n*.46,kt(a,.67+.22*s),6,0,!1,s*.42)}function y1(e,t,r,i,n,a,s=.9){return t.drum(r,.035,i,.106,n,Co,6,.076),t.drum(r,.035+n-.06,i,.1,.046,xa,6),t.drum(r,.035+n,i,.074,.165*s,a,6,.085,!0),t.drum(r,.035+n+.165*s,i,.105,.082,Ud,6,.019),Vt(e,r,.035+n+.084,i,.95,a,.81)}function b1(e){let t=new Map,r=[];e.traverse(n=>{let a=n.material;if(a&&!n.userData.beamBlocker){if(a.transparent){r.push([a,a.opacity,a.uniforms?.power?.value]);return}if(!t.has(a)){let s=a.clone();s.onBeforeCompile=a.onBeforeCompile,t.set(a,s)}n.material=t.get(a)}});let i=-1;return n=>{if(i!==n){i=n,e.visible=n>0;for(let a of t.values())a.opacity=n,a.transparent!==n<1&&(a.transparent=n<1,a.needsUpdate=!0);for(let[a,s,o]of r)a.opacity=s*n,o!=null&&(a.uniforms.power.value=o*n)}}}function M1(e,t,r,i,n,a){let s=it(e),o=it(s);o.rotation.y=a;let l=xt(o),c=xt(s),h=[],p=t(r,!0),f=n*(i===0?.0158:.0133),x=rr(113+i);for(let m of p.faces){let u=m.vertices.map(b=>[b[0]*f,b[1]*f,b[2]*f]),[_,d,y]=m.rgb,M=T4.setRGB(_/255,d/255,y/255,lr);m.material===2&&M.multiplyScalar(1.03),m.material===1&&M.multiplyScalar(.83),m.material===4&&M.multiplyScalar(1.15),l.tri(u,M,m.material===1)}l.flush();for(let{at:m,color:u,r:_,strength:d}of p.glows)_<19||Vt(o,m[0]*f,m[1]*f,m[2]*f,f*_*2.04,u,d*.82);for(let{at:m,color:u,length:_}of p.flags)h.push(Mo(o,m[0]*f,m[1]*f,m[2]*f,u,_*f*1.45,_*f*.66)),Bn(o.children[o.children.length-1]);let v=n*(i?1.79:2.2),g=i===0?7631705:i===1?5605762:5268859;c.drum(0,-.94,0,v*.93,.89,_1[i],14,v),c.drum(0,-.13,0,v+.016,.103,g,14,v),i===1&&c.drum(0,-.07,0,v,.085,1469817,16,v);for(let m=0;m<21;m++){let u=m*Ct/21,_=Math.cos(u),d=Math.sin(u);if(d>.55&&Math.abs(_)<.58)continue;let y=.26+x()*.42,M=_*v,b=d*v;c.stone(M,-.35,b,.19+x()*.26,y,.32,kt(_1[i],1+x()*.45),u),m%3!==2&&i!==2&&(c.stone(M,y-.41,b,.24,.17,.23,kt(w4[i],.88+x()*.33),u+.3),d<.28&&E4(c,M,y-.31,b,.52+x()*.93,i?1532513:2382935))}if(i===2){for(let u of[-1,1]){c.block(.97*u,0,.62,1.07,.09,.19,9919822);for(let _=0;_<6;_++)c.block((.56+_*.157)*u,.089,.62,.105,.025,.09,16755815,0,!0)}let m=p.accents.find(u=>u.type==="beacon");if(m){let[u,_,d]=m.at,y=it(o,u*f,(_-1)*f,d*f),M=it(y,0,0,10*f),b=new ca(.022,.51,1,18,1,!0),S=new er({transparent:!0,depthWrite:!1,side:Zt,blending:$r,uniforms:{power:{value:.5}},vertexShader:"varying float along;void main(){along=.5-position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float along;uniform float power;void main(){gl_FragColor=vec4(1.,.85,.56,power*pow(1.-along,1.7));}"}),E=new Pt(b,S);E.scale.y=3.78,E.rotation.x=-1.36,E.position.set(0,-E.scale.y/2,0).applyQuaternion(E.quaternion),E.renderOrder=2,E.userData.harbour=!0,M.add(E),Vt(M,0,0,.004,.53,16772530,.81),h.push(T=>{y.rotation.y=.81*Math.sin(T*.55)-a})}}return c.flush(),ir(s,0,-.505,0,v*3.5,v*3.25,464425,.83,!0),{root:s,radius:v,dim:b1(s),update(m){for(let u of h)u(m)}}}function S1(e,t,r,i){let n=it(e,t,0,r),a=xt(n);n.scale.setScalar(i);let s=(o,l,c,h,p=36,f=!1)=>a.drum(0,l,0,o,c,h,p,o,f);s(1.94,-.84,.53,Co),s(2.03,-.33,.09,Ud),s(2.08,-.25,.12,2371914),s(2.075,-.134,.065,xa),s(2.025,-.074,.07,3621206),s(1.8,-.003,.017,xa),s(1.765,.014,.009,2175048),s(1.48,.023,.008,9856063),s(1.45,.031,.008,2306894);for(let o=0;o<24;o++){let l=o*Ct/24,c=Math.sin(l),h=Math.cos(l);if(a.block(c*1.912,.002,h*1.912,o%3?.036:.09,.018,o%3?.095:.135,o%3?xa:S4,l,o%3===0),o%3)continue;let p=(x,v)=>[h*x+c*v,.045,-c*x+h*v],f=p(0,o%2?1.04:1.42);a.tri([p(-.31,.43),f,p(0,.256)],9922111),a.tri([p(0,.256),f,p(.31,.43)],14921065)}s(.6,.046,.016,xa,16),s(.536,.062,.01,Co,16);for(let o of[-1,1]){y1(n,a,o*1.76,.79,.34,16761434);for(let l=0;l<4;l++){let c=.72+l*.161;a.block(Math.sin(c)*o*1.97,0,Math.cos(c)*1.97,.27,.18,.105,5325137,o*c),a.block(Math.sin(c)*o*1.97,.18,Math.cos(c)*1.97,.28,.038,.118,xa,o*c)}}return a.flush(),ir(n,0,-.51,0,6,5.82,398374,.9,!0),n}function w1(e,t,r,i,n,a){let s=r.x-t.x,o=r.z-t.z,l=Math.hypot(s,o),c=it(e,t.x,0,t.z),h=xt(c);c.rotation.y=Math.atan2(s,o);let p=Math.min(l*.36,i*.96),f=Math.max(p+.42,l-n),x=f-p,v=a?.919:1.04,g=(f+p)/2,m=Math.ceil(x/.312),u=x/m;h.block(0,-.233,g,v,.235,x+.11,2629943),h.block(0,-.182,g,v+.026,.05,x+.08,11301185);for(let S=0;S<m;S++){let E=p+(S+.5)*u;h.block(0,.005,E,v-.1,.037,u*.956,[6180945,7100243,7494740,6312022][S%4]),S%3===1&&h.block(0,.043,E,.068,.012,.068,16764281,Ht/4,!0)}let _=f-.87,d=Math.min(_,a?Math.max(2.43,1.32*l/Math.abs(s)):4.1),y=Math.round((_-d)/2.8);for(let S of[-1,1]){let E=S*v*.5;h.block(E,.008,g,.096,.069,x+.039,Ud),h.block(E,.078,g,.025,.012,x,16764281,0,!0);for(let T=0;T<=y;T++){let w=y?d+T*(_-d)/y:(d+_)/2;h.block(E,-.92,w,.18,.997,.192,Co),y1(c,h,E,w,.22,_c[a],.9)}}h.drum(0,-.55,f,.67,.56,Co,12,.715),h.drum(0,.009,f,.733,.036,xa,12),h.drum(0,.046,f,.664,.019,3880770,12),h.block(0,-.32,f+.53,.82,.35,1.12,6837581),h.flush();let M=b1(c);ir(c,0,-.506,g,v*2.36,x+1.1,331294,.68,!0);let b=ir(c,0,.068,0,1.38,1.87,_c[a],0);return{dim:M,focus(S,E){b.position.z=Math.min(f,Math.max(p,S*(l-n+.047)+.16)),b.material.opacity=E*.74}}}var kd={dawn:[2434643,16757654,1586523,5277088,6444413,16767428],day:[1059157,10216427,735590,2394513,3235449,16773071],dusk:[2366280,16749146,2105418,5455475,6437203,16761991],night:[527910,4282763,464942,737618,1518920,16768416]};function E1(e,t){return(t===1?[268842,5622713,333609,942439,1065554,16771001]:t===2?[658724,14576216,725032,2701136,2369340,16764598]:t===0?kd.dusk:kd[e]||kd.night).map(i=>new Ne(i))}var T1=`
 varying vec3 pt;varying vec2 clip;
 void main(){
    pt=(modelMatrix*vec4(position,1.)).xyz;
    vec4 p=projectionMatrix*viewMatrix*vec4(pt,1.);
    clip=p.xy/p.w*.5+.5;
    gl_Position=p;
 }`,A1=`
 varying vec3 pt;varying vec2 clip;
 uniform vec3 zenith,rim,deep,lagoon;
 uniform float time,night;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float noise2(vec2 p){
    vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y);
 }`,A4=A1+`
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
 }`,C4=A1+`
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
 }`;function C1(e,t,r,i,n,a){let[s,o,l,c,h]=i,p=it(e),f={time:{value:0},night:{value:+n},zenith:{value:s},rim:{value:o},deep:{value:l},lagoon:{value:c},ports:{value:r.map(w=>new Z(w.x,w.z,w.radius))},neon:{value:_c.map(w=>new Ne(w))}},x={value:new wt},v={value:new Ne},g=new Pt(new Bl(102,24,12),new er({vertexShader:T1,fragmentShader:A4,depthWrite:!1,side:vr,uniforms:{...f,slope:{value:0}}}));g.renderOrder=-4,p.add(g);let m=(a>=0?r[a].z:r[0].z)-(t.wide?4.25:5.55),u=new Pt(new Ii(112,88,6,4),new er({vertexShader:T1,fragmentShader:C4,uniforms:{...f,solar:x,shine:v,foam:{value:1}}}));u.rotation.x=-Math.PI/2,u.position.set(0,-.514,m+43.6),u.renderOrder=-2,p.add(u);let _=xt(p),d=rr(1240);for(let w=0;w<3;w++)for(let C=-33;C<34;){let R=m-w*1.72-(.6+d()*1.67),A=1+d()*2.33,L=(.32+w*.417+d()*1.51)*(.44+.56*Math.min(1,Math.abs(C)/6)),U=kt(h,.52+w*.14+d()*.28).lerp(o,.045+.054*w*w);if(_.stone(C,-1.31,R,A,L+1.08,2.08,U,d()*Ct),w===0&&a!==2)for(let I=0;I<6;I++){let F=L*.54+.35+d()*1.1,D=C+d()*2.52-1.27,O=R+1.58+d()*.65;for(let V=0;V<3;V++)_.drum(D,-.62+V*F*.24,O,F*(.315-V*.06),F*.614,kt(h,.42+V*.22).lerp(o,.025),6,0)}w===0&&a===2&&_.block(C,-1,R,1,.62+d()*3.5,2,U),C+=A*.73}let y=Math.min(19,t.w/t.unit),M=t.h/t.unit;for(let w of[-1,1])for(let C=0;C<28;C++){let R=m+C*(M*1.62+7)/28,A=.4+.6*Math.cos(C*1.11),L=.5*y+.91+.61*A,U=w*(L+d()*.52),I=.52+d()*1.35,F=kt(h,.3+d()*.44);if(_.stone(U,-.54,R,1.55,I,1.81,F,R),C%3){let D=I-.6,O=.64+d(),V=w*(L-.39);for(let X=0;X<3;X++)_.drum(V,D+X*.31*O,R,O*(.54-.102*X),O*.95,kt(F,.87+X*.32),6,0)}}_.flush(!1);let b=Array.from({length:17},(w,C)=>{let R=(1+C%2*.36)*(.39*y)*(C%2?-1:1),A=m+d()*M*1.5,L=d()*2;return{point:Vt(p,R,L,A,.11+d()*.16,16765842),y:L,x:R}}),S=r[a<0?0:a],E=new Ne(16750386),T=new Ne(16776171);return(w,C)=>{f.time.value=w;let R=S.x+.358*y*C.x,A=S.z-1.6-1.42*C.altitude;x.value.set(R,A,.427+.13*(1-C.altitude),C.day*(a===2?.38:1)),v.value.copy(E).lerp(T,C.white);for(let[L,{point:U,x:I,y:F}]of b.entries())U.position.x=I+.72*Math.sin(w*.27+L),U.position.y=F+.255*Math.cos(w*.53+L*.8),U.material.opacity=.48+.39*Math.sin(w*.92+L*4)}}var Nd=.667,Fd=e=>Math.atan2(Math.sin(e),Math.cos(e)),R1=(e,t)=>(e-t.h*.5)/t.unit/Math.sin(Nd);function R4(e,t,r){let i=new ss(t[5],r?2.13:2.42);i.position.set(-11,18,6),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),Object.assign(i.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:58}),i.shadow.bias=-38e-5,i.shadow.normalBias=.014;let n=new Vl(r?12046847:16186367,12681829,r?1.46:1.76),a=new ss(9953279,1.46);return a.position.set(7,6,-9),e.add(i,n,a),i}function L4(e,t,r){let i=tc(e,t,r,!0),{root:n,body:a,left:s,right:o,head:l,footA:c,footB:h}=i;a.children[0].material.color.setScalar(.83),a.traverse(Bn);let p=c.position.y,f=h.position.y;a.position.z=-6*.00558;let x=ir(n,0,.004,0,1.48,1.08,593187,.91,!0),v=-.22;function g(m,u,_,d,y,M,b){v+=Fd(u-v)*(b?1:1-Math.exp(-M*17)),n.position.set(m.x,m.y,m.z),n.rotation.y=v;let S=Math.sin(_)*d,E=Math.cos(_)*d;a.position.y=82*.00558-.432+.043*Math.abs(E),a.rotation.x=d*.084,a.rotation.z=S*.032,l.rotation.y=.53*wr(Fd(u-v),-.62,.62)+Math.sin(y*.63)*.126*(1-d),l.rotation.x=-.067+.032*E,c.rotation.x=S*.7,h.rotation.x=-S*.7,c.position.y=p+.158*Math.max(0,E),h.position.y=f+.158*Math.max(0,-E),s.rotation.x=-S*.82,o.rotation.x=S*.82,s.rotation.z=-.078,o.rotation.z=.078,x.material.opacity=.81-.19*Math.abs(E)}return{walk:g,root:n}}function L1(e,t,r){let i=new Fn(-1,1,1,-1,.1,195),n=new as,a=new Ne(16776693),s=new Ne(16310723),o,l,c,h,p,f,x,v=-1,g=!0,m="night",u=0,_=!1,d=!1,y=0,M,b=-1/0,S=!1,E=null,T=1.67,w=-1,C=-1,R=0,A=0,L=!0;function U(Q,ae,de=0,q=0){!Q||!ae||o&&o.w===Q&&o.h===ae&&o.top===de&&o.bottom===q||(o=xc(Q,ae,de,q),g=!0)}function I(Q){let ae=Dd.indexOf(Q.focus),de=Q.result&&ae>=0,q=Q.sky||"night",ee=Number(Q.avatar)||0;(m!==q||d!==!!de||de&&ae!==C)&&(g=!0),h&&u!==ee&&(gs(h.root),h=null),C!==ae&&(S=!!l&&ae>=0&&!de&&!Q.still),m=q,u=ee,d=!!de,C=ae,_=!!Q.still,y=Q.aside||0,(_||d||!l)&&(w=C,R=w===-1?0:1,A=0,L=!0),w===-1&&C>=0&&(w=C)}function F(){l&&(gs(l),p.shadow.dispose?.(),l=h=f=null)}function D(){F(),v=d?C:-1,l=it(n);let Q=E1(m,v),ae=m==="night"||v===2;p=R4(l,Q,ae);let de=o.wide;c={x:0,y:.072,z:R1(o.hub,o)};let q=de?1.06:1;f=o.zones.map(({id:ee,x:re,y:he},K)=>{let ne=(K?1.77:2.16)*q,ie={x:(re-o.w/2)/o.unit,z:R1(he,o),radius:ne};if(d&&K!==C)return ie;let me=M1(l,t,ee,K,q,K===1?.33:K===2?-.36:0);me.root.position.set(ie.x,0,ie.z),ie.city=me;let Ue=(K===0?3.03:1.97)*q,Xe=ie.z-c.z,ge=Math.hypot(ie.x,Xe),He=wr(1-Ue/ge);return ie.end={x:ie.x*He,z:c.z+Xe*He},ie.length=ge*He,ie.bearing=Math.atan2(ie.x,Xe),d||(ie.road=w1(l,c,ie,1.97,Ue,K)),ie}),d||S1(l,0,c.z,1),x=C1(l,o,f,Q,ae,v),g=!1}function O(Q){if(A=0,w<0||_||d)return;let ae=C===w,de=ae?w===0?.93:.8:C>=0?.18:.51,q=wr(R+(ae?1:-1)*Q/de);A=Math.sign(q-R),S&&ae&&R<.84&&q>=.84&&(S=!1,r?.()),R=q,!R&&!ae&&(w=C,A=0)}function V(Q){if(!o)return;let ae=E==null?0:wr((Q-E)/1e3,0,.144);E=Q,g&&D(),_||(T+=ae,O(ae));let de=_?2:T,q=je(R),ee={x:0,z:0},re=0,he=Nd,K=o.unit,ne=.5,ie=.5,N={...c};if(w>=0){let ge=f[w],He=y>0&&!d,we=Math.min((o.w-y)*.75/(w===0?5.28:4.74),o.h*(d?.046:He?.103:w===0?.052:.059))/o.unit;K=o.unit*Math.pow(we,q);let dt=je((R-.065)/.891);N.x=ge.end.x*dt,N.z=Rt(c.z,ge.end.z,dt),N.y=.042+.03*(1-je((dt*ge.length-.46)/.27))+.023*je((.8-(1-dt)*ge.length)/.25),ee={x:ge.x*q,z:ge.z*q},he=Rt(Nd,d?.412:w===0?.532:.41,q),re=[0,-.23,.23][w]*q,ne=Rt(.5,.5-y*.5/o.w,q),ie=Rt(.5,d?.262:He?.553:.294,q)-(!d&&!He?.054*Math.sin(Ht*q):0),d||ge.road.focus(dt,Math.sin(dt*Ht))}if(!d){h||(h=L4(l,u,1.03));let ge=f[w],He=ge?ge.bearing:-.22,Ce=A?wr(Math.min(R,1-R)*8):0,we=-.22;ge&&(we=A<0?He+Ht:He,we+=Fd((w===0?0:-.42)-we)*je((R-.843)/.157),R<.07&&A<0&&(we=-.22));let dt=je((R-.065)/.891)*(w===0?5.5:3.5)*Ct;h.walk(N,we,dt,Ce,de,ae,L)}L=!1;for(let[ge,He]of f.entries()){if(!He.city||(He.city.update(de),d))continue;let Ce=ge===w||w<0?1:1-je((R-.32)/.57);He.city.dim(Ce),He.road.dim(Ce)}(!M||Q-b>=15e3)&&(M=sc(),b=Q),p.position.set(14*M.x,12+10*M.altitude,6),p.color.set(16753764).lerp(a,M.white).lerp(s,1-M.day),p.intensity=1.81+.28*M.day,x(de,M);let me=o.w/K,Ue=o.h/K;i.left=-ne*me,i.right=me*(1-ne),i.top=ie*Ue,i.bottom=-(1-ie)*Ue;let Xe=Tt(ee.x,0,ee.z);i.position.set(Xe.x+42*Math.sin(re)*Math.cos(he),42*Math.sin(he),Xe.z+42*Math.cos(re)*Math.cos(he)),i.lookAt(Xe),i.updateProjectionMatrix(),i.updateMatrixWorld(!0),e(n,i,v<0?m==="dusk"?0:1:v,de,null,0,0)}function X(){return!_&&!d&&(C!==w||w>=0&&R<1)}return{resize:U,accept:I,frame:V,active:X,progress:()=>R,pause(){S=!1,E=null,b=-1/0},dispose:F}}function I1(e,t){let r=e.parentElement,i=r.querySelector(".lobby-foot"),n=r.querySelector(".welcome"),a=Array.from(r.querySelectorAll('.gateways [data-act="choose"]')),s=L1((...A)=>c(...A),vc,t),o,l,c,h,p=0,f=0,x="",v=!1,g=!1,m=!1,u=()=>m||g||document.hidden||!e.isConnected;function _(){p&&cancelAnimationFrame(p),p=0,s.pause()}function d(){h?.removeEventListener("webglcontextlost",y),c?.dispose?.(),l?.dispose?.(),l?.forceContextLoss?.(),l=c=null,x=""}function y(A){A.preventDefault(),m||(d(),v=!0,T(o))}function M(){let A=e.getBoundingClientRect(),L=Math.round(A.width),U=Math.round(A.height);if(!L||!U)return!1;let I=n?Math.round(n.getBoundingClientRect().bottom-A.top)+7:0,F=i?Math.round(A.bottom-i.getBoundingClientRect().top)+8:0,D=xc(L,U,I,F);a.forEach((Q,ae)=>{let{left:de,top:q,width:ee,height:re}=D.zones[ae],he="left:"+de+"px;top:"+q+"px;width:"+ee+"px;height:"+re+"px";Q.getAttribute("style")!==he&&Q.setAttribute("style",he)});let O=0;if(o.result){let Q=r.querySelector(".play-surface")?.getBoundingClientRect();Q&&(O=Math.max(0,L-Q.width-2*(Q.left-A.left)))}else if(o.focus&&(L>=850||L>U&&U<=470)){let Q=document.querySelector("dialog[open][data-kind=config]");Q&&(O=Q.offsetWidth+Math.min(L*.062,84))}s.resize(L,U,I,F),s.accept({...o,aside:O}),l||(h=document.createElement("canvas"),[l,c]=pc(h,v),v||h.addEventListener("webglcontextlost",y),e.dataset.surface=v?"cpu":"gl");let V=Math.min(devicePixelRatio||1,1.75,1640/Math.max(L,U)),X=[L,U,V].join("/");return X!==x&&(l.setPixelRatio(V),l.setSize(L,U,!1),x=X),!0}function b(A){s.frame(A),h.parentElement!==e&&e.replaceChildren(h);let L=s.active()?"walking":"rest";e.dataset.motion!==L&&(e.dataset.motion=L);let U=!o.focus&&s.progress()>.18;e.classList.contains("returning")!==U&&e.classList.toggle("returning",U),f=A}function S(){if(_(),d(),!v)return v=!0,T(o);e.dataset.surface="unavailable"}function E(A){if(p=0,u())return _();let L=s.active()?v?16:45:v?6:20;if(A-f>1e3/L-1)try{b(A)}catch{return S()}o.still||(p=requestAnimationFrame(E))}function T(A,L=g){if(o=A,g=L,!A||u())return _();try{if(!M())return;b(performance.now())}catch{return S()}!p&&!o.still&&(p=requestAnimationFrame(E))}let w=()=>T(o),C=typeof ResizeObserver<"u"?new ResizeObserver(w):null;for(let A of[e,n,i])A&&C?.observe(A);document.addEventListener("visibilitychange",w),window.addEventListener("resize",w);function R(){m=!0,_(),C?.disconnect(),document.removeEventListener("visibilitychange",w),window.removeEventListener("resize",w),s.dispose(),d(),e.replaceChildren(),e.removeAttribute("data-motion")}return{host:e,update:T,dispose:R}}var yc=[[0,"night","今夜玩哪一局？"],[5,"dawn","早安，开一局？"],[10,"day","今天玩哪一局？"],[17,"dusk","傍晚，来一局？"],[20,"night","今晚玩哪一局？"]];function Ro(e=new Date){let t=e.getHours(),r=yc.length-1;for(;r&&t<yc[r][0];)r--;let[,i,n]=yc[r];return{id:i,title:n,file:(i==="night"?"wintergarden":i)+".webp"}}function P1(e,t=()=>new Date){let r=null;function i(){r!==null&&clearTimeout(r),r=null}function n(){i();let a=t(),s=new Date(a.getTime()),o=yc.find(([l])=>l>a.getHours());s.setHours(o?o[0]:24,0,0,0),r=setTimeout(n,Math.max(50,s.getTime()-a.getTime()+25)),typeof r?.unref=="function"&&r.unref(),e(Ro(a))}return{start:n,stop:i}}var D1={pawn:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zM8 4h4v4H8zM4 8h4v4H4zm4 4h4v4H8zm-4 4h4v4H4zM16 4h4v4h-4zm-4 4h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4z"/>',cube:'<path d="M14 4h4v2h-4zm-4-2h4v2h-4zM6 8h4v2H6zm0 10h4v2H6zm4-8h4v2h-4zm0 10h4v2h-4zm4-12h4v2h-4zm0 10h4v2h-4zM6 4h4v2H6zM2 6h4v2H2zm0 10h4v2H2zM18 6h4v2h-4zm0 10h4v2h-4z"/>  <path d="M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2z"/>',photo:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-4 8h2v2h-2zm-2 2h2v2h-2zm4 0h2v2h-2zm-8 0h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z"/>  <path d="M20 16h2v2h-2zM8 16h2v2H8zm-2 2h2v2H6zM8 6h2v2H8zM6 8h2v2H6zm2 2h2v2H8zm2-2h2v2h-2z"/>',expand:'<path d="M4 13h16v-2H4zm7-8h2V3h-2zM9 7h4V5H9zm4 0h2V5h-2zm2 2h2V7h-2zM7 9h8V7H7zm4 10h2v2h-2zm-2-2h4v2H9zm4 0h2v2h-2zm2-2h2v2h-2zm-8 0h8v2H7z"/>',pivot:'<path d="M17 5h2v2h-2zM5 17h2v2H5zm6-14h2v6h-2zM9 1h2v8H9zm0 8h2v2H9zm10 8H9v2h10zM5 7H3v10h2z"/>  <path d="M13 15h-2v6h2zm2-2h-2v8h2zm0 8h-2v2h2zM5 5h10v2H5zm14 12h2V7h-2z"/>',people:'<path d="M5 2h6v2H5zm10 0h4v2h-4zM5 10h6v2H5zm10 0h4v2h-4zm4-6h2v6h-2zm-8 0h2v6h-2zM3 4h2v6H3zM0 18h2v4H0zm14 0h2v4h-2zm8 0h2v4h-2zM4 14h8v2H4zm12 0h4v2h-4zM2 16h2v2H2zm10 0h2v2h-2zm8 0h2v2h-2z"/>',clock:'<path d="M6 2h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zm-2-2h2v2h-2zM4 4h2v2H4zm2 18h12v-2H6zm12-2h2v-2h-2zM4 20h2v-2H4zm7-14h2v7h-2zm2 7h2v2h-2zm2 2h2v2h-2z"/>',history:'<path d="M6 2h14v2H6zm0 18h14v2H6zM20 4h2v16h-2zM4 4h2v16H4z"/>  <path d="M2 7h6v2H2zm0 4h6v2H2zm0 4h6v2H2zM16 4h2v16h-2z"/>',speaker:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm10 0h-4v-2h4v2ZM7 10H5v4h2v2H3V8h4v2Zm14 6h-2V8h2v8Zm-4-2h-2v-4h2v4ZM9 8H7V6h2v2Zm10 0h-4V6h4v2Z"/>',mute:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm-2-8H5v4h2v2H3V8h4v2Zm10.001 5.224h-2v-2H17v-2h-1.999v-2h2v2H19v2h-1.999v2Zm3.999 0h-2v-2h2v2Zm0-4h-2v-2h2v2ZM9 8H7V6h2v2Z"/>',book:'<path d="M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z"/>',arrow:'<path d="M4 11v2h16v-2zm12 2v2h2v-2zm-2 2v2h2v-2zm-2 2v2h2v-2zm4-6V9h2v2z"/>  <path d="M14 15V7h2v8zm-2 2V5h2v12z"/>',right:'<path d="M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z"/>',down:'<path d="M13 16h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 10H5V8h2v2Zm12 0h-2V8h2v2Z"/>',back:'<path d="M20 11v2H4v-2zM8 13v2H6v-2zm2 2v2H8v-2zm2 2v2h-2v-2zm-4-6V9H6v2z"/>  <path d="M10 15V7H8v8zm2 2V5h-2v12z"/>',close:'<path d="M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z"/>',key:'<path d="M11 18H3V16H11V18ZM23 15H21V18H17V16H19V13H21V11H11V8H13V9H23V15ZM3 16H1V8H3V16ZM17 16H15V15H13V16H11V13H17V16ZM9 14H5V10H9V14ZM11 8H3V6H11V8Z"/>',ticket:'<path d="M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM4 8h16v4H4zm2 6h6v2H6z"/>',check:'<path d="M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z"/>',plus:'<path d="M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z"/>',copy:'<path d="M8 6h12v2H8zM4 2h12v2H4zm2 6h2v12H6zM2 4h2v12H2zm6 16h12v2H8zM20 8h2v12h-2zm-4-4h2v2h-2zM4 16h2v2H4z"/>',chat:'<path d="M20 2H4v2h16zm0 14H6v2h14zm2-12h-2v12h2zM4 4H2v18h2zm2 14H4v2h2zm0-6h4v2H6zm0-4h8v2H6z"/>',send:'<path d="M4 19h4v2H2v-8h2v6Zm8 0H8v-2h4v2Zm4-2h-4v-2h4v2Zm4-2h-4v-2h4v2Zm-10-2H4v-2h6v2Zm12 0h-2v-2h2v2ZM8 5H4v6H2V3h6v2Zm12 6h-4V9h4v2Zm-4-2h-4V7h4v2Zm-4-2H8V5h4v2Z"/>',star:'<path d="M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4z"/>',cards:'<path d="M6 8h12v2H6zm0 4h8v2H6zM4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2z"/>',eye:'<path d="M16 20H8v-2h8v2Zm-8-2H4v-2h4v2Zm12 0h-4v-2h4v2ZM4 16H2v-2h2v2Zm10-6h-2v2h2v-2h2v4h-2v2h-4v-2H8v-4h2V8h4v2Zm8 6h-2v-2h2v2ZM2 14H0v-4h2v4Zm22 0h-2v-4h2v4ZM4 10H2V8h2v2Zm18 0h-2V8h2v2ZM8 8H4V6h4v2Zm12 0h-4V6h4v2Zm-4-2H8V4h8v2Z"/>',lock:'<path d="M5 8h14v2H5zm0 12h14v2H5zM3 10h2v10H3zm16 0h2v10h-2zM7 4h2v4H7zm2-2h6v2H9zm6 2h2v4h-2z"/>',replay:'<path d="M13 20H9V18H13V20ZM19 16H21V18H19V20H17V18H15V16H17V8H19V16ZM9 18H7V16H9V18ZM7 6H9V8H7V16H5V8H3V6H5V4H7V6ZM15 16H13V14H15V16ZM23 16H21V14H23V16ZM3 10H1V8H3V10ZM11 10H9V8H11V10ZM17 8H15V6H17V8ZM15 6H11V4H15V6Z"/>',flag:'<path d="M4 2h2v20H4z"/>  <path d="M4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z"/>',play:'<path d="M15 11h-2V9h2zm0 4h-2v-2h2zm-2 2h-2v-2h2zm0-8h-2V7h2zm-2-2H9V5h2zM9 21H7V3h2zm6-8h2v-2h-2zm-6 4h2v2H9z"/>',crown:'<path d="M3 3h2v12H3zm16 0h2v12h-2zm-8 0h2v2h-2zM9 5h2v2H9zM5 5h2v2H5z"/>  <path d="M3 3h2v2H3zm4 4h2v2H7zm6-2h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2zM5 15h14v2H5zm-2 4h18v2H3z"/>',shuffle:'<path d="M10 19H2v-2h8v2Zm12 0h-8v-2h8v2Zm-10-2h-2v-6h2v6Zm6-10h2v2h2v2h-2v2h-2v2h-2v-4h-4V9h4V5h2v2ZM8 11H2V9h6v2Z"/>',spy:'<path d="M15 10h5v2h-5zM4 10h5v2H4zm16 2h2v5h-2zM9 12h2v5H9zm4 0h2v5h-2zM2 12h2v5H2zm13 5h5v2h-5zM4 17h5v2H4zm7-5h2v2h-2zM2 6h2v6H2zm18 0h2v6h-2zM4 4h2v2H4zm14 0h2v2h-2zM6 12h3v2H6zm11 0h3v2h-3zM4 14h2v3H4zm11 0h2v3h-2zm-9 2h3v1H6zm11 0h3v1h-3zm-9-2h1v2H8zm11 0h1v2h-1z"/>',shield:'<path d="M4 2h16v2H4zM2 4h2v10H2zm18 0h2v10h-2zM4 14h2v2H4zm2 2h2v2H6zm4 4h4v2h-4zm10-6h-2v2h2zm-2 2h-2v2h2zm-2 2h-2v2h2zm-6 0H8v2h2z"/>',mask:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',dossier:'<path d="M4 4h6v2H4zm0 14h16v2H4zM20 8h2v10h-2zM2 6h2v12H2zm8 0h10v2H10z"/>',case:'<path d="M2 8h2v12H2zm18 0h2v12h-2zM4 6h16v2H4zm0 14h16v2H4zM8 4h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2z"/>',focus:'<path d="M5 1h14v2H5zM3 3h2v2H3zm0 16h2v2H3zm16 0h2v2h-2zm0-16h2v2h-2zm2 2h2v14h-2zM5 21h14v2H5zM1 5h2v14H1zm8 0h6v2H9zM5 9h2v6H5zm4 8h6v2H9zm8-8h2v6h-2zm-6 0h2v2h-2zM7 7h2v2H7zm0 8h2v2H7zm8 0h2v2h-2zm0-8h2v2h-2zm-6 4h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2z"/>',menu:'<path d="M20 18H4v-2h16v2Zm0-5H4v-2h16v2Zm0-5H4V6h16v2Z"/>',pair:'<path d="M7 2h14v2H7zm0 14h14v2H7zm-4 4h14v2H3zM5 4h2v12H5zM1 8h2v12H1zm20-4h2v12h-2zm-4 6h2v2h-2zm2 2h2v2h-2zm-4 0h2v2h-2zm-2 2h2v2h-2zm-2-8h2v2h-2zM9 8h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2zM3 6h2v2H3zm14 12h2v2h-2z"/>',moon:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',undo:'<path d="M18 20h-6v-2h6v2Zm2-2h-2v-8h2v8Zm-10-4H8v-2H6v-2H4V8h2V6h2V4h2v4h8v2h-8v4Z"/>',trophy:'<path d="M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z"/>'};var Et={avalon:{name:"阿瓦隆",type:"阵营推理",time:"30–60",min:5,max:10,intro:"三次远征成功，守住梅林。",steps:[["秘密身份","好人要完成三次任务，邪恶阵营要破坏三次。梅林认得大部分坏人，却不能暴露自己。"],["组队与投票","队长点棋子选人，讨论后分别点「发言完毕」，再投票。同意过半才出发。连续三次否决后，下一支队伍讨论完直接出发。"],["执行任务","队员秘密出牌。好人只能出成功，坏人可选失败。通常有一张失败牌就失败，7 人及以上的第四轮需要两张。"],["最后的机会","好人完成三次任务后，刺客还有一次机会指出梅林。命中则邪恶阵营翻盘，猜错则好人获胜。"]],hint:"第一次玩？当好人就观察投票，当坏人也可以先帮忙完成任务。"},undercover:{name:"谁是卧底",type:"语言推理",time:"10–20",min:3,max:8,intro:"说出线索，找出拿到不同词的人。",steps:[["看自己的暗号","多数人拿到同一个词，卧底拿到另一个相近的词。只有暗号是确定的，谁都可能是卧底。"],["描述暗号","每人说一个特征，不要直接说出暗号。说完请点「发言完毕」。线上依次发言，线下自行决定先后。"],["投出怀疑对象","点一位玩家，再确认投票。最高票出局，平票时只在并列玩家中重投。出局后可以旁观。"],["揭晓胜负","找出所有卧底，平民获胜。场上卧底人数达到平民人数，卧底获胜。"]],hint:"第一句可以从使用场景说起，给自己留一点余地。"},cipher:{name:"无间风云",type:"警匪推理",time:"15–30",min:4,max:8,intro:"查清身份，保住己方首领。",steps:[["确认阵营","每人三张底牌。探长带领忠警，主谋带领黑警，首领牌优先。没有首领牌，就看忠诚与变节哪种更多。"],["每回合选一项行动","调查一张暗牌、领装备、拿枪牌或开枪。领装备和拿枪牌都要亮一张自己的暗牌，全部已亮则免。"],["瞄准与开枪","拿枪时先选目标，下次轮到你才能开枪。持枪时若调查或领装备，行动后可以改指。开枪后 24 秒自动结算，全员表态可提前结算。开枪者可在结算前撤回。"],["保护首领","没有人阻止时，目标亮出全部底牌。普通成员出局，首领第一次受伤并补装备，第二次出局。对方首领出局即胜。一人集齐两张首领牌则独赢。"],["使用装备","共 16 种装备，每人只留一件。有人开枪时，「证人保护」能阻止开枪，旁观者可用「替身通行证」代替目标。选「不干预」后就不能再用装备。"],["咖啡接手","在别人的回合打出咖啡，等对方结束后轮到你，再从你的位置继续。"]],hint:"初次试玩先查一张牌。只看到一张忠诚，还不能确定对方是忠警。"}},_r={good:"好人",evil:"邪恶",civilian:"平民",undercover:"卧底",honest:"忠警",crooked:"黑警",solo:"双面人"},ce=(e,t=20)=>`<svg class="glyph" aria-hidden="true" width="${t}" height="${t}" fill="currentColor" viewBox="0 0 24 24">${D1[e]||""}</svg>`,Ee=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function yr(e,t=""){let r=cr(e);return`<span aria-hidden="true" class="portrait ${t}" data-animal="${r.name}"><img class="portrait-strip${r.duo?" duo-strip":r.masked?" masked-strip":""}" alt="" draggable="false" src="./art/${r.photo}" style="left:-${r.x}%;top:-${r.y}%"></span>`}var Ss=e=>`<span aria-hidden="true" class="illustration ${e}"></span>`,zd=e=>`<span class="metadata">${ce("people",17)} ${e.min}–${e.max} 人<i></i>${ce("clock",16)} ${e.time} 分钟</span>`,Od=()=>'<span class="trim" aria-hidden="true"></span>';function U1(e){let t=Et[e];return`<div class="guide ${e}"><div class="guide-banner"><div class="minor-heading">${ce("book")} 游戏规则</div>
    <h2 id="dialog-title">${t.name}${e==="cipher"?" · 雾港对峙":""}</h2>${zd(t)}
    <p>${t.intro}</p></div>
    <ol>${t.steps.map(([r,i])=>`<li><div><strong>${r}</strong><p>${i}</p></div></li>`).join("")}</ol>
    <aside>${ce("star",16)}${t.hint}</aside></div>`}var te=(e,t,r="plain",i=!1,n="")=>`<button type="button" class="${r}" data-act="${e}" ${i?"disabled":""} ${n}>${t}</button>`,_a=(e,t,r,i="")=>te(e,ce(t),"tool",!1,`aria-label="${r}" title="${r}" ${i}`);function k1(e){return`<canvas width="640" height="548" data-realm="${e}" class="miniature" aria-hidden="true"></canvas>`}var I4=(e,t)=>typeof e=="string"&&e.startsWith(t)&&/^[A-Za-z0-9_-]{32}$/.test(e.slice(t.length));function P4(e){let t=crypto.getRandomValues(new Uint8Array(24));return e+btoa(String.fromCharCode(...t)).replace(/\+/g,"-").replace(/\//g,"_")}function Bd(e,t,r){let i=["avalon","undercover","cipher"].includes(r)?"invite-"+r+".html":"",n=new URL("./"+i,e);return n.searchParams.set("room",String(t)),n.href}async function bc(e,t,r=""){let i=new AbortController,n=setTimeout(()=>i.abort(),r?15e3:8500);try{let a={"Content-Type":"application/json"};r&&(a["X-Roundtable-Book"]=r);let s=await fetch(e,{method:"POST",headers:a,body:JSON.stringify(r?{...t,avatar20:!0}:t),signal:i.signal,credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer"}),o=await s.json();if(s.status>=500)throw Error("暂时无法连接房间服务。");if(!s.ok||!o.ok)throw Object.assign(new Error(o.error||"操作没有完成，请重试"),{code:o.errorCode||"REQUEST",active:o.active});return o}finally{clearTimeout(n)}}function ws(e){return Object.assign(new Error(e),{code:"STORAGE"})}function N1(e,t){if(!e)return null;let r=new URL(e),i=["127.0.0.1","localhost"].includes(r.hostname);if(r.protocol!=="https:"&&!i)throw Error("请使用安全的连接。");let n="WX1.",a=m=>I4(m,n),s=r.href,o="roundtable.wechat.v1";function l(){try{let m=t().getItem(o);return a(m)?m:null}catch{return null}}function c(m){if(!a(m))throw ws("存档码格式不正确。");try{if(t().setItem(o,m),l()===m)return}catch{}throw ws("请允许当前浏览器保存网站数据，再使用云存档。")}let h=l();function p(){if(!h){let m=l()||P4(n);c(m),h=m}if(l()!==h)throw ws("此设备已切换存档，请刷新页面。");return h}async function f(m){let u=p(),_=await bc(s,m,u);if(h!==u||l()!==u)throw ws("此设备已切换存档，请刷新页面。");return _}async function x(m){let u=m.trim();if(!a(u))throw ws("请输入以 "+n+" 开头的完整个人存档码。");let _=await bc(s,{op:"book"},u);if(!_.profile)throw ws("找不到这份存档，请核对后重试。");return{key:u,profile:_.profile,active:_.active}}function v(m){c(m),h=m}function g(){h&&h===l()&&t().removeItem(o),h=null}return{call:f,preview:x,use:v,forget:g,storageName:o,exists:()=>!!h,key:()=>h&&l()===h?h:null}}function Mc(){let e=crypto.getRandomValues(new Uint8Array(1))[0]%yi.length;return{avatar:e,nickname:yi[e]}}function F1(){return'<span class="edition" title="微信和网页共用同一张桌">微信同桌</span>'}function Hd(e){return!e||!Et[e.id]?"":te("resume",ce("replay",16)+"继续"+Et[e.id].name+" · "+Ee(e.code),"resume-room")}function z1(e){return`<div class="archive-bar"><div class="archive-note">${ce(e?"check":"key",17)}
    <span>${e?"已连接云存档":"保存名片或开局时建立云存档"}</span></div>
    ${te("archive",e?"备份与恢复":"找回存档","inline")}</div>`}function O1(e,t){return`<div class="sheet archive">
    <div class="minor-heading">${ce("lock",17)} 仅自己可见</div><h2 id="dialog-title">个人云存档</h2>
    <p class="note">微信与网页共用同一份 WX1 存档。</p>
    ${t?`<div class="archive-person">${yr(e.avatar)}
      <div><b>${Ee(e.nickname)}</b><small>个人资料和已结束的对局自动保存</small></div></div>
      <p>换设备前请备份个人存档码。凭它就能找回名片和战绩，这也是唯一的恢复凭证。</p>
      <div class="archive-warning">${ce("lock",18)}<span>请保存在安全的地方。邀请朋友只需要房间号，别把存档码发给任何人。</span></div>
      ${te("copyBook",ce("copy",18)+"复制个人存档码","primary")}
      ${te("revealBook",ce("eye",16)+"显示存档码","secondary",!1,'aria-pressed="false"')}
      <div class="secret-output" hidden><input id="backup-value" aria-label="我的个人存档码" readonly autocomplete="off" spellcheck="false"></div>`:"<p>已经玩过？输入之前备份的个人存档码，在这里继续使用自己的头像、昵称和对局记录。</p>"}
    ${te("restoreBook",ce("key",17)+(t?"使用其他存档":"输入个人存档码"),t?"secondary":"primary")}
    <p class="privacy-note">无需注册。昵称和头像会显示给同桌玩家。个人记录保存游戏、时间、人数、自己的身份和赛果，不保存聊天内容与他人身份。房间闲置约四小时后失效。</p>
    <div class="archive-actions">
       ${te("editCard","返回名片","inline")}
       ${t?te("bookOptions","存档管理","inline"):""}
    </div></div>`}function B1(e){return`<form class="sheet archive" id="restore-book">
    <div class="minor-heading">${ce("key",17)} 跨设备恢复</div><h2 id="dialog-title">找回个人存档</h2>
    <p>请在原设备上点右上角头像，打开「备份与恢复」并复制存档码。</p>
    <label for="restore-value">个人存档码</label>
    <input id="restore-value" type="password" class="field" name="pass" maxlength="90" placeholder="WX1. …" autocomplete="off" autocapitalize="none" spellcheck="false" required>
    ${e?"<small>这会切换本机的存档。请先备份当前存档码，原记录会保留在云端。</small>":""}
    <button class="primary">核对存档</button>${te("archive","返回","secondary")}</form>`}function H1(e){return`<div class="sheet archive"><h2 id="dialog-title">使用这份存档？</h2>
    <div class="archive-person">${yr(e.avatar)}<strong>${Ee(e.nickname)}</strong></div>
    <p>确认后，本设备将同步这份名片和对局记录。</p>
    ${te("useBook","确认使用","primary")}${te("archive","取消","secondary")}</div>`}function V1(){return`<div class="sheet archive"><h2 id="dialog-title">存档管理</h2>
    <p>退出后本机将不再关联这份云存档。请先备份存档码，否则无法找回。</p>
    ${te("archive","返回备份","primary")}
    ${te("forgetBook","仅在本机退出","secondary")}
    ${te("erasePrompt","删除我的云存档","danger")}</div>`}function G1(){return`<form class="sheet archive" id="erase-book">
    <h2 id="dialog-title">删除云存档？</h2>
    <p>删除后，所有设备上的这份名片、战绩和存档码都将失效。此操作无法撤销。</p>
    <label for="confirm-erase">请输入「删除」以确认</label>
    <input id="confirm-erase" name="confirm" class="field" required autocomplete="off" pattern="删除" maxlength="2">
    <button class="danger" disabled>永久删除</button>
    ${te("archive","取消","secondary")}</form>`}function $1(e){return`<div class="sheet archive"><h2 id="dialog-title">已在另一张桌边</h2>
    <p>${Ee(Et[e.id]?.name)} · ${Ee(e.code)}。一份存档只能占一个座位，回到原桌后可以继续或离开。</p>
    ${te("resume","回到原桌","primary")}${te("close","返回大厅","secondary")}</div>`}var D4=e=>new Date(e).toLocaleString("zh-CN",{year:"numeric",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1});function Vd(e,t,r=1){let{wins:i,total:n,entries:a,before:s}=t,o=a.map(l=>{let c=Et[l.id],h=l.role||_r[l.side];if(!c)return"";let p=Ee(l.count)+" 人",f=l.seconds<60?"不到 1 分钟":Math.max(1,Math.round(l.seconds/60))+" 分钟",x=l.id==="avalon"?"任务 "+l.trace.filter(v=>v==="win").length+" 成 "+l.trace.filter(v=>v==="loss").length+" 败":"共 "+l.rounds+(l.id==="cipher"?" 回合":" 轮");return`<details class="past-game ${l.id}">
      <summary>
        <span class="mini-art">${Ss(l.id)}</span>
        <span class="past-name"><b>${c.name}</b><small>${D4(l.at)} · ${p}</small></span>
        <span class="past-label ${l.won?"victory":""}">${l.won?"胜利":"落败"}<small>${Ee(h)}</small></span>
        ${ce("down",15)}
      </summary>
      <div class="past-result">${Ee(_r[l.winner])}胜利 · ${x}<small>${f}${l.practice?" · 单人试玩":""}${l.reason?" · "+Ee(l.reason):""}</small></div>
    </details>`}).join("");return`<div class="sheet archive results">
    <h2 id="dialog-title">对局记录</h2>
    <div class="stats">
      ${yr(e.avatar)}
      <div><b>${Ee(e.nickname)}</b><small>${n?"云端记录":"个人名片"}</small></div>
      <span><strong>${n}</strong>总局数</span><span><strong>${i}</strong>获胜</span>
    </div>
    ${n?`<div class="past-list">${o}</div>`:`<div class="empty">${ce("history",37)}<p>还没有完成的对局</p><small>每次结算都会自动记录你的身份和赛果。</small>${te("close","去选一局","secondary")}</div>`}
    ${r>1||s?`<div class="book-pages">${te("newer","上一页","inline",r===1)}<span>${r}</span>${te("older","下一页","inline",!s)}</div>`:""}
    ${te("archive",ce("key",16)+"存档备份与恢复","inline archive-link")}</div>`}function Sc(e=0){let t=null,r=e;return{advance(i){return t!==null&&(r+=Math.max(0,Math.min(160,i-t))),t=i,r},read(){return r},pause(){t=null}}}function Si(e,t){let r=Math.min(1,Math.max(0,e/t));return r*r*(3-2*r)}function wc(e=0){let t=Sc(e),r=Sc(e),i=t;return{focus(n){let a=n?r:t;return a===i?!1:(i.pause(),i=a,i.pause(),!0)},read:()=>i.read(),pause:()=>i.pause(),advance:n=>i.advance(n)}}function W1(e,t,r="",i=!1){if(e&&e.posture===t&&e.mark===r)return e;let n={posture:t,mark:r,pose:null,lighting:[0,0,0,0],move:null};if(!e?.pose||i||r==="private"||e.mark==="private"||e.mark==="nominated"&&r!=="voting"||e.mark==="voting"&&!r)return n;let a=r==="joining"||r==="nominated",s=r==="runoff"&&e.mark!=="runoff";return!a&&!s&&e.posture===t&&!e.move||(n.move={from:e.pose.slice(),glow:e.lighting[3],raised:a,candidate:s,start:null}),n}function j1(e,t,r,i){let n=e.move;n&&n.start==null&&(n.start=r);let a=n?Math.max(0,r-n.start):0;if(!n||i||a>=(n.raised||n.candidate?660:230))return e.pose=t,e.move=null,e.lighting[3]=0,t;let s=Si(a,220),o=t.map((h,p)=>n.from[p]+(h-n.from[p])*s),l=n.raised?.92:n.candidate?.48:0,c=a<85?n.glow+(l-n.glow)*Si(a,85):l*(1-Si(a-85,575));return e.lighting[3]=c,n.raised&&(o[2]+=.32*Math.sin(Math.PI*Si(a,395))),e.pose=o,o}var Ts=[{id:"lens",title:"显影镜",effect:"查验另一人的一张暗牌，不消耗本轮行动。",when:"任意行动阶段"},{id:"press",title:"记者证",effect:"选一张你亲自查过、仍然有效的暗牌，向全桌公开。",when:"任意行动阶段"},{id:"veil",title:"化名册",effect:"收回你的一张普通明牌，重新混排自己的暗牌。已受伤时不可用。",when:"任意行动阶段"},{id:"swap",title:"调包信",effect:"交换自己与另一人各一张暗牌。可能更换阵营，集齐两张首领牌可独赢。",when:"任意行动阶段"},{id:"seal",title:"封存令",effect:"让另一位持牌者交回枪牌，解除其指向。",when:"任意行动阶段"},{id:"witness",title:"证人保护",effect:"阻止本次开枪，开枪者交回枪牌。已表态后不能再用。",when:"开枪后、结算前"},{id:"shift",title:"换班表",effect:"改变轮转方向，此后按新方向行动。",when:"任意行动阶段"},{id:"aid",title:"急救箱",effect:"移除一名在场首领的受伤标记。已经亮出的牌仍然公开。",when:"任意行动阶段"},{id:"return",title:"接应车",effect:"令一名出局的普通成员以公开身份回到桌边。",when:"任意行动阶段"},{id:"mirror",title:"替身通行证",effect:"仅旁观者可在表态前替代目标。每次开枪限改一次，倒计时继续。",when:"开枪后、结算前"},{id:"split",title:"密令改签",effect:"把自己的一张普通暗牌在忠诚与变节间翻转，可能换队。首领牌不能改签。",when:"任意行动阶段"},{id:"coffee",title:"咖啡",effect:"当前回合结束后由你行动，再从你的位置按当前方向轮转。已有接手人时不能用。",when:"其他玩家的回合"},{id:"bag",title:"证物袋",effect:"把一位桌友的装备交给另一位桌友，不能交给自己。收到第二件时由接收者选留一件。",when:"任意行动阶段"},{id:"polygraph",title:"测谎仪",effect:"与另一人互查全部暗牌。双方只在各自的私人笔记里看到结果。",when:"任意行动阶段"},{id:"serum",title:"吐真剂",effect:"指定一位还有暗牌的玩家，由对方自己选一张公开。可以指定自己。",when:"任意行动阶段"},{id:"taser",title:"电击器",effect:"自己行动且没有枪牌时，从另一人接手枪牌并立即选定指向。本回合不能开枪。",when:"自己的行动阶段"}];var Io=Ts.map(e=>e.id),Po=["quest","sunstone","bloodstone","approve","reject","mark","chest","crown","ballot","lantern"],U4=new Set(Io.concat(Po)),Gd=new Map,nt=14723153,jt=11366206,nr=16771258,qt=1974580,Lo=4605272,Tc=7484711,As=1209198,$d=7662559,Cs=16742739,ya=9644353,Es=2181233,k4=5517387;function Z1(e){return U4.has(e)?(Gd.has(e)||Gd.set(e,cs(e,t=>N4(t,e))),Gd.get(e)):null}function N4(e,t){let{drum:r,box:i,beam:n,face:a,joint:s,at:o}=e,l=(v,g,m,u,_,d,y,M=0)=>i(v,g-_*.5,m,u,_,d,y,M),c=(v,g,m,u,_=0)=>n(v,g,m,u,8,_),h=(v,g,m,u,_,d,y=0,M=24)=>n([v,g,m],[v,g,m+_],u,d,M,y),p=(v,g,m,u,_,d)=>{let y=[[v-u,g,m],[v,g+_,m],[v+u,g,m],[v,g-_,m]];for(let M=0;M<4;M++)a([y[M],y[(M+1)%4],[v,g,m+u*.6]],d,M===0?et:Yt)};function f(v,g,m,u){for(let _ of[-1,1])for(let d of[-1,1])l(_*(v-12),g+d*(u-6),m,25,9,9,nt,z),l(_*(v-6),g+d*(u-13),m,9,25,9,nt,z)}function x(v,g,m,u=nt){l(v,g,m,26,35,10,u,z),l(v,g,m+6,13,16,4,qt),l(v,g+5,m+10,7,17,4,nt)}if(t==="lens"){c([-134,-80,0],[-15,68,0],21,jt,z),c([-133,-81,0],[-64,6,0],23,Tc),c([-144,-95,0],[-133,-81,0],26,nt,z),c([-71,-3,0],[-61,10,0],28,nt,z),h(41,119,-19,107,37,nt,z),h(41,119,18,95,5,qt),h(41,119,23,85,6,2777963,Yt),h(41,119,29,77,4,4697780,Yt),h(41,119,-23,89,6,3843763,Yt);for(let v=0;v<3;v++)c([8+v*18,171-v*6,36],[-11+v*16,143-v*11,36],5-v,12386292,et);p(93,69,32,7,11,nr)}else if(t==="press"){l(0,56,0,254,166,97,qt),l(0,129,1,258,36,100,9603207,z),l(0,-24,0,256,16,100,jt,z),l(-61,169,4,78,63,58,Lo),l(-61,173,34,54,26,7,nr,et),l(61,129,52,42,26,12,Es,Yt),r(87,146,2,19,18,ya,12,19,z);for(let v=0;v<4;v++)h(10,49,40+v*21,76-v*5,22,[jt,Lo,nt,qt][v],z);h(10,49,126,44,7,Es,Yt),h(10,49,135,32,4,2700627,Yt),h(-2,66,139,10,2,9556450,et);for(let v=0;v<3;v++)l(-97+v*9,36,52,4,91,6,5327186);for(let v=0;v<4;v++)l(-68+v*39,44,-51,25,37,9,Lo)}else if(t==="veil"){l(0,67,0,191,254,51,qt),l(4,70,0,192,243,44,nr);for(let v of[-27,27])l(0,70,v,208,262,13,Es);l(-89,70,0,31,260,74,4470098);for(let v of[-40,-18,155,176])l(-89,v,0,34,8,77,nt,z);f(98,70,36,125);for(let v of[-1,1]){c([8,44,38],[v*67,112,38],11,nt,z);for(let g=0;g<3;g++)l(7+v*(35+12*g),83-g*17,39,28,7,9,nt,z)}p(8,66,48,19,40,nr),l(27,-56,1,19,49,6,ya)}else if(t==="swap"){l(0,60,0,299,187,28,14067058),l(0,61,10,288,180,20,nr),a([[-146,149,25],[146,149,25],[0,34,32]],16500621);for(let v of[-1,1])c([v*143,151,26],[0,34,34],3,jt),c([v*141,-24,26],[v*36,57,25],2,jt);h(0,43,27,39,12,ya,0,13),h(0,43,40,30,8,12399928,z,12),p(0,43,50,13,21,nr),l(0,60,-18,266,159,4,13469532),l(0,61,-22,255,149,4,nr)}else if(t==="seal")l(0,-42,0,211,55,138,jt,z),l(0,-60,0,218,15,146,5317420),l(0,-12,0,196,17,129,nt,z),r(0,-5,0,60,27,nt,12,39,z),r(0,22,0,43,42,Tc,12,27),r(0,64,0,27,64,9650476,12,60),r(0,127,0,60,45,10570036,12,48),r(0,172,0,48,15,nt,12,33,z),r(0,59,0,34,8,nt,12,33,z),p(0,-37,71,16,22,nr);else if(t==="witness"){for(let v=0;v<3;v++){let g=126-14*v,m=v*13;l(0,120,m,2*g,129-v*15,19,[jt,nr,Es][v],v<2?z:0),a([[-g,66+v*2,m+10],[g,66+v*2,m+10],[0,-86+14*v,m+10]],[jt,nr,Es][v])}h(0,82,37,54,13,1583428);for(let v=0;v<5;v++){let g=at*v/5,m=u=>[Math.sin(u)*77,82+Math.cos(u)*77,54];a([[0,82,64],m(g),m(g+2*at/5)],v%2?nt:nr,z)}p(0,82,63,25,30,nt);for(let v of[-1,1])for(let g=0;g<3;g++)l(v*(84-g*12),96-g*26,41,8,21,6,nt,z)}else if(t==="shift"){h(0,207,-10,28,17,nt,z),h(0,207,8,15,4,qt),l(0,176,1,36,26,41,jt,z),h(0,55,-22,124,48,jt,z),h(0,55,27,121,9,nt,z),h(0,55,37,107,8,1452089);for(let v=0;v<12;v++){let g=Math.sin(v*at/12),m=Math.cos(v*at/12);c([g*80,55+m*80,49],[g*97,55+m*97,49],4,nr,z)}s(4,0,55,57,()=>c([0,55,57],[4,120,57],4,16412756,et)),c([4,55,54],[-42,78,54],5,nt,z),h(0,55,58,13,8,nt,z)}else if(t==="bag"){l(0,43,0,218,204,64,7553066),l(0,54,5,228,173,69,13210712),l(0,85,40,222,116,9,9786423),a([[-111,134,47],[111,134,47],[94,87,47],[0,31,48],[-94,87,47]],15910797);for(let v of[-1,1])c([0,33,50],[v*96,90,50],3,jt,z),l(v*79,39,1,15,198,79,6173994),x(v*79,12,45),l(v*50,161,0,14,52,20,qt),l(v*50,144,0,24,18,24,nt,z);l(0,188,0,110,18,22,Tc),l(0,192,0,74,18,26,6765610),h(0,43,48,36,9,8659254,0,12),h(0,43,58,29,5,13579584,0,12),p(0,43,64,12,16,nt)}else if(t==="polygraph"){l(0,56,-5,262,220,94,qt),l(0,56,42,245,200,12,jt,z),l(0,56,50,237,192,11,4281957),l(0,86,55,211,111,13,qt),l(0,86,63,194,96,5,931899);for(let g=-3;g<=3;g++)l(g*24,86,67,1.6,93,2,2909027);for(let g=-1;g<=1;g++)l(0,86+g*25,67,192,1.6,2,2909027);let v=[[-95,80],[-64,80],[-47,103],[-31,80],[-15,80],[2,125],[20,49],[36,94],[52,80],[93,80]];v.slice(1).forEach(([g,m],u)=>c([...v[u],71],[g,m,71],3.4,8323019,et));for(let g of[-80,80])h(g,-4,56,21,16,qt,z),h(g,-4,72,16,3,nt,z),l(g,-4,77,4,16,3,qt);for(let g of[-1,0,1])l(g*23,-5,60,14,11,6,g?As:Cs,et);for(let g of[-89,89])l(g,-61,0,41,14,71,jt,z)}else if(t==="serum"){r(0,-74,0,66,17,jt,12,77,z),r(0,-57,0,76,127,3771804,12,83,Yt),r(0,70,0,83,49,9629413,12,35,Yt),r(0,119,0,34,48,3771804,12,34,Yt),r(0,160,0,43,17,nt,12,43,z),r(0,177,0,27,31,11890492,10,33),r(0,207,0,34,5,15316860,10),r(0,-19,0,81,61,16768949,12,84),p(0,10,86,18,25,1794662);for(let m of[-36,-22])c([m,58,74],[m,72,74],3,nr,et);for(let m of[-.4,2.9])o(0,0,0,m,()=>l(-52,-39,58,6,17,6,9629413,et))}else if(t==="taser"){l(0,53,0,168,268,67,qt),l(0,60,0,184,220,79,13991465),l(0,69,41,152,172,13,3419448);for(let v of[-1,1])l(84*v,70,45,9,180,6,nt,z),l(53*v,188,0,33,25,45,jt,z),l(53*v,205,0,22,12,33,9761773,et);for(let v=-2;v<=2;v++)l(v*22,-50,37,10,28,7,Lo);a([[6,144,50],[-51,55,50],[-6,55,50],[41,144,50]],16764214,et),a([[-8,83,51],[50,83,51],[-26,-5,51]],16771695,et),l(0,72,-43,111,120,8,Lo);for(let v=-2;v<=2;v++)l(0,72+v*18,-49,90,6,6,qt)}else if(t==="coffee"){for(let[u,_,d,y,M]of[[-92,119,10,2311766,139],[-82,139,9,nt,141],[-73,141,5,16770490,134]])r(-13,u,0,_,d,y,24,M,y===nt?z:0);r(-19,-68,0,58,13,jt,16,63,z),r(-19,-55,0,63,107,16770490,16,91),r(-19,-29,0,71,51,2311766,16,84);for(let[u,_]of[[-31,71],[22,85]])r(-19,u,0,_,5,nt,16,_+1,z);r(-19,52,0,93,10,jt,16,93,z),r(-19,62,0,93,4,nr,16,91),r(-19,66,0,79,1,4858905,20),r(-19,67,0,71,1,9585442,20),r(-21,68,-3,61,1,4857877,20);let m=[[61,42,0],[111,44,0],[127,24,0],[126,-6,0],[105,-25,0],[45,-38,0]];m.slice(1).forEach((u,_)=>c(m[_],u,12,16770490,z)),e.at(-19,-2,80,0,()=>p(0,0,0,17,20,nt));for(let[u,_]of[[-46,118],[10,159]]){let d=[[u,82,2],[u-10,99,2],[u+10,116,1],[u+11,_+6,1],[u-8,_+23,0]];d.slice(1).forEach((y,M)=>c(d[M],y,5-M*.65,16768949,et))}}else if(t==="aid"||t==="chest"){let v=t==="aid";l(0,46,0,242,177,125,v?As:Tc),l(0,93,0,245,8,127,qt),l(0,-42,0,242,12,125,jt,z);for(let m of[-1,1])l(m*46,147,0,13,36,26,nt,z),l(m*95,49,0,13,185,132,v?8830130:F4),x(m*79,87,68);l(0,169,0,103,23,28,qt),v?(l(0,25,68,115,32,9,q1),l(0,25,68,32,115,9,q1)):(l(0,30,66,90,73,12,jt,z),l(0,30,73,71,53,6,qt),p(0,30,77,16,22,nt))}else if(t==="return"){l(0,24,0,320,88,146,15635526,z),l(0,1,0,326,25,156,qt),l(-8,96,0,185,71,118,3560040,Yt),l(-8,135,0,201,13,127,nt,z),l(-8,152,0,51,21,27,Y1,et);for(let v of[-1,1]){for(let g of[-1,1])h(g*99,0,v===1?72:-93,45,21,qt),h(g*99,0,v===1?94:-101,28,9,jt,z),h(g*99,0,v===1?103:-106,12,4,9082531,z),l(v*160,39,g*49,7,21,28,v>0?nr:Cs,et);l(-6,103,v*60,11,62,8,nt,z);for(let g=0;g<9;g++)l(g*17-74,51+g%2*10,v*73,16,10,5,qt)}}else if(t==="mirror"){h(0,62,-18,121,36,jt,z,12),h(0,62,20,114,7,Es,Yt,12);for(let v of[-1,1])l(v*53,86,36,90,87,20,nr),l(v*48,81,49,48,26,9,qt),l(v*72,136,43,63,17,14,nt,z),l(v*40,37,42,47,23,15,X1),l(v*83,158,40,14,51,13,nt,z);l(0,60,45,36,112,33,X1),p(0,118,55,18,31,$d),l(0,-64,-8,26,56,26,nt,z)}else if(t==="split")for(let v of[-1,1])o(v*53,v*18,v*29,v*.32,()=>{l(0,67,0,156,232,18,nt,z),l(0,67,0,140,216,21,v===1?ya:As),p(0,67,14,37,57,v===1?Cs:$d),f(65,67,14,97)});else z4(e,t,l,h,p,c)}var F4=5385522,q1=15988970,Y1=16768642,X1=14259532;function z4(e,t,r,i,n,a){let{drum:s,at:o,beam:l}=e;if(t==="quest"){r(0,60,0,191,210,12,15911303);for(let c of[-1,1]){a([-114,63+c*110,0],[114,63+c*110,0],22,15314284);for(let h of[-1,1])a([h*108,63+c*110,0],[h*129,63+c*110,0],27,nt,z)}for(let c=0;c<3;c++)r(-11,139-c*17,8,122-c*31,6,7,11627078);i(10,28,9,40,13,ya),n(10,28,24,18,26,nt)}else if(t==="sunstone"||t==="bloodstone"){let c=t==="sunstone",h=c?4514765:16734277;s(0,-74,0,110,22,qt,10,113),s(0,-52,0,115,14,nt,10,103,z),s(0,-38,0,95,17,c?As:ya,10,80,z),s(0,-26,0,36,104,c?2139034:13186881,6,83,Yt),s(0,78,0,83,148,h,6,0,Yt);for(let p=0;p<5;p++)o(0,0,0,p*at/5,()=>{s(0,-26,86,26,69,nt,4,0,z),n(0,-40,108,10,13,h)})}else if(["approve","reject","mark"].includes(t)){let c=t==="approve"?As:t==="reject"?ya:k4;if(i(0,62,-22,131,47,jt,z),i(0,62,25,132,8,nt,z),i(0,62,34,115,6,c),t==="approve")a([-64,63,52],[-15,12,52],15,nr,z),a([-15,12,52],[71,112,52],15,nr,z);else if(t==="reject")for(let h of[-1,1])a([-59*h,124,51],[59*h,1,51],15,nr,z);else{i(0,62,41,76,6,Cs,et),i(0,62,47,61,6,c),n(0,62,55,18,22,Cs);for(let h=0;h<4;h++){let p=at*h/4;a([Math.cos(p)*49,62+Math.sin(p)*49,57],[Math.cos(p)*95,62+Math.sin(p)*95,57],6,nt,z)}}}else if(t==="crown"){s(0,-33,0,112,61,jt,12,121,z),s(0,-20,0,121,33,nt,12,121,z);for(let c=0;c<8;c++)o(0,0,0,at*c/8,()=>{e.roof(0,20,107,96,c%2?100:146,39,9,13,nt,z),s(0,c%2?115:160,107,13,18,nr,6,9,z),n(0,56,127,16,22,c%2?$d:Cs)})}else if(t==="ballot")r(0,23,0,211,133,146,As),r(0,82,0,227,23,159,jt,z),r(0,94,0,139,7,22,qt),r(0,129,0,109,111,9,nr),r(0,171,0,114,9,10,nt),n(0,18,75,20,27,nt);else if(t==="lantern"){s(0,-64,0,91,33,qt,8,79),s(0,-33,0,84,14,nt,8,85,z),s(0,-17,0,62,146,Y1,8,61,et);for(let c=0;c<8;c++)o(0,0,0,c*at/8,()=>r(0,48,67,10,171,10,jt,z));s(0,122,0,95,52,nt,8,41,z),s(0,174,0,42,16,qt,8,38),i(0,209,-6,26,13,nt,z),i(0,209,7,16,4,qt)}}function Do(e){let t=e[0],r=e[1],i=e[2];return Math.sqrt(t*t+r*r+i*i)}function Zd(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function O4(e,t,r,i){return e[0]=t,e[1]=r,e[2]=i,e}function K1(e,t,r){return e[0]=t[0]+r[0],e[1]=t[1]+r[1],e[2]=t[2]+r[2],e}function J1(e,t,r){return e[0]=t[0]-r[0],e[1]=t[1]-r[1],e[2]=t[2]-r[2],e}function B4(e,t,r){return e[0]=t[0]*r[0],e[1]=t[1]*r[1],e[2]=t[2]*r[2],e}function H4(e,t,r){return e[0]=t[0]/r[0],e[1]=t[1]/r[1],e[2]=t[2]/r[2],e}function Wd(e,t,r){return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e}function V4(e,t){let r=t[0]-e[0],i=t[1]-e[1],n=t[2]-e[2];return Math.sqrt(r*r+i*i+n*n)}function G4(e,t){let r=t[0]-e[0],i=t[1]-e[1],n=t[2]-e[2];return r*r+i*i+n*n}function Q1(e){let t=e[0],r=e[1],i=e[2];return t*t+r*r+i*i}function $4(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}function W4(e,t){return e[0]=1/t[0],e[1]=1/t[1],e[2]=1/t[2],e}function Yd(e,t){let r=t[0],i=t[1],n=t[2],a=r*r+i*i+n*n;return a>0&&(a=1/Math.sqrt(a)),e[0]=t[0]*a,e[1]=t[1]*a,e[2]=t[2]*a,e}function dg(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function eg(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[0],o=r[1],l=r[2];return e[0]=n*l-a*o,e[1]=a*s-i*l,e[2]=i*o-n*s,e}function j4(e,t,r,i){let n=t[0],a=t[1],s=t[2];return e[0]=n+i*(r[0]-n),e[1]=a+i*(r[1]-a),e[2]=s+i*(r[2]-s),e}function q4(e,t,r,i,n){let a=Math.exp(-i*n),s=t[0],o=t[1],l=t[2];return e[0]=r[0]+(s-r[0])*a,e[1]=r[1]+(o-r[1])*a,e[2]=r[2]+(l-r[2])*a,e}function X4(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[3]*i+r[7]*n+r[11]*a+r[15];return s=s||1,e[0]=(r[0]*i+r[4]*n+r[8]*a+r[12])/s,e[1]=(r[1]*i+r[5]*n+r[9]*a+r[13])/s,e[2]=(r[2]*i+r[6]*n+r[10]*a+r[14])/s,e}function Z4(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[3]*i+r[7]*n+r[11]*a+r[15];return s=s||1,e[0]=(r[0]*i+r[4]*n+r[8]*a)/s,e[1]=(r[1]*i+r[5]*n+r[9]*a)/s,e[2]=(r[2]*i+r[6]*n+r[10]*a)/s,e}function Y4(e,t,r){let i=t[0],n=t[1],a=t[2];return e[0]=i*r[0]+n*r[3]+a*r[6],e[1]=i*r[1]+n*r[4]+a*r[7],e[2]=i*r[2]+n*r[5]+a*r[8],e}function K4(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[0],o=r[1],l=r[2],c=r[3],h=o*a-l*n,p=l*i-s*a,f=s*n-o*i,x=o*f-l*p,v=l*h-s*f,g=s*p-o*h,m=c*2;return h*=m,p*=m,f*=m,x*=2,v*=2,g*=2,e[0]=i+h+x,e[1]=n+p+v,e[2]=a+f+g,e}var J4=(function(){let e=[0,0,0],t=[0,0,0];return function(r,i){Zd(e,r),Zd(t,i),Yd(e,e),Yd(t,t);let n=dg(e,t);return n>1?0:n<-1?Math.PI:Math.acos(n)}})();function Q4(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}var dn=class fg extends Array{constructor(t=0,r=t,i=t){return super(t,r,i),this}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(t){this[0]=t}set y(t){this[1]=t}set z(t){this[2]=t}set(t,r=t,i=t){return t.length?this.copy(t):(O4(this,t,r,i),this)}copy(t){return Zd(this,t),this}add(t,r){return r?K1(this,t,r):K1(this,this,t),this}sub(t,r){return r?J1(this,t,r):J1(this,this,t),this}multiply(t){return t.length?B4(this,this,t):Wd(this,this,t),this}divide(t){return t.length?H4(this,this,t):Wd(this,this,1/t),this}inverse(t=this){return W4(this,t),this}len(){return Do(this)}distance(t){return t?V4(this,t):Do(this)}squaredLen(){return Q1(this)}squaredDistance(t){return t?G4(this,t):Q1(this)}negate(t=this){return $4(this,t),this}cross(t,r){return r?eg(this,t,r):eg(this,this,t),this}scale(t){return Wd(this,this,t),this}normalize(){return Yd(this,this),this}dot(t){return dg(this,t)}equals(t){return Q4(this,t)}applyMatrix3(t){return Y4(this,this,t),this}applyMatrix4(t){return X4(this,this,t),this}scaleRotateMatrix4(t){return Z4(this,this,t),this}applyQuaternion(t){return K4(this,this,t),this}angle(t){return J4(this,t)}lerp(t,r){return j4(this,this,t,r),this}smoothLerp(t,r,i){return q4(this,this,t,r,i),this}clone(){return new fg(this[0],this[1],this[2])}fromArray(t,r=0){return this[0]=t[r],this[1]=t[r+1],this[2]=t[r+2],this}toArray(t=[],r=0){return t[r]=this[0],t[r+1]=this[1],t[r+2]=this[2],t}transformDirection(t){let r=this[0],i=this[1],n=this[2];return this[0]=t[0]*r+t[4]*i+t[8]*n,this[1]=t[1]*r+t[5]*i+t[9]*n,this[2]=t[2]*r+t[6]*i+t[10]*n,this.normalize()}},tg=new dn,e5=1,t5=1,rg=!1,pg=class{constructor(e,t={}){e.canvas||console.error("gl not passed as first argument to Geometry"),this.gl=e,this.attributes=t,this.id=e5++,this.VAOs={},this.drawRange={start:0,count:0},this.instancedCount=0,this.gl.renderer.bindVertexArray(null),this.gl.renderer.currentGeometry=null,this.glState=this.gl.renderer.state;for(let r in t)this.addAttribute(r,t[r])}addAttribute(e,t){if(this.attributes[e]=t,t.id=t5++,t.size=t.size||1,t.type=t.type||(t.data.constructor===Float32Array?this.gl.FLOAT:t.data.constructor===Uint16Array?this.gl.UNSIGNED_SHORT:this.gl.UNSIGNED_INT),t.target=e==="index"?this.gl.ELEMENT_ARRAY_BUFFER:this.gl.ARRAY_BUFFER,t.normalized=t.normalized||!1,t.stride=t.stride||0,t.offset=t.offset||0,t.count=t.count||(t.stride?t.data.byteLength/t.stride:t.data.length/t.size),t.divisor=t.instanced||0,t.needsUpdate=!1,t.usage=t.usage||this.gl.STATIC_DRAW,t.buffer||this.updateAttribute(t),t.divisor){if(this.isInstanced=!0,this.instancedCount&&this.instancedCount!==t.count*t.divisor)return console.warn("geometry has multiple instanced buffers of different length"),this.instancedCount=Math.min(this.instancedCount,t.count*t.divisor);this.instancedCount=t.count*t.divisor}else e==="index"?this.drawRange.count=t.count:this.attributes.index||(this.drawRange.count=Math.max(this.drawRange.count,t.count))}updateAttribute(e){let t=!e.buffer;t&&(e.buffer=this.gl.createBuffer()),this.glState.boundBuffer!==e.buffer&&(this.gl.bindBuffer(e.target,e.buffer),this.glState.boundBuffer=e.buffer),t?this.gl.bufferData(e.target,e.data,e.usage):this.gl.bufferSubData(e.target,0,e.data),e.needsUpdate=!1}setIndex(e){this.addAttribute("index",e)}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}setInstancedCount(e){this.instancedCount=e}createVAO(e){this.VAOs[e.attributeOrder]=this.gl.renderer.createVertexArray(),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.bindAttributes(e)}bindAttributes(e){e.attributeLocations.forEach((t,{name:r,type:i})=>{if(!this.attributes[r]){console.warn(`active attribute ${r} not being supplied`);return}let n=this.attributes[r];this.gl.bindBuffer(n.target,n.buffer),this.glState.boundBuffer=n.buffer;let a=1;i===35674&&(a=2),i===35675&&(a=3),i===35676&&(a=4);let s=n.size/a,o=a===1?0:a*a*4,l=a===1?0:a*4;for(let c=0;c<a;c++)this.gl.vertexAttribPointer(t+c,s,n.type,n.normalized,n.stride+o,n.offset+c*l),this.gl.enableVertexAttribArray(t+c),this.gl.renderer.vertexAttribDivisor(t+c,n.divisor)}),this.attributes.index&&this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.attributes.index.buffer)}draw({program:e,mode:t=this.gl.TRIANGLES}){this.gl.renderer.currentGeometry!==`${this.id}_${e.attributeOrder}`&&(this.VAOs[e.attributeOrder]||this.createVAO(e),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.gl.renderer.currentGeometry=`${this.id}_${e.attributeOrder}`),e.attributeLocations.forEach((i,{name:n})=>{let a=this.attributes[n];a.needsUpdate&&this.updateAttribute(a)});let r=2;this.attributes.index?.type===this.gl.UNSIGNED_INT&&(r=4),this.isInstanced?this.attributes.index?this.gl.renderer.drawElementsInstanced(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*r,this.instancedCount):this.gl.renderer.drawArraysInstanced(t,this.drawRange.start,this.drawRange.count,this.instancedCount):this.attributes.index?this.gl.drawElements(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*r):this.gl.drawArrays(t,this.drawRange.start,this.drawRange.count)}getPosition(){let e=this.attributes.position;if(e.data)return e;if(!rg)return console.warn("No position buffer data found to compute bounds"),rg=!0}computeBoundingBox(e){e||(e=this.getPosition());let t=e.data,r=e.size;this.bounds||(this.bounds={min:new dn,max:new dn,center:new dn,scale:new dn,radius:1/0});let i=this.bounds.min,n=this.bounds.max,a=this.bounds.center,s=this.bounds.scale;i.set(1/0),n.set(-1/0);for(let o=0,l=t.length;o<l;o+=r){let c=t[o],h=t[o+1],p=t[o+2];i.x=Math.min(c,i.x),i.y=Math.min(h,i.y),i.z=Math.min(p,i.z),n.x=Math.max(c,n.x),n.y=Math.max(h,n.y),n.z=Math.max(p,n.z)}s.sub(n,i),a.add(i,n).divide(2)}computeBoundingSphere(e){e||(e=this.getPosition());let t=e.data,r=e.size;this.bounds||this.computeBoundingBox(e);let i=0;for(let n=0,a=t.length;n<a;n+=r)tg.fromArray(t,n),i=Math.max(i,this.bounds.center.squaredDistance(tg));this.bounds.radius=Math.sqrt(i)}remove(){for(let e in this.VAOs)this.gl.renderer.deleteVertexArray(this.VAOs[e]),delete this.VAOs[e];for(let e in this.attributes)this.gl.deleteBuffer(this.attributes[e].buffer),delete this.attributes[e]}},r5=1,ig={},mg=class{constructor(e,{vertex:t,fragment:r,uniforms:i={},transparent:n=!1,cullFace:a=e.BACK,frontFace:s=e.CCW,depthTest:o=!0,depthWrite:l=!0,depthFunc:c=e.LEQUAL}={}){e.canvas||console.error("gl not passed as first argument to Program"),this.gl=e,this.uniforms=i,this.id=r5++,t||console.warn("vertex shader not supplied"),r||console.warn("fragment shader not supplied"),this.transparent=n,this.cullFace=a,this.frontFace=s,this.depthTest=o,this.depthWrite=l,this.depthFunc=c,this.blendFunc={},this.blendEquation={},this.stencilFunc={},this.stencilOp={},this.transparent&&!this.blendFunc.src&&(this.gl.renderer.premultipliedAlpha?this.setBlendFunc(this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA):this.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA)),this.vertexShader=e.createShader(e.VERTEX_SHADER),this.fragmentShader=e.createShader(e.FRAGMENT_SHADER),this.program=e.createProgram(),e.attachShader(this.program,this.vertexShader),e.attachShader(this.program,this.fragmentShader),this.setShaders({vertex:t,fragment:r})}setShaders({vertex:e,fragment:t}){if(e&&(this.gl.shaderSource(this.vertexShader,e),this.gl.compileShader(this.vertexShader),this.gl.getShaderInfoLog(this.vertexShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${ng(e)}`)),t&&(this.gl.shaderSource(this.fragmentShader,t),this.gl.compileShader(this.fragmentShader),this.gl.getShaderInfoLog(this.fragmentShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${ng(t)}`)),this.gl.linkProgram(this.program),!this.gl.getProgramParameter(this.program,this.gl.LINK_STATUS))return console.warn(this.gl.getProgramInfoLog(this.program));this.uniformLocations=new Map;let r=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_UNIFORMS);for(let a=0;a<r;a++){let s=this.gl.getActiveUniform(this.program,a);this.uniformLocations.set(s,this.gl.getUniformLocation(this.program,s.name));let o=s.name.match(/(\w+)/g);s.uniformName=o[0],s.nameComponents=o.slice(1)}this.attributeLocations=new Map;let i=[],n=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let s=this.gl.getActiveAttrib(this.program,a),o=this.gl.getAttribLocation(this.program,s.name);o!==-1&&(i[o]=s.name,this.attributeLocations.set(s,o))}this.attributeOrder=i.join("")}setBlendFunc(e,t,r,i){this.blendFunc.src=e,this.blendFunc.dst=t,this.blendFunc.srcAlpha=r,this.blendFunc.dstAlpha=i,e&&(this.transparent=!0)}setBlendEquation(e,t){this.blendEquation.modeRGB=e,this.blendEquation.modeAlpha=t}setStencilFunc(e,t,r){this.stencilRef=t,this.stencilFunc.func=e,this.stencilFunc.ref=t,this.stencilFunc.mask=r}setStencilOp(e,t,r){this.stencilOp.stencilFail=e,this.stencilOp.depthFail=t,this.stencilOp.depthPass=r}applyState(){this.depthTest?this.gl.renderer.enable(this.gl.DEPTH_TEST):this.gl.renderer.disable(this.gl.DEPTH_TEST),this.cullFace?this.gl.renderer.enable(this.gl.CULL_FACE):this.gl.renderer.disable(this.gl.CULL_FACE),this.blendFunc.src?this.gl.renderer.enable(this.gl.BLEND):this.gl.renderer.disable(this.gl.BLEND),this.cullFace&&this.gl.renderer.setCullFace(this.cullFace),this.gl.renderer.setFrontFace(this.frontFace),this.gl.renderer.setDepthMask(this.depthWrite),this.gl.renderer.setDepthFunc(this.depthFunc),this.blendFunc.src&&this.gl.renderer.setBlendFunc(this.blendFunc.src,this.blendFunc.dst,this.blendFunc.srcAlpha,this.blendFunc.dstAlpha),this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB,this.blendEquation.modeAlpha),this.stencilFunc.func||this.stencilOp.stencilFail?this.gl.renderer.enable(this.gl.STENCIL_TEST):this.gl.renderer.disable(this.gl.STENCIL_TEST),this.gl.renderer.setStencilFunc(this.stencilFunc.func,this.stencilFunc.ref,this.stencilFunc.mask),this.gl.renderer.setStencilOp(this.stencilOp.stencilFail,this.stencilOp.depthFail,this.stencilOp.depthPass)}use({flipFaces:e=!1}={}){let t=-1;this.gl.renderer.state.currentProgram===this.id||(this.gl.useProgram(this.program),this.gl.renderer.state.currentProgram=this.id),this.uniformLocations.forEach((r,i)=>{let n=this.uniforms[i.uniformName];for(let a of i.nameComponents){if(!n)break;if(a in n)n=n[a];else{if(Array.isArray(n.value))break;n=void 0;break}}if(!n)return ag(`Active uniform ${i.name} has not been supplied`);if(n&&n.value===void 0)return ag(`${i.name} uniform is missing a value parameter`);if(n.value.texture)return t=t+1,n.value.update(t),jd(this.gl,i.type,r,t);if(n.value.length&&n.value[0].texture){let a=[];return n.value.forEach(s=>{t=t+1,s.update(t),a.push(t)}),jd(this.gl,i.type,r,a)}jd(this.gl,i.type,r,n.value)}),this.applyState(),e&&this.gl.renderer.setFrontFace(this.frontFace===this.gl.CCW?this.gl.CW:this.gl.CCW)}remove(){this.gl.deleteProgram(this.program)}};function jd(e,t,r,i){i=i.length?i5(i):i;let n=e.renderer.state.uniformLocations.get(r);if(i.length)if(n===void 0||n.length!==i.length)e.renderer.state.uniformLocations.set(r,i.slice(0));else{if(n5(n,i))return;n.set?n.set(i):a5(n,i),e.renderer.state.uniformLocations.set(r,n)}else{if(n===i)return;e.renderer.state.uniformLocations.set(r,i)}switch(t){case 5126:return i.length?e.uniform1fv(r,i):e.uniform1f(r,i);case 35664:return e.uniform2fv(r,i);case 35665:return e.uniform3fv(r,i);case 35666:return e.uniform4fv(r,i);case 35670:case 5124:case 35678:case 36306:case 35680:case 36289:return i.length?e.uniform1iv(r,i):e.uniform1i(r,i);case 35671:case 35667:return e.uniform2iv(r,i);case 35672:case 35668:return e.uniform3iv(r,i);case 35673:case 35669:return e.uniform4iv(r,i);case 35674:return e.uniformMatrix2fv(r,!1,i);case 35675:return e.uniformMatrix3fv(r,!1,i);case 35676:return e.uniformMatrix4fv(r,!1,i)}}function ng(e){let t=e.split(`
`);for(let r=0;r<t.length;r++)t[r]=r+1+": "+t[r];return t.join(`
`)}function i5(e){let t=e.length,r=e[0].length;if(r===void 0)return e;let i=t*r,n=ig[i];n||(ig[i]=n=new Float32Array(i));for(let a=0;a<t;a++)n.set(e[a],a*r);return n}function n5(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function a5(e,t){for(let r=0,i=e.length;r<i;r++)e[r]=t[r]}var qd=0;function ag(e){qd>100||(console.warn(e),qd++,qd>100&&console.warn("More than 100 program warnings - stopping logs."))}var Xd=new dn,s5=1,gg=class{constructor({canvas:e=document.createElement("canvas"),width:t=300,height:r=150,dpr:i=1,alpha:n=!1,depth:a=!0,stencil:s=!1,antialias:o=!1,premultipliedAlpha:l=!1,preserveDrawingBuffer:c=!1,powerPreference:h="default",autoClear:p=!0,webgl:f=2}={}){let x={alpha:n,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h};this.dpr=i,this.alpha=n,this.color=!0,this.depth=a,this.stencil=s,this.premultipliedAlpha=l,this.autoClear=p,this.id=s5++,f===2&&(this.gl=e.getContext("webgl2",x)),this.isWebgl2=!!this.gl,this.gl||(this.gl=e.getContext("webgl",x)),this.gl||console.error("unable to create webgl context"),this.gl.renderer=this,this.setSize(t,r),this.state={},this.state.blendFunc={src:this.gl.ONE,dst:this.gl.ZERO},this.state.blendEquation={modeRGB:this.gl.FUNC_ADD},this.state.cullFace=!1,this.state.frontFace=this.gl.CCW,this.state.depthMask=!0,this.state.depthFunc=this.gl.LEQUAL,this.state.premultiplyAlpha=!1,this.state.flipY=!1,this.state.unpackAlignment=4,this.state.framebuffer=null,this.state.viewport={x:0,y:0,width:null,height:null},this.state.textureUnits=[],this.state.activeTextureUnit=0,this.state.boundBuffer=null,this.state.uniformLocations=new Map,this.state.currentProgram=null,this.extensions={},this.isWebgl2?(this.getExtension("EXT_color_buffer_float"),this.getExtension("OES_texture_float_linear")):(this.getExtension("OES_texture_float"),this.getExtension("OES_texture_float_linear"),this.getExtension("OES_texture_half_float"),this.getExtension("OES_texture_half_float_linear"),this.getExtension("OES_element_index_uint"),this.getExtension("OES_standard_derivatives"),this.getExtension("EXT_sRGB"),this.getExtension("WEBGL_depth_texture"),this.getExtension("WEBGL_draw_buffers")),this.getExtension("WEBGL_compressed_texture_astc"),this.getExtension("EXT_texture_compression_bptc"),this.getExtension("WEBGL_compressed_texture_s3tc"),this.getExtension("WEBGL_compressed_texture_etc1"),this.getExtension("WEBGL_compressed_texture_pvrtc"),this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),this.vertexAttribDivisor=this.getExtension("ANGLE_instanced_arrays","vertexAttribDivisor","vertexAttribDivisorANGLE"),this.drawArraysInstanced=this.getExtension("ANGLE_instanced_arrays","drawArraysInstanced","drawArraysInstancedANGLE"),this.drawElementsInstanced=this.getExtension("ANGLE_instanced_arrays","drawElementsInstanced","drawElementsInstancedANGLE"),this.createVertexArray=this.getExtension("OES_vertex_array_object","createVertexArray","createVertexArrayOES"),this.bindVertexArray=this.getExtension("OES_vertex_array_object","bindVertexArray","bindVertexArrayOES"),this.deleteVertexArray=this.getExtension("OES_vertex_array_object","deleteVertexArray","deleteVertexArrayOES"),this.drawBuffers=this.getExtension("WEBGL_draw_buffers","drawBuffers","drawBuffersWEBGL"),this.parameters={},this.parameters.maxTextureUnits=this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),this.parameters.maxAnisotropy=this.getExtension("EXT_texture_filter_anisotropic")?this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0}setSize(e,t){this.width=e,this.height=t,this.gl.canvas.width=e*this.dpr,this.gl.canvas.height=t*this.dpr,this.gl.canvas.style&&Object.assign(this.gl.canvas.style,{width:e+"px",height:t+"px"})}setViewport(e,t,r=0,i=0){this.state.viewport.width===e&&this.state.viewport.height===t||(this.state.viewport.width=e,this.state.viewport.height=t,this.state.viewport.x=r,this.state.viewport.y=i,this.gl.viewport(r,i,e,t))}setScissor(e,t,r=0,i=0){this.gl.scissor(r,i,e,t)}enable(e){this.state[e]!==!0&&(this.gl.enable(e),this.state[e]=!0)}disable(e){this.state[e]!==!1&&(this.gl.disable(e),this.state[e]=!1)}setBlendFunc(e,t,r,i){this.state.blendFunc.src===e&&this.state.blendFunc.dst===t&&this.state.blendFunc.srcAlpha===r&&this.state.blendFunc.dstAlpha===i||(this.state.blendFunc.src=e,this.state.blendFunc.dst=t,this.state.blendFunc.srcAlpha=r,this.state.blendFunc.dstAlpha=i,r!==void 0?this.gl.blendFuncSeparate(e,t,r,i):this.gl.blendFunc(e,t))}setBlendEquation(e,t){e=e||this.gl.FUNC_ADD,!(this.state.blendEquation.modeRGB===e&&this.state.blendEquation.modeAlpha===t)&&(this.state.blendEquation.modeRGB=e,this.state.blendEquation.modeAlpha=t,t!==void 0?this.gl.blendEquationSeparate(e,t):this.gl.blendEquation(e))}setCullFace(e){this.state.cullFace!==e&&(this.state.cullFace=e,this.gl.cullFace(e))}setFrontFace(e){this.state.frontFace!==e&&(this.state.frontFace=e,this.gl.frontFace(e))}setDepthMask(e){this.state.depthMask!==e&&(this.state.depthMask=e,this.gl.depthMask(e))}setDepthFunc(e){this.state.depthFunc!==e&&(this.state.depthFunc=e,this.gl.depthFunc(e))}setStencilMask(e){this.state.stencilMask!==e&&(this.state.stencilMask=e,this.gl.stencilMask(e))}setStencilFunc(e,t,r){this.state.stencilFunc===e&&this.state.stencilRef===t&&this.state.stencilFuncMask===r||(this.state.stencilFunc=e||this.gl.ALWAYS,this.state.stencilRef=t||0,this.state.stencilFuncMask=r||0,this.gl.stencilFunc(e||this.gl.ALWAYS,t||0,r||0))}setStencilOp(e,t,r){this.state.stencilFail===e&&this.state.stencilDepthFail===t&&this.state.stencilDepthPass===r||(this.state.stencilFail=e,this.state.stencilDepthFail=t,this.state.stencilDepthPass=r,this.gl.stencilOp(e,t,r))}activeTexture(e){this.state.activeTextureUnit!==e&&(this.state.activeTextureUnit=e,this.gl.activeTexture(this.gl.TEXTURE0+e))}bindFramebuffer({target:e=this.gl.FRAMEBUFFER,buffer:t=null}={}){this.state.framebuffer!==t&&(this.state.framebuffer=t,this.gl.bindFramebuffer(e,t))}getExtension(e,t,r){return t&&this.gl[t]?this.gl[t].bind(this.gl):(this.extensions[e]||(this.extensions[e]=this.gl.getExtension(e)),t?this.extensions[e]?this.extensions[e][r].bind(this.extensions[e]):null:this.extensions[e])}sortOpaque(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:e.zDepth!==t.zDepth?e.zDepth-t.zDepth:t.id-e.id}sortTransparent(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.zDepth!==t.zDepth?t.zDepth-e.zDepth:t.id-e.id}sortUI(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:t.id-e.id}getRenderList({scene:e,camera:t,frustumCull:r,sort:i}){let n=[];if(t&&r&&t.updateFrustum(),e.traverse(a=>{if(!a.visible)return!0;a.draw&&(r&&a.frustumCulled&&t&&!t.frustumIntersectsMesh(a)||n.push(a))}),i){let a=[],s=[],o=[];n.forEach(l=>{l.program.transparent?l.program.depthTest?s.push(l):o.push(l):a.push(l),l.zDepth=0,!(l.renderOrder!==0||!l.program.depthTest||!t)&&(l.worldMatrix.getTranslation(Xd),Xd.applyMatrix4(t.projectionViewMatrix),l.zDepth=Xd.z)}),a.sort(this.sortOpaque),s.sort(this.sortTransparent),o.sort(this.sortUI),n=a.concat(s,o)}return n}render({scene:e,camera:t,target:r=null,update:i=!0,sort:n=!0,frustumCull:a=!0,clear:s}){r===null?(this.bindFramebuffer(),this.setViewport(this.width*this.dpr,this.height*this.dpr)):(this.bindFramebuffer(r),this.setViewport(r.width,r.height)),(s||this.autoClear&&s!==!1)&&(this.depth&&(!r||r.depth)&&(this.enable(this.gl.DEPTH_TEST),this.setDepthMask(!0)),(this.stencil||!r||r.stencil)&&(this.enable(this.gl.STENCIL_TEST),this.setStencilMask(255)),this.gl.clear((this.color?this.gl.COLOR_BUFFER_BIT:0)|(this.depth?this.gl.DEPTH_BUFFER_BIT:0)|(this.stencil?this.gl.STENCIL_BUFFER_BIT:0))),i&&e.updateMatrixWorld(),t&&t.updateMatrixWorld(),this.getRenderList({scene:e,camera:t,frustumCull:a,sort:n}).forEach(o=>{o.draw({camera:t})})}};function o5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}function l5(e,t,r,i,n){return e[0]=t,e[1]=r,e[2]=i,e[3]=n,e}function c5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r*r+i*i+n*n+a*a;return s>0&&(s=1/Math.sqrt(s)),e[0]=r*s,e[1]=i*s,e[2]=n*s,e[3]=a*s,e}function u5(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function h5(e){return e[0]=0,e[1]=0,e[2]=0,e[3]=1,e}function d5(e,t,r){r=r*.5;let i=Math.sin(r);return e[0]=i*t[0],e[1]=i*t[1],e[2]=i*t[2],e[3]=Math.cos(r),e}function sg(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=r[0],l=r[1],c=r[2],h=r[3];return e[0]=i*h+s*o+n*c-a*l,e[1]=n*h+s*l+a*o-i*c,e[2]=a*h+s*c+i*l-n*o,e[3]=s*h-i*o-n*l-a*c,e}function f5(e,t,r){r*=.5;let i=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(r),l=Math.cos(r);return e[0]=i*l+s*o,e[1]=n*l+a*o,e[2]=a*l-n*o,e[3]=s*l-i*o,e}function p5(e,t,r){r*=.5;let i=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(r),l=Math.cos(r);return e[0]=i*l-a*o,e[1]=n*l+s*o,e[2]=a*l+i*o,e[3]=s*l-n*o,e}function m5(e,t,r){r*=.5;let i=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(r),l=Math.cos(r);return e[0]=i*l+n*o,e[1]=n*l-i*o,e[2]=a*l+s*o,e[3]=s*l-a*o,e}function g5(e,t,r,i){let n=t[0],a=t[1],s=t[2],o=t[3],l=r[0],c=r[1],h=r[2],p=r[3],f,x,v,g,m;return x=n*l+a*c+s*h+o*p,x<0&&(x=-x,l=-l,c=-c,h=-h,p=-p),1-x>1e-6?(f=Math.acos(x),v=Math.sin(f),g=Math.sin((1-i)*f)/v,m=Math.sin(i*f)/v):(g=1-i,m=i),e[0]=g*n+m*l,e[1]=g*a+m*c,e[2]=g*s+m*h,e[3]=g*o+m*p,e}function v5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r*r+i*i+n*n+a*a,o=s?1/s:0;return e[0]=-r*o,e[1]=-i*o,e[2]=-n*o,e[3]=a*o,e}function x5(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e[3]=t[3],e}function _5(e,t){let r=t[0]+t[4]+t[8],i;if(r>0)i=Math.sqrt(r+1),e[3]=.5*i,i=.5/i,e[0]=(t[5]-t[7])*i,e[1]=(t[6]-t[2])*i,e[2]=(t[1]-t[3])*i;else{let n=0;t[4]>t[0]&&(n=1),t[8]>t[n*3+n]&&(n=2);let a=(n+1)%3,s=(n+2)%3;i=Math.sqrt(t[n*3+n]-t[a*3+a]-t[s*3+s]+1),e[n]=.5*i,i=.5/i,e[3]=(t[a*3+s]-t[s*3+a])*i,e[a]=(t[a*3+n]+t[n*3+a])*i,e[s]=(t[s*3+n]+t[n*3+s])*i}return e}function y5(e,t,r="YXZ"){let i=Math.sin(t[0]*.5),n=Math.cos(t[0]*.5),a=Math.sin(t[1]*.5),s=Math.cos(t[1]*.5),o=Math.sin(t[2]*.5),l=Math.cos(t[2]*.5);return r==="XYZ"?(e[0]=i*s*l+n*a*o,e[1]=n*a*l-i*s*o,e[2]=n*s*o+i*a*l,e[3]=n*s*l-i*a*o):r==="YXZ"?(e[0]=i*s*l+n*a*o,e[1]=n*a*l-i*s*o,e[2]=n*s*o-i*a*l,e[3]=n*s*l+i*a*o):r==="ZXY"?(e[0]=i*s*l-n*a*o,e[1]=n*a*l+i*s*o,e[2]=n*s*o+i*a*l,e[3]=n*s*l-i*a*o):r==="ZYX"?(e[0]=i*s*l-n*a*o,e[1]=n*a*l+i*s*o,e[2]=n*s*o-i*a*l,e[3]=n*s*l+i*a*o):r==="YZX"?(e[0]=i*s*l+n*a*o,e[1]=n*a*l+i*s*o,e[2]=n*s*o-i*a*l,e[3]=n*s*l-i*a*o):r==="XZY"&&(e[0]=i*s*l-n*a*o,e[1]=n*a*l-i*s*o,e[2]=n*s*o+i*a*l,e[3]=n*s*l+i*a*o),e}var b5=o5,M5=l5,S5=u5,w5=c5,T5=class extends Array{constructor(e=0,t=0,r=0,i=1){super(e,t,r,i),this.onChange=()=>{},this._target=this;let n=["0","1","2","3"];return new Proxy(this,{set(a,s){let o=Reflect.set(...arguments);return o&&n.includes(s)&&a.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}get w(){return this[3]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set w(e){this._target[3]=e,this.onChange()}identity(){return h5(this._target),this.onChange(),this}set(e,t,r,i){return e.length?this.copy(e):(M5(this._target,e,t,r,i),this.onChange(),this)}rotateX(e){return f5(this._target,this._target,e),this.onChange(),this}rotateY(e){return p5(this._target,this._target,e),this.onChange(),this}rotateZ(e){return m5(this._target,this._target,e),this.onChange(),this}inverse(e=this._target){return v5(this._target,e),this.onChange(),this}conjugate(e=this._target){return x5(this._target,e),this.onChange(),this}copy(e){return b5(this._target,e),this.onChange(),this}normalize(e=this._target){return w5(this._target,e),this.onChange(),this}multiply(e,t){return t?sg(this._target,e,t):sg(this._target,this._target,e),this.onChange(),this}dot(e){return S5(this._target,e)}fromMatrix3(e){return _5(this._target,e),this.onChange(),this}fromEuler(e,t){return y5(this._target,e,e.order),t||this.onChange(),this}fromAxisAngle(e,t){return d5(this._target,e,t),this.onChange(),this}slerp(e,t){return g5(this._target,this._target,e,t),this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this._target[3]=e[t+3],this.onChange(),this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e}},E5=1e-6;function A5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function C5(e,t,r,i,n,a,s,o,l,c,h,p,f,x,v,g,m){return e[0]=t,e[1]=r,e[2]=i,e[3]=n,e[4]=a,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e[9]=h,e[10]=p,e[11]=f,e[12]=x,e[13]=v,e[14]=g,e[15]=m,e}function R5(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function L5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],x=t[11],v=t[12],g=t[13],m=t[14],u=t[15],_=r*o-i*s,d=r*l-n*s,y=r*c-a*s,M=i*l-n*o,b=i*c-a*o,S=n*c-a*l,E=h*g-p*v,T=h*m-f*v,w=h*u-x*v,C=p*m-f*g,R=p*u-x*g,A=f*u-x*m,L=_*A-d*R+y*C+M*w-b*T+S*E;return L?(L=1/L,e[0]=(o*A-l*R+c*C)*L,e[1]=(n*R-i*A-a*C)*L,e[2]=(g*S-m*b+u*M)*L,e[3]=(f*b-p*S-x*M)*L,e[4]=(l*w-s*A-c*T)*L,e[5]=(r*A-n*w+a*T)*L,e[6]=(m*y-v*S-u*d)*L,e[7]=(h*S-f*y+x*d)*L,e[8]=(s*R-o*w+c*E)*L,e[9]=(i*w-r*R-a*E)*L,e[10]=(v*b-g*y+u*_)*L,e[11]=(p*y-h*b-x*_)*L,e[12]=(o*T-s*C-l*E)*L,e[13]=(r*C-i*T+n*E)*L,e[14]=(g*d-v*M-m*_)*L,e[15]=(h*M-p*d+f*_)*L,e):null}function vg(e){let t=e[0],r=e[1],i=e[2],n=e[3],a=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=e[9],p=e[10],f=e[11],x=e[12],v=e[13],g=e[14],m=e[15],u=t*s-r*a,_=t*o-i*a,d=t*l-n*a,y=r*o-i*s,M=r*l-n*s,b=i*l-n*o,S=c*v-h*x,E=c*g-p*x,T=c*m-f*x,w=h*g-p*v,C=h*m-f*v,R=p*m-f*g;return u*R-_*C+d*w+y*T-M*E+b*S}function og(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],p=t[8],f=t[9],x=t[10],v=t[11],g=t[12],m=t[13],u=t[14],_=t[15],d=r[0],y=r[1],M=r[2],b=r[3];return e[0]=d*i+y*o+M*p+b*g,e[1]=d*n+y*l+M*f+b*m,e[2]=d*a+y*c+M*x+b*u,e[3]=d*s+y*h+M*v+b*_,d=r[4],y=r[5],M=r[6],b=r[7],e[4]=d*i+y*o+M*p+b*g,e[5]=d*n+y*l+M*f+b*m,e[6]=d*a+y*c+M*x+b*u,e[7]=d*s+y*h+M*v+b*_,d=r[8],y=r[9],M=r[10],b=r[11],e[8]=d*i+y*o+M*p+b*g,e[9]=d*n+y*l+M*f+b*m,e[10]=d*a+y*c+M*x+b*u,e[11]=d*s+y*h+M*v+b*_,d=r[12],y=r[13],M=r[14],b=r[15],e[12]=d*i+y*o+M*p+b*g,e[13]=d*n+y*l+M*f+b*m,e[14]=d*a+y*c+M*x+b*u,e[15]=d*s+y*h+M*v+b*_,e}function I5(e,t,r){let i=r[0],n=r[1],a=r[2],s,o,l,c,h,p,f,x,v,g,m,u;return t===e?(e[12]=t[0]*i+t[4]*n+t[8]*a+t[12],e[13]=t[1]*i+t[5]*n+t[9]*a+t[13],e[14]=t[2]*i+t[6]*n+t[10]*a+t[14],e[15]=t[3]*i+t[7]*n+t[11]*a+t[15]):(s=t[0],o=t[1],l=t[2],c=t[3],h=t[4],p=t[5],f=t[6],x=t[7],v=t[8],g=t[9],m=t[10],u=t[11],e[0]=s,e[1]=o,e[2]=l,e[3]=c,e[4]=h,e[5]=p,e[6]=f,e[7]=x,e[8]=v,e[9]=g,e[10]=m,e[11]=u,e[12]=s*i+h*n+v*a+t[12],e[13]=o*i+p*n+g*a+t[13],e[14]=l*i+f*n+m*a+t[14],e[15]=c*i+x*n+u*a+t[15]),e}function P5(e,t,r){let i=r[0],n=r[1],a=r[2];return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=t[3]*i,e[4]=t[4]*n,e[5]=t[5]*n,e[6]=t[6]*n,e[7]=t[7]*n,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function D5(e,t,r,i){let n=i[0],a=i[1],s=i[2],o=Math.hypot(n,a,s),l,c,h,p,f,x,v,g,m,u,_,d,y,M,b,S,E,T,w,C,R,A,L,U;return Math.abs(o)<E5?null:(o=1/o,n*=o,a*=o,s*=o,l=Math.sin(r),c=Math.cos(r),h=1-c,p=t[0],f=t[1],x=t[2],v=t[3],g=t[4],m=t[5],u=t[6],_=t[7],d=t[8],y=t[9],M=t[10],b=t[11],S=n*n*h+c,E=a*n*h+s*l,T=s*n*h-a*l,w=n*a*h-s*l,C=a*a*h+c,R=s*a*h+n*l,A=n*s*h+a*l,L=a*s*h-n*l,U=s*s*h+c,e[0]=p*S+g*E+d*T,e[1]=f*S+m*E+y*T,e[2]=x*S+u*E+M*T,e[3]=v*S+_*E+b*T,e[4]=p*w+g*C+d*R,e[5]=f*w+m*C+y*R,e[6]=x*w+u*C+M*R,e[7]=v*w+_*C+b*R,e[8]=p*A+g*L+d*U,e[9]=f*A+m*L+y*U,e[10]=x*A+u*L+M*U,e[11]=v*A+_*L+b*U,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}function U5(e,t){return e[0]=t[12],e[1]=t[13],e[2]=t[14],e}function xg(e,t){let r=t[0],i=t[1],n=t[2],a=t[4],s=t[5],o=t[6],l=t[8],c=t[9],h=t[10];return e[0]=Math.hypot(r,i,n),e[1]=Math.hypot(a,s,o),e[2]=Math.hypot(l,c,h),e}function k5(e){let t=e[0],r=e[1],i=e[2],n=e[4],a=e[5],s=e[6],o=e[8],l=e[9],c=e[10],h=t*t+r*r+i*i,p=n*n+a*a+s*s,f=o*o+l*l+c*c;return Math.sqrt(Math.max(h,p,f))}var _g=(function(){let e=[1,1,1];return function(t,r){let i=e;xg(i,r);let n=1/i[0],a=1/i[1],s=1/i[2],o=r[0]*n,l=r[1]*a,c=r[2]*s,h=r[4]*n,p=r[5]*a,f=r[6]*s,x=r[8]*n,v=r[9]*a,g=r[10]*s,m=o+p+g,u=0;return m>0?(u=Math.sqrt(m+1)*2,t[3]=.25*u,t[0]=(f-v)/u,t[1]=(x-c)/u,t[2]=(l-h)/u):o>p&&o>g?(u=Math.sqrt(1+o-p-g)*2,t[3]=(f-v)/u,t[0]=.25*u,t[1]=(l+h)/u,t[2]=(x+c)/u):p>g?(u=Math.sqrt(1+p-o-g)*2,t[3]=(x-c)/u,t[0]=(l+h)/u,t[1]=.25*u,t[2]=(f+v)/u):(u=Math.sqrt(1+g-o-p)*2,t[3]=(l-h)/u,t[0]=(x+c)/u,t[1]=(f+v)/u,t[2]=.25*u),t}})();function N5(e,t,r,i){let n=Do([e[0],e[1],e[2]]),a=Do([e[4],e[5],e[6]]),s=Do([e[8],e[9],e[10]]);vg(e)<0&&(n=-n),r[0]=e[12],r[1]=e[13],r[2]=e[14];let o=e.slice(),l=1/n,c=1/a,h=1/s;o[0]*=l,o[1]*=l,o[2]*=l,o[4]*=c,o[5]*=c,o[6]*=c,o[8]*=h,o[9]*=h,o[10]*=h,_g(t,o),i[0]=n,i[1]=a,i[2]=s}function F5(e,t,r,i){let n=e,a=t[0],s=t[1],o=t[2],l=t[3],c=a+a,h=s+s,p=o+o,f=a*c,x=a*h,v=a*p,g=s*h,m=s*p,u=o*p,_=l*c,d=l*h,y=l*p,M=i[0],b=i[1],S=i[2];return n[0]=(1-(g+u))*M,n[1]=(x+y)*M,n[2]=(v-d)*M,n[3]=0,n[4]=(x-y)*b,n[5]=(1-(f+u))*b,n[6]=(m+_)*b,n[7]=0,n[8]=(v+d)*S,n[9]=(m-_)*S,n[10]=(1-(f+g))*S,n[11]=0,n[12]=r[0],n[13]=r[1],n[14]=r[2],n[15]=1,n}function z5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r+r,o=i+i,l=n+n,c=r*s,h=i*s,p=i*o,f=n*s,x=n*o,v=n*l,g=a*s,m=a*o,u=a*l;return e[0]=1-p-v,e[1]=h+u,e[2]=f-m,e[3]=0,e[4]=h-u,e[5]=1-c-v,e[6]=x+g,e[7]=0,e[8]=f+m,e[9]=x-g,e[10]=1-c-p,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function O5(e,t,r,i,n){let a=1/Math.tan(t/2),s=1/(i-n);return e[0]=a/r,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=(n+i)*s,e[11]=-1,e[12]=0,e[13]=0,e[14]=2*n*i*s,e[15]=0,e}function B5(e,t,r,i,n,a,s){let o=1/(t-r),l=1/(i-n),c=1/(a-s);return e[0]=-2*o,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*l,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*c,e[11]=0,e[12]=(t+r)*o,e[13]=(n+i)*l,e[14]=(s+a)*c,e[15]=1,e}function H5(e,t,r,i){let n=t[0],a=t[1],s=t[2],o=i[0],l=i[1],c=i[2],h=n-r[0],p=a-r[1],f=s-r[2],x=h*h+p*p+f*f;x===0?f=1:(x=1/Math.sqrt(x),h*=x,p*=x,f*=x);let v=l*f-c*p,g=c*h-o*f,m=o*p-l*h;return x=v*v+g*g+m*m,x===0&&(c?o+=1e-6:l?c+=1e-6:l+=1e-6,v=l*f-c*p,g=c*h-o*f,m=o*p-l*h,x=v*v+g*g+m*m),x=1/Math.sqrt(x),v*=x,g*=x,m*=x,e[0]=v,e[1]=g,e[2]=m,e[3]=0,e[4]=p*m-f*g,e[5]=f*v-h*m,e[6]=h*g-p*v,e[7]=0,e[8]=h,e[9]=p,e[10]=f,e[11]=0,e[12]=n,e[13]=a,e[14]=s,e[15]=1,e}function lg(e,t,r){return e[0]=t[0]+r[0],e[1]=t[1]+r[1],e[2]=t[2]+r[2],e[3]=t[3]+r[3],e[4]=t[4]+r[4],e[5]=t[5]+r[5],e[6]=t[6]+r[6],e[7]=t[7]+r[7],e[8]=t[8]+r[8],e[9]=t[9]+r[9],e[10]=t[10]+r[10],e[11]=t[11]+r[11],e[12]=t[12]+r[12],e[13]=t[13]+r[13],e[14]=t[14]+r[14],e[15]=t[15]+r[15],e}function cg(e,t,r){return e[0]=t[0]-r[0],e[1]=t[1]-r[1],e[2]=t[2]-r[2],e[3]=t[3]-r[3],e[4]=t[4]-r[4],e[5]=t[5]-r[5],e[6]=t[6]-r[6],e[7]=t[7]-r[7],e[8]=t[8]-r[8],e[9]=t[9]-r[9],e[10]=t[10]-r[10],e[11]=t[11]-r[11],e[12]=t[12]-r[12],e[13]=t[13]-r[13],e[14]=t[14]-r[14],e[15]=t[15]-r[15],e}function V5(e,t,r){return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*r,e[5]=t[5]*r,e[6]=t[6]*r,e[7]=t[7]*r,e[8]=t[8]*r,e[9]=t[9]*r,e[10]=t[10]*r,e[11]=t[11]*r,e[12]=t[12]*r,e[13]=t[13]*r,e[14]=t[14]*r,e[15]=t[15]*r,e}var Ec=class extends Array{constructor(e=1,t=0,r=0,i=0,n=0,a=1,s=0,o=0,l=0,c=0,h=1,p=0,f=0,x=0,v=0,g=1){return super(e,t,r,i,n,a,s,o,l,c,h,p,f,x,v,g),this}get x(){return this[12]}get y(){return this[13]}get z(){return this[14]}get w(){return this[15]}set x(e){this[12]=e}set y(e){this[13]=e}set z(e){this[14]=e}set w(e){this[15]=e}set(e,t,r,i,n,a,s,o,l,c,h,p,f,x,v,g){return e.length?this.copy(e):(C5(this,e,t,r,i,n,a,s,o,l,c,h,p,f,x,v,g),this)}translate(e,t=this){return I5(this,t,e),this}rotate(e,t,r=this){return D5(this,r,e,t),this}scale(e,t=this){return P5(this,t,typeof e=="number"?[e,e,e]:e),this}add(e,t){return t?lg(this,e,t):lg(this,this,e),this}sub(e,t){return t?cg(this,e,t):cg(this,this,e),this}multiply(e,t){return e.length?t?og(this,e,t):og(this,this,e):V5(this,this,e),this}identity(){return R5(this),this}copy(e){return A5(this,e),this}fromPerspective({fov:e,aspect:t,near:r,far:i}={}){return O5(this,e,t,r,i),this}fromOrthogonal({left:e,right:t,bottom:r,top:i,near:n,far:a}){return B5(this,e,t,r,i,n,a),this}fromQuaternion(e){return z5(this,e),this}setPosition(e){return this.x=e[0],this.y=e[1],this.z=e[2],this}inverse(e=this){return L5(this,e),this}compose(e,t,r){return F5(this,e,t,r),this}decompose(e,t,r){return N5(this,e,t,r),this}getRotation(e){return _g(e,this),this}getTranslation(e){return U5(e,this),this}getScaling(e){return xg(e,this),this}getMaxScaleOnAxis(){return k5(this)}lookAt(e,t,r){return H5(this,e,t,r),this}determinant(){return vg(this)}fromArray(e,t=0){return this[0]=e[t],this[1]=e[t+1],this[2]=e[t+2],this[3]=e[t+3],this[4]=e[t+4],this[5]=e[t+5],this[6]=e[t+6],this[7]=e[t+7],this[8]=e[t+8],this[9]=e[t+9],this[10]=e[t+10],this[11]=e[t+11],this[12]=e[t+12],this[13]=e[t+13],this[14]=e[t+14],this[15]=e[t+15],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e[t+4]=this[4],e[t+5]=this[5],e[t+6]=this[6],e[t+7]=this[7],e[t+8]=this[8],e[t+9]=this[9],e[t+10]=this[10],e[t+11]=this[11],e[t+12]=this[12],e[t+13]=this[13],e[t+14]=this[14],e[t+15]=this[15],e}};function G5(e,t,r="YXZ"){return r==="XYZ"?(e[1]=Math.asin(Math.min(Math.max(t[8],-1),1)),Math.abs(t[8])<.99999?(e[0]=Math.atan2(-t[9],t[10]),e[2]=Math.atan2(-t[4],t[0])):(e[0]=Math.atan2(t[6],t[5]),e[2]=0)):r==="YXZ"?(e[0]=Math.asin(-Math.min(Math.max(t[9],-1),1)),Math.abs(t[9])<.99999?(e[1]=Math.atan2(t[8],t[10]),e[2]=Math.atan2(t[1],t[5])):(e[1]=Math.atan2(-t[2],t[0]),e[2]=0)):r==="ZXY"?(e[0]=Math.asin(Math.min(Math.max(t[6],-1),1)),Math.abs(t[6])<.99999?(e[1]=Math.atan2(-t[2],t[10]),e[2]=Math.atan2(-t[4],t[5])):(e[1]=0,e[2]=Math.atan2(t[1],t[0]))):r==="ZYX"?(e[1]=Math.asin(-Math.min(Math.max(t[2],-1),1)),Math.abs(t[2])<.99999?(e[0]=Math.atan2(t[6],t[10]),e[2]=Math.atan2(t[1],t[0])):(e[0]=0,e[2]=Math.atan2(-t[4],t[5]))):r==="YZX"?(e[2]=Math.asin(Math.min(Math.max(t[1],-1),1)),Math.abs(t[1])<.99999?(e[0]=Math.atan2(-t[9],t[5]),e[1]=Math.atan2(-t[2],t[0])):(e[0]=0,e[1]=Math.atan2(t[8],t[10]))):r==="XZY"&&(e[2]=Math.asin(-Math.min(Math.max(t[4],-1),1)),Math.abs(t[4])<.99999?(e[0]=Math.atan2(t[6],t[5]),e[1]=Math.atan2(t[8],t[0])):(e[0]=Math.atan2(-t[9],t[10]),e[1]=0)),e}var ug=new Ec,$5=class extends Array{constructor(e=0,t=e,r=e,i="YXZ"){super(e,t,r),this.order=i,this.onChange=()=>{},this._target=this;let n=["0","1","2"];return new Proxy(this,{set(a,s){let o=Reflect.set(...arguments);return o&&n.includes(s)&&a.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set(e,t=e,r=e){return e.length?this.copy(e):(this._target[0]=e,this._target[1]=t,this._target[2]=r,this.onChange(),this)}copy(e){return this._target[0]=e[0],this._target[1]=e[1],this._target[2]=e[2],this.onChange(),this}reorder(e){return this._target.order=e,this.onChange(),this}fromRotationMatrix(e,t=this.order){return G5(this._target,e,t),this.onChange(),this}fromQuaternion(e,t=this.order,r){return ug.fromQuaternion(e),this._target.fromRotationMatrix(ug,t),r||this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e}},W5=class{constructor(){this.parent=null,this.children=[],this.visible=!0,this.matrix=new Ec,this.worldMatrix=new Ec,this.matrixAutoUpdate=!0,this.worldMatrixNeedsUpdate=!1,this.position=new dn,this.quaternion=new T5,this.scale=new dn(1),this.rotation=new $5,this.up=new dn(0,1,0),this.rotation._target.onChange=()=>this.quaternion.fromEuler(this.rotation,!0),this.quaternion._target.onChange=()=>this.rotation.fromQuaternion(this.quaternion,void 0,!0)}setParent(e,t=!0){this.parent&&e!==this.parent&&this.parent.removeChild(this,!1),this.parent=e,t&&e&&e.addChild(this,!1)}addChild(e,t=!0){~this.children.indexOf(e)||this.children.push(e),t&&e.setParent(this,!1)}removeChild(e,t=!0){~this.children.indexOf(e)&&this.children.splice(this.children.indexOf(e),1),t&&e.setParent(null,!1)}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.worldMatrixNeedsUpdate||e)&&(this.parent===null?this.worldMatrix.copy(this.matrix):this.worldMatrix.multiply(this.parent.worldMatrix,this.matrix),this.worldMatrixNeedsUpdate=!1,e=!0);for(let t=0,r=this.children.length;t<r;t++)this.children[t].updateMatrixWorld(e)}updateMatrix(){this.matrix.compose(this.quaternion,this.position,this.scale),this.worldMatrixNeedsUpdate=!0}traverse(e){if(!e(this))for(let t=0,r=this.children.length;t<r;t++)this.children[t].traverse(e)}decompose(){this.matrix.decompose(this.quaternion._target,this.position,this.scale),this.rotation.fromQuaternion(this.quaternion)}lookAt(e,t=!1){t?this.matrix.lookAt(this.position,e,this.up):this.matrix.lookAt(e,this.position,this.up),this.matrix.getRotation(this.quaternion._target),this.rotation.fromQuaternion(this.quaternion)}};function j5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[4],e[4]=t[5],e[5]=t[6],e[6]=t[8],e[7]=t[9],e[8]=t[10],e}function q5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r+r,o=i+i,l=n+n,c=r*s,h=i*s,p=i*o,f=n*s,x=n*o,v=n*l,g=a*s,m=a*o,u=a*l;return e[0]=1-p-v,e[3]=h-u,e[6]=f+m,e[1]=h+u,e[4]=1-c-v,e[7]=x-g,e[2]=f-m,e[5]=x+g,e[8]=1-c-p,e}function X5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function Z5(e,t,r,i,n,a,s,o,l,c){return e[0]=t,e[1]=r,e[2]=i,e[3]=n,e[4]=a,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e}function Y5(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1,e}function K5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*s-o*c,f=-h*a+o*l,x=c*a-s*l,v=r*p+i*f+n*x;return v?(v=1/v,e[0]=p*v,e[1]=(-h*i+n*c)*v,e[2]=(o*i-n*s)*v,e[3]=f*v,e[4]=(h*r-n*l)*v,e[5]=(-o*r+n*a)*v,e[6]=x*v,e[7]=(-c*r+i*l)*v,e[8]=(s*r-i*a)*v,e):null}function hg(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],p=t[8],f=r[0],x=r[1],v=r[2],g=r[3],m=r[4],u=r[5],_=r[6],d=r[7],y=r[8];return e[0]=f*i+x*s+v*c,e[1]=f*n+x*o+v*h,e[2]=f*a+x*l+v*p,e[3]=g*i+m*s+u*c,e[4]=g*n+m*o+u*h,e[5]=g*a+m*l+u*p,e[6]=_*i+d*s+y*c,e[7]=_*n+d*o+y*h,e[8]=_*a+d*l+y*p,e}function J5(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],p=t[8],f=r[0],x=r[1];return e[0]=i,e[1]=n,e[2]=a,e[3]=s,e[4]=o,e[5]=l,e[6]=f*i+x*s+c,e[7]=f*n+x*o+h,e[8]=f*a+x*l+p,e}function Q5(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],p=t[8],f=Math.sin(r),x=Math.cos(r);return e[0]=x*i+f*s,e[1]=x*n+f*o,e[2]=x*a+f*l,e[3]=x*s-f*i,e[4]=x*o-f*n,e[5]=x*l-f*a,e[6]=c,e[7]=h,e[8]=p,e}function eS(e,t,r){let i=r[0],n=r[1];return e[0]=i*t[0],e[1]=i*t[1],e[2]=i*t[2],e[3]=n*t[3],e[4]=n*t[4],e[5]=n*t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function tS(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],x=t[11],v=t[12],g=t[13],m=t[14],u=t[15],_=r*o-i*s,d=r*l-n*s,y=r*c-a*s,M=i*l-n*o,b=i*c-a*o,S=n*c-a*l,E=h*g-p*v,T=h*m-f*v,w=h*u-x*v,C=p*m-f*g,R=p*u-x*g,A=f*u-x*m,L=_*A-d*R+y*C+M*w-b*T+S*E;return L?(L=1/L,e[0]=(o*A-l*R+c*C)*L,e[1]=(l*w-s*A-c*T)*L,e[2]=(s*R-o*w+c*E)*L,e[3]=(n*R-i*A-a*C)*L,e[4]=(r*A-n*w+a*T)*L,e[5]=(i*w-r*R-a*E)*L,e[6]=(g*S-m*b+u*M)*L,e[7]=(m*y-v*S-u*d)*L,e[8]=(v*b-g*y+u*_)*L,e):null}var rS=class extends Array{constructor(e=1,t=0,r=0,i=0,n=1,a=0,s=0,o=0,l=1){return super(e,t,r,i,n,a,s,o,l),this}set(e,t,r,i,n,a,s,o,l){return e.length?this.copy(e):(Z5(this,e,t,r,i,n,a,s,o,l),this)}translate(e,t=this){return J5(this,t,e),this}rotate(e,t=this){return Q5(this,t,e),this}scale(e,t=this){return eS(this,t,e),this}multiply(e,t){return t?hg(this,e,t):hg(this,this,e),this}identity(){return Y5(this),this}copy(e){return X5(this,e),this}fromMatrix4(e){return j5(this,e),this}fromQuaternion(e){return q5(this,e),this}fromBasis(e,t,r){return this.set(e[0],e[1],e[2],t[0],t[1],t[2],r[0],r[1],r[2]),this}inverse(e=this){return K5(this,e),this}getNormalMatrix(e){return tS(this,e),this}},iS=0,yg=class extends W5{constructor(e,{geometry:t,program:r,mode:i=e.TRIANGLES,frustumCulled:n=!0,renderOrder:a=0}={}){super(),e.canvas||console.error("gl not passed as first argument to Mesh"),this.gl=e,this.id=iS++,this.geometry=t,this.program=r,this.mode=i,this.frustumCulled=n,this.renderOrder=a,this.modelViewMatrix=new Ec,this.normalMatrix=new rS,this.beforeRenderCallbacks=[],this.afterRenderCallbacks=[]}onBeforeRender(e){return this.beforeRenderCallbacks.push(e),this}onAfterRender(e){return this.afterRenderCallbacks.push(e),this}draw({camera:e}={}){e&&(this.program.uniforms.modelMatrix||Object.assign(this.program.uniforms,{modelMatrix:{value:null},viewMatrix:{value:null},modelViewMatrix:{value:null},normalMatrix:{value:null},projectionMatrix:{value:null},cameraPosition:{value:null}}),this.program.uniforms.projectionMatrix.value=e.projectionMatrix,this.program.uniforms.cameraPosition.value=e.worldPosition,this.program.uniforms.viewMatrix.value=e.viewMatrix,this.modelViewMatrix.multiply(e.viewMatrix,this.worldMatrix),this.normalMatrix.getNormalMatrix(this.modelViewMatrix),this.program.uniforms.modelMatrix.value=this.worldMatrix,this.program.uniforms.modelViewMatrix.value=this.modelViewMatrix,this.program.uniforms.normalMatrix.value=this.normalMatrix),this.beforeRenderCallbacks.forEach(r=>r&&r({mesh:this,camera:e}));let t=this.program.cullFace&&this.worldMatrix.determinant()<0;this.program.use({flipFaces:t}),this.geometry.draw({mode:this.mode,program:this.program}),this.afterRenderCallbacks.forEach(r=>r&&r({mesh:this,camera:e}))}};var ar=640,Br=548,Cc=360,Ac=1.21;function Rc(e,t){return[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t)]}function Ls([e,t,r],[i,n,a,s]){let o=e*n+r*i;return[ar/2+(e*i-r*n)*Ac,Cc-(t*a-o*s)*Ac,t*s+o*a]}var nS=`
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
}`,aS=`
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
}`;function Mg(e,t){let r={alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"low-power"},i=e.getContext("webgl2",r)||e.getContext("webgl",r);if(!i)return null;let n=new gg({...r,canvas:e,width:ar,height:Br}),a=new mg(i,{vertex:nS,fragment:aS,cullFace:null,uniforms:{orbit:{value:[1,0,1,0]},pose:{value:ua},lighting:{value:ua}}});if(!i.getProgramParameter(a.program,i.LINK_STATUS))return null;let s=new Map;function o(l){s.get(l).geometry.remove(),s.delete(l)}return e.addEventListener("webglcontextlost",l=>{l.preventDefault(),t()},{once:!0}),(l,c,h=ua,p=ua)=>{if(i.isContextLost())return null;if(!s.has(l)){if(l.transient)for(let x of s.keys())x.transient&&o(x);s.size>=24&&o(s.keys().next().value);let f=new pg(i,Ym(l));s.set(l,new yg(i,{geometry:f,program:a,frustumCulled:!1}))}return a.uniforms.orbit.value=c,a.uniforms.pose.value=h,a.uniforms.lighting.value=p,n.render({scene:s.get(l),sort:!1,frustumCull:!1,update:!1}),e}}var Rs=e=>Math.max(0,Math.min(255,e+.5))|0,sS=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;function bg(e,t,r){return sS?4278190080|Rs(r)<<16|Rs(t)<<8|Rs(e):Rs(e)<<24|Rs(t)<<16|Rs(r)<<8|255}function oS(e,t,r,i){let[n,a,s]=r,[o,l,c,h]=t,p=n*l+s*o,f=n*o-s*l,x=a*c-p*h,v=a*h+p*c,g=Math.max(0,-f*.56+x*.74+v*.36),m=.53+.45*g+.16*Math.max(a,0),u=9*(1-g),_=u,d=u*1.48,[y,M,b]=e.rgb,S=e.material;if(i&&(!e.bone||e.bone[3]<3)){let[E,T,w,C]=i,R=S===et;y+=E*(R?255-y:.1*y+22)+T*(R?255-y:12-.4*y)+w*(R?147-y:-.34*y),M+=E*(R?244-M:17)+T*(R?87-M:3-.52*M)+w*(R?221-M:-.19*M),b+=E*(R?162-b:-.1*b)+T*(R?53-b:26-.28*b)+w*(R?242-b:37);let A=C*(R?.64:S===xo?.2:.36);y+=A*(y+66),M+=A*(M+48),b+=A*(b+24)}if(S===et||S===xo)return bg(y,M,b);if(S===jl&&(m=.87+.2*g,u=_=d=0),S===z||S===Yt){let E=Math.pow(Math.max(0,-f*.29+x*.39+v*.875),14);if(S===z)m*=1.12,u+=173*E,_+=117*E,d+=79*E;else{let T=E+.12*Math.max(0,1-v);u+=76*T,_+=161*T,d+=178*T}}if(e.bone){let E=Math.max(0,f*.83+x*.55+v*.03)*(1-Math.max(y,M,b)/255);u+=18*E,_+=23.5*E,d+=35*E}return bg(y*m+u,M*m+_,b*m+d)}function Sg(e,t=.8){let r=e.width=Math.round(ar*t),i=e.height=Math.round(Br*t),n=e.getContext("2d"),a=n.createImageData(r,i),s=new Uint32Array(a.data.buffer),o=new Float32Array(r*i);function l(h,p,f,x){let v=h[0],g=p[0],m=f[0],u=h[1],_=p[1],d=f[1],y=Math.max(0,Math.ceil(Math.min(v,g,m))),M=Math.min(r-1,Math.floor(Math.max(v,g,m))),b=Math.max(0,Math.ceil(Math.min(u,_,d))),S=Math.min(i-1,Math.floor(Math.max(u,_,d)));if(y>M||b>S)return;let E=(g-v)*(d-u)-(_-u)*(m-v);if(Math.abs(E)<.001)return;let T=(d-u)/E,w=(v-m)/E,C=(u-_)/E,R=(g-v)/E,A=p[2]-h[2],L=f[2]-h[2];for(let U=b;U<=S;U++){let I=(y-v)*T+(U-u)*w,F=(y-v)*C+(U-u)*R,D=U*r+y;for(let O=y;O<=M;O++,I+=T,F+=C,D++){if(I<-1e-5||F<-1e-5||I+F>1.00001)continue;let V=h[2]+I*A+F*L;V>=o[D]&&(o[D]=V,s[D]=x)}}}let c=[];return(h,p,f=ua,x=null)=>{let[v,g,m,u]=p;s.fill(0),o.fill(-1e5);for(let _ of h.faces){let d=ls(_.normal,_.bone,f,!0);if(!_.double&&d[1]*u+(d[0]*g+d[2]*v)*m<-1e-4)continue;let y=oS(_,p,d,x);for(let M=0;M<_.vertices.length;M++){let[b,S,E]=ls(_.vertices[M],_.bone,f),T=b*g+E*v,w=c[M]||(c[M]=[0,0,0]);w[0]=(ar/2+(b*v-E*g)*Ac)*t,w[1]=(Cc-(S*m-T*u)*Ac)*t,w[2]=S*u+T*m}for(let M=1;M<_.vertices.length-1;M++)l(c[0],c[M],c[M+1],y)}return n.putImageData(a,0,0),e}}var lS=new Set([...Jl,...Io,...Po]);function br(e,t="still",r=0,i="idle",n=""){return lS.has(e)?`<span class="piece-body ${t==="spin"?"portable":""}" aria-hidden="true" style="--still:url('./art/pieces/${e}.webp')">
    <canvas width="256" height="219" class="piece-mesh" data-piece="${e}" data-mode="${t}" data-side="${r}" data-pose="${i}"${n?' data-mark="'+n+'"':""}></canvas>
  </span>`:""}var Lc=(e,t,r)=>Math.max(t,Math.min(e,r)),cS=e=>e==="sunstone"||e==="bloodstone",uS=new Set(Jl);function hS(e,t,r){let i=Math.sin(t);return e==="cheer"?[i*.19,-1.95+i*.18,2.1+i*.3,0]:e==="signal"?[i*.2,-.17,2.21+i*.27,0]:e==="ready"?[i*.14,-.18,1.36+i*.15,0]:e==="quiet"?[-.42,0,0,0]:[r?.18*i:0,-.12,.14+(r?.036*i:0),0]}function wg(e,t){let r=wc(),i=[],n=0,a=null,s=0,o=!1,l=new Map,c=new WeakMap;function h(d){let{canvas:y,mode:M}=d,S=M==="spin"?640:M==="moment"?410:M==="token"?244:M==="seat"?190:138;return y.width!==S&&(y.width=S,y.height=Math.round(S*Br/ar)),d}function p(d){let y=d.dataset.piece,M=d.dataset.mode,b=Number(d.dataset.side),S=uS.has(y),E=M==="spin",T=M==="seat",[w,C]=S?n0(y):[0,cS(y)?.22:.13],R=T?b*.44:S?w:b||(["lens","press","return"].includes(y)?-.37:.29),A={canvas:d,ctx:d.getContext("2d"),id:y,mode:M,key:"",free:E,human:S,isSeat:T,posture:d.dataset.pose,begin:r.read(),home:R,restPitch:C,yaw:R,goal:R,pitch:C,tilt:C,hover:0,over:!1,velocity:0,model:S?Ql(y):Z1(y)};return c.set(d,A),h(A)}function f(d,y,M){let{canvas:b,id:S,human:E,mode:T,posture:w,free:C,model:R,ctx:A}=d,L=d===a?.slot;if(!R||!b.isConnected)return!1;let U=!t.matches;C&&o&&!L&&U&&(d.goal-=M*.53),!L&&Math.abs(d.velocity)>.01&&(d.goal+=d.velocity*M,d.velocity*=Math.exp(-5*M));let I=L||!U?1:1-Math.exp(-15*M);d.yaw+=(d.goal+d.hover-d.yaw)*I,d.pitch+=(d.tilt-d.pitch)*I;let F=Math.abs(d.goal+d.hover-d.yaw)>.002||Math.abs(d.tilt-d.pitch)>.002||Math.abs(d.velocity)>.01||L,D=T==="moment"&&U,O=U&&(D||d.over||C||w==="signal"||w==="cheer"),V=O?y*.0033:0,X=Lc((y-d.begin)/1480,0,1),Q=d.yaw+(D?Math.PI*2*(1-Math.pow(1-X,3)):0),ae=Rc(Q,d.pitch),de=E?hS(d.over&&d.isSeat?"signal":w,V,C):[0,0,0,S==="shift"?-V*.62:0];d.hand&&(de=j1(d.hand,de,y,!U)),si[S]&&(de[0]*=.55,de[1]*=.27,de[2]*=.27);let q=[S,T,Q.toFixed(3),d.pitch.toFixed(3),...de.map(K=>K.toFixed(2)),d.hand?.lighting[3].toFixed(3)].join("|");if(q===d.key)return F||!!d.hand?.move;d.key=q;let ee=!O&&!F&&!C&&!d.hand?.move,re=ee&&l.get(q),he=re||e(R,ae,de,d.hand?.lighting);if(A.clearRect(0,0,b.width,b.height),A.drawImage(he,0,0,b.width,b.height),!re&&si[S]&&ae[0]>.45)for(let K of R.glows){let[ne,ie]=Ls(K.at,ae),N=b.width/ar,me=A.createRadialGradient(ne*N,ie*N,0,ne*N,ie*N,K.r*N*1.6),Ue="#"+K.color.toString(16).padStart(6,"0");me.addColorStop(0,Ue+"a6"),me.addColorStop(1,Ue+"00"),A.save(),A.globalCompositeOperation="screen",A.fillStyle=me,A.fillRect(ne*N-K.r*2*N,ie*N-K.r*2*N,4*K.r*N,4*K.r*N),A.restore()}if(ee&&!re){let K=document.createElement("canvas");K.width=b.width,K.height=b.height,K.getContext("2d").drawImage(b,0,0),l.size>=52&&l.delete(l.keys().next().value),l.set(q,K)}return b.classList.remove("unavailable"),b.classList.add("sculpted"),F||!!d.hand?.move}function x(d){if(n=0,document.hidden||!i.length)return;let y=a||o?17:33;if(s&&d-s<y-1){n=requestAnimationFrame(x);return}let M=Lc(s?(d-s)/1e3:.016,.001,.12),b=t.matches?r.read():r.advance(d),S=!1;s=d;for(let T of i)try{f(T,b,M)&&(S=!0)}catch{T.key="",T.canvas.classList.remove("sculpted"),T.canvas.classList.add("unavailable")}let E=i.some(T=>T.canvas.isConnected&&(T.human&&(T.free||T.over||T.posture==="signal"||T.posture==="cheer")||T.id==="shift"&&(T.free||T.over)||T.mode==="moment"&&b-T.begin<1520));!t.matches&&(S||o||a||E)?n=requestAnimationFrame(x):r.pause()}function v(){!n&&i.length&&!document.hidden&&(n=requestAnimationFrame(x))}function g(d,y=!1){r.focus(y),n&&cancelAnimationFrame(n),n=0;let M=Array.from(d.querySelectorAll("canvas[data-piece]")).filter(b=>b.getClientRects().length);i=M.map(b=>{let S=c.get(b)||p(b);return S.isSeat&&(S.posture=b.dataset.pose,S.hand=W1(S.hand,S.posture,b.dataset.mark,t.matches||document.hidden)),S}),a&&!M.includes(a.canvas)&&(a=null),(t.matches||!i.some(b=>b.free))&&(o=!1),s=0,i.length?x(performance.now()):r.pause()}function m(d=0){for(let y of i.filter(M=>M.free))y.velocity=0,d?y.goal+=d:(y.goal=y.home+Math.round((y.yaw-y.home)/(Math.PI*2))*Math.PI*2,y.tilt=y.restPitch);v()}function u(d){return o=d&&!t.matches&&i.some(y=>y.free),v(),o}document.addEventListener("pointerdown",d=>{if(!d.isPrimary||d.button!==0||a)return;let y=d.target.closest("canvas[data-piece]"),M=c.get(y);if(!M?.free)return;let b=Math.max(100,y.getBoundingClientRect().width);a={slot:M,canvas:y,pointer:d.pointerId,x:d.clientX,y:d.clientY,angle:M.yaw,pitch:M.pitch,width:b,time:performance.now(),last:d.clientX,moved:!1,speed:0},M.velocity=0,M.goal=M.yaw}),document.addEventListener("pointermove",d=>{let y=a;if(!y||d.pointerId!==y.pointer){if(t.matches||d.pointerType!=="mouse")return;let S=d.target.closest(".seat,.cast-seat,.avatar-option,.actions button");for(let E of i){if(E.free)continue;let T=S&&S.contains(E.canvas);!!T!==E.over&&(E.over=!!T,E.hover=T?.37:0,v())}return}let M=d.clientX-y.x;if(Math.abs(M)<4&&!y.moved)return;if(!y.moved){try{y.canvas.setPointerCapture(y.pointer)}catch{a=null;return}y.canvas.classList.add("held"),y.moved=!0}let b=performance.now();y.speed=(d.clientX-y.last)*5500/(y.width*Math.max(8,b-y.time)),y.last=d.clientX,y.time=b,y.slot.goal=y.angle-M*5.5/y.width,y.slot.tilt=Lc(y.pitch+(d.clientY-y.y)*.8/y.width,-.14,.52),t.matches&&(s=0),v()},{passive:!0});function _(d){if(!a||d.pointerId!==a.pointer)return;let{slot:y,canvas:M,speed:b,moved:S}=a;a=null,M.classList.remove("held"),M.hasPointerCapture(d.pointerId)&&M.releasePointerCapture(d.pointerId),S&&d.type==="pointerup"&&!t.matches&&(y.velocity=Lc(-b,-5,5)),v()}for(let d of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(d,_);return document.addEventListener("visibilitychange",()=>{document.hidden&&(n&&cancelAnimationFrame(n),n=s=0,r.pause(),a?.canvas.classList.remove("held"),a=null)}),{sync:g,auto:u,turn:m}}var dS='<span class="brand"><img alt="" width="43" height="43" src="./art/mark.svg">圆桌密令</span>',Pc=e=>_a("sound",e?"speaker":"mute",e?"关闭音效":"开启音效",`aria-pressed="${e}"`);function Tg(e,t){let r=t?"<small>"+(t.linked?"云存档":"我的名片")+"</small>":"";return yr(e.avatar)+"<span>"+Ee(e.nickname)+r+"</span>"+ce("down",16)}function Eg(e,t,r){let i=e.querySelector("main.lobby.theatre");if(!i||!i.classList.contains("miniatures"))return!1;let n=e.querySelector(".masthead .profile"),a=i.querySelector(".lobby-foot");if(!n||!a)return!1;let s=Tg(t,r);n.dataset.identity!==s&&(n.innerHTML=s,n.dataset.identity=s);let o=a.querySelector(".resume-room"),l=r?.active;return l?(!o||!o.textContent.includes(l.code)||!o.textContent.includes(Et[l.id]?.name))&&(o?.remove(),a.insertAdjacentHTML("afterbegin",Hd(l))):o?.remove(),!0}function Kd(e){return`<section class="sheet hall-options"><h2 id="dialog-title">更多</h2>
    ${te("history",ce("history",20)+"对局记录","secondary")}
    ${te("models",ce("pawn",20)+"模型馆","secondary")}
    ${te("sound",ce(e?"speaker":"mute",19)+(e?"关闭音效":"开启音效"),"secondary")}</section>`}function Ag(e,t=null,r=Ro()){return`<div class="atlas-host" aria-hidden="true" data-sky="${r.id}"></div><header class="masthead${t?" is-online":""}"><div class="bar"><div class="logo-line">${dS}${t?F1():""}</div>
    <nav aria-label="桌游工具">
      ${te("toolbox",ce("menu",20)+"更多","hall-more",!1,'aria-label="更多" title="对局记录、模型馆与音效" aria-haspopup="dialog"')}
      ${te("profile",Tg(e,t),"profile",!1,'aria-label="编辑头像和昵称" title="编辑头像和昵称"')}
    </nav></div></header>
    <main class="lobby theatre miniatures">
      <div class="welcome"><span class="flourish"></span><h1>${r.title}</h1><span class="flourish"></span></div>
      <div class="gateways">${Object.entries(Et).map(([i,n])=>`
        <button type="button" class="destination ${i}" data-act="choose" data-id="${i}" aria-label="选择${n.name}" aria-describedby="details-${i}">
          <span class="gate-title">
            <strong>${n.name}${ce("right",15)}</strong>
            <span id="details-${i}">${n.min}–${n.max} 人 <i>·</i> ${n.time} 分钟</span>
          </span>
        </button>`).join("")}
      </div>
      <div class="lobby-foot">${t?.active?Hd(t.active):""}${te("join",ce("ticket",21)+"输入房间号加入"+ce("arrow",18),"join-entry")}</div>
    </main>`}function Ic(e,t,r,i){return`<label class="choice-row"><span><strong>${t}</strong><small>${r}</small></span>
    <input data-opt="${e}" type="checkbox" role="switch" ${i?"checked":""}></label>`}function Jd({id:e,count:t,options:r}){if(e==="avalon"){let i=t===10?4:t>=7?3:2,n=r.advanced&&i>2?i===4?"含莫德雷德和奥伯伦":"含莫德雷德":"经典阵容";return`好人 ${t-i} 人　邪恶 ${i} 人 <span>${n}</span>`}if(e==="undercover"){let i=t>=7&&r.double?2:1;return`平民 ${t-i} 人　卧底 ${i} 人 <span>${t>=7?"可选双卧底":"7 人起可选双卧底"}</span>`}return"每人 3 张底牌 <span>探长与主谋各 1 人</span>"}function Dc(e,t=5){return{id:e,count:t,options:{free:!0},expanded:!1}}function Qd({count:e,options:t}){return{speechMode:t.free===!1?"ordered":"free",rolePreset:e>=7&&t.advanced?"advanced":"classic",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,undercoverCount:e>=7&&t.double?2:1}}function ef(e){let t=e?.gameType,r=e?.playerCount;if(!Object.hasOwn(Et,t)||!Number.isInteger(r)||r<Et[t].min||r>Et[t].max)return null;let i=e.speechMode==="free"||e.speechMode==="ordered"?{speechMode:e.speechMode}:{};return t==="avalon"?{...i,gameType:t,playerCount:r,rolePreset:r>=7&&e.rolePreset==="advanced"?"advanced":"classic",hiddenVote:e.hiddenVote===!0,earlyAssassin:e.earlyAssassin===!0}:t==="undercover"?{...i,gameType:t,playerCount:r,undercoverCount:r>=7&&e.undercoverCount===2?2:1}:{...i,gameType:t,playerCount:r}}function Cg(e){let t=ef(e);if(!t)return null;let{gameType:r,playerCount:i}=t;return{id:r,count:i,options:{free:t.speechMode!=="ordered",advanced:t.rolePreset==="advanced",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,double:t.undercoverCount===2},expanded:!1}}function Rg(e){let t=e?Et[e.id].name+" · "+e.count+" 人":"";return`<div class="sheet expired ${e?.id||""}">
    <div class="minor-heading">${ce("clock",16)} ${t||"重新入座"}</div>
    <h2 id="dialog-title">座位已失效</h2>
    <p>房间已关闭或座位已被替换。若朋友还在桌边，可以向房主确认最新房间号。</p>
    ${e?te("restoreTable",ce("cards",19)+"沿用设置开新桌","primary"):""}
    ${te("join",ce("ticket",19)+"输入房间号加入",e?"secondary":"primary")}
    ${te("close","返回大厅","inline")}
  </div>`}function fn(e,t){let{id:r,count:i,options:n}=e,a=Et[r],s=Qd(e).speechMode==="free",o=Array.from({length:a.max-a.min+1},(p,f)=>f+a.min),l={avalon:1,cipher:4}[r],c={avalon:"角色图鉴",cipher:"雾港装备 · 16"}[r],h=l==null?"":te("browse",ce(l===4?"case":"pair",17)+c,"inline",!1,'data-i="'+l+'"');return`<div class="configuration ${r}">
    <div class="setup-scroll">
    <div class="gateway-head">
      <div class="setting"><h2 id="dialog-title">${a.name}</h2>${zd(a)}</div>
      ${te("world",ce("expand",16)+"看棋盘","inline",!1,'aria-label="放大场景" data-id="'+r+'"')}
      ${te("rules",ce("book",16)+"玩法","inline")}
    </div>
    <div class="config-main">
      <h3>${a.intro}</h3>
      <div class="roster">
        <div class="between"><strong>本桌人数 <small>含自己</small></strong>${h}</div>
        <div class="count-chooser" role="group" aria-label="选择人数">
          ${o.map(p=>te("setCount",String(p),"",!1,`data-i="${p}" aria-label="${p} 人" aria-pressed="${p===i}"`)).join("")}
        </div>
        <small class="lineup" aria-live="polite">${Jd(e)}</small>
      </div>
      ${r==="cipher"?"":`<div class="speech-options" role="group" aria-label="发言方式">
        ${te("speechMode","线下·自由发言","",!1,'data-id="free" aria-pressed="'+s+'"')}
        ${te("speechMode","线上·依次发言","",!1,'data-id="ordered" aria-pressed="'+!s+'"')}
      </div>`}
      ${r==="avalon"?`<details ${e.expanded?"open":""}><summary>进阶设置 ${ce("down",17)}</summary>
        ${i>=7?Ic("advanced","进阶角色","7 人起加入莫德雷德，10 人再加入奥伯伦",n.advanced):""}
        ${Ic("hiddenVote","隐藏投票","只显示票数，不公布个人选择",n.hiddenVote)}
        ${Ic("earlyAssassin","提前刺杀","猜错梅林则好人立即获胜",n.earlyAssassin)}
        </details>`:r==="undercover"&&i>=7?Ic("double","两名卧底","平民需找出两名卧底",n.double):""}

        ${r==="cipher"?`<div class="guide-entry"><span>Good Cop Bad Cop 实体版</span>
          <div>${te("manual",ce("people",16)+"实体桌助手","inline")}${te("library",ce("book",15)+"16 张装备","inline")}</div></div>`:""}
    </div></div>
      <div class="config-buttons">
        ${te("create",ce("people",19)+"和朋友开桌","primary")}
        ${te("quick",ce("play",18)+"单人试玩","secondary")}
        <p class="note">试玩将自动加入 ${i-1} 位虚拟桌友</p>
      </div>
    </div>`}function tf(e){return`<div class="pawn-preview">${br(cr(e).model,"spin",-.28)}</div>
    <span class="pawn-name">${oi[e]} · 左右拖动可旋转</span>`}function rf(e,t){return oi.map((r,i)=>cr(i).masked===t?te("avatar",yr(i),"avatar-option",!1,`title="${r}" aria-label="${r}" aria-pressed="${i===e}" data-i="${i}"`):"").join("")}function Lg(e,t=null){return`<form id="profile" class="sheet">
    <h2 id="dialog-title">你的桌边名片</h2>
    <div id="pawn-choice">${tf(e.avatar)}</div>
    <div class="look-tabs" role="group" aria-label="头像系列">
      ${["动物","面具"].map((r,i)=>te("avatarGroup",r,"look-tab",!1,'data-i="'+i+'" aria-pressed="'+(Number(cr(e.avatar).masked)===i)+'"')).join("")}
    </div>
    <div class="avatars" id="looks">${rf(e.avatar,cr(e.avatar).masked)}</div>
    <label for="nickname">昵称</label>
    <input class="field" id="nickname" name="nickname" maxlength="10" autocomplete="nickname" placeholder="输入昵称" value="${Ee(e.nickname)}" required>
    <button class="primary">保存名片</button>${t?z1(t.linked):""}</form>`}function Uc(e,t,r=!1){return`<form id="join" class="sheet"><div class="minor-heading">${ce("ticket")} 好友邀请</div>
    <h2 id="dialog-title">加入房间</h2>

    <p class="note">${r?t?"收到好友邀请。确认昵称后就能入座。":"输入朋友分享的六位房间号。微信和网页都能加入。":"请向房主索取这个网页版的 6 位房间号。"}</p>
    <input id="room-number" name="code" required pattern="[0-9]{6}" maxlength="6" inputmode="numeric" class="field code" placeholder="000000" aria-label="6 位房间号" autocomplete="off" value="${Ee(t)}">
    <label for="nickname">我的昵称</label>
    <div class="identity-edit">${yr(e.avatar)}<input class="field" name="nickname" id="nickname" value="${Ee(e.nickname)}" required maxlength="10"></div>
    <button class="primary" ${t.length===6?"":"disabled"}>加入房间 ${ce("arrow",18)}</button>
  </form>`}function Ig(e){return`<div class="sheet"><h2 id="dialog-title">对局记录</h2><p class="note">仅保留本机最近 30 局的公开结果。</p>
    ${e.length?`<div class="history-list">${e.map(({id:t,at:r,score:i,count:n,winner:a,trace:s})=>`<div class="history-card ${t}">
       <span class="mini-art">${Ss(t)}</span>
       <div><strong>${Et[t].name}</strong><small>${Ee(r)}　${Ee(n)} 人</small></div>
       <div><strong>${Ee(a)}</strong><small>${Ee(i)}</small>
         ${Array.isArray(s)&&s.length?'<div class="history-trace" aria-label="历轮任务">'+s.slice(0,5).map(o=>o==="win"?'<i title="成功">'+ce("check",12)+"</i>":'<i class="lost" title="失败">'+ce("close",12)+"</i>").join("")+"</div>":""}
       </div></div>`).join("")}</div>`:`<div class="empty">${ce("history",39)}<p>还没有完成的对局</p>${te("close","去选一局","secondary")}</div>`}
  </div>`}var Er=Object.freeze({done:"发言完毕",end:"结束讨论",undo:"撤销确认",again:"再次点击可撤销选择",vote:"确认投票",revote:"重新投票",voted:"你已投票",free:"自由发言",ordered:"依次发言",turn:"轮到你发言",out:"你已出局"}),nf="说完请点「"+Er.done+"」",kc=Object.freeze({sending:"正在提交选票",checking:"正在核对投票状态",retry:"未收到选票，请重新选择"});function Nc(e){return!!e&&(typeof e.approved=="boolean"||!!e.players?.length||!!e.mode||!!e.early)}function Fc(e,t){let r=e?.room.game;return!!r&&r.phase==="vote"&&r.phaseId===t&&e.room.status==="playing"&&!!e.privateView&&e.privateView.alive!==!1&&!e.privateView.voted}var fS=e=>e==="speech"||e==="speaking"||e==="discussion";function Pg(e,t){let r=e?.room,i=t?.room,n=i?.game,a=n?.lastVote;if(r?.status!=="playing"||i?.status!=="settled"||n?.gameType!=="undercover"||r.game?.gameId!==n.gameId||!a?.eliminatedId||a.tied)return null;let s=i.players.findIndex(l=>l.id===a.eliminatedId);if(s<0||!["undercover","civilian"].includes(a.eliminatedAlignment))return null;let o=a.eliminatedAlignment==="undercover";return{title:o?"抓到卧底":"未抓到卧底",detail:s+1+" 号 "+i.players[s].nickname+" 出局",type:"result",finding:o?"caught":"miss",label:"查看结果"}}function Is(e){let{room:t,privateView:r,me:i}=e,n=t.game;if(!n||!fS(n.phase)||!r)return null;let a=r.alive!==!1&&(!n.aliveIds||n.aliveIds.includes(i)),s=!!r.speechDone,o=t.settings.speechMode==="free"||!t.settings.speechMode&&n.phase==="speech",c=(n.aliveIds?.length??n.seats?.filter(f=>!f.out).length??t.players.length)-(n.spokenCount??n.speechDoneCount??0),h=a&&!s&&(o||n.currentSpeakerId===i),p="还差 "+c+" 人发言";return{can:h,free:o,progress:p,undo:a&&s&&t.settings.speechMode==="free",finish:a&&n.phase==="discussion"&&!!r.actions?.endTalk,detail:a?h?nf+" · "+p:s&&n.phase==="discussion"&&r.actions?.endTalk?"已确认 · "+p+"，结束将跳过其余发言":s?"已确认 · "+p:p:Er.out+" · "+p}}var Dg={select:"正在组队",speech:"队伍讨论",vote:"投票中",mission:"执行中",vote_result:"投票结束"};function Ug(e,t=0,r=""){let i=e.game;if(i?.gameType!=="avalon"||!Number.isInteger(t)||t<0||t>5)return null;let n=e.players.length,a=e.status==="playing"&&!i.winner,s=p=>e.players.findIndex(f=>f.id===p)+1,o=p=>(p||[]).map(s).filter(Boolean).map(f=>({n:f,name:e.players[f-1].nickname})),l=i.missionResults||[],c=l.filter(p=>p.success).length,h=[];for(let p=5;p>0;p--){if(t?t!==p:p>i.round)continue;let f=l.find(w=>w.round===p),x=a&&p===i.round&&!!Dg[i.phase]&&!f,v=(i.voteResults||[]).filter(w=>w.round===p),g=v.find(w=>w.approved),m=x&&["speech","vote","mission"].includes(i.phase),u=o(f?.teamIds||g?.teamIds||(m?i.selectedIds:[])),_=s(f?.captainId||g?.captainId||(x?i.captainId:null)),d=f?!!f.direct:!!(m&&i.forceNext),y=i.missionSizes[p-1],M=f?.threshold||(p===4&&n>=7?2:1),b=f?f.success?"won":"lost":x?"live":"future",S=f?f.success?"任务成功":"任务失败":x?Dg[i.phase]:a&&i.phase!=="assassination"?"尚未开始":"未执行",E="";x&&(i.phase==="select"&&(E=i.forceNext?"本次直接出发":"已否决 "+(i.rejectCount||0)+" / 3"),i.phase==="speech"&&(E="已发言 "+i.speechDoneCount+" / "+n),i.phase==="vote"&&(E="已投票 "+i.voteSubmittedCount+" / "+n),i.phase==="mission"&&(E="已出牌 "+i.missionSubmittedCount+" / "+y),i.phase==="vote_result"&&v.length&&(S=g?"提名通过":"提名未通过"));let T=v.map((w,C)=>{let R=p+"-"+(C+1),A=!e.settings.hiddenVote&&Array.isArray(w.choices)&&w.choices.length>0,L=I=>A?o(w.choices.filter(F=>F.approved===I).map(F=>F.playerId)):[],U=w.approve+w.reject;return{key:R,number:C+1,approved:w.approved,approve:w.approve,reject:w.reject,captain:s(w.captainId),width:U?Math.round(100*w.approve/U):0,team:w.approved&&u.length?[]:o(w.teamIds),visible:A,yes:L(!0),no:L(!1),open:A&&r===R}}).reverse();h.push({k:p,round:p,title:S,state:b,current:x,progress:E,team:u,captain:_,direct:d,required:y,threshold:M,rule:M===2?"两张失败牌才会失败":"一张失败牌即失败",teamLabel:m&&!g&&!d?"提名队员":"出发队员",missing:!!f&&!u.length,completed:!!f,failCards:f?.failCards??0,reports:T})}return{expedition:!0,round:t,items:h,won:c,lost:l.length-c,opened:r,heading:i.winner?"本局结束":i.phase==="assassination"?"终局 · 寻找梅林":""}}var sf={select:"组队",speech:"讨论",discussion:"讨论",vote:"投票",vote_result:"投票结果",mission:"任务",mission_result:"任务结果",assassination:"终局",speaking:"描述",round_result:"揭晓",brief:"确认底牌",turn:"行动",aim:"调整指向",keep:"选择装备",disclose:"公开底牌",duel:"开枪",settlement:"终局"},Ng=(e,t)=>e.players.findIndex(r=>r.id===t)+1;function Ar(e,t){let r=Ng(e,t);return r?r+" 号 "+Ee(e.players[r-1].nickname):"桌友"}var pS=(e,t)=>t.map(r=>Ar(e,r)).join("、");function Fg(e,t=null){let r=e.game;if(!r||r.gameType!=="avalon")return"";let i=r.phase==="select"&&Array.isArray(t);if(!i&&!["speech","vote","vote_result","mission","mission_result"].includes(r.phase))return"";let n=i?t:r.selectedIds;if(!n.length&&!i)return"";let a=Array.from({length:r.required},(s,o)=>{let l=n[o],c=Ng(e,l);return c?`<span class="crew-seat" title="${Ar(e,l)}"><i>${c}</i><b>${Ee(e.players[c-1].nickname)}</b></span>`:'<span class="slot-empty" aria-label="待选">'+ce("plus",14)+"</span>"});return`<div class="crew" aria-label="${i?"正在选择":"本轮队伍"}" data-slots="${r.required}">
    ${a.join("")}${i&&n.length?te("clearTeam",ce("undo",15)+"重选","redo-pick",!1,'aria-label="重新选择队员"'):""}</div>`}function kg(e){let t=e.game;if(!t)return"已有 "+e.players.length+" 人入座";let r=(i,n,a)=>i+" "+n+" / "+a;switch(t.phase){case"select":return Ar(e,t.captainId)+" 选择 "+t.required+" 名队员";case"speech":case"discussion":return r("已发言",t.speechDoneCount,t.seats?.filter(i=>!i.out).length??e.players.length);case"vote":return r("已投票",t.voteSubmittedCount,t.aliveIds?.length||e.players.length);case"mission":return r("已出牌",t.missionSubmittedCount,t.required);case"speaking":return t.currentSpeakerId?Ar(e,t.currentSpeakerId)+" 发言中":r("已发言",t.spokenCount,t.aliveIds.length);case"assassination":return"等待刺客指出梅林";case"vote_result":return t.lastVote.approved?"提名通过":"提名未通过";case"mission_result":return t.lastMission.success?"远征成功":"远征失败";case"round_result":return t.lastVote.tied?"最高票并列":Ar(e,t.lastVote.eliminatedId)+" 出局";case"settlement":return _r[t.winner]+"胜利";case"duel":return Ar(e,t.duel.from)+" 向 "+Ar(e,t.duel.to)+" 开枪";case"disclose":return"等待"+Ar(e,t.keeperId)+"选择公开牌";case"keep":return"等待"+Ar(e,t.keeperId)+"保留装备";case"turn":case"aim":return"轮到 "+Ar(e,t.actorId);default:return sf[t.phase]||"正在进行"}}function Oc(e,t=0){return e?.gameType!=="avalon"?"":`<div class="rounds" role="group" aria-label="远征记录">${e.missionSizes.map((r,i)=>{let n=e.missionResults[i],a=n?n.success?"sunstone":"bloodstone":"quest",s=!e.winner&&e.phase!=="assassination"&&e.round===i+1,o=n?n.success?"good":"bad":s?"current":"",l="第 "+(i+1)+" 轮 · "+r+" 人"+(n?n.success?" · 成功":" · 失败":s?" · 本轮":"");return te("round",br(a,"icon")+"<b>"+(n?ce(n.success?"check":"close",14):r)+"</b>","stamp "+o,!1,`data-i="${i+1}" title="${l}" aria-label="查看${l}"${t?' aria-pressed="'+(t===i+1)+'"':s?' aria-current="step"':""}`)}).join("")}</div>`}function of(e){if(!e)return"";let t=e.gameType==="cipher",r=`<span class="progress-title">第<b>${t?e.turn:e.round}</b>${t?"回合":"轮"}<em>${sf[e.phase]||"揭晓"}</em></span>`,i=e.gameType==="avalon"?Oc(e):`<div class="score">${t&&e.phase!=="brief"&&!e.duel?`<span>${e.direction===1?"顺":"逆"}时针 · 公池 ${e.supply} / ${e.capacity}</span>`:ce("people",16)+" 在场 "+(t?e.seats.filter(n=>!n.out).length:e.aliveIds.length)+" 人"}</div>`;return`<div class="timeline">${r}${i}</div>`}var zc=(e,t,r="")=>`<div class="record ${r}"><b>${e}</b><p>${t}</p></div>`;function af(e,t){let r=e.map(i=>i.n+" 号 "+Ee(i.name)).join("、");return`<div class="quest-people" aria-label="${t}　${r}">${e.map(i=>`<span title="${i.n} 号 ${Ee(i.name)}"><i>${i.n}</i><b>${Ee(i.name)}</b></span>`).join("")}</div>`}function mS(e){let t=`<span class="vote-count" aria-label="同意 ${e.approve}　反对 ${e.reject}"><span class="agree">同意 <b>${e.approve}</b></span><span class="oppose">反对 <b>${e.reject}</b></span></span>`,i=`<span class="totals">${`<span class="balance" aria-hidden="true"><i style="width:${e.width}%"></i></span>`}${t}</span>`,n=(a,s)=>s.length?`<div class="ballot-side"><small>${a}</small>${af(s,a)}</div>`:"";return`<section class="vote-line">
    <div class="report-heading"><strong>提名 ${e.number}</strong>${e.captain?`<small>${e.captain} 号队长</small>`:""}<span class="verdict ${e.approved?"agree":"oppose"}">${e.approved?"通过":"否决"}</span></div>
    ${e.team.length?af(e.team,"提名"):""}
    ${e.visible?`<details data-report="${e.key}"><summary>${i}<span class="fold-votes">票型 ${ce("down",13)}</span></summary>
    ${n("同意",e.yes)}${n("反对",e.no)}</details>`:`<div class="hidden-tally">${i}<small>隐藏投票</small></div>`}
  </section>`}function zg(e,t){let r=Ug(e,t);if(!r)return"";let i=n=>n.team.length?`<div class="quest-team"><small>${n.teamLabel}</small>${af(n.team,"队员")}</div>`:n.missing?'<small class="roster-gap">这轮未留存出发名单</small>':"";return`<div class="sheet journal avalon quest-log">
    <div class="minor-heading">${ce("flag",16)} 阿瓦隆 · ${e.players.length} 人</div>
    <div class="quest-heading"><h2 id="dialog-title">远征记录</h2><div class="quest-score"><span class="agree">成功 <b>${r.won}</b></span><span class="oppose">失败 <b>${r.lost}</b></span></div></div>
    <div class="quest-nav">${te("log","全部","all-rounds",!1,'aria-pressed="'+!t+'"')}${Oc(e.game,t)}</div>
    ${!t&&r.heading?`<p class="end-caption">${r.heading}</p>`:""}
    ${r.items.map(n=>`<article class="quest-block ${n.state}">
      <div class="quest-title"><small>第 ${n.round} 轮</small><strong>${n.title}</strong>
        ${n.completed?`<span class="quest-fails">失败牌 <b>${n.failCards}</b> 张</span>`:`<small class="quest-live">${n.progress}</small>`}</div>
      <div class="quest-rule">${n.captain?n.captain+" 号队长 · ":""}${n.required} 人 · ${n.rule}${n.direct?" · 直接出发":""}</div>
      ${i(n)}${n.reports.map(mS).join("")}
    </article>`).join("")}
    ${te("close",e.game.winner?"回到结算":"回到桌面","secondary")}
  </div>`}function gS(e){let t=e.game;if(!t)return zc("等待开桌",kg(e),"live");let r=t.gameType,i=e.status==="settled"?"本局结束":(r==="cipher"?"第 "+t.turn+" 回合":"第 "+t.round+" 轮")+" · "+sf[t.phase],n=r==="avalon"&&t.selectedIds.length&&["speech","vote","vote_result","mission","mission_result"].includes(t.phase)?"<br>队员　"+pS(e,t.selectedIds):"";return zc(i,kg(e)+n,"live")}function Bc({room:e},t){return t?zg(e,t):""}function Hc({room:e}){let t=e.game,r=e.settings.gameType,i=[];return t?.gameType==="avalon"?zg(e,0):(t?.gameType==="cipher"?t.events.forEach(n=>i.push(zc("第 "+n.turn+" 回合",Ee(n.text)))):t&&t.voteResults.forEach(n=>i.push(zc(`第 ${n.round} 轮${n.ballot>1?" · 重投":""} · ${n.tied?"平票重投":Ar(e,n.eliminatedId)+" 出局"+(n.eliminatedAlignment?" · "+_r[n.eliminatedAlignment]:"")}`,n.tally.map(a=>Ar(e,a.playerId)+"　"+a.count+" 票").join("<br>")))),`<div class="sheet journal ${r}"><h2 id="dialog-title">本局记录</h2><p>${Et[r].name} · ${e.players.length} 人在座</p>
    ${gS(e)}${i.reverse().join("")}${te("close",t?.winner?"回到结算":"回到桌面","secondary")}</div>`)}var vS={9:[[50,13.5],[71,18],[90.5,40],[84,70],[62,86],[38,86],[16,70],[9.5,40],[29,18]],10:[[50,13.5],[71,18],[90.5,35],[90.5,65],[71,82],[50,86.5],[29,82],[9.5,65],[9.5,35],[29,18]]},xS={7:[[50,14],[75,18],[90,51],[67,84],[33,84],[10,51],[25,18]],8:[[50,14],[72,17],[90.5,50],[72,83],[50,86],[28,83],[9.5,50],[28,17]]};function lf(e,t,r=!1){let i=r?xS[t]:vS[t];if(i)return i[e];let n=2*Math.PI*e/t;return[50+41*Math.sin(n),50-(r?37:38)*Math.cos(n)]}var ba={chief:"探长",boss:"主谋",loyal:"忠诚",crooked:"变节"},zi="ABC",_S={chief:"你是忠警首领。让同伴信任你，一起找出主谋。",boss:"你是黑警首领。隐藏身份，找出对面的探长。",officer:"保护探长。查出主谋，让主谋出局。",insider:"保护主谋。找出探长，让探长出局。"};function Vc(e,t="spin"){return Io.indexOf(e)<0?"":`<span aria-hidden="true" class="prop-art">${br(e,t)}</span>`}function cf(e,t=""){return`<span class="actor actor-avalon" data-art="${e.key}"><img class="figure" draggable="false" alt="${Ee(t)}" src="${e.painting}"></span>`}function uf(e){return`<span class="court-seal" aria-hidden="true">
    <img class="personal-seal" draggable="false" alt="" src="${e.seal}">
    <svg viewBox="-60 -60 120 120" fill="none" stroke="currentColor" focusable="false">
      <path d="M-7-48a48.5 48.5 0 0 0-41 41m0 14a48.5 48.5 0 0 0 41 41m14 0a48.5 48.5 0 0 0 41-41m0-14a48.5 48.5 0 0 0-41-41"/>
      <path fill="currentColor" stroke="none" d="M0-59l3 10-3 6-3-6zM0 59l3-10-3-6-3 6zM-55 0l6-2 4 2-4 2zM55 0l-6-2-4 2 4 2z"/>
    </svg>
  </span>`}function Ps(e,t,r=0){if(e==="avalon"){let n=Xl[t.role];return n?`<span class="print" aria-hidden="true">${cf(n)}</span>
      <span class="crest-light" aria-hidden="true">${uf(n)}</span>`:""}if(e==="cipher"&&t.roleKey==="double")return'<span class="actor two-faces" aria-hidden="true">'+Ps("cipher",{roleKey:"chief"})+Ps("cipher",{roleKey:"boss"})+"</span>";if(e!=="cipher")return"";let i=Ni[t.roleKey]?.[0]??0;return`<span class="actor actor-${e}" aria-hidden="true" style="--x:${i%4*100/3}%;--y:${Math.floor(i/4)*100}%"></span>`}function Og(e){let t=cr(hs(2,e));return t.masked?'<span class="actor mask-art'+(t.duo?" duo-art":"")+'" aria-hidden="true" style="--x:'+t.x/(t.duo?1:3)+"%;--y:"+(t.y?100:0)+'%"></span>':""}function Ma(e,t,r=!1){return`<span class="file-chip ${e||"unknown"}"><b>${zi[t]}</b><span>${ba[e]||"未公开"}</span>${e?"<small>"+(r?"明牌":"暗牌")+"</small>":""}</span>`}function Gc(e){return e==="avalon"?"我的身份":e==="undercover"?"我的暗号":"我的档案"}var yS={avalon:["日蚀王庭","圆桌已经集结，你的誓言只属于自己。"],undercover:["假面之夜","记住你的暗号，别让其他人看到。"],cipher:["雾港警署","翻开档案，确认你真正效忠的一方。"]};function bS(e,t,r="reveal"){return`<div class="sheet secret ${t}">
    <div class="minor-heading">${ce("lock",15)} 仅你可见</div>
    <button type="button" data-act="${r}" class="sealed card-back" aria-label="轻触卡背翻开">
      <span class="foil"></span>${Od()}<span class="token">${ce({avalon:"shield",undercover:"mask",cipher:"spy"}[t],44)}</span>
      <span class="back-setting">${yS[t][0]}</span>
      <strong id="dialog-title">${e}</strong>
      <small>请避开他人视线</small>
      <span class="back-crown" aria-hidden="true">${ce("star",14)}${ce("star",22)}${ce("star",14)}</span>
    </button>
    ${te(r,ce("eye",18)+"翻开查看","primary")}
    <small class="peek-hint">回桌后长按「${e}」速览，松手即藏。</small>
  </div>`}function MS(e,t,r){let i=e.room.game.seats.find(s=>s.id===e.me),n=!!e.privateView.actions.lock;return`<div class="file-row">${[...t].map((s,o)=>{let l=e.privateView.files[Number(s)],c=i.face[Number(s)],h=Ma(l,o,c);return n?te("sortFile",h,r===o?"lifting":"",!1,`aria-label="交换 ${zi[o]} ${ba[l]}" data-i="${o}" aria-pressed="${r===o}"`):h}).join("")}</div>
    ${n?"<small>"+(r==null?"可点两张牌互换位置，确认后锁定。":"再点一张牌，与 "+zi[r]+" 交换。")+"</small>":""}`}function Qr(e,t,r="012",i=null){let{room:n,privateView:a}=e,s=n.settings.gameType,o=n.game;if(!t)return bS(Gc(s),s);let l=n.players.findIndex(u=>u.id===e.me);if(s==="undercover")return`<div class="sheet secret faceup undercover word-card">
    <div class="code-window">
      <span class="confidential">${ce("lock",14)}仅你可见</span>
      <span class="code-label">你的暗号</span>
      <h2 id="dialog-title" class="code-word">${Ee(a.word)}</h2>
      <span class="code-rule" aria-hidden="true"></span>
    </div>
    <div class="role-copy"><p>描述一个特征，别直接说出暗号。</p><small>你也可能是卧底。</small></div>
    ${te("close",ce("lock",18)+"收起，回到桌面","primary")}
  </div>`;let c=s==="avalon",h=s==="cipher",p=a.role,f=c?a.alignment+"阵营":_r[a.alignment]+"阵营",x="";c?x=`<p class="calling">${Ee(a.summary)}</p><div class="knowledge">
      <b>${Ee(a.knowledgeTitle)}</b>
      ${a.knowledgePlayers.length?`<div class="knows">${a.knowledgePlayers.map(u=>`<span><em>${u.seatNumber}</em> ${Ee(u.nickname)}</span>`).join("")}</div>`:""}
      <small>${Ee(a.caveat)}</small></div>`:x=`<p>${_S[a.roleKey]||""}</p>${MS(e,r,i)}
      ${a.hand.length?`<div class="gear-line">${Vc(a.hand[0].id,"icon")}<span><b>${Ee(a.hand[0].title)}</b> · ${Ee(a.hand[0].effect)}</span></div>`:""}`;let v=a.canAssassinate&&n.settings.earlyAssassin&&["select","speech","vote"].includes(o.phase),g=h&&a.actions.lock,m=c?a.alignment==="邪恶":h&&a.alignment==="crooked";return`<div class="sheet secret faceup ${s} ${m?"enemy":""}">
    <div class="role-window">
      ${hf(s,a,l)}
      <div class="role-overlay" aria-hidden="true"></div><span class="foil"></span>${Od()}
      <span class="confidential" title="离开窗口或 30 秒无操作时自动收起">${ce("lock",14)}仅你可见</span>
      <div class="role-live"><span class="affiliation">${f}</span><h2 id="dialog-title">${Ee(p)}</h2></div>
    </div>
    <div class="role-copy">${x}</div>
    ${te(g?"lock":"close",ce("lock",18)+(g?"确认底牌，入场":"收起，回到桌面"),"primary")}
    ${v?te("early","提前刺杀","danger"):""}
  </div>`}function hf(e,t,r){let i=hd(e,t,r),n=Ps(e,t,r);return i?`${e==="avalon"?n:`<div class="print">${n}</div>`}
    <div class="figure-display">${br(i,"spin",-.32)}</div>
    <div class="face-controls">
      ${te("togglePrint",ce("photo",15)+"<span>原画</span>","print-toggle",!1,'aria-label="查看原画" aria-pressed="false"')}</div>`:n}function Bg(e,t,r,i){let n=e==="undercover"?cr(i).model:hd(e,t,r);return`<span class="final-portrait ${e}">${n?br(n,"token",-.19):Ps(e,t,r)}</span>`}var $c={inspect:"调查",draw:"领装备",take:"拿枪牌",aim:"确认指向",fire:"开枪",showFile:"公开底牌",gear:"使用装备",withdraw:"撤回开枪",pass:"不干预",vouch:"替人担保",keep:"保留装备"},Wc=(e,t)=>Ee(e.room.players.find(r=>r.id===t)?.nickname||"桌友"),Oi=(e,t)=>e.room.players.findIndex(r=>r.id===t)+1,Gn=(e,t)=>Oi(e,t)+" 号 · "+Wc(e,t),pn=(e,t,r="secondary",i="")=>{let n={inspect:"lens",draw:"chest",take:"mark",fire:"mark",vouch:"witness"}[e];return te("move",(n?br(n,"icon"):i?ce(i,17):"")+(t||$c[e]),r,!1,'data-command="'+e+'"')},Hr=(e,t,r="",i="")=>({title:e,detail:t,buttons:r,type:i}),Hg=e=>`<div class="ack">${ce("check",16)}${e}</div>`,SS=e=>Math.max(0,Math.ceil((e.until-Date.now())/1e3)),EA=Object.fromEntries(Ts.map(e=>[e.id,e.title]));function wS(e,t,r){if(r.actions.gear)return"使用装备";let i=r.hand[0]?.id;if(i==="coffee"){if(e.nextId)return"已有下一位行动者";if(t===e.actorId)return"等其他人行动时使用"}return i==="taser"?e.actorId!==t?"限自己的行动阶段":e.seats.find(n=>n.id===t)?.markId?"已有枪牌，不能接手":"暂无可接手的枪牌":i==="bag"&&e.phase==="turn"?"需要两位其他在场玩家和一件装备":"暂无合适时机或目标"}function Vg(e,t){let r=t?.actions||{};return{notes:!!t?.notes?.length,gear:!!t?.hand?.length&&!r.keep&&!(e?.duel&&r.gear)&&!r.lock,file:!r.lock}}function Gg(e,t){let{room:r,privateView:i,me:n}=e,a=r.game,s=i.actions,o=t.mode&&s[t.mode];if(!i.alive)return Hr("你已出局","留在桌边旁观，阵营获胜时你也能赢。");if(t.mode!=="fire"&&o&&o.some(f=>f.targetId)){let f={bag:"先点装备持有人，再选接收人。",taser:"先选一位持枪牌的玩家，再选新指向。",serum:"点选一人，由该玩家自行选牌公开。",polygraph:"选一位互查对象。结果只记入双方的私人笔记。"},x={inspect:"点选一名玩家，再私下查看一张暗牌。",take:o.some(v=>v.own!=null)?"点选一名玩家，再选自己的底牌公开。":"底牌已全部公开，点选一名玩家。",aim:"点选新目标，确认前保持原指向。",gear:f[i.hand[0]?.id]||i.hand[0]?.effect};return Hr(t.mode==="gear"?i.hand[0].title:t.mode==="take"?"枪牌要指向谁？":t.mode==="aim"?"改指哪一位？":$c[t.mode]+" · 点选玩家",x[t.mode],te("cancelMove","取消选择","secondary"),"select-agent")}if(a.phase==="brief")return s.lock?Hr("确认你的秘密身份","每人三张底牌，只有你能看到自己的完整档案。",te("private","查看档案","primary")):Hr("等待其他人入场","你的档案已收起。",Hg("已就绪"));let l=a.seats.find(f=>f.id===n);if(a.phase==="duel"){let f=a.duel,x=Oi(e,f.from),v=Oi(e,f.to),g=f.to===n?x+" 号向你开枪":f.from===n?"你"+So(v):rc(x,v);if(s.withdraw)return Hr(g,"结算前可撤回，枪牌会归还公池。",pn("withdraw",null,"secondary"));if(!s.pass)return Hr(g,"等待其他人表态或倒计时结束。",Hg("已表态"));let m=s.gear?te("equipment","用装备","primary"):"",u=s.vouch?"亮一张暗牌可以救下对方。每人仅能担保一次。":s.gear?"可先用「"+i.hand[0].title+"」，表态后不能再用。":"倒计时结束自动结算。全员表态可提前结算。";return Hr(g,u,pn("pass",null,"secondary")+m+(s.vouch?pn("vouch",null,"primary"):""))}if(a.phase==="disclose")return s.showFile?Hr("吐真剂 · 轮到你亮牌","自行选择一张暗牌，确认后全桌可见。",pn("showFile","选择公开的牌","primary","eye")):Hr("等待"+Gn(e,a.keeperId)+"亮牌","选牌公开后，继续当前回合。");if(a.phase==="keep")return s.keep?Hr("两件装备只留一件","选好之前，其他行动暂时暂停。",te("equipment","选择保留","primary")):Hr("等待"+Wc(e,a.keeperId)+"挑选装备","每人只能保留一件。");if(a.phase==="aim")return s.aim?Hr("要更换指向吗？","当前指向 "+Gn(e,l.markId),pn("aim","更换目标")+te("sameAim","保持指向","primary")):Hr("等待"+Wc(e,a.actorId)+"确认指向","确认后轮到下一位。");if(a.actorId!==n)return Hr(Gn(e,a.actorId)+" 行动中",l.markId?"你正指向 "+Oi(e,l.markId)+" 号。":s.gear?"现在可以使用「"+i.hand[0].title+"」。":"");let c=(s.inspect?pn("inspect",null,"primary"):"")+(s.draw?pn("draw"):"")+(s.take?pn("take"):"")+(s.fire?pn("fire",So(Oi(e,l.markId)),"danger"):""),h=fa(a,n).filter(f=>f.incoming),p=a.borrowed?"已用电击器，本回合不能开枪。":h.length?h.map(f=>f.from).join("、")+" 号正指向你。":l.markId?"你正指向 "+Oi(e,l.markId)+" 号，调查或领装备后可以改指。":a.supply?s.inspect?"调查结果仅你可见。":"":"枪牌已领完。";return Hr("轮到你行动",p,c)}function $g(e,t){if(e.phase==="duel"){let r=e.duel;return`<span>${r.passed.length} / ${e.seats.filter(i=>!i.out).length-1} 已表态</span><strong class="versus">${rc(Oi(t,r.from),Oi(t,r.to))}</strong>
      <span class="timer" data-until="${r.until}">${t.privateView?.remainingMs==null?SS(r):Math.ceil(t.privateView.remainingMs/1e3)} 秒</span>`}return e.phase==="brief"?`<span>档案确认</span><strong>${e.seats.filter(r=>r.locked).length} / ${e.seats.length}</strong><span>等待入场</span>`:`<span>${e.direction===1?"顺时针":"逆时针"} · 枪牌</span>
    <div class="pool">${Array.from({length:e.capacity},(r,i)=>`<i class="${i<e.supply?"available":""}">${ce("focus",17)}</i>`).join("")}</div>
    <span aria-label="公池剩余 ${e.supply} 枚，共 ${e.capacity} 枚">${e.supply} / ${e.capacity}</span>`}function Wg(e,t,r){let i=t.seats.find(c=>c.id===e.id);if(i.out)return{out:!0,tag:"出局"};let n=(t.keeperId||t.actorId)===e.id,a=t.phase==="brief"?i.locked?"已就绪":"":t.duel?.to===e.id?"开枪目标":n?t.phase==="keep"?"选装备":t.phase==="disclose"?"选明牌":"行动中":t.nextId===e.id?"下一位":i.wounded?"受伤":"",s=fa(t,r.me),o=s.find(c=>c.from===Oi(r,e.id)),l=s.filter(c=>c.to===Oi(r,e.id));return{active:n,tag:a,mark:o?.to||0,incoming:l.map(c=>c.from),wounded:i.wounded,threatened:t.duel?.to===e.id}}function jg(e,t){let r=e.seats.find(n=>n.id===t),i={chief:"探",boss:"主",loyal:"忠",crooked:"变"};return`<span class="strips" aria-label="公开底牌">${r.face.map((n,a)=>`<i class="${n||""}" title="${zi[a]} ${ba[n]||"未公开"}">${i[n]||zi[a]}</i>`).join("")}</span>`}function qg(e,t){let r=fa(e,t);if(!r.length)return"";let i=r.map((n,a)=>`<span class="route-pair${a===0?" focus-route":""}${n.live?" showdown":e.duel?"":n.mine?" own":n.incoming?" incoming":""}" aria-label="${n.label}">${n.live?"<strong>开枪</strong>":""}<b>${n.from}</b><i>→</i><b>${n.to}</b></span>`).join("");return`<div class="marker-ledger" role="group" aria-label="枪牌指向">${e.duel?"":"<strong>枪牌指向</strong>"}${i}</div>`}var TS=(e,t)=>e.privateView.actions[t]||[],df=(e,t,r,i,n,a=!1)=>te(e,i,"slot-option"+(n?" chosen":""),a,`data-key="${t}" data-i="${r}" aria-pressed="${n}"`),ES=(e,t,r)=>`<p class="pick-title">${t[0]?.item==="veil"?"选一张自己的普通明牌":"选一张自己的暗牌"}</p><div class="file-row">${e.privateView.files.map((i,n)=>df("pickFile","own",n,Ma(i,n,!!e.room.game.seats.find(a=>a.id===e.me).face[n]),r===n,!t.some(a=>a.own===n))).join("")}</div>`,AS={showFile:"吐真剂生效，请选择一张自己的暗牌公开。",inspect:"查验结果仅你可见，自动存进私人笔记。",draw:"如手中已有装备，抽完后必须二选一。",take:"拿枪牌后先瞄准，下次轮到你才能开枪。",fire:"其他人最多有 24 秒用装备或表态。结算前可以撤回。",vouch:"消耗本局唯一的担保机会，阻止本次开枪。",aim:"确认后本回合结束。",withdraw:"撤回后交回枪牌，本回合结束。"};function jc(e,t){let{mode:r,player:i,slot:n,own:a}=t,s=r==="gear",o=TS(e,r).filter(E=>!E.targetId||E.targetId===i),l=e.room.players[t.recipient]?.id,c=o.find(E=>(E.slot==null||E.slot===n)&&(E.own==null||E.own===a)&&(!E.recipientId||E.recipientId===l)),h=e.room.players.flatMap((E,T)=>o.some(w=>w.recipientId===E.id)?[{i:T,n:T+1,name:E.nickname}]:[]),p=o[0]?.item==="taser"?"接手后指向谁？":"转交给谁？",f=h.length?`<p class="pick-title">${p}</p>
    <div class="recipient-row">${h.map(E=>df("pickFile","recipient",E.i,"<b>"+E.n+"</b> <span>"+Ee(E.name)+"</span>",t.recipient===E.i)).join("")}</div>`:"",x=i&&e.room.game.seats.find(E=>E.id===i),v=o.some(E=>E.own!=null),g=o.some(E=>E.slot!=null),m=v&&["vouch","draw","take","showFile"].includes(r),u=m0(e.room.game,e.me,r,i),_=u?`<div class="proposed-target"><small>${u.caption} · 确认后生效</small><strong>${u.from} 号　→　${u.to} 号</strong><span>${Wc(e,i)}</span></div>`:x?`<div class="suspect-line">${yr(e.room.players.find(E=>E.id===i).avatar)}<span>${Gn(e,i)}</span></div>`:"",d=s?e.privateView.hand[0].effect:AS[r]||"",y=s?e.privateView.hand[0].title:$c[r],M=g?`<p class="pick-title">点选对方一张暗牌</p>
    <div class="file-row">${x.face.map((E,T)=>{let w=e.privateView.notes.find(A=>A.targetId===i&&A.slot===T),C=w?w.value:E,R=`<span class="file-chip ${C||"unknown"}"><b>${zi[T]}</b><span>${ba[C]||"未查验"}</span>
        <small>${E?"公开":w?"你查过":"暗牌"}</small></span>`;return df("pickFile","slot",T,R,T===n,!o.some(A=>A.slot===T))}).join("")}</div>`:"",b=m?"确认后全桌将看见"+(a==null?"你选的底牌":" "+zi[a]+"「"+ba[e.privateView.files[a]]+"」")+"。":"";return{html:`<div class="sheet action-sheet cipher">
    <div class="minor-heading">${ce("lock",15)} 仅你可见</div>
    <h2 id="dialog-title">${y}</h2>${s&&!g&&!v&&!h.length?'<div class="confirm-gear">'+Vc(e.privateView.hand[0].id)+"</div>":""}<p>${d}</p>${_}${f}${M}
    ${v?ES(e,o,a):""}
    ${b?`<p class="alert-cost">${ce("eye",17)} <span data-cost>${b}</span></p>`:""}
    ${te("commit",u?u.confirm:"确认"+(s?"使用":$c[r]),r==="fire"?"danger":"primary",!c)}
    ${te("cancelMove","取消","secondary")}</div>`,ready:c,plan:u,message:b,recipients:h,routeTitle:p}}function Uo(e,t=!1){let r=e.privateView,i=!!r.actions.keep,n=i?"二选一，未保留的装备放回牌库底。":"装备不占一次常规行动。用完即交回牌库。";return`<div class="sheet gear-sheet cipher">
    <div class="minor-heading">${ce("case",16)} 仅你可见</div>
    <h2 id="dialog-title">${i?"选择保留一件":"我的装备"}</h2>
    <p>${r.hand.length?n:"手中没有装备。轮到你时，可以选择领装备。"}</p>
    <div class="kit-list ${i?"two":""}">${r.hand.map((a,s)=>`<div class="${t&&s===r.hand.length-1?"just-drawn":""}">
      ${i?`<span class="kit-label">${s?e.room.game.received?"新收到":"新抽到":"原有"}</span>`:""}
      ${Vc(a.id)}<h3>${Ee(a.title)}</h3><small>${Ee(a.when)}</small><p>${Ee(a.effect)}</p>
      ${i?te("keep","保留"+a.title,"primary",!1,`data-id="${a.id}"`):te("move",wS(e.room.game,e.me,r),"primary",!r.actions.gear,'data-command="gear"')}
    </div>`).join("")}</div></div>`}function Xg(e,t){let i=(e.room.game.seats.find(a=>a.id===t)?.face||[]).map((a,s)=>a||e.privateView.notes.find(o=>o.targetId===t&&o.slot===s)?.value),n=ic(i);return n==="blocked"?"三张已核对 · 确认黑警阵营":n==="clear"?"三张已核对 · 未发现黑警":"线索不足，暂不能确认阵营"}function qc(e){return`<div class="sheet cipher"><div class="minor-heading">${ce("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">查验笔记</h2>
    <p>只保留仍有效的线索。换牌、改签、重排或公开后，旧线索会移除。</p>
    ${e.privateView.notes.map((t,r,i)=>`<div class="record note-row"><div><b>${Gn(e,t.targetId)}</b>
      ${i.findIndex(n=>n.targetId===t.targetId)===r?"<small>"+Xg(e,t.targetId)+"</small>":""}
      <small>第 ${t.turn} 回合 · ${zi[t.slot]} 位</small></div>
      <strong class="label-${t.value}">${ba[t.value]}</strong></div>`).join("")||"<p>还没有线索。选「调查」后，点一位玩家。</p>"}
    ${te("close","收好笔记","secondary")}</div>`}function Zg(e,t){return`<div class="sheet cipher find"><div class="minor-heading">${ce("lock",16)} 已记入私人笔记</div>
    <h2 id="dialog-title">查验结果</h2><p>${Gn(e,t.targetId)} 的 ${zi[t.slot]} 位</p>
    <div class="evidence-card slot-${t.slot}">${Ma(t.value,t.slot)}<i class="scan-line" aria-hidden="true"></i></div>
    <p>${Xg(e,t.targetId)}。请勿展示屏幕。</p>
    ${te("close","收起情报","primary")}</div>`}function Yg(e,t){let r=e.room.game,i=r.seats.find(a=>a.id===t),n=e.privateView.actions.inspect?.some(a=>a.targetId===t);return`<div class="sheet cipher">
    <div class="guest-object suspect">${br(cr(e.room.players.find(a=>a.id===t).avatar).model,"spin",-.29)}</div>
    <h2 id="dialog-title">${Gn(e,t)}</h2>
    <p>${i.out?"已出局":i.wounded?"首领受伤":"在场"}　·　${i.markId?"枪牌指向 "+Gn(e,r.duel?.from===i.id?r.duel.to:i.markId):"没有枪牌"}</p>
    <div class="file-row">${i.face.map((a,s)=>Ma(a,s,!!a)).join("")}</div>
    ${i.vouched==null?"":"<p>"+(i.vouched?"已替人担保":"尚未担保")+" · "+(i.protected?"已被担保过":"未被担保")+"</p>"}
    ${n?te("checkSeat","调查该玩家","primary",!1,'data-id="'+t+'"'):te("close","回到桌边","secondary")}</div>`}function Kg(){return`<div class="sheet cipher">
    <div class="minor-heading">${ce("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">继续选择装备</h2>
    <p>你有两件装备待取舍。避开他人视线，再打开装备箱。</p>
    ${te("equipment",ce("case",18)+"挑选装备","primary")}
  </div>`}var CS=(e,t)=>Ee(e.players.find(r=>r.id===t)?.nickname||"桌友"),RS=(e,t)=>t.map(r=>Ar(e,r)).join("、"),ei=(e,t,r="primary",i=!1)=>{let n={success:"sunstone",sabotage:"bloodstone",approve:"approve",reject:"reject",team:"quest",vote:"ballot"}[e];return te(e,(n?br(n,"icon"):"")+t,r,i)},ur=(e,t,r="",i="")=>({title:e,detail:t,buttons:r,type:i}),ff=e=>`<div class="ack">${ce("check",17)} ${e}</div>`;function LS(e,t){let{room:r}=e,i=r.game,n=t.free?Er.free:t.can?Er.turn:Ar(r,i.currentSpeakerId)+" 发言",a=(t.finish?te("endTalk",ce("people",16)+Er.end,"secondary end-talk",!1,'title="结束全桌讨论，回到你的行动"'):"")+(t.can?ei("speak",Er.done):t.undo?ei("undoSpeech",Er.undo,"secondary"):"");return ur(n,t.detail,a,"discussion")}var IS=e=>ei("target","确认刺杀","danger",!e),mn=e=>e.room.players.find(t=>t.id===e.me);function PS({room:e,privateView:t,me:r},i){let n=e.game,a=o=>Ar(e,o),s=i.players;if(i.early||n.phase==="assassination")return t.canAssassinate?ur("谁是梅林？",s[0]?"已选 "+a(s[0])+" · "+Er.again:"点选一位玩家。猜错则好人立即获胜。",(i.early?ei("cancelEarly","取消","secondary"):"")+IS(s.length),"target"):ur("刺客正在寻找梅林","等待刺杀结果，猜错则好人获胜。");switch(n.phase){case"select":return r===n.captainId?ur("选出 "+n.required+" 名远征队员",s.length?Er.again:n.forceNext?"本次无需投票，发言后直接出发":"你是队长，也可以选自己。",ei("team","确认队伍","primary",s.length!==n.required),"team"):ur("队长正在选人",a(n.captainId)+" 要选出 "+n.required+" 名队员");case"vote":{if(t.voted)return ur("等待其他人投票","已投票 "+n.voteSubmittedCount+" / "+e.players.length,ff(Er.voted));let o=typeof i.approved=="boolean",l=(c,h)=>te(c?"approve":"reject",(i.approved===c?ce("check",15):"")+h,"secondary ballot-option"+(i.approved===c?" marked":""),!1,'aria-pressed="'+(i.approved===c)+'"');return ur("同意这支队伍吗？",o?Er.again:i.ballot==="retry"?kc.retry:(e.settings.hiddenVote?"匿名投票":"结束后公开票型")+"，"+(Math.floor(e.players.length/2)+1)+" 票同意即通过。",l(!1,"反对")+l(!0,"同意")+te("submitVote",Er.vote,"primary",!o),"team-ballot")}case"vote_result":return ur(n.lastVote.approved?"提名通过":"提名未通过",`${n.lastVote.approve} 票同意 · ${n.lastVote.reject} 票反对`,"","result");case"mission":{let o=n.threshold===2?"本轮需要两张失败牌才失败。":"一张失败牌即可使任务失败。";return n.selectedIds.includes(r)?ur(t.missionSubmitted?"任务执行中":"秘密选择任务牌",o+"不公开出牌人。",t.missionSubmitted?ff("已提交任务牌"):(t.canFailMission?ei("sabotage","失败","danger"):"")+ei("success","成功")):ur("等待任务队员","你不在队伍中。"+o)}case"mission_result":return ur(n.lastMission.success?"任务成功":"任务失败",`失败牌 ${n.lastMission.failCards} 张 · 已成功 ${n.successCount} 次`,"","result")}return ur("正在入席","等待开局")}function DS({room:e,privateView:t,me:r},i){let n=e.game;if(n.phase==="vote"){if(!t.alive)return ur("等待在场玩家投票","你已出局，本轮仅可旁观。");if(t.voted)return ur("等待其他人投票","已投票 "+n.voteSubmittedCount+" / "+n.aliveIds.length,ff(Er.voted));let s=i.players[0];return ur(n.ballot>1?"平票重投":"投给谁？",s?"已选 "+Ar(e,s)+" · "+Er.again:i.ballot==="retry"?kc.retry:n.ballot>1?"只能投给 "+n.eligibleVoteIds.filter(o=>o!==r).map(o=>e.players.findIndex(l=>l.id===o)+1).sort((o,l)=>o-l).join("、")+" 号":"点选一名在场玩家，不能投给自己。",ei("vote",n.ballot>1?Er.revote:Er.vote,"primary",!s),"vote")}let a=n.lastVote;return a.tied?ur("最高票并列",RS(e,a.tiedIds)+" 进入重投","","result"):{...ur(a.eliminatedAlignment==="undercover"?"抓到卧底":"未抓到卧底",CS(e,a.eliminatedId)+" 出局，继续下一轮。","","result"),finding:a.eliminatedAlignment==="undercover"?"caught":"miss"}}function US(e,t,r){let{room:i,me:n}=e,a=i.game,s=!a,o=s?i.capacity:i.players.length,l=a&&i.settings.gameType==="cipher",c=Array.from({length:o},(h,p)=>{let[f,x]=lf(p,o,l),v=`style="left:${f}%;top:${x}%"`,g=i.players[p];if(!g)return te("invite",'<span class="seat-face">'+(p+1)+"</span>空位","seat vacant",!1,v+' aria-label="'+(p+1)+' 号空位，邀请朋友"');let m=l?Wg(g,a,e):null,u=g.id===n,_=m?.out||a?.aliveIds&&!a.aliveIds.includes(g.id),d=_&&!l?_r[a?.eliminated?.find(X=>X.playerId===g.id)?.alignment]:"",y=g.id===a?.currentSpeakerId,M=g.id===a?.captainId&&a.phase!=="assassination",b=["vote","team","target"].includes(r.type),S=b&&t.players.includes(g.id),E=l&&t.mode&&e.privateView.actions[t.mode]?.some(X=>X.targetId===g.id),T=a?.selectedIds?.includes(g.id)&&a.phase!=="select"&&!t.early&&a.phase!=="assassination",w=a?.phase==="vote"&&a.ballot>1&&a.eligibleVoteIds?.includes(g.id),C=r.type==="team"&&!S&&t.players.length>=a.required,R=l?!t.mode||E:r.type==="team"||r.type==="vote"&&!u&&a.eligibleVoteIds.includes(g.id)||r.type==="target"&&!u,A=l?m.tag:s?g.isHost?"房主":g.ready?"已准备":"未准备":_?d||"已出局":M?"队长":y?"发言中":w?"候选":"",L=!s&&!l&&!b&&!R,U=l?(m.mark?" · 指向"+m.mark+"号":"")+(m.incoming?.length?" · 被"+m.incoming.join("、")+"号指向":""):"",I=p+1+"号 "+Ee(g.nickname)+U+(u?"（我）":"")+(A?" · "+A:"")+(d?" · 已出局":"")+(T?" · 队员":""),F=s&&mn(e).isHost&&g.bot,D='<i data-piece="'+cr(g.avatar).model+'"></i>',O=`<span class="seat-status">
        ${A?`<span class="seat-tag">${A}</span>`:""}
        ${S||T?'<span class="seat-mark" aria-hidden="true">'+ce(S?"check":"people",14)+"</span>":""}
        ${m?.wounded&&A!=="受伤"?'<span class="wound" aria-label="受伤">伤</span>':""}
        ${F?'<span class="remove-mark">'+ce("close",14)+"</span>":""}
      </span>
      <span class="seat-face">${D}</span>
      ${l?jg(a,g.id):""}
      <span class="seat-caption"><span class="seat-number" aria-hidden="true">${p+1}</span><b>${Ee(g.nickname)}</b>${u?"<em>我</em>":""}</span>`,V=`seat ${m?.mark?"holder":""} ${R&&b?"selectable":""} ${m?.active?"acting":""} ${m?.incoming?.length?"has-incoming":""} ${m?.threatened?"threatened":""} ${E?"eligible":""} ${S||T?"picked":""} ${_?"out":""} ${y?"speaking":""} ${u?"mine":""} ${w?"candidate":""}`;return R||F||L?te(F?"removeBot":L?"guestInfo":"seat",O,V,C,v+` data-id="${g.id}"${b?' aria-pressed="'+S+'"':""} aria-label="${F?"移除":L?"查看棋子 ":l&&!t.mode?"查看":S?"取消选择":C?"队员已选满，":"选择"}${I}"`):`<div class="${V}" ${v} title="${I}${g.bot?" · 虚拟桌友":""}">${O}</div>`});return`<div class="scene-keys" data-board="${i.settings.gameType}" aria-label="玩家座位">${c.join("")}</div>`}function kS(e){let{room:t}=e,r=mn(e),n=(t.settings.undercoverCount===2?7:Et[t.settings.gameType].min)-t.players.length,a=t.players.filter(s=>!s.ready).length;return r.isHost?ur(n>0?"还差 "+n+" 人可以开局":a?"还差 "+a+" 人准备":"全员就绪",t.settings.undercoverCount===2&&n>0?"双卧底至少需要 7 人。可以添加虚拟桌友。":t.players.some(s=>s.bot)?"点带 × 的名牌移除虚拟桌友。":t.players.length<t.capacity?"分享房间号，或添加虚拟桌友。":"",(t.players.length<t.capacity?ei("addBot",ce("plus",17)+"虚拟桌友","secondary"):"")+ei("start","开始对局","primary",n>0||!!a)):ur("等待房主开局",r.ready?"已准备。":"准备好后请点「准备」。",ei("ready",r.ready?"取消准备":"准备",r.ready?"secondary":"primary"))}function ko(e,t){if(e.room.status==="waiting")return kS(e);if(e.room.game?.phase==="vote"&&!e.privateView?.voted&&["sending","checking"].includes(t.ballot)){let i=e.room.game;return ur(kc[t.ballot],"已投票 "+i.voteSubmittedCount+" / "+(i.aliveIds?.length||e.room.players.length),"","submitting")}let r=Is(e);return r?LS(e,r):{avalon:PS,undercover:DS,cipher:Gg}[e.room.settings.gameType](e,t)}function Jg(e,t,r=null){if(r)return`<section class="stage final-moment">
    ${of(e.room.game)}<div class="board-inner"></div>
    <div class="directive reveal"><div class="instruction" aria-live="polite"><h2 class="finding ${r.finding}">${r.title}</h2>
    <p>${Ee(r.detail)} · ${Xc(e).winner}</p></div>
    <div class="actions">${te("results",r.label,"primary")}</div></div>
  </section>`;if(e.room.status==="settled")return OS(e);let{room:i}=e,n=i.game,a=i.settings.gameType,s=!n,o=ko(e,t),l=`<div class="invite"><small>${a==="cipher"?"房间号":i.settings.speechMode==="free"?"自由发言":i.settings.speechMode==="ordered"?"依次发言":"房间号"}</small>${te("copy",e.code+ce("copy",18),"room-code",!1,'aria-label="复制房间号 '+e.code+'"')}${i.players.length<i.capacity?te("invite","邀请","invite-friends"):""}</div>`,c=i.players.find(x=>x.disconnected&&!x.bot&&x.id!==e.me&&(mn(e).isHost||x.isHost)),h=c?te("replacePrompt",Ee(c.nickname)+" 已离线 · "+(s?"移出座位":"交给虚拟桌友")+ce("right",14),"absent",!1,'data-id="'+c.id+'"'):"",p=a==="cipher"&&n?.events?.at(-1),f=a==="cipher"&&n?qg(n,e.me):"";return`<section class="stage ${n?"":"waiting"} ${n?.phase==="duel"?"showdown":""} ${o.buttons&&!o.buttons.startsWith("<div")?"new-turn":""}">
    ${h}
    ${n?of(n):l}${n?.duel?'<div class="scene-clock">'+$g(n,e)+"</div>":""}${n?.duel?'<div class="deadline-line" aria-hidden="true"></div>':""}
    <div class="board-inner">${US(e,t,o)}</div>
    ${f||(p?`<button class="radio-log" data-act="log">${ce("history",15)} <span>${Ee(p.text)}</span> ${ce("right",14)}</button>`:"")}
    <div class="directive ${o.type==="result"?"reveal":""}">
      <div class="instruction" aria-live="polite"><h2${o.finding?' class="finding '+o.finding+'"':""}>${o.title}</h2>${t.early?"":Fg(i,o.type==="team"?t.players:null)}<p>${o.detail}</p></div>
      <div class="actions">${o.buttons||'<div class="pending"><i></i><i></i><i></i></div>'}</div>
    </div>
  </section>`}function Qg(e,t){let r=e.room.settings.gameType,i=Et[r],n=(a,s,o)=>te(a,ce(s,18)+"<span>"+o+"</span>","tool labeled",!1,'aria-label="'+o+'" title="'+o+'"');return`<div class="parlor scene-room ${r}">
    <div class="world-stage" aria-hidden="true"></div>
    <header class="table-bar"><div>${_a("exit","back","离开房间")}<h1>${i.name}</h1>
      <span class="table-id">${te("copy",ce("ticket",17)+e.code,"inline",!1,'title="复制房间号"')}</span></div>
      <nav>${te("camera",ce("cube",18),"tool scene-camera",!1,'aria-label="固定视角" title="固定视角" aria-pressed="false"')}${Pc(t)}${r==="cipher"&&e.room.status==="playing"?n("notes","dossier","查验笔记"):""}${n("rules","book","玩法说明")}${n("log","history","本局记录")}${te("discussion",ce("chat"),"tool mobile-chat",!1,'aria-label="查看聊天"')}</nav>
    </header>
    <main class="table-layout">
      <div class="play-surface"><div class="scenery" aria-hidden="true"></div><div id="game-area"></div></div>
      <aside class="sidebar">
        <div id="personal"></div>
        <button class="chat-shade" data-act="dismiss-chat" tabindex="-1" aria-label="回到牌桌"></button>
        <section class="conversation" aria-label="同桌聊天" tabindex="-1"><header><strong>${ce("chat",18)} 同桌聊天</strong><small id="roster"></small>${_a("dismiss-chat","close","收起聊天")}</header>
          <button class="chat-context" type="button" data-act="dismiss-chat" hidden></button>
          <div id="messages" tabindex="0" role="log" aria-label="桌友消息"></div>
          <form id="talk"><input name="message" maxlength="100" placeholder="说点什么…" autocomplete="off" aria-label="聊天消息">
          <button aria-label="发送消息">${ce("send",18)}</button></form>
        </section>
        <button class="chat-preview" data-act="discussion"></button>
      </aside>
    </main>
  </div>`}function NS(e,t){let r=e.room.players.find(i=>i.id===t.playerId);return r?`<div class="message">${yr(r.avatar)}<div><small><em>${e.room.players.indexOf(r)+1}</em> ${Ee(r.nickname)}${r.id===e.me?" · 我":r.bot?" · 虚拟桌友":""}</small><p>${Ee(t.text)}</p></div></div>`:""}function e2(e,t,r,i){let{messages:n,room:{players:a}}=e,s=n.at(-1),o=s?.id||0,l=s?a.map(x=>x.id+(x.bot?"*":"")).join("/"):"";if(t.lastMessage===o&&t.roster===l)return;let c=o>(t.lastMessage||0),h=t.scrollHeight-t.scrollTop-t.clientHeight<65,p=t.scrollTop;t.innerHTML=s?n.map(x=>NS(e,x)).join(""):'<div class="silence">'+ce("chat",30)+"<p>这里还很安静</p><small>消息仅本桌可见。</small></div>",t.scrollTop=h||c&&s.playerId===e.me?t.scrollHeight:p;let f=a.find(x=>x.id===s?.playerId);r.innerHTML=ce("chat",17)+"<span>"+(f?a.indexOf(f)+1+" 号 "+Ee(f.nickname)+"　"+Ee(s.text):"同桌聊天")+"</span>"+ce("right",16),t.lastMessage!==o&&r.classList.toggle("unread",c&&s.playerId!==e.me&&!i),t.lastMessage=o,t.roster=l}function Xc(e){let t=e.room.game,r=t.gameType==="avalon"?t.missionResults.map(i=>i.success?"win":"loss"):[];return{winner:_r[t.winner]+"胜利",trace:r,score:t.gameType==="avalon"?`任务 ${t.successCount} 成 ${t.failCount} 败`:t.gameType==="cipher"?`共 ${t.turn} 回合`:`共 ${t.round} 轮`}}function FS(e){return e.wordReveal?(e.lastVote?.eliminatedAlignment==="undercover"?"抓到卧底 · ":e.lastVote?.eliminatedAlignment==="civilian"?"未抓到卧底 · ":"")+"平民词「"+e.wordReveal.civilianWord+"」　卧底词「"+e.wordReveal.undercoverWord+"」":e.gameType!=="avalon"?e.winReason:e.failCount>=3?"三次远征失败，邪恶阵营获胜。":e.assassinationEarly?e.winner==="evil"?"刺客提前认出梅林，邪恶阵营获胜。":"刺客提前出手猜错了人，好人阵营获胜。":e.successCount>=3?e.winner==="evil"?"三次远征成功，刺客最终认出梅林，邪恶阵营翻盘。":"三次远征成功，刺客没能认出梅林。":e.winReason}function zS(e){if(!mn(e).isHost)return"<small>等待房主开始下一局</small>";let t=e.room.players.length,r=e.room.settings.gameType,i=Object.entries(Et).filter(([s])=>s!==r).map(([,s])=>s);if(i.some(s=>t>=s.min&&t<=s.max))return te("switch",ce("shuffle",16)+"换个游戏","inline");let n=Math.min(...i.map(s=>s.min)),a=Math.max(...i.map(s=>s.max));return'<small class="switch-limit">'+(t<n?"其他游戏至少需要 "+n+" 人。":"其他游戏最多支持 "+a+" 人。")+"可返回大厅调整人数。</small>"}function OS(e){let t=e.room.game,{winner:r,score:i}=Xc(e),n=t.roleReveals.find(o=>o.playerId===e.me),a=n?(n.alignment===t.winner?"你赢了":"本局落败")+" · "+(n.role||_r[n.alignment]):"",s=FS(t);return`<section class="finish">
    <div class="laurels">
      <div class="verdict"><span class="genre">${i}</span><h2>${r}</h2><span class="personal">${Ee(a)}</span></div>
    </div>
    <div class="epilogue"><p>${Ee(s)}</p></div>
    ${Oc(t)}
    <small class="cast-tip">${t.gameType==="undercover"?"点玩家":"点角色"}查看回顾 ${ce("right",14)}</small>
    <div class="cast" data-total="${t.roleReveals.length}">${t.roleReveals.map((o,l)=>{let c=e.room.players.find(f=>f.id===o.playerId),h=o.alignment===t.winner?'<i class="medal" aria-label="获胜">'+ce("crown",14)+"</i>":"",p=c.id===e.me?"我":Ee(c.nickname);return te("curtain",Bg(t.gameType,o,l,c.avatar)+h+"<b>"+p+"</b><small>"+Ee(o.role||_r[o.alignment])+"</small>","cast-seat "+(o.alignment===t.winner?"won":"")+(c.id===e.me?" human":""),!1,`data-i="${l}" style="--rank:${l}" aria-label="查看${l+1}号 ${Ee(c.nickname)} ${Ee(o.role||_r[o.alignment])} ${h?"获胜 ":""}的个人回顾"`)}).join("")}</div>
    <div class="actions">${ei("home","返回大厅","secondary")}${mn(e).isHost?ei("rematch",ce("replay",17)+"再来一局"):""}</div>
    ${zS(e)}
  </section>`}function t2(e,t){let r=e.room.game,i=e.room.players.findIndex(o=>o.id===t);if(i<0||!r||e.room.status!=="playing")return"";let n=e.room.players[i],a=[];if(e.room.settings.gameType==="avalon")r.captainId===t&&a.push("本轮队长"),r.selectedIds?.includes(t)&&a.push("本轮队员");else if(r.currentSpeakerId===t&&a.push("发言中"),r.aliveIds&&!r.aliveIds.includes(t)){let o=r.eliminated?.find(l=>l.playerId===t);a.push(o?"第 "+o.round+" 轮出局 · "+_r[o.alignment]:"已出局")}a.length||a.push("在场");let s=e.messages.filter(o=>o.playerId===t).at(-1);return`<div class="sheet public-guest ${e.room.settings.gameType}">
    <div class="minor-heading">${ce("people",15)} 公开棋子 · ${i+1} 号</div>
    <div class="guest-object">${br(cr(n.avatar).model,"spin",-.33)}</div>
    <h2 id="dialog-title">${Ee(n.nickname)}</h2>
    <p>${a.join(" · ")}${n.bot?" · 虚拟桌友":""}</p>
    ${s?`<blockquote>“${Ee(s.text)}”</blockquote>`:""}
    ${te("close","回到桌面","secondary")}</div>`}var ht,Ds=!0,gn="lobby",Sa,r2=!1,n2={lobby:[293.66,440,587.33],avalon:[196,293.66,392,493.88,587.33],undercover:[220,329.63,440,523.25,659.26],cipher:[164.81,246.94,329.63,392,493.88]},i2={select:[1,2],open:[0,1,2],phase:[1,3],duel:[2,0,2,0],done:[0,1,2,3,4],send:[3],cancel:[2,0],crest:[1,3,4],dim:[1,0],rescue:[4,2,3]};function vn(e,t,r,i,n,a="sine",s=.009){let o=ht.createOscillator(),l=ht.createGain();o.type=a,o.frequency.setValueAtTime(e,t),l.gain.setValueAtTime(1e-5,t),l.gain.exponentialRampToValueAtTime(i,t+s),l.gain.exponentialRampToValueAtTime(1e-5,t+r),o.connect(l).connect(n),o.start(t),o.stop(t+r+.05)}var Zc;function BS(e){if(!ht||!["open","select","duel","done","rescue","crest","dim"].includes(e))return;if(!Zc){Zc=ht.createBuffer(1,Math.ceil(ht.sampleRate*.32),ht.sampleRate);let o=Zc.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1}let t=e==="open",r=ht.createBufferSource(),i=ht.createBiquadFilter(),n=ht.createGain(),a=ht.currentTime;r.buffer=Zc,i.type="bandpass",i.Q.value=.84,i.frequency.setValueAtTime(t?730:1680,a),i.frequency.exponentialRampToValueAtTime(t?4200:320,a+(t?.14:.06)),n.gain.setValueAtTime(1e-4,a),n.gain.exponentialRampToValueAtTime(t?.035:.018,a+(t?.055:.006)),n.gain.exponentialRampToValueAtTime(1e-4,a+(t?.25:.115)),r.connect(i).connect(n).connect(ht.destination),r.start(a),r.stop(a+.31);let s=e==="dim"?.79:e==="duel"?.65:1;vn(340*s,a+.025,.12,.014,ht.destination,"triangle",.002),vn(207*s,a+.05,.16,.019,ht.destination,"sine",.002)}function pf(){if(!Sa)return;let{bus:e,room:t,loop:r,clock:i}=Sa;Sa=null,clearInterval(i);let n=ht.currentTime;e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(1e-5,n,.055),t.stop(n+.24),r.stop(n+.24),setTimeout(()=>e.disconnect(),500)}function HS(){if(!ht||Ds||document.hidden||Sa||gn==="lobby")return;let e=ht.createGain(),t=ht.currentTime;e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(.6,t+1),e.connect(ht.destination);let r=n2[gn],i=ht.createBuffer(1,2*ht.sampleRate,ht.sampleRate),n=i.getChannelData(0),a=0;for(let p=0;p<n.length;p++)a=.985*a+.015*(Math.random()*2-1),n[p]=(gn==="cipher"?a+.13*(Math.random()-.5):a)*.085;let s=ht.createBufferSource();s.buffer=i,s.loop=!0,s.connect(e),s.start();let o=ht.createOscillator(),l=ht.createGain();o.frequency.value=r[0]/2,l.gain.value=.011,o.connect(l).connect(e),o.start();let c=0;function h(){let p=ht.currentTime,f=r[[0,1,3,1,2,4][c++%6]];vn(f,p,5,.013,e,"sine",1),vn(f*1.5,p+.18,4,.008,e,"sine",.6),gn==="undercover"&&vn(f*2,p+1.1,2.8,.009,e,"sine",.18)}h(),Sa={room:s,loop:o,bus:e,clock:setInterval(h,4800)}}function Yc(){if(!(Ds||document.hidden))try{if(!ht&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;ht||=new AudioContext,ht.state==="suspended"&&ht.resume().catch(()=>{}),HS()}catch{}}function mf(e){Ds=!e,r2||(r2=!0,document.addEventListener("visibilitychange",()=>{document.hidden?(pf(),ht?.suspend().catch(()=>{})):ht&&Yc()}),document.addEventListener("pointerdown",()=>{(!ht||ht.state==="suspended")&&Yc()},{passive:!0})),Ds&&(pf(),ht?.suspend().catch(()=>{}))}function No(e){gn!==e&&pf(),gn=e,document.body.dataset.world=e,ht&&Yc()}function a2(){if(!ht||Ds||document.hidden||gn!=="cipher"||!Sa)return;let e=ht.currentTime;for(let t of[48,63,81,104])vn(t,e+Math.random()*.09,1.46,.043,Sa.bus,"sine",.09)}function Nt(e="select"){if(Ds||document.hidden||(Yc(),!ht))return;let t=n2[gn],r=ht.currentTime;if(e==="step"||e==="land"){let i=e==="step";vn(t[i?0:2]*1.2,r,i?.18:.32,i?.03:.015,ht.destination,"sine");return}BS(e);for(let[i,n]of(i2[e]||i2.select).entries()){let a=t[n%t.length]*(e==="duel"?.5:1.4),s=r+i*(e==="done"?.105:.063);vn(a,s,.58,.035,ht.destination,gn==="avalon"?"triangle":"sine"),vn(a*2,s,.23,.006,ht.destination)}}function s2(e){let t=e.getContext("2d"),r=matchMedia("(prefers-reduced-motion: reduce)"),i=Sc(),n,a=[],s=0,o=0;function l(){e.width=innerWidth,e.height=innerHeight,n=Array.from({length:Math.min(80,Math.ceil(innerWidth/17))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,t:Math.random()*8,v:Math.random()+.3})),p()}function c(f){if(s=0,document.hidden||r.matches||(s=requestAnimationFrame(c),o&&f-o<(a.length?24:40)))return;let x=Math.min(o?(f-o)/1e3:.016,.12),v=i.advance(f);o=f,t.clearRect(0,0,innerWidth,innerHeight);let g=document.body.dataset.world,m=g==="cipher";t.fillStyle=g==="undercover"?"#93ffef":g==="avalon"?"#ffbb55":"#ffda87";for(let u of n){if(m){if(u.y+=x*200*u.v,u.y>innerHeight&&(u.y-=innerHeight),u.y>=.54*innerHeight)continue;t.globalAlpha=(.07+.05*u.v)*Si(Math.min(u.y,.54*innerHeight-u.y),30),t.fillRect(u.x,u.y,.8,8*u.v);continue}u.y-=x*u.v*(g==="avalon"?15:8),u.x+=x*Math.sin(v*6e-4+u.t)*7,u.y<0&&(u.y+=innerHeight),t.globalAlpha=(.21+.18*Math.sin(u.t+v*.001*u.v))*Si(Math.min(u.y,innerHeight-u.y),27),t.fillRect(u.x,u.y,1.3*u.v,(g==="avalon"?2.2:1.3)*u.v)}a=a.filter(u=>u.life>0);for(let u of a)u.x+=u.vx*x,u.y+=u.vy*x,u.vy+=250*x,u.life-=x,t.globalAlpha=Math.max(0,u.life),t.fillStyle=u.color,t.fillRect(u.x,u.y,u.r,u.r)}function h(){document.hidden||r.matches||s||(s=requestAnimationFrame(c))}function p(){cancelAnimationFrame(s),s=o=0,i.pause(),a=[],t.clearRect(0,0,innerWidth,innerHeight),h()}return document.addEventListener("pointerdown",h,{passive:!0}),document.addEventListener("keydown",h),window.addEventListener("focus",h),window.addEventListener("resize",l),document.addEventListener("visibilitychange",p),r.addEventListener?.("change",p),l(),(f,x,v=16)=>{if(!(document.hidden||r.matches)){h(),a.length>144&&(a=a.slice(-144));for(let g=0;g<v;g++){let m=Math.random()*2*Math.PI,u=(30+Math.random()*110)*(v>30?2:1);a.push({x:f,y:x,vx:Math.cos(m)*u,vy:Math.sin(m)*u-80,life:.5+Math.random()*.45,r:1+Math.random()*2.5,color:["#ffe7a6","#d7f4dc","#eba759"][g%3]})}}}}var gf=[["勒索信","Blackmail","换牌","选自己以外的两名在场玩家，各取一张底牌对调，保留原有的明暗状态。重新判断阵营，集齐两张首领牌者立即独赢。"],["咖啡","Coffee","顺序","在别人的回合使用。该回合结束后由你接手，再从你这里按当前方向继续。"],["除颤器","Defibrillator","救援","让已经出局的普通角色重返桌面。首领出局时对局已结束。"],["证物袋","Evidence Bag","转交","选一张别人手中的装备，交给另一位桌友，不能交给自己。超出上限时由接收人先弃到上限，不能先用一张来免弃。"],["闪光弹","Flashbang","洗牌","选一位玩家，由这位玩家混排自己的三张底牌并重新摆放。旧位置的查验笔记不再可靠。"],["警犬组","K-9 Unit","枪牌","让一个持有枪牌的席位交回该标记。"],["金属探测器","Metal Detector","调查","按顺序分别调查每个持有枪牌的席位，各查一张暗牌。"],["栽赃证据","Planted Evidence","变节","指定一人，也可以选自己。此人所有普通底牌的阵营反向解读，持续至终局，首领牌不变。"],["测谎仪","Polygraph","调查","你先逐张私查对方的全部暗牌，然后对方同样查看你的全部暗牌。"],["审查报告","Report Audit","公开","每个还有暗牌的玩家各自选一张公开。此牌见于第一、二版。"],["禁制令","Restraining Order","开枪","有人开枪时使用。持枪者必须改指另一名合法目标，并继续执行开枪行动。只剩两人时无法改指。"],["烟雾弹","Smoke Grenade","顺序","反转之后的轮转方向。"],["监控摄像机","Surveillance Camera","调查","有人完成调查时立即使用，公开刚被查过的那张底牌。"],["电击器","Taser","枪牌","限自己回合且没有枪牌时。把别人的枪牌移到自己面前，本回合不能开枪。"],["吐真剂","Truth Serum","公开","指定一位玩家，由那位玩家自己选一张暗牌公开。"],["窃听器","Wiretap","调查","选两名不同玩家，各自查验一张暗牌，结果只有你知道。"]],l2=[["逸马 · 2016 中文玩法","https://gameurlife.pixnet.net/blog/posts/10326772276"],["2Plus · 中文版配件","https://2plus.com.tw/product/q096-good-cop-bad-cop/"],["发行方 · 逐牌检索","https://pullthepingames.com/CardSearch?Game=GoodCopBadCop"],["设计者 · 版本差异","https://forum.boardgamearena.com/viewtopic.php?p=145544"]];function c2(e){return"https://pullthepingames.com/CardSearch/ComponentDetails?id=GoodCopBadCop_"+e.replace(/[^A-Za-z0-9]/g,"")}var vf={"Report Audit":"第三、四版基础套牌没有这张装备。","Surveillance Camera":"第四版变为持续回查。这里按早期版本，只公开这一次调查的牌。","Truth Serum":"第四版改为由出牌者挑选具体牌位。早期版由被指定的玩家选牌。"},VS=["勒索 交換 換牌","咖啡 順序 插隊","心臟除顫器 心脏除颤器 復活 复活","證物袋 移交 轉交","閃光彈 混洗","警犬 警犬隊 警犬組 收槍","金屬探測器 調查","栽贓證據 倒戈 變節","測謊儀 調查","審查報告 審核報告 公開","禁制令 轉向","煙霧彈 反轉 換方向","監視器 監控攝像機 监视器 監控鏡頭 攝影機 监控摄像头 調查 公開","電擊器 電擊槍 轉移","吐真劑 自白劑 自白剂 公開","竊聽器 調查"],o2=e=>e.normalize("NFKC").toLowerCase().replace(/[\s·-]/g,"");function u2(e){let t=o2(e);return gf.filter((r,i)=>o2([...r,VS[i]].join(" ")).includes(t))}function xf(e){return{turn:1,actor:0,direction:1,coffee:null,count:e,players:Array.from({length:e},(t,r)=>({name:r+1+" 号",status:"active",to:null,up:[!1,!1,!1]}))}}var Kc=e=>Math.ceil(e.count/2)-e.players.filter(t=>t.to!==null).length,ti=e=>e?.status!=="out";function d2(e,t,r,i){let n=JSON.parse(JSON.stringify(e)),a=n.players[r];if(!a)return e;let s=Number(i);switch(t){case"name":if(!String(i).trim())return e;a.name=Array.from(String(i).trim()).slice(0,10).join("");break;case"face":if(![0,1,2].includes(s))return e;a.up[s]=!a.up[s];break;case"to":if(s===-1)a.to=null;else if(ti(a)&&n.players[s]&&ti(n.players[s])&&s!==r&&(Kc(n)>0||a.to!==null))a.to=s;else return e;break;case"state":if(!["out","hurt","active"].includes(i))return e;a.status=i,ti(a)&&!ti(n.players[n.actor])&&(n.actor=r),ti(a)||(n.coffee===r&&(n.coffee=null),a.to=null,n.players.forEach(o=>{o.to===r&&(o.to=null)}),n.actor===r&&(n.actor=h2(n),n.coffee=null));break;case"reverse":n.direction*=-1;break;case"coffee":if(!ti(a)||r===n.actor)return e;n.coffee=n.coffee===r?null:r;break;case"give":if(!ti(a))return e;n.actor=r,n.coffee=null;break;case"next":n.actor=h2(n),n.coffee=null,n.turn++;break;default:return e}return n}function h2(e){if(e.coffee!=null&&ti(e.players[e.coffee]))return e.coffee;for(let t=1;t<=e.count;t++){let r=(e.actor+e.direction*t+e.count)%e.count;if(ti(e.players[r]))return r}return e.actor}function _f(e,t){let r=e.players[e.actor];return`<div class="parlor cipher manual">
    <header class="table-bar"><div>${_a("exitManual","back","返回开桌")}<h1>无间风云</h1><span class="physical-tag">实体桌</span></div>
      <nav>${te("library",ce("book",17)+"装备速查","inline")}</nav></header>
    <main class="surface-cloth">
      <div class="manual-info"><strong>第 ${e.turn} 回合</strong><span>枪牌余 ${Kc(e)} / ${Math.ceil(e.count/2)}</span>
        ${te("pf-reverse",ce("replay",16)+(e.direction===1?"顺时针":"逆时针"),"inline")}</div>
      <h2>${ti(r)?"轮到 "+Ee(r.name):"等待调整座位"}</h2>
      <p>${e.coffee!=null?"咖啡 · 下一位 "+Ee(e.players[e.coffee].name):"用实体牌发牌，点座位记录公开信息。"}</p>
      <div class="manual-cast">${e.players.map((i,n)=>te("pf-edit",`
        <span class="manual-avatar">${br("guest"+n,"seat",-.15,i.status==="out"?"quiet":e.actor===n?"signal":"idle")}${i.name===n+1+" 号"?"":"<i>"+(n+1)+"</i>"}</span><b>${Ee(i.name)}</b><span class="strips">${i.up.map((a,s)=>`<i class="${a?"open":""}">${a?"明":"ABC"[s]}</i>`).join("")}</span>
        <small>${i.status==="out"?"出局":i.status==="hurt"?"受伤":"在场"}${i.to!==null?" · → "+(i.to+1)+" 号":""}</small>`,"manual-seat "+(n===e.actor?"current ":"")+(i.status==="out"?"out":""),!1,`data-i="${n}"`)).join("")}
      </div>
      <div class="actions">${te("pf-undo",ce("back",16)+"撤销","secondary",!t)}
        ${te("pf-next","下一位"+ce("arrow",17),"primary",!e.players.some(ti))}</div>
      ${te("pf-reset","重新摆桌","inline")}
    </main></div>`}function yf(e,t){let r=e.players[t];return`<div class="sheet cipher">
    <div class="minor-heading">实体桌 · ${t+1} 号位</div><h2 id="dialog-title">公开标记</h2>
    <form id="seat-name"><input class="field" name="nickname" value="${Ee(r.name)}" maxlength="10" aria-label="席位称呼" required><button type="submit" class="secondary">改名</button></form>
    <p class="row-title">状态</p><div class="manual-row">${["在场","受伤","出局"].map((i,n)=>{let a=["active","hurt","out"][n];return te("pf-state",i,r.status===a?"chosen":"",!1,`data-value="${a}" aria-pressed="${r.status===a}"`)}).join("")}</div>
    <p class="row-title">已公开的底牌</p><div class="manual-row">${r.up.map((i,n)=>te("pf-face","ABC"[n]+(i?" · 明":" · 暗"),i?"chosen":"",!1,`data-value="${n}" aria-pressed="${i}"`)).join("")}</div>
    ${ti(r)?`<p class="row-title">枪牌指向 · 剩余 ${Kc(e)}</p><div class="manual-row">${e.players.map((i,n)=>n===t||!ti(i)?"":te("pf-to",Ee(i.name),r.to===n?"chosen":"",r.to===null&&!Kc(e),`data-value="${n}" aria-pressed="${r.to===n}"`)).join("")}${r.to!=null?te("pf-to","归还","",!1,'data-value="-1"'):""}</div>
    ${e.actor!==t?te("pf-coffee",e.coffee===t?"取消咖啡标记":"咖啡 · 下回合接手","secondary"):""}
    ${te("pf-give","设为当前行动者","secondary",e.actor===t)}`:""}
    ${te("close","完成","primary")}</div>`}function f2(){return`<div class="sheet library cipher">
    <div class="minor-heading">Good Cop Bad Cop · 实体桌参考</div>
    <h2 id="dialog-title">装备速查</h2>
    <p>早期基础版 16 张，按手中卡面和人数标识使用。雾港联机也有 16 种，牌表和时机不同。</p>
    <div class="catalog-filter"><input id="find-item" class="field" type="search" placeholder="搜牌名、用途或效果" autocomplete="off" aria-label="搜索实体装备">
    <div class="lookup-meta"><span>点牌名看用法</span><output id="match-count" for="find-item">16 / 16</output></div></div>
    <div class="equipment-index">${gf.map(([e,t,r,i])=>`
      <details data-item="${Ee(t)}"><summary><strong>${e}</strong><small>${t}</small><span>${r}</span>${ce("down",15)}</summary>
        <p>${i}</p>
        ${vf[t]?'<p class="edition-note">'+vf[t]+"</p>":""}
        <a class="issuer" href="${c2(t)}" target="_blank" rel="noreferrer noopener">查阅发行方说明 ${ce("right",14)}</a></details>`).join("")}
      <p class="no-hits" hidden>基础清单未找到匹配项，请核对版本或尝试英文名。</p>
    </div>
    <footer>资料来源 ${l2.map(([e,t])=>`<a href="${t}" target="_blank" rel="noreferrer noopener">${e}</a>`).join("")}</footer></div>`}function p2({canOpen:e,reveal:t,conceal:r,target:i=document,windowTarget:n=window}){let a=null,s=null,o=l=>{if(!a||l?.pointerId!=null&&a.pointer!==l.pointerId)return;let c=a;a=null,clearTimeout(c.delay),c.button.classList.remove("peeking"),c.open&&(s=c.button,r())};i.addEventListener("pointerdown",l=>{if(s=null,a){o();return}let c=l.target.closest("button.private-action");if(!c||!l.isPrimary||l.button!==0||c.disabled)return;let h=e();if(!h)return;let p={button:c,deal:h,pointer:l.pointerId,x:l.clientX,y:l.clientY,open:!1};a=p,c.classList.add("peeking"),p.delay=setTimeout(()=>{if(a!==p||!c.isConnected||e()!==h)return o();p.open=!0,t()},420)},!0),i.addEventListener("pointermove",l=>{a?.pointer===l.pointerId&&!a.open&&Math.hypot(l.clientX-a.x,l.clientY-a.y)>9&&o()},{capture:!0,passive:!0});for(let l of["pointerup","pointercancel"])i.addEventListener(l,o,!0);return i.addEventListener("visibilitychange",()=>{i.hidden&&o()}),n.addEventListener("pagehide",()=>o()),n.addEventListener("blur",()=>o()),i.documentElement.addEventListener("pointerleave",o),i.addEventListener("contextmenu",l=>{(a||l.target.closest("button.private-action"))&&l.preventDefault()}),i.addEventListener("click",l=>{s&&l.detail!==0&&(l.preventDefault(),l.stopImmediatePropagation()),s=null},!0),o}function m2({hide:e,hasDraft:t=()=>!1,timeout:r=3e4,target:i=document,win:n=window,channelFactory:a=s=>new BroadcastChannel(s)}){let s,o=!1,l=0,c=0,h=()=>{!o&&!t()||(p(),e())};function p(){o=!1,clearTimeout(l),l=0}function f(){clearTimeout(l),o&&(l=setTimeout(h,r))}function x(){if(i.hidden)return;let g=Date.now();if(!(g-c<280)){c=g;try{s?.postMessage("focus")}catch{}}}function v(){if(!s){try{s=a("roundtable-cover"),s.onmessage=g=>{g.data==="focus"&&h()}}catch{}x()}}return i.addEventListener("visibilitychange",()=>{i.hidden?h():x()}),i.addEventListener("pointerdown",()=>{f(),x()},{capture:!0,passive:!0}),i.addEventListener("keydown",()=>{f(),x()},!0),i.addEventListener("scroll",f,{capture:!0,passive:!0}),n.addEventListener("blur",h),n.addEventListener("focus",x),n.addEventListener("pagehide",()=>{h(),s?.close(),s=null}),n.addEventListener("pageshow",v),v(),{arm(){o||(o=!0,i.hidden?h():f())},disarm:p}}var GS=["任务卷轴","成功水晶","失败水晶","同意票","反对票","指向标记","装备箱","王冠","票箱","发言灯"],$S=["卷轴上的数字是这一轮需要的远征人数。","远征成功，桌上留下一枚青色水晶。","远征失败，桌上留下一枚红色水晶。","支持队长提出的队伍。同意票过半才通过。","不同意队伍时投出。票数平分也不会通过。","只记录公开指向。还没有提交的目标不会被别人看见。","雾港中每人保留一件装备。","终局揭晓胜负，点击任何角色可看个人回顾。","在卧底局中选出怀疑的对象，最高票并列则重投。","轮到你时，给出一句不直接说出词语的描述。"],Us=[{label:"棋子",theme:"avalon",items:yi.map((e,t)=>["guest"+t,e,"棋子跟随头像，不透露你的身份。"])},{label:"王庭",theme:"avalon",items:Object.values(si).map(e=>[e.key,e.name,e.goal])},{label:"面具",theme:"undercover",items:da.map(([e],t)=>["mask"+t,e+"面具","三款游戏通用的玩家外观，与身份无关。"])},{label:"雾港",theme:"cipher",items:[["chief","探长","忠警首领。找出主谋，争取同伴信任。"],["boss","主谋","黑警首领。隐藏身份，找出探长。"],["officer","忠警","查出主谋，保护探长。"],["insider","黑警","保护主谋，让探长出局。"],["double","双面人","同时持有两张首领牌的玩家独自获胜。"]]},{label:"装备",theme:"cipher",items:Ts.map(({id:e,title:t,when:r,effect:i})=>[e,t,r+" · "+i])},{label:"任务",theme:"avalon",items:Po.map((e,t)=>[e,GS[t],$S[t]])}];function WS(e,t,r,i){let n=si[r];if(n)return{caption:n.signature,art:`<div class="folio-painting">${cf(n,i+"原画")}</div>
      <div class="binding">${uf(n)}</div>`};if(e===0||e===2||e===3){let a=e===0?yr(t):e===2?Og(t):Ps("cipher",{roleKey:r});return{caption:e===0?Qm[t]:e===2?da[t][1]:Ni[r][1],art:`<div class="folio-plate" role="img" aria-label="${i}原画">${a}</div>
        <div class="binding">${ce("star",21)}</div>`}}return null}function g2(e,t,r,i,n=!0){let a=Us[e],s=a.items,[o,l,c]=s[t],h=hs(e,t),p=si[o],f=WS(e,t,o,l),x=!!f&&n,v=(g,m,u,_)=>te("pickModel",u,_,!1,'data-i="'+g+'" aria-label="'+m+'"');return`<div class="collection chapter-${e} ${a.theme} ${f?"royal-archive":""} ${x?"compare":""}" data-token="${o}">
    <div class="cab-title">${ce("pawn",20)}模型馆 <small>${Us.reduce((g,m)=>g+m.items.length,0)} 件</small></div>
    <div class="cab-sections">${Us.map(({label:g},m)=>te("section",g,"",!1,'data-i="'+m+'" aria-pressed="'+(m===e)+'"')).join("")}</div>
    ${f?`<div class="pair-mode">
      ${te("compare","立体与原画","",!1,'data-i="1" aria-pressed="'+x+'"')}
      ${te("compare","只看棋子","",!1,'data-i="0" aria-pressed="'+!x+'"')}</div>`:""}
    <div class="turntable">
      ${v((t+s.length-1)%s.length,"上一件",ce("back",18),"tool prev")}
      <div class="orb"></div>
      ${x?f.art:""}
      <div class="folio-figure">${br(o,"spin")}</div>
      ${v((t+1)%s.length,"下一件",ce("arrow",18),"tool next")}
    </div>
    <div class="cab-heading" aria-live="polite" aria-atomic="true">${p?`<span class="royal-team ${p.side}">${p.side==="good"?"好人":"邪恶"}</span>`:""}<h2 id="dialog-title">${l}</h2><small>${t+1} / ${s.length}</small></div>
    <p>${f?`<strong>${f.caption}</strong> <span>${c}</span>`:c}</p>
    <div class="cab-controls">
      ${i?"":te("spinPiece",ce("pivot",18)+"<span>自动旋转</span>","inline",!1,'aria-pressed="false"')}
      ${te("homePiece",ce("replay",17)+"回正","inline")}
      ${h>=0?te("adopt",h===r?"已选用":"选作头像和棋子","inline adopt",h===r,'data-i="'+h+'"'):""}
    </div>
    <div class="drawers" aria-label="选择模型">${s.map(([g,m],u)=>te("pickModel",'<img src="./art/pieces/'+g+'.webp" alt="">'+(f?"<span>"+(e===2?da[u][0]:m)+"</span>":""),"model-chip",!1,'aria-label="'+m+'" title="'+m+'" data-i="'+u+'" aria-pressed="'+(u===t)+'"')).join("")}</div>
    <small class="cab-help">${x?"左侧原画 · 右侧可拖动旋转":"拖动模型旋转 · 左右切换"}</small>
  </div>`}function v2(e,t,r){let i=e?.game,n=i?.roleReveals?.[r];if(e?.status!=="settled"||!n)return"";let a=n.playerId,s=e.players.find(y=>y.id===a),o=e.settings.gameType,l=n.role||_r[n.alignment],c=i.winner===n.alignment,h=[],p="";if(o==="avalon"){let y=i.voteResults.filter(S=>S.teamIds.includes(a)),M=y.filter(S=>S.approved).length;i.voteResults.length&&h.push(y.length?"曾在 "+y.length+" 次提名中入选，其中 "+M+" 次通过。":"这局没有入选过参与投票的队伍。");let b=i.voteResults.flatMap(S=>S.choices||[]).filter(S=>S.playerId===a);b.length?h.push("公开投票中，同意 "+b.filter(S=>S.approved).length+" 次，反对 "+b.filter(S=>!S.approved).length+" 次。"):i.voteResults.length&&h.push("本局采用隐藏投票，只公布总票数。"),i.voteResults.length||h.push("本局在首次投票前结束。")}else if(o==="undercover"){let y=n.alignment==="undercover"?i.wordReveal.undercoverWord:i.wordReveal.civilianWord,M=i.eliminated.find(S=>S.playerId===a),b=i.voteResults.reduce((S,E)=>S+(E.tally.find(T=>T.playerId===a)?.count||0),0);h.push("暗号「"+y+"」 · "+(M?"第 "+M.round+" 轮出局":"留在了最后")+"。"),h.push("全局收到 "+b+" 票，含平票后的重投。")}else{p='<div class="file-row">'+i.seats.find(b=>b.id===a).face.map((b,S)=>Ma(b,S,!0)).join("")+"</div>";let M=i.events.filter(b=>b.by===a||b.target===a).slice(-3);for(let b of M)h.push("第 "+b.turn+" 回合 · "+b.text);M.length||h.push("本局没有相关的公开行动记录。")}let f=t.filter(y=>y.playerId===a).at(-1),x=i.roleReveals.length,v=(y,M,b)=>te("curtain",ce(b,19),"tool",!1,'aria-label="'+M+'" data-i="'+(r+y+x)%x+'"'),g=o==="avalon",m=g&&n.alignment==="evil",u=o==="undercover"?"":_r[n.alignment]+"阵营",_=g?u:`${r+1} 号 · ${Ee(s.nickname)}${u?" · "+u:""}`,d=`<div class="turn-page">${v(-1,"上一位","back")}
    ${g?`<b>${Ee(s.nickname)}</b>`:""}<span>${r+1} / ${x}</span>
    ${v(1,"下一位","arrow")}</div>`;return o==="undercover"?`<div class="sheet recap undercover word-recap">
      <div class="recap-person">${yr(s.avatar)}<div><small>${_}</small><h2 id="dialog-title">${Ee(l)} · ${c?"获胜":"落败"}</h2></div></div>
      <div class="role-copy">${h.map(y=>"<p>"+Ee(y)+"</p>").join("")}${f?"<blockquote>“"+Ee(f.text)+"”</blockquote>":""}</div>
      ${d}${te("close","回到结算","secondary")}
    </div>`:`<div class="sheet secret faceup recap ${o} ${c?"winner":""}${m?" enemy":""}" data-seat="${r}">
    <div class="role-window">
      ${hf(o,n,r)}<div class="role-overlay"></div><span class="foil"></span>
      <span class="confidential">${ce(c?"crown":"book",15)}${c?"获胜":"个人回顾"}</span>
      <div class="role-live"><span class="affiliation">${_}</span>
        <h2 id="dialog-title">${Ee(l)}</h2></div>
    </div>
    ${g?d:""}
    <div class="role-copy">${p}${h.map(y=>"<p>"+Ee(y)+"</p>").join("")}
      ${f?"<blockquote>“"+Ee(f.text)+"”</blockquote>":""}</div>
    ${g?"":d}
    ${te("close","回到结算","secondary")}
  </div>`}function ks(e){let t=e?.game;if(!t||e.status!=="playing")return null;let r=e.settings.gameType;if(r==="avalon"){let n=Array.from({length:5},(a,s)=>{let o=t.missionResults[s];return o?o.success?"win":"loss":t.round===s+1?"active":"dark"});return{id:r,beads:n,caption:"远征记录 · 青灯成功，红灯失败，金灯是本轮。"}}if(r==="undercover"){let n=e.players.map(a=>t.aliveIds.includes(a.id)?t.phase==="speaking"&&t.currentSpeakerId===a.id?"active":"win":"dark");return{id:r,beads:n,caption:"每盏灯代表一个座位。金灯正在发言，暗灯已出局。"}}let i=Array.from({length:t.capacity},(n,a)=>a<t.supply?"active":"dark");return{id:r,beads:i,caption:"亮灯表示公池里剩余的枪牌。"}}function x2(e,t,r){let i=t.length,n=Math.min(.335,1.38/Math.max(i-1,1));e.save();for(let a=0;a<i;a++){let s=(a-(i-1)/2)*n,o=320+199*Math.sin(s),l=346+77*Math.cos(s),c=t[a],h={active:"#ffe19a",dark:"#2f2735",win:"#77ffdc",loss:"#ff5e54"}[c],p=c==="active";if(c!=="dark"){let x=p?31+5*Math.sin(r*2.1):22,v=e.createRadialGradient(o,l,0,o,l,x);v.addColorStop(0,h+"ee"),v.addColorStop(1,h+"00"),e.fillStyle=v,e.fillRect(o-x,l-x,x*2,x*2)}e.save(),e.translate(o,l),e.rotate(Math.PI*.25),e.fillStyle="#160e17",e.fillRect(-12,-12,24,24),e.lineWidth=1.5,e.strokeStyle=c==="dark"?"#998478":"#ffebbd",e.strokeRect(-12,-12,24,24),e.fillStyle=h;let f=p?9:7;e.fillRect(-f,-f,f*2,f*2),e.restore()}e.restore()}function bf(e,t,r,i){e.beginPath(),e.arc(t,r,i,0,at)}function xn(e,t,r,i,n,a=.7){let s=e.createRadialGradient(t,r,0,t,r,i);s.addColorStop(0,n),s.addColorStop(.38,n+"80"),s.addColorStop(1,n+"00"),e.globalAlpha=a,e.fillStyle=s,e.fillRect(t-i,r-i,i*2,i*2),e.globalAlpha=1}function Mf(e,t,r,i,n){e.fillStyle=n,e.beginPath(),e.moveTo(t,r-i),e.lineTo(t+i*.19,r-i*.17),e.lineTo(t+i*.83,r),e.lineTo(t+i*.18,r+i*.17),e.lineTo(t,r+i),e.lineTo(t-i*.17,r+i*.18),e.lineTo(t-i*.87,r),e.lineTo(t-i*.17,r-i*.15),e.closePath(),e.fill()}function y2(e,t){let r=Vn[t],{light:i,sky:n}=r,a=t==="avalon",s=t==="undercover",o=a?244:s?383:276,l=a?147:s?145:168,c=a?90:s?96:121;e.save(),xn(e,ar/2,255,292,n,.38),xn(e,o,l,183,n,.68),e.globalAlpha=1;let h=e.createLinearGradient(0,l-c,0,l+c);if(h.addColorStop(0,s?"#fff7dd":a?"#ffe690":"#ffb585"),h.addColorStop(.42,i),h.addColorStop(1,n),bf(e,o,l,c),e.fillStyle=h,e.fill(),e.save(),e.clip(),a){bf(e,o+14,l-11,c*.92);let f=e.createRadialGradient(o+14,l-16,0,o+10,l-8,c);f.addColorStop(0,"#2a2333"),f.addColorStop(.8,"#603326"),f.addColorStop(1,"#ba6d32"),e.fillStyle=f,e.fill()}else if(s){let f=zn(385);for(let x=0;x<19;x++)e.fillStyle=x%2===0?"#1e9fa31a":"#fdf5c143",bf(e,o+(f()-.5)*182,l+(f()-.5)*180,2+f()*27),e.fill()}else{e.fillStyle="#9d233568";for(let f=0;f<17;f++)e.fillRect(o-c,l-42+f*10,2*c,1+f*.38)}e.restore();for(let f=0;f<3;f++){e.beginPath();let x=c+9+f*(f===1?7:19);e.arc(o,l,x,-Math.PI*.99,-Math.PI*.08),e.strokeStyle=i+(f===0?"ca":"80"),e.setLineDash(f===2?[2,7]:[]),e.lineWidth=f===2?2:1,e.stroke()}e.setLineDash([]);let p=zn(781);for(let f=0;f<68;f++){let x=p()*at,v=136+p()*127,g=320+v*Math.cos(x),m=246+v*Math.sin(x)*.83;e.globalAlpha=.37+p()*.6,Mf(e,g,m,f%9===0?6:p()*2.4,i)}e.globalAlpha=1,e.strokeStyle=i+"61",e.beginPath(),e.ellipse(320,373,260,95,0,0,at),e.stroke(),e.setLineDash([4,9]),e.beginPath(),e.ellipse(320,373,269,100,0,0,at),e.stroke(),e.restore()}function b2(e,t,r,i){if(!i)return;let n=t.id,a=Vn[n];e.save(),e.clearRect(0,0,ar,Br),e.drawImage(i,0,0,ar,Br),e.globalCompositeOperation="source-atop";let s=e.createLinearGradient(0,95,0,485);s.addColorStop(0,a.light+"18"),s.addColorStop(.47,a.dark+"18"),s.addColorStop(.82,"#14172530"),s.addColorStop(1,"#090b2155"),e.fillStyle=s,e.fillRect(0,0,ar,Br);let o=e.createLinearGradient(60,280,570,280);o.addColorStop(0,a.sky+"1d"),o.addColorStop(.48,"#1d183000"),o.addColorStop(.85,"#05091b36"),o.addColorStop(1,a.light+"1e"),e.fillStyle=o,e.fillRect(0,0,ar,Br),e.globalCompositeOperation="screen";for(let l of t.glows){let[c,h,p]=Ls(l.at,r);if(p<-10&&l.at[1]<145)continue;let f="#"+l.color.toString(16).padStart(6,"0");xn(e,c,h,l.r*1.46,f,l.strength*.78)}xn(e,178,235,146,a.sky,.14),xn(e,336,440,90,a.light,.16),e.restore()}function jS(e,t,r,i){let[n,a]=Ls(t.at,r),s=t.length*1.17;e.save(),e.translate(n,a),e.beginPath();let o=l=>3.7*Math.sin(l*.73-i*4)*l/14+l*.43;for(let l=0;l<2;l++)for(let c=0;c<=14;c++){let h=l?14-c:c;e.lineTo(s*h/14,o(h)+(l?(1-h/17)*14:0))}e.closePath(),e.fillStyle=t.color,e.fill(),e.lineWidth=1,e.strokeStyle="#ffdc8f",e.stroke(),e.restore()}function qS(e,t,r,i){let[n,a,s]=Ls(t.at,r);if(s<-22||r[0]<.06)return;let o=-.46+Math.sin(i*.61)*.42;e.save(),e.translate(n,a),e.rotate(o),e.globalCompositeOperation="screen";let l=e.createLinearGradient(0,0,235,0);l.addColorStop(0,"#ffe2aadd"),l.addColorStop(.27,"#ffb38d59"),l.addColorStop(1,"#ff876900"),e.fillStyle=l,e.beginPath(),e.moveTo(0,-4),e.lineTo(232,-44),e.lineTo(232,46),e.lineTo(0,4),e.fill(),xn(e,0,0,19,"#fff7d8",1),e.restore()}function XS(e,t,r,i,n){e.beginPath(),e.moveTo(t-i,r+n),e.quadraticCurveTo(t-i*.6,r-3,t,r),e.quadraticCurveTo(t+i*.45,r-3,t+i,r+n*.83),e.lineWidth=2,e.strokeStyle="#34242a",e.stroke()}var _2=(()=>{let e=zn(5917);return Array.from({length:64},()=>[e(),e(),e()])})();function M2(e,t,r,i,n=0){let{light:a,sky:s}=Vn[t.id];e.save();for(let x of t.flags)jS(e,x,r,i);for(let x of t.accents)if(x.type==="beacon"&&qS(e,x,r,i),x.type==="birds")for(let v=0;v<x.count;v++){let g=(v*13+i*23)%390;e.globalAlpha=Si(Math.min(g,390-g),45),XS(e,119+g,131-v*8+20*Math.sin(g*.025+v*.22),5+v*.7,Math.sin(v+i*6)*4),e.globalAlpha=1}let o=t.id==="cipher",l=t.id==="undercover";for(let x=0;x<_2.length;x++){let[v,g,m]=_2[x],u=(g*414+(o?i*210*(.7+m):-i*(13+12*m))%414+414)%414,_=76+v*484+(o?-u*.093:Math.sin(g*29+i*.86)*18),d=Math.sin(u/414*Math.PI);e.globalAlpha=d*(.3+.55*m),o?(e.fillStyle="#ffcbb951",e.beginPath(),e.moveTo(_,u),e.lineTo(_+1.35,u-15*m),e.lineTo(_+1.5,u-10*m),e.fill()):l&&x%9===0?(xn(e,_,u,18,"#ffb84c",d*.7),e.globalAlpha=d,e.fillStyle="#ffca73",e.fillRect(_-2.7,u-4,5.4,8)):Mf(e,_,u,1.6+m*2.3,a)}e.globalAlpha=1;let c=i*.65,h=ar/2+227*Math.cos(c),p=Cc+227*r[3]*Math.sin(c),f=Si(Math.sin(c),.32);f>0&&(e.globalCompositeOperation="screen",xn(e,h,p,31,s,.7*f),e.globalAlpha=f,Mf(e,h,p,11,"#fffad9"),e.globalAlpha=1),n&&(e.globalCompositeOperation="screen",e.strokeStyle=a,e.globalAlpha=n*.79,e.lineWidth=2,e.beginPath(),e.ellipse(320,375,214+83*(1-n),86+36*(1-n),0,0,at),e.stroke(),xn(e,320,273,220,s,n*.38)),e.restore()}var Jc=(e,t,r)=>Math.min(r,Math.max(t,e)),Qc=(e=ar,t=Br)=>{let r=document.createElement("canvas");return r.width=e,r.height=t,r};function S2(){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=new Map,r=new WeakMap,i=wc(2250),n=[],a=1,s=0,o=0,l=!0,c,h,p,f,x=!1,v=!1,g=null,m=wg(d,e),u=()=>document.hidden||!n.length;function _(){c=null;for(let D of t.values())D.key="";T()}function d(D,O,V,X){let Q;if(c===void 0){c=null;try{c=Mg(Qc(),_)}catch{c=null}}try{Q=c?.(D,O,V,X)}catch{c=null}return Q||(h||=Sg(Qc(),.86),Q=h(D,O,V,X)),Q}function y(D){let O=Rc(D.yaw,D.pitch),V=d(D.model,O);b2(D.island.getContext("2d"),D.model,O,V),D.camera=O,D.key=D.yaw+"_"+D.pitch}function M(D,O=!1){let V=O?"cover-"+D:D;if(t.has(V))return t.get(V);let X=Vn[D],Q={id:D,theme:X,model:vc(D),key:"",sky:Qc(),island:Qc(),yaw:X.yaw,pitch:X.pitch,goal:X.yaw,target:X.pitch,rate:0,pulse:-2e3};return y2(Q.sky.getContext("2d"),D),t.set(V,Q),Q}function b(D,O){let V=D.getBoundingClientRect(),X=Math.min(2,Math.max(devicePixelRatio||1,1.33)),Q=Jc(Math.ceil(Math.min(D.clientWidth||V.width,(D.clientHeight||V.height)*ar/Br)*X),156,ar);D.width!==Q&&(D.width=Q,D.height=Math.round(Br*Q/ar)),O.ctx.setTransform(D.width/ar,0,0,D.height/Br,0,0)}function S(D,O,V){let{state:X,canvas:Q,ctx:ae}=D,de=i.read()/1e3,q=p?.s!==X;v&&D.zoom&&q&&!e.matches&&(X.goal+=V*.28),q&&Math.abs(X.rate)>.008&&(X.goal+=X.rate*V,X.rate*=Math.exp(-5*V));let ee=X.goal-X.yaw,re=X.target-X.pitch,he=e.matches||!q?1:1-Math.exp(-13*V);X.yaw+=Math.abs(ee)<5e-4?ee:ee*he,X.pitch+=Math.abs(re)<5e-4?re:re*he,X.key!==X.yaw+"_"+X.pitch&&y(X),ae.clearRect(0,0,ar,Br),ae.drawImage(X.sky,0,0),ae.drawImage(X.island,0,0);let ne=Math.max(0,1-(O-X.pulse)/1e3);M2(ae,X.model,X.camera,e.matches?2.25:de,e.matches?0:ne),g?.id===X.id&&x2(ae,g.beads,e.matches?0:de),Q.classList.add("painted")}function E(D){if(s=0,u()){i.pause();return}let V=!!p||v||n.some(({state:q})=>Math.abs(q.goal-q.yaw)>.002)?x?38:17:1e3/(x?16:30);if(!l&&D-o<V-2){s=requestAnimationFrame(E);return}let X=performance.now(),Q=Jc(o?(D-o)/1e3:.016,.001,.12);o=D,e.matches||i.advance(D);let ae=!1;for(let q of n)if(q.canvas.isConnected)try{S(q,D,Q),ae=!0}catch{q.canvas.classList.remove("painted")}l=!1;let de=performance.now()-X;a=.87*a+.13*de,a>15&&(x=!0),a<5&&(x=!1),!e.matches&&ae?s=requestAnimationFrame(E):i.pause()}function T(){!u()&&!s&&(s=requestAnimationFrame(E))}function w(){let D=document.querySelector("dialog[open]"),O=D||document;if(i.focus(!!D)&&(o=0,D))for(let{state:X,canvas:Q}of n)X.goal=X.yaw,X.target=X.pitch,X.rate=0,Q.classList.remove("held");m.sync(O,!!D);let V=Array.from(O.querySelectorAll("canvas[data-realm]")).filter(X=>X.getClientRects().length);V.some(X=>X.closest(".observatory"))||(v=!1),p&&!V.includes(p.canvas)&&(p=null),n=V.map(X=>{let Q=r.get(X);return Q||(Q={canvas:X,state:M(X.dataset.realm,!!X.closest(".exhibit")),ctx:X.getContext("2d"),zoom:!!X.closest(".observatory")},r.set(X,Q)),b(X,Q),Q}),l=!0,n.length?n.some(X=>!X.state.camera||!X.canvas.classList.contains("painted"))&&!document.hidden?(s&&cancelAnimationFrame(s),E(performance.now())):T():(cancelAnimationFrame(s),s=0,o=0,i.pause())}let C=D=>n.find(O=>O.zoom&&O.state.id===D)?.state||M(D);function R(D,O){let V=C(D);V.goal+=O,V.rate=0,V.pulse=performance.now(),l=!0,T()}function A(D){let O=C(D),V=Math.round((O.goal-O.theme.yaw)/(2*Math.PI));O.goal=O.theme.yaw+V*2*Math.PI,O.target=O.theme.pitch,O.rate=0,l=!0,T()}function L(D){return v=D&&!e.matches,T(),v}function U(D){let O=t.get(D);!O||e.matches||(O.pulse=performance.now(),T())}function I(D){if(!p||D.pointerId!==p.pointer)return;let{s:O,canvas:V,drag:X,velocity:Q}=p;p=null,X&&D.type==="pointerup"&&(f={button:V.closest("button")||V,time:performance.now()},O.rate=e.matches?0:Jc(Q,-3.8,3.8)),V.classList.remove("held"),V.hasPointerCapture(D.pointerId)&&V.releasePointerCapture(D.pointerId),l=!0,T()}document.addEventListener("pointerdown",D=>{if(f=null,D.button!==0||!D.isPrimary||p)return;let O=D.target.closest("canvas[data-realm]"),V=r.get(O);if(!V)return;let X=V.state,Q=O.getBoundingClientRect();p={canvas:O,s:X,pointer:D.pointerId,x:D.clientX,y:D.clientY,yaw:X.yaw,pitch:X.pitch,last:D.clientX,at:performance.now(),drag:!1,velocity:0,width:Math.max(100,Q.width)},X.rate=0,X.goal=X.yaw,X.pulse=performance.now(),T()}),document.addEventListener("pointermove",D=>{let O=p;if(O&&D.pointerId===O.pointer){let V=D.clientX-O.x,X=D.clientY-O.y;if(!O.drag&&Math.abs(V)<6)return;if(!O.canvas.isConnected||!O.canvas.getClientRects().length){p=null;return}if(!O.drag){O.drag=!0;try{O.canvas.setPointerCapture(D.pointerId)}catch{p=null;return}O.canvas.classList.add("held")}let Q=performance.now();O.velocity=(D.clientX-O.last)*4200/(O.width*Math.max(8,Q-O.at)),O.last=D.clientX,O.at=Q,O.s.goal=O.yaw+V*4.2/O.width,O.s.target=Jc(O.pitch+X*.55/O.width,.18,.56),l=!0,T();return}},{passive:!0}),document.addEventListener("pointerup",I),document.addEventListener("pointercancel",I),document.addEventListener("lostpointercapture",I),document.addEventListener("click",D=>{f&&performance.now()-f.time<550&&f.button.contains(D.target)&&D.detail!==0&&(D.preventDefault(),D.stopImmediatePropagation()),f=null},!0),document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(s),s=o=0,i.pause(),p?.canvas.classList.remove("held"),p=null):w()}),e.addEventListener?.("change",()=>{e.matches&&(v=!1),w()}),window.addEventListener("resize",w,{passive:!0});function F(D){g=ks(D)}return{sync:w,spin:R,reset:A,auto:L,pulse:U,score:F,pieces:m}}function w2(e,t){let r=e?.room.game,i=t?.room.game;if(!r||!i||r.gameId!==i.gameId||t.room.status!=="playing")return{};if(i.gameType==="avalon"&&i.missionResults.length>r.missionResults.length)return{seal:i.missionResults.length};if(i.gameType==="undercover"&&i.phase==="vote"&&i.ballot>1&&r.phase!=="vote")return{runoff:!0};if(r.phaseId!==i.phaseId||r.phase!==i.phase)return{};let n={vote:"voted",mission:"missionSubmitted",speech:"speechDone",speaking:"speechDone",discussion:"speechDone"}[i.phase];return n&&!e.privateView?.[n]&&t.privateView?.[n]?{received:!0}:{}}function T2(e,t,r){if(!e||!t||e.gameId!==t.gameId||t.phaseId===e.phaseId||t.seats?.find(a=>a.id===r)?.out)return"";let i=t.duel,n=e.duel;if(i)return!n||n.to!==i.to?"duel":"";if(t.phase==="keep"||t.phase==="disclose")return t.keeperId===r?"phase":"";if(t.phase==="discussion")return t.actorId===r?"send":"phase";if(t.phase==="turn"&&t.actorId===r&&(t.actorId!==e.actorId||e.phase==="brief"||n))return"phase";if(n){let a=t.events||[],s=a[a.length-1]?.code;return["vouch","witness","withdraw"].includes(s)?"rescue":"dim"}return t.phase==="aim"?t.actorId===r?"send":"":t.phase==="turn"&&(e.actorId!==t.actorId||e.phase==="discussion")&&e.actorId===r?"send":""}function Sf(e,t){return e==="inspect"||e==="gear"&&t?.item==="lens"?"find":e==="gear"&&t?.item==="polygraph"?"notes":e==="draw"?"equipment":e==="keep"?"kept":""}function E2(e,t,r){if(!t||!r||t.gameId!==r.gameId||t.phase===r.phase)return"";let i={selectTeam:"组队已确认",finishSpeech:"发言完毕",speechDone:"发言完毕",vote:"你已投票",mission:"任务牌已提交",showFile:"已公开底牌",lock:"档案已确认",keep:"装备已保留"}[e],n={speech:"开始讨论",vote:"开始投票",speaking:"下一位发言",vote_result:"查看投票结果",round_result:"查看揭晓",mission:"执行任务",mission_result:"查看任务结果",turn:"继续行动",aim:"确认指向",settlement:"查看结果"}[r.phase];return i&&n?i+" · "+n:""}function A2(e,t){return e.privateView.notes.find(r=>r.targetId===t.targetId&&r.slot===t.slot)}function C2(e,t){return!e?.hand||!t?.hand?!1:!!e.actions?.keep==!!t.actions?.keep&&!!e.actions?.gear==!!t.actions?.gear&&e.hand.length===t.hand.length&&e.hand.every((r,i)=>r.id===t.hand[i].id)}var ZS={avalon:"王庭已点亮烽火，谁值得托付下一次远征？",undercover:"月色隐去面孔，只有言语会留下痕迹。",cipher:"灯塔扫过雾港。今晚，谁会替你作证？"};function Fo(e,t,r,i="",n=t,a=0){if(n)return`<div class="observatory scene-look ${e}" data-id="${e}">
    <h2 id="dialog-title">${Et[e].name}${a?" · "+a+" 人":""}</h2>
    <div class="preview-port"><div class="scene-preview complete-board" data-ensemble="${e}"></div></div>
    <div class="preview-bar"><small>拖动空地调整视角</small>${te("close",t?"回到桌面":"返回开桌设置","secondary")}</div>
  </div>`;let s=(o,l,c)=>te("rotate",ce(l,19),"tool rotate-world",!1,'aria-label="'+o+'" data-dir="'+c+'"');return`<div class="observatory ${e}" data-id="${e}">
    ${t||a?`<div class="exhibit-tabs">${te("showTable","对局场景","inline",!1,'aria-pressed="'+n+'"')}${te("showIsland","场景模型","inline",!1,'aria-pressed="'+!n+'"')}</div>`:`<div class="small-type">${Et[e].name}</div>`}
    <h2 id="dialog-title">${Vn[e].title}${n&&a?" · "+a+" 人桌":""}</h2>
    <div class="globe"><div class="plinth-shadow"></div>${k1(e)}</div>
    <div class="orbit-controls">
    ${s("向左转动场景","back","-1")}
    ${r?"":te("autoOrbit",ce("pivot",18)+"<span>自动旋转</span>","inline auto-orbit",!1,'aria-pressed="false"')}
    ${s("向右转动场景","arrow","1")}
    ${s("恢复默认视角","replay","0")}
    </div>
    <small>左右拖动或用方向键转动</small>
    <p class="${i?"legend":""}">${i||ZS[e]}</p>
    ${te("close",t?"回到桌面":"返回开桌设置","secondary")}
  </div>`}var R2=e=>Math.max(-1,Math.min(1,e));function L2(e){let t,r,i=0,n=0,a=0,s=0,o=0,l=0,c=0,h=!1;function p(){if(t)for(let m of["--rx","--ry","--mx","--my","--gloss"])t.style.removeProperty(m);cancelAnimationFrame(r),r=0,s=o=l=c=n=a=0,t=null}function f(m){if(r=0,!t?.isConnected||document.hidden||e.matches)return p();let u=Math.max(.002,Math.min(.032,(m-i)/1e3));i=m;for(let _=0;_<2;_++){let d=u*.5;l+=(290*(n-s)-27*l)*d,c+=(290*(a-o)-27*c)*d,s+=l*d,o+=c*d}t.style.setProperty("--mx",50+50*s+"%"),t.style.setProperty("--my",50+50*o+"%"),t.style.setProperty("--rx",-o*4.2+"deg"),t.style.setProperty("--ry",s*6.4+"deg"),t.style.setProperty("--gloss",h?".9":"0"),Math.abs(s-n)+Math.abs(o-a)+Math.abs(l)+Math.abs(c)>.005?r=requestAnimationFrame(f):h||p()}function x(m,u,_){m&&m!==t&&(p(),t=m),t&&(h=!!m,n=u,a=_,r||(i=performance.now()-16,r=requestAnimationFrame(f)))}function v(m){if(e.matches||document.hidden||!m.isPrimary)return;let u=m.target.closest(".poster,.role-window,.card-back,.kit-list>div");if(u&&!u.querySelector(".miniature.held,.piece-mesh.held")){let _=u.getBoundingClientRect();x(u,R2(2*(m.clientX-_.left)/_.width-1),R2(2*(m.clientY-_.top)/_.height-1))}else h&&x(null,0,0)}function g(){h&&x(null,0,0)}return document.addEventListener("pointermove",v,{passive:!0}),document.addEventListener("pointerdown",v,{passive:!0}),document.addEventListener("pointerup",m=>{m.pointerType!=="mouse"&&g()}),document.documentElement.addEventListener("pointerleave",g),document.addEventListener("pointercancel",g),document.addEventListener("visibilitychange",p),e.addEventListener?.("change",p),p}var ot=e=>document.querySelector(e),Re=ot("#panel"),Vr=ot("#shell");function YS({target:e}){e?.classList?.contains("portrait-strip")&&e.naturalWidth>0&&(e.classList.add("ready"),e.parentElement?.classList.add("has-art"))}document.addEventListener("load",YS,!0);window.addEventListener("online",()=>{for(let e of document.querySelectorAll(".portrait-strip:not(.ready)"))e.complete&&!e.naturalWidth&&(e.src=e.src)});var U2=location.pathname.replace(/invite-(avalon|undercover|cipher)\.html$/,""),st=N1(ot('meta[name="roundtable-service"]')?.content,()=>localStorage),Ef=st?"rt.wechat.":"rt.",ri=0,wi=null,Hs=null,Bs=0,Oo=!1,Fs=[null],Bo=null,KS=s2(ot("#dust")),Mr=matchMedia("(prefers-reduced-motion: reduce)"),hi=S2(),k2=matchMedia("(max-width:860px)"),Uf=L2(Mr),I2=0,yn=null,eu=null,Af=null,zs=fi("fixedView",!1),ji=null,au=0;function N2(){clearTimeout(au),ji&&(ji=null,le?.room.status==="settled"&&kr())}function kf(){yn?.dispose(),yn=null}function JS(){let e=Re.open&&Re.querySelector(".scene-preview")||null;if(e!==Af&&(eu?.dispose(),eu=null,Af=e,e&&(eu=Id(e,{preview:!0}))),e&&bt){let t=le?nc(le.room,le.me):M0(bt.id,bt.count,Lt.avatar);eu.update(t,{still:Mr.matches})}}function QS(){return Re.open||document.body.classList.contains("chat-open")}function su(e){let t=ot(".play-surface");if(!t)return;let r=le.room.status==="settled"&&!ji;t.classList.toggle("result-page",r);let i=ot(".scene-camera");if(i){i.hidden=r;let o=zs||Mr.matches,l=Mr.matches?"已减少动态效果":o?"开启自动运镜":"固定视角";i.disabled=Mr.matches,i.title=l,i.setAttribute("aria-label",l),i.setAttribute("aria-pressed",String(o))}if(r){kf(),(!_n||!_n.host.isConnected)&&qi();return}let n=ji?"result":ko(le,rt).type,a=!!rt.mode||["team","vote","target"].includes(n),s=[...t.querySelectorAll(".scene-keys .seat")];yn||(yn=Id(t.querySelector(".scenery"),{paused:QS,thunder:a2})),yn.update(nc(le.room,le.me),{restore:e,still:Mr.matches,lock:zs,aiming:a,chosen:S0(le.room,rt,n),interactive:a?s.map((o,l)=>o.tagName==="BUTTON"&&!o.disabled?l:-1).filter(o=>o>=0):null}),(rt.mode||rt.early)&&yn.overview?.()}var _n=null;function ew(){let e=ot(".result-page")&&le?.room.status==="settled",t=e?ot(".parlor .world-stage"):Vr.querySelector(".atlas-host");if(_n&&_n.host!==t&&(_n.dispose(),_n=null),!t)return;_n||(_n=I1(t,()=>Nt("land")));let r=e?le.room.settings.gameType:Fe==="config"?bt?.id:"",i=Re.open&&(Fe!=="config"||!!e);e||t.classList.toggle("in-world",Fe==="config"),_n.update({sky:t.dataset.sky,focus:r,result:!!e,avatar:Lt.avatar,still:Mr.matches},i)}function qi(){cancelAnimationFrame(I2),I2=requestAnimationFrame(()=>{ew(),yn?.refresh();try{JS()}catch{Af?.classList.add("unavailable")}try{hi.sync()}catch{document.body.classList.add("static-worlds")}})}function fi(e,t,r="localStorage"){try{return JSON.parse(window[r].getItem(Ef+e))??t}catch{return t}}function dr(e,t,r="localStorage"){try{t===null?window[r].removeItem(Ef+e):window[r].setItem(Ef+e,JSON.stringify(t))}catch{}}function tw(){return[...crypto.getRandomValues(new Uint8Array(20))].map(e=>e.toString(16).padStart(2,"0")).join("")}function rw(){if(!st)return{nickname:"赤狐",avatar:0};try{for(let e of["seat","preset","paper-open"])sessionStorage.removeItem("rt.night."+e);if(!st.exists()){let e=JSON.parse(localStorage.getItem("rt.night.profile")||"null");if(typeof e?.nickname=="string"&&e.nickname.trim()&&Number.isInteger(e.avatar)&&oi[e.avatar])return{nickname:Array.from(e.nickname.trim()).slice(0,10).join(""),avatar:e.avatar}}}catch{}return Mc()}var Lt=fi("profile",rw());st&&st.exists()&&(ri=fi("revision",0));var Bi=fi("sound",!1),le=null,bt=null,Os=null,Fe="",Go="",ou="",Mn=null,P2,Cf,zo,hr=fi("seat",null,"sessionStorage"),rt={},Rf,wf=!1,Ho=0,Wn=0,$n="012",Hi=null,Wt=null,Vi=[],tu=0,iu,wa,Ta,F2=0,ru=null,nu="",Ns=0,Wi=0,Ea=0,z2=!0,lu="";mf(Bi);var Vs=m2({hide:iw,hasDraft:()=>le?.room.status==="playing"&&Nc(rt)});function iw(){if(Nc(rt)&&ot("#game-area")?.contains(document.activeElement)&&document.activeElement.blur(),["archive","restoreBook","confirmBook","eraseBook"].includes(Fe)){Hs=null,Dt();return}let e=Fe==="revealed";If(),Fe&&["move","notes","find","equipment","assassinate","peek"].includes(Fe)&&Dt(),$n="012",Hi=null,e&&le?.room.status==="playing"&&Be("private",Qr(le,!1)),le?.room.status==="playing"&&Nc(rt)&&(wn(),kr())}function Gt(e){clearTimeout(P2);let t=ot("#alerts");t.replaceChildren(),Re.querySelector(".local-alert")?.remove();let r=Re.open?document.createElement("div"):t;Re.open&&(r.className="local-alert",r.role="status",Re.append(r)),r.textContent=e,P2=setTimeout(()=>{r===t?r.replaceChildren():r.remove()},le&&e.includes(" · ")?1500:3100)}function Dt(){Ta=null,Hs=null,Vs.disarm(),Fe==="move"&&le&&(wn(),kr()),Fe="",wa=null,Re.close(),Re.replaceChildren(),Uf(),qi(),Cf?.isConnected&&Cf.focus({preventScroll:!0})}function Gi(e=0,t=0){if(!Us[e]?.items[t]||le||Wt)return;Wi=e,Ea=t,hi.pieces.auto(!1),Be("models",g2(Wi,Ea,Lt.avatar,Mr.matches,z2));let r=Re.querySelector(".model-chip[aria-pressed=true]");if(r){let i=r.parentElement;i.scrollLeft=r.offsetLeft-i.offsetLeft-(i.clientWidth-r.clientWidth)/2}}function Be(e,t,r=!1){Ta=null,document.body.classList.contains("chat-open")&&bn(!1),Re.open||(Cf=document.activeElement);let i=(Re.querySelector(".setup-scroll")||Re).scrollTop,n=e==="config"&&!Re.open&&!!Vr.querySelector(".atlas-host"),a=Fe===e,s=a?document.activeElement:null,o=s?.dataset?.act,l=a&&e==="revealed"&&Re.querySelector(".role-window"),c=a&&(e==="revealed"||e==="curtain")&&!!Re.querySelector(".role-window.original");Fe==="config"&&e!=="config"&&bt&&(bt.expanded=!!Re.querySelector("details")?.open),e!=="confirmBook"&&(Hs=null),Fe=e,Re.className=r?"wide":"",n&&Re.classList.add("departing"),Re.dataset.kind=e;let h=le?.room.game?.duel&&e!=="leave",p=h?'<div class="duel-watch">'+ce("clock",15)+'开枪结算还剩 <strong data-side-clock role="timer"></strong></div>':"";Re.innerHTML=te("close",ce("close",20),"tool dismiss",!1,'aria-label="关闭"')+p+t;let f=l&&Re.querySelector(".role-window");if(f&&l.querySelector("[data-piece]")?.dataset.piece===f.querySelector("[data-piece]")?.dataset.piece&&l.querySelector(".role-live")?.textContent===f.querySelector(".role-live")?.textContent)f.replaceWith(l),l.parentElement.classList.add("updated");else if(c){let v=Re.querySelector(".print-toggle");v&&O2(v,!0)}h&&G2(),Re.open||Re.showModal();let x=Re.querySelector(".setup-scroll")||Re;if(x.scrollTop=a?i:0,Uf(),qi(),a){if(o){let g=[...Re.querySelectorAll("button[data-act]:not(:disabled)")].find(u=>u.dataset.act===o&&u.dataset.i===s.dataset.i&&u.dataset.id===s.dataset.id&&u.dataset.dir===s.dataset.dir&&u.dataset.key===s.dataset.key&&u.dataset.value===s.dataset.value),m=g;if(e==="models"&&o==="pickModel"){let u=s.classList.contains("model-chip")?".model-chip[aria-pressed=true]":s.classList.contains("next")?".tool.next":".tool.prev";m=Re.querySelector(u)||g}m?.focus({preventScroll:!0})}}else{let v=e==="join"&&Re.querySelector("input:not([type=checkbox])")||Re.querySelector("#dialog-title")||Re.querySelector(".dismiss");v?.matches("h2,strong")&&(v.tabIndex=-1),v?.focus({preventScroll:!0})}["revealed","move","notes","find","equipment","assassinate","peek","restoreBook","confirmBook","eraseBook"].includes(e)?Vs.arm():Vs.disarm()}function O2(e,t){e.closest(".role-window").classList.toggle("original",t),e.setAttribute("aria-pressed",String(t)),e.setAttribute("aria-label",t?"查看立体棋子":"查看原画"),e.innerHTML=ce(t?"cube":"photo",15)+"<span>"+(t?"立体":"原画")+"</span>"}function Nf(){if(Fe==="resumePrompt"){Dt(),$s();return}if(["restoreBook","confirmBook","bookOptions","eraseBook"].includes(Fe))return H2();if(Fe==="models"&&lu==="config"&&bt&&!le){lu="",Be("config",fn(bt,Lt),!0),Re.querySelector("[data-act=browse]")?.focus({preventScroll:!0});return}if(Fe==="world"&&!le)return Be("config",fn(bt,Lt),!0);if(Fe==="library"&&ou==="guide")return Lf("cipher",Go);if(Fe==="library"&&ou==="config"||Fe==="guide"&&Go==="config")return Be("config",fn(bt,Lt),!0);Dt()}Re.addEventListener("cancel",e=>{e.preventDefault(),Nf()});Re.addEventListener("click",e=>{if(e.target!==Re)return;let t=Re.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&Nf()});function Sn(){di=!1,ji=null,clearTimeout(au),kf(),Wn++,clearTimeout(Rf),le=null,hr=null,rt={},Ho=0,wi=null,clearInterval(iu),nu="",No("lobby"),hi.score(null),dr("seat",null,"sessionStorage"),dr("preset",null,"sessionStorage"),Dt(),document.title="圆桌密令 · 游戏大厅",document.body.classList.remove("chat-open"),ot("#connection").textContent="",$s()}var Gs=P1(e=>{let t=Vr.querySelector(".atlas-host");if(!t||le||Wt){Gs.stop();return}let r=Vr.querySelector(".welcome h1");r&&r.textContent!==e.title&&(r.textContent=e.title),t.dataset.sky!==e.id&&(t.dataset.sky=e.id),qi()});function $o(){!document.hidden&&Vr.querySelector(".atlas-host")?Gs.start():Gs.stop()}window.addEventListener("pageshow",$o);window.addEventListener("pagehide",Gs.stop);window.addEventListener("online",$o);document.addEventListener("visibilitychange",$o);function $s(){let e=st?{active:wi,linked:ri>0}:null;if(Eg(Vr,Lt,e))return $o();Uf(),Vr.innerHTML=Ag(Lt,e,Ro()),$o(),qi()}function Ws(e){Lt={nickname:e.nickname,avatar:e.avatar},ri=e.revision||0,dr("profile",Lt),st&&dr("revision",ri)}async function cu(){if(!st?.exists())return;let e=++Bs;try{let t=await js({op:"book"});if(e!==Bs||le||Wt||hr)return;t.profile?Ws(t.profile):ri&&(st.forget(),Ws(Mc()),Gt("原存档已失效，请重新保存名片。")),wi=t.active,(!Re.open||wi)&&$s()}catch{e===Bs&&Gt("云存档暂时无法连接，网络恢复后会重试。")}}async function Ff(e){if(!st){Ws(e);return}if(ri&&Lt.nickname===e.nickname&&Lt.avatar===e.avatar)return;++Bs;let t=await js({op:"save",nickname:e.nickname,avatar:e.avatar,revision:ri});Ws(t.profile)}function B2(){Os={...Lt},Be("profile",Lg(Lt,st?{linked:!!ri}:null))}function H2(){!st||le||Wt||Be("archive",O1(Lt,ri>0))}function V2(){++Bs,st.forget(),dr("profile",null),dr("revision",null),Lt=Mc(),ri=0,wi=null,Fs=[null],Bo=null,Sn()}async function Vo(e){if(Oo||Mn)return;let t=document.activeElement;Oo=!0,document.body.classList.add("busy"),t?.setAttribute("aria-busy","true");try{await e()}catch(r){r.code==="PROFILE_CHANGED"&&(await cu(),Fe==="profile"&&B2()),Gt(typeof r.code=="string"?r.message:"暂时连接不上云存档，请重试。")}finally{t?.removeAttribute("aria-busy"),document.body.classList.remove("busy"),Oo=!1}}async function Tf(e){if(!st)return Be("history",Ig(fi("history",[]).filter(r=>Object.hasOwn(Et,r.id))));let t={ok:!0,total:0,wins:0,before:null,entries:[]};return st.exists()?Vo(async()=>{let r=await js({op:"history",before:e.at(-1)});le||Wt||(Fs=e,Bo=r.before,Be("history",Vd(Lt,r,e.length)),Re.scrollTop=0)}):Be("history",Vd(Lt,t))}function nw(){!st||!wi?.token||le||Wt||(++Wn,Dt(),hr=wi.token,dr("seat",hr,"sessionStorage"),wi=null,history.replaceState(null,"",U2),Vr.innerHTML='<main class="lobby">'+Bf()+"</main>",Of())}function D2(e){bt=Dc(e),Be("config",fn(bt,Lt),!0)}function Lf(e,t){Go=t;let r=e==="cipher"?te("library",ce("book",16)+"实体版装备索引","inline physical-help"):"";Be("guide",U1(e)+r+`<div class="guide-bottom">${te("rulesBack",t==="game"?"回到桌面":t==="config"?"返回开桌设置":"开始游戏","primary",!1,'data-id="'+e+'"')}</div>`)}function aw(e){if(st)return;let{room:t}=e,r=t.game,i=fi("history",[]);i.some(n=>n.key===r.gameId)||(i.unshift({key:r.gameId,id:t.settings.gameType,at:new Date().toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),count:t.players.length,...Xc(e)}),dr("history",i.slice(0,30)))}function bn(e){let t=ot(".conversation");if(!t)return;e=!!e&&k2.matches;let r=document.body.classList.contains("chat-open");document.body.classList.toggle("chat-open",e),yn?.refresh();for(let i of Vr.querySelectorAll(".table-bar, #game-area, #personal, .chat-preview"))i.inert=e;e?(r||(ru=document.activeElement),t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),ot("#messages").scrollTop=ot("#messages").scrollHeight,ot(".chat-preview")?.classList.remove("unread"),t.focus({preventScroll:!0})):r&&(t.removeAttribute("role"),t.removeAttribute("aria-modal"),ru?.isConnected&&ru.focus({preventScroll:!0}),ru=null)}k2.addEventListener?.("change",()=>bn(!1));document.addEventListener("keydown",e=>{if(e.key!=="Tab"||!document.body.classList.contains("chat-open"))return;let t=ot(".conversation"),r=Array.from(t.querySelectorAll('button:enabled,input:enabled,[tabindex="0"],#messages')).filter(a=>a.getClientRects().length),i=r[0],n=r.at(-1);(document.activeElement===t||document.activeElement===(e.shiftKey?i:n))&&(e.preventDefault(),(e.shiftKey?n:i)?.focus())});function sw(e){let t=ot(".chat-context"),r=e.room.game;if(!t)return;let i=r?.phase,n=e.room.status==="playing"&&(Is(e)?.can||i==="vote"&&e.privateView.alive!==!1&&!e.privateView.voted||i==="select"&&r.captainId===e.me||i==="mission"&&r.selectedIds.includes(e.me)&&!e.privateView.missionSubmitted||i==="turn"&&r.actorId===e.me||i==="aim"&&r.actorId===e.me||(i==="keep"||i==="disclose")&&r.keeperId===e.me||i==="duel");if(t.hidden=!n,!n)return;let a={vote:"轮到你投票",select:"你是队长，请选队",mission:"轮到你出牌",turn:"轮到你行动",aim:"请确认指向",keep:"请选择保留的装备",disclose:"请选择要公开的底牌",duel:"开枪后等待表态"},s=Is(e)?.can?nf:a[i];t.dataset.phase!==i&&(t.dataset.phase=i,t.innerHTML=ce("flag",16)+"<span>"+s+"</span>回桌"+ce("right",15))}function wn(){rt={mode:"",player:"",slot:null,own:null,players:[],early:!1}}function G2(){let e=Re.querySelector("[data-side-clock]");if(!e)return;let t=Math.max(0,Math.ceil((Ns-performance.now())/1e3)),r=t?t+" 秒":"结算中";e.textContent!==r&&(e.textContent=r),e.parentElement.classList.toggle("urgent",t<6)}function zf(){clearInterval(iu);let e=ot("[data-until]");if(!e){nu="";return}let t=Math.max(0,le.privateView?.remainingMs??Number(e.dataset.until)-Date.now()),r=le.room.game.gameId+":"+e.dataset.until,i=performance.now()+t;Ns=r===nu?Math.min(Ns,i):i,nu=r;let n=ot(".deadline-line"),a=e.closest(".center-mark");function s(){let o=Math.max(0,Math.ceil((Ns-performance.now())/1e3)),l=o?o+" 秒":"结算中";if(e.textContent!==l&&(e.textContent=l),Re.open&&G2(),n){let c=Math.min(1,Math.max(0,(Ns-performance.now())/24e3));n.style.setProperty("--left",c),a?.style.setProperty("--life",c),a?.classList.toggle("urgent",o<6),n.classList.toggle("last",o<6)}(!o||!e.isConnected)&&clearInterval(iu)}s(),Ns>performance.now()&&(iu=setInterval(s,200))}var di=!1;function ow(e,t){let r=new Map;for(let i of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let n=i.dataset.piece;r.has(n)||r.set(n,[]),r.get(n).push(i)}if(e.innerHTML=t,!!r.size)for(let i of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let n=r.get(i.dataset.piece)?.shift();n&&n.dataset.side===i.dataset.side&&n.dataset.pose===i.dataset.pose&&i.replaceWith(n)}}function kr(e=!1,t={}){let r=ot("#game-area"),{room:i,me:n}=le,a=i.game,s=di;hi.score(i),di=!1;let o=r.contains(document.activeElement)?document.activeElement.dataset:null,l=Jg(le,rt,ji);if(r.source===l){su(s);return}let c=new Set([...r.querySelectorAll(".crew-seat i")].map(p=>p.textContent));r.source=l,ow(r,l),su(s);let h=r.querySelector(".actions .ack");if(!Mr.matches&&!document.hidden&&!Re.open&&(t.received&&h?.classList.add("received"),t.seal&&r.querySelector('.stamp[data-i="'+t.seal+'"]')?.classList.add("sealed-now"),t.runoff&&r.querySelector(".scene-keys")?.classList.add("runoff"),a?.phase==="select"&&a.captainId===n&&rt.players.length))for(let p of r.querySelectorAll(".crew-seat"))c.has(p.querySelector("i").textContent)||p.classList.add("joined");qi(),zf(),e&&!yn&&i.status!=="settled"&&r.firstElementChild.classList.add("arrive"),o?.act&&[...r.querySelectorAll("button")].find(f=>f.dataset.act===o.act&&f.dataset.id===o.id&&f.dataset.i===o.i)?.focus({preventScroll:!0})}function $2(e){try{return cw(e),!0}catch(t){return console.error("Table view could not be rendered:",t.name),Re.close(),Re.replaceChildren(),Fe="",le=null,hr=e.token,dr("seat",hr,"sessionStorage"),Vr.innerHTML='<main class="lobby"><h2>桌面暂时无法显示</h2>'+te("retry","重新载入本桌","primary")+te("home","返回大厅","secondary")+"</main>",!1}}function lw(e,t){let r=e.room.game;return r?r.phase==="duel"||r.currentSpeakerId===e.me&&t?.currentSpeakerId!==e.me||r.phaseId!==t?.phaseId&&(["vote","mission","speech","assassination"].includes(r.phase)||r.actorId===e.me||r.keeperId===e.me||r.captainId===e.me):!1}function cw(e){if(le&&(e.token!==le.token||e.version<le.version))return;if(le&&e.version===le.version){e.room.game?.duel&&(le=e,zf());return}let t=le,r=e.room.game,i=t?.room.game,n=e.room.settings.gameType;if(n==="cipher"&&r&&r.variant!=="harbour-1"){Sn(),Gt(st?"规则版本已更新，请刷新后再试。":"本机服务仍在使用旧规则，请从新版启动器进入。");return}let a=!le||i?.gameId!==r?.gameId,s=a&&!di,o=a||r?.phaseId!==i?.phaseId,l=n==="cipher"&&r,c=e.room.status==="settled";(a||!c)&&(ji=null,clearTimeout(au)),c&&!a&&!di&&!Mr.matches&&!document.hidden&&t.room.status==="playing"&&(ji=Pg(t,e),ji&&(au=setTimeout(N2,2500))),le=e,(!hr||hr!==e.token)&&(hr=e.token,dr("seat",hr,"sessionStorage")),a&&(dr("preset",ef(e.room.settings),"sessionStorage"),Dt(),ou="",bn(!1),document.title=Et[n].name+" · 圆桌密令",No(n),$n="012",Hi=null,Gs.stop(),kf(),Vr.innerHTML=Qg(e,Bi));let h=l&&r.phase==="duel"&&(!i?.duel||i.duel.to!==r.duel.to||a);if((h||c&&(a||t?.room.status!=="settled"))&&(bn(!1),Fe&&Fe!=="leave"&&Dt(),h&&ot("#alerts").replaceChildren()),l&&!e.privateView?.actions?.lock&&($n="012",Hi=null),r?.phase==="vote"&&e.privateView?.voted&&!rt.early&&(rt.players=[],rt.approved=null,delete rt.ballot),i?.duel&&r&&!r.duel&&!c&&Re.open&&Re.querySelector("[data-side-clock]")){let y=!Mn&&["move","equipment"].includes(Fe);Dt(),y&&Gt("开枪已结算，未提交的操作已收起")}if(Fe==="peek"&&o&&If(),(Fe==="world"||Fe==="seat")&&lw(e,i)&&Dt(),o){wn();let y=Ta&&l&&Ta.gameId===r.gameId&&!h&&!r.duel&&e.privateView.alive&&!c;if((["assassinate","replace","seat","equipment-cover"].includes(Fe)||Fe==="move"&&!y||c)&&Dt(),l&&!y&&["equipment","notes"].includes(Fe)&&(e.privateView.alive!==t?.privateView.alive||i?.duel||h?Dt():Fe==="equipment"?C2(t.privateView,e.privateView)||Be("equipment",Uo(e)):e.privateView.actions.keep?Be("equipment",Uo(e,!0)):JSON.stringify(e.privateView.notes)!==JSON.stringify(t.privateView.notes)&&Be("notes",qc(e))),c)aw(e),di||Nt("done"),!ji&&!Mr.matches&&KS(innerWidth*.42,innerHeight*.36,24);else if(l&&!a){let M=!di&&T2(i,r,e.me);M&&Nt(M)}else if(!di&&(a||r?.phase!==i?.phase||r?.actorId!==i?.actorId)){let M=a?"open":"phase";!a&&r?.phase==="mission_result"?M=r.lastMission.success?"crest":"dim":!a&&r?.phase==="vote_result"?M=r.lastVote.approved?"crest":"dim":!a&&r?.phase==="round_result"&&(M=r.lastVote.tied?"phase":"dim"),Nt(M)}}else!di&&r?.phase==="speaking"&&r.currentSpeakerId===e.me&&i?.currentSpeakerId!==e.me&&Nt("phase");let p=mn(e),f=e.room.status==="playing",x=l?Vg(r,e.privateView):null,v=f&&(!l||x.file)?te("private",ce("lock",16)+Gc(n),"private-action",!1,'title="点按打开，长按快速查看，松开收起"'):"",g=f&&x?.gear?te("equipment",ce("case",16)+"装备","gear-action"):"",m=`<div class="my-seat">${yr(p.avatar)}<span>${Ee(p.nickname)}<small>${p.isHost?"房主":"玩家"} · ${e.room.players.indexOf(p)+1} 号位</small></span>${v}${g}</div>`,u=ot("#personal");u.source!==m&&(u.innerHTML=m,u.source=m);let _=e.room.players.filter(y=>y.bot).length;ot("#roster").textContent=e.room.players.length+" 人"+(_?" · "+_+" 位虚拟桌友":"");let d=f&&e.privateView?.alive===!1;ot("#talk input").disabled=ot("#talk button").disabled=d,ot("#talk input").placeholder=d?"出局后仅可旁观":"说点什么…",ot('.table-bar [data-act="notes"]')?.toggleAttribute("hidden",!f||!x?.notes),kr(a||i?.phase!==r?.phase,w2(t,e)),e2(e,ot("#messages"),ot(".chat-preview"),document.body.classList.contains("chat-open")),sw(e),f&&s&&!h&&l&&e.privateView.actions.keep?Be("equipment-cover",Kg()):f&&s&&!h?(bn(!1),Be("private",Qr(e,!1))):f&&l&&["revealed","peek"].includes(Fe)&&JSON.stringify(t?.privateView?.files)!==JSON.stringify(e.privateView.files)?(If(),Be("private",Qr(e,!1))):f&&Fe==="revealed"&&o?l?Be("revealed",Qr(e,!0)):!l&&i?.phase!==r?.phase&&Be("revealed",Qr(e,!0)):(Fe==="log"||Fe==="round")&&uw(),f&&l&&!a&&e.privateView.roleKey!==t.privateView.roleKey&&!h&&Fe!=="leave"&&(bn(!1),Be("private",Qr(e,!1)),Gt("你的档案发生变化，请重新确认身份")),f&&l&&Fe==="find"&&wa&&!e.privateView.notes.some(y=>y.targetId===wa.targetId&&y.slot===wa.slot&&y.value===wa.value&&y.turn===wa.turn)&&(Dt(),Gt("底牌已变化，这条线索已移除"))}async function js(e){return st?st.call(e):bc("/api/table",e)}function W2(){Ho=0,ot("#connection").textContent=""}function jn(e=st?1050:700){clearTimeout(Rf),hr&&(Rf=setTimeout(Of,document.hidden?15e3:e))}function j2(){let e=Cg(le?.room.settings||fi("preset",null,"sessionStorage"));Sn(),bt=e,Be("expired",Rg(e))}async function Of(){if(!hr)return;if(wf){jn();return}wf=!0;let e=hr,t=Wn,r=rt.ballot==="checking"?le?.room.game?.phaseId:null;try{let i=st?le?.version:void 0,n=await js({op:"sync",token:e,version:i});if(t!==Wn||e!==hr)return;(Ho||!le)&&(di=!0),W2(),document.hidden||(n.unchanged?(di=!1,le?.version===n.version&&le?.room.game?.duel&&Number.isFinite(n.remainingMs)&&(le.privateView.remainingMs=n.remainingMs,zf())):$2(n),r&&rt.ballot==="checking"&&n.version===le?.version&&Fc(le,r)&&(rt.ballot="retry",kr()))}catch(i){if(t!==Wn||e!==hr)return;["NO_ROOM","NO_SESSION"].includes(i.code)?j2():(Ho++,ot("#connection").textContent="连接中断，正在重新连接…",!le&&!ot("#reconnect")&&(Vr.innerHTML='<main class="lobby" id="reconnect">'+Bf()+te("home","返回大厅","secondary")+"</main>"))}finally{wf=!1;let i=st?le?.room.game?.duel?600:le?.room.status==="settled"?2600:le?.room.status==="waiting"?1350:1100:650;jn(Math.min(7500,i*2**Ho))}}function Bf(){return"<h2>正在回到房间…</h2>"}async function $i(e,t={}){if(Mn)return!1;let r=e==="create"||e==="join",i={op:e,...t};r||(i.token=hr);let n=r?JSON.stringify(i):null;i.requestId=r&&zo?.signature===n&&Date.now()-zo.time<115e3?zo.id:tw();let a=Wn;Mn=i,document.body.classList.add("busy");let s=document.activeElement;s?.setAttribute("aria-busy","true");try{r&&st&&await Ff({nickname:t.nickname,avatar:t.avatar});let o=await js(i);if(a!==Wn)return!1;if(zo=null,e==="leave")return Sn(),!0;W2();let l=$2(o);return jn(),l}catch(o){if(a!==Wn)return!1;if(r&&o.code==="ACTIVE_ROOM"&&o.active)return wi=o.active,Be("resumePrompt",$1(wi)),!1;o.code==="PROFILE_CHANGED"&&await cu();let l=typeof o.code=="string";return r&&!l&&(zo={signature:n,id:i.requestId,time:Date.now()}),!r&&["NO_SESSION","NO_ROOM"].includes(o.code)?(e==="leave"?Sn():j2(),!1):e==="leave"&&!l?(Gt("连接中断，请稍后再试"),!1):(r||jn(0),(e!=="play"||t.action!=="vote"||l&&!["TEMPORARY","NETWORK"].includes(o.code))&&Gt(l?o.message:"网络连接失败，请重试"),!1)}finally{Mn=null,s?.removeAttribute("aria-busy"),document.body.classList.remove("busy")}}function ui(e,t={}){let r=le.room.game,{phaseId:i,gameId:n}=r;if(e==="vote"){if(Mn||!Fc(le,i)||["sending","checking"].includes(rt.ballot))return Promise.resolve(!1);wn(),rt.ballot="sending",kr()}return $i("play",{action:e,payload:t,phaseId:i,gameId:n}).then(a=>{!a&&e==="vote"&&Fc(le,i)&&(rt.ballot="checking",kr(),jn(0)),a&&le?.room.game?.phaseId===i&&Nt("send");let s=a&&E2(e,r,le?.room.game);return s&&!Fe&&Gt(s),a})}function uw(){let e=Fe==="round"?Bc(le,F2):Hc(le);if(!e||Re.source===e)return;let t=[...Re.querySelectorAll("details[open]")].map(n=>n.dataset.report),r=document.activeElement?.closest("details")?.dataset.report,i=Re.scrollTop;Be(Fe,e),Re.source=e;for(let n of Re.querySelectorAll("[data-report]"))t.includes(n.dataset.report)&&(n.open=!0),n.dataset.report===r&&n.querySelector("summary")?.focus({preventScroll:!0});Re.scrollTop=i}function hw(){if(Bi=!Bi,mf(Bi),No(Wt?"cipher":le?.room.settings.gameType||"lobby"),dr("sound",Bi),Nt(),Fe==="tools"){Be("tools",Kd(Bi));return}let e=ot('[data-act="sound"]'),t=document.activeElement===e;e.outerHTML=Pc(Bi),t&&ot('[data-act="sound"]')?.focus({preventScroll:!0}),Gt(Bi?"音效已开启":"音效已关闭")}function dw(){let{players:e,settings:t}=le.room,r=Object.entries(Et).filter(([i])=>i!==t.gameType).map(([i,n])=>{let a=e.length<n.min||e.length>n.max;return te("other",`<span class="mini-art">${Ss(i)}</span><span>${n.name}<small>${n.min}–${n.max} 人${a?" · 当前人数不符":""}</small></span>${ce("right")}`,"game-row",a,'data-id="'+i+'"')}).join("");Be("switch",`<div class="sheet"><h2 id="dialog-title">换个游戏</h2><p>保留本桌 ${e.length} 人，选好后直接开始下一局。</p>${r}</div>`)}function fw(e){let{room:t}=le,r=ko(le,rt);if(t.settings.gameType==="cipher")return rt.mode?Df(rt.mode,e):Be("seat",Yg(le,e));if(["team","vote","target"].includes(r.type)){if(rt.players.includes(e))rt.players=rt.players.filter(i=>i!==e);else if(r.type==="team"){if(rt.players.length===t.game.required){Gt("队员已选满");return}rt.players.push(e)}else rt.players=[e];Nt("select"),kr()}}async function pw(){if(!le){Sn();return}if(le.room.status==="settled"){await $i("leave");return}Be("leave",`<div class="sheet"><h2 id="dialog-title">离开房间？</h2><p>${le.room.status==="playing"?"离开后无法重返本局。有其他真人在场时，虚拟桌友会接替你。":"你的座位会被释放。"}${mn(le).isHost?"房主将自动交给下一位真人，最后一位离开后房间关闭。":""}</p>${te("close","留在桌边","primary")}${te("leave","确认离开","secondary")}</div>`)}function mw(){let e=ot("#talk input"),t=e.value.trim();t&&$i("chat",{text:t}).then(r=>{r&&(e.value.trim()===t&&(e.value=""),Nt("send"))})}var If=p2({canOpen(){return Mn||document.hidden||Re.open||le?.room.status!=="playing"||le.privateView?.actions?.lock||le.room.game?.duel?null:le.room.game.gameId},reveal(){Be("peek",Qr(le,!0))},conceal(){Fe==="peek"&&Dt()}});document.addEventListener("click",async e=>{let t=e.target.closest("button[data-act]");if(!t||t.disabled)return;let{act:r,id:i,i:n}=t.dataset;if(r.startsWith("pf-"))return X2(r.slice(3),t.dataset);if((Mn||Oo)&&!["close","sound","dismiss-chat"].includes(r))return;let a=le?.room.settings.gameType;switch(r){case"retry":return location.reload();case"results":return N2();case"toolbox":return Be("tools",Kd(Bi));case"camera":zs=!zs,dr("fixedView",zs),su(!1),Gt(zs?"已固定视角":"已开启自动运镜");return;case"sound":return hw();case"models":return lu="lobby",Nt("open"),Gi(1,0);case"browse":return Fe!=="config"?void 0:(lu="config",Nt("open"),Gi(Number(n),0));case"compare":return Fe!=="models"||Wi>3?void 0:(z2=n==="1",Nt("select"),Gi(Wi,Ea));case"section":return Nt("select"),Gi(Number(n),0);case"pickModel":return Nt("select"),Gi(Wi,Number(n));case"adopt":{let s=hs(Wi,Ea);if(Fe!=="models"||s<0||Number(n)!==s)return;let o=Lt.nickname===oi[Lt.avatar]?oi[s]:Lt.nickname;return Vo(async()=>{await Ff({nickname:o,avatar:s}),$s(),Nt("open"),Fe==="models"&&Gi(Wi,Ea)})}case"homePiece":{let s=Re.querySelector("[data-act=spinPiece]");return hi.pieces.auto(!1),s&&(s.setAttribute("aria-pressed","false"),s.querySelector("span").textContent="自动旋转"),hi.pieces.turn()}case"spinPiece":{let s=hi.pieces.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"togglePrint":{O2(t,!t.closest(".role-window").classList.contains("original")),qi();return}case"curtain":{let s=v2(le?.room,le?.messages||[],Number(n));if(!s)return;Nt("select"),Be("curtain",s),Re.scrollTop=0;return}case"world":return Fe==="config"&&(bt.expanded=!!Re.querySelector("details")?.open),Object.hasOwn(Et,i)?(Nt("open"),Be("world",Fo(i,!!le,Mr.matches,ks(le?.room)?.caption,!0,le?0:bt.count))):void 0;case"showIsland":case"showTable":return Fe!=="world"?void 0:(Pf(),Be("world",Fo(a||bt.id,!!le,Mr.matches,ks(le?.room)?.caption,r==="showTable",le?0:bt.count)));case"rotate":{let s=Re.querySelector(".observatory")?.dataset.id;if(!s)return;let o=Number(t.dataset.dir);return o?hi.spin(s,o*Math.PI/4):(Pf(),hi.reset(s)),Nt("select")}case"autoOrbit":{let s=hi.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"close":return Nf();case"manual":return q2();case"exitManual":return dr("paper-open",null,"sessionStorage"),Wt=null,Vi=[],Sn(),Be("config",fn(bt,Lt),!0);case"library":return ou=Fe,Be("library",f2());case"move":return Df(t.dataset.command);case"equipment":return Be("equipment",Uo(le));case"notes":return Be("notes",qc(le));case"checkSeat":return Df("inspect",i);case"sameAim":return ui("aim",{targetId:le.room.game.seats.find(s=>s.id===le.me).markId});case"sortFile":{let s=Number(n);if(Hi==null)Hi=s;else{let o=[...$n];[o[s],o[Hi]]=[o[Hi],o[s]],$n=o.join(""),Hi=null}return Be("revealed",Qr(le,!0,$n,Hi))}case"lock":return Dt(),ui("lock",{order:$n});case"keep":return Fe==="equipment"&&le.privateView.actions.keep?.some(s=>s.item===i)?Z2("keep",{item:i},t):void 0;case"pickFile":return gw(t);case"cancelMove":return Dt(),wn(),kr();case"commit":return vw();case"choose":return Nt("step"),D2(i);case"instructions":return Lf(i,"lobby");case"history":return Tf([null]);case"older":return Bo?Tf([...Fs,Bo]):void 0;case"newer":return Fs.length>1?Tf(Fs.slice(0,-1)):void 0;case"profile":case"editCard":return B2();case"archive":return H2();case"resume":return nw();case"restoreBook":return Be("restoreBook",B1(!!ri));case"useBook":{if(Fe!=="confirmBook"||!Hs||!st)return;++Bs;let s=Hs;try{st.use(s.key)}catch(o){return Gt(o.message)}Ws(s.profile),Fs=[null],Bo=null,Sn(),wi=s.active,$s(),Gt("已恢复名片和对局记录");return}case"copyBook":{if(Fe!=="archive"||!ri||!st?.key())return;try{await navigator.clipboard.writeText(st.key()),Gt("存档码已复制。请妥善保存，不要转发。")}catch{Gt("请点「显示存档码」后手动复制。")}return}case"revealBook":{if(Fe!=="archive"||!ri||!st?.key())return;let s=ot("#backup-value"),o=s.parentElement.hidden;s.parentElement.hidden=!o,t.setAttribute("aria-pressed",String(o)),t.innerHTML=ce("eye",16)+(o?"隐藏存档码":"显示存档码"),s.value=o?st.key():"",o?(s.select(),Vs.arm()):Vs.disarm();return}case"bookOptions":return Be("bookOptions",V1());case"erasePrompt":return Be("eraseBook",G1());case"forgetBook":st&&Fe==="bookOptions"&&(V2(),Gt("已在本机退出，原云存档仍保留。"));return;case"avatarGroup":return Fe!=="profile"||t.getAttribute("aria-pressed")==="true"?void 0:(Re.querySelectorAll(".look-tab").forEach(s=>s.setAttribute("aria-pressed",s===t)),ot("#looks").innerHTML=rf(Os.avatar,n==="1"),Nt("select"));case"avatar":{if(Fe!=="profile"||!yo(Number(n)))return;let s=ot("#nickname");return s.value===oi[Os.avatar]&&(s.value=oi[n]),Os.avatar=Number(n),ot("#pawn-choice").innerHTML=tf(Os.avatar),qi(),Re.querySelectorAll(".avatar-option").forEach(o=>o.setAttribute("aria-pressed",o===t)),Nt()}case"restoreTable":return Fe==="expired"&&bt?Be("config",fn(bt,Lt),!0):void 0;case"join":return Be("join",Uc(Lt,"",!!st));case"rules":return Lf(a||bt.id,a?"game":"config");case"rulesBack":return Go==="game"?Dt():Go==="config"?Be("config",fn(bt,Lt),!0):D2(i);case"speechMode":{if(Fe!=="config"||bt.id==="cipher")return;bt.options.free=i==="free";for(let s of Re.querySelectorAll(".speech-options button"))s.setAttribute("aria-pressed",String(s===t));return Nt("select")}case"setCount":{if(Fe!=="config")return;let{min:s,max:o}=Et[bt.id],l=Number(n);return!Number.isInteger(l)||l<s||l>o||l===bt.count?void 0:(bt.count=l,bt.expanded=!!Re.querySelector("details")?.open,Be("config",fn(bt,Lt),!0),Nt("select"))}case"quick":case"create":{let{id:s,count:o}=bt,l=Qd(bt);await $i("create",{gameType:s,count:o,settings:l,...Lt,quick:r==="quick"});return}case"invite":{let s=["127.0.0.1","localhost","[::1]"].includes(location.hostname),o=Bd(location.href,le.code,st?a:null);return Be("invite",`<div class="sheet"><h2 id="dialog-title">邀请同桌</h2>
        <p>${st?"朋友可在微信输入房间号，也可以通过链接在网页入座。":s?"当前是本机试玩。可在新标签页打开链接，模拟另一位玩家。若要用多部手机，请用局域网入口开桌。":"把链接分享给同一网络的朋友。打开后只需确认昵称，就能入座。"}</p>
        <label for="invite-link">房间号　${le.code}</label>
        <input class="field" id="invite-link" value="${Ee(o)}" readonly>
        ${te("copy-link",ce("copy")+"复制邀请链接","primary")}
        ${st&&navigator.share?te("sendInvite","系统分享","secondary"):""}</div>`)}case"sendInvite":{if(!st||Fe!=="invite"||!navigator.share||!le)return;try{await navigator.share({title:Et[a].name+" · 圆桌密令",text:"一起玩"+Et[a].name+" · 房间号 "+le.code,url:Bd(location.href,le.code,a)})}catch(s){s.name!=="AbortError"&&Gt("可改用复制邀请链接")}return}case"copy-link":{let s=ot("#invite-link");s.focus(),s.select();try{await navigator.clipboard.writeText(s.value),Gt("已复制邀请链接")}catch{Gt("链接已选中，可长按或用快捷键复制")}return}case"copy":try{await navigator.clipboard.writeText(le.code),Gt("已复制房间号 "+le.code)}catch{Gt("在相同网页输入房间号 "+le.code)}return;case"exit":case"home":return pw();case"addBot":case"start":case"leave":case"rematch":return $i(r);case"ready":return $i("ready",{ready:!mn(le).ready});case"replacePrompt":{let s=le.room.players.find(l=>l.id===i&&l.disconnected);if(!s)return;let o=le.room.status==="waiting";return Be("replace",`<div class="sheet"><h2 id="dialog-title">${o?"移出":"替换"}离线玩家？</h2>
        <p>${Ee(s.nickname)} 已超过 90 秒未连接。${o?"移出后座位将空出。":"将由虚拟桌友接手，原玩家无法再回到本局。"}${s.isHost?"你将成为新房主。":""}此操作无法撤销。</p>
        ${te("replace",o?"确认移出":"确认替换","danger",!1,'data-id="'+i+'"')}${te("close","再等等","secondary")}</div>`)}case"replace":return Dt(),$i("replace",{targetId:i,gameId:le.room.game?.gameId||""});case"removeBot":return $i("removeBot",{targetId:i});case"switch":return dw();case"other":return $i("rematch",{gameType:i});case"log":return Re.source=Hc(le),Be("log",Re.source);case"round":{let s=Bc(le,Number(n));if(!s)return;F2=Number(n),Re.source=s,Nt("select"),Be("round",s),Re.scrollTop=0;return}case"discussion":return bn(!0);case"dismiss-chat":return bn(!1);case"private":return Be("private",Qr(le,!1));case"reveal":return Hi=null,Nt("open"),Be("revealed",Qr(le,!0,$n));case"early":return Dt(),rt.early=!0,rt.players=[],kr();case"cancelEarly":return wn(),kr();case"guestInfo":{let s=t2(le,i);s&&Be("seat",s);return}case"seat":return fw(i);case"vote":return ui("vote",{targetId:rt.players[0]});case"clearTeam":return ko(le,rt).type!=="team"?void 0:(rt.players=[],Nt("select"),kr(),ot(".seat.selectable")?.focus({preventScroll:!0}));case"team":return ui("selectTeam",{selectedIds:rt.players});case"approve":case"reject":{let s=r==="approve";return rt.approved=rt.approved===s?null:s,Nt("select"),kr()}case"submitVote":return typeof rt.approved=="boolean"&&ui("vote",{approved:rt.approved});case"undoSpeech":case"endTalk":return ui(r,{});case"success":case"sabotage":return ui("mission",{success:r==="success"});case"target":{let s=le.room.players.find(o=>o.id===rt.players[0]);return s?Be("assassinate",`<div class="sheet"><h2 id="dialog-title">确认刺杀${Ee(s.nickname)}？</h2><p>猜错则好人获胜。确认后本局立即结束，无法撤销。</p>
        ${te("assassinate","确认刺杀","danger")}${te("close","重新选择","secondary")}</div>`):void 0}case"assassinate":return Dt(),ui("assassinate",{targetId:rt.players[0],early:rt.early});case"speak":return Is(le)?.can&&ui(a==="undercover"?"finishSpeech":"speechDone",{})}});document.addEventListener("input",e=>{if(e.target.id==="confirm-erase"&&(ot("#erase-book .danger").disabled=e.target.value!=="删除"),e.target.id==="find-item"){let t=new Set(u2(e.target.value).map(i=>i[1])),r=Array.from(Re.querySelectorAll("details"));r.forEach(i=>{i.hidden=!t.has(i.dataset.item)}),ot("#match-count").textContent=t.size+" / "+r.length,Re.querySelector(".no-hits").hidden=t.size>0}e.target.id==="room-number"&&(e.target.value=e.target.value.replace(/\D/g,"").slice(0,6),ot("#join .primary").disabled=e.target.value.length!==6)});document.addEventListener("change",e=>{Fe==="config"&&e.target.dataset.opt&&(bt.options[e.target.dataset.opt]=e.target.checked,Re.querySelector(".lineup").innerHTML=Jd(bt),Nt("select"))});document.addEventListener("submit",async e=>{if(e.preventDefault(),Mn||Oo)return;let t=e.target;if(t.id==="restore-book"&&st&&Fe==="restoreBook")return Vo(async()=>{let n=await st.preview(t.elements.pass.value);Fe!=="restoreBook"||!t.isConnected||document.hidden||(Hs=n,Be("confirmBook",H1(n.profile)))});if(t.id==="erase-book"&&st&&Fe==="eraseBook"&&t.elements.confirm.value==="删除")return Vo(async()=>{await js({op:"erase",confirm:"erase-my-archive"}),V2(),Gt("你的云存档已删除")});if(t.id==="talk")return mw();if(t.id==="seat-name")return X2("name",{value:t.elements.nickname.value});let r=t.elements.nickname?.value.trim();if(!r||!r.replace(/[<>]/g,"").trim())return Gt("请输入昵称");let i={nickname:r.replace(/[<>]/g,"").trim(),avatar:t.id==="join"?Lt.avatar:Os.avatar};if(t.id==="join"){if(!await $i("join",{...i,code:t.elements.code.value}))return;history.replaceState(null,"",U2)}if(t.id==="join"&&!st&&Ws(i),t.id==="profile")return Vo(async()=>{await Ff(i),t.isConnected&&Dt(),$s(),Gt(st?"名片已保存到云端":"名片已更新")})});function Pf(){hi.auto(!1);let e=Re.querySelector(".auto-orbit");e&&(e.setAttribute("aria-pressed","false"),e.querySelector("span").textContent="自动旋转")}Mr.addEventListener?.("change",()=>{if(Mr.matches&&Pf(),le&&su(!0),Fe==="models"&&Gi(Wi,Ea),Fe==="world"){let e=le?.room.settings.gameType||bt.id,t=!!Re.querySelector(".complete-board");Be("world",Fo(e,!!le,Mr.matches,ks(le?.room)?.caption,t,le?0:bt.count))}});document.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){if(Fe==="models"){e.preventDefault();let t=Us[Wi].items.length;Gi(Wi,(Ea+t+(e.key==="ArrowLeft"?-1:1))%t);return}if(Fe==="curtain"){e.preventDefault(),Re.querySelectorAll("[data-act=curtain]")[e.key==="ArrowLeft"?0:1]?.click();return}Fe==="world"&&(e.preventDefault(),hi.spin(Re.querySelector(".observatory").dataset.id,(e.key==="ArrowLeft"?-1:1)*Math.PI/5))}});document.addEventListener("visibilitychange",()=>{document.hidden?(di=!!hr,Fe==="seat"&&Dt(),jn()):hr&&jn(0)});window.addEventListener("online",()=>{hr?jn(0):Wt||cu()});window.addEventListener("storage",e=>{st&&(e.key===st.storageName||e.key===null)&&(dr("seat",null,"sessionStorage"),dr("profile",null),dr("revision",null),location.reload())});document.addEventListener("keydown",e=>{e.key==="Escape"&&!Re.open&&bn(!1)});if(hr)Vr.innerHTML='<main class="lobby">'+Bf()+"</main>",Of();else{Sn();let e=new URL(location.href).searchParams,t=e.get("room"),r=fi("paper-open",null,"sessionStorage");if(/^\d{6}$/.test(t||""))Be("join",Uc(Lt,t,!!st));else if(e.get("view")==="join")Be("join",Uc(Lt,"",!!st));else if(e.get("view")==="court")Gi(1,0);else if(e.get("view")==="models")Gi(cr(Lt.avatar).chapter,cr(Lt.avatar).index);else if(Object.hasOwn(Et,e.get("table")||"")){let i=e.get("table"),n=Et[i],a=Number(e.get("count")),s=Number.isInteger(a)&&a>=n.min&&a<=n.max?a:5;bt=Dc(i,s),Be("world",Fo(i,!1,Mr.matches,"",!0,s))}else Number.isInteger(r)&&r>=4&&r<=8&&(bt=Dc("cipher",r),q2());Wt||cu()}function q2(e=!1){Dt();let t=bt.count,r=fi("assistant."+t,fi("assistant",null,"sessionStorage"),"sessionStorage");Wt=!e&&r?.count===t&&r.players?.length===t?r:xf(t),dr("paper-open",t,"sessionStorage");let i=fi("undo."+t,[],"sessionStorage");Vi=Array.isArray(i)&&!e?i.filter(n=>n?.count===t&&n.players?.length===t).slice(-50):[],Gs.stop(),No("cipher"),document.title="实体桌助手 · 无间风云",Vr.innerHTML=_f(Wt,Vi.length>0),qi()}function X2(e,{i:t,value:r}){if(Wt){if(e==="edit")return tu=Number(t),Be("manualSeat",yf(Wt,tu));if(e==="reset")return Be("reset",`<div class="sheet"><h2 id="dialog-title">重新摆桌？</h2><p>将重置本桌公开标记，保留称呼。可撤销上一步。</p>
      ${te("pf-new","确认重置","primary")}${te("close","取消","secondary")}</div>`);if(e==="undo"){if(!Vi.length)return;Wt=Vi.pop()}else{let i=e==="new"?xf(Wt.count):d2(Wt,e,tu,r);if(i===Wt)return;e==="new"&&(i.players.forEach((n,a)=>{n.name=Wt.players[a].name}),Dt()),Vi.push(Wt),Vi.length>50&&Vi.shift(),Wt=i}dr("assistant."+Wt.count,Wt,"sessionStorage"),dr("undo."+Wt.count,Vi,"sessionStorage"),Vr.innerHTML=_f(Wt,!!Vi.length),qi(),(e==="give"||e==="name"||e==="coffee")&&Dt(),Fe==="manualSeat"&&Be("manualSeat",yf(Wt,tu)),Nt(e==="next"?"phase":"select")}}function Df(e,t=""){let r=le?.privateView?.actions?.[e];if(!r?.length)return Dt(),Gt("当前行动已更新，请重新选择");if(e==="pass")return ui("pass");if(e==="fire"&&(t=r[0].targetId),!(t&&!r.some(i=>i.targetId===t))){if(Dt(),wn(),rt.mode=e,rt.player=t,!t&&r.some(i=>i.targetId)){kr();return}Be("move",jc(le,rt).html)}}function gw(e){if(Fe!=="move"||e.disabled)return;let{key:t,i:r}=e.dataset,i=Number(r);if(!["own","slot","recipient"].includes(t)||rt[t]===i)return;Vs.arm(),rt[t]=i;let{ready:n,message:a}=jc(le,rt);for(let o of Re.querySelectorAll('[data-act="pickFile"]')){let l=rt[o.dataset.key]===Number(o.dataset.i);o.setAttribute("aria-pressed",String(l)),o.classList.toggle("chosen",l)}let s=Re.querySelector("[data-cost]");s&&(s.textContent=a),Re.querySelector('[data-act="commit"]').disabled=!n}async function Z2(e,t,r){let i=Sf(e,t),n=le.room.game,a=Ta={gameId:n.gameId},s=r?.closest(".kit-list>div"),o=r||Re.querySelector('[data-act="commit"]'),l=o.textContent;o.textContent=i==="kept"?"正在收好…":i==="equipment"?"正在领取…":"正在查验…",s?.classList.add("keeping"),Re.classList.add("submitting");let c=await ui(e,t);if(a!==Ta)return;Ta=null,o.textContent=l,Re.classList.remove("submitting"),s?.classList.remove("keeping");let h=le?.room.game;if(document.hidden||h?.gameId!==n.gameId||h.duel||le.room.status!=="playing"||!le.privateView.alive){Dt();return}if(!c){n.phaseId!==h.phaseId&&Dt();return}if(wn(),kr(),i==="notes")return Be("notes",qc(le));if(i==="find"){let p=A2(le,t);if(p)return wa=p,Be("find",Zg(le,p))}else if(i==="equipment")return Be("equipment",Uo(le,!0));if(Dt(),i==="kept"&&le.privateView.hand[0]?.id===t.item&&!Mr.matches){let p=ot(".my-seat .gear-action");p?.classList.add("stowed"),p?.addEventListener("animationend",()=>p.classList.remove("stowed"),{once:!0})}}async function vw(){if(Fe!=="move")return;let{ready:e}=jc(le,rt);if(!e)return;let t=rt.mode,r=le.room.game.gameId;if(Sf(t,e))return Z2(t,e);Dt(),wn(),kr(),!(!await ui(t,e)||le?.room.game?.gameId!==r||le.room.status!=="playing"||le.room.game.duel||document.hidden)&&(e.item==="split"||e.item==="swap")&&Be("private",Qr(le,!1))}
