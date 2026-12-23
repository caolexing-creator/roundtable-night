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
*/var bv=0,rp=1,Mv=2,cm=1,Qh=2,an=3,Fn=0,bi=1,ui=2,Un=0,Pr=1,Dr=2,np=3,ap=4,Sv=5,ia=100,wv=101,Tv=102,Ev=103,Av=104,Cv=200,Rv=201,Lv=202,Iv=203,oh=204,lh=205,Pv=206,Dv=207,Uv=208,kv=209,Nv=210,Fv=211,zv=212,Ov=213,Bv=214,ch=0,uh=1,hh=2,Ja=3,dh=4,fh=5,ph=6,mh=7,ed=0,Hv=1,Vv=2,kn=0,Gv=1,$v=2,Wv=3,jv=4,qv=5,Xv=6,Zv=7,um=300,Qa=301,es=302,gh=303,vh=304,zl=306,xh=1e3,na=1001,_h=1002,Ji=1003,Yv=1004,Jo=1005,or=1006,Tu=1007,aa=1008,Ur=1009,hm=1010,dm=1011,ao=1012,td=1013,ln=1014,sn=1015,uo=1016,id=1017,rd=1018,so=1020,fm=35902,pm=35899,mm=1021,gm=1022,_r=1023,oo=1026,lo=1027,vm=1028,nd=1029,xm=1030,ad=1031,sd=1033,Tl=33776,El=33777,Al=33778,Cl=33779,yh=35840,bh=35841,Mh=35842,Sh=35843,wh=36196,Th=37492,Eh=37496,Ah=37808,Ch=37809,Rh=37810,Lh=37811,Ih=37812,Ph=37813,Dh=37814,Uh=37815,kh=37816,Nh=37817,Fh=37818,zh=37819,Oh=37820,Bh=37821,Hh=36492,Vh=36494,Gh=36495,$h=36283,Wh=36284,jh=36285,qh=36286,Pl=2300,Xh=2301,Eu=2302,sp=2400,op=2401,lp=2402,Kv=3200,Jv=3201,_m=0,Qv=1,Dn="",ci="srgb",ts="srgb-linear",Dl="linear",Bt="srgb",Ca=7680,cp=519,ex=512,tx=513,ix=514,ym=515,rx=516,nx=517,ax=518,sx=519,Zh=35044,un=35048,up="300 es",Ir=2e3,Ul=2001,rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let n=r.indexOf(t);n!==-1&&r.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let n=0,a=r.length;n<a;n++)r[n].call(this,e);e.target=null}}},Li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Au=Math.PI/180,Yh=180/Math.PI;function Nn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Li[e&255]+Li[e>>8&255]+Li[e>>16&255]+Li[e>>24&255]+"-"+Li[t&255]+Li[t>>8&255]+"-"+Li[t>>16&15|64]+Li[t>>24&255]+"-"+Li[i&63|128]+Li[i>>8&255]+"-"+Li[i>>16&255]+Li[i>>24&255]+Li[r&255]+Li[r>>8&255]+Li[r>>16&255]+Li[r>>24&255]).toLowerCase()}function At(e,t,i){return Math.max(t,Math.min(i,e))}function ox(e,t){return(e%t+t)%t}function Cu(e,t,i){return(1-i)*e+i*t}function Lr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Ht(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var ut=class bm{constructor(t=0,i=0){bm.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6],this.y=n[1]*i+n[4]*r+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=At(this.x,t.x,i.x),this.y=At(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=At(this.x,t,i),this.y=At(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(At(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),n=Math.sin(i),a=this.x-t.x,s=this.y-t.y;return this.x=a*r-s*n+t.x,this.y=a*n+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,n,a,s){let o=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],d=n[a+0],p=n[a+1],x=n[a+2],v=n[a+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(s===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=v;return}if(h!==v||o!==d||l!==p||c!==x){let m=1-s,g=o*d+l*p+c*x+h*v,u=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let _=Math.sqrt(y),M=Math.atan2(_,g*u);m=Math.sin(m*M)/_,s=Math.sin(s*M)/_}let f=s*u;if(o=o*m+d*f,l=l*m+p*f,c=c*m+x*f,h=h*m+v*f,m===1-s){let _=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=_,l*=_,c*=_,h*=_}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,n,a){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],h=n[a],d=n[a+1],p=n[a+2],x=n[a+3];return e[t]=s*x+c*h+o*p-l*d,e[t+1]=o*x+c*d+l*h-s*p,e[t+2]=l*x+c*p+s*d-o*h,e[t+3]=c*x-s*h-o*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,n=e._z,a=e._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),h=s(n/2),d=o(i/2),p=o(r/2),x=o(n/2);switch(a){case"XYZ":this._x=d*c*h+l*p*x,this._y=l*p*h-d*c*x,this._z=l*c*x+d*p*h,this._w=l*c*h-d*p*x;break;case"YXZ":this._x=d*c*h+l*p*x,this._y=l*p*h-d*c*x,this._z=l*c*x-d*p*h,this._w=l*c*h+d*p*x;break;case"ZXY":this._x=d*c*h-l*p*x,this._y=l*p*h+d*c*x,this._z=l*c*x+d*p*h,this._w=l*c*h-d*p*x;break;case"ZYX":this._x=d*c*h-l*p*x,this._y=l*p*h+d*c*x,this._z=l*c*x-d*p*h,this._w=l*c*h+d*p*x;break;case"YZX":this._x=d*c*h+l*p*x,this._y=l*p*h+d*c*x,this._z=l*c*x-d*p*h,this._w=l*c*h-d*p*x;break;case"XZY":this._x=d*c*h-l*p*x,this._y=l*p*h-d*c*x,this._z=l*c*x+d*p*h,this._w=l*c*h+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],n=t[8],a=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=i+s+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-o)*p,this._y=(n-l)*p,this._z=(a-r)*p}else if(i>s&&i>h){let p=2*Math.sqrt(1+i-s-h);this._w=(c-o)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(n+l)/p}else if(s>h){let p=2*Math.sqrt(1+s-i-h);this._w=(n-l)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(o+c)/p}else{let p=2*Math.sqrt(1+h-i-s);this._w=(a-r)/p,this._x=(n+l)/p,this._y=(o+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,n=e._z,a=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+a*s+r*l-n*o,this._y=r*c+a*o+n*s-i*l,this._z=n*c+a*l+i*o-r*s,this._w=a*c-i*s-r*o-n*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,n=this._z,a=this._w,s=a*e._w+i*e._x+r*e._y+n*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=i,this._y=r,this._z=n,this;let o=1-s*s;if(o<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*n+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,s),h=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=n*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class Mm{constructor(t=0,i=0,r=0){Mm.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(hp.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(hp.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,n=this.z,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6]*n,this.y=a[1]*i+a[4]*r+a[7]*n,this.z=a[2]*i+a[5]*r+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,n=this.z,a=t.elements,s=1/(a[3]*i+a[7]*r+a[11]*n+a[15]);return this.x=(a[0]*i+a[4]*r+a[8]*n+a[12])*s,this.y=(a[1]*i+a[5]*r+a[9]*n+a[13])*s,this.z=(a[2]*i+a[6]*r+a[10]*n+a[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,n=this.z,a=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*n-o*r),h=2*(o*i-a*n),d=2*(a*r-s*i);return this.x=i+l*c+s*d-o*h,this.y=r+l*h+o*c-a*d,this.z=n+l*d+a*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,n=this.z,a=t.elements;return this.x=a[0]*i+a[4]*r+a[8]*n,this.y=a[1]*i+a[5]*r+a[9]*n,this.z=a[2]*i+a[6]*r+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=At(this.x,t.x,i.x),this.y=At(this.y,t.y,i.y),this.z=At(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=At(this.x,t,i),this.y=At(this.y,t,i),this.z=At(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,n=t.y,a=t.z,s=i.x,o=i.y,l=i.z;return this.x=n*l-a*o,this.y=a*s-r*l,this.z=r*o-n*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Ru.copy(this).projectOnVector(t),this.sub(Ru)}reflect(t){return this.sub(Ru.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(At(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,n=this.z-t.z;return i*i+r*r+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let n=Math.sin(i)*t;return this.x=n*Math.sin(r),this.y=Math.cos(i)*t,this.z=n*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=n,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ru=new q,hp=new yr,_t=class Sm{constructor(t,i,r,n,a,s,o,l,c){Sm.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,n,a,s,o,l,c)}set(t,i,r,n,a,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=i,h[4]=a,h[5]=l,h[6]=r,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,n=i.elements,a=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],h=r[4],d=r[7],p=r[2],x=r[5],v=r[8],m=n[0],g=n[3],u=n[6],y=n[1],f=n[4],_=n[7],M=n[2],b=n[5],w=n[8];return a[0]=s*m+o*y+l*M,a[3]=s*g+o*f+l*b,a[6]=s*u+o*_+l*w,a[1]=c*m+h*y+d*M,a[4]=c*g+h*f+d*b,a[7]=c*u+h*_+d*w,a[2]=p*m+x*y+v*M,a[5]=p*g+x*f+v*b,a[8]=p*u+x*_+v*w,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return i*s*h-i*o*c-r*a*h+r*o*l+n*a*c-n*s*l}invert(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,p=o*l-h*a,x=c*a-s*l,v=i*d+r*p+n*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/v;return t[0]=d*m,t[1]=(n*c-h*r)*m,t[2]=(o*r-n*s)*m,t[3]=p*m,t[4]=(h*i-n*l)*m,t[5]=(n*a-o*i)*m,t[6]=x*m,t[7]=(r*l-c*i)*m,t[8]=(s*i-r*a)*m,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,n,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(r*l,r*c,-r*(l*s+c*o)+s+t,-n*c,n*l,-n*(-c*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(Lu.makeScale(t,i)),this}rotate(t){return this.premultiply(Lu.makeRotation(-t)),this}translate(t,i){return this.premultiply(Lu.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let n=0;n<9;n++)if(i[n]!==r[n])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Lu=new _t;function wm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function kl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function lx(){let e=kl("canvas");return e.style.display="block",e}var dp={};function co(e){e in dp||(dp[e]=!0,console.warn(e))}function cx(e,t,i){return new Promise(function(r,n){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:n();break;case e.TIMEOUT_EXPIRED:setTimeout(a,i);break;default:r()}}setTimeout(a,i)})}var fp=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pp=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ux(){let e={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===Bt&&(n.r=on(n.r),n.g=on(n.g),n.b=on(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Bt&&(n.r=Ka(n.r),n.g=Ka(n.g),n.b=Ka(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Dn?Dl:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(n,a)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[ts]:{primaries:t,whitePoint:r,transfer:Dl,toXYZ:fp,fromXYZ:pp,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:t,whitePoint:r,transfer:Bt,toXYZ:fp,fromXYZ:pp,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),e}var Dt=ux();function on(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ka(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ra,hx=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ra===void 0&&(Ra=kl("canvas")),Ra.width=e.width,Ra.height=e.height;let r=Ra.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ra}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),n=r.data;for(let a=0;a<n.length;a++)n[a]=on(n[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(on(t[i]/255)*255):t[i]=on(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dx=0,od=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let a=0,s=r.length;a<s;a++)r[a].isDataTexture?n.push(Iu(r[a].image)):n.push(Iu(r[a]))}else n=Iu(r);i.url=n}return t||(e.images[this.uuid]=i),i}};function Iu(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?hx.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fx=0,Pu=new q,br=class Rl extends rs{constructor(t=Rl.DEFAULT_IMAGE,i=Rl.DEFAULT_MAPPING,r=na,n=na,a=or,s=aa,o=_r,l=Ur,c=Rl.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Nn(),this.name="",this.source=new od(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Pu).x}get height(){return this.source.getSize(Pu).y}get depth(){return this.source.getSize(Pu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let n=this[i];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}n&&r&&n.isVector2&&r.isVector2||n&&r&&n.isVector3&&r.isVector3||n&&r&&n.isMatrix3&&r.isMatrix3?n.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==um)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xh:t.x=t.x-Math.floor(t.x);break;case na:t.x=t.x<0?0:1;break;case _h:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xh:t.y=t.y-Math.floor(t.y);break;case na:t.y=t.y<0?0:1;break;case _h:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};br.DEFAULT_IMAGE=null;br.DEFAULT_MAPPING=um;br.DEFAULT_ANISOTROPY=1;var Ct=class Tm{constructor(t=0,i=0,r=0,n=1){Tm.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,n){return this.x=t,this.y=i,this.z=r,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,n=this.z,a=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*n+s[12]*a,this.y=s[1]*i+s[5]*r+s[9]*n+s[13]*a,this.z=s[2]*i+s[6]*r+s[10]*n+s[14]*a,this.w=s[3]*i+s[7]*r+s[11]*n+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,n,a,s=t.elements,o=s[0],l=s[4],c=s[8],h=s[1],d=s[5],p=s[9],x=s[2],v=s[6],m=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-x)<.01&&Math.abs(p-v)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+x)<.1&&Math.abs(p+v)<.1&&Math.abs(o+d+m-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let u=(o+1)/2,y=(d+1)/2,f=(m+1)/2,_=(l+h)/4,M=(c+x)/4,b=(p+v)/4;return u>y&&u>f?u<.01?(r=0,n=.707106781,a=.707106781):(r=Math.sqrt(u),n=_/r,a=M/r):y>f?y<.01?(r=.707106781,n=0,a=.707106781):(n=Math.sqrt(y),r=_/n,a=b/n):f<.01?(r=.707106781,n=.707106781,a=0):(a=Math.sqrt(f),r=M/a,n=b/a),this.set(r,n,a,i),this}let g=Math.sqrt((v-p)*(v-p)+(c-x)*(c-x)+(h-l)*(h-l));return Math.abs(g)<.001&&(g=1),this.x=(v-p)/g,this.y=(c-x)/g,this.z=(h-l)/g,this.w=Math.acos((o+d+m-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=At(this.x,t.x,i.x),this.y=At(this.y,t.y,i.y),this.z=At(this.z,t.z,i.z),this.w=At(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=At(this.x,t,i),this.y=At(this.y,t,i),this.z=At(this.z,t,i),this.w=At(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},px=class extends rs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:or,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let r={width:e,height:t,depth:i.depth},n=new br(r);this.textures=[];let a=i.count;for(let s=0;s<a;s++)this.textures[s]=n.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:or,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,n=this.textures.length;r<n;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new od(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends px{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Em=class extends br{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ji,this.minFilter=Ji,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mx=class extends br{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ji,this.minFilter=Ji,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sa=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=n.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,gr):gr.fromBufferAttribute(n,a),gr.applyMatrix4(e.matrixWorld),this.expandByPoint(gr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qo.copy(i.boundingBox)),Qo.applyMatrix4(e.matrixWorld),this.union(Qo)}let r=e.children;for(let n=0,a=r.length;n<a;n++)this.expandByObject(r[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gr),gr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),el.subVectors(this.max,Zs),La.subVectors(e.a,Zs),Ia.subVectors(e.b,Zs),Pa.subVectors(e.c,Zs),An.subVectors(Ia,La),Cn.subVectors(Pa,Ia),Xn.subVectors(La,Pa);let t=[0,-An.z,An.y,0,-Cn.z,Cn.y,0,-Xn.z,Xn.y,An.z,0,-An.x,Cn.z,0,-Cn.x,Xn.z,0,-Xn.x,-An.y,An.x,0,-Cn.y,Cn.x,0,-Xn.y,Xn.x,0];return!Du(t,La,Ia,Pa,el)||(t=[1,0,0,0,1,0,0,0,1],!Du(t,La,Ia,Pa,el))?!1:(tl.crossVectors(An,Cn),t=[tl.x,tl.y,tl.z],Du(t,La,Ia,Pa,el))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qr=[new q,new q,new q,new q,new q,new q,new q,new q],gr=new q,Qo=new sa,La=new q,Ia=new q,Pa=new q,An=new q,Cn=new q,Xn=new q,Zs=new q,el=new q,tl=new q,Zn=new q;function Du(e,t,i,r,n){for(let a=0,s=e.length-3;a<=s;a+=3){Zn.fromArray(e,a);let o=n.x*Math.abs(Zn.x)+n.y*Math.abs(Zn.y)+n.z*Math.abs(Zn.z),l=t.dot(Zn),c=i.dot(Zn),h=r.dot(Zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var gx=new sa,Ys=new q,Uu=new q,Ol=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):gx.setFromPoints(e).getCenter(i);let r=0;for(let n=0,a=e.length;n<a;n++)r=Math.max(r,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);let t=Ys.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ys,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Uu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(Uu)),this.expandByPoint(Ys.copy(e.center).sub(Uu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},en=new q,ku=new q,il=new q,Rn=new q,Nu=new q,rl=new q,Fu=new q,Am=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,en)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=en.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(en.copy(this.origin).addScaledVector(this.direction,t),en.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ku.copy(e).add(t).multiplyScalar(.5),il.copy(t).sub(e).normalize(),Rn.copy(this.origin).sub(ku);let n=e.distanceTo(t)*.5,a=-this.direction.dot(il),s=Rn.dot(this.direction),o=-Rn.dot(il),l=Rn.lengthSq(),c=Math.abs(1-a*a),h,d,p,x;if(c>0)if(h=a*o-s,d=a*s-o,x=n*c,h>=0)if(d>=-x)if(d<=x){let v=1/c;h*=v,d*=v,p=h*(h+a*d+2*s)+d*(a*h+d+2*o)+l}else d=n,h=Math.max(0,-(a*d+s)),p=-h*h+d*(d+2*o)+l;else d=-n,h=Math.max(0,-(a*d+s)),p=-h*h+d*(d+2*o)+l;else d<=-x?(h=Math.max(0,-(-a*n+s)),d=h>0?-n:Math.min(Math.max(-n,-o),n),p=-h*h+d*(d+2*o)+l):d<=x?(h=0,d=Math.min(Math.max(-n,-o),n),p=d*(d+2*o)+l):(h=Math.max(0,-(a*n+s)),d=h>0?n:Math.min(Math.max(-n,-o),n),p=-h*h+d*(d+2*o)+l);else d=a>0?-n:n,h=Math.max(0,-(a*d+s)),p=-h*h+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ku).addScaledVector(il,d),p}intersectSphere(e,t){en.subVectors(e.center,this.origin);let i=en.dot(this.direction),r=en.dot(en)-i*i,n=e.radius*e.radius;if(r>n)return null;let a=Math.sqrt(n-r),s=i-a,o=i+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,n,a,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),c>=0?(n=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(n=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),i>a||n>r||((n>i||isNaN(i))&&(i=n),(a<r||isNaN(r))&&(r=a),h>=0?(s=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(s=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,en)!==null}intersectTriangle(e,t,i,r,n){Nu.subVectors(t,e),rl.subVectors(i,e),Fu.crossVectors(Nu,rl);let a=this.direction.dot(Fu),s;if(a>0){if(r)return null;s=1}else if(a<0)s=-1,a=-a;else return null;Rn.subVectors(this.origin,e);let o=s*this.direction.dot(rl.crossVectors(Rn,rl));if(o<0)return null;let l=s*this.direction.dot(Nu.cross(Rn));if(l<0||o+l>a)return null;let c=-s*Rn.dot(Fu);return c<0?null:this.at(c/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class Kh{constructor(t,i,r,n,a,s,o,l,c,h,d,p,x,v,m,g){Kh.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,n,a,s,o,l,c,h,d,p,x,v,m,g)}set(t,i,r,n,a,s,o,l,c,h,d,p,x,v,m,g){let u=this.elements;return u[0]=t,u[4]=i,u[8]=r,u[12]=n,u[1]=a,u[5]=s,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=p,u[3]=x,u[7]=v,u[11]=m,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kh().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,n=1/Da.setFromMatrixColumn(t,0).length(),a=1/Da.setFromMatrixColumn(t,1).length(),s=1/Da.setFromMatrixColumn(t,2).length();return i[0]=r[0]*n,i[1]=r[1]*n,i[2]=r[2]*n,i[3]=0,i[4]=r[4]*a,i[5]=r[5]*a,i[6]=r[6]*a,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,n=t.y,a=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let p=s*h,x=s*d,v=o*h,m=o*d;i[0]=l*h,i[4]=-l*d,i[8]=c,i[1]=x+v*c,i[5]=p-m*c,i[9]=-o*l,i[2]=m-p*c,i[6]=v+x*c,i[10]=s*l}else if(t.order==="YXZ"){let p=l*h,x=l*d,v=c*h,m=c*d;i[0]=p+m*o,i[4]=v*o-x,i[8]=s*c,i[1]=s*d,i[5]=s*h,i[9]=-o,i[2]=x*o-v,i[6]=m+p*o,i[10]=s*l}else if(t.order==="ZXY"){let p=l*h,x=l*d,v=c*h,m=c*d;i[0]=p-m*o,i[4]=-s*d,i[8]=v+x*o,i[1]=x+v*o,i[5]=s*h,i[9]=m-p*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let p=s*h,x=s*d,v=o*h,m=o*d;i[0]=l*h,i[4]=v*c-x,i[8]=p*c+m,i[1]=l*d,i[5]=m*c+p,i[9]=x*c-v,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let p=s*l,x=s*c,v=o*l,m=o*c;i[0]=l*h,i[4]=m-p*d,i[8]=v*d+x,i[1]=d,i[5]=s*h,i[9]=-o*h,i[2]=-c*h,i[6]=x*d+v,i[10]=p-m*d}else if(t.order==="XZY"){let p=s*l,x=s*c,v=o*l,m=o*c;i[0]=l*h,i[4]=-d,i[8]=c*h,i[1]=p*d+m,i[5]=s*h,i[9]=x*d-v,i[2]=v*d-x,i[6]=o*h,i[10]=m*d+p}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vx,t,xx)}lookAt(t,i,r){let n=this.elements;return Yi.subVectors(t,i),Yi.lengthSq()===0&&(Yi.z=1),Yi.normalize(),Ln.crossVectors(r,Yi),Ln.lengthSq()===0&&(Math.abs(r.z)===1?Yi.x+=1e-4:Yi.z+=1e-4,Yi.normalize(),Ln.crossVectors(r,Yi)),Ln.normalize(),nl.crossVectors(Yi,Ln),n[0]=Ln.x,n[4]=nl.x,n[8]=Yi.x,n[1]=Ln.y,n[5]=nl.y,n[9]=Yi.y,n[2]=Ln.z,n[6]=nl.z,n[10]=Yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,n=i.elements,a=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],d=r[5],p=r[9],x=r[13],v=r[2],m=r[6],g=r[10],u=r[14],y=r[3],f=r[7],_=r[11],M=r[15],b=n[0],w=n[4],E=n[8],S=n[12],T=n[1],C=n[5],R=n[9],A=n[13],L=n[2],D=n[6],k=n[10],O=n[14],I=n[3],F=n[7],V=n[11],G=n[15];return a[0]=s*b+o*T+l*L+c*I,a[4]=s*w+o*C+l*D+c*F,a[8]=s*E+o*R+l*k+c*V,a[12]=s*S+o*A+l*O+c*G,a[1]=h*b+d*T+p*L+x*I,a[5]=h*w+d*C+p*D+x*F,a[9]=h*E+d*R+p*k+x*V,a[13]=h*S+d*A+p*O+x*G,a[2]=v*b+m*T+g*L+u*I,a[6]=v*w+m*C+g*D+u*F,a[10]=v*E+m*R+g*k+u*V,a[14]=v*S+m*A+g*O+u*G,a[3]=y*b+f*T+_*L+M*I,a[7]=y*w+f*C+_*D+M*F,a[11]=y*E+f*R+_*k+M*V,a[15]=y*S+f*A+_*O+M*G,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],n=t[8],a=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],x=t[14],v=t[3],m=t[7],g=t[11],u=t[15];return v*(+a*l*d-n*c*d-a*o*p+r*c*p+n*o*x-r*l*x)+m*(+i*l*x-i*c*p+a*s*p-n*s*x+n*c*h-a*l*h)+g*(+i*c*d-i*o*x-a*s*d+r*s*x+a*o*h-r*c*h)+u*(-n*o*h-i*l*d+i*o*p+n*s*d-r*s*p+r*l*h)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=i,n[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],x=t[11],v=t[12],m=t[13],g=t[14],u=t[15],y=d*g*c-m*p*c+m*l*x-o*g*x-d*l*u+o*p*u,f=v*p*c-h*g*c-v*l*x+s*g*x+h*l*u-s*p*u,_=h*m*c-v*d*c+v*o*x-s*m*x-h*o*u+s*d*u,M=v*d*l-h*m*l-v*o*p+s*m*p+h*o*g-s*d*g,b=i*y+r*f+n*_+a*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=y*w,t[1]=(m*p*a-d*g*a-m*n*x+r*g*x+d*n*u-r*p*u)*w,t[2]=(o*g*a-m*l*a+m*n*c-r*g*c-o*n*u+r*l*u)*w,t[3]=(d*l*a-o*p*a-d*n*c+r*p*c+o*n*x-r*l*x)*w,t[4]=f*w,t[5]=(h*g*a-v*p*a+v*n*x-i*g*x-h*n*u+i*p*u)*w,t[6]=(v*l*a-s*g*a-v*n*c+i*g*c+s*n*u-i*l*u)*w,t[7]=(s*p*a-h*l*a+h*n*c-i*p*c-s*n*x+i*l*x)*w,t[8]=_*w,t[9]=(v*d*a-h*m*a-v*r*x+i*m*x+h*r*u-i*d*u)*w,t[10]=(s*m*a-v*o*a+v*r*c-i*m*c-s*r*u+i*o*u)*w,t[11]=(h*o*a-s*d*a-h*r*c+i*d*c+s*r*x-i*o*x)*w,t[12]=M*w,t[13]=(h*m*n-v*d*n+v*r*p-i*m*p-h*r*g+i*d*g)*w,t[14]=(v*o*n-s*m*n-v*r*l+i*m*l+s*r*g-i*o*g)*w,t[15]=(s*d*n-h*o*n+h*r*l-i*d*l-s*r*p+i*o*p)*w,this}scale(t){let i=this.elements,r=t.x,n=t.y,a=t.z;return i[0]*=r,i[4]*=n,i[8]*=a,i[1]*=r,i[5]*=n,i[9]*=a,i[2]*=r,i[6]*=n,i[10]*=a,i[3]*=r,i[7]*=n,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,n))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),n=Math.sin(i),a=1-r,s=t.x,o=t.y,l=t.z,c=a*s,h=a*o;return this.set(c*s+r,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+r,h*l-n*s,0,c*l-n*o,h*l+n*s,a*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,n,a,s){return this.set(1,r,a,0,t,1,s,0,i,n,1,0,0,0,0,1),this}compose(t,i,r){let n=this.elements,a=i._x,s=i._y,o=i._z,l=i._w,c=a+a,h=s+s,d=o+o,p=a*c,x=a*h,v=a*d,m=s*h,g=s*d,u=o*d,y=l*c,f=l*h,_=l*d,M=r.x,b=r.y,w=r.z;return n[0]=(1-(m+u))*M,n[1]=(x+_)*M,n[2]=(v-f)*M,n[3]=0,n[4]=(x-_)*b,n[5]=(1-(p+u))*b,n[6]=(g+y)*b,n[7]=0,n[8]=(v+f)*w,n[9]=(g-y)*w,n[10]=(1-(p+m))*w,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,i,r){let n=this.elements,a=Da.set(n[0],n[1],n[2]).length(),s=Da.set(n[4],n[5],n[6]).length(),o=Da.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],vr.copy(this);let l=1/a,c=1/s,h=1/o;return vr.elements[0]*=l,vr.elements[1]*=l,vr.elements[2]*=l,vr.elements[4]*=c,vr.elements[5]*=c,vr.elements[6]*=c,vr.elements[8]*=h,vr.elements[9]*=h,vr.elements[10]*=h,i.setFromRotationMatrix(vr),r.x=a,r.y=s,r.z=o,this}makePerspective(t,i,r,n,a,s,o=Ir,l=!1){let c=this.elements,h=2*a/(i-t),d=2*a/(r-n),p=(i+t)/(i-t),x=(r+n)/(r-n),v,m;if(l)v=a/(s-a),m=s*a/(s-a);else if(o===Ir)v=-(s+a)/(s-a),m=-2*s*a/(s-a);else if(o===Ul)v=-s/(s-a),m=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,r,n,a,s,o=Ir,l=!1){let c=this.elements,h=2/(i-t),d=2/(r-n),p=-(i+t)/(i-t),x=-(r+n)/(r-n),v,m;if(l)v=1/(s-a),m=s/(s-a);else if(o===Ir)v=-2/(s-a),m=-(s+a)/(s-a);else if(o===Ul)v=-1/(s-a),m=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let n=0;n<16;n++)if(i[n]!==r[n])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Da=new q,vr=new Ft,vx=new q(0,0,0),xx=new q(1,1,1),Ln=new q,nl=new q,Yi=new q,mp=new Ft,gp=new yr,kr=class Cm{constructor(t=0,i=0,r=0,n=Cm.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,n=this._order){return this._x=t,this._y=i,this._z=r,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let n=t.elements,a=n[0],s=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],p=n[6],x=n[10];switch(i){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(At(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-At(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-At(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return mp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mp,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return gp.setFromEuler(this),this.setFromQuaternion(gp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kr.DEFAULT_ORDER="XYZ";var Rm=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_x=0,vp=new q,Ua=new yr,tn=new Ft,al=new q,Ks=new q,yx=new q,bx=new yr,xp=new q(1,0,0),_p=new q(0,1,0),yp=new q(0,0,1),bp={type:"added"},Mx={type:"removed"},ka={type:"childadded",child:null},zu={type:"childremoved",child:null},Bi=class Ll extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ll.DEFAULT_UP.clone();let t=new q,i=new kr,r=new yr,n=new q(1,1,1);function a(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(a),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ft},normalMatrix:{value:new _t}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=Ll.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ll.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return Ua.setFromAxisAngle(t,i),this.quaternion.multiply(Ua),this}rotateOnWorldAxis(t,i){return Ua.setFromAxisAngle(t,i),this.quaternion.premultiply(Ua),this}rotateX(t){return this.rotateOnAxis(xp,t)}rotateY(t){return this.rotateOnAxis(_p,t)}rotateZ(t){return this.rotateOnAxis(yp,t)}translateOnAxis(t,i){return vp.copy(t).applyQuaternion(this.quaternion),this.position.add(vp.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(xp,t)}translateY(t){return this.translateOnAxis(_p,t)}translateZ(t){return this.translateOnAxis(yp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?al.copy(t):al.set(t,i,r);let n=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(Ks,al,this.up):tn.lookAt(al,Ks,this.up),this.quaternion.setFromRotationMatrix(tn),n&&(tn.extractRotation(n.matrixWorld),Ua.setFromRotationMatrix(tn),this.quaternion.premultiply(Ua.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bp),ka.child=t,this.dispatchEvent(ka),ka.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Mx),zu.child=t,this.dispatchEvent(zu),zu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bp),ka.child=t,this.dispatchEvent(ka),ka.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,n=this.children.length;r<n;r++){let a=this.children[r].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,yx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,bx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),d=s(t.shapes),p=s(t.skeletons),x=s(t.animations),v=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),d.length>0&&(r.shapes=d),p.length>0&&(r.skeletons=p),x.length>0&&(r.animations=x),v.length>0&&(r.nodes=v)}return r.object=n,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let n=t.children[r];this.add(n.clone())}return this}};Bi.DEFAULT_UP=new q(0,1,0);Bi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xr=new q,rn=new q,Ou=new q,nn=new q,Na=new q,Fa=new q,Mp=new q,Bu=new q,Hu=new q,Vu=new q,Gu=new Ct,$u=new Ct,Wu=new Ct,ja=class qa{constructor(t=new q,i=new q,r=new q){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,n){n.subVectors(r,i),xr.subVectors(t,i),n.cross(xr);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,i,r,n,a){xr.subVectors(n,i),rn.subVectors(r,i),Ou.subVectors(t,i);let s=xr.dot(xr),o=xr.dot(rn),l=xr.dot(Ou),c=rn.dot(rn),h=rn.dot(Ou),d=s*c-o*o;if(d===0)return a.set(0,0,0),null;let p=1/d,x=(c*l-o*h)*p,v=(s*h-o*l)*p;return a.set(1-x-v,v,x)}static containsPoint(t,i,r,n){return this.getBarycoord(t,i,r,n,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(t,i,r,n,a,s,o,l){return this.getBarycoord(t,i,r,n,nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,nn.x),l.addScaledVector(s,nn.y),l.addScaledVector(o,nn.z),l)}static getInterpolatedAttribute(t,i,r,n,a,s){return Gu.setScalar(0),$u.setScalar(0),Wu.setScalar(0),Gu.fromBufferAttribute(t,i),$u.fromBufferAttribute(t,r),Wu.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(Gu,a.x),s.addScaledVector($u,a.y),s.addScaledVector(Wu,a.z),s}static isFrontFacing(t,i,r,n){return xr.subVectors(r,i),rn.subVectors(t,i),xr.cross(rn).dot(n)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,n){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,i,r,n){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xr.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),xr.cross(rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return qa.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,n,a){return qa.getInterpolation(t,this.a,this.b,this.c,i,r,n,a)}containsPoint(t){return qa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,n=this.b,a=this.c,s,o;Na.subVectors(n,r),Fa.subVectors(a,r),Bu.subVectors(t,r);let l=Na.dot(Bu),c=Fa.dot(Bu);if(l<=0&&c<=0)return i.copy(r);Hu.subVectors(t,n);let h=Na.dot(Hu),d=Fa.dot(Hu);if(h>=0&&d<=h)return i.copy(n);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return s=l/(l-h),i.copy(r).addScaledVector(Na,s);Vu.subVectors(t,a);let x=Na.dot(Vu),v=Fa.dot(Vu);if(v>=0&&x<=v)return i.copy(a);let m=x*c-l*v;if(m<=0&&c>=0&&v<=0)return o=c/(c-v),i.copy(r).addScaledVector(Fa,o);let g=h*v-x*d;if(g<=0&&d-h>=0&&x-v>=0)return Mp.subVectors(a,n),o=(d-h)/(d-h+(x-v)),i.copy(n).addScaledVector(Mp,o);let u=1/(g+m+p);return s=m*u,o=p*u,i.copy(r).addScaledVector(Na,s).addScaledVector(Fa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},sl={h:0,s:0,l:0};function ju(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var je=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Dt.workingColorSpace){if(e=ox(e,1),t=At(t,0,1),i=At(i,0,1),t===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=ju(a,n,e+1/3),this.g=ju(a,n,e),this.b=ju(a,n,e-1/3)}return Dt.colorSpaceToWorking(this,r),this}setStyle(e,t=ci){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=r[1],s=r[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ci){let i=Lm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=on(e.r),this.g=on(e.g),this.b=on(e.b),this}copyLinearToSRGB(e){return this.r=Ka(e.r),this.g=Ka(e.g),this.b=Ka(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return Dt.workingToColorSpace(Ii.copy(this),e),Math.round(At(Ii.r*255,0,255))*65536+Math.round(At(Ii.g*255,0,255))*256+Math.round(At(Ii.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Ii.copy(this),t);let i=Ii.r,r=Ii.g,n=Ii.b,a=Math.max(i,r,n),s=Math.min(i,r,n),o,l,c=(s+a)/2;if(s===a)o=0,l=0;else{let h=a-s;switch(l=c<=.5?h/(a+s):h/(2-a-s),a){case i:o=(r-n)/h+(r<n?6:0);break;case r:o=(n-i)/h+2;break;case n:o=(i-r)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Ii.copy(this),t),e.r=Ii.r,e.g=Ii.g,e.b=Ii.b,e}getStyle(e=ci){Dt.workingToColorSpace(Ii.copy(this),e);let t=Ii.r,i=Ii.g,r=Ii.b;return e!==ci?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(sl);let i=Cu(In.h,sl.h,t),r=Cu(In.s,sl.s,t),n=Cu(In.l,sl.l,t);return this.setHSL(i,r,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*r,this.g=n[1]*t+n[4]*i+n[7]*r,this.b=n[2]*t+n[5]*i+n[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ii=new je;je.NAMES=Lm;var Sx=0,oa=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=Pr,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oh,this.blendDst=lh,this.blendEquation=ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=Ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Pr&&(i.blending=this.blending),this.side!==Fn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==oh&&(i.blendSrc=this.blendSrc),this.blendDst!==lh&&(i.blendDst=this.blendDst),this.blendEquation!==ia&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ja&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ca&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ca&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ca&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){let a=[];for(let s in n){let o=n[s];delete o.metadata,a.push(o)}return a}if(t){let n=r(e.textures),a=r(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hn=class extends oa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kr,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},li=new q,ol=new ut,wx=0,ii=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zh,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ol.fromBufferAttribute(this,t),ol.applyMatrix3(e),this.setXY(t,ol.x,ol.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyMatrix3(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyMatrix4(e),this.setXYZ(t,li.x,li.y,li.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.applyNormalMatrix(e),this.setXYZ(t,li.x,li.y,li.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)li.fromBufferAttribute(this,t),li.transformDirection(e),this.setXYZ(t,li.x,li.y,li.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Lr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),r=Ht(r,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zh&&(e.usage=this.usage),e}},Im=class extends ii{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Pm=class extends ii{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Vt=class extends ii{constructor(e,t,i){super(new Float32Array(e),t,i)}},Tx=0,ar=new Ft,qu=new Bi,za=new q,Ki=new sa,Js=new sa,yi=new q,ri=class Dm extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wm(t)?Pm:Im)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new _t().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ar.makeRotationFromQuaternion(t),this.applyMatrix4(ar),this}rotateX(t){return ar.makeRotationX(t),this.applyMatrix4(ar),this}rotateY(t){return ar.makeRotationY(t),this.applyMatrix4(ar),this}rotateZ(t){return ar.makeRotationZ(t),this.applyMatrix4(ar),this}translate(t,i,r){return ar.makeTranslation(t,i,r),this.applyMatrix4(ar),this}scale(t,i,r){return ar.makeScale(t,i,r),this.applyMatrix4(ar),this}lookAt(t){return qu.lookAt(t),qu.updateMatrix(),this.applyMatrix4(qu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(za).negate(),this.translate(za.x,za.y,za.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let n=0,a=t.length;n<a;n++){let s=t[n];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Vt(r,3))}else{let r=Math.min(t.length,i.count);for(let n=0;n<r;n++){let a=t[n];i.setXYZ(n,a.x,a.y,a.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,n=i.length;r<n;r++){let a=i[r];Ki.setFromBufferAttribute(a),this.morphTargetsRelative?(yi.addVectors(this.boundingBox.min,Ki.min),this.boundingBox.expandByPoint(yi),yi.addVectors(this.boundingBox.max,Ki.max),this.boundingBox.expandByPoint(yi)):(this.boundingBox.expandByPoint(Ki.min),this.boundingBox.expandByPoint(Ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ol);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let r=this.boundingSphere.center;if(Ki.setFromBufferAttribute(t),i)for(let a=0,s=i.length;a<s;a++){let o=i[a];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(yi.addVectors(Ki.min,Js.min),Ki.expandByPoint(yi),yi.addVectors(Ki.max,Js.max),Ki.expandByPoint(yi)):(Ki.expandByPoint(Js.min),Ki.expandByPoint(Js.max))}Ki.getCenter(r);let n=0;for(let a=0,s=t.count;a<s;a++)yi.fromBufferAttribute(t,a),n=Math.max(n,r.distanceToSquared(yi));if(i)for(let a=0,s=i.length;a<s;a++){let o=i[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yi.fromBufferAttribute(o,c),l&&(za.fromBufferAttribute(t,c),yi.add(za)),n=Math.max(n,r.distanceToSquared(yi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,n=i.normal,a=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ii(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<r.count;E++)o[E]=new q,l[E]=new q;let c=new q,h=new q,d=new q,p=new ut,x=new ut,v=new ut,m=new q,g=new q;function u(E,S,T){c.fromBufferAttribute(r,E),h.fromBufferAttribute(r,S),d.fromBufferAttribute(r,T),p.fromBufferAttribute(a,E),x.fromBufferAttribute(a,S),v.fromBufferAttribute(a,T),h.sub(c),d.sub(c),x.sub(p),v.sub(p);let C=1/(x.x*v.y-v.x*x.y);isFinite(C)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(C),g.copy(d).multiplyScalar(x.x).addScaledVector(h,-v.x).multiplyScalar(C),o[E].add(m),o[S].add(m),o[T].add(m),l[E].add(g),l[S].add(g),l[T].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,S=y.length;E<S;++E){let T=y[E],C=T.start,R=T.count;for(let A=C,L=C+R;A<L;A+=3)u(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let f=new q,_=new q,M=new q,b=new q;function w(E){M.fromBufferAttribute(n,E),b.copy(M);let S=o[E];f.copy(S),f.sub(M.multiplyScalar(M.dot(S))).normalize(),_.crossVectors(b,S);let T=_.dot(l[E])<0?-1:1;s.setXYZW(E,f.x,f.y,f.z,T)}for(let E=0,S=y.length;E<S;++E){let T=y[E],C=T.start,R=T.count;for(let A=C,L=C+R;A<L;A+=3)w(t.getX(A+0)),w(t.getX(A+1)),w(t.getX(A+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ii(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let p=0,x=r.count;p<x;p++)r.setXYZ(p,0,0,0);let n=new q,a=new q,s=new q,o=new q,l=new q,c=new q,h=new q,d=new q;if(t)for(let p=0,x=t.count;p<x;p+=3){let v=t.getX(p+0),m=t.getX(p+1),g=t.getX(p+2);n.fromBufferAttribute(i,v),a.fromBufferAttribute(i,m),s.fromBufferAttribute(i,g),h.subVectors(s,a),d.subVectors(n,a),h.cross(d),o.fromBufferAttribute(r,v),l.fromBufferAttribute(r,m),c.fromBufferAttribute(r,g),o.add(h),l.add(h),c.add(h),r.setXYZ(v,o.x,o.y,o.z),r.setXYZ(m,l.x,l.y,l.z),r.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,x=i.count;p<x;p+=3)n.fromBufferAttribute(i,p+0),a.fromBufferAttribute(i,p+1),s.fromBufferAttribute(i,p+2),h.subVectors(s,a),d.subVectors(n,a),h.cross(d),r.setXYZ(p+0,h.x,h.y,h.z),r.setXYZ(p+1,h.x,h.y,h.z),r.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)yi.fromBufferAttribute(t,i),yi.normalize(),t.setXYZ(i,yi.x,yi.y,yi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h),x=0,v=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?x=l[m]*o.data.stride+o.offset:x=l[m]*h;for(let u=0;u<h;u++)p[v++]=c[x++]}return new ii(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Dm,r=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,r);i.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let p=c[h],x=t(p,r);l.push(x)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let x=c[d];h.push(x.toJSON(t.data))}h.length>0&&(n[l]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(i))}let a=t.morphAttributes;for(let c in a){let h=[],d=a[c];for(let p=0,x=d.length;p<x;p++)h.push(d[p].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sp=new Ft,Yn=new Am,ll=new Ol,wp=new q,cl=new q,ul=new q,hl=new q,Xu=new q,dl=new q,Tp=new q,fl=new q,Ot=class extends Bi{constructor(e=new ri,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(n&&s){dl.set(0,0,0);for(let o=0,l=n.length;o<l;o++){let c=s[o],h=n[o];c!==0&&(Xu.fromBufferAttribute(h,e),a?dl.addScaledVector(Xu,c):dl.addScaledVector(Xu.sub(t),c))}t.add(dl)}return t}raycast(e,t){let i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ll.copy(i.boundingSphere),ll.applyMatrix4(n),Yn.copy(e.ray).recast(e.near),!(ll.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(ll,wp)===null||Yn.origin.distanceToSquared(wp)>(e.far-e.near)**2))&&(Sp.copy(n).invert(),Yn.copy(e.ray).applyMatrix4(Sp),!(i.boundingBox!==null&&Yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yn)))}_computeIntersections(e,t,i){let r,n=this.geometry,a=this.material,s=n.index,o=n.attributes.position,l=n.attributes.uv,c=n.attributes.uv1,h=n.attributes.normal,d=n.groups,p=n.drawRange;if(s!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let m=d[x],g=a[m.materialIndex],u=Math.max(m.start,p.start),y=Math.min(s.count,Math.min(m.start+m.count,p.start+p.count));for(let f=u,_=y;f<_;f+=3){let M=s.getX(f),b=s.getX(f+1),w=s.getX(f+2);r=pl(this,g,e,i,l,c,h,M,b,w),r&&(r.faceIndex=Math.floor(f/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),v=Math.min(s.count,p.start+p.count);for(let m=x,g=v;m<g;m+=3){let u=s.getX(m),y=s.getX(m+1),f=s.getX(m+2);r=pl(this,a,e,i,l,c,h,u,y,f),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let m=d[x],g=a[m.materialIndex],u=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let f=u,_=y;f<_;f+=3){let M=f,b=f+1,w=f+2;r=pl(this,g,e,i,l,c,h,M,b,w),r&&(r.faceIndex=Math.floor(f/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=x,g=v;m<g;m+=3){let u=m,y=m+1,f=m+2;r=pl(this,a,e,i,l,c,h,u,y,f),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Ex(e,t,i,r,n,a,s,o){let l;if(t.side===bi?l=r.intersectTriangle(s,a,n,!0,o):l=r.intersectTriangle(n,a,s,t.side===Fn,o),l===null)return null;fl.copy(o),fl.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo(fl);return c<i.near||c>i.far?null:{distance:c,point:fl.clone(),object:e}}function pl(e,t,i,r,n,a,s,o,l,c){e.getVertexPosition(o,cl),e.getVertexPosition(l,ul),e.getVertexPosition(c,hl);let h=Ex(e,t,i,r,cl,ul,hl,Tp);if(h){let d=new q;ja.getBarycoord(Tp,cl,ul,hl,d),n&&(h.uv=ja.getInterpolatedAttribute(n,o,l,c,d,new ut)),a&&(h.uv1=ja.getInterpolatedAttribute(a,o,l,c,d,new ut)),s&&(h.normal=ja.getInterpolatedAttribute(s,o,l,c,d,new q),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new q,materialIndex:0};ja.getNormal(cl,ul,hl,p.normal),h.face=p,h.barycoord=d}return h}var ho=class Um extends ri{constructor(t=1,i=1,r=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],d=[],p=0,x=0;v("z","y","x",-1,-1,r,i,t,s,a,0),v("z","y","x",1,-1,r,i,-t,s,a,1),v("x","z","y",1,1,t,r,i,n,s,2),v("x","z","y",1,-1,t,r,-i,n,s,3),v("x","y","z",1,-1,t,i,r,n,a,4),v("x","y","z",-1,-1,t,i,-r,n,a,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(d,2));function v(m,g,u,y,f,_,M,b,w,E,S){let T=_/w,C=M/E,R=_/2,A=M/2,L=b/2,D=w+1,k=E+1,O=0,I=0,F=new q;for(let V=0;V<k;V++){let G=V*C-A;for(let J=0;J<D;J++){let _e=J*T-R;F[m]=_e*y,F[g]=G*f,F[u]=L,c.push(F.x,F.y,F.z),F[m]=0,F[g]=0,F[u]=b>0?1:-1,h.push(F.x,F.y,F.z),d.push(J/w),d.push(1-V/E),O+=1}}for(let V=0;V<E;V++)for(let G=0;G<w;G++){let J=p+G+D*V,_e=p+G+D*(V+1),ie=p+(G+1)+D*(V+1),$=p+(G+1)+D*V;l.push(J,_e,$),l.push(_e,ie,$),I+=6}o.addGroup(x,I,S),x+=I,p+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Um(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function is(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let n=e[i][r];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=n.clone():Array.isArray(n)?t[i][r]=n.slice():t[i][r]=n}}return t}function Oi(e){let t={};for(let i=0;i<e.length;i++){let r=is(e[i]);for(let n in r)t[n]=r[n]}return t}function Ax(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function km(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Dt.workingColorSpace}var Cx={clone:is,merge:Oi},Rx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mi=class extends oa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rx,this.fragmentShader=Lx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=is(e.uniforms),this.uniformsGroups=Ax(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let n=this.uniforms[r].value;n&&n.isTexture?t.uniforms[r]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[r]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[r]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[r]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[r]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[r]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[r]={type:"m4",value:n.toArray()}:t.uniforms[r]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Nm=class extends Bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Ir,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pn=new q,Ep=new ut,Ap=new ut,sr=class extends Nm{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Au*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yh*2*Math.atan(Math.tan(Au*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z)}getViewSize(e,t){return this.getViewBounds(e,Ep,Ap),t.subVectors(Ap,Ep)}setViewOffset(e,t,i,r,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Au*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,n=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;n+=a.offsetX*r/o,t-=a.offsetY*i/l,r*=a.width/o,i*=a.height/l}let s=this.filmOffset;s!==0&&(n+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Oa=-90,Ba=1,Ix=class extends Bi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sr(Oa,Ba,e,t);r.layers=this.layers,this.add(r);let n=new sr(Oa,Ba,e,t);n.layers=this.layers,this.add(n);let a=new sr(Oa,Ba,e,t);a.layers=this.layers,this.add(a);let s=new sr(Oa,Ba,e,t);s.layers=this.layers,this.add(s);let o=new sr(Oa,Ba,e,t);o.layers=this.layers,this.add(o);let l=new sr(Oa,Ba,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,n,a,s,o]=t;for(let l of t)this.remove(l);if(e===Ir)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ul)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,s,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,n),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(h,d,p),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Fm=class extends br{constructor(e=[],t=Qa,i,r,n,a,s,o,l,c){super(e,t,i,r,n,a,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Px=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Fm(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ho(5,5,5),n=new Mi({name:"CubemapFromEquirect",uniforms:is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bi,blending:Un});n.uniforms.tEquirect.value=t;let a=new Ot(r,n),s=t.minFilter;return t.minFilter===aa&&(t.minFilter=or),new Ix(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(n)}},Za=class extends Bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dx={type:"move"},Zu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Za,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Za,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Za,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,n=null,a=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Dx)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Za;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},zm=class Om{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new je(t),this.near=i,this.far=r}clone(){return new Om(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ns=class extends Bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kr,this.environmentIntensity=1,this.environmentRotation=new kr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ux=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zh,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,n=this.stride;r<n;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},zi=new q,Cp=class Bm{constructor(t,i,r,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)zi.fromBufferAttribute(this,i),zi.applyMatrix4(t),this.setXYZ(i,zi.x,zi.y,zi.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)zi.fromBufferAttribute(this,i),zi.applyNormalMatrix(t),this.setXYZ(i,zi.x,zi.y,zi.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)zi.fromBufferAttribute(this,i),zi.transformDirection(t),this.setXYZ(i,zi.x,zi.y,zi.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=Lr(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=Ht(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=Ht(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=Ht(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=Ht(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=Ht(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Lr(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Lr(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Lr(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Lr(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ht(i,this.array),r=Ht(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ht(i,this.array),r=Ht(r,this.array),n=Ht(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=n,this}setXYZW(t,i,r,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ht(i,this.array),r=Ht(r,this.array),n=Ht(n,this.array),a=Ht(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[n+a])}return new ii(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Bm(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ld=class extends oa{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ha,Qs=new q,Va=new q,Ga=new q,$a=new ut,eo=new ut,Hm=new Ft,ml=new q,to=new q,gl=new q,Rp=new ut,Yu=new ut,Lp=new ut,Vm=class extends Bi{constructor(e=new ld){if(super(),this.isSprite=!0,this.type="Sprite",Ha===void 0){Ha=new ri;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ux(t,5);Ha.setIndex([0,1,2,0,2,3]),Ha.setAttribute("position",new Cp(i,3,0,!1)),Ha.setAttribute("uv",new Cp(i,2,3,!1))}this.geometry=Ha,this.material=e,this.center=new ut(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Va.setFromMatrixScale(this.matrixWorld),Hm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ga.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Va.multiplyScalar(-Ga.z);let i=this.material.rotation,r,n;i!==0&&(n=Math.cos(i),r=Math.sin(i));let a=this.center;vl(ml.set(-.5,-.5,0),Ga,a,Va,r,n),vl(to.set(.5,-.5,0),Ga,a,Va,r,n),vl(gl.set(.5,.5,0),Ga,a,Va,r,n),Rp.set(0,0),Yu.set(1,0),Lp.set(1,1);let s=e.ray.intersectTriangle(ml,to,gl,!1,Qs);if(s===null&&(vl(to.set(-.5,.5,0),Ga,a,Va,r,n),Yu.set(0,1),s=e.ray.intersectTriangle(ml,gl,to,!1,Qs),s===null))return;let o=e.ray.origin.distanceTo(Qs);o<e.near||o>e.far||t.push({distance:o,point:Qs.clone(),uv:ja.getInterpolation(Qs,ml,to,gl,Rp,Yu,Lp,new ut),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function vl(e,t,i,r,n,a){$a.subVectors(e,i).addScalar(.5).multiply(r),n!==void 0?(eo.x=a*$a.x-n*$a.y,eo.y=n*$a.x+a*$a.y):eo.copy($a),e.copy(t),e.x+=eo.x,e.y+=eo.y,e.applyMatrix4(Hm)}var Gm=class extends br{constructor(e=null,t=1,i=1,r,n,a,s,o,l=Ji,c=Ji,h,d){super(null,a,s,o,l,c,r,n,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ku=new q,kx=new q,Nx=new _t,ea=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ku.subVectors(i,t).cross(kx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ku),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/r;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Nx.getNormalMatrix(e),r=this.coplanarPoint(Ku).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kn=new Ol,Fx=new ut(.5,.5),xl=new q,fo=class{constructor(e=new ea,t=new ea,i=new ea,r=new ea,n=new ea,a=new ea){this.planes=[e,t,i,r,n,a]}set(e,t,i,r,n,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(n),s[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ir,i=!1){let r=this.planes,n=e.elements,a=n[0],s=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],p=n[7],x=n[8],v=n[9],m=n[10],g=n[11],u=n[12],y=n[13],f=n[14],_=n[15];if(r[0].setComponents(l-a,p-c,g-x,_-u).normalize(),r[1].setComponents(l+a,p+c,g+x,_+u).normalize(),r[2].setComponents(l+s,p+h,g+v,_+y).normalize(),r[3].setComponents(l-s,p-h,g-v,_-y).normalize(),i)r[4].setComponents(o,d,m,f).normalize(),r[5].setComponents(l-o,p-d,g-m,_-f).normalize();else if(r[4].setComponents(l-o,p-d,g-m,_-f).normalize(),t===Ir)r[5].setComponents(l+o,p+d,g+m,_+f).normalize();else if(t===Ul)r[5].setComponents(o,d,m,f).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(e){Kn.center.set(0,0,0);let t=Fx.distanceTo(e.center);return Kn.radius=.7071067811865476+t,Kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(xl.x=r.normal.x>0?e.max.x:e.min.x,xl.y=r.normal.y>0?e.max.y:e.min.y,xl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bl=class extends oa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nl=new q,Fl=new q,Ip=new Ft,io=new Am,_l=new Ol,Ju=new q,Pp=new q,zx=class extends Bi{constructor(e=new ri,t=new Bl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,n=t.count;r<n;r++)Nl.fromBufferAttribute(t,r-1),Fl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Nl.distanceTo(Fl);e.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,n=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(r),_l.radius+=n,e.ray.intersectsSphere(_l)===!1)return;Ip.copy(r).invert(),io.copy(e.ray).applyMatrix4(Ip);let s=n/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=d,v=p-1;x<v;x+=l){let m=c.getX(x),g=c.getX(x+1),u=yl(this,e,io,o,m,g,x);u&&t.push(u)}if(this.isLineLoop){let x=c.getX(p-1),v=c.getX(d),m=yl(this,e,io,o,x,v,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,v=p-1;x<v;x+=l){let m=yl(this,e,io,o,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=yl(this,e,io,o,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yl(e,t,i,r,n,a,s){let o=e.geometry.attributes.position;if(Nl.fromBufferAttribute(o,n),Fl.fromBufferAttribute(o,a),i.distanceSqToSegment(Nl,Fl,Ju,Pp)>r)return;Ju.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(Ju);if(!(l<t.near||l>t.far))return{distance:l,point:Pp.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var Dp=new q,Up=new q,cd=class extends zx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,n=t.count;r<n;r+=2)Dp.fromBufferAttribute(t,r),Up.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Dp.distanceTo(Up);e.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Hl=class extends br{constructor(e,t,i=ln,r,n,a,s=Ji,o=Ji,l,c=oo,h=1){if(c!==oo&&c!==lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,n,a,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new od(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},$m=class extends br{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ud=class Wm extends ri{constructor(t=1,i=1,r=1,n=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),a=Math.floor(a);let h=[],d=[],p=[],x=[],v=0,m=[],g=r/2,u=0;y(),s===!1&&(t>0&&f(!0),i>0&&f(!1)),this.setIndex(h),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(p,3)),this.setAttribute("uv",new Vt(x,2));function y(){let _=new q,M=new q,b=0,w=(i-t)/r;for(let E=0;E<=a;E++){let S=[],T=E/a,C=T*(i-t)+t;for(let R=0;R<=n;R++){let A=R/n,L=A*l+o,D=Math.sin(L),k=Math.cos(L);M.x=C*D,M.y=-T*r+g,M.z=C*k,d.push(M.x,M.y,M.z),_.set(D,w,k).normalize(),p.push(_.x,_.y,_.z),x.push(A,1-T),S.push(v++)}m.push(S)}for(let E=0;E<n;E++)for(let S=0;S<a;S++){let T=m[S][E],C=m[S+1][E],R=m[S+1][E+1],A=m[S][E+1];(t>0||S!==0)&&(h.push(T,C,A),b+=3),(i>0||S!==a-1)&&(h.push(C,R,A),b+=3)}c.addGroup(u,b,0),u+=b}function f(_){let M=v,b=new ut,w=new q,E=0,S=_===!0?t:i,T=_===!0?1:-1;for(let R=1;R<=n;R++)d.push(0,g*T,0),p.push(0,T,0),x.push(.5,.5),v++;let C=v;for(let R=0;R<=n;R++){let A=R/n*l+o,L=Math.cos(A),D=Math.sin(A);w.x=S*D,w.y=g*T,w.z=S*L,d.push(w.x,w.y,w.z),p.push(0,T,0),b.x=L*.5+.5,b.y=D*.5*T+.5,x.push(b.x,b.y),v++}for(let R=0;R<n;R++){let A=M+R,L=C+R;_===!0?h.push(L,L+1,A):h.push(L+1,L,A),E+=3}c.addGroup(u,E,_===!0?1:2),u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ox=class jm extends ri{constructor(t=[],i=[],r=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:n};let a=[],s=[];o(n),c(r),h(),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(a.slice(),3)),this.setAttribute("uv",new Vt(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let f=new q,_=new q,M=new q;for(let b=0;b<i.length;b+=3)x(i[b+0],f),x(i[b+1],_),x(i[b+2],M),l(f,_,M,y)}function l(y,f,_,M){let b=M+1,w=[];for(let E=0;E<=b;E++){w[E]=[];let S=y.clone().lerp(_,E/b),T=f.clone().lerp(_,E/b),C=b-E;for(let R=0;R<=C;R++)R===0&&E===b?w[E][R]=S:w[E][R]=S.clone().lerp(T,R/C)}for(let E=0;E<b;E++)for(let S=0;S<2*(b-E)-1;S++){let T=Math.floor(S/2);S%2===0?(p(w[E][T+1]),p(w[E+1][T]),p(w[E][T])):(p(w[E][T+1]),p(w[E+1][T+1]),p(w[E+1][T]))}}function c(y){let f=new q;for(let _=0;_<a.length;_+=3)f.x=a[_+0],f.y=a[_+1],f.z=a[_+2],f.normalize().multiplyScalar(y),a[_+0]=f.x,a[_+1]=f.y,a[_+2]=f.z}function h(){let y=new q;for(let f=0;f<a.length;f+=3){y.x=a[f+0],y.y=a[f+1],y.z=a[f+2];let _=g(y)/2/Math.PI+.5,M=u(y)/Math.PI+.5;s.push(_,1-M)}v(),d()}function d(){for(let y=0;y<s.length;y+=6){let f=s[y+0],_=s[y+2],M=s[y+4],b=Math.max(f,_,M),w=Math.min(f,_,M);b>.9&&w<.1&&(f<.2&&(s[y+0]+=1),_<.2&&(s[y+2]+=1),M<.2&&(s[y+4]+=1))}}function p(y){a.push(y.x,y.y,y.z)}function x(y,f){let _=y*3;f.x=t[_+0],f.y=t[_+1],f.z=t[_+2]}function v(){let y=new q,f=new q,_=new q,M=new q,b=new ut,w=new ut,E=new ut;for(let S=0,T=0;S<a.length;S+=9,T+=6){y.set(a[S+0],a[S+1],a[S+2]),f.set(a[S+3],a[S+4],a[S+5]),_.set(a[S+6],a[S+7],a[S+8]),b.set(s[T+0],s[T+1]),w.set(s[T+2],s[T+3]),E.set(s[T+4],s[T+5]),M.copy(y).add(f).add(_).divideScalar(3);let C=g(M);m(b,T+0,y,C),m(w,T+2,f,C),m(E,T+4,_,C)}}function m(y,f,_,M){M<0&&y.x===1&&(s[f]=y.x-1),_.x===0&&_.z===0&&(s[f]=M/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jm(t.vertices,t.indices,t.radius,t.details)}},qm=class Xm extends Ox{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,n=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Xm(t.radius,t.detail)}},Mr=class Zm extends ri{constructor(t=1,i=1,r=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:n};let a=t/2,s=i/2,o=Math.floor(r),l=Math.floor(n),c=o+1,h=l+1,d=t/o,p=i/l,x=[],v=[],m=[],g=[];for(let u=0;u<h;u++){let y=u*p-s;for(let f=0;f<c;f++){let _=f*d-a;v.push(_,-y,0),m.push(0,0,1),g.push(f/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<o;y++){let f=y+c*u,_=y+c*(u+1),M=y+1+c*(u+1),b=y+1+c*u;x.push(f,_,b),x.push(_,M,b)}this.setIndex(x),this.setAttribute("position",new Vt(v,3)),this.setAttribute("normal",new Vt(m,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zm(t.width,t.height,t.widthSegments,t.heightSegments)}},Vl=class Ym extends ri{constructor(t=1,i=32,r=16,n=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),c=0,h=[],d=new q,p=new q,x=[],v=[],m=[],g=[];for(let u=0;u<=r;u++){let y=[],f=u/r,_=0;u===0&&s===0?_=.5/i:u===r&&l===Math.PI&&(_=-.5/i);for(let M=0;M<=i;M++){let b=M/i;d.x=-t*Math.cos(n+b*a)*Math.sin(s+f*o),d.y=t*Math.cos(s+f*o),d.z=t*Math.sin(n+b*a)*Math.sin(s+f*o),v.push(d.x,d.y,d.z),p.copy(d).normalize(),m.push(p.x,p.y,p.z),g.push(b+_,1-f),y.push(c++)}h.push(y)}for(let u=0;u<r;u++)for(let y=0;y<i;y++){let f=h[u][y+1],_=h[u][y],M=h[u+1][y],b=h[u+1][y+1];(u!==0||s>0)&&x.push(f,_,b),(u!==r-1||l<Math.PI)&&x.push(_,M,b)}this.setIndex(x),this.setAttribute("position",new Vt(v,3)),this.setAttribute("normal",new Vt(m,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ym(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},po=class extends oa{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_m,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kr,this.combine=ed,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Bx=class extends oa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hx=class extends oa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Vx(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Gl=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],n=t[i-1];i:{e:{let a;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<n)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(n=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=n)){let s=t[1];e<s&&(i=2,n=s);for(let o=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=n,n=t[--i-1],e>=n)break e}a=i,i=0;break t}break i}for(;i<a;){let s=i+a>>>1;e<t[s]?a=s:i=s+1}if(r=t[i],n=t[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,r)}return this.interpolate_(i,n,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,n=e*r;for(let a=0;a!==r;++a)t[a]=i[n+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Gx=class extends Gl{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sp,endingEnd:sp}}intervalChanged_(e,t,i){let r=this.parameterPositions,n=e-2,a=e+1,s=r[n],o=r[a];if(s===void 0)switch(this.getSettings_().endingStart){case op:n=e,s=2*t-i;break;case lp:n=r.length-2,s=t+r[n]-r[n+1];break;default:n=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case op:a=e,o=2*i-t;break;case lp:a=1,o=i+r[1]-r[0];break;default:a=e-1,o=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=n*c,this._offsetNext=a*c}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-t)/(r-t),v=x*x,m=v*x,g=-d*m+2*d*v-d*x,u=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,y=(-1-p)*m+(1.5+p)*v+.5*x,f=p*m-p*v;for(let _=0;_!==s;++_)n[_]=g*a[c+_]+u*a[l+_]+y*a[o+_]+f*a[h+_];return n}},$x=class extends Gl{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(i-t)/(r-t),h=1-c;for(let d=0;d!==s;++d)n[d]=a[l+d]*h+a[o+d]*c;return n}},Wx=class extends Gl{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Nr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bl(t,this.TimeBufferType),this.values=bl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:bl(e.times,Array),values:bl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Wx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $x(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pl:t=this.InterpolantFactoryMethodDiscrete;break;case Xh:t=this.InterpolantFactoryMethodLinear;break;case Eu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pl;case this.InterpolantFactoryMethodLinear:return Xh;case this.InterpolantFactoryMethodSmooth:return Eu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,n=0,a=r-1;for(;n!==r&&i[n]<e;)++n;for(;a!==-1&&i[a]>t;)--a;if(++a,n!==0||a!==r){n>=a&&(a=Math.max(a,1),n=a-1);let s=this.getValueSize();this.times=i.slice(n,a),this.values=this.values.slice(n*s,a*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,n=i.length;n===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==n;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,a),e=!1;break}a=o}if(r!==void 0&&Vx(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Eu,n=e.length-1,a=1;for(let s=1;s<n;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(r)o=!0;else{let h=s*i,d=h-i,p=h+i;for(let x=0;x!==i;++x){let v=t[h+x];if(v!==t[d+x]||v!==t[p+x]){o=!0;break}}}if(o){if(s!==a){e[a]=e[s];let h=s*i,d=a*i;for(let p=0;p!==i;++p)t[d+p]=t[h+p]}++a}}if(n>0){e[a]=e[n];for(let s=n*i,o=a*i,l=0;l!==i;++l)t[o+l]=t[s+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Nr.prototype.ValueTypeName="";Nr.prototype.TimeBufferType=Float32Array;Nr.prototype.ValueBufferType=Float32Array;Nr.prototype.DefaultInterpolation=Xh;var mo=class extends Nr{constructor(e,t,i){super(e,t,i)}};mo.prototype.ValueTypeName="bool";mo.prototype.ValueBufferType=Array;mo.prototype.DefaultInterpolation=Pl;mo.prototype.InterpolantFactoryMethodLinear=void 0;mo.prototype.InterpolantFactoryMethodSmooth=void 0;var jx=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}};jx.prototype.ValueTypeName="color";var qx=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}};qx.prototype.ValueTypeName="number";var Xx=class extends Gl{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let c=l+s;l!==c;l+=4)yr.slerpFlat(n,0,a,l-s,a,l,o);return n}},Km=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Xx(this.times,this.values,this.getValueSize(),e)}};Km.prototype.ValueTypeName="quaternion";Km.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends Nr{constructor(e,t,i){super(e,t,i)}};go.prototype.ValueTypeName="string";go.prototype.ValueBufferType=Array;go.prototype.DefaultInterpolation=Pl;go.prototype.InterpolantFactoryMethodLinear=void 0;go.prototype.InterpolantFactoryMethodSmooth=void 0;var Zx=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}};Zx.prototype.ValueTypeName="vector";var Yx=class{constructor(e,t,i){let r=this,n=!1,a=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){s++,n===!1&&r.onStart!==void 0&&r.onStart(c,a,s),n=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,s),a===s&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],x=l[h+1];if(p.global&&(p.lastIndex=0),p.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Kx=new Yx,Jx=class{constructor(e){this.manager=e!==void 0?e:Kx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,n){i.load(e,r,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Jx.DEFAULT_MATERIAL_NAME="__DEFAULT";var hd=class extends Bi{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$l=class extends hd{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Qu=new Ft,kp=new q,Np=new q,Jm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Ur,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;kp.setFromMatrixPosition(e.matrixWorld),t.position.copy(kp),Np.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Np),t.updateMatrixWorld(),Qu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fp=new Ft,ro=new q,eh=new q,Qx=class extends Jm{constructor(){super(new sr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new Ct(2,1,1,1),new Ct(0,1,1,1),new Ct(3,1,1,1),new Ct(1,1,1,1),new Ct(3,0,1,1),new Ct(1,0,1,1)],this._cubeDirections=[new q(1,0,0),new q(-1,0,0),new q(0,0,1),new q(0,0,-1),new q(0,1,0),new q(0,-1,0)],this._cubeUps=[new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,1,0),new q(0,0,1),new q(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,n=e.distance||i.far;n!==i.far&&(i.far=n,i.updateProjectionMatrix()),ro.setFromMatrixPosition(e.matrixWorld),i.position.copy(ro),eh.copy(i.position),eh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(eh),i.updateMatrixWorld(),r.makeTranslation(-ro.x,-ro.y,-ro.z),Fp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fp,i.coordinateSystem,i.reversedDepth)}},Qm=class extends hd{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Qx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zn=class extends Nm{constructor(e=-1,t=1,i=1,r=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,n=i-e,a=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=l*this.view.offsetX,a=n+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(n,a,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},e_=class extends Jm{constructor(){super(new zn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends hd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bi.DEFAULT_UP),this.updateMatrix(),this.target=new Bi,this.shadow=new e_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},t_=class extends sr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},dd="\\[\\]\\.:\\/",i_=new RegExp("["+dd+"]","g"),fd="[^"+dd+"]",r_="[^"+dd.replace("\\.","")+"]",n_=/((?:WC+[\/:])*)/.source.replace("WC",fd),a_=/(WCOD+)?/.source.replace("WCOD",r_),s_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fd),o_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fd),l_=new RegExp("^"+n_+a_+s_+o_+"$"),c_=["material","materials","bones","map"],u_=class{constructor(e,t,i){let r=i||ei.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,n=i.length;r!==n;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},ei=class Xa{constructor(t,i,r){this.path=i,this.parsedPath=r||Xa.parseTrackName(i),this.node=Xa.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Xa.Composite(t,i,r):new Xa(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(i_,"")}static parseTrackName(t){let i=l_.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},n=r.nodeName&&r.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=r.nodeName.substring(n+1);c_.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,n),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},n=r(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)t[i++]=r[n]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,n=i.propertyName,a=i.propertyIndex;if(t||(t=Xa.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[n];if(s===void 0){let c=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ei.Composite=u_;ei.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ei.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ei.prototype.GetterByBindingType=[ei.prototype._getValue_direct,ei.prototype._getValue_array,ei.prototype._getValue_arrayElement,ei.prototype._getValue_toArray];ei.prototype.SetterByBindingTypeAndVersioning=[[ei.prototype._setValue_direct,ei.prototype._setValue_direct_setNeedsUpdate,ei.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ei.prototype._setValue_array,ei.prototype._setValue_array_setNeedsUpdate,ei.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ei.prototype._setValue_arrayElement,ei.prototype._setValue_arrayElement_setNeedsUpdate,ei.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ei.prototype._setValue_fromArray,ei.prototype._setValue_fromArray_setNeedsUpdate,ei.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var $w=new Float32Array(1);function zp(e,t,i,r){let n=h_(r);switch(i){case mm:return e*t;case vm:return e*t/n.components*n.byteLength;case nd:return e*t/n.components*n.byteLength;case xm:return e*t*2/n.components*n.byteLength;case ad:return e*t*2/n.components*n.byteLength;case gm:return e*t*3/n.components*n.byteLength;case _r:return e*t*4/n.components*n.byteLength;case sd:return e*t*4/n.components*n.byteLength;case Tl:case El:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Al:case Cl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bh:case Sh:return Math.max(e,16)*Math.max(t,8)/4;case yh:case Mh:return Math.max(e,8)*Math.max(t,8)/2;case wh:case Th:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Eh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ah:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case kh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Fh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case zh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Oh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Bh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Hh:case Vh:case Gh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case $h:case Wh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case jh:case qh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function h_(e){switch(e){case Ur:case hm:return{byteLength:1,components:1};case ao:case dm:case uo:return{byteLength:2,components:1};case id:case rd:return{byteLength:2,components:4};case ln:case td:case sn:return{byteLength:4,components:1};case fm:case pm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function e0(){let e=null,t=!1,i=null,r=null;function n(a,s){i(a,s),r=e.requestAnimationFrame(n)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(n),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){i=a},setContext:function(a){e=a}}}function d_(e){let t=new WeakMap;function i(o,l){let c=o.array,h=o.usage,d=c.byteLength,p=e.createBuffer();e.bindBuffer(l,p),e.bufferData(l,c,h),o.onUploadCallback();let x;if(c instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=e.HALF_FLOAT:x=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=e.SHORT;else if(c instanceof Uint32Array)x=e.UNSIGNED_INT;else if(c instanceof Int32Array)x=e.INT;else if(c instanceof Int8Array)x=e.BYTE;else if(c instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,l,c){let h=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((x,v)=>x.start-v.start);let p=0;for(let x=1;x<d.length;x++){let v=d[p],m=d[x];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,d[p]=m)}d.length=p+1;for(let x=0,v=d.length;x<v;x++){let m=d[x];e.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:s}}var f_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p_=`#ifdef USE_ALPHAHASH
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
#endif`,m_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,__=`#ifdef USE_AOMAP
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
#endif`,y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b_=`#ifdef USE_BATCHING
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
#endif`,M_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E_=`#ifdef USE_IRIDESCENCE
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
#endif`,A_=`#ifdef USE_BUMPMAP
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
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,N_=`#define PI 3.141592653589793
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
} // validated`,F_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z_=`vec3 transformedNormal = objectNormal;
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
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,H_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G_="gl_FragColor = linearToOutputTexel( gl_FragColor );",$_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W_=`#ifdef USE_ENVMAP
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
#endif`,j_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q_=`#ifdef USE_ENVMAP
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
#endif`,X_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Z_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,e3=`#ifdef USE_GRADIENTMAP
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
}`,t3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,n3=`uniform bool receiveShadow;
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
#endif`,a3=`#ifdef USE_ENVMAP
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
#endif`,s3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u3=`PhysicalMaterial material;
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
#endif`,h3=`struct PhysicalMaterial {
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
}`,d3=`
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
#endif`,f3=`#if defined( RE_IndirectDiffuse )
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
#endif`,p3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M3=`#if defined( USE_POINTS_UV )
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
#endif`,S3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,E3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C3=`#ifdef USE_MORPHTARGETS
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
#endif`,R3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,k3=`#ifdef USE_NORMALMAP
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
#endif`,N3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,G3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,W3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K3=`float getShadowMask() {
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
}`,J3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q3=`#ifdef USE_SKINNING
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
#endif`,ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ty=`#ifdef USE_SKINNING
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
#endif`,iy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ny=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sy=`#ifdef USE_TRANSMISSION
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
#endif`,oy=`#ifdef USE_TRANSMISSION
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,dy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fy=`uniform sampler2D t2D;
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
}`,py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,my=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xy=`#include <common>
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
}`,_y=`#if DEPTH_PACKING == 3200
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
}`,yy=`#define DISTANCE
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
}`,by=`#define DISTANCE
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
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`uniform float scale;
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
}`,Ty=`uniform vec3 diffuse;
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
}`,Ey=`#include <common>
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Cy=`#define LAMBERT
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
}`,Ry=`#define LAMBERT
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
}`,Ly=`#define MATCAP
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
}`,Iy=`#define MATCAP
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
}`,Py=`#define NORMAL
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
}`,Dy=`#define NORMAL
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
}`,Uy=`#define PHONG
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
}`,ky=`#define PHONG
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
}`,Ny=`#define STANDARD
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
}`,Fy=`#define STANDARD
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
}`,zy=`#define TOON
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
}`,Oy=`#define TOON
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
}`,By=`uniform float size;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,Vy=`#include <common>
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
}`,Gy=`uniform vec3 color;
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
}`,$y=`uniform float rotation;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:f_,alphahash_pars_fragment:p_,alphamap_fragment:m_,alphamap_pars_fragment:g_,alphatest_fragment:v_,alphatest_pars_fragment:x_,aomap_fragment:__,aomap_pars_fragment:y_,batching_pars_vertex:b_,batching_vertex:M_,begin_vertex:S_,beginnormal_vertex:w_,bsdfs:T_,iridescence_fragment:E_,bumpmap_pars_fragment:A_,clipping_planes_fragment:C_,clipping_planes_pars_fragment:R_,clipping_planes_pars_vertex:L_,clipping_planes_vertex:I_,color_fragment:P_,color_pars_fragment:D_,color_pars_vertex:U_,color_vertex:k_,common:N_,cube_uv_reflection_fragment:F_,defaultnormal_vertex:z_,displacementmap_pars_vertex:O_,displacementmap_vertex:B_,emissivemap_fragment:H_,emissivemap_pars_fragment:V_,colorspace_fragment:G_,colorspace_pars_fragment:$_,envmap_fragment:W_,envmap_common_pars_fragment:j_,envmap_pars_fragment:q_,envmap_pars_vertex:X_,envmap_physical_pars_fragment:a3,envmap_vertex:Z_,fog_vertex:Y_,fog_pars_vertex:K_,fog_fragment:J_,fog_pars_fragment:Q_,gradientmap_pars_fragment:e3,lightmap_pars_fragment:t3,lights_lambert_fragment:i3,lights_lambert_pars_fragment:r3,lights_pars_begin:n3,lights_toon_fragment:s3,lights_toon_pars_fragment:o3,lights_phong_fragment:l3,lights_phong_pars_fragment:c3,lights_physical_fragment:u3,lights_physical_pars_fragment:h3,lights_fragment_begin:d3,lights_fragment_maps:f3,lights_fragment_end:p3,logdepthbuf_fragment:m3,logdepthbuf_pars_fragment:g3,logdepthbuf_pars_vertex:v3,logdepthbuf_vertex:x3,map_fragment:_3,map_pars_fragment:y3,map_particle_fragment:b3,map_particle_pars_fragment:M3,metalnessmap_fragment:S3,metalnessmap_pars_fragment:w3,morphinstance_vertex:T3,morphcolor_vertex:E3,morphnormal_vertex:A3,morphtarget_pars_vertex:C3,morphtarget_vertex:R3,normal_fragment_begin:L3,normal_fragment_maps:I3,normal_pars_fragment:P3,normal_pars_vertex:D3,normal_vertex:U3,normalmap_pars_fragment:k3,clearcoat_normal_fragment_begin:N3,clearcoat_normal_fragment_maps:F3,clearcoat_pars_fragment:z3,iridescence_pars_fragment:O3,opaque_fragment:B3,packing:H3,premultiplied_alpha_fragment:V3,project_vertex:G3,dithering_fragment:$3,dithering_pars_fragment:W3,roughnessmap_fragment:j3,roughnessmap_pars_fragment:q3,shadowmap_pars_fragment:X3,shadowmap_pars_vertex:Z3,shadowmap_vertex:Y3,shadowmask_pars_fragment:K3,skinbase_vertex:J3,skinning_pars_vertex:Q3,skinning_vertex:ey,skinnormal_vertex:ty,specularmap_fragment:iy,specularmap_pars_fragment:ry,tonemapping_fragment:ny,tonemapping_pars_fragment:ay,transmission_fragment:sy,transmission_pars_fragment:oy,uv_pars_fragment:ly,uv_pars_vertex:cy,uv_vertex:uy,worldpos_vertex:hy,background_vert:dy,background_frag:fy,backgroundCube_vert:py,backgroundCube_frag:my,cube_vert:gy,cube_frag:vy,depth_vert:xy,depth_frag:_y,distanceRGBA_vert:yy,distanceRGBA_frag:by,equirect_vert:My,equirect_frag:Sy,linedashed_vert:wy,linedashed_frag:Ty,meshbasic_vert:Ey,meshbasic_frag:Ay,meshlambert_vert:Cy,meshlambert_frag:Ry,meshmatcap_vert:Ly,meshmatcap_frag:Iy,meshnormal_vert:Py,meshnormal_frag:Dy,meshphong_vert:Uy,meshphong_frag:ky,meshphysical_vert:Ny,meshphysical_frag:Fy,meshtoon_vert:zy,meshtoon_frag:Oy,points_vert:By,points_frag:Hy,shadow_vert:Vy,shadow_frag:Gy,sprite_vert:$y,sprite_frag:Wy},Ve={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Rr={basic:{uniforms:Oi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:Oi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new je(0)}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:Oi([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:Oi([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:Oi([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new je(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:Oi([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:Oi([Ve.points,Ve.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:Oi([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:Oi([Ve.common,Ve.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:Oi([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:Oi([Ve.sprite,Ve.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distanceRGBA:{uniforms:Oi([Ve.common,Ve.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distanceRGBA_vert,fragmentShader:St.distanceRGBA_frag},shadow:{uniforms:Oi([Ve.lights,Ve.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Rr.physical={uniforms:Oi([Rr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};var Ml={r:0,b:0,g:0},Jn=new kr,jy=new Ft;function qy(e,t,i,r,n,a,s){let o=new je(0),l=a===!0?0:1,c,h,d=null,p=0,x=null;function v(f){let _=f.isScene===!0?f.background:null;return _&&_.isTexture&&(_=(f.backgroundBlurriness>0?i:t).get(_)),_}function m(f){let _=!1,M=v(f);M===null?u(o,l):M&&M.isColor&&(u(M,1),_=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?r.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(f,_){let M=v(_);M&&(M.isCubeTexture||M.mapping===zl)?(h===void 0&&(h=new Ot(new ho(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:is(Rr.backgroundCube.uniforms),vertexShader:Rr.backgroundCube.vertexShader,fragmentShader:Rr.backgroundCube.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Jn.copy(_.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jy.makeRotationFromEuler(Jn)),h.material.toneMapped=Dt.getTransfer(M.colorSpace)!==Bt,(d!==M||p!==M.version||x!==e.toneMapping)&&(h.material.needsUpdate=!0,d=M,p=M.version,x=e.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ot(new Mr(2,2),new Mi({name:"BackgroundMaterial",uniforms:is(Rr.background.uniforms),vertexShader:Rr.background.vertexShader,fragmentShader:Rr.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(M.colorSpace)!==Bt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||p!==M.version||x!==e.toneMapping)&&(c.material.needsUpdate=!0,d=M,p=M.version,x=e.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}function u(f,_){f.getRGB(Ml,km(e)),r.buffers.color.setClear(Ml.r,Ml.g,Ml.b,_,s)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(f,_=1){o.set(f),l=_,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,u(o,l)},render:m,addToRenderList:g,dispose:y}}function Xy(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},n=p(null),a=n,s=!1;function o(T,C,R,A,L){let D=!1,k=d(A,R,C);a!==k&&(a=k,c(a.object)),D=x(T,A,R,L),D&&v(T,A,R,L),L!==null&&t.update(L,e.ELEMENT_ARRAY_BUFFER),(D||s)&&(s=!1,_(T,C,R,A),L!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return e.createVertexArray()}function c(T){return e.bindVertexArray(T)}function h(T){return e.deleteVertexArray(T)}function d(T,C,R){let A=R.wireframe===!0,L=r[T.id];L===void 0&&(L={},r[T.id]=L);let D=L[C.id];D===void 0&&(D={},L[C.id]=D);let k=D[A];return k===void 0&&(k=p(l()),D[A]=k),k}function p(T){let C=[],R=[],A=[];for(let L=0;L<i;L++)C[L]=0,R[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:A,object:T,attributes:{},index:null}}function x(T,C,R,A){let L=a.attributes,D=C.attributes,k=0,O=R.getAttributes();for(let I in O)if(O[I].location>=0){let F=L[I],V=D[I];if(V===void 0&&(I==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),I==="instanceColor"&&T.instanceColor&&(V=T.instanceColor)),F===void 0||F.attribute!==V||V&&F.data!==V.data)return!0;k++}return a.attributesNum!==k||a.index!==A}function v(T,C,R,A){let L={},D=C.attributes,k=0,O=R.getAttributes();for(let I in O)if(O[I].location>=0){let F=D[I];F===void 0&&(I==="instanceMatrix"&&T.instanceMatrix&&(F=T.instanceMatrix),I==="instanceColor"&&T.instanceColor&&(F=T.instanceColor));let V={};V.attribute=F,F&&F.data&&(V.data=F.data),L[I]=V,k++}a.attributes=L,a.attributesNum=k,a.index=A}function m(){let T=a.newAttributes;for(let C=0,R=T.length;C<R;C++)T[C]=0}function g(T){u(T,0)}function u(T,C){let R=a.newAttributes,A=a.enabledAttributes,L=a.attributeDivisors;R[T]=1,A[T]===0&&(e.enableVertexAttribArray(T),A[T]=1),L[T]!==C&&(e.vertexAttribDivisor(T,C),L[T]=C)}function y(){let T=a.newAttributes,C=a.enabledAttributes;for(let R=0,A=C.length;R<A;R++)C[R]!==T[R]&&(e.disableVertexAttribArray(R),C[R]=0)}function f(T,C,R,A,L,D,k){k===!0?e.vertexAttribIPointer(T,C,R,L,D):e.vertexAttribPointer(T,C,R,A,L,D)}function _(T,C,R,A){m();let L=A.attributes,D=R.getAttributes(),k=C.defaultAttributeValues;for(let O in D){let I=D[O];if(I.location>=0){let F=L[O];if(F===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(F=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(F=T.instanceColor)),F!==void 0){let V=F.normalized,G=F.itemSize,J=t.get(F);if(J===void 0)continue;let _e=J.buffer,ie=J.type,$=J.bytesPerElement,Q=ie===e.INT||ie===e.UNSIGNED_INT||F.gpuType===td;if(F.isInterleavedBufferAttribute){let se=F.data,me=se.stride,X=F.offset;if(se.isInstancedInterleavedBuffer){for(let K=0;K<I.locationSize;K++)u(I.location+K,se.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let K=0;K<I.locationSize;K++)g(I.location+K);e.bindBuffer(e.ARRAY_BUFFER,_e);for(let K=0;K<I.locationSize;K++)f(I.location+K,G/I.locationSize,ie,V,me*$,(X+G/I.locationSize*K)*$,Q)}else{if(F.isInstancedBufferAttribute){for(let se=0;se<I.locationSize;se++)u(I.location+se,F.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let se=0;se<I.locationSize;se++)g(I.location+se);e.bindBuffer(e.ARRAY_BUFFER,_e);for(let se=0;se<I.locationSize;se++)f(I.location+se,G/I.locationSize,ie,V,G*$,G/I.locationSize*se*$,Q)}}else if(k!==void 0){let V=k[O];if(V!==void 0)switch(V.length){case 2:e.vertexAttrib2fv(I.location,V);break;case 3:e.vertexAttrib3fv(I.location,V);break;case 4:e.vertexAttrib4fv(I.location,V);break;default:e.vertexAttrib1fv(I.location,V)}}}}y()}function M(){E();for(let T in r){let C=r[T];for(let R in C){let A=C[R];for(let L in A)h(A[L].object),delete A[L];delete C[R]}delete r[T]}}function b(T){if(r[T.id]===void 0)return;let C=r[T.id];for(let R in C){let A=C[R];for(let L in A)h(A[L].object),delete A[L];delete C[R]}delete r[T.id]}function w(T){for(let C in r){let R=r[C];if(R[T.id]===void 0)continue;let A=R[T.id];for(let L in A)h(A[L].object),delete A[L];delete R[T.id]}}function E(){S(),s=!0,a!==n&&(a=n,c(a.object))}function S(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:E,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:m,enableAttribute:g,disableUnusedAttributes:y}}function Zy(e,t,i){let r;function n(c){r=c}function a(c,h){e.drawArrays(r,c,h),i.update(h,r,1)}function s(c,h,d){d!==0&&(e.drawArraysInstanced(r,c,h,d),i.update(h,r,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,c,0,h,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x];i.update(p,r,1)}function l(c,h,d,p){if(d===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<c.length;v++)s(c[v],h[v],p[v]);else{x.multiDrawArraysInstancedWEBGL(r,c,0,h,0,p,0,d);let v=0;for(let m=0;m<d;m++)v+=h[m]*p[m];i.update(v,r,1)}}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Yy(e,t,i,r){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=e.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(w){return!(w!==_r&&r.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let E=w===uo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Ur&&r.convert(w)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==sn&&!E)}function l(w){if(w==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=i.logarithmicDepthBuffer===!0,p=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),f=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:y,maxVaryings:f,maxFragmentUniforms:_,vertexTextures:M,maxSamples:b}}function Ky(e){let t=this,i=null,r=0,n=!1,a=!1,s=new ea,o=new _t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let x=d.length!==0||p||r!==0||n;return n=p,r=d.length,x},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,p){i=h(d,p,0)},this.setState=function(d,p,x){let v=d.clippingPlanes,m=d.clipIntersection,g=d.clipShadows,u=e.get(d);if(!n||v===null||v.length===0||a&&!g)a?h(null):c();else{let y=a?0:r,f=y*4,_=u.clippingState||null;l.value=_,_=h(v,p,f,x);for(let M=0;M!==f;++M)_[M]=i[M];u.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(d,p,x,v){let m=d!==null?d.length:0,g=null;if(m!==0){if(g=l.value,v!==!0||g===null){let u=x+m*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<u)&&(g=new Float32Array(u));for(let f=0,_=x;f!==m;++f,_+=4)s.copy(d[f]).applyMatrix4(y,o),s.normal.toArray(g,_),g[_+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function Jy(e){let t=new WeakMap;function i(s,o){return o===gh?s.mapping=Qa:o===vh&&(s.mapping=es),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===gh||o===vh)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new Px(l.height);return c.fromEquirectangularTexture(e,s),t.set(s,c),s.addEventListener("dispose",n),i(c.texture,s.mapping)}else return null}}return s}function n(s){let o=s.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Ya=4,Op=[.125,.215,.35,.446,.526,.582],ra=20,th=new zn,Bp=new je,ih=null,rh=0,nh=0,ah=!1,ta=(1+Math.sqrt(5))/2,Wa=1/ta,Hp=[new q(-ta,Wa,0),new q(ta,Wa,0),new q(-Wa,0,ta),new q(Wa,0,ta),new q(0,ta,-Wa),new q(0,ta,Wa),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Qy=new q,Vp=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,n={}){let{size:a=256,position:s=Qy}=n;ih=this._renderer.getRenderTarget(),rh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$p(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ih,rh,nh),this._renderer.xr.enabled=ah,e.scissorTest=!1,Sl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qa||e.mapping===es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ih=this._renderer.getRenderTarget(),rh=this._renderer.getActiveCubeFace(),nh=this._renderer.getActiveMipmapLevel(),ah=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:or,minFilter:or,generateMipmaps:!1,type:uo,format:_r,colorSpace:ts,depthBuffer:!1},r=Gp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gp(e,t,i);let{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eb(n)),this._blurMaterial=tb(n,e,t)}return r}_compileMaterial(e){let t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,th)}_sceneToCubeUV(e,t,i,r,n){let a=new sr(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Bp),l.toneMapping=kn,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let d=new hn({name:"PMREM.Background",side:bi,depthWrite:!1,depthTest:!1}),p=new Ot(new ho,d),x=!1,v=e.background;v?v.isColor&&(d.color.copy(v),e.background=null,x=!0):(d.color.copy(Bp),x=!0);for(let m=0;m<6;m++){let g=m%3;g===0?(a.up.set(0,s[m],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x+o[m],n.y,n.z)):g===1?(a.up.set(0,0,s[m]),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y+o[m],n.z)):(a.up.set(0,s[m],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y,n.z+o[m]));let u=this._cubeSize;Sl(r,g*u,m>2?u:0,u,u),l.setRenderTarget(r),x&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Qa||e.mapping===es;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$p());let n=r?this._cubemapMaterial:this._equirectMaterial,a=new Ot(this._lodPlanes[0],n),s=n.uniforms;s.envMap.value=e;let o=this._cubeSize;Sl(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,th)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let n=1;n<r;n++){let a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),s=Hp[(r-n-1)%Hp.length];this._blur(e,n-1,n,a,s)}t.autoClear=i}_blur(e,t,i,r,n){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",n),this._halfBlur(a,e,i,i,r,"longitudinal",n)}_halfBlur(e,t,i,r,n,a,s){let o=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Ot(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,x=isFinite(n)?Math.PI/(2*p):2*Math.PI/(2*ra-1),v=n/x,m=isFinite(n)?1+Math.floor(c*v):ra;m>ra&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ra}`);let g=[],u=0;for(let b=0;b<ra;++b){let w=b/v,E=Math.exp(-w*w/2);g.push(E),b===0?u+=E:b<m&&(u+=2*E)}for(let b=0;b<g.length;b++)g[b]=g[b]/u;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=a==="latitudinal",s&&(d.poleAxis.value=s);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-i;let f=this._sizeLods[r],_=3*f*(r>y-Ya?r-y+Ya:0),M=4*(this._cubeSize-f);Sl(t,_,M,3*f,2*f),o.setRenderTarget(t),o.render(h,th)}};function eb(e){let t=[],i=[],r=[],n=e,a=e-Ya+1+Op.length;for(let s=0;s<a;s++){let o=Math.pow(2,n);i.push(o);let l=1/o;s>e-Ya?l=Op[s-e+Ya-1]:s===0&&(l=0),r.push(l);let c=1/(o-2),h=-c,d=1+c,p=[h,h,d,h,d,d,h,h,d,d,h,d],x=6,v=6,m=3,g=2,u=1,y=new Float32Array(m*v*x),f=new Float32Array(g*v*x),_=new Float32Array(u*v*x);for(let b=0;b<x;b++){let w=b%3*2/3-1,E=b>2?0:-1,S=[w,E,0,w+2/3,E,0,w+2/3,E+1,0,w,E,0,w+2/3,E+1,0,w,E+1,0];y.set(S,m*v*b),f.set(p,g*v*b);let T=[b,b,b,b,b,b];_.set(T,u*v*b)}let M=new ri;M.setAttribute("position",new ii(y,m)),M.setAttribute("uv",new ii(f,g)),M.setAttribute("faceIndex",new ii(_,u)),t.push(M),n>Ya&&n--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function Gp(e,t,i){let r=new cn(e,t,i);return r.texture.mapping=zl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Sl(e,t,i,r,n){e.viewport.set(t,i,r,n),e.scissor.set(t,i,r,n)}function tb(e,t,i){let r=new Float32Array(ra),n=new q(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:ra,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:pd(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function $p(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pd(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Wp(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function pd(){return`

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
	`}function ib(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,c=l===gh||l===vh,h=l===Qa||l===es;if(c||h){let d=t.get(o),p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return i===null&&(i=new Vp(e)),d=c?i.fromEquirectangular(o,d):i.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let x=o.image;return c&&x&&x.height>0||h&&x&&n(x)?(i===null&&(i=new Vp(e)),d=c?i.fromEquirectangular(o):i.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function rb(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let n;switch(r){case"WEBGL_depth_texture":n=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=e.getExtension(r)}return t[r]=n,n}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let n=i(r);return n===null&&co("THREE.WebGLRenderer: "+r+" extension not supported."),n}}}function nb(e,t,i,r){let n={},a=new WeakMap;function s(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let v in p.attributes)t.remove(p.attributes[v]);p.removeEventListener("dispose",s),delete n[p.id];let x=a.get(p);x&&(t.remove(x),a.delete(p)),r.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,i.memory.geometries--}function o(d,p){return n[p.id]===!0||(p.addEventListener("dispose",s),n[p.id]=!0,i.memory.geometries++),p}function l(d){let p=d.attributes;for(let x in p)t.update(p[x],e.ARRAY_BUFFER)}function c(d){let p=[],x=d.index,v=d.attributes.position,m=0;if(x!==null){let y=x.array;m=x.version;for(let f=0,_=y.length;f<_;f+=3){let M=y[f+0],b=y[f+1],w=y[f+2];p.push(M,b,b,w,w,M)}}else if(v!==void 0){let y=v.array;m=v.version;for(let f=0,_=y.length/3-1;f<_;f+=3){let M=f+0,b=f+1,w=f+2;p.push(M,b,b,w,w,M)}}else return;let g=new(wm(p)?Pm:Im)(p,1);g.version=m;let u=a.get(d);u&&t.remove(u),a.set(d,g)}function h(d){let p=a.get(d);if(p){let x=d.index;x!==null&&p.version<x.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function ab(e,t,i){let r;function n(p){r=p}let a,s;function o(p){a=p.type,s=p.bytesPerElement}function l(p,x){e.drawElements(r,x,a,p*s),i.update(x,r,1)}function c(p,x,v){v!==0&&(e.drawElementsInstanced(r,x,a,p*s,v),i.update(x,r,v))}function h(p,x,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,a,p,0,v);let m=0;for(let g=0;g<v;g++)m+=x[g];i.update(m,r,1)}function d(p,x,v,m){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<p.length;u++)c(p[u]/s,x[u],m[u]);else{g.multiDrawElementsInstancedWEBGL(r,x,0,a,p,0,m,0,v);let u=0;for(let y=0;y<v;y++)u+=x[y]*m[y];i.update(u,r,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function sb(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(a/3);break;case e.LINES:i.lines+=o*(a/2);break;case e.LINE_STRIP:i.lines+=o*(a-1);break;case e.LINE_LOOP:i.lines+=o*a;break;case e.POINTS:i.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:n,update:r}}function ob(e,t,i){let r=new WeakMap,n=new Ct;function a(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,p=r.get(o);if(p===void 0||p.count!==d){let x=function(){E.dispose(),r.delete(o),o.removeEventListener("dispose",x)};p!==void 0&&p.texture.dispose();let v=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],f=o.morphAttributes.color||[],_=0;v===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let M=o.attributes.position.count*_,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let w=new Float32Array(M*b*4*d),E=new Em(w,M,b,d);E.type=sn,E.needsUpdate=!0;let S=_*4;for(let T=0;T<d;T++){let C=u[T],R=y[T],A=f[T],L=M*b*4*T;for(let D=0;D<C.count;D++){let k=D*S;v===!0&&(n.fromBufferAttribute(C,D),w[L+k+0]=n.x,w[L+k+1]=n.y,w[L+k+2]=n.z,w[L+k+3]=0),m===!0&&(n.fromBufferAttribute(R,D),w[L+k+4]=n.x,w[L+k+5]=n.y,w[L+k+6]=n.z,w[L+k+7]=0),g===!0&&(n.fromBufferAttribute(A,D),w[L+k+8]=n.x,w[L+k+9]=n.y,w[L+k+10]=n.z,w[L+k+11]=A.itemSize===4?n.w:1)}}p={count:d,texture:E,size:new ut(M,b)},r.set(o,p),o.addEventListener("dispose",x)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let x=0;for(let m=0;m<c.length;m++)x+=c[m];let v=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",p.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:a}}function lb(e,t,i,r){let n=new WeakMap;function a(l){let c=r.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;n.get(p)!==c&&(p.update(),n.set(p,c))}return d}function s(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:a,dispose:s}}var t0=new br,jp=new Hl(1,1),i0=new Em,r0=new mx,n0=new Fm,qp=[],Xp=[],Zp=new Float32Array(16),Yp=new Float32Array(9),Kp=new Float32Array(4);function ss(e,t,i){let r=e[0];if(r<=0||r>0)return e;let n=t*i,a=qp[n];if(a===void 0&&(a=new Float32Array(n),qp[n]=a),t!==0){r.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(a,o)}return a}function mi(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function gi(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Wl(e,t){let i=Xp[t];i===void 0&&(i=new Int32Array(t),Xp[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function cb(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function ub(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(mi(i,t))return;e.uniform2fv(this.addr,t),gi(i,t)}}function hb(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(mi(i,t))return;e.uniform3fv(this.addr,t),gi(i,t)}}function db(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(mi(i,t))return;e.uniform4fv(this.addr,t),gi(i,t)}}function fb(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(mi(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),gi(i,t)}else{if(mi(i,r))return;Kp.set(r),e.uniformMatrix2fv(this.addr,!1,Kp),gi(i,r)}}function pb(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(mi(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),gi(i,t)}else{if(mi(i,r))return;Yp.set(r),e.uniformMatrix3fv(this.addr,!1,Yp),gi(i,r)}}function mb(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(mi(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),gi(i,t)}else{if(mi(i,r))return;Zp.set(r),e.uniformMatrix4fv(this.addr,!1,Zp),gi(i,r)}}function gb(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function vb(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(mi(i,t))return;e.uniform2iv(this.addr,t),gi(i,t)}}function xb(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(mi(i,t))return;e.uniform3iv(this.addr,t),gi(i,t)}}function _b(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(mi(i,t))return;e.uniform4iv(this.addr,t),gi(i,t)}}function yb(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function bb(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(mi(i,t))return;e.uniform2uiv(this.addr,t),gi(i,t)}}function Mb(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(mi(i,t))return;e.uniform3uiv(this.addr,t),gi(i,t)}}function Sb(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(mi(i,t))return;e.uniform4uiv(this.addr,t),gi(i,t)}}function wb(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n);let a;this.type===e.SAMPLER_2D_SHADOW?(jp.compareFunction=ym,a=jp):a=t0,i.setTexture2D(t||a,n)}function Tb(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTexture3D(t||r0,n)}function Eb(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTextureCube(t||n0,n)}function Ab(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTexture2DArray(t||i0,n)}function Cb(e){switch(e){case 5126:return cb;case 35664:return ub;case 35665:return hb;case 35666:return db;case 35674:return fb;case 35675:return pb;case 35676:return mb;case 5124:case 35670:return gb;case 35667:case 35671:return vb;case 35668:case 35672:return xb;case 35669:case 35673:return _b;case 5125:return yb;case 36294:return bb;case 36295:return Mb;case 36296:return Sb;case 35678:case 36198:case 36298:case 36306:case 35682:return wb;case 35679:case 36299:case 36307:return Tb;case 35680:case 36300:case 36308:case 36293:return Eb;case 36289:case 36303:case 36311:case 36292:return Ab}}function Rb(e,t){e.uniform1fv(this.addr,t)}function Lb(e,t){let i=ss(t,this.size,2);e.uniform2fv(this.addr,i)}function Ib(e,t){let i=ss(t,this.size,3);e.uniform3fv(this.addr,i)}function Pb(e,t){let i=ss(t,this.size,4);e.uniform4fv(this.addr,i)}function Db(e,t){let i=ss(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Ub(e,t){let i=ss(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function kb(e,t){let i=ss(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function Nb(e,t){e.uniform1iv(this.addr,t)}function Fb(e,t){e.uniform2iv(this.addr,t)}function zb(e,t){e.uniform3iv(this.addr,t)}function Ob(e,t){e.uniform4iv(this.addr,t)}function Bb(e,t){e.uniform1uiv(this.addr,t)}function Hb(e,t){e.uniform2uiv(this.addr,t)}function Vb(e,t){e.uniform3uiv(this.addr,t)}function Gb(e,t){e.uniform4uiv(this.addr,t)}function $b(e,t,i){let r=this.cache,n=t.length,a=Wl(i,n);mi(r,a)||(e.uniform1iv(this.addr,a),gi(r,a));for(let s=0;s!==n;++s)i.setTexture2D(t[s]||t0,a[s])}function Wb(e,t,i){let r=this.cache,n=t.length,a=Wl(i,n);mi(r,a)||(e.uniform1iv(this.addr,a),gi(r,a));for(let s=0;s!==n;++s)i.setTexture3D(t[s]||r0,a[s])}function jb(e,t,i){let r=this.cache,n=t.length,a=Wl(i,n);mi(r,a)||(e.uniform1iv(this.addr,a),gi(r,a));for(let s=0;s!==n;++s)i.setTextureCube(t[s]||n0,a[s])}function qb(e,t,i){let r=this.cache,n=t.length,a=Wl(i,n);mi(r,a)||(e.uniform1iv(this.addr,a),gi(r,a));for(let s=0;s!==n;++s)i.setTexture2DArray(t[s]||i0,a[s])}function Xb(e){switch(e){case 5126:return Rb;case 35664:return Lb;case 35665:return Ib;case 35666:return Pb;case 35674:return Db;case 35675:return Ub;case 35676:return kb;case 5124:case 35670:return Nb;case 35667:case 35671:return Fb;case 35668:case 35672:return zb;case 35669:case 35673:return Ob;case 5125:return Bb;case 36294:return Hb;case 36295:return Vb;case 36296:return Gb;case 35678:case 36198:case 36298:case 36306:case 35682:return $b;case 35679:case 36299:case 36307:return Wb;case 35680:case 36300:case 36308:case 36293:return jb;case 36289:case 36303:case 36311:case 36292:return qb}}var Zb=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Cb(t.type)}},Yb=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Xb(t.type)}},Kb=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let n=0,a=r.length;n!==a;++n){let s=r[n];s.setValue(e,t[s.id],i)}}},sh=/(\w+)(\])?(\[|\.)?/g;function Jp(e,t){e.seq.push(t),e.map[t.id]=t}function Jb(e,t,i){let r=e.name,n=r.length;for(sh.lastIndex=0;;){let a=sh.exec(r),s=sh.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===n){Jp(i,c===void 0?new Zb(o,e,t):new Yb(o,e,t));break}else{let h=i.map[o];h===void 0&&(h=new Kb(o),Jp(i,h)),i=h}}}var Il=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let n=e.getActiveUniform(t,r),a=e.getUniformLocation(t,n.name);Jb(n,a,this)}}setValue(e,t,i,r){let n=this.map[t];n!==void 0&&n.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let n=0,a=t.length;n!==a;++n){let s=t[n],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,n=e.length;r!==n;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Qp(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Qb=37297,eM=0;function tM(e,t){let i=e.split(`
`),r=[],n=Math.max(t-6,0),a=Math.min(t+6,i.length);for(let s=n;s<a;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var em=new _t;function iM(e){Dt._getMatrix(em,Dt.workingColorSpace,e);let t=`mat3( ${em.elements.map(i=>i.toFixed(4))} )`;switch(Dt.getTransfer(e)){case Dl:return[t,"LinearTransferOETF"];case Bt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function tm(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),n=(e.getShaderInfoLog(t)||"").trim();if(r&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return i.toUpperCase()+`

`+n+`

`+tM(e.getShaderSource(t),s)}else return n}function rM(e,t){let i=iM(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function nM(e,t){let i;switch(t){case Gv:i="Linear";break;case $v:i="Reinhard";break;case Wv:i="Cineon";break;case jv:i="ACESFilmic";break;case Xv:i="AgX";break;case Zv:i="Neutral";break;case qv:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var wl=new q;function aM(){Dt.getLuminanceCoefficients(wl);let e=wl.x.toFixed(4),t=wl.y.toFixed(4),i=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sM(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function oM(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function lM(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let n=0;n<r;n++){let a=e.getActiveAttrib(t,n),s=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),i[s]={type:a.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function no(e){return e!==""}function im(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var cM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(e){return e.replace(cM,hM)}var uM=new Map;function hM(e,t){let i=St[t];if(i===void 0){let r=uM.get(t);if(r!==void 0)i=St[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Jh(i)}var dM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nm(e){return e.replace(dM,fM)}function fM(e,t,i,r){let n="";for(let a=parseInt(t);a<parseInt(i);a++)n+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function am(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function pM(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===cm?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Qh?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===an&&(t="SHADOWMAP_TYPE_VSM"),t}function mM(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Qa:case es:t="ENVMAP_TYPE_CUBE";break;case zl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gM(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===es&&(t="ENVMAP_MODE_REFRACTION"),t}function vM(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case ed:t="ENVMAP_BLENDING_MULTIPLY";break;case Hv:t="ENVMAP_BLENDING_MIX";break;case Vv:t="ENVMAP_BLENDING_ADD";break}return t}function xM(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function _M(e,t,i,r){let n=e.getContext(),a=i.defines,s=i.vertexShader,o=i.fragmentShader,l=pM(i),c=mM(i),h=gM(i),d=vM(i),p=xM(i),x=sM(i),v=oM(a),m=n.createProgram(),g,u,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(no).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(no).join(`
`),u.length>0&&(u+=`
`)):(g=[am(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),u=[am(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==kn?"#define TONE_MAPPING":"",i.toneMapping!==kn?St.tonemapping_pars_fragment:"",i.toneMapping!==kn?nM("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,rM("linearToOutputTexel",i.outputColorSpace),aM(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(no).join(`
`)),s=Jh(s),s=im(s,i),s=rm(s,i),o=Jh(o),o=im(o,i),o=rm(o,i),s=nm(s),o=nm(o),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",i.glslVersion===up?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===up?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let f=y+g+s,_=y+u+o,M=Qp(n,n.VERTEX_SHADER,f),b=Qp(n,n.FRAGMENT_SHADER,_);n.attachShader(m,M),n.attachShader(m,b),i.index0AttributeName!==void 0?n.bindAttribLocation(m,0,i.index0AttributeName):i.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function w(C){if(e.debug.checkShaderErrors){let R=n.getProgramInfoLog(m)||"",A=n.getShaderInfoLog(M)||"",L=n.getShaderInfoLog(b)||"",D=R.trim(),k=A.trim(),O=L.trim(),I=!0,F=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(I=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(n,m,M,b);else{let V=tm(n,M,"vertex"),G=tm(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+V+`
`+G)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(k===""||O==="")&&(F=!1);F&&(C.diagnostics={runnable:I,programLog:D,vertexShader:{log:k,prefix:g},fragmentShader:{log:O,prefix:u}})}n.deleteShader(M),n.deleteShader(b),E=new Il(n,m),S=lM(n,m)}let E;this.getUniforms=function(){return E===void 0&&w(this),E};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let T=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=n.getProgramParameter(m,Qb)),T},this.destroy=function(){r.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=eM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}var yM=0,bM=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),n=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new MM(e),t.set(e,i)),i}},MM=class{constructor(e){this.id=yM++,this.code=e,this.usedTimes=0}};function SM(e,t,i,r,n,a,s){let o=new Rm,l=new bM,c=new Set,h=[],d=n.logarithmicDepthBuffer,p=n.vertexTextures,x=n.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,T,C,R,A){let L=R.fog,D=A.geometry,k=S.isMeshStandardMaterial?R.environment:null,O=(S.isMeshStandardMaterial?i:t).get(S.envMap||k),I=O&&O.mapping===zl?O.image.height:null,F=v[S.type];S.precision!==null&&(x=n.getMaxPrecision(S.precision),x!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",x,"instead."));let V=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,G=V!==void 0?V.length:0,J=0;D.morphAttributes.position!==void 0&&(J=1),D.morphAttributes.normal!==void 0&&(J=2),D.morphAttributes.color!==void 0&&(J=3);let _e,ie,$,Q;if(F){let wt=Rr[F];_e=wt.vertexShader,ie=wt.fragmentShader}else _e=S.vertexShader,ie=S.fragmentShader,l.update(S),$=l.getVertexShaderID(S),Q=l.getFragmentShaderID(S);let se=e.getRenderTarget(),me=e.state.buffers.depth.getReversed(),X=A.isInstancedMesh===!0,K=A.isBatchedMesh===!0,ae=!!S.map,N=!!S.matcap,ge=!!O,Re=!!S.aoMap,Xe=!!S.lightMap,fe=!!S.bumpMap,De=!!S.normalMap,be=!!S.displacementMap,xe=!!S.emissiveMap,tt=!!S.metalnessMap,Ae=!!S.roughnessMap,rt=S.anisotropy>0,H=S.clearcoat>0,U=S.dispersion>0,j=S.iridescence>0,te=S.sheen>0,ue=S.transmission>0,ee=rt&&!!S.anisotropyMap,Le=H&&!!S.clearcoatMap,Me=H&&!!S.clearcoatNormalMap,Be=H&&!!S.clearcoatRoughnessMap,qe=j&&!!S.iridescenceMap,ye=j&&!!S.iridescenceThicknessMap,we=te&&!!S.sheenColorMap,Fe=te&&!!S.sheenRoughnessMap,We=!!S.specularMap,Pe=!!S.specularColorMap,lt=!!S.specularIntensityMap,W=ue&&!!S.transmissionMap,Ue=ue&&!!S.thicknessMap,ke=!!S.gradientMap,Ke=!!S.alphaMap,Te=S.alphaTest>0,ve=!!S.alphaHash,Ze=!!S.extensions,Je=kn;S.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Je=e.toneMapping);let jt={shaderID:F,shaderType:S.type,shaderName:S.name,vertexShader:_e,fragmentShader:ie,defines:S.defines,customVertexShaderID:$,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:x,batching:K,batchingColor:K&&A._colorsTexture!==null,instancing:X,instancingColor:X&&A.instanceColor!==null,instancingMorph:X&&A.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:se===null?e.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ts,alphaToCoverage:!!S.alphaToCoverage,map:ae,matcap:N,envMap:ge,envMapMode:ge&&O.mapping,envMapCubeUVHeight:I,aoMap:Re,lightMap:Xe,bumpMap:fe,normalMap:De,displacementMap:p&&be,emissiveMap:xe,normalMapObjectSpace:De&&S.normalMapType===Qv,normalMapTangentSpace:De&&S.normalMapType===_m,metalnessMap:tt,roughnessMap:Ae,anisotropy:rt,anisotropyMap:ee,clearcoat:H,clearcoatMap:Le,clearcoatNormalMap:Me,clearcoatRoughnessMap:Be,dispersion:U,iridescence:j,iridescenceMap:qe,iridescenceThicknessMap:ye,sheen:te,sheenColorMap:we,sheenRoughnessMap:Fe,specularMap:We,specularColorMap:Pe,specularIntensityMap:lt,transmission:ue,transmissionMap:W,thicknessMap:Ue,gradientMap:ke,opaque:S.transparent===!1&&S.blending===Pr&&S.alphaToCoverage===!1,alphaMap:Ke,alphaTest:Te,alphaHash:ve,combine:S.combine,mapUv:ae&&m(S.map.channel),aoMapUv:Re&&m(S.aoMap.channel),lightMapUv:Xe&&m(S.lightMap.channel),bumpMapUv:fe&&m(S.bumpMap.channel),normalMapUv:De&&m(S.normalMap.channel),displacementMapUv:be&&m(S.displacementMap.channel),emissiveMapUv:xe&&m(S.emissiveMap.channel),metalnessMapUv:tt&&m(S.metalnessMap.channel),roughnessMapUv:Ae&&m(S.roughnessMap.channel),anisotropyMapUv:ee&&m(S.anisotropyMap.channel),clearcoatMapUv:Le&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:Me&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:qe&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:Fe&&m(S.sheenRoughnessMap.channel),specularMapUv:We&&m(S.specularMap.channel),specularColorMapUv:Pe&&m(S.specularColorMap.channel),specularIntensityMapUv:lt&&m(S.specularIntensityMap.channel),transmissionMapUv:W&&m(S.transmissionMap.channel),thicknessMapUv:Ue&&m(S.thicknessMap.channel),alphaMapUv:Ke&&m(S.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(De||rt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!D.attributes.uv&&(ae||Ke),fog:!!L,useFog:S.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:me,skinning:A.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:J,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Je,decodeVideoTexture:ae&&S.map.isVideoTexture===!0&&Dt.getTransfer(S.map.colorSpace)===Bt,decodeVideoTextureEmissive:xe&&S.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(S.emissiveMap.colorSpace)===Bt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ui,flipSided:S.side===bi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ze&&S.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&S.extensions.multiDraw===!0||K)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function u(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let C in S.defines)T.push(C),T.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(y(T,S),f(T,S),T.push(e.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function y(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function f(S,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),S.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),S.push(o.mask)}function _(S){let T=v[S.type],C;if(T){let R=Rr[T];C=Cx.clone(R.uniforms)}else C=S.uniforms;return C}function M(S,T){let C;for(let R=0,A=h.length;R<A;R++){let L=h[R];if(L.cacheKey===T){C=L,++C.usedTimes;break}}return C===void 0&&(C=new _M(e,T,S,a),h.push(C)),C}function b(S){if(--S.usedTimes===0){let T=h.indexOf(S);h[T]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:E}}function wM(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function n(s,o,l){e.get(s)[o]=l}function a(){e=new WeakMap}return{has:t,get:i,remove:r,update:n,dispose:a}}function TM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function sm(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function om(){let e=[],t=0,i=[],r=[],n=[];function a(){t=0,i.length=0,r.length=0,n.length=0}function s(d,p,x,v,m,g){let u=e[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:x,groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},e[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=x,u.groupOrder=v,u.renderOrder=d.renderOrder,u.z=m,u.group=g),t++,u}function o(d,p,x,v,m,g){let u=s(d,p,x,v,m,g);x.transmission>0?r.push(u):x.transparent===!0?n.push(u):i.push(u)}function l(d,p,x,v,m,g){let u=s(d,p,x,v,m,g);x.transmission>0?r.unshift(u):x.transparent===!0?n.unshift(u):i.unshift(u)}function c(d,p){i.length>1&&i.sort(d||TM),r.length>1&&r.sort(p||sm),n.length>1&&n.sort(p||sm)}function h(){for(let d=t,p=e.length;d<p;d++){let x=e[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:i,transmissive:r,transparent:n,init:a,push:o,unshift:l,finish:h,sort:c}}function EM(){let e=new WeakMap;function t(r,n){let a=e.get(r),s;return a===void 0?(s=new om,e.set(r,[s])):n>=a.length?(s=new om,a.push(s)):s=a[n],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function AM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new q,color:new je};break;case"SpotLight":i={position:new q,direction:new q,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new q,color:new je,distance:0,decay:0};break;case"HemisphereLight":i={direction:new q,skyColor:new je,groundColor:new je};break;case"RectAreaLight":i={color:new je,position:new q,halfWidth:new q,halfHeight:new q};break}return e[t.id]=i,i}}}function CM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var RM=0;function LM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function IM(e){let t=new AM,i=CM(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new q);let n=new q,a=new Ft,s=new Ft;function o(c){let h=0,d=0,p=0;for(let S=0;S<9;S++)r.probe[S].set(0,0,0);let x=0,v=0,m=0,g=0,u=0,y=0,f=0,_=0,M=0,b=0,w=0;c.sort(LM);for(let S=0,T=c.length;S<T;S++){let C=c[S],R=C.color,A=C.intensity,L=C.distance,D=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=R.r*A,d+=R.g*A,p+=R.b*A;else if(C.isLightProbe){for(let k=0;k<9;k++)r.probe[k].addScaledVector(C.sh.coefficients[k],A);w++}else if(C.isDirectionalLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,I=i.get(C);I.shadowIntensity=O.intensity,I.shadowBias=O.bias,I.shadowNormalBias=O.normalBias,I.shadowRadius=O.radius,I.shadowMapSize=O.mapSize,r.directionalShadow[x]=I,r.directionalShadowMap[x]=D,r.directionalShadowMatrix[x]=C.shadow.matrix,y++}r.directional[x]=k,x++}else if(C.isSpotLight){let k=t.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(R).multiplyScalar(A),k.distance=L,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,r.spot[m]=k;let O=C.shadow;if(C.map&&(r.spotLightMap[M]=C.map,M++,O.updateMatrices(C),C.castShadow&&b++),r.spotLightMatrix[m]=O.matrix,C.castShadow){let I=i.get(C);I.shadowIntensity=O.intensity,I.shadowBias=O.bias,I.shadowNormalBias=O.normalBias,I.shadowRadius=O.radius,I.shadowMapSize=O.mapSize,r.spotShadow[m]=I,r.spotShadowMap[m]=D,_++}m++}else if(C.isRectAreaLight){let k=t.get(C);k.color.copy(R).multiplyScalar(A),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),r.rectArea[g]=k,g++}else if(C.isPointLight){let k=t.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let O=C.shadow,I=i.get(C);I.shadowIntensity=O.intensity,I.shadowBias=O.bias,I.shadowNormalBias=O.normalBias,I.shadowRadius=O.radius,I.shadowMapSize=O.mapSize,I.shadowCameraNear=O.camera.near,I.shadowCameraFar=O.camera.far,r.pointShadow[v]=I,r.pointShadowMap[v]=D,r.pointShadowMatrix[v]=C.shadow.matrix,f++}r.point[v]=k,v++}else if(C.isHemisphereLight){let k=t.get(C);k.skyColor.copy(C.color).multiplyScalar(A),k.groundColor.copy(C.groundColor).multiplyScalar(A),r.hemi[u]=k,u++}}g>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ve.LTC_FLOAT_1,r.rectAreaLTC2=Ve.LTC_FLOAT_2):(r.rectAreaLTC1=Ve.LTC_HALF_1,r.rectAreaLTC2=Ve.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=p;let E=r.hash;(E.directionalLength!==x||E.pointLength!==v||E.spotLength!==m||E.rectAreaLength!==g||E.hemiLength!==u||E.numDirectionalShadows!==y||E.numPointShadows!==f||E.numSpotShadows!==_||E.numSpotMaps!==M||E.numLightProbes!==w)&&(r.directional.length=x,r.spot.length=m,r.rectArea.length=g,r.point.length=v,r.hemi.length=u,r.directionalShadow.length=y,r.directionalShadowMap.length=y,r.pointShadow.length=f,r.pointShadowMap.length=f,r.spotShadow.length=_,r.spotShadowMap.length=_,r.directionalShadowMatrix.length=y,r.pointShadowMatrix.length=f,r.spotLightMatrix.length=_+M-b,r.spotLightMap.length=M,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=w,E.directionalLength=x,E.pointLength=v,E.spotLength=m,E.rectAreaLength=g,E.hemiLength=u,E.numDirectionalShadows=y,E.numPointShadows=f,E.numSpotShadows=_,E.numSpotMaps=M,E.numLightProbes=w,r.version=RM++)}function l(c,h){let d=0,p=0,x=0,v=0,m=0,g=h.matrixWorldInverse;for(let u=0,y=c.length;u<y;u++){let f=c[u];if(f.isDirectionalLight){let _=r.directional[d];_.direction.setFromMatrixPosition(f.matrixWorld),n.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),d++}else if(f.isSpotLight){let _=r.spot[x];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(f.matrixWorld),n.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),x++}else if(f.isRectAreaLight){let _=r.rectArea[v];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),s.identity(),a.copy(f.matrixWorld),a.premultiply(g),s.extractRotation(a),_.halfWidth.set(f.width*.5,0,0),_.halfHeight.set(0,f.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),v++}else if(f.isPointLight){let _=r.point[p];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),p++}else if(f.isHemisphereLight){let _=r.hemi[m];_.direction.setFromMatrixPosition(f.matrixWorld),_.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:r}}function lm(e){let t=new IM(e),i=[],r=[];function n(h){c.camera=h,i.length=0,r.length=0}function a(h){i.push(h)}function s(h){r.push(h)}function o(){t.setup(i)}function l(h){t.setupView(i,h)}let c={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function PM(e){let t=new WeakMap;function i(n,a=0){let s=t.get(n),o;return s===void 0?(o=new lm(e),t.set(n,[o])):a>=s.length?(o=new lm(e),s.push(o)):o=s[a],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var DM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,UM=`uniform sampler2D shadow_pass;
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
}`;function kM(e,t,i){let r=new fo,n=new ut,a=new ut,s=new Ct,o=new Bx({depthPacking:Jv}),l=new Hx,c={},h=i.maxTextureSize,d={[Fn]:bi,[bi]:Fn,[ui]:ui},p=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:DM,fragmentShader:UM}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let v=new ri;v.setAttribute("position",new ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Ot(v,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cm;let u=this.type;this.render=function(b,w,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let S=e.getRenderTarget(),T=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),R=e.state;R.setBlending(Un),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let A=u!==an&&this.type===an,L=u===an&&this.type!==an;for(let D=0,k=b.length;D<k;D++){let O=b[D],I=O.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;n.copy(I.mapSize);let F=I.getFrameExtents();if(n.multiply(F),a.copy(I.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/F.x),n.x=a.x*F.x,I.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/F.y),n.y=a.y*F.y,I.mapSize.y=a.y)),I.map===null||A===!0||L===!0){let G=this.type!==an?{minFilter:Ji,magFilter:Ji}:{};I.map!==null&&I.map.dispose(),I.map=new cn(n.x,n.y,G),I.map.texture.name=O.name+".shadowMap",I.camera.updateProjectionMatrix()}e.setRenderTarget(I.map),e.clear();let V=I.getViewportCount();for(let G=0;G<V;G++){let J=I.getViewport(G);s.set(a.x*J.x,a.y*J.y,a.x*J.z,a.y*J.w),R.viewport(s),I.updateMatrices(O,G),r=I.getFrustum(),_(w,E,I.camera,O,this.type)}I.isPointLightShadow!==!0&&this.type===an&&y(I,E),I.needsUpdate=!1}u=this.type,g.needsUpdate=!1,e.setRenderTarget(S,T,C)};function y(b,w){let E=t.update(m);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,x.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new cn(n.x,n.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(w,null,E,p,m,null),x.uniforms.shadow_pass.value=b.mapPass.texture,x.uniforms.resolution.value=b.mapSize,x.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(w,null,E,x,m,null)}function f(b,w,E,S){let T=null,C=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)T=C;else if(T=E.isPointLight===!0?l:o,e.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let R=T.uuid,A=w.uuid,L=c[R];L===void 0&&(L={},c[R]=L);let D=L[A];D===void 0&&(D=T.clone(),L[A]=D,w.addEventListener("dispose",M)),T=D}if(T.visible=w.visible,T.wireframe=w.wireframe,S===an?T.side=w.shadowSide!==null?w.shadowSide:w.side:T.side=w.shadowSide!==null?w.shadowSide:d[w.side],T.alphaMap=w.alphaMap,T.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,T.map=w.map,T.clipShadows=w.clipShadows,T.clippingPlanes=w.clippingPlanes,T.clipIntersection=w.clipIntersection,T.displacementMap=w.displacementMap,T.displacementScale=w.displacementScale,T.displacementBias=w.displacementBias,T.wireframeLinewidth=w.wireframeLinewidth,T.linewidth=w.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=e.properties.get(T);R.light=E}return T}function _(b,w,E,S,T){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===an)&&(!b.frustumCulled||r.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let R=t.update(b),A=b.material;if(Array.isArray(A)){let L=R.groups;for(let D=0,k=L.length;D<k;D++){let O=L[D],I=A[O.materialIndex];if(I&&I.visible){let F=f(b,I,S,T);b.onBeforeShadow(e,b,w,E,R,F,O),e.renderBufferDirect(E,null,R,F,b,O),b.onAfterShadow(e,b,w,E,R,F,O)}}}else if(A.visible){let L=f(b,A,S,T);b.onBeforeShadow(e,b,w,E,R,L,null),e.renderBufferDirect(E,null,R,L,b,null),b.onAfterShadow(e,b,w,E,R,L,null)}}let C=b.children;for(let R=0,A=C.length;R<A;R++)_(C[R],w,E,S,T)}function M(b){b.target.removeEventListener("dispose",M);for(let w in c){let E=c[w],S=b.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var NM={[ch]:uh,[hh]:ph,[dh]:mh,[Ja]:fh,[uh]:ch,[ph]:hh,[mh]:dh,[fh]:Ja};function FM(e,t){function i(){let W=!1,Ue=new Ct,ke=null,Ke=new Ct(0,0,0,0);return{setMask:function(Te){ke!==Te&&!W&&(e.colorMask(Te,Te,Te,Te),ke=Te)},setLocked:function(Te){W=Te},setClear:function(Te,ve,Ze,Je,jt){jt===!0&&(Te*=Je,ve*=Je,Ze*=Je),Ue.set(Te,ve,Ze,Je),Ke.equals(Ue)===!1&&(e.clearColor(Te,ve,Ze,Je),Ke.copy(Ue))},reset:function(){W=!1,ke=null,Ke.set(-1,0,0,0)}}}function r(){let W=!1,Ue=!1,ke=null,Ke=null,Te=null;return{setReversed:function(ve){if(Ue!==ve){let Ze=t.get("EXT_clip_control");ve?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),Ue=ve;let Je=Te;Te=null,this.setClear(Je)}},getReversed:function(){return Ue},setTest:function(ve){ve?se(e.DEPTH_TEST):me(e.DEPTH_TEST)},setMask:function(ve){ke!==ve&&!W&&(e.depthMask(ve),ke=ve)},setFunc:function(ve){if(Ue&&(ve=NM[ve]),Ke!==ve){switch(ve){case ch:e.depthFunc(e.NEVER);break;case uh:e.depthFunc(e.ALWAYS);break;case hh:e.depthFunc(e.LESS);break;case Ja:e.depthFunc(e.LEQUAL);break;case dh:e.depthFunc(e.EQUAL);break;case fh:e.depthFunc(e.GEQUAL);break;case ph:e.depthFunc(e.GREATER);break;case mh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ke=ve}},setLocked:function(ve){W=ve},setClear:function(ve){Te!==ve&&(Ue&&(ve=1-ve),e.clearDepth(ve),Te=ve)},reset:function(){W=!1,ke=null,Ke=null,Te=null,Ue=!1}}}function n(){let W=!1,Ue=null,ke=null,Ke=null,Te=null,ve=null,Ze=null,Je=null,jt=null;return{setTest:function(wt){W||(wt?se(e.STENCIL_TEST):me(e.STENCIL_TEST))},setMask:function(wt){Ue!==wt&&!W&&(e.stencilMask(wt),Ue=wt)},setFunc:function(wt,ki,ji){(ke!==wt||Ke!==ki||Te!==ji)&&(e.stencilFunc(wt,ki,ji),ke=wt,Ke=ki,Te=ji)},setOp:function(wt,ki,ji){(ve!==wt||Ze!==ki||Je!==ji)&&(e.stencilOp(wt,ki,ji),ve=wt,Ze=ki,Je=ji)},setLocked:function(wt){W=wt},setClear:function(wt){jt!==wt&&(e.clearStencil(wt),jt=wt)},reset:function(){W=!1,Ue=null,ke=null,Ke=null,Te=null,ve=null,Ze=null,Je=null,jt=null}}}let a=new i,s=new r,o=new n,l=new WeakMap,c=new WeakMap,h={},d={},p=new WeakMap,x=[],v=null,m=!1,g=null,u=null,y=null,f=null,_=null,M=null,b=null,w=new je(0,0,0),E=0,S=!1,T=null,C=null,R=null,A=null,L=null,D=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,O=0,I=e.getParameter(e.VERSION);I.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(I)[1]),k=O>=1):I.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),k=O>=2);let F=null,V={},G=e.getParameter(e.SCISSOR_BOX),J=e.getParameter(e.VIEWPORT),_e=new Ct().fromArray(G),ie=new Ct().fromArray(J);function $(W,Ue,ke,Ke){let Te=new Uint8Array(4),ve=e.createTexture();e.bindTexture(W,ve),e.texParameteri(W,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(W,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ze=0;Ze<ke;Ze++)W===e.TEXTURE_3D||W===e.TEXTURE_2D_ARRAY?e.texImage3D(Ue,0,e.RGBA,1,1,Ke,0,e.RGBA,e.UNSIGNED_BYTE,Te):e.texImage2D(Ue+Ze,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Te);return ve}let Q={};Q[e.TEXTURE_2D]=$(e.TEXTURE_2D,e.TEXTURE_2D,1),Q[e.TEXTURE_CUBE_MAP]=$(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[e.TEXTURE_2D_ARRAY]=$(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Q[e.TEXTURE_3D]=$(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),se(e.DEPTH_TEST),s.setFunc(Ja),fe(!1),De(rp),se(e.CULL_FACE),Re(Un);function se(W){h[W]!==!0&&(e.enable(W),h[W]=!0)}function me(W){h[W]!==!1&&(e.disable(W),h[W]=!1)}function X(W,Ue){return d[W]!==Ue?(e.bindFramebuffer(W,Ue),d[W]=Ue,W===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=Ue),W===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=Ue),!0):!1}function K(W,Ue){let ke=x,Ke=!1;if(W){ke=p.get(Ue),ke===void 0&&(ke=[],p.set(Ue,ke));let Te=W.textures;if(ke.length!==Te.length||ke[0]!==e.COLOR_ATTACHMENT0){for(let ve=0,Ze=Te.length;ve<Ze;ve++)ke[ve]=e.COLOR_ATTACHMENT0+ve;ke.length=Te.length,Ke=!0}}else ke[0]!==e.BACK&&(ke[0]=e.BACK,Ke=!0);Ke&&e.drawBuffers(ke)}function ae(W){return v!==W?(e.useProgram(W),v=W,!0):!1}let N={[ia]:e.FUNC_ADD,[wv]:e.FUNC_SUBTRACT,[Tv]:e.FUNC_REVERSE_SUBTRACT};N[Ev]=e.MIN,N[Av]=e.MAX;let ge={[Cv]:e.ZERO,[Rv]:e.ONE,[Lv]:e.SRC_COLOR,[oh]:e.SRC_ALPHA,[Nv]:e.SRC_ALPHA_SATURATE,[Uv]:e.DST_COLOR,[Pv]:e.DST_ALPHA,[Iv]:e.ONE_MINUS_SRC_COLOR,[lh]:e.ONE_MINUS_SRC_ALPHA,[kv]:e.ONE_MINUS_DST_COLOR,[Dv]:e.ONE_MINUS_DST_ALPHA,[Fv]:e.CONSTANT_COLOR,[zv]:e.ONE_MINUS_CONSTANT_COLOR,[Ov]:e.CONSTANT_ALPHA,[Bv]:e.ONE_MINUS_CONSTANT_ALPHA};function Re(W,Ue,ke,Ke,Te,ve,Ze,Je,jt,wt){if(W===Un){m===!0&&(me(e.BLEND),m=!1);return}if(m===!1&&(se(e.BLEND),m=!0),W!==Sv){if(W!==g||wt!==S){if((u!==ia||_!==ia)&&(e.blendEquation(e.FUNC_ADD),u=ia,_=ia),wt)switch(W){case Pr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Dr:e.blendFunc(e.ONE,e.ONE);break;case np:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case ap:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Pr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Dr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case np:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ap:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}y=null,f=null,M=null,b=null,w.set(0,0,0),E=0,g=W,S=wt}return}Te=Te||Ue,ve=ve||ke,Ze=Ze||Ke,(Ue!==u||Te!==_)&&(e.blendEquationSeparate(N[Ue],N[Te]),u=Ue,_=Te),(ke!==y||Ke!==f||ve!==M||Ze!==b)&&(e.blendFuncSeparate(ge[ke],ge[Ke],ge[ve],ge[Ze]),y=ke,f=Ke,M=ve,b=Ze),(Je.equals(w)===!1||jt!==E)&&(e.blendColor(Je.r,Je.g,Je.b,jt),w.copy(Je),E=jt),g=W,S=!1}function Xe(W,Ue){W.side===ui?me(e.CULL_FACE):se(e.CULL_FACE);let ke=W.side===bi;Ue&&(ke=!ke),fe(ke),W.blending===Pr&&W.transparent===!1?Re(Un):Re(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),s.setFunc(W.depthFunc),s.setTest(W.depthTest),s.setMask(W.depthWrite),a.setMask(W.colorWrite);let Ke=W.stencilWrite;o.setTest(Ke),Ke&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),xe(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):me(e.SAMPLE_ALPHA_TO_COVERAGE)}function fe(W){T!==W&&(W?e.frontFace(e.CW):e.frontFace(e.CCW),T=W)}function De(W){W!==bv?(se(e.CULL_FACE),W!==C&&(W===rp?e.cullFace(e.BACK):W===Mv?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):me(e.CULL_FACE),C=W}function be(W){W!==R&&(k&&e.lineWidth(W),R=W)}function xe(W,Ue,ke){W?(se(e.POLYGON_OFFSET_FILL),(A!==Ue||L!==ke)&&(e.polygonOffset(Ue,ke),A=Ue,L=ke)):me(e.POLYGON_OFFSET_FILL)}function tt(W){W?se(e.SCISSOR_TEST):me(e.SCISSOR_TEST)}function Ae(W){W===void 0&&(W=e.TEXTURE0+D-1),F!==W&&(e.activeTexture(W),F=W)}function rt(W,Ue,ke){ke===void 0&&(F===null?ke=e.TEXTURE0+D-1:ke=F);let Ke=V[ke];Ke===void 0&&(Ke={type:void 0,texture:void 0},V[ke]=Ke),(Ke.type!==W||Ke.texture!==Ue)&&(F!==ke&&(e.activeTexture(ke),F=ke),e.bindTexture(W,Ue||Q[W]),Ke.type=W,Ke.texture=Ue)}function H(){let W=V[F];W!==void 0&&W.type!==void 0&&(e.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function U(){try{e.compressedTexImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function j(){try{e.compressedTexImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function te(){try{e.texSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ue(){try{e.texSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ee(){try{e.compressedTexSubImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Le(){try{e.compressedTexSubImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Me(){try{e.texStorage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Be(){try{e.texStorage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function qe(){try{e.texImage2D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ye(){try{e.texImage3D(...arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function we(W){_e.equals(W)===!1&&(e.scissor(W.x,W.y,W.z,W.w),_e.copy(W))}function Fe(W){ie.equals(W)===!1&&(e.viewport(W.x,W.y,W.z,W.w),ie.copy(W))}function We(W,Ue){let ke=c.get(Ue);ke===void 0&&(ke=new WeakMap,c.set(Ue,ke));let Ke=ke.get(W);Ke===void 0&&(Ke=e.getUniformBlockIndex(Ue,W.name),ke.set(W,Ke))}function Pe(W,Ue){let ke=c.get(Ue).get(W);l.get(Ue)!==ke&&(e.uniformBlockBinding(Ue,ke,W.__bindingPointIndex),l.set(Ue,ke))}function lt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},F=null,V={},d={},p=new WeakMap,x=[],v=null,m=!1,g=null,u=null,y=null,f=null,_=null,M=null,b=null,w=new je(0,0,0),E=0,S=!1,T=null,C=null,R=null,A=null,L=null,_e.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:se,disable:me,bindFramebuffer:X,drawBuffers:K,useProgram:ae,setBlending:Re,setMaterial:Xe,setFlipSided:fe,setCullFace:De,setLineWidth:be,setPolygonOffset:xe,setScissorTest:tt,activeTexture:Ae,bindTexture:rt,unbindTexture:H,compressedTexImage2D:U,compressedTexImage3D:j,texImage2D:qe,texImage3D:ye,updateUBOMapping:We,uniformBlockBinding:Pe,texStorage2D:Me,texStorage3D:Be,texSubImage2D:te,texSubImage3D:ue,compressedTexSubImage2D:ee,compressedTexSubImage3D:Le,scissor:we,viewport:Fe,reset:lt}}function zM(e,t,i,r,n,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,d,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(H,U){return x?new OffscreenCanvas(H,U):kl("canvas")}function m(H,U,j){let te=1,ue=rt(H);if((ue.width>j||ue.height>j)&&(te=j/Math.max(ue.width,ue.height)),te<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let ee=Math.floor(te*ue.width),Le=Math.floor(te*ue.height);d===void 0&&(d=v(ee,Le));let Me=U?v(ee,Le):d;return Me.width=ee,Me.height=Le,Me.getContext("2d").drawImage(H,0,0,ee,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+ee+"x"+Le+")."),Me}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),H;return H}function g(H){return H.generateMipmaps}function u(H){e.generateMipmap(H)}function y(H){return H.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?e.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function f(H,U,j,te,ue=!1){if(H!==null){if(e[H]!==void 0)return e[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let ee=U;if(U===e.RED&&(j===e.FLOAT&&(ee=e.R32F),j===e.HALF_FLOAT&&(ee=e.R16F),j===e.UNSIGNED_BYTE&&(ee=e.R8)),U===e.RED_INTEGER&&(j===e.UNSIGNED_BYTE&&(ee=e.R8UI),j===e.UNSIGNED_SHORT&&(ee=e.R16UI),j===e.UNSIGNED_INT&&(ee=e.R32UI),j===e.BYTE&&(ee=e.R8I),j===e.SHORT&&(ee=e.R16I),j===e.INT&&(ee=e.R32I)),U===e.RG&&(j===e.FLOAT&&(ee=e.RG32F),j===e.HALF_FLOAT&&(ee=e.RG16F),j===e.UNSIGNED_BYTE&&(ee=e.RG8)),U===e.RG_INTEGER&&(j===e.UNSIGNED_BYTE&&(ee=e.RG8UI),j===e.UNSIGNED_SHORT&&(ee=e.RG16UI),j===e.UNSIGNED_INT&&(ee=e.RG32UI),j===e.BYTE&&(ee=e.RG8I),j===e.SHORT&&(ee=e.RG16I),j===e.INT&&(ee=e.RG32I)),U===e.RGB_INTEGER&&(j===e.UNSIGNED_BYTE&&(ee=e.RGB8UI),j===e.UNSIGNED_SHORT&&(ee=e.RGB16UI),j===e.UNSIGNED_INT&&(ee=e.RGB32UI),j===e.BYTE&&(ee=e.RGB8I),j===e.SHORT&&(ee=e.RGB16I),j===e.INT&&(ee=e.RGB32I)),U===e.RGBA_INTEGER&&(j===e.UNSIGNED_BYTE&&(ee=e.RGBA8UI),j===e.UNSIGNED_SHORT&&(ee=e.RGBA16UI),j===e.UNSIGNED_INT&&(ee=e.RGBA32UI),j===e.BYTE&&(ee=e.RGBA8I),j===e.SHORT&&(ee=e.RGBA16I),j===e.INT&&(ee=e.RGBA32I)),U===e.RGB&&(j===e.UNSIGNED_INT_5_9_9_9_REV&&(ee=e.RGB9_E5),j===e.UNSIGNED_INT_10F_11F_11F_REV&&(ee=e.R11F_G11F_B10F)),U===e.RGBA){let Le=ue?Dl:Dt.getTransfer(te);j===e.FLOAT&&(ee=e.RGBA32F),j===e.HALF_FLOAT&&(ee=e.RGBA16F),j===e.UNSIGNED_BYTE&&(ee=Le===Bt?e.SRGB8_ALPHA8:e.RGBA8),j===e.UNSIGNED_SHORT_4_4_4_4&&(ee=e.RGBA4),j===e.UNSIGNED_SHORT_5_5_5_1&&(ee=e.RGB5_A1)}return(ee===e.R16F||ee===e.R32F||ee===e.RG16F||ee===e.RG32F||ee===e.RGBA16F||ee===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ee}function _(H,U){let j;return H?U===null||U===ln||U===so?j=e.DEPTH24_STENCIL8:U===sn?j=e.DEPTH32F_STENCIL8:U===ao&&(j=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===ln||U===so?j=e.DEPTH_COMPONENT24:U===sn?j=e.DEPTH_COMPONENT32F:U===ao&&(j=e.DEPTH_COMPONENT16),j}function M(H,U){return g(H)===!0||H.isFramebufferTexture&&H.minFilter!==Ji&&H.minFilter!==or?Math.log2(Math.max(U.width,U.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?U.mipmaps.length:1}function b(H){let U=H.target;U.removeEventListener("dispose",b),E(U),U.isVideoTexture&&h.delete(U)}function w(H){let U=H.target;U.removeEventListener("dispose",w),T(U)}function E(H){let U=r.get(H);if(U.__webglInit===void 0)return;let j=H.source,te=p.get(j);if(te){let ue=te[U.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&S(H),Object.keys(te).length===0&&p.delete(j)}r.remove(H)}function S(H){let U=r.get(H);e.deleteTexture(U.__webglTexture);let j=H.source,te=p.get(j);delete te[U.__cacheKey],s.memory.textures--}function T(H){let U=r.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),r.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(U.__webglFramebuffer[te]))for(let ue=0;ue<U.__webglFramebuffer[te].length;ue++)e.deleteFramebuffer(U.__webglFramebuffer[te][ue]);else e.deleteFramebuffer(U.__webglFramebuffer[te]);U.__webglDepthbuffer&&e.deleteRenderbuffer(U.__webglDepthbuffer[te])}else{if(Array.isArray(U.__webglFramebuffer))for(let te=0;te<U.__webglFramebuffer.length;te++)e.deleteFramebuffer(U.__webglFramebuffer[te]);else e.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&e.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&e.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let te=0;te<U.__webglColorRenderbuffer.length;te++)U.__webglColorRenderbuffer[te]&&e.deleteRenderbuffer(U.__webglColorRenderbuffer[te]);U.__webglDepthRenderbuffer&&e.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let j=H.textures;for(let te=0,ue=j.length;te<ue;te++){let ee=r.get(j[te]);ee.__webglTexture&&(e.deleteTexture(ee.__webglTexture),s.memory.textures--),r.remove(j[te])}r.remove(H)}let C=0;function R(){C=0}function A(){let H=C;return H>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+n.maxTextures),C+=1,H}function L(H){let U=[];return U.push(H.wrapS),U.push(H.wrapT),U.push(H.wrapR||0),U.push(H.magFilter),U.push(H.minFilter),U.push(H.anisotropy),U.push(H.internalFormat),U.push(H.format),U.push(H.type),U.push(H.generateMipmaps),U.push(H.premultiplyAlpha),U.push(H.flipY),U.push(H.unpackAlignment),U.push(H.colorSpace),U.join()}function D(H,U){let j=r.get(H);if(H.isVideoTexture&&tt(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&j.__version!==H.version){let te=H.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(j,H,U);return}}else H.isExternalTexture&&(j.__webglTexture=H.sourceTexture?H.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,j.__webglTexture,e.TEXTURE0+U)}function k(H,U){let j=r.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&j.__version!==H.version){Q(j,H,U);return}i.bindTexture(e.TEXTURE_2D_ARRAY,j.__webglTexture,e.TEXTURE0+U)}function O(H,U){let j=r.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&j.__version!==H.version){Q(j,H,U);return}i.bindTexture(e.TEXTURE_3D,j.__webglTexture,e.TEXTURE0+U)}function I(H,U){let j=r.get(H);if(H.version>0&&j.__version!==H.version){se(j,H,U);return}i.bindTexture(e.TEXTURE_CUBE_MAP,j.__webglTexture,e.TEXTURE0+U)}let F={[xh]:e.REPEAT,[na]:e.CLAMP_TO_EDGE,[_h]:e.MIRRORED_REPEAT},V={[Ji]:e.NEAREST,[Yv]:e.NEAREST_MIPMAP_NEAREST,[Jo]:e.NEAREST_MIPMAP_LINEAR,[or]:e.LINEAR,[Tu]:e.LINEAR_MIPMAP_NEAREST,[aa]:e.LINEAR_MIPMAP_LINEAR},G={[ex]:e.NEVER,[sx]:e.ALWAYS,[tx]:e.LESS,[ym]:e.LEQUAL,[ix]:e.EQUAL,[ax]:e.GEQUAL,[rx]:e.GREATER,[nx]:e.NOTEQUAL};function J(H,U){if(U.type===sn&&t.has("OES_texture_float_linear")===!1&&(U.magFilter===or||U.magFilter===Tu||U.magFilter===Jo||U.magFilter===aa||U.minFilter===or||U.minFilter===Tu||U.minFilter===Jo||U.minFilter===aa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(H,e.TEXTURE_WRAP_S,F[U.wrapS]),e.texParameteri(H,e.TEXTURE_WRAP_T,F[U.wrapT]),(H===e.TEXTURE_3D||H===e.TEXTURE_2D_ARRAY)&&e.texParameteri(H,e.TEXTURE_WRAP_R,F[U.wrapR]),e.texParameteri(H,e.TEXTURE_MAG_FILTER,V[U.magFilter]),e.texParameteri(H,e.TEXTURE_MIN_FILTER,V[U.minFilter]),U.compareFunction&&(e.texParameteri(H,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(H,e.TEXTURE_COMPARE_FUNC,G[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===Ji||U.minFilter!==Jo&&U.minFilter!==aa||U.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||r.get(U).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");e.texParameterf(H,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,n.getMaxAnisotropy())),r.get(U).__currentAnisotropy=U.anisotropy}}}function _e(H,U){let j=!1;H.__webglInit===void 0&&(H.__webglInit=!0,U.addEventListener("dispose",b));let te=U.source,ue=p.get(te);ue===void 0&&(ue={},p.set(te,ue));let ee=L(U);if(ee!==H.__cacheKey){ue[ee]===void 0&&(ue[ee]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,j=!0),ue[ee].usedTimes++;let Le=ue[H.__cacheKey];Le!==void 0&&(ue[H.__cacheKey].usedTimes--,Le.usedTimes===0&&S(U)),H.__cacheKey=ee,H.__webglTexture=ue[ee].texture}return j}function ie(H,U,j){return Math.floor(Math.floor(H/j)/U)}function $(H,U,j,te){let ue=H.updateRanges;if(ue.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,U.width,U.height,j,te,U.data);else{ue.sort((qe,ye)=>qe.start-ye.start);let ee=0;for(let qe=1;qe<ue.length;qe++){let ye=ue[ee],we=ue[qe],Fe=ye.start+ye.count,We=ie(we.start,U.width,4),Pe=ie(ye.start,U.width,4);we.start<=Fe+1&&We===Pe&&ie(we.start+we.count-1,U.width,4)===We?ye.count=Math.max(ye.count,we.start+we.count-ye.start):(++ee,ue[ee]=we)}ue.length=ee+1;let Le=e.getParameter(e.UNPACK_ROW_LENGTH),Me=e.getParameter(e.UNPACK_SKIP_PIXELS),Be=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,U.width);for(let qe=0,ye=ue.length;qe<ye;qe++){let we=ue[qe],Fe=Math.floor(we.start/4),We=Math.ceil(we.count/4),Pe=Fe%U.width,lt=Math.floor(Fe/U.width),W=We;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Pe),e.pixelStorei(e.UNPACK_SKIP_ROWS,lt),i.texSubImage2D(e.TEXTURE_2D,0,Pe,lt,W,1,j,te,U.data)}H.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,Le),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),e.pixelStorei(e.UNPACK_SKIP_ROWS,Be)}}function Q(H,U,j){let te=e.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(te=e.TEXTURE_2D_ARRAY),U.isData3DTexture&&(te=e.TEXTURE_3D);let ue=_e(H,U),ee=U.source;i.bindTexture(te,H.__webglTexture,e.TEXTURE0+j);let Le=r.get(ee);if(ee.version!==Le.__version||ue===!0){i.activeTexture(e.TEXTURE0+j);let Me=Dt.getPrimaries(Dt.workingColorSpace),Be=U.colorSpace===Dn?null:Dt.getPrimaries(U.colorSpace),qe=U.colorSpace===Dn||Me===Be?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,U.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let ye=m(U.image,!1,n.maxTextureSize);ye=Ae(U,ye);let we=a.convert(U.format,U.colorSpace),Fe=a.convert(U.type),We=f(U.internalFormat,we,Fe,U.colorSpace,U.isVideoTexture);J(te,U);let Pe,lt=U.mipmaps,W=U.isVideoTexture!==!0,Ue=Le.__version===void 0||ue===!0,ke=ee.dataReady,Ke=M(U,ye);if(U.isDepthTexture)We=_(U.format===lo,U.type),Ue&&(W?i.texStorage2D(e.TEXTURE_2D,1,We,ye.width,ye.height):i.texImage2D(e.TEXTURE_2D,0,We,ye.width,ye.height,0,we,Fe,null));else if(U.isDataTexture)if(lt.length>0){W&&Ue&&i.texStorage2D(e.TEXTURE_2D,Ke,We,lt[0].width,lt[0].height);for(let Te=0,ve=lt.length;Te<ve;Te++)Pe=lt[Te],W?ke&&i.texSubImage2D(e.TEXTURE_2D,Te,0,0,Pe.width,Pe.height,we,Fe,Pe.data):i.texImage2D(e.TEXTURE_2D,Te,We,Pe.width,Pe.height,0,we,Fe,Pe.data);U.generateMipmaps=!1}else W?(Ue&&i.texStorage2D(e.TEXTURE_2D,Ke,We,ye.width,ye.height),ke&&$(U,ye,we,Fe)):i.texImage2D(e.TEXTURE_2D,0,We,ye.width,ye.height,0,we,Fe,ye.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){W&&Ue&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ke,We,lt[0].width,lt[0].height,ye.depth);for(let Te=0,ve=lt.length;Te<ve;Te++)if(Pe=lt[Te],U.format!==_r)if(we!==null)if(W){if(ke)if(U.layerUpdates.size>0){let Ze=zp(Pe.width,Pe.height,U.format,U.type);for(let Je of U.layerUpdates){let jt=Pe.data.subarray(Je*Ze/Pe.data.BYTES_PER_ELEMENT,(Je+1)*Ze/Pe.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Te,0,0,Je,Pe.width,Pe.height,1,we,jt)}U.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Te,0,0,0,Pe.width,Pe.height,ye.depth,we,Pe.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Te,We,Pe.width,Pe.height,ye.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else W?ke&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,Te,0,0,0,Pe.width,Pe.height,ye.depth,we,Fe,Pe.data):i.texImage3D(e.TEXTURE_2D_ARRAY,Te,We,Pe.width,Pe.height,ye.depth,0,we,Fe,Pe.data)}else{W&&Ue&&i.texStorage2D(e.TEXTURE_2D,Ke,We,lt[0].width,lt[0].height);for(let Te=0,ve=lt.length;Te<ve;Te++)Pe=lt[Te],U.format!==_r?we!==null?W?ke&&i.compressedTexSubImage2D(e.TEXTURE_2D,Te,0,0,Pe.width,Pe.height,we,Pe.data):i.compressedTexImage2D(e.TEXTURE_2D,Te,We,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):W?ke&&i.texSubImage2D(e.TEXTURE_2D,Te,0,0,Pe.width,Pe.height,we,Fe,Pe.data):i.texImage2D(e.TEXTURE_2D,Te,We,Pe.width,Pe.height,0,we,Fe,Pe.data)}else if(U.isDataArrayTexture)if(W){if(Ue&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ke,We,ye.width,ye.height,ye.depth),ke)if(U.layerUpdates.size>0){let Te=zp(ye.width,ye.height,U.format,U.type);for(let ve of U.layerUpdates){let Ze=ye.data.subarray(ve*Te/ye.data.BYTES_PER_ELEMENT,(ve+1)*Te/ye.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ve,ye.width,ye.height,1,we,Fe,Ze)}U.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,we,Fe,ye.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,We,ye.width,ye.height,ye.depth,0,we,Fe,ye.data);else if(U.isData3DTexture)W?(Ue&&i.texStorage3D(e.TEXTURE_3D,Ke,We,ye.width,ye.height,ye.depth),ke&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,we,Fe,ye.data)):i.texImage3D(e.TEXTURE_3D,0,We,ye.width,ye.height,ye.depth,0,we,Fe,ye.data);else if(U.isFramebufferTexture){if(Ue)if(W)i.texStorage2D(e.TEXTURE_2D,Ke,We,ye.width,ye.height);else{let Te=ye.width,ve=ye.height;for(let Ze=0;Ze<Ke;Ze++)i.texImage2D(e.TEXTURE_2D,Ze,We,Te,ve,0,we,Fe,null),Te>>=1,ve>>=1}}else if(lt.length>0){if(W&&Ue){let Te=rt(lt[0]);i.texStorage2D(e.TEXTURE_2D,Ke,We,Te.width,Te.height)}for(let Te=0,ve=lt.length;Te<ve;Te++)Pe=lt[Te],W?ke&&i.texSubImage2D(e.TEXTURE_2D,Te,0,0,we,Fe,Pe):i.texImage2D(e.TEXTURE_2D,Te,We,we,Fe,Pe);U.generateMipmaps=!1}else if(W){if(Ue){let Te=rt(ye);i.texStorage2D(e.TEXTURE_2D,Ke,We,Te.width,Te.height)}ke&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,we,Fe,ye)}else i.texImage2D(e.TEXTURE_2D,0,We,we,Fe,ye);g(U)&&u(te),Le.__version=ee.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function se(H,U,j){if(U.image.length!==6)return;let te=_e(H,U),ue=U.source;i.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+j);let ee=r.get(ue);if(ue.version!==ee.__version||te===!0){i.activeTexture(e.TEXTURE0+j);let Le=Dt.getPrimaries(Dt.workingColorSpace),Me=U.colorSpace===Dn?null:Dt.getPrimaries(U.colorSpace),Be=U.colorSpace===Dn||Le===Me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,U.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let qe=U.isCompressedTexture||U.image[0].isCompressedTexture,ye=U.image[0]&&U.image[0].isDataTexture,we=[];for(let ve=0;ve<6;ve++)!qe&&!ye?we[ve]=m(U.image[ve],!0,n.maxCubemapSize):we[ve]=ye?U.image[ve].image:U.image[ve],we[ve]=Ae(U,we[ve]);let Fe=we[0],We=a.convert(U.format,U.colorSpace),Pe=a.convert(U.type),lt=f(U.internalFormat,We,Pe,U.colorSpace),W=U.isVideoTexture!==!0,Ue=ee.__version===void 0||te===!0,ke=ue.dataReady,Ke=M(U,Fe);J(e.TEXTURE_CUBE_MAP,U);let Te;if(qe){W&&Ue&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Ke,lt,Fe.width,Fe.height);for(let ve=0;ve<6;ve++){Te=we[ve].mipmaps;for(let Ze=0;Ze<Te.length;Ze++){let Je=Te[Ze];U.format!==_r?We!==null?W?ke&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,0,0,Je.width,Je.height,We,Je.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,lt,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?ke&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,0,0,Je.width,Je.height,We,Pe,Je.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze,lt,Je.width,Je.height,0,We,Pe,Je.data)}}}else{if(Te=U.mipmaps,W&&Ue){Te.length>0&&Ke++;let ve=rt(we[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Ke,lt,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(ye){W?ke&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,we[ve].width,we[ve].height,We,Pe,we[ve].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,lt,we[ve].width,we[ve].height,0,We,Pe,we[ve].data);for(let Ze=0;Ze<Te.length;Ze++){let Je=Te[Ze].image[ve].image;W?ke&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,0,0,Je.width,Je.height,We,Pe,Je.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,lt,Je.width,Je.height,0,We,Pe,Je.data)}}else{W?ke&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,We,Pe,we[ve]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,lt,We,Pe,we[ve]);for(let Ze=0;Ze<Te.length;Ze++){let Je=Te[Ze];W?ke&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,0,0,We,Pe,Je.image[ve]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ze+1,lt,We,Pe,Je.image[ve])}}}g(U)&&u(e.TEXTURE_CUBE_MAP),ee.__version=ue.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function me(H,U,j,te,ue,ee){let Le=a.convert(j.format,j.colorSpace),Me=a.convert(j.type),Be=f(j.internalFormat,Le,Me,j.colorSpace),qe=r.get(U),ye=r.get(j);if(ye.__renderTarget=U,!qe.__hasExternalTextures){let we=Math.max(1,U.width>>ee),Fe=Math.max(1,U.height>>ee);ue===e.TEXTURE_3D||ue===e.TEXTURE_2D_ARRAY?i.texImage3D(ue,ee,Be,we,Fe,U.depth,0,Le,Me,null):i.texImage2D(ue,ee,Be,we,Fe,0,Le,Me,null)}i.bindFramebuffer(e.FRAMEBUFFER,H),xe(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,te,ue,ye.__webglTexture,0,be(U)):(ue===e.TEXTURE_2D||ue>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,te,ue,ye.__webglTexture,ee),i.bindFramebuffer(e.FRAMEBUFFER,null)}function X(H,U,j){if(e.bindRenderbuffer(e.RENDERBUFFER,H),U.depthBuffer){let te=U.depthTexture,ue=te&&te.isDepthTexture?te.type:null,ee=_(U.stencilBuffer,ue),Le=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Me=be(U);xe(U)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me,ee,U.width,U.height):j?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me,ee,U.width,U.height):e.renderbufferStorage(e.RENDERBUFFER,ee,U.width,U.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Le,e.RENDERBUFFER,H)}else{let te=U.textures;for(let ue=0;ue<te.length;ue++){let ee=te[ue],Le=a.convert(ee.format,ee.colorSpace),Me=a.convert(ee.type),Be=f(ee.internalFormat,Le,Me,ee.colorSpace),qe=be(U);j&&xe(U)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,qe,Be,U.width,U.height):xe(U)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,qe,Be,U.width,U.height):e.renderbufferStorage(e.RENDERBUFFER,Be,U.width,U.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function K(H,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,H),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=r.get(U.depthTexture);j.__renderTarget=U,(!j.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),D(U.depthTexture,0);let te=j.__webglTexture,ue=be(U);if(U.depthTexture.format===oo)xe(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,te,0,ue):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,te,0);else if(U.depthTexture.format===lo)xe(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,te,0,ue):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function ae(H){let U=r.get(H),j=H.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==H.depthTexture){let te=H.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),te){let ue=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,te.removeEventListener("dispose",ue)};te.addEventListener("dispose",ue),U.__depthDisposeCallback=ue}U.__boundDepthTexture=te}if(H.depthTexture&&!U.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");let te=H.texture.mipmaps;te&&te.length>0?K(U.__webglFramebuffer[0],H):K(U.__webglFramebuffer,H)}else if(j){U.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(i.bindFramebuffer(e.FRAMEBUFFER,U.__webglFramebuffer[te]),U.__webglDepthbuffer[te]===void 0)U.__webglDepthbuffer[te]=e.createRenderbuffer(),X(U.__webglDepthbuffer[te],H,!1);else{let ue=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=U.__webglDepthbuffer[te];e.bindRenderbuffer(e.RENDERBUFFER,ee),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,ee)}}else{let te=H.texture.mipmaps;if(te&&te.length>0?i.bindFramebuffer(e.FRAMEBUFFER,U.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=e.createRenderbuffer(),X(U.__webglDepthbuffer,H,!1);else{let ue=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ee=U.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ee),e.framebufferRenderbuffer(e.FRAMEBUFFER,ue,e.RENDERBUFFER,ee)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function N(H,U,j){let te=r.get(H);U!==void 0&&me(te.__webglFramebuffer,H,H.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),j!==void 0&&ae(H)}function ge(H){let U=H.texture,j=r.get(H),te=r.get(U);H.addEventListener("dispose",w);let ue=H.textures,ee=H.isWebGLCubeRenderTarget===!0,Le=ue.length>1;if(Le||(te.__webglTexture===void 0&&(te.__webglTexture=e.createTexture()),te.__version=U.version,s.memory.textures++),ee){j.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(U.mipmaps&&U.mipmaps.length>0){j.__webglFramebuffer[Me]=[];for(let Be=0;Be<U.mipmaps.length;Be++)j.__webglFramebuffer[Me][Be]=e.createFramebuffer()}else j.__webglFramebuffer[Me]=e.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){j.__webglFramebuffer=[];for(let Me=0;Me<U.mipmaps.length;Me++)j.__webglFramebuffer[Me]=e.createFramebuffer()}else j.__webglFramebuffer=e.createFramebuffer();if(Le)for(let Me=0,Be=ue.length;Me<Be;Me++){let qe=r.get(ue[Me]);qe.__webglTexture===void 0&&(qe.__webglTexture=e.createTexture(),s.memory.textures++)}if(H.samples>0&&xe(H)===!1){j.__webglMultisampledFramebuffer=e.createFramebuffer(),j.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Me=0;Me<ue.length;Me++){let Be=ue[Me];j.__webglColorRenderbuffer[Me]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,j.__webglColorRenderbuffer[Me]);let qe=a.convert(Be.format,Be.colorSpace),ye=a.convert(Be.type),we=f(Be.internalFormat,qe,ye,Be.colorSpace,H.isXRRenderTarget===!0),Fe=be(H);e.renderbufferStorageMultisample(e.RENDERBUFFER,Fe,we,H.width,H.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,j.__webglColorRenderbuffer[Me])}e.bindRenderbuffer(e.RENDERBUFFER,null),H.depthBuffer&&(j.__webglDepthRenderbuffer=e.createRenderbuffer(),X(j.__webglDepthRenderbuffer,H,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ee){i.bindTexture(e.TEXTURE_CUBE_MAP,te.__webglTexture),J(e.TEXTURE_CUBE_MAP,U);for(let Me=0;Me<6;Me++)if(U.mipmaps&&U.mipmaps.length>0)for(let Be=0;Be<U.mipmaps.length;Be++)me(j.__webglFramebuffer[Me][Be],H,U,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Be);else me(j.__webglFramebuffer[Me],H,U,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);g(U)&&u(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Le){for(let Me=0,Be=ue.length;Me<Be;Me++){let qe=ue[Me],ye=r.get(qe),we=e.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(we=H.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(we,ye.__webglTexture),J(we,qe),me(j.__webglFramebuffer,H,qe,e.COLOR_ATTACHMENT0+Me,we,0),g(qe)&&u(we)}i.unbindTexture()}else{let Me=e.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Me=H.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(Me,te.__webglTexture),J(Me,U),U.mipmaps&&U.mipmaps.length>0)for(let Be=0;Be<U.mipmaps.length;Be++)me(j.__webglFramebuffer[Be],H,U,e.COLOR_ATTACHMENT0,Me,Be);else me(j.__webglFramebuffer,H,U,e.COLOR_ATTACHMENT0,Me,0);g(U)&&u(Me),i.unbindTexture()}H.depthBuffer&&ae(H)}function Re(H){let U=H.textures;for(let j=0,te=U.length;j<te;j++){let ue=U[j];if(g(ue)){let ee=y(H),Le=r.get(ue).__webglTexture;i.bindTexture(ee,Le),u(ee),i.unbindTexture()}}}let Xe=[],fe=[];function De(H){if(H.samples>0){if(xe(H)===!1){let U=H.textures,j=H.width,te=H.height,ue=e.COLOR_BUFFER_BIT,ee=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Le=r.get(H),Me=U.length>1;if(Me)for(let qe=0;qe<U.length;qe++)i.bindFramebuffer(e.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+qe,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+qe,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer);let Be=H.texture.mipmaps;Be&&Be.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Le.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let qe=0;qe<U.length;qe++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(ue|=e.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(ue|=e.STENCIL_BUFFER_BIT)),Me){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Le.__webglColorRenderbuffer[qe]);let ye=r.get(U[qe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ye,0)}e.blitFramebuffer(0,0,j,te,0,0,j,te,ue,e.NEAREST),l===!0&&(Xe.length=0,fe.length=0,Xe.push(e.COLOR_ATTACHMENT0+qe),H.depthBuffer&&H.resolveDepthBuffer===!1&&(Xe.push(ee),fe.push(ee),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,fe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Xe))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Me)for(let qe=0;qe<U.length;qe++){i.bindFramebuffer(e.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+qe,e.RENDERBUFFER,Le.__webglColorRenderbuffer[qe]);let ye=r.get(U[qe]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Le.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+qe,e.TEXTURE_2D,ye,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&l){let U=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[U])}}}function be(H){return Math.min(n.maxSamples,H.samples)}function xe(H){let U=r.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function tt(H){let U=s.render.frame;h.get(H)!==U&&(h.set(H,U),H.update())}function Ae(H,U){let j=H.colorSpace,te=H.format,ue=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||j!==ts&&j!==Dn&&(Dt.getTransfer(j)===Bt?(te!==_r||ue!==Ur)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),U}function rt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=k,this.setTexture3D=O,this.setTextureCube=I,this.rebindTextures=N,this.setupRenderTarget=ge,this.updateRenderTargetMipmap=Re,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=me,this.useMultisampledRTT=xe}function OM(e,t){function i(r,n=Dn){let a,s=Dt.getTransfer(n);if(r===Ur)return e.UNSIGNED_BYTE;if(r===id)return e.UNSIGNED_SHORT_4_4_4_4;if(r===rd)return e.UNSIGNED_SHORT_5_5_5_1;if(r===fm)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===pm)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===hm)return e.BYTE;if(r===dm)return e.SHORT;if(r===ao)return e.UNSIGNED_SHORT;if(r===td)return e.INT;if(r===ln)return e.UNSIGNED_INT;if(r===sn)return e.FLOAT;if(r===uo)return e.HALF_FLOAT;if(r===mm)return e.ALPHA;if(r===gm)return e.RGB;if(r===_r)return e.RGBA;if(r===oo)return e.DEPTH_COMPONENT;if(r===lo)return e.DEPTH_STENCIL;if(r===vm)return e.RED;if(r===nd)return e.RED_INTEGER;if(r===xm)return e.RG;if(r===ad)return e.RG_INTEGER;if(r===sd)return e.RGBA_INTEGER;if(r===Tl||r===El||r===Al||r===Cl)if(s===Bt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Tl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===El)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Al)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Cl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Tl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===El)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Al)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Cl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===yh||r===bh||r===Mh||r===Sh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===yh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===bh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Mh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Sh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===wh||r===Th||r===Eh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===wh||r===Th)return s===Bt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Eh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ah||r===Ch||r===Rh||r===Lh||r===Ih||r===Ph||r===Dh||r===Uh||r===kh||r===Nh||r===Fh||r===zh||r===Oh||r===Bh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ah)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Ch)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Rh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Lh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ih)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Ph)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Dh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Uh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===kh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Nh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Fh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===zh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Oh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Bh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Hh||r===Vh||r===Gh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Hh)return s===Bt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Vh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Gh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===$h||r===Wh||r===jh||r===qh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===$h)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Wh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===jh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===qh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===so?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var BM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,HM=`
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

}`,VM=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new $m(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Mi({vertexShader:BM,fragmentShader:HM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Mr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},GM=class extends rs{constructor(e,t){super();let i=this,r=null,n=1,a=null,s="local-floor",o=1,l=null,c=null,h=null,d=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new VM,g={},u=t.getContextAttributes(),y=null,f=null,_=[],M=[],b=new ut,w=null,E=new sr;E.viewport=new Ct;let S=new sr;S.viewport=new Ct;let T=[E,S],C=new t_,R=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Q=_[$];return Q===void 0&&(Q=new Zu,_[$]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function($){let Q=_[$];return Q===void 0&&(Q=new Zu,_[$]=Q),Q.getGripSpace()},this.getHand=function($){let Q=_[$];return Q===void 0&&(Q=new Zu,_[$]=Q),Q.getHandSpace()};function L($){let Q=M.indexOf($.inputSource);if(Q===-1)return;let se=_[Q];se!==void 0&&(se.update($.inputSource,$.frame,l||a),se.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",k);for(let $=0;$<_.length;$++){let Q=M[$];Q!==null&&(M[$]=null,_[$].disconnect(Q))}R=null,A=null,m.reset();for(let $ in g)delete g[$];e.setRenderTarget(y),p=null,d=null,h=null,r=null,f=null,ie.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){n=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",D),r.addEventListener("inputsourceschange",k),u.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,se=null,me=null;u.depth&&(me=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=u.stencil?lo:oo,se=u.stencil?so:ln);let X={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:n};h=this.getBinding(),d=h.createProjectionLayer(X),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),f=new cn(d.textureWidth,d.textureHeight,{format:_r,type:Ur,depthTexture:new Hl(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:n};p=new XRWebGLLayer(r,t,Q),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new cn(p.framebufferWidth,p.framebufferHeight,{format:_r,type:Ur,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}f.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await r.requestReferenceSpace(s),ie.setContext(r),ie.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k($){for(let Q=0;Q<$.removed.length;Q++){let se=$.removed[Q],me=M.indexOf(se);me>=0&&(M[me]=null,_[me].disconnect(se))}for(let Q=0;Q<$.added.length;Q++){let se=$.added[Q],me=M.indexOf(se);if(me===-1){for(let K=0;K<_.length;K++)if(K>=M.length){M.push(se),me=K;break}else if(M[K]===null){M[K]=se,me=K;break}if(me===-1)break}let X=_[me];X&&X.connect(se)}}let O=new q,I=new q;function F($,Q,se){O.setFromMatrixPosition(Q.matrixWorld),I.setFromMatrixPosition(se.matrixWorld);let me=O.distanceTo(I),X=Q.projectionMatrix.elements,K=se.projectionMatrix.elements,ae=X[14]/(X[10]-1),N=X[14]/(X[10]+1),ge=(X[9]+1)/X[5],Re=(X[9]-1)/X[5],Xe=(X[8]-1)/X[0],fe=(K[8]+1)/K[0],De=ae*Xe,be=ae*fe,xe=me/(-Xe+fe),tt=xe*-Xe;if(Q.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(tt),$.translateZ(xe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),X[10]===-1)$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ae=ae+xe,rt=N+xe,H=De-tt,U=be+(me-tt),j=ge*N/rt*Ae,te=Re*N/rt*Ae;$.projectionMatrix.makePerspective(H,U,j,te,Ae,rt),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function V($,Q){Q===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Q.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let Q=$.near,se=$.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(se=m.depthFar)),C.near=S.near=E.near=Q,C.far=S.far=E.far=se,(R!==C.near||A!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,A=C.far),C.layers.mask=$.layers.mask|6,E.layers.mask=C.layers.mask&3,S.layers.mask=C.layers.mask&5;let me=$.parent,X=C.cameras;V(C,me);for(let K=0;K<X.length;K++)V(X[K],me);X.length===2?F(C,E,S):C.projectionMatrix.copy(E.projectionMatrix),G($,C,me)};function G($,Q,se){se===null?$.matrix.copy(Q.matrixWorld):($.matrix.copy(se.matrixWorld),$.matrix.invert(),$.matrix.multiply(Q.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Q.projectionMatrix),$.projectionMatrixInverse.copy(Q.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Yh*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&p===null))return o},this.setFoveation=function($){o=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function($){return g[$]};let J=null;function _e($,Q){if(c=Q.getViewerPose(l||a),x=Q,c!==null){let se=c.views;p!==null&&(e.setRenderTargetFramebuffer(f,p.framebuffer),e.setRenderTarget(f));let me=!1;se.length!==C.cameras.length&&(C.cameras.length=0,me=!0);for(let K=0;K<se.length;K++){let ae=se[K],N=null;if(p!==null)N=p.getViewport(ae);else{let Re=h.getViewSubImage(d,ae);N=Re.viewport,K===0&&(e.setRenderTargetTextures(f,Re.colorTexture,Re.depthStencilTexture),e.setRenderTarget(f))}let ge=T[K];ge===void 0&&(ge=new sr,ge.layers.enable(K),ge.viewport=new Ct,T[K]=ge),ge.matrix.fromArray(ae.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(ae.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(N.x,N.y,N.width,N.height),K===0&&(C.matrix.copy(ge.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),me===!0&&C.cameras.push(ge)}let X=r.enabledFeatures;if(X&&X.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let K=h.getDepthInformation(se[0]);K&&K.isValid&&K.texture&&m.init(K,r.renderState)}if(X&&X.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let K=0;K<se.length;K++){let ae=se[K].camera;if(ae){let N=g[ae];N||(N=new $m,g[ae]=N);let ge=h.getCameraImage(ae);N.sourceTexture=ge}}}}for(let se=0;se<_.length;se++){let me=M[se],X=_[se];me!==null&&X!==void 0&&X.update(me,Q,l||a)}J&&J($,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),x=null}let ie=new e0;ie.setAnimationLoop(_e),this.setAnimationLoop=function($){J=$},this.dispose=function(){}}},Qn=new kr,$M=new Ft;function WM(e,t){function i(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function r(g,u){u.color.getRGB(g.fogColor.value,km(e)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function n(g,u,y,f,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(g,u):u.isMeshToonMaterial?(a(g,u),d(g,u)):u.isMeshPhongMaterial?(a(g,u),h(g,u)):u.isMeshStandardMaterial?(a(g,u),p(g,u),u.isMeshPhysicalMaterial&&x(g,u,_)):u.isMeshMatcapMaterial?(a(g,u),v(g,u)):u.isMeshDepthMaterial?a(g,u):u.isMeshDistanceMaterial?(a(g,u),m(g,u)):u.isMeshNormalMaterial?a(g,u):u.isLineBasicMaterial?(s(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,y,f):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,i(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,i(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,i(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===bi&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,i(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===bi&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,i(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,i(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,i(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let y=t.get(u),f=y.envMap,_=y.envMapRotation;f&&(g.envMap.value=f,Qn.copy(_),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,f.isCubeTexture&&f.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),g.envMapRotation.value.setFromMatrix4($M.makeRotationFromEuler(Qn)),g.flipEnvMap.value=f.isCubeTexture&&f.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,i(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,i(u.aoMap,g.aoMapTransform))}function s(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,i(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,y,f){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*y,g.scale.value=f*.5,u.map&&(g.map.value=u.map,i(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,i(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,i(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,i(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function d(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function p(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,i(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,i(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function x(g,u,y){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,i(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,i(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,i(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,i(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,i(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===bi&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,i(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,i(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,i(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,i(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,i(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,i(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,i(u.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,u){u.matcap&&(g.matcap.value=u.matcap)}function m(g,u){let y=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:n}}function jM(e,t,i,r){let n={},a={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,f){let _=f.program;r.uniformBlockBinding(y,_)}function c(y,f){let _=n[y.id];_===void 0&&(v(y),_=h(y),n[y.id]=_,y.addEventListener("dispose",g));let M=f.program;r.updateUBOMapping(y,M);let b=t.render.frame;a[y.id]!==b&&(p(y),a[y.id]=b)}function h(y){let f=d();y.__bindingPointIndex=f;let _=e.createBuffer(),M=y.__size,b=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,M,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,f,_),_}function d(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let f=n[y.id],_=y.uniforms,M=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,f);for(let b=0,w=_.length;b<w;b++){let E=Array.isArray(_[b])?_[b]:[_[b]];for(let S=0,T=E.length;S<T;S++){let C=E[S];if(x(C,b,S,M)===!0){let R=C.__offset,A=Array.isArray(C.value)?C.value:[C.value],L=0;for(let D=0;D<A.length;D++){let k=A[D],O=m(k);typeof k=="number"||typeof k=="boolean"?(C.__data[0]=k,e.bufferSubData(e.UNIFORM_BUFFER,R+L,C.__data)):k.isMatrix3?(C.__data[0]=k.elements[0],C.__data[1]=k.elements[1],C.__data[2]=k.elements[2],C.__data[3]=0,C.__data[4]=k.elements[3],C.__data[5]=k.elements[4],C.__data[6]=k.elements[5],C.__data[7]=0,C.__data[8]=k.elements[6],C.__data[9]=k.elements[7],C.__data[10]=k.elements[8],C.__data[11]=0):(k.toArray(C.__data,L),L+=O.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,R,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function x(y,f,_,M){let b=y.value,w=f+"_"+_;if(M[w]===void 0)return typeof b=="number"||typeof b=="boolean"?M[w]=b:M[w]=b.clone(),!0;{let E=M[w];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[w]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function v(y){let f=y.uniforms,_=0,M=16;for(let w=0,E=f.length;w<E;w++){let S=Array.isArray(f[w])?f[w]:[f[w]];for(let T=0,C=S.length;T<C;T++){let R=S[T],A=Array.isArray(R.value)?R.value:[R.value];for(let L=0,D=A.length;L<D;L++){let k=A[L],O=m(k),I=_%M,F=I%O.boundary,V=I+F;_+=F,V!==0&&M-V<O.storage&&(_+=M-V),R.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=O.storage}}}let b=_%M;return b>0&&(_+=M-b),y.__size=_,y.__cache={},this}function m(y){let f={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(f.boundary=4,f.storage=4):y.isVector2?(f.boundary=8,f.storage=8):y.isVector3||y.isColor?(f.boundary=16,f.storage=12):y.isVector4?(f.boundary=16,f.storage=16):y.isMatrix3?(f.boundary=48,f.storage=48):y.isMatrix4?(f.boundary=64,f.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),f}function g(y){let f=y.target;f.removeEventListener("dispose",g);let _=s.indexOf(f.__bindingPointIndex);s.splice(_,1),e.deleteBuffer(n[f.id]),delete n[f.id],delete a[f.id]}function u(){for(let y in n)e.deleteBuffer(n[y]);s=[],n={},a={}}return{bind:l,update:c,dispose:u}}var a0=class{constructor(e={}){let{canvas:t=lx(),context:i=null,depth:r=!0,stencil:n=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,u=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let f=this,_=!1;this._outputColorSpace=ci;let M=0,b=0,w=null,E=-1,S=null,T=new Ct,C=new Ct,R=null,A=new je(0),L=0,D=t.width,k=t.height,O=1,I=null,F=null,V=new Ct(0,0,D,k),G=new Ct(0,0,D,k),J=!1,_e=new fo,ie=!1,$=!1,Q=new Ft,se=new q,me=new Ct,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function ae(){return w===null?O:1}let N=i;function ge(z,Y){return t.getContext(z,Y)}try{let z={alpha:!0,depth:r,stencil:n,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",Ke,!1),N===null){let Y="webgl2";if(N=ge(Y,z),N===null)throw ge(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let Re,Xe,fe,De,be,xe,tt,Ae,rt,H,U,j,te,ue,ee,Le,Me,Be,qe,ye,we,Fe,We,Pe;function lt(){Re=new rb(N),Re.init(),Fe=new OM(N,Re),Xe=new Yy(N,Re,e,Fe),fe=new FM(N,Re),Xe.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),De=new sb(N),be=new wM,xe=new zM(N,Re,fe,be,Xe,Fe,De),tt=new Jy(f),Ae=new ib(f),rt=new d_(N),We=new Xy(N,rt),H=new nb(N,rt,De,We),U=new lb(N,H,rt,De),qe=new ob(N,Xe,xe),Le=new Ky(be),j=new SM(f,tt,Ae,Re,Xe,We,Le),te=new WM(f,be),ue=new EM,ee=new PM(Re),Be=new qy(f,tt,Ae,fe,U,p,o),Me=new kM(f,U,Xe),Pe=new jM(N,De,Xe,fe),ye=new Zy(N,Re,De),we=new ab(N,Re,De),De.programs=j.programs,f.capabilities=Xe,f.extensions=Re,f.properties=be,f.renderLists=ue,f.shadowMap=Me,f.state=fe,f.info=De}lt();let W=new GM(f,N);this.xr=W,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let z=Re.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=Re.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(z){z!==void 0&&(O=z,this.setSize(D,k,!1))},this.getSize=function(z){return z.set(D,k)},this.setSize=function(z,Y,oe=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=z,k=Y,t.width=Math.floor(z*O),t.height=Math.floor(Y*O),oe===!0&&(t.style.width=z+"px",t.style.height=Y+"px"),this.setViewport(0,0,z,Y)},this.getDrawingBufferSize=function(z){return z.set(D*O,k*O).floor()},this.setDrawingBufferSize=function(z,Y,oe){D=z,k=Y,O=oe,t.width=Math.floor(z*oe),t.height=Math.floor(Y*oe),this.setViewport(0,0,z,Y)},this.getCurrentViewport=function(z){return z.copy(T)},this.getViewport=function(z){return z.copy(V)},this.setViewport=function(z,Y,oe,le){z.isVector4?V.set(z.x,z.y,z.z,z.w):V.set(z,Y,oe,le),fe.viewport(T.copy(V).multiplyScalar(O).round())},this.getScissor=function(z){return z.copy(G)},this.setScissor=function(z,Y,oe,le){z.isVector4?G.set(z.x,z.y,z.z,z.w):G.set(z,Y,oe,le),fe.scissor(C.copy(G).multiplyScalar(O).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(z){fe.setScissorTest(J=z)},this.setOpaqueSort=function(z){I=z},this.setTransparentSort=function(z){F=z},this.getClearColor=function(z){return z.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(z=!0,Y=!0,oe=!0){let le=0;if(z){let P=!1;if(w!==null){let Z=w.texture.format;P=Z===sd||Z===ad||Z===nd}if(P){let Z=w.texture.type,ce=Z===Ur||Z===ln||Z===ao||Z===so||Z===id||Z===rd,he=Be.getClearColor(),re=Be.getClearAlpha(),Ce=he.r,Se=he.g,Ee=he.b;ce?(x[0]=Ce,x[1]=Se,x[2]=Ee,x[3]=re,N.clearBufferuiv(N.COLOR,0,x)):(v[0]=Ce,v[1]=Se,v[2]=Ee,v[3]=re,N.clearBufferiv(N.COLOR,0,v))}else le|=N.COLOR_BUFFER_BIT}Y&&(le|=N.DEPTH_BUFFER_BIT),oe&&(le|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),Be.dispose(),ue.dispose(),ee.dispose(),be.dispose(),tt.dispose(),Ae.dispose(),U.dispose(),We.dispose(),Pe.dispose(),j.dispose(),W.dispose(),W.removeEventListener("sessionstart",ki),W.removeEventListener("sessionend",ji),qi.stop()};function Ue(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function ke(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let z=De.autoReset,Y=Me.enabled,oe=Me.autoUpdate,le=Me.needsUpdate,P=Me.type;lt(),De.autoReset=z,Me.enabled=Y,Me.autoUpdate=oe,Me.needsUpdate=le,Me.type=P}function Ke(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Te(z){let Y=z.target;Y.removeEventListener("dispose",Te),ve(Y)}function ve(z){Ze(z),be.remove(z)}function Ze(z){let Y=be.get(z).programs;Y!==void 0&&(Y.forEach(function(oe){j.releaseProgram(oe)}),z.isShaderMaterial&&j.releaseShaderCache(z))}this.renderBufferDirect=function(z,Y,oe,le,P,Z){Y===null&&(Y=X);let ce=P.isMesh&&P.matrixWorld.determinant()<0,he=Ko(z,Y,oe,le,P);fe.setMaterial(le,ce);let re=oe.index,Ce=1;if(le.wireframe===!0){if(re=H.getWireframeAttribute(oe),re===void 0)return;Ce=2}let Se=oe.drawRange,Ee=oe.attributes.position,He=Se.start*Ce,Ge=(Se.start+Se.count)*Ce;Z!==null&&(He=Math.max(He,Z.start*Ce),Ge=Math.min(Ge,(Z.start+Z.count)*Ce)),re!==null?(He=Math.max(He,0),Ge=Math.min(Ge,re.count)):Ee!=null&&(He=Math.max(He,0),Ge=Math.min(Ge,Ee.count));let at=Ge-He;if(at<0||at===1/0)return;We.setup(P,le,he,oe,re);let vt,ot=ye;if(re!==null&&(vt=rt.get(re),ot=we,ot.setIndex(vt)),P.isMesh)le.wireframe===!0?(fe.setLineWidth(le.wireframeLinewidth*ae()),ot.setMode(N.LINES)):ot.setMode(N.TRIANGLES);else if(P.isLine){let $e=le.linewidth;$e===void 0&&($e=1),fe.setLineWidth($e*ae()),P.isLineSegments?ot.setMode(N.LINES):P.isLineLoop?ot.setMode(N.LINE_LOOP):ot.setMode(N.LINE_STRIP)}else P.isPoints?ot.setMode(N.POINTS):P.isSprite&&ot.setMode(N.TRIANGLES);if(P.isBatchedMesh)if(P._multiDrawInstances!==null)co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount,P._multiDrawInstances);else if(Re.get("WEBGL_multi_draw"))ot.renderMultiDraw(P._multiDrawStarts,P._multiDrawCounts,P._multiDrawCount);else{let $e=P._multiDrawStarts,Ut=P._multiDrawCounts,qt=P._multiDrawCount,Kt=re?rt.get(re).bytesPerElement:1,_i=be.get(le).currentProgram.getUniforms();for(let st=0;st<qt;st++)_i.setValue(N,"_gl_DrawID",st),ot.render($e[st]/Kt,Ut[st])}else if(P.isInstancedMesh)ot.renderInstances(He,at,P.count);else if(oe.isInstancedBufferGeometry){let $e=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Ut=Math.min(oe.instanceCount,$e);ot.renderInstances(He,at,Ut)}else ot.render(He,at)};function Je(z,Y,oe){z.transparent===!0&&z.side===ui&&z.forceSinglePass===!1?(z.side=bi,z.needsUpdate=!0,qn(z,Y,oe),z.side=Fn,z.needsUpdate=!0,qn(z,Y,oe),z.side=ui):qn(z,Y,oe)}this.compile=function(z,Y,oe=null){oe===null&&(oe=z),g=ee.get(oe),g.init(Y),y.push(g),oe.traverseVisible(function(P){P.isLight&&P.layers.test(Y.layers)&&(g.pushLight(P),P.castShadow&&g.pushShadow(P))}),z!==oe&&z.traverseVisible(function(P){P.isLight&&P.layers.test(Y.layers)&&(g.pushLight(P),P.castShadow&&g.pushShadow(P))}),g.setupLights();let le=new Set;return z.traverse(function(P){if(!(P.isMesh||P.isPoints||P.isLine||P.isSprite))return;let Z=P.material;if(Z)if(Array.isArray(Z))for(let ce=0;ce<Z.length;ce++){let he=Z[ce];Je(he,oe,P),le.add(he)}else Je(Z,oe,P),le.add(Z)}),g=y.pop(),le},this.compileAsync=function(z,Y,oe=null){let le=this.compile(z,Y,oe);return new Promise(P=>{function Z(){if(le.forEach(function(ce){be.get(ce).currentProgram.isReady()&&le.delete(ce)}),le.size===0){P(z);return}setTimeout(Z,10)}Re.get("KHR_parallel_shader_compile")!==null?Z():setTimeout(Z,10)})};let jt=null;function wt(z){jt&&jt(z)}function ki(){qi.stop()}function ji(){qi.start()}let qi=new e0;qi.setAnimationLoop(wt),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(z){jt=z,W.setAnimationLoop(z),z===null?qi.stop():qi.start()},W.addEventListener("sessionstart",ki),W.addEventListener("sessionend",ji),this.render=function(z,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(Y),Y=W.getCamera()),z.isScene===!0&&z.onBeforeRender(f,z,Y,w),g=ee.get(z,y.length),g.init(Y),y.push(g),Q.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),_e.setFromProjectionMatrix(Q,Ir,Y.reversedDepth),$=this.localClippingEnabled,ie=Le.init(this.clippingPlanes,$),m=ue.get(z,u.length),m.init(),u.push(m),W.enabled===!0&&W.isPresenting===!0){let Z=f.xr.getDepthSensingMesh();Z!==null&&$s(Z,Y,-1/0,f.sortObjects)}$s(z,Y,0,f.sortObjects),m.finish(),f.sortObjects===!0&&m.sort(I,F),K=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,K&&Be.addToRenderList(m,z),this.info.render.frame++,ie===!0&&Le.beginShadows();let oe=g.state.shadowsArray;Me.render(oe,z,Y),ie===!0&&Le.endShadows(),this.info.autoReset===!0&&this.info.reset();let le=m.opaque,P=m.transmissive;if(g.setupLights(),Y.isArrayCamera){let Z=Y.cameras;if(P.length>0)for(let ce=0,he=Z.length;ce<he;ce++){let re=Z[ce];Zo(le,P,z,re)}K&&Be.render(z);for(let ce=0,he=Z.length;ce<he;ce++){let re=Z[ce];Ws(m,z,re,re.viewport)}}else P.length>0&&Zo(le,P,z,Y),K&&Be.render(z),Ws(m,z,Y);w!==null&&b===0&&(xe.updateMultisampleRenderTarget(w),xe.updateRenderTargetMipmap(w)),z.isScene===!0&&z.onAfterRender(f,z,Y),We.resetDefaultState(),E=-1,S=null,y.pop(),y.length>0?(g=y[y.length-1],ie===!0&&Le.setGlobalState(f.clippingPlanes,g.state.camera)):g=null,u.pop(),u.length>0?m=u[u.length-1]:m=null};function $s(z,Y,oe,le){if(z.visible===!1)return;if(z.layers.test(Y.layers)){if(z.isGroup)oe=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(Y);else if(z.isLight)g.pushLight(z),z.castShadow&&g.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||_e.intersectsSprite(z)){le&&me.setFromMatrixPosition(z.matrixWorld).applyMatrix4(Q);let Z=U.update(z),ce=z.material;ce.visible&&m.push(z,Z,ce,oe,me.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||_e.intersectsObject(z))){let Z=U.update(z),ce=z.material;if(le&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),me.copy(z.boundingSphere.center)):(Z.boundingSphere===null&&Z.computeBoundingSphere(),me.copy(Z.boundingSphere.center)),me.applyMatrix4(z.matrixWorld).applyMatrix4(Q)),Array.isArray(ce)){let he=Z.groups;for(let re=0,Ce=he.length;re<Ce;re++){let Se=he[re],Ee=ce[Se.materialIndex];Ee&&Ee.visible&&m.push(z,Z,Ee,oe,me.z,Se)}}else ce.visible&&m.push(z,Z,ce,oe,me.z,null)}}let P=z.children;for(let Z=0,ce=P.length;Z<ce;Z++)$s(P[Z],Y,oe,le)}function Ws(z,Y,oe,le){let P=z.opaque,Z=z.transmissive,ce=z.transparent;g.setupLightsView(oe),ie===!0&&Le.setGlobalState(f.clippingPlanes,oe),le&&fe.viewport(T.copy(le)),P.length>0&&Ta(P,Y,oe),Z.length>0&&Ta(Z,Y,oe),ce.length>0&&Ta(ce,Y,oe),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Zo(z,Y,oe,le){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[le.id]===void 0&&(g.state.transmissionRenderTarget[le.id]=new cn(1,1,{generateMipmaps:!0,type:Re.has("EXT_color_buffer_half_float")||Re.has("EXT_color_buffer_float")?uo:Ur,minFilter:aa,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Dt.workingColorSpace}));let P=g.state.transmissionRenderTarget[le.id],Z=le.viewport||T;P.setSize(Z.z*f.transmissionResolutionScale,Z.w*f.transmissionResolutionScale);let ce=f.getRenderTarget(),he=f.getActiveCubeFace(),re=f.getActiveMipmapLevel();f.setRenderTarget(P),f.getClearColor(A),L=f.getClearAlpha(),L<1&&f.setClearColor(16777215,.5),f.clear(),K&&Be.render(oe);let Ce=f.toneMapping;f.toneMapping=kn;let Se=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),g.setupLightsView(le),ie===!0&&Le.setGlobalState(f.clippingPlanes,le),Ta(z,oe,le),xe.updateMultisampleRenderTarget(P),xe.updateRenderTargetMipmap(P),Re.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let He=0,Ge=Y.length;He<Ge;He++){let at=Y[He],vt=at.object,ot=at.geometry,$e=at.material,Ut=at.group;if($e.side===ui&&vt.layers.test(le.layers)){let qt=$e.side;$e.side=bi,$e.needsUpdate=!0,Ea(vt,oe,le,ot,$e,Ut),$e.side=qt,$e.needsUpdate=!0,Ee=!0}}Ee===!0&&(xe.updateMultisampleRenderTarget(P),xe.updateRenderTargetMipmap(P))}f.setRenderTarget(ce,he,re),f.setClearColor(A,L),Se!==void 0&&(le.viewport=Se),f.toneMapping=Ce}function Ta(z,Y,oe){let le=Y.isScene===!0?Y.overrideMaterial:null;for(let P=0,Z=z.length;P<Z;P++){let ce=z[P],he=ce.object,re=ce.geometry,Ce=ce.group,Se=ce.material;Se.allowOverride===!0&&le!==null&&(Se=le),he.layers.test(oe.layers)&&Ea(he,Y,oe,re,Se,Ce)}}function Ea(z,Y,oe,le,P,Z){z.onBeforeRender(f,Y,oe,le,P,Z),z.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),P.onBeforeRender(f,Y,oe,le,z,Z),P.transparent===!0&&P.side===ui&&P.forceSinglePass===!1?(P.side=bi,P.needsUpdate=!0,f.renderBufferDirect(oe,Y,le,P,z,Z),P.side=Fn,P.needsUpdate=!0,f.renderBufferDirect(oe,Y,le,P,z,Z),P.side=ui):f.renderBufferDirect(oe,Y,le,P,z,Z),z.onAfterRender(f,Y,oe,le,P,Z)}function qn(z,Y,oe){Y.isScene!==!0&&(Y=X);let le=be.get(z),P=g.state.lights,Z=g.state.shadowsArray,ce=P.state.version,he=j.getParameters(z,P.state,Z,Y,oe),re=j.getProgramCacheKey(he),Ce=le.programs;le.environment=z.isMeshStandardMaterial?Y.environment:null,le.fog=Y.fog,le.envMap=(z.isMeshStandardMaterial?Ae:tt).get(z.envMap||le.environment),le.envMapRotation=le.environment!==null&&z.envMap===null?Y.environmentRotation:z.envMapRotation,Ce===void 0&&(z.addEventListener("dispose",Te),Ce=new Map,le.programs=Ce);let Se=Ce.get(re);if(Se!==void 0){if(le.currentProgram===Se&&le.lightsStateVersion===ce)return Yo(z,he),Se}else he.uniforms=j.getUniforms(z),z.onBeforeCompile(he,f),Se=j.acquireProgram(he,re),Ce.set(re,Se),le.uniforms=he.uniforms;let Ee=le.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Ee.clippingPlanes=Le.uniform),Yo(z,he),le.needsLights=vu(z),le.lightsStateVersion=ce,le.needsLights&&(Ee.ambientLightColor.value=P.state.ambient,Ee.lightProbe.value=P.state.probe,Ee.directionalLights.value=P.state.directional,Ee.directionalLightShadows.value=P.state.directionalShadow,Ee.spotLights.value=P.state.spot,Ee.spotLightShadows.value=P.state.spotShadow,Ee.rectAreaLights.value=P.state.rectArea,Ee.ltc_1.value=P.state.rectAreaLTC1,Ee.ltc_2.value=P.state.rectAreaLTC2,Ee.pointLights.value=P.state.point,Ee.pointLightShadows.value=P.state.pointShadow,Ee.hemisphereLights.value=P.state.hemi,Ee.directionalShadowMap.value=P.state.directionalShadowMap,Ee.directionalShadowMatrix.value=P.state.directionalShadowMatrix,Ee.spotShadowMap.value=P.state.spotShadowMap,Ee.spotLightMatrix.value=P.state.spotLightMatrix,Ee.spotLightMap.value=P.state.spotLightMap,Ee.pointShadowMap.value=P.state.pointShadowMap,Ee.pointShadowMatrix.value=P.state.pointShadowMatrix),le.currentProgram=Se,le.uniformsList=null,Se}function js(z){if(z.uniformsList===null){let Y=z.currentProgram.getUniforms();z.uniformsList=Il.seqWithValue(Y.seq,z.uniforms)}return z.uniformsList}function Yo(z,Y){let oe=be.get(z);oe.outputColorSpace=Y.outputColorSpace,oe.batching=Y.batching,oe.batchingColor=Y.batchingColor,oe.instancing=Y.instancing,oe.instancingColor=Y.instancingColor,oe.instancingMorph=Y.instancingMorph,oe.skinning=Y.skinning,oe.morphTargets=Y.morphTargets,oe.morphNormals=Y.morphNormals,oe.morphColors=Y.morphColors,oe.morphTargetsCount=Y.morphTargetsCount,oe.numClippingPlanes=Y.numClippingPlanes,oe.numIntersection=Y.numClipIntersection,oe.vertexAlphas=Y.vertexAlphas,oe.vertexTangents=Y.vertexTangents,oe.toneMapping=Y.toneMapping}function Ko(z,Y,oe,le,P){Y.isScene!==!0&&(Y=X),xe.resetTextureUnits();let Z=Y.fog,ce=le.isMeshStandardMaterial?Y.environment:null,he=w===null?f.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ts,re=(le.isMeshStandardMaterial?Ae:tt).get(le.envMap||ce),Ce=le.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Se=!!oe.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Ee=!!oe.morphAttributes.position,He=!!oe.morphAttributes.normal,Ge=!!oe.morphAttributes.color,at=kn;le.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(at=f.toneMapping);let vt=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,ot=vt!==void 0?vt.length:0,$e=be.get(le),Ut=g.state.lights;if(ie===!0&&($===!0||z!==S)){let ti=z===S&&le.id===E;Le.setState(le,z,ti)}let qt=!1;le.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==Ut.state.version||$e.outputColorSpace!==he||P.isBatchedMesh&&$e.batching===!1||!P.isBatchedMesh&&$e.batching===!0||P.isBatchedMesh&&$e.batchingColor===!0&&P.colorTexture===null||P.isBatchedMesh&&$e.batchingColor===!1&&P.colorTexture!==null||P.isInstancedMesh&&$e.instancing===!1||!P.isInstancedMesh&&$e.instancing===!0||P.isSkinnedMesh&&$e.skinning===!1||!P.isSkinnedMesh&&$e.skinning===!0||P.isInstancedMesh&&$e.instancingColor===!0&&P.instanceColor===null||P.isInstancedMesh&&$e.instancingColor===!1&&P.instanceColor!==null||P.isInstancedMesh&&$e.instancingMorph===!0&&P.morphTexture===null||P.isInstancedMesh&&$e.instancingMorph===!1&&P.morphTexture!==null||$e.envMap!==re||le.fog===!0&&$e.fog!==Z||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==Le.numPlanes||$e.numIntersection!==Le.numIntersection)||$e.vertexAlphas!==Ce||$e.vertexTangents!==Se||$e.morphTargets!==Ee||$e.morphNormals!==He||$e.morphColors!==Ge||$e.toneMapping!==at||$e.morphTargetsCount!==ot)&&(qt=!0):(qt=!0,$e.__version=le.version);let Kt=$e.currentProgram;qt===!0&&(Kt=qn(le,Y,P));let _i=!1,st=!1,pt=!1,xt=Kt.getUniforms(),Qt=$e.uniforms;if(fe.useProgram(Kt.program)&&(_i=!0,st=!0,pt=!0),le.id!==E&&(E=le.id,st=!0),_i||S!==z){fe.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),xt.setValue(N,"projectionMatrix",z.projectionMatrix),xt.setValue(N,"viewMatrix",z.matrixWorldInverse);let ti=xt.map.cameraPosition;ti!==void 0&&ti.setValue(N,se.setFromMatrixPosition(z.matrixWorld)),Xe.logarithmicDepthBuffer&&xt.setValue(N,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&xt.setValue(N,"isOrthographic",z.isOrthographicCamera===!0),S!==z&&(S=z,st=!0,pt=!0)}if(P.isSkinnedMesh){xt.setOptional(N,P,"bindMatrix"),xt.setOptional(N,P,"bindMatrixInverse");let ti=P.skeleton;ti&&(ti.boneTexture===null&&ti.computeBoneTexture(),xt.setValue(N,"boneTexture",ti.boneTexture,xe))}P.isBatchedMesh&&(xt.setOptional(N,P,"batchingTexture"),xt.setValue(N,"batchingTexture",P._matricesTexture,xe),xt.setOptional(N,P,"batchingIdTexture"),xt.setValue(N,"batchingIdTexture",P._indirectTexture,xe),xt.setOptional(N,P,"batchingColorTexture"),P._colorsTexture!==null&&xt.setValue(N,"batchingColorTexture",P._colorsTexture,xe));let Ni=oe.morphAttributes;if((Ni.position!==void 0||Ni.normal!==void 0||Ni.color!==void 0)&&qe.update(P,oe,Kt),(st||$e.receiveShadow!==P.receiveShadow)&&($e.receiveShadow=P.receiveShadow,xt.setValue(N,"receiveShadow",P.receiveShadow)),le.isMeshGouraudMaterial&&le.envMap!==null&&(Qt.envMap.value=re,Qt.flipEnvMap.value=re.isCubeTexture&&re.isRenderTargetTexture===!1?-1:1),le.isMeshStandardMaterial&&le.envMap===null&&Y.environment!==null&&(Qt.envMapIntensity.value=Y.environmentIntensity),st&&(xt.setValue(N,"toneMappingExposure",f.toneMappingExposure),$e.needsLights&&gu(Qt,pt),Z&&le.fog===!0&&te.refreshFogUniforms(Qt,Z),te.refreshMaterialUniforms(Qt,le,O,k,g.state.transmissionRenderTarget[z.id]),Il.upload(N,js($e),Qt,xe)),le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(Il.upload(N,js($e),Qt,xe),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&xt.setValue(N,"center",P.center),xt.setValue(N,"modelViewMatrix",P.modelViewMatrix),xt.setValue(N,"normalMatrix",P.normalMatrix),xt.setValue(N,"modelMatrix",P.matrixWorld),le.isShaderMaterial||le.isRawShaderMaterial){let ti=le.uniformsGroups;for(let Fi=0,qs=ti.length;Fi<qs;Fi++){let Xi=ti[Fi];Pe.update(Xi,Kt),Pe.bind(Xi,Kt)}}return Kt}function gu(z,Y){z.ambientLightColor.needsUpdate=Y,z.lightProbe.needsUpdate=Y,z.directionalLights.needsUpdate=Y,z.directionalLightShadows.needsUpdate=Y,z.pointLights.needsUpdate=Y,z.pointLightShadows.needsUpdate=Y,z.spotLights.needsUpdate=Y,z.spotLightShadows.needsUpdate=Y,z.rectAreaLights.needsUpdate=Y,z.hemisphereLights.needsUpdate=Y}function vu(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(z,Y,oe){let le=be.get(z);le.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),be.get(z.texture).__webglTexture=Y,be.get(z.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:oe,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,Y){let oe=be.get(z);oe.__webglFramebuffer=Y,oe.__useDefaultFramebuffer=Y===void 0};let xu=N.createFramebuffer();this.setRenderTarget=function(z,Y=0,oe=0){w=z,M=Y,b=oe;let le=!0,P=null,Z=!1,ce=!1;if(z){let he=be.get(z);if(he.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(N.FRAMEBUFFER,null),le=!1;else if(he.__webglFramebuffer===void 0)xe.setupRenderTarget(z);else if(he.__hasExternalTextures)xe.rebindTextures(z,be.get(z.texture).__webglTexture,be.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let Se=z.depthTexture;if(he.__boundDepthTexture!==Se){if(Se!==null&&be.has(Se)&&(z.width!==Se.image.width||z.height!==Se.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");xe.setupDepthRenderbuffer(z)}}let re=z.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(ce=!0);let Ce=be.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(Ce[Y])?P=Ce[Y][oe]:P=Ce[Y],Z=!0):z.samples>0&&xe.useMultisampledRTT(z)===!1?P=be.get(z).__webglMultisampledFramebuffer:Array.isArray(Ce)?P=Ce[oe]:P=Ce,T.copy(z.viewport),C.copy(z.scissor),R=z.scissorTest}else T.copy(V).multiplyScalar(O).floor(),C.copy(G).multiplyScalar(O).floor(),R=J;if(oe!==0&&(P=xu),fe.bindFramebuffer(N.FRAMEBUFFER,P)&&le&&fe.drawBuffers(z,P),fe.viewport(T),fe.scissor(C),fe.setScissorTest(R),Z){let he=be.get(z.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Y,he.__webglTexture,oe)}else if(ce){let he=Y;for(let re=0;re<z.textures.length;re++){let Ce=be.get(z.textures[re]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+re,Ce.__webglTexture,oe,he)}}else if(z!==null&&oe!==0){let he=be.get(z.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,he.__webglTexture,oe)}E=-1},this.readRenderTargetPixels=function(z,Y,oe,le,P,Z,ce,he=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let re=be.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&ce!==void 0&&(re=re[ce]),re){fe.bindFramebuffer(N.FRAMEBUFFER,re);try{let Ce=z.textures[he],Se=Ce.format,Ee=Ce.type;if(!Xe.textureFormatReadable(Se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=z.width-le&&oe>=0&&oe<=z.height-P&&(z.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+he),N.readPixels(Y,oe,le,P,Fe.convert(Se),Fe.convert(Ee),Z))}finally{let Ce=w!==null?be.get(w).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(z,Y,oe,le,P,Z,ce,he=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=be.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&ce!==void 0&&(re=re[ce]),re)if(Y>=0&&Y<=z.width-le&&oe>=0&&oe<=z.height-P){fe.bindFramebuffer(N.FRAMEBUFFER,re);let Ce=z.textures[he],Se=Ce.format,Ee=Ce.type;if(!Xe.textureFormatReadable(Se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,He),N.bufferData(N.PIXEL_PACK_BUFFER,Z.byteLength,N.STREAM_READ),z.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+he),N.readPixels(Y,oe,le,P,Fe.convert(Se),Fe.convert(Ee),0);let Ge=w!==null?be.get(w).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,Ge);let at=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await cx(N,at,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,He),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Z),N.deleteBuffer(He),N.deleteSync(at),Z}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,Y=null,oe=0){let le=Math.pow(2,-oe),P=Math.floor(z.image.width*le),Z=Math.floor(z.image.height*le),ce=Y!==null?Y.x:0,he=Y!==null?Y.y:0;xe.setTexture2D(z,0),N.copyTexSubImage2D(N.TEXTURE_2D,oe,0,0,ce,he,P,Z),fe.unbindTexture()};let _u=N.createFramebuffer(),yu=N.createFramebuffer();this.copyTextureToTexture=function(z,Y,oe=null,le=null,P=0,Z=null){Z===null&&(P!==0?(co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Z=P,P=0):Z=0);let ce,he,re,Ce,Se,Ee,He,Ge,at,vt=z.isCompressedTexture?z.mipmaps[Z]:z.image;if(oe!==null)ce=oe.max.x-oe.min.x,he=oe.max.y-oe.min.y,re=oe.isBox3?oe.max.z-oe.min.z:1,Ce=oe.min.x,Se=oe.min.y,Ee=oe.isBox3?oe.min.z:0;else{let Ni=Math.pow(2,-P);ce=Math.floor(vt.width*Ni),he=Math.floor(vt.height*Ni),z.isDataArrayTexture?re=vt.depth:z.isData3DTexture?re=Math.floor(vt.depth*Ni):re=1,Ce=0,Se=0,Ee=0}le!==null?(He=le.x,Ge=le.y,at=le.z):(He=0,Ge=0,at=0);let ot=Fe.convert(Y.format),$e=Fe.convert(Y.type),Ut;Y.isData3DTexture?(xe.setTexture3D(Y,0),Ut=N.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(xe.setTexture2DArray(Y,0),Ut=N.TEXTURE_2D_ARRAY):(xe.setTexture2D(Y,0),Ut=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment);let qt=N.getParameter(N.UNPACK_ROW_LENGTH),Kt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),_i=N.getParameter(N.UNPACK_SKIP_PIXELS),st=N.getParameter(N.UNPACK_SKIP_ROWS),pt=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,vt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,vt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ce),N.pixelStorei(N.UNPACK_SKIP_ROWS,Se),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ee);let xt=z.isDataArrayTexture||z.isData3DTexture,Qt=Y.isDataArrayTexture||Y.isData3DTexture;if(z.isDepthTexture){let Ni=be.get(z),ti=be.get(Y),Fi=be.get(Ni.__renderTarget),qs=be.get(ti.__renderTarget);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Fi.__webglFramebuffer),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,qs.__webglFramebuffer);for(let Xi=0;Xi<re;Xi++)xt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,be.get(z).__webglTexture,P,Ee+Xi),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,be.get(Y).__webglTexture,Z,at+Xi)),N.blitFramebuffer(Ce,Se,ce,he,He,Ge,ce,he,N.DEPTH_BUFFER_BIT,N.NEAREST);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(P!==0||z.isRenderTargetTexture||be.has(z)){let Ni=be.get(z),ti=be.get(Y);fe.bindFramebuffer(N.READ_FRAMEBUFFER,_u),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,yu);for(let Fi=0;Fi<re;Fi++)xt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ni.__webglTexture,P,Ee+Fi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ni.__webglTexture,P),Qt?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ti.__webglTexture,Z,at+Fi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ti.__webglTexture,Z),P!==0?N.blitFramebuffer(Ce,Se,ce,he,He,Ge,ce,he,N.COLOR_BUFFER_BIT,N.NEAREST):Qt?N.copyTexSubImage3D(Ut,Z,He,Ge,at+Fi,Ce,Se,ce,he):N.copyTexSubImage2D(Ut,Z,He,Ge,Ce,Se,ce,he);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Qt?z.isDataTexture||z.isData3DTexture?N.texSubImage3D(Ut,Z,He,Ge,at,ce,he,re,ot,$e,vt.data):Y.isCompressedArrayTexture?N.compressedTexSubImage3D(Ut,Z,He,Ge,at,ce,he,re,ot,vt.data):N.texSubImage3D(Ut,Z,He,Ge,at,ce,he,re,ot,$e,vt):z.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Z,He,Ge,ce,he,ot,$e,vt.data):z.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Z,He,Ge,vt.width,vt.height,ot,vt.data):N.texSubImage2D(N.TEXTURE_2D,Z,He,Ge,ce,he,ot,$e,vt);N.pixelStorei(N.UNPACK_ROW_LENGTH,qt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Kt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,_i),N.pixelStorei(N.UNPACK_SKIP_ROWS,st),N.pixelStorei(N.UNPACK_SKIP_IMAGES,pt),Z===0&&Y.generateMipmaps&&N.generateMipmap(Ut),fe.unbindTexture()},this.initRenderTarget=function(z){be.get(z).__webglFramebuffer===void 0&&xe.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?xe.setTextureCube(z,0):z.isData3DTexture?xe.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?xe.setTexture2DArray(z,0):xe.setTexture2D(z,0),fe.unbindTexture()},this.resetState=function(){M=0,b=0,w=null,fe.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};function s0(e,t,i,r,n,a=0){if(!e||a>=.52)return null;let s=i<670,o=t/i<.815,l=i/e.height,h=i*e.offset-l*(8.09*Math.sin(e.pitch)+2.38*Math.cos(e.pitch))-r,d=Math.max(.29,Math.min(o?.548:.654,(h-5)/(l*1.72))),p=r+Math.max((s?7:8)+d*l*.8,h*(o?.415:.407)),x=(o?s?3.71:2.54:4.05)+Math.sin(e.angle)*(o?1.75:3.38),v=((p/i-e.offset)*e.height+(n-e.ty)*Math.cos(e.pitch))/Math.sin(e.pitch),m=Math.cos(e.angle),g=Math.sin(e.angle),u=e.tx+x*m+v*g,y=e.tz-x*g+v*m;return{x:u,z:Math.min(-8.91,y),r:d,energy:(1-Math.min(1,a/.52))**2}}var o0=`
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
  }`;var dt=2*Math.PI,Qe=1,B=2,vo=3,Jt=4,Xl=5,jl=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],qM=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],md=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],gd=e=>{let t=Math.hypot(...e);return t<1e-7?null:e.map(i=>i/t)},l0=e=>[0,1,2].map(t=>e.reduce((i,r)=>i+r[t],0)/e.length),c0=(e,t,i,r,n,a)=>Array.from({length:n},(s,o)=>{let l=o*dt/n+a;return[e+Math.cos(l)*r,t,i+Math.sin(l)*r]}),ql=(e,t,i,r,n)=>[[e-r/2,t,i-n/2],[e+r/2,t,i-n/2],[e+r/2,t,i+n/2],[e-r/2,t,i+n/2]],XM=e=>[e>>16&255,e>>8&255,e&255];function On(e){let t=e>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function ls(e,t){let i=[],r=[],n=[],a=[],s=[0,0,0,0],o=null,l=([b,w,E])=>{let[S,T,C,R]=s,A=Math.cos(R),L=Math.sin(R);return[S+b*A-E*L,T+w,C+b*L+E*A]},c=(b,w,E,S,T)=>{let C=s;s=[...l([b,w,E]),S+C[3]],T(),s=C};function h(b,w,E,S,T){let C=o;o=[...l([w,E,S]),b],T(),o=C}function d(b,w,E=0,S=null){let T=b.map(l),C=l0(T),R=gd(md(jl(T[1],T[0]),jl(T[2],T[0])));R&&(S&&qM(R,jl(C,l(S)))<0&&(T.reverse(),R=R.map(A=>-A)),i.push({vertices:T,normal:R,center:C,rgb:XM(w),material:E,double:!S,bone:o}))}function p(b,w,E,S=0,T=E){let C=l0(b.concat(w)),R=b.length;R>2&&d(b,E,S,C),w.length>2&&d(w,T,S,C);for(let A=0;A<R;A++){let L=(A+1)%R,D=w.length===1?[b[A],b[L],w[0]]:[b[A],b[L],w[L],w[A]];d(D,E,S,C)}}function x(b,w,E,S,T,C,R,A=0,L=R){p(ql(b,w,E,S,C),ql(b,w+T,E,S,C),R,A,L)}function v(b,w,E,S,T,C,R,A,L,D=0){p(ql(b,w,E,S,C),R&&A?ql(b,w+T,E,R,A):[[b,w+T,E]],L,D)}function m(b,w,E,S,T,C,R=12,A=S,L=0,D=C,k=0){p(c0(b,w,E,S,R,k),A>0?c0(b,w+T,E,A,R,k):[[b,w+T,E]],C,L,D)}function g(b,w,E,S,T=5,C=0){let R=gd(jl(w,b));if(!R)return;let A=gd(md(R,Math.abs(R[1])>.95?[1,0,0]:[0,1,0])),L=md(R,A),D=[b,w].map(k=>Array.from({length:T},(O,I)=>{let F=I*dt/T;return k.map((V,G)=>V+E*(Math.cos(F)*A[G]+Math.sin(F)*L[G]))}));p(D[0],D[1],S,C)}function u(b,w,E,S,T,C,R=Qe){d([[b-S/2,w,E],[b+S/2,w,E],[b+S/2,w+T,E],[b-S/2,w+T,E]],C,R)}function y(b,w,E,S,T,C=.7){r.push({at:l([b,w,E]),r:S,color:T,strength:C})}function f(b,w,E,S,T){n.push({at:l([b,w,E]),length:S,color:T})}function _(b,w,E,S,T={}){a.push({type:b,at:l([w,E,S]),...T})}function M(b,w,E,S,T,C,R=la){let A=Math.cos(T+s[3]),L=Math.sin(T+s[3]),D=l([w,E,S]),k=([I,F,V])=>[I*A-V*L,F,I*L+V*A],O=I=>k(I).map((F,V)=>D[V]+C*F);for(let I of b.faces){let F=I.vertices.map(G=>O(os(G,I.bone,R))),V=k(os(I.normal,I.bone,R,!0));i.push({...I,vertices:F,normal:V,center:O(os(I.center,I.bone,R)),bone:null})}for(let I of b.glows)r.push({...I,at:O(I.at),r:I.r*C});for(let I of b.flags)n.push({...I,at:O(I.at),length:I.length*C})}return t({at:c,joint:h,place:M,face:d,loft:p,drum:m,box:x,roof:v,beam:g,pane:u,glow:y,flag:f,accent:_}),{id:e,faces:i,glows:r,flags:n,accents:a}}var la=Object.freeze([0,0,0,0]);function os(e,t,i,r=!1){if(t&&t[3]===5)return r||!i[3]?e:[e[0],e[1]+i[3],e[2]];if(!t||!i[t[3]-1])return e;let n=i[t[3]-1],a=Math.cos(n),s=Math.sin(n),o=r?0:t[0],l=r?0:t[1],c=r?0:t[2],h=e[0]-o,d=e[1]-l,p=e[2]-c;return t[3]===1?[o+h*a-p*s,e[1],c+h*s+p*a]:[o+h*a-d*s,l+h*s+d*a,e[2]]}function u0(e){let t=0;for(let l of e.faces)t+=(l.vertices.length-2)*3;let i=new Float32Array(t*3),r=new Float32Array(t*3),n=new Float32Array(t*4),a=new Float32Array(t*4),s=0,o=0;for(let l of e.faces){let c=l.vertices,h=l.rgb[0]/255,d=l.rgb[1]/255,p=l.rgb[2]/255;for(let x=1;x<c.length-1;x++)for(let v=0;v<3;v++){let m=c[v?x+v-1:0];i[s]=m[0],i[s+1]=m[1],i[s+2]=m[2],r[s]=l.normal[0],r[s+1]=l.normal[1],r[s+2]=l.normal[2],n[o]=h,n[o+1]=d,n[o+2]=p,n[o+3]=l.material,l.bone&&(a[o]=l.bone[0],a[o+1]=l.bone[1],a[o+2]=l.bone[2],a[o+3]=l.bone[3]),s+=3,o+=4}}return{position:{size:3,data:i},normal:{size:3,data:r},joint:{size:4,data:a},surface:{size:4,data:n}}}var ZM=[["merlin","梅林","good","兜帽下的一点星光，金绶斜披过肩。","辨认潜伏的邪恶同伴，暗中引导远征。"],["percival","派西维尔","good","银盔如隼，双手拢在身前。","辨别梅林和莫甘娜，掩护梅林。"],["servant","忠臣","good","兜帽下是整面鸢盾，盾心有金色徽记。","观察组队和投票，协助远征成功。"],["assassin","刺客","evil","暗红兜帽与交叠的短披肩，斗篷斜落。","隐藏立场，寻找真正的梅林。"],["morgana","莫甘娜","evil","覆面长纱，月牙杖中悬着一颗星。","让派西维尔误认你是梅林。"],["mordred","莫德雷德","evil","尖冠与面甲连为一体，双肩如峰。","梅林看不见你。隐藏立场，阻碍远征。"],["oberon","奥伯伦","evil","兜帽下衣褶层叠，肩章上有独冠。","不与其他邪恶角色相认，独自寻找同伴。"],["minion","爪牙","evil","玄铁兜帽，手持一柄长矛。","与邪恶同伴配合，设法阻碍远征。"]],lr=Object.fromEntries(ZM.map(([e,t,i,r,n])=>{let a=e==="servant"?"loyal-servant":e;return[e,{key:e,name:t,side:i,signature:r,goal:n,painting:"./art/avalon/figures/"+a+"-v6.webp",seal:"./art/avalon/seals/"+a+(e==="percival"?"-v10":"-v5")+".jpg"}]})),Yl=Object.fromEntries(Object.values(lr).map(e=>[e.name,e])),dn=1512995,vd=592146,Zl=16771241,YM={merlin:[2368310,4210769,5325878,11632976,16700547,16772783],percival:[2499377,3684423,6510944,11704956,16772034,16768398],servant:[2564914,4340033,6574918,12029022,15912342,16769442],assassin:[2169127,4403261,5845306,10041394,14841936,16750709],morgana:[2627879,4990005,8989754,12872019,16755327,16763801],mordred:[2365735,4337984,4470077,8929851,13793106,16733748],oberon:[2367538,4207942,5587014,9921355,15243630,16759418],minion:[2104105,3551804,6308410,9982020,15045479,16738367]};function h0(e,t,i,r,n,a=.2){let s=r/2,o=n/2,l=Math.min(s,o)*a;return[[e-s+l,t,i-o],[e+s-l,t,i-o],[e+s,t,i-o+l],[e+s,t,i+o-l],[e+s-l,t,i+o],[e-s+l,t,i+o],[e-s,t,i+o-l],[e-s,t,i-o+l]]}function d0(e,t){let[i,r,n,a,s,o]=YM[t],{box:l,loft:c,beam:h,drum:d,face:p,at:x,joint:v,glow:m}=e,g=(A,L,D,k,O,I)=>m(A,L,D,k,O,I),u=(A,L,D,k,O,I,F=i,V=0)=>l(A,L-O/2,D,k,O,I,F,V),y=(A,L,D,k,O,I,F,V=0,G=.22)=>c(h0(A,L,D,k,I,G),h0(A,L+O,D,k,I,G),F,V),f=(A,L,D,k,O=B)=>h(A,L,D,k,5,O),_=(A,L,D,k,O,I,F=B)=>{let V=[[A-k,L,D],[A,L+O,D],[A+k,L,D],[A,L-O,D]];for(let G=0;G<4;G++)p([V[G],V[(G+1)%4],[A,L,D+k*.6]],G===0?o:I,G===0?Qe:F)},M=(A,L,D,k,O=o)=>{u(A,L,D,k*1.7,k*.24,4,O,Qe),u(A,L,D,k*.24,k*2.5,4,O,Qe),_(A,L,D+2,k*.43,k*.58,Zl,Qe)},b=(A,L,D,k,O,I,F,V,G=1,J=26)=>{for(let _e=0;_e<J;_e++){let ie=I+(F-I)*_e/J,$=I+(F-I)*(_e+1)/J,Q=(me,X)=>[A+Math.cos(me)*X,L+Math.sin(me)*X*G,D],se=_e<J*.44?V:s;p([Q(ie,k-O),Q(ie,k),Q($,k),Q($,k-O)],se,B),p([Q(ie,k),[...Q(ie,k).slice(0,2),D-4],[...Q($,k).slice(0,2),D-4],Q($,k)],a,B)}};function w(A,L,D,k,O){if(A==="merlin"||A==="minion"||A==="percival"){for(let I of[-1,1])f([L-I*O,D,k],[L,D+O*.49,k],1.7,s),f([L-I*O,D,k],[L,D-O*.49,k],1.7,a);_(L,D,k+1,O*.23,O*.41,o),A==="merlin"&&b(L,D,k-1,O*.74,1.5,0,dt,a)}else if(A==="servant"){f([L-O,D+O*.65,k],[L+O,D+O*.65,k],2.2,s);for(let I of[-1,1])f([L+I*O,D+O*.65,k],[L+I*O*.76,D-O*.24,k],2,a),f([L+I*O*.76,D-O*.24,k],[L,D-O,k],2,s);f([L,D+O*.95,k+1],[L,D-O*1.28,k+1],1.9,s)}else if(A==="morgana")b(L,D+O*.98,k,O*.87,3,Math.PI*.95,dt+.16,a),b(L,D-O*.98,k,O*.87,3,-.16,Math.PI+.16,a),M(L,D,k+2,O*.28);else if(A==="mordred"){b(L,D,k,O*.62,O*.17,0,dt,s);for(let I=0;I<8;I++){let F=G=>[L+Math.cos(G)*O*.57,D+Math.sin(G)*O*.57,k],V=I*dt/8;p([F(V-.21),F(V+.21),[L+Math.cos(V)*O,D+Math.sin(V)*O,k]],s,B)}_(L,D,k+1,O*.16,O*.26,o)}else if(A==="oberon"){for(let I=-1;I<=1;I++)u(L+I*O*.61,D,k,4,I===0?1.5*O:O,4,s,B);u(L,D-O*.34,k,O*1.44,4,4,a,B),M(L+O*.88,D+O*.83,k+2,3)}else A==="assassin"&&(b(L,D,k,O,O*.24,.7,5.7,a),M(L+O,D,k,5))}let E=["merlin","morgana","mordred","oberon"].includes(t),S=t==="merlin"||t==="morgana"||t==="oberon";d(0,-110,0,98,7,dn,16,106),d(0,-103,0,106,5,a,16,106,B),d(0,-98,0,106,11,i,16,99,B),d(0,-87,0,99,3,s,16,95,B),d(0,-84,0,95,2,dn,16,95);for(let A=0;A<16;A++)x(0,0,0,A*dt/16,()=>u(0,-93,102,A%4?4:10,4,4,A%4?a:o,B));let T=t==="assassin"?-32:t==="morgana"?-24:t==="percival"?-13:0;for(let A=-5;A<=5;A++){let L=A*.344,D=t==="assassin"?9-Math.max(0,A)*.8:9;for(let k=0;k<D;k++){let O=k/8,I=68+O*O*34+(A%2===0?8:0),F=Math.sin(L)*I+T*O*O,V=-Math.cos(L)*I*.85-12,G=87-k*19.1,J=A%2?i:r;x(F,G,V,-L,()=>{u(0,0,0,36+O*10,24,19,J),u(0,1,-9,12,23,4,A%2?dn:i),Math.abs(A)===5&&u(A<0?-11:11,0,-1,5,23,22,a,B),k===8&&(u(0,-10,0,42,4,20,a,B),u(0,-14,0,41,7,21,i))})}}x(T*.09,0,-90,Math.PI,()=>{for(let A=0;A<6;A++)u(0,74-A*12,0,54-A*4,15,5,dn);w(t,0,54,5,17),t==="merlin"&&f([0,81,6],[0,29,6],2,a);for(let A of[-1,1])for(let L=0;L<9;L++){let D=L/8,k=A*(46+D*D*23)-T*D*D+T*.09;u(k,86-L*19,22*D*D-12,4,20,4,L===7?s:n,B),L===7&&_(k,86-L*19,23*D*D-8,5,8,a)}});for(let A of[-1,1])u(A*26,-22,0,35,99,42,i),u(A*26,-49,5,40,52,47,n,B),u(A*26,-64,11,41,29,62,dn),u(A*26,-76,15,44,11,67,r),u(A*26,-70,32,38,6,26,a,B);if(E)for(let A=0;A<8;A++){let L=16-A*12;y(0,L,-5,90+7*A,14,61+A*6,i),u(-23-A*3,L+6,29+A*3,10,14,5,r),u(4+A*.6,L+6,28+A*3,7,14,4,n),u(6+A*.6,L+6,31+A*3,2.5,14,2.5,a,B),u(39+A*2,L+6,27+A*3,9,14,8,r),A===7&&y(0,L,-4,140,4,101,a,B)}if(y(0,3,-3,101,90,70,r),y(0,1,0,104,16,74,dn),u(0,9,39,21,13,6,a,B),!S){for(let A=0;A<5;A++){let L=42+A*4;u(0,25+A*14,24,L*2,16,29,A%2?r:n,B),u(0,19+A*14,39,L*2,4,5,a,B)}u(0,47,42,7,69,6,s,B)}for(let A of[-1,1]){let L=A*63;v(A<0?2:3,L,84,-6,()=>{u(L,45,-1,32,102,46,i),u(L,2,8,33,30,40,r,B),u(L,-16,16,28,17,28,dn);for(let D=0;D<3;D++){let k=t==="mordred"?D*4:0;y(L+A*(6+k),68+D*10,-4,51-D*3,12,70-D*3,D===2?n:r,B),u(L+A*(6+k),70+D*10,31-D*1.4,48-D*3,3,3,D===2?s:a,B)}if(t==="mordred"){for(let D=0;D<3;D++)u(A*(88+D*8),95+D*6,1,22-D*4,11,46-D*13,n,B);u(A*107,111,2,10,4,20,s,B)}t==="oberon"&&A===1&&w("oberon",70,80,34,13)})}let C=t==="percival"||t==="mordred",R=t==="morgana";if(v(1,0,105,0,()=>{if(C){let A=t==="mordred",L=A?2828084:6512481;y(0,101,1,135,104,113,L,B,.33),y(0,204,-2,115,21,99,n,B,.36),y(0,221,-2,82,12,74,r,B);for(let D of[-1,1]){y(D*62,128,-5,22,70,78,n,B),u(D*58,145,40,20,81,41,L,B),u(D*56,144,61,5,76,7,a,B),u(D*26,158,58,52,14,6,vd);for(let k=0;k<5;k++){let O=D*(11+k*10),I=165+k*4;u(O,I,64,13,8,8,k<3?s:a,B),u(O,I-9,64,14,9,5,vd),u(O,I-8,67,10,3,5,A?14894393:16768931,Qe)}for(let k=0;k<3;k++)u(D*(18+k*12),125,61,6,27+k*5,5,A?dn:r);if(!A){for(let k=0;k<4;k++)u(D*(9+k*13),181+k*6,57-k*3,14,18,13,n,B);u(D*69,171,11,11,24,22,s,B)}}u(0,151,67,14,106,18,A?dn:s,B),u(0,171,77,6,75,8,A?a:Zl,B);for(let D=0;D<5;D++){y(0,110+D*16,-51,118-D*3,7,18,D%2?n:r,B);for(let k of[-1,1])u(k*69,134+13*D,-8-D*4,9,6,40,D%2?r:a,B)}if(A){y(0,200,0,155,12,137,n,B),y(0,209,0,149,4,126,a,B),y(0,213,0,145,6,119,r,B);for(let D=0;D<10;D++)x(0,0,0,D*dt/10,()=>{let k=D===0?59:D%2===0?50:26;u(0,221+k*.27,54,21,k*.64,20,n,B),u(0,221+k*.7,55,12,k*.36,13,a,B),u(0,220+k*.94,54,5,k*.26,6,s,B),u(0,211+k*.46,65,4,k*.72,3,a,B)});_(0,209,74,10,14,14895672)}else{for(let D=0;D<6;D++)u(0,191+D*10,57-D*7,17,14,19,a,B),u(0,197+D*10,65-D*7,7,11,10,Zl,B);_(0,149,78,12,32,s);for(let D of[-1,1])for(let k=0;k<4;k++)u(D*(14+k*11),139-k*4,66-k*2,13,29-k*3,7,n,B),u(D*(14+k*11),147-k*5,69-k*2,14,4,4,a,B)}}else{let A=R?2693414:t==="assassin"?3153971:i,L=t==="merlin"?7:t==="assassin"?6:5,D=t==="assassin"?-11:R?3:0;y(0,102,-14,146,103,111,A,0,.34);for(let k=0;k<L;k++){let O=k/(L-1),I=144-110*O;y(D*O,200+k*9,-9+15*O,I,11,124-79*O,k===L-1?n:r,0,.28),O>.65&&u(D*O,204+k*9,49-22*O,I*.52,7,6,n,B)}u(0,150,46,117,99,27,vd);for(let k of[-1,1])for(let O=0;O<4;O++)u(k*(35+6*O),190-19*O,-68,12,24,7,O%2?i:r),u(k*72,187-17*O,-21+O*7,8,20,15,O%2?i:r);u(0,152,-70,6,105,6,r),_(0,184,-74,5,8,n);for(let k of[-1,1]){u(k*58,147,44,25,101,39,A);for(let O=0;O<6;O++){let I=k*(57-O*10)+D*O/7,F=171+O*7;u(I,F+9,52,22,26,30,r),u(I,F,67,16,6,6,O>3?s:a,B),u(I,F-5,66,15,5,4,n,B)}for(let O=0;O<6;O++){let I=k*(58+(O<3?1:4));u(I,105+11*O,64,7,13,7,O>=4?a:n,B),u(k*72,130+O*11,9,6,16,60,r)}}if(u(D*.6,212,67,13,11,9,s,B),t==="merlin"){M(0,154,64,18);for(let k of[-1,1])u(21*k,154,65,3,3,3,s,Qe);for(let k=0;k<4;k++)u(0,219+k*9,50-k*7,8,11,10,a,B)}if(t==="assassin"){for(let k of[-1,1])u(k*21,147,60,11,3,3,13522240,Qe);for(let k=0;k<3;k++)u(-14+k*8,111+9*k,61,104-k*5,10,9,r)}if(R){for(let k=-3;k<=3;k++){let O=k===0?43:Math.abs(k)===2?31:17;u(k*18,206+O*.45,44,12,O,23,a,B),_(k*18,206+O,47,6,9,s)}for(let k of[-1,1])u(k*68,115,24,23,127,65,i),u(k*70,127,59,6,100,7,n),u(k*50,149,64,6,55,5,a,B),u(k*28,158,61,19,4,4,s,B),u(k*21,130,61,8,42,5,r);_(0,191,70,10,19,15231315),u(0,131,64,5,52,5,a,B)}t==="oberon"&&(b(0,160,-50,110,4,0,dt,a,1,40),b(0,160,-48,95,2,0,dt,s,1,36),M(88,222,-46,10)),t==="minion"&&(u(0,125,61,85,10,5,r),u(-24,121,65,21,8,3,n))}}),t==="merlin"){g(0,154,66,28,16760142,.5);for(let A=0;A<10;A++)u(-49+A*10,89-A*11,42,23,16,14,a,B),u(-55+A*10,90-A*11,50,9,12,5,s,B),u(55+A*2,62-A*14,39,14,23,15,r),u(45+A*2,62-A*14,46,5,19,6,a,B);w("merlin",-41,84,57,19);for(let A=0;A<7;A++)u(-53-A*4,35-A*17,38+A*2,14,21,16,r)}else if(t==="servant"){for(let A=0;A<11;A++){let L=A<4?102:102-(A-4)*14,D=53-A*12;u(24,D,66,L,14,17,a,B),u(24,D,76,Math.max(3,L-12),12,6,5325623,B)}u(24,54,72,111,6,21,s,B),u(24,2,83,5,90,5,s,B),u(24,29,84,29,4,5,s,B);for(let A of[-1,1])f([24+28*A,13,82],[24+21*A,-14,82],2.2,s),f([24+21*A,-14,82],[24,-29,82],2.2,s);for(let A=0;A<3;A++)u(10+A*11,59,72,9,16,17,r,B)}else if(t==="percival"){for(let A of[-1,1])for(let L=0;L<4;L++)u(A*(58-L*13),27+L*5,30+L*11,28,22,24,n,B),u(A*(56-L*13),34+L*5,39+L*11,26,5,7,a,B);u(0,43,76,43,21,20,n,B);for(let A=0;A<4;A++)u(-15+10*A,42,86,6,16,5,a,B);u(0,-14,71,9,119,9,r,B),u(0,-18,79,4,103,5,Zl,B),u(0,21,76,63,7,12,a,B),w("percival",0,20,86,14)}else if(t==="morgana"){for(let A=0;A<11;A++){let L=-31+Math.sin(A*.58)*21;u(L,69-A*14,47,23,16,14,n),u(L+11,69-A*14,54,5,14,6,s,B)}f([110,-77,42],[110,185,42],3.8,a),b(110,217,42,38,8,-Math.PI*1.26,Math.PI*.26,s),M(110,218,43,11),g(110,218,43,23,16741960,.58),_(110,170,46,8,13,s),u(91,34,39,57,25,19,n,B);for(let A=0;A<3;A++)u(109,26+A*8,52,19,6,10,r,B);for(let A=0;A<8;A++)u(-58-A*6,65-16*A,17+A*3,18+A*2,19,23,r),u(-64-A*6,59-16*A,27+A*3,6,17,6,a,B)}else if(t==="mordred"){w("mordred",0,62,62,24),g(0,158,69,24,14037032,.33),u(0,-24,56,5,97,6,10699320,B);for(let A of[-1,1])for(let L=0;L<7;L++)u(A*(53+3*L),47-17*L,34,13,21,13,i),u(A*(58+3*L),47-17*L,39,4,18,5,a,B)}else if(t==="oberon")for(let A=0;A<5;A++)for(let L of[-1,1]){let D=77-A*24,k=57+A*2;f([L*k,D+12,39],[0,D-16,61],9,r,0),f([L*k,D+16,47],[0,D-11,67],2.6,A===0?s:n)}else if(t==="minion"){u(-97,49,47,8,255,8,n,B),_(-97,194,48,15,34,a),w("minion",-97,180,59,18),u(-82,9,42,44,24,22,r);for(let A=0;A<4;A++)u(-96,-2+A*7,57,18,6,12,n,B);for(let A=0;A<4;A++)u(6,32-A*17,49,83-A*7,6,6,r,B)}else{for(let A=0;A<10;A++)u(-56+A*13,96-A*5,49,20,28,22,r),u(-56+A*13,90-A*5,61,17,5,7,n,B);w("assassin",31,61,66,15);for(let A=0;A<4;A++)u(-67+9*A,87-17*A,52,19,20,14,r);f([68,2,44],[40,-53,65],4,s),u(69,4,43,16,10,11,a,B);for(let A=0;A<7;A++)u(-66-A*6,41-A*15,13,19,22,53,r)}}var bt=14654531,Fr=16771244,vi=16773584,zr=10444845,Tt=1052700,Kl=2104880,cs=4014675,Or=11978975,Jl=8579041,yt=[-1,1];function ca(e){let{box:t,loft:i,beam:r,face:n,drum:a,joint:s}=e,o=(m,g,u,y,f,_,M,b=0,w=M)=>t(m,g-f/2,u,y,f,_,M,b,w);function l(m,g,u,y,f,_){let M=y/2,b=f/2,w=Math.min(M,b,_);return[[m-M+w,g,u-b],[m+M-w,g,u-b],[m+M,g,u-b+w],[m+M,g,u+b-w],[m+M-w,g,u+b],[m-M+w,g,u+b],[m-M,g,u+b-w],[m-M,g,u-b+w]]}function c(m,g,u,y,f,_,M,b=0,w=8,E=M){i(l(m,g-f/2,u,y,_,w),l(m,g+f/2,u,y,_,w),M,b,E)}function h(m,g,u,y,f=0){i(m.map(([_,M])=>[_,M,g-u/2]),m.map(([_,M])=>[_,M,g+u/2]),y,f)}function d(m,g,u,y,f,_=vi){let M=[[m-y,g,u],[m,g+y*1.25,u],[m+y,g,u],[m,g-y*1.25,u]];for(let b=0;b<4;b++)n([M[b],M[(b+1)%4],[m,g,u+y*.65]],b===0?_:f,b===0?Qe:B)}function p(m,g,u,y,f,_,M=14){let b=w=>[m+Math.cos(w*dt/M)*y,g+Math.sin(w*dt/M)*y,u];for(let w=0;w<M;w++)r(b(w),b(w+1),f,_,4,B)}function x(m,g){a(0,-111,0,93,7,Tt,20,101),a(0,-104,0,101,5,g,20,101,B),a(0,-99,0,101,11,m,20,95),a(0,-88,0,95,3,g,20,92,B),a(0,-85,0,91,1,2630962,20);for(let u of yt)o(u*22,-94,97,11,4,4,g,B);d(0,-94,99,6,g)}function v({cloth:m,trim:g,lining:u,hand:y,accent:f=bt,shoes:_=3481642}){x(u,f);for(let M of yt){let b=24*M;o(b,-36,0,35,68,40,u),c(b,-67,6,40,30,58,_),c(b,-81,6,42,6,60,Tt),o(b,-56,1,39,9,48,g),o(b,-55,26,9,7,3,f,B);let w=65*M;s(M<0?2:3,w,66,0,()=>{c(w,33,0,34,77,46,m),c(w,68,0,40,24,51,m),o(w,5,2,36,13,48,u),o(w,10,2,37,5,49,f,B),o(w,-11,5,31,24,36,y),o(w-11*M,-8,24,12,14,11,y)})}c(0,29,0,96,111,61,m),c(0,-15,0,102,22,65,u),c(0,-24,0,103,5,66,g),o(0,20,32,27,81,6,u),o(0,83,1,83,20,59,g);for(let M of yt){o(M*32,27,33,27,98,9,m),o(M*42,8,34,10,33,7,u);for(let b=0;b<3;b++)o(M*24,3+b*17,40,5,5,4,f,B);o(M*27,31,-31,5,98,5,u)}o(0,4,-35,70,11,8,u),o(0,4,-40,19,15,5,f,B),o(0,4,-43,10,7,5,Tt)}return{b:o,step:c,panel:h,gem:d,hoop:p,pedestal:x,suit:v}}var xd=[[16743990,9911334,16770749,1398615,2525561,16768432,9367211],[2697022,1381665,7365504,4272470,8665429,10363961,16701011],[16775143,12363662,16776172,2377601,4285856,16774872,7684375],[8029331,3751505,14866629,7877942,11422020,3221818,16763216],[16771288,12484989,16774875,9908550,13060955,16764300,9450569],[2304063,1250853,4671588,3228792,4745112,9404510,11790079],[11361072,7026984,15314030,3686965,5857349,10360886,16757836],[9994611,3550005,16769465,5386298,8671317,2365220,8768447],[15330288,2434611,16775148,1597012,2257260,16772543,8572401],[16758599,9911577,16770732,2253412,2850944,15704894,13336897]],f0=["赤耳白颊，孔雀绿外套搭象牙色领巾。","琥珀眼、金单片镜与暗红领结。","心形白面，蓝金披肩上扣着苍蓝宝石。","灰白鬓毛与深色高领。","粉耳长长，石榴红绒装配金别针。","黑羽长喙，外套一抹靛蓝。","圆耳棕毛，酒红领结。","眼周有深色斑纹，尾巴上有横纹。","黑色额纹、冰蓝眼，墨绿燕尾服。","鬃毛一层叠一层，围着金色领巾。"];function p0(e,t){let[i,r,n,a,s,o,l]=xd[t],{b:c,step:h,gem:d,suit:p,panel:x,hoop:v}=ca(e),m=t===0,g=t===1,u=t===2,y=t===3,f=t===4,_=t===5,M=t===6,b=t===7,w=t===8,E=t===9,S=y||_?Or:bt;p({cloth:a,trim:s,lining:2367799,hand:i,accent:S});for(let T of yt)if(x([[T*17,19],[T*54,76],[T*28,92],[T*11,64]],41,12,s),e.beam([T*16,20,48],[T*50,75,48],2.5,S,4,B),h(T*42,58,-27,33,40,35,s),u||_)for(let C=0;C<4;C++)h(T*(29+5*C),44-C*23,-42-C*4,44,39,17,C%2?a:s);if(M||g){c(0,37,41,24,72,7,vi);for(let T of yt)x([[T*4,59],[T*29,76],[T*31,44]],54,12,o);c(0,60,57,19,19,14,11680316)}else if(y){for(let T=0;T<3;T++)h(0,65+9*T,0,106+T*4,10,93,T%2?4734280:o);for(let T=0;T<5;T++)c(-17,57-T*14,44,24,13,12,T%2?o:6902362)}else{for(let T=0;T<4;T++)h(T%2?4:0,71-T*13,45,57-T*10,15,13,o);d(0,65,54,11,u?1465026:S)}if(!u&&!_&&!M){let T=f?2:m||b||g?6:4;for(let C=0;C<T;C++){let R=m||f?33:g?17:23,A=b&&C%2?r:i;m&&C>=4&&(A=n),w&&C%2&&(A=Tt),c(19+C*10,-28+C*8,-36-C*9,R,R+6,R,A)}}e.joint(1,0,98,0,()=>{let T=f?-7:0;h(0,157+T,0,150,130,126,i,0,14);for(let C of yt)c(C*35,141+T,-61,41,43,13,i);if(h(0,217+T,-3,126,18,108,i),f)for(let C of yt)c(C*37,239,-9,34,71,37,i),c(C*38,273,-9,23,13,28,i),c(C*37,241,12,17,51,7,14979979),c(C*37,263,14,10,11,5,16762535);else if(m||g||y)for(let C of yt){for(let R=0;R<4;R++)c(C*(50+5*R),219+R*16,0,52-R*12,19,46-R*6,R===3?m?Tt:r:i);c(C*55,233,24,22,22,8,g?12546938:14054480),c(C*62,246,20,11,15,7,16034945),c(C*69,147,38,24,29,48,n),c(C*74,134,27,20,17,43,n)}else if(!u&&!_)for(let C of yt)h(C*56,220,0,45,41,41,w?Tt:r),c(C*56,225,19,29,25,9,i),c(C*56,225,26,16,16,6,M?4334641:14385787);if(E){for(let C of yt){for(let R=0;R<6;R++){let A=R===0||R===5?66:R===3?91:81;h(C*A,99+R*26,-4,34-R*.4,44,125+R,R%2?11290909:13395494),c(C*(A-5),105+R*26,61+R*.6,29-R*.4,33,26,R%2?16623154:14843171)}h(C*34,238,-3,71,32,117,14711590),c(C*33,248,44,63,20,47,16229423)}c(0,245,15,51,47,95,15239214),c(0,231,60,38,27,27,16759105)}if(u){for(let C of yt){for(let R=0;R<4;R++)c(C*(38-6*R),176-R*22,64,73-R*11,29,16,R%2?vi:n),c(C*(68-11*R),170-R*22,70,11,27,17,15257514);h(C*38,195,63,59,22,29,n);for(let R=0;R<4;R++)c(C*(14+R*11),201-R*4,82,12,8,5,14335114);c(C*37,161,76,46,44,13,r),c(C*37,159,83,38,36,10,Tt),c(C*33,165,90,10,12,4,vi,Qe);for(let R=0;R<3;R++)c(C*(76-R),184-R*26,-7-R*4,18,37,57-R*3,R%2?n:15586219)}c(0,126,84,19,38,31,bt),c(0,108,95,11,19,22,zr);return}if(_){for(let C of yt)for(let R=0;R<4;R++)c(C*(57+R*5),198-R*24,-20,35,34,80,R%2?3555681:i),c(C*(44-R*7),221+R*7,-46-R*13,24,19,35,R%2?cs:i);c(0,128,82,70,31,63,Tt),c(0,139,99,49,24,66,3356743),c(0,128,128,29,20,35,2564913),c(0,120,140,18,19,20,Tt),c(0,152,111,16,5,44,5726852);for(let C of yt)for(let R=0;R<3;R++)c(C*(24+R*16),182+4*R,64,22,7,9,4806265)}for(let C of yt){if(!_){if((m||y||g||b||w)&&(c(C*41,133,62,54,19,15,n),c(C*55,145,62,29,19,12,n),c(C*29,118,65,48,28,20,n)),(m||y)&&(c(C*47,199,63,44,9,9,n),c(C*34,187,65,32,8,9,r),c(C*64,177,33,25,12,76,r)),b&&(c(C*41,167,71,64,39,16,r),c(C*48,154,76,48,18,12,r),c(C*51,193,64,42,9,13,n),c(C*64,144,47,35,26,49,r),c(C*49,122,61,18,13,9,n)),w){c(C*19,213,55,15,23,27,Tt),c(C*34,196,62,23,7,11,r);for(let L=0;L<3;L++)c(C*(61+L*3),185-L*21,36,30,9,71,r);c(C*19,122,93,14,6,7,Tt)}if(f&&c(C*47,138,65,27,9,6,16034966),(g||M||E)&&c(C*36,190,64,26,6,7,g?6706032:r),E)for(let L=0;L<3;L++)c(C*(48+L*5),125+L*26,66,11,11,12,16233289);if(m||y||b||g||M)for(let L=0;L<3;L++)c(C*(74+L),168-L*20,-16+L*5,8,12,34-L*6,L===0?r:n)}let R=b?82:66,A=165+(f?-4:0);c(C*34,A,R,23,27,8,Tt),c(C*34,A-3,R+5,15,16,5,l,B),c(C*34,A,R+8,7,15,4,Tt),c(C*30,A+7,R+11,7,7,4,vi,Qe)}if(!_){let C=m||y?56:f?22:33;h(0,117,69,57,29,34,n);for(let R of yt)c(R*14,132,69+C*.36,30,27,C,n);if(c(0,145,69+C*.83,27,15,14,f?13260903:Tt),c(0,138,69+C*.88,14,9,10,f?12740463:Tt),w||g||f)for(let R of yt)for(let A=0;A<2;A++)e.beam([R*27,129+A*7,89],[R*76,124+A*16,83],1.4,g?Fr:8481385,4);f&&c(0,113,86,15,12,11,vi),w&&c(0,214,62,8,38,13,Tt),g&&(v(35,163,83,26,3,bt,12),e.beam([61,161,84],[73,186,51],3,bt,4,B),e.beam([57,143,85],[72,85,59],1.7,bt,4,B),d(72,94,60,6,Fr))}})}var ua=[["新月","象牙白面具，额前一弯月，黑羽簇成冠。",1271139,534843,16770734,2497838,16765828],["金狮","金鬃团成卷，狮面下是一层层丝质领巾。",2109517,1055278,15904334,6305563,15579748],["长喙","三角帽镶着金边，银白长喙向下弯。",2179408,1516088,16772562,12102307,15841639],["翠蝶","鎏金线勾出四片翡翠蝶翼。",1402469,730683,1620136,3153968,16764793],["曜日","兜帽围着一整圈金色日芒。",1269873,1058103,16434015,3219769,16301908],["丑角","黑白菱格交错，尖帽两端各坠一枚铃。",3748936,1775659,16772033,3416879,14789470],["银鸮","银羽层叠，眼角上扬，肩上披着孔雀羽。",484199,599611,14738403,11511968,14476522],["蔷薇","黑金卷纹面具，发鬓别着一朵红玫瑰。",6697274,2235698,3416882,2496040,15248723],["霜鹿","银角分枝，蓝珐琅面具下系着白色领巾。",1527448,860227,1467839,1055025,14281983],["朱羽","红羽缀金，眉心嵌着一枚琥珀。",9970482,4919846,12854067,2168357,16761424]],Ql=1153415,xo=12154166,_d=10298676;function m0(e,t){let[,,i,r,n,a,s]=ua[t],{b:o,step:l,panel:c,gem:h,suit:d}=ca(e),p=t===1||t===4||t===6?B:0,x=t===8?2202866:t===9||t===7?13705798:t===6?Jl:t===5?Fr:Ql,v=(g,u,y,f)=>e.beam(g,u,y,f,5,B),m=t===4||t===0||t===3||t>=7;d({cloth:i,lining:r,trim:s,accent:s,hand:t===5?vi:r});for(let g=0;g<5;g++){l(0,56-g*24,-39-g*6,117+g*8,32,18,r),o(0,48-g*24,-49-g*6,93+g*8,4,4,i);for(let u of yt)o(u*(50+4*g),56-g*24,-49-g*6,8,26,5,s,B)}o(0,-50,-73,141,6,8,s,B);for(let g of yt){c([[18*g,9],[g*76,97],[g*45,104],[g*17,64]],41,11,i),v([g*16,8,49],[g*71,91,49],2.6,s);for(let u=0;u<5;u++)o(g*(42-u*5),62-u*7,51,5,5,4,s,B);if(m)for(let u=0;u<3;u++)l(g*(46+8*u),81+u*9,-11-u*10,43,39-u*5,89,i),o(g*(44+10*u),96+u*8,27-u*8,38,5,19,s,B)}if(t===1||t===2||t===8)for(let g=0;g<4;g++){l(0,71-g*15,56,40+g*7,17,12,g%2?16047542:vi);for(let u of yt)o(u*(13+g*2),70-g*15,64,6,15,5,13612945)}else if(t===5){for(let g=0;g<13;g++){let u=dt*g/13;l(72*Math.cos(u),76+6*Math.sin(u),58*Math.sin(u),33,23,29,vi),o(72*Math.cos(u),66+6*Math.sin(u),58*Math.sin(u),24,5,25,s,B)}for(let g of yt)for(let u=0;u<3;u++)h(g*30,44-u*26,41,12,u%2?vi:s)}else if(t===6)for(let g of yt)for(let u=0;u<5;u++){let y=g*(47+u*11),f=57+u*4;c([[y-g*16,f+13],[y,f+33],[y+g*18,f+28],[y+g*9,f-13]],36-u*2,14,u%2?Ql:i),h(y,f+18,49-u*2,7,Jl)}else{o(0,44,42,27,60,11,r);for(let g=0;g<3;g++)h(0,48-g*22,51,6,s)}h(0,66,70,13,x,Fr),e.joint(1,0,103,0,()=>{l(0,156,-8,149,129,119,a,0,15),l(0,219,-9,115,16,101,a),o(0,133,19,108,77,68,t===3?16108697:r);for(let y of yt){if(o(y*70,165,2,23,16,109,s,B),t!==1&&t!==4)for(let f=0;f<3;f++)l(y*81,148+f*29,f%2?-16:-28,20,26,28,a),o(y*91,149+f*29,f%2?-16:-28,8,10,15,f===1?s:t===6?Or:i,B);l(y*69,146,-13,30,98,89,a);for(let f=0;f<3;f++){let _=t===2||t===6?14800062:t===1?xo:t===8?1848921:4863297;l(y*(71+3*(f%2)),177-29*f,22,25-f,31,44,f%2?a:_),o(y*72,186-29*f,45,17,5,6,_),l(y*(47-f*5),173-28*f,-64,40,28,23,a)}(m||t===6)&&(o(y*73,109,40,5,24,6,s,B),h(y*73,100,48,9,x))}if(m||t===6){for(let y=0;y<4;y++)l(0,192-y*28,-64,70-y*12,30,46-y*4,a);o(0,139,-85,58,14,11,s,B),h(0,141,-93,12,x)}if(t>=8)return KM(e,t===8,n,s);let u=t!==3?n:16770495;l(0,163,52,129,96,36,u,p,15),l(0,112,54,101,28,39,u,p),l(0,100,58,66,12,32,u,p);for(let y of yt)if(o(y*32,159,71,41,21,8,Tt),o(y*51,166,72,13,17,8,Tt),o(y*39,165,76,16,3,3,5394788),o(y*48,178,71,33,6,5,s,B),o(y*29,174,71,23,6,6,s,B),t!==6&&t!==2&&t!==3)for(let f=0;f<4;f++)o(y*(44-6*f),143-f*5,75,9,6,5,s,B),o(y*(56-3*f),125+f*6,74,5,8,4,s,B);if(t!==2&&t!==6&&t!==1&&(l(0,145,75,18,31,20,u,p),o(0,131,86,20,7,10,s,B),o(0,115,75,26,6,7,t===5?Tt:zr),o(0,110,76,17,5,6,s,B)),t===0){for(let y of yt){for(let f=0;f<6;f++){let _=(41+11*f)*y,M=211+Math.sin(f*.44)*(y<0?53:44);l(_,M,17-f*4,21,23,25,Tt),o(_+8*y,M+6,28-f*4,15,14,9,i),o(_-6*y,M-9,27-f*4,14,12,7,1523021),l((29+f*9)*y,219+Math.sin(f*.41)*37,37,16,19,23,3156035),o((32+f*9)*y,227+Math.sin(f*.41)*37,52,9,9,7,f%2?i:zr)}l(y*48,211,35,36,20,26,zr,B),h(y*49,213,50,12,s);for(let f=0;f<3;f++)o(y*(23+12*f),207,65,8,6,9,bt,B)}for(let y of yt)for(let f=0;f<4;f++)o(y*(22-3*f),200-f*5,73,8+f*2,7,6,zr,B);o(0,182,74,20,8,6,xo,B),h(0,214,68,8,x)}else if(t===1){for(let y=0;y<16;y++){let f=y*dt/16,_=83*Math.cos(f),M=171+79*Math.sin(f),b=y%2?bt:xo;l(_,M,11,38,38,117+y*.17,b,B),l(_,M,69,31,29,19,s,B),o(_+4,M-2,81,14,15,7,zr),o(_+6,M+2,87,8,6,7,Fr,B)}for(let y of yt)l(y*17,125,80,33,28,29,16039012,B),o(y*29,178,82,40,12,12,xo,B),o(y*19,113,95,14,6,4,zr);l(0,156,80,25,53,21,s,B),l(0,139,98,36,16,17,5976614),l(0,105,80,49,13,26,xo,B)}else if(t===2){l(0,215,-3,194,19,159,r),l(0,222,-5,154,35,112,r),c([[-94,209],[0,193],[96,209],[0,253]],69,23,1516856);for(let y of yt){v([y*95,209,84],[0,251,84],5,bt),c([[y*72,211],[y*106,228],[y*98,266],[y*57,225]],28,37,r);for(let f=0;f<5;f++){let _=-53-f*12,M=218+f*11;y<0&&o(_,M,-7,24,22,19,f%2?Ql:i)}o(y*54,142,73,10,19,5,bt,B)}h(0,223,87,13,s);for(let y=0;y<6;y++)l(0,150-y*8,76+y*14,51-7*y,34-y*3,30,n),o(0,167-y*9,86+y*14,7,5,16,s,B);o(0,99,154,10,14,14,zr,B);for(let y of yt)v([y*21,147,94],[y*6,111,155],2.3,bt)}else if(t===3){for(let y of yt){let f=(_,M,b)=>c(_.map(([w,E])=>[y*w,E]),M,10,b,B);f([[4,151],[12,195],[99,233],[87,185],[49,157]],80,s),f([[11,155],[16,190],[91,224],[81,190],[44,164]],87,Ql),f([[10,150],[55,162],[84,143],[58,109],[23,115]],79,bt),f([[17,145],[54,157],[76,142],[55,115],[26,121]],85,1281932),f([[17,154],[30,170],[69,181],[55,158],[33,152]],94,Tt);for(let _=0;_<3;_++){let M=56+_*11,b=201-_*9;h(y*M,b,96,5,Jl),h(y*(62-_*14),133,92,5,Fr)}v([y*6,175,90],[y*33,212,85],2,bt),h(y*33,212,87,6,bt)}h(0,158,98,12,bt)}else if(t===4){l(0,164,-27,176,148,115,i,0,24),l(0,235,-25,126,35,106,i);for(let f=0;f<5;f++){l(0,225-f*20,-61-f*8,113-f*19,27,50,r);for(let _ of yt)l(_*(84-f),210-f*24,-7,16,13,79,f%2?r:2257268)}for(let f of yt)v([f*84,207,31],[f*76,111,31],3,bt);let y=(f,_)=>[_*Math.cos(f),159+_*Math.sin(f)];for(let f=0;f<20;f++){let _=dt*f/20,M=(E,S,T)=>c([y(_-.14,63),y(_+.14,63),y(_+.09,83),y(_+.035,E)],S,10,T,B);M(f%2?106:118,66,11889707),M(f%2?99:111,74,s);let[b,w]=y(_,71);h(b,w,80,6,Fr)}for(let f=0;f<3;f++)h(0,188+12*f,77,8,bt)}else if(t===5){for(let y of yt){for(let f=0;f<5;f++)l(y*(34+f*16),222+Math.sin(f*.78)*35,5,56-f*7,37-f*3,108-f*17,(y>0?f%2:!(f%2))?vi:Kl);v([y*99,226,15],[y*102,195,16],3,bt),e.drum(y*102,182,16,12,19,bt,10,9,B),o(y*102,184,18,27,5,25,Fr,B);for(let[f,_]of[[29,195],[52,136],[26,116]])c([[f*y-13,_],[f*y,_+18],[f*y+13,_],[f*y,_-18]],78,6,Kl)}l(0,216,15,54,61,104,2499648),h(0,195,79,14,bt),o(0,218,66,92,8,15,s,B)}else if(t===6){for(let y of yt){for(let f=0;f<5;f++){let _=y*(29+12*f),M=185+10*f;c([[_-13,M-28],[_+13,M-28],[_+y*17,M+23]],70-f,13,f%2?Or:n,B),v([_,M-16,78-f],[_+y*9,M+10,78-f],2,9280689)}for(let f=0;f<4;f++)for(let _=0;_<2;_++){let M=y*(22+14*f),b=142-_*20+f*2;c([[M-11,b],[M+11,b],[M,b-24]],82-f-_*2,12,_%2?Or:n,B)}o(37*y,158,78,44,19,9,Tt),o(59*y,166,76,16,17,9,Tt),l(79*y,183,-9,23,104,88,a)}c([[-19,166],[19,166],[0,100]],91,26,10267322,B),c([[-7,158],[7,158],[0,112]],107,8,vi,B)}else{for(let y of yt){for(let f=0;f<4;f++){let _=y*(19+f*13);o(_,188+Math.sin(f*1.1)*11,75,14,8,5,s,B),o(y*(19+f*9),107+f*3,74,10,6,4,bt,B)}v([y*12,140,80],[y*13,174,80],3,s),v([y*50,188,76],[y*59,153,75],3,s),h(y*11,179,77,8,bt)}for(let[y,f,_]of[[-61,213,34],[-78,173,19],[-34,234,19]]){for(let M=0;M<6;M++){let b=dt*M/6;l(y+Math.cos(b)*_*.56,f+Math.sin(b)*_*.54,62+M,_,_*.84,_,M%2?_d:13382468)}l(y,f,89,_,_,21,7805234),h(y,f+2,104,_*.28,16738400)}h(0,192,83,12,_d)}})}function KM(e,t,i,r){let{b:n,step:a,panel:s,gem:o}=ca(e),l=(d,p,x=2.6)=>e.beam(d,p,x,r,5,B);function c(d,p){let x,v;d.forEach(([m,g,u,y],f)=>{let _=d[f-1]||d[f],M=d[f+1]||d[f],b=Math.atan2(M[1]-_[1],M[0]-_[0]),w=Math.sin(b)*y,E=Math.cos(b)*y,S=t?y:y*.45,T=[m,g,u+S],C=y?[[m-w,g+E,u],T,[m+w,g-E,u],[m,g,u-S]]:[T];x&&(e.loft(x,C,p,B),t||l(v,T,y?2.2:1.5)),x=C,v=T})}let h=t?15067629:16770743;a(0,165,54,132,98,37,i,B,14),a(0,116,59,96,35,37,h),a(0,100,59,69,13,32,h);for(let d of yt){let p=(x,v,m)=>s(x.map(([g,u])=>[d*g,u]),v,7,m,B);for(let x=0;x<3;x++){let v=d*(59-18*x),m=197+x*8;a(v,m,-55-x*8,46,39,45,t?1189965:Kl),n(v,m+8,-78-x*8,21,5,4,t?2442361:4793395)}if(l([d*64,172,-66],[0,141,-90],3),p([[4,146],[15,174],[67,186],[59,155],[33,143]],78,r),p([[10,150],[19,168],[60,178],[54,157],[31,148]],83,Tt),p([[10,143],[54,144],[51,126],[27,108]],77,i),l([13*d,140,82],[31*d,110,82]),l([11*d,182,77],[58*d,199,70]),l([27*d,187,76],[43*d,202,76],2),l([44*d,202,76],[52*d,202,76],2),o(d*54,191,76,4,r),o(49*d,136,83,5,r),t){let x=(...v)=>c(v.map(([m,g,u,y])=>[m*d,g,u,y]),r);x([36,199,48,10],[58,226,45,10],[89,232,37,9],[108,245,28,7],[112,262,18,4],[106,271,13,0]),x([56,225,45,7],[47,244,47,5],[52,260,47,0]),x([81,229,39,8],[72,250,32,6],[82,271,22,0]),x([100,239,30,5],[95,255,26,0]),p([[51,195],[85,201],[93,220],[62,214]],49,r),p([[61,199],[81,205],[87,215],[67,210]],54,i),l([d*8,174,86],[d*18,137,96])}else{for(let x=0;x<3;x++){let v=140+x*23;c([[d*53,v,62,10],[d*76,v+6,51,13],[d*(91+x*4),v+26,36,0]],x===1?_d:i)}o(d*73,101,49,12,r),o(d*73,101,53,8,15214383)}}if(t)a(0,147,79,19,70,21,h,B),a(0,124,89,51,33,38,h,B),a(0,134,108,31,15,17,Tt),n(-5,138,117,11,3,2,6648207),n(0,118,109,4,14,6,Tt),n(0,111,108,38,4,6,Tt),o(0,197,90,17,r),o(0,197,95,13,567551,Or);else{c([[-9,193,55,9],[-27,222,54,22],[-58,244,38,20],[-93,246,20,11],[-115,229,4,0]],i),c([[12,196,59,13],[48,219,38,21],[72,246,27,12],[75,266,15,0]],14695208),c([[0,200,62,12],[11,231,52,24],[-2,256,34,15],[-41,270,19,0]],i);for(let d=0;d<3;d++)l([-34-14*d,225+9*d,60-d*9],[-52-14*d,218+8*d,46-d*8],1.9),l([7,218+13*d,70-8*d],[-11,228+12*d,59-8*d],1.9);e.loft([[-12,173,77],[12,173,77],[20,136,78],[-20,136,78]],[[0,124,109]],r,B),n(0,112,79,27,7,8,bt,B),o(0,197,81,20,r),o(0,197,88,14,16745493)}}var us={chief:[0,"深蓝制服、金肩章，银色的额发向一侧梳起。",2635610,1120300,5400718,2696503,16168322],officer:[1,"卷起衬衫袖口，黑背带之间垂着一枚金徽。",15590089,2828858,11836293,2169896,14525296],boss:[2,"金边墨镜、短须与敞开的酒红衬衫。",3679535,1775400,7222336,2958386,13865317],insider:[3,"齐耳黑发、金耳坠和一片绯红的高领。",2170673,1381670,4605013,1578280,16758670],double:[4,"一半金边墨镜，一半银色额发。",2564921,1250085,6501443,2892597,14389604]},g0=10362935,JM=13948638,QM=16771479,yd=2703457;function v0(e,t){let[,,i,r,n,a,s]=us[t],{b:o,step:l,panel:c,gem:h,suit:d,hoop:p}=ca(e),x=t==="officer",v=t==="insider",m=t==="double",g=f=>t==="chief"||m&&f<0,u=f=>t==="boss"||m&&f>0,y=(f,_,M,b)=>e.beam(f,_,M,b,5,B);d({cloth:i,trim:n,lining:r,hand:s,accent:x?9859154:v?10188945:bt,shoes:Tt});for(let f of yt){let _=f*65,M=g(f)?us.chief[4]:n,b=g(f)?yd:i,w=x?i:g(f)?vi:u(f)?g0:7607595;if(o(f*13,50,41,26,65,16,w),c([[f*5,70],[f*18,48],[f*42,80],[f*9,94]],53,8,g(f)||x?vi:w),!x){o(f*30,23,42,36,91,11,b),c([[f*13,11],[f*47,57],[f*30,82],[f*9,49]],52,8,M),e.beam([f*13,11,57],[f*45,55,57],2,g(f)?Or:v?7168628:10309972,4);for(let E=0;E<2;E++)o(f*21,5-E*16,50,6,6,5,g(f)?bt:7890544,B)}if(g(f)){l(_,73,0,41,12,52,yd);for(let E=0;E<3;E++)o(f*(49+10*E),79,4,5,5,47,bt,B);o(f*33,34,52,23,6,5,7637406),(f>0||m)&&(c([[f*21,53],[f*41,53],[f*39,39],[f*30,32],[f*22,39]],59,6,bt,B),h(f*31,45,64,6,QM)),o(f*29,-6,49,54,14,11,Tt),o(f*4,-6,56,11,12,7,bt,B),o(f*6,36,51,12,67,4,Tt);for(let E=0;E<2;E++)o(f*36,26,-35,4,82,6,yd)}u(f)&&(o(f*16,57,56,9,41,6,12399696),c([[0,47],[f*12,75],[f*10,85],[0,88]],59,6,s),f===1&&c([[21,32],[30,42],[44,34]],58,5,g0),o(f*28,31,-35,28,78,8,4793137)),x&&(o(f*35,32,48,13,108,9,2565169),o(f*34,13,54,16,10,4,8480333,B),o(f*35,12,56,10,4,4,Tt),o(f*33,30,-37,16,102,7,3746105),e.beam([f*42,74,-41],[0,6,-47],6,3221553,4),y([f*30,81,56],[0,21,66],2.2,Tt),e.joint(f<0?2:3,_,66,0,()=>{l(_,22,0,41,16,55,15919313),l(_,1,1,37,30,51,s),l(_,-14,1,34,15,41,s)})),v&&(l(f*60,65,-4,51,24,66,cs),e.beam([f*39,70,58],[f*52,75,33],3.4,9785426),o(f*33,30,-35,6,92,9,cs),e.beam([f*46,56,-40],[0,11,-43],3,5518664))}x&&(o(0,46,50,15,61,9,2565684),o(0,71,56,22,17,12,2696755),l(0,13,66,28,36,8,Tt),h(0,15,73,13,bt,vi),l(0,-7,0,105,15,102,Tt),o(0,-7,59,23,17,7,11176025,B)),v&&(l(0,80,0,99,23,82,8919090),e.beam([-36,58,62],[14,-15,60],2,8816796,4,B)),e.joint(1,0,97,0,()=>{l(0,153,3,139,117,113,s,0,12),l(0,102,15,103,19,85,s),l(0,190,-5,150,56,128,a),l(0,222,-14,119,28,96,a),l(0,143,-47,142,88,44,a);for(let f of yt){let _=f*69,M=g(f)&&m?us.chief[6]:s;if(m&&o(f*31,147,57,62,89,10,M),o(_,143,5,18,26,31,M),o(_,142,22,13,12,8,12746860),o(f*63,174,28,24,46,66,a),o(f*55,169,56,14,27,19,a),o(f*29,145,65,21,23,6,Tt),o(f*30,141,68,13,10,5,x?3363419:6304066),o(f*25,149,71,7,7,4,vi,Qe),o(f*28,164,65,29,5,6,a),o(f*41,128,65,12,5,5,14846056),o(f*6,114,65,12,5,6,g(f)||v?10559802:8536884),(g(f)||v)&&(o(f*40,149,69,10,6,5,a),o(f*42,152,70,7,5,4,a),o(_,127,24,12,10,8,bt,B),h(_,116,29,7,bt)),g(f)&&(l(_,169,-8,25,85,87,3157056),o(f*64,167,44,13,52,18,8749972),o(f*55,174,55,12,32,22,JM),f<0))for(let b=0;b<6;b++){let w=-60+b*12;o(w,182+Math.sin(.4*b)*31,66,14,26,19,10920364),o(w,174+Math.sin(.4*b)*32,74,14,11,11,16314076),o(w,196+Math.sin(.4*b)*28,49,15,16,37,13618385)}if(u(f)){l(f*63,178,0,27,41,111,7762051),o(f*55,174,56,14,26,14,12235690),o(f*29,151,80,55,34,16,857123),o(f*29,147,88,47,24,5,3153199,Jt),o(f*29,167,87,57,4,5,bt,B),o(f*27,133,87,44,3,4,bt,B),o(f*57,151,87,4,31,4,12287825,B),o(f*68,152,46,7,7,81,bt,B);for(let b=0;b<3;b++)o(f*(40-b*6),155-b*3,92,7,4,4,11043965);for(let b=0;b<4;b++)o(f*(30-b*7),106-b*3,61,12,12,15,a);o(f*14,119,67,27,8,7,a),o(f*22,115,67,12,7,7,a),o(f*12,191,57,46,27,21,a),o(f*9,144,68,19,7,8,Tt)}v&&(l(f*70,148,0,26,111,129,a),o(f*65,106,13,36,24,112,a),o(f*60,151,63,21,81,18,a),o(f*52,125,68,8,41,11,4665412),o(f*77,162,54,7,94,26,f<0?12071241:3420227),p(f*60,121,78,9,2,bt,9))}if((t==="chief"||m)&&(l(-19,168,-72,80,73,53,a),l(-19,168,-99,62,51,16,4405063),o(-19,165,-106,70,6,9,bt,B),l(-13,227,-1,81,27,106,a),h(-16,165,-114,10,Or)),t==="boss"||m){let f=m?0:-2;for(let _=f;_<3;_++)l(_*23,216-_*4,21,31,28,82,a),o(_*23,206-_*4,64,26,8,9,5914181);if(o(0,154,86,18,5,8,bt,B),m)for(let _=0;_<5;_++)o(0,116+_*24,94,4,11,5,bt,B)}if(x){for(let f=0;f<7;f++){let _=-62+f*20,M=204+14*Math.sin(f*.96);l(_,M,39,27,63,62,a),o(_+4,M-23,70+f*.2,21,28,10,2828601),o(_-6,M+21,65,20,7,13,cs),o(_,M-39,68,9,15,7,a)}l(-13,233,14,91,26,97,a),l(-29,244,28,61,21,69,2893104),o(39,195,63,28,6,7,6505290);for(let f of yt)for(let _=0;_<3;_++)l(f*(69+_*3),202-_*21,-8-_*10,21,25,75,a)}if(v){l(0,151,-48,164,114,63,a),l(0,99,-51,168,27,60,a),o(0,192,60,115,42,18,a);for(let f=0;f<6;f++)o(-49+f*19,176+Math.sin(f*1.6)*6,67,17,26,12,a);o(-39,199,69,10,30,9,9318472),o(-16,206,67,31,6,8,6175049),o(0,115,67,24,7,5,12262460),o(-78,162,-27,14,86,86,5709880)}})}function Md(e,t,i=0){if(e==="cipher")return Object.hasOwn(us,t.roleKey)?t.roleKey:void 0;if(e==="avalon")return Yl[t.role]?.key}var ec=[...xd.map((e,t)=>"guest"+t),...Object.keys(lr),...Object.keys(us),...ua.map((e,t)=>"mask"+t)],e4=new Set(ec),bd=new Map;function tc(e){if(!e4.has(e))return null;if(!bd.has(e)){let t=ls(e,i=>{lr[e]?d0(i,e):e.startsWith("guest")?p0(i,Number(e.slice(5))):e.startsWith("mask")?m0(i,Number(e.slice(4))):v0(i,e)});bd.set(e,t)}return bd.get(e)}function x0(e){return lr[e]?[.29,.102]:e==="mask2"?[-.65,.12]:e==="mask3"||e==="mask4"?[-.16,.09]:e==="mask8"||e==="mask9"?[-.31,.11]:e==="guest5"?[-.54,.12]:e==="double"?[.08,.14]:e==="chief"||e==="insider"?[.21,.12]:[.29,.145]}var Sr=["赤狐","墨猫","雪鸮","灰狼","白兔","夜鸦","棕熊","浣熊","白虎","雄狮"],_0=["新月","金狮","长喙","翠蝶","曜日","丑角","银鸮","蔷薇","霜鹿","朱羽"],cr=[...Sr,..._0],_o=e=>Number.isInteger(e)&&e>=0&&e<cr.length;function hi(e){let t=_o(e)?e:0,i=t>=Sr.length,r=i?t-Sr.length:t,n=i&&r>=8,a=n?r-8:r,s=n?2:i?4:5;return{i:t,masked:i,duo:n,index:r,name:cr[t],model:(i?"mask":"guest")+r,chapter:i?2:0,x:a%s*100,y:Math.floor(a/s)*(i?133.333333:100),photo:n?"cast-venice-duo.webp":i?"cast-venice.jpg":"guests.jpg"}}function hs(e,t){return!Number.isInteger(t)||t<0?-1:e===0&&t<Sr.length?t:e===2&&t<_0.length?Sr.length+t:-1}var Rt=Math.PI,Lt=2*Rt,Et=(e=0,t=0,i=0)=>new q(e,t,i),Gt=(e,t=0,i=1)=>Math.min(i,Math.max(t,e)),ct=(e,t,i)=>e+(t-e)*i;function ze(e){return e=Gt(e),e*e*(3-2*e)}function ni(e){let t=e;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function kt(e,t){return new je(e).multiplyScalar(t)}var y0=new ho,t4=new qm(1,0),Sd=new Map,b0=Et(0,1,0);function M0(e,t){return Sd.has(e)||Sd.set(e,t()),Sd.get(e)}var S0=new Ft,yo=Et(),i4=Et(),ic=new yr,Bn=new je,r4=new kr,fs=new po({vertexColors:!0,flatShading:!0,side:ui});fs.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vPatina;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPatina=position;`),e.fragmentShader=`varying vec3 vPatina;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 cells=floor(vPatina*12.0);
    float grain=fract(52.982*fract(dot(cells,vec3(.06711056,.00583715,.0281994))));
    vec3 grainCoarse=floor(vPatina*3.);
    float mottle=fract(50.12*fract(dot(grainCoarse,vec3(.01236,.074821,.036746))));
    diffuseColor.rgb*=.93+grain*.082+mottle*.066;
  `)};var Ad=new hn({vertexColors:!0,side:ui});function Hn(e){if(!e.isMesh||e.material.map||e.material.isShaderMaterial)return;let t=e.material;(t===fs||t===Ad)&&(e.material=t.clone(),e.material.onBeforeCompile=t.onBeforeCompile,t=e.material),e.userData.beamBlocker=!0,e.renderOrder=3,t.transparent=!0,t.blending=0,t.depthTest=t.depthWrite=t.forceSinglePass=!0}function rc(e,t,i,r=.84){let n=new Mi({transparent:!0,depthTest:!1,depthWrite:!1,side:ui,uniforms:{power:{value:i},radii:{value:new ut(e,t)},fadeStart:{value:r},direct:{value:0}},vertexShader:`uniform vec2 radii;varying vec3 span;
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
    }`});n.forceSinglePass=!0;let a=new Ot(new Mr(2,1),n);return a.userData.harbour=!0,a.renderOrder=6,a.onBeforeRender=s=>{n.uniforms.direct.value=s.getRenderTarget()?0:1},a}function mt(e){let t=[[],[]],i=[[],[]];function r(p,x,v,m,g,u,y){t[p].push(x,v,m),i[p].push(g,u,y)}function n(p,x,v,m,g,u,y,f,_=0,M=!1){let b=+!!M,w=p.attributes.position,E=p.index,S=E?E.count:w.count;typeof _=="number"?ic.setFromAxisAngle(b0,_):_?.isQuaternion?ic.copy(_):ic.setFromEuler(r4.set(..._)),S0.compose(yo.set(x,v,m),ic,i4.set(g,u,y)),Bn.set(f);for(let T=0;T<S;T++)yo.fromBufferAttribute(w,E?E.getX(T):T).applyMatrix4(S0),r(b,yo.x,yo.y,yo.z,Bn.r,Bn.g,Bn.b)}function a(p,x,v=!1){Bn.set(x);for(let m=2;m<p.length;m++)for(let g of[p[0],p[m-1],p[m]])r(+v,...g,Bn.r,Bn.g,Bn.b)}function s(p,x,v,m,g,u,y,f=0,_=!1){n(y0,p,x+g*.5,v,m,g,u,y,f,_)}function o(p,x,v,m,g,u,y=12,f=m,_=!1,M=0){let b=f/m,w=M0("d"+y+"_"+b,()=>new ud(b,1,1,y));n(w,p,x+g/2,v,m,g,m,u,M,_)}function l(p,x,v,m,g,u,y,f=0){n(t4,p,x,v,m,g,u,y,[.13+Math.sin(f*2)*.32,f,.14])}function c(p,x,v,m,g=!1,u=!1){let y=Et(...p),f=Et(...x),_=f.clone().sub(y),M=_.length();if(M<1e-4)return;let b=y.lerp(f,.5),w=new yr().setFromUnitVectors(b0,_.normalize()),E=u?y0:M0("beam",()=>new ud(1,1,1,6));n(E,b.x,b.y,b.z,v,M,v,m,w,g)}function h(p,x,v,m,g,u,y,f,_,M=0){let b=Math.sin(M),w=Math.cos(M);function E(C,R,A){return[[-C,-R],[C,-R],[C,R],[-C,R]].map(([L,D])=>[p+.5*(L*w+D*b),A,v+.5*(D*w-L*b)])}let S=E(m,u,x),T=E(y,f,x+g);for(let C=0;C<4;C++){let R=(C+1)%4;a([S[R],S[C],T[C],T[R]],_)}a(T.slice().reverse(),_)}function d(p=!0){for(let x=0;x<2;x++){if(!t[x].length)continue;let v=new ri;v.setAttribute("position",new Vt(t[x],3)),v.setAttribute("color",new Vt(i[x],3)),v.computeVertexNormals();let m=new Ot(v,x?Ad:fs);m.castShadow=p&&x===0,m.receiveShadow=x===0,e.add(m),t[x].length=i[x].length=0}}return{block:s,drum:o,beam:c,roof:h,stone:l,tri:a,geom:n,flush:d}}function et(e,t=0,i=0,r=0){let n=new Za;return e.add(n),n.position.set(t,i,r),n}var wd=new Map;function nc(e,t,i=1,r=!1){let n=hi(t).model,a=et(e),s=et(a),o=.00558;if(!wd.has(n)){let x=Array.from({length:6},()=>({p:[],colors:[],origin:null}));for(let v of tc(n).faces){if(v.center[1]<-78)continue;let m=v.bone?.[3]||(v.center[1]<-36?v.center[0]<0?4:5:0),g=x[m];g.origin||(g.origin=v.bone?.slice(0,3)||(m>=4?[m===4?-23:23,-27,0]:[0,0,0]));let u=new je().setRGB(...v.rgb.map(y=>y/255),ci).multiplyScalar(1.2);for(let y=2;y<v.vertices.length;y++)for(let f of[v.vertices[0],v.vertices[y-1],v.vertices[y]])g.p.push(...f.map((_,M)=>(_-g.origin[M])*o)),g.colors.push(u.r,u.g,u.b)}wd.set(n,x.map(v=>{let m=new ri;return m.setAttribute("position",new Vt(v.p,3)),m.setAttribute("color",new Vt(v.colors,3)),m.computeVertexNormals(),m.userData.player=!0,{g:m,origin:(v.origin||[0,0,0]).map(g=>g*o)}}))}let l=fs.clone(),c={value:1},h={value:r?1:0},d=new Ct(0,1,0,0);l.userData.keyLight=d,l.onBeforeCompile=x=>{fs.onBeforeCompile(x),x.uniforms.matte=c,x.uniforms.harbourRim=h,x.uniforms.pawnLight={value:d},x.fragmentShader=`uniform vec4 pawnLight; uniform float harbourRim;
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
      #include <dithering_fragment>`)};let p=wd.get(n).map(({g:x,origin:v})=>{let m=new Ot(x,l);return m.position.set(...v),m.position.y+=.432,m.castShadow=m.receiveShadow=!0,s.add(m),m});return a.scale.setScalar(i),l.userData.matte=c,{root:a,body:s,fade:x=>{c.value=x},head:p[1],left:p[2],right:p[3],footA:p[4],footB:p[5]}}function Ed(e=!1){let t=new Uint8Array(65536),i=e?[[0,1],[.48,.84],[.86,.26],[1,0]]:[[0,1],[.13,.76],[.38,.21],[.74,.043],[1,0]];for(let n=0;n<128;n++)for(let a=0;a<128;a++){let s=Math.min(1,Math.hypot(a-63.5,n-63.5)/64),o=(a+128*n)*4,l=Math.max(1,i.findIndex(d=>d[0]>=s)),c=i[l-1],h=i[l];t[o]=t[o+1]=t[o+2]=255,t[o+3]=Math.round(255*ct(c[1],h[1],(s-c[0])/(h[0]-c[0])))}let r=new Gm(t,128,128);return r.magFilter=r.minFilter=or,r.needsUpdate=!0,r}var ds,Td,w0=new Mr;function Xt(e,t,i,r,n,a,s=.6){ds||(ds=Ed());let o=new Vm(new ld({map:ds,color:a,transparent:!0,blending:Dr,depthWrite:!1,opacity:s,fog:!1}));return o.position.set(t,i,r),o.scale.set(n,n,1),e.add(o),o}function ai(e,t,i,r,n,a,s,o=.54,l=!1){ds||(ds=Ed()),Td||(Td=Ed(!0));let c=new hn({map:l?Td:ds,color:s,transparent:!0,blending:l?Pr:Dr,depthWrite:!1,opacity:o}),h=new Ot(w0,c);return h.rotation.x=-Rt/2,h.scale.set(n,a,1),h.position.set(t,i,r),e.add(h),h}function Vn(e,t,i,r,n,a=.6,s=16761968,o=!0,l=!1){let c=a;o&&(t.drum(i,r,n,.18*c,.18*c,3747640,6,.13*c),t.drum(i,r+.16*c,n,.064*c,1.16*c,4665913,6),r+=c*1.27),t.block(i,r,n,c*.3,.09*c,c*.3,4992032),t.block(i,r+.09*c,n,c*.22,.36*c,c*.22,s,0,!0);for(let d of[-1,1])t.block(i+.12*c*d,r+.04*c,n+.09*c,.025*c,.41*c,.03*c,6829354);return t.roof(i,r+.45*c,n,.39*c,.18*c,.39*c,.09*c,.09*c,11037490),t.drum(i,r+.59*c,n,.031*c,.09*c,16760158,6),Xt(e,i,r+(l?.27:.24)*c,n+(l?0:.14*c),2.3*c,s,.84)}function ps(e,t,i,r,n=-.63,a=-11,s=!1,o=!1){let l=o,c=l?125:70,h=new Mr(110,c,8,14);h.rotateX(-Rt*.5);let d={time:{value:0},storm:{value:s?1:0},deep:{value:l?1:0},poolMoon:{value:new Ct},flash:{value:0},dark:{value:new je(t)},foam:{value:new je(i)},spec:{value:new je(r)}},p=new Mi({transparent:!0,depthWrite:!0,uniforms:d,vertexShader:`
    varying vec3 pt;
    void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}
  `,fragmentShader:`
    varying vec3 pt;uniform float time,storm,flash,deep;uniform vec3 dark,foam,spec;
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    ${o0}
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
  `}),x=new Ot(h,p);return x.position.set(0,n,l?-4.2:a+35),x.renderOrder=-1,e.add(x),(v,m=0,g=null)=>{d.time.value=v,d.flash.value=m;let u=l&&g?s0(g.eye,g.w,g.h,g.header,n,g.shot):null;d.poolMoon.value.set(u?.x||0,u?.z||0,u?.r||1,u?.energy||0)}}function bo(e,t,i,r,n,a=.9,s=.42,o=1){let l=new Mr(a,s,9,3);l.translate(a*.5,-s*.5,0);let c=new Ot(l,new po({color:n,side:ui}));e.add(c),c.position.set(t,i,r),c.scale.x=o;let h=l.attributes.position,d=h.array.slice();return p=>{for(let x=0;x<h.count;x++){let v=d[x*3],m=v/a;h.setY(x,d[x*3+1]+m*.063*Math.sin(4*m+p*1.85)),h.setZ(x,.128*m*Math.cos(6*m+p*2.32+v+r))}h.needsUpdate=!0}}function ms(e,t,i,r,n,a,s,o,l=15){for(let c=0;c<l;c++){let h=c*Rt/l,d=(c+1)*Rt/l,p=(g,u,y)=>[t+Math.cos(g)*u,i+Math.sin(g)*u,r+y*s/2],x=p(d,n+a,1),v=p(h,n+a,1),m=kt(o,.84+c*17%5*.047);e.tri([p(h,n,1),v,x,p(d,n,1)],m),e.tri([p(h,n,-1),p(h,n,1),p(d,n,1),p(d,n,-1)],m),e.tri([v,p(h,n+a,-1),p(d,n+a,-1),x],m)}}function gs(e){e.traverse(t=>{!t.isMesh&&!t.isSprite&&!t.isLineSegments||(!t.isSprite&&t.geometry!==w0&&!t.geometry.userData.player&&t.geometry.dispose(),t.material!==fs&&t.material!==Ad&&t.material.dispose())}),e.removeFromParent()}function Cd(){let e=null;return function(i,r,n,a,s,o){if(r&&n){(!e||e.target!==n||e.exit!=null)&&(e={target:n,start:i,power:0});let l=i-e.start,c=s?1.92:3.03,h=s?.11:.34,d=a?1:ze((l-h)/.47),p=a?1:ze((l-h*.45)/.38)*(1-ze((l-c)/.73));e.power=p,e.front=d,e.height=o}else e&&(e.exit==null&&(e.exit=i,e.strength=e.power),e.power=e.strength*(1-ze((i-e.exit)/.31)),e.power<.001&&(e=null));return!e||e.power<=0?null:{point:e.target,power:e.power,front:e.front,fixed:s,height:e.height}}}var T0=`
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
`;function n4(e,t,i,r){let n=t.point.clone().project(e),a=t.point.clone().add(Et(0,t.height||2.15,0)).project(e),s=(n.x+1)*i/2,o=(1-n.y)*r/2,l=(a.x-n.x)*i*.5,c=Math.max(8,(a.y-n.y)*r*.5),h=Math.max(6,c*.54),d=t.fixed?Math.max(0,o-h*3.8):0,p=d+(o-d)*t.front;return{x:s,y:o,r:h,origin:d,height:p,topX:s+l*(o-d)/c,frontX:s+l*(o-p)/c,midX:s+l*.5,midY:o-c*.5}}function E0(e,t,i,r,n,a){if(!i?.power)return;let{x:s,y:o,r:l,origin:c,height:h,topX:d,frontX:p,midX:x,midY:v}=n4(t,i,r,n),m=i.power;e.save(),e.setTransform(1,0,0,1,0,0),e.scale(1,1.22);let g=e.createRadialGradient(x,v/1.22,l*.31,x,v/1.22,l*1.43);g.addColorStop(0,"rgba(20,22,37,0)"),g.addColorStop(.5,"rgba(20,22,37,.09)"),g.addColorStop(1,"rgba(3,8,24,.69)"),e.globalAlpha=m,e.fillStyle=g,e.fillRect(0,0,r,n/1.22),e.setTransform(1,0,0,1,0,0),a?.();let u=e.createLinearGradient(0,c,0,Math.max(c+1,h));u.addColorStop(0,i.fixed?"rgba(255,242,201,0)":"rgba(255,242,201,.43)"),i.fixed&&u.addColorStop(.42,"rgba(255,242,201,.17)"),u.addColorStop(1,"rgba(255,224,159,.024)"),e.globalAlpha=m,e.fillStyle=u,e.beginPath();let y=(.17+.73*i.front)*l;e.moveTo(d-.17*l,c),e.lineTo(d+.17*l,c),e.lineTo(p+y,h),e.lineTo(p-y,h),e.closePath(),e.fill(),e.globalAlpha=m*(i.fixed?1:i.front),e.beginPath(),e.ellipse(s,o,l,.31*l,0,0,2*Math.PI),e.fillStyle="rgba(255,221,142,.31)",e.fill(),e.restore()}function A0(e){let t=new Hl(2,2,ln),i=new cn(2,2,{depthTexture:t,depthBuffer:!0});i.texture.colorSpace=ci;let r=new ns,n=new zn(-1,1,1,-1,0,1),a={shaft:{value:new Ct},worldFromClip:{value:new Ft},fixedSpot:{value:0},groundY:{value:0},depthTerms:{value:new Ct},tex:{value:i.texture},depth:{value:t},metre:{value:new ut(.05,.05)},flash:{value:0},shade:{value:0},phase:{value:0},focusAmount:{value:0},sun:{value:new ut(.78,.9)}},s=new Mi({depthWrite:!1,depthTest:!1,uniforms:a,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tex,depth;uniform vec4 depthTerms;varying vec2 v;uniform vec2 metre,sun;uniform float shade,phase,focusAmount,flash;
    ${T0}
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
    }`}),o=new Ot(new Mr(2,2),s);o.frustumCulled=!1,r.add(o);function l(c,h,d,p,x,v,m=0){a.flash.value=m,a.focusAmount.value=v||0,x?(a.fixedSpot.value=x.fixed?1:0,a.groundY.value=x.point.y,a.worldFromClip.value.multiplyMatrices(h.matrixWorld,h.projectionMatrixInverse),a.shaft.value.set(x.point.x,x.point.z,x.power,x.front)):a.shaft.value.set(0,0,0,0);let g=e.domElement;(g.width!==i.width||g.height!==i.height)&&i.setSize(g.width,g.height);let u=h.projectionMatrix.elements;a.depthTerms.value.set(u[10],u[14],u[11],u[15]),a.metre.value.set(h.zoom/(h.right-h.left),h.zoom/(h.top-h.bottom)),a.shade.value=d,a.phase.value=p,a.sun.value.set(d===0?.26:.65,.86),e.setRenderTarget(i),e.render(c,h),e.setRenderTarget(null),e.render(r,n)}return l.dispose=()=>{i.dispose(),s.dispose(),o.geometry.dispose()},l}var fn=e=>Math.max(0,Math.min(1,e)),Rd=Uint8Array.from({length:1025},(e,t)=>Math.round(255*Math.pow(t/1024,1/2.23))),a4=Uint8Array.of(0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21);function s4(e){let{userData:t,opacity:i}=e.material;if(t.atlasFade)return Math.round(64*fn(i));let r=t.matte?.value;if(r<1){for(let n=e;n;n=n.parent)if(n.userData.traveller)return Math.round(64*fn(r))}return 64}function Ld(e,t,i){return 255<<24|Rd[Math.floor(1024*fn(i))]<<16|Rd[Math.floor(1024*fn(t))]<<8|Rd[Math.floor(1024*fn(e))]}var o4=[["#232542","#ce8a74","#234655"],["#071d36","#24696e","#052e42"],["#050b1c","#15304f","#193955"]];function C0(e){let t=e.getContext("2d",{alpha:!1,willReadFrequently:!0}),i,r,n,a,s,o,l,c,h,d=new Ft,p=new Ft,x=new fo,v=new _t,m=new q,g=new q,u=new q,y=1,f,_,M={domElement:e,shadowMap:{},setClearColor(){},setPixelRatio(I){y=I},setSize(I,F){let V=Math.min(y,847/Math.max(I,F),Math.sqrt(34e4/(I*F)));i=Math.max(1,Math.round(I*V)),r=Math.max(1,Math.round(F*V)),e.width!==i&&(e.width=i),e.height!==r&&(e.height=r),n=new Float32Array(i*r),o=new Uint8Array(i*r),f=null}},b=new Float32Array(9),w=[];function E(I,F,V,G=64){let J=I[0],_e=I[1],ie=I[3],$=I[4],Q=I[6],se=I[7],me=Math.max(0,Math.ceil(Math.min(J,ie,Q))),X=Math.min(i-1,Math.floor(Math.max(J,ie,Q))),K=Math.max(0,Math.ceil(Math.min(_e,$,se))),ae=Math.min(r-1,Math.floor(Math.max(_e,$,se)));if(me>X||K>ae)return;let N=ie-J,ge=$-_e,Re=Q-J,Xe=se-_e,fe=N*Xe-ge*Re;if(Math.abs(fe)<.005)return;let De=Xe/fe,be=-Re/fe,xe=-ge/fe,tt=N/fe,Ae=I[2],rt=I[5]-Ae,H=I[8]-Ae;for(let U=K;U<=ae;U++){let j=(me-J)*De+(U-_e)*be,te=(me-J)*xe+(U-_e)*tt,ue=U*i+me;if(G===64){for(let ee=me;ee<=X;ee++,j+=De,te+=xe,ue++){if(j<-2e-4||te<-2e-4||j+te>1.0002)continue;let Le=Ae+j*rt+te*H;Le>n[ue]||Le<-1||(n[ue]=Le,a[ue]=F,o[ue]=V)}continue}for(let ee=me;ee<=X;ee++,j+=De,te+=xe,ue++){if(a4[(U&7)*8+(ee&7)]>=G||j<-2e-4||te<-2e-4||j+te>1.0002)continue;let Le=Ae+j*rt+te*H;Le>n[ue]||Le<-1||(n[ue]=Le,a[ue]=F,o[ue]=V)}}}function S(I,F){let V=I.material,G=I.geometry,J=V.uniforms;if(!V.visible||V.opacity===0||I.isSprite||J?.slope||J?.power||V.map||I.frustumCulled&&!x.intersectsObject(I))return;let _e=J?.foam;_e&&(l=J?.poolMoon?.value,c=J.solar?.value);let ie=G.attributes.position.array,$=G.attributes.normal?.array,Q=G.attributes.color?.array,se=I.userData.beamBlocker||G.userData.player;if(!Q&&!_e&&!(se&&V.color))return;let me=_e?64:s4(I);if(!me)return;let X=v.getNormalMatrix(I.matrixWorld).elements,K=p.multiplyMatrices(d,I.matrixWorld).elements,ae=G.index?.array,N=Math.min(G.drawRange.count,ae?ae.length:ie.length/3),ge=V.isMeshBasicMaterial;for(let Re=0;Re<N;Re+=3){let Xe=ae?ae[Re]*3:Re*3,fe=!0;for(let qe=0;qe<3;qe++){let ye=ae?ae[Re+qe]*3:Xe+qe*3,we=ie[ye],Fe=ie[ye+1],We=ie[ye+2],Pe=we*K[3]+Fe*K[7]+We*K[11]+K[15];if(Pe<.015){fe=!1;break}b[qe*3]=(1+(K[0]*we+K[4]*Fe+K[8]*We+K[12])/Pe)*i*.5,b[qe*3+1]=(1-(K[1]*we+K[5]*Fe+K[9]*We+K[13])/Pe)*r*.5,b[qe*3+2]=(K[2]*we+K[6]*Fe+K[10]*We+K[14])/Pe}if(!fe)continue;if(_e){E(b,F===0?4285026585:F===1?4283646227:4282855964,1);continue}if(b[0]<0&&b[3]<0&&b[6]<0||b[0]>i&&b[3]>i&&b[6]>i)continue;let De=$[Xe],be=$[Xe+1],xe=$[Xe+2],tt=De*X[0]+be*X[3]+xe*X[6],Ae=De*X[1]+be*X[4]+xe*X[7],rt=De*X[2]+be*X[5]+xe*X[8],H=h,U=ge?1:.485+.49*Math.max(0,(H?H.x*tt+H.y*Ae+H.z*rt:-.55*tt+.77*Ae+.31*rt)/Math.max(1e-4,Math.hypot(tt,Ae,rt))),j=V.color,te=Q?Q[Xe]:j.r,ue=Q?Q[Xe+1]:j.g,ee=Q?Q[Xe+2]:j.b,Le=V.userData?.keyLight,Me=Le?.w?Le.w*Math.max(0,(Le.x*tt+Le.y*Ae+Le.z*rt)/Math.max(1e-4,Math.hypot(tt,Ae,rt))):0,Be=Le?.w?.026*Le.w*(1-fn((te+ue+ee)*.88)):0;E(b,Ld(te*U+.01+Me*(.084+te*.53)+Be,ue*U+.012+Me*(.058+ue*.37)+Be*.695,ee*U+.026+Me*(.026+ee*.16)+Be*.31),se?2:0,me)}}function T(I,F,V,G){let J=G.color.getHex(),_e=fn(G.opacity*.72),ie=1-(J>>16)/255,$=1-(J>>8&255)/255,Q=1-(J&255)/255,se=Math.max(0,Math.floor(I-V)),me=Math.min(i,Math.ceil(I+V)),X=V*.54,K=Math.min(r,Math.ceil(F+X));for(let ae=Math.max(0,Math.floor(F-X));ae<K;ae++){let N=(ae+.5-F)/X;for(let ge=se,Re=ae*i+ge;ge<me;ge++,Re++){if(o[Re]!==1)continue;let Xe=(ge+.5-I)/V,fe=Math.sqrt(Xe*Xe+N*N);if(fe>=1)continue;let De=_e*(fe<.34?1-2*fe/(3*.34):(1-fe)/(3*.66)),be=a[Re];a[Re]=4278190080|Math.round((be&255)*(1-ie*De))|Math.round((be>>8&255)*(1-$*De))<<8|Math.round((be>>16&255)*(1-Q*De))<<16}}}function C(I,F){if(!I.isSprite&&!I.material?.map||(I.getWorldPosition(u),g.copy(u).project(F),Math.abs(g.x)>1.05||Math.abs(g.y)>1.05||g.z>1||g.z<-1))return;let V=(g.x+1)*i/2,G=(1-g.y)*r/2,J=I.material.opacity;if(J<.016)return;let _e=Math.floor(G)*i+Math.floor(V);if(I.isSprite&&g.z>n[_e]+.009&&!(I.userData.gateLamp&&o[_e]===2))return;let ie=u.clone().add(m).project(F),Q=Math.hypot(ie.x-g.x,(ie.y-g.y)*r/i)*i*.5*I.scale.x*.5;if(Q<.3||Q>i)return;if(I.userData.waterShadow)return T(V,G,Q,I.material);let se=I.material.blending===Dr,me="#"+I.material.color.getHexString();t.save(),t.translate(V,G);let X=I.userData.deckClip;if(X){let ae=g.set(1,0,0).applyMatrix4(I.matrixWorld).project(F),N=(ae.x+1)*i/2-V,ge=(1-ae.y)*r/2-G,Re=g.set(0,1,0).applyMatrix4(I.matrixWorld).project(F),Xe=(Re.x+1)*i/2-V,fe=(1-Re.y)*r/2-G;if(Math.abs(N*fe-ge*Xe)<.1){t.restore();return}t.transform(N/(2*Q),ge/(2*Q),Xe/(2*Q),fe/(2*Q),0,0),t.beginPath(),t.rect(X.left*2*Q,X.low*2*Q,(X.right-X.left)*2*Q,(X.high-X.low)*2*Q),t.clip()}else t.scale(1,I.isSprite?1:.54);t.globalCompositeOperation=se?"lighter":"multiply",t.globalAlpha=fn(J*(se?.38:.72));let K=t.createRadialGradient(0,0,0,0,0,Q);K.addColorStop(0,me),K.addColorStop(.34,me+"55"),K.addColorStop(1,me+"00"),t.fillStyle=K,t.fillRect(-Q,-Q,Q*2,Q*2),t.restore()}function R(I,F,V=!1){let G=(ae,N)=>{let ge=g.set(ae,-.54,N).applyMatrix4(d);return{x:(ge.x+1)*i/2,y:(1-ge.y)*r/2}};if(!F||F.w<.03)return;let J=G(F.x,F.y),_e=G(F.x+F.z,F.y),ie=G(F.x,F.y+F.z/.81),$=_e.x-J.x,Q=_e.y-J.y,se=ie.x-J.x,me=ie.y-J.y,X=$*me-Q*se;if(Math.abs(X)<1)return;let K=Math.ceil(Math.max(Math.hypot($,Q),Math.hypot(se,me))*1.5);for(let ae=Math.max(0,Math.floor(J.y-K));ae<Math.min(r,J.y+K);ae++){let N=.093*Math.sin(ae*.65+1.65*I);for(let ge=Math.max(0,Math.floor(J.x-K));ge<Math.min(i,J.x+K);ge++){let Re=ae*i+ge;if(o[Re]!==1)continue;let Xe=ge-J.x,fe=ae-J.y,De=(Xe*me-fe*se)/X+N,be=(fe*$-Xe*Q)/X;if(De*De+be*be<1){let xe=(.59+.32*Math.sin(ae*1.75+I))*F.w;a[Re]=V?Ld(xe,xe*.92,xe*.72):Ld(xe*(.37+N-be*.092),xe*(.62+.81*N),xe*(.57+.53*N))}}}}function A(I){if(!I.isLineSegments||!I.material.opacity)return;let F=I.geometry.attributes.position,V=p.multiplyMatrices(d,I.matrixWorld).elements,G=F.count<200;t.save(),t.globalAlpha=I.material.opacity*(G?.86:.41),t.strokeStyle=G?"#deebff":"#85aadb",t.lineWidth=G?1.42:.84,t.beginPath();for(let J=0;J<F.count;J+=G?2:4){let _e=ie=>{let $=F.getX(ie),Q=F.getY(ie),se=F.getZ(ie),me=$*V[3]+Q*V[7]+se*V[11]+V[15];if(me<=0)return!1;let X=(1+(V[0]*$+V[4]*Q+V[8]*se+V[12])/me)*i*.5,K=(1-(V[1]*$+V[5]*Q+V[9]*se+V[13])/me)*r*.5;if(ie===J){if(X<0||K<0||X>=i||K>=r||($*V[2]+Q*V[6]+se*V[10]+V[14])/me>n[Math.floor(K)*i+Math.floor(X)])return!1;t.moveTo(X,K)}else t.lineTo(X,K);return!0};_e(J)&&_e(J+1)}t.stroke(),t.restore()}function L(I){if(!I.userData.harbour)return;let{radii:F,power:V,fadeStart:G}=I.material.uniforms;if(V.value<.001)return;let J=(Re,Xe)=>{let fe=g.set(0,Re,0).applyMatrix4(I.matrixWorld),De=fe.clone().applyMatrix4(d),be=fe.addScaledVector(m,Xe).applyMatrix4(d);return{x:(1+De.x)*i*.5,y:(1-De.y)*r*.5,r:Math.max(1,Math.abs(be.x-De.x)*i*.5)}},_e=g.setFromMatrixColumn(I.matrixWorld,0).length(),ie=J(.5,F.value.x*_e),$=J(-.5,F.value.y*_e),Q=$.x-ie.x,se=$.y-ie.y,me=Math.hypot(Q,se);if(me<2)return;let X=-se/me,K=Q/me,ae=8,N=t.createLinearGradient(ie.x,ie.y,$.x,$.y),ge=G.value;for(let Re of[0,.25,.5,.75,ge,(ge+1)*.5,1]){let Xe=V.value*(.44+.56*(1-Re)*(1-Re))*(Re<=ge?1:Re===1?0:.5);N.addColorStop(Re,"rgba(255,222,160,"+(1-Math.pow(1-fn(Xe),1/ae))+")")}t.save(),t.globalAlpha=1,t.globalCompositeOperation="source-over",t.fillStyle=N;for(let Re=0;Re<ae;Re++){let Xe=.5+.5*((Re+.5)/ae),fe=X*Xe,De=K*Xe;t.beginPath(),t.moveTo(ie.x+fe*ie.r,ie.y+De*ie.r),t.lineTo($.x+fe*$.r,$.y+De*$.r),t.lineTo($.x-fe*$.r,$.y-De*$.r),t.lineTo(ie.x-fe*ie.r,ie.y-De*ie.r),t.closePath(),t.fill()}t.restore()}function D(){let I=o.indexOf(2);if(!(I<0)){for(t.beginPath(),t.rect(0,0,i,r);I>=0;){let F=Math.floor(I/i),V=I+1;for(;V<(F+1)*i&&o[V]===2;)V++;t.rect(V-F*i,F,I-V,1),I=o.indexOf(2,V)}t.clip()}}function k(I,F,V,G,J,_e,ie=0){if(!f||_!==V){let $=t.createLinearGradient(0,0,0,r);o4[V].forEach((Q,se)=>$.addColorStop(se*.445,Q)),t.fillStyle=$,t.fillRect(0,0,i,r),s=t.getImageData(0,0,i,r),a=new Uint32Array(s.data.buffer),f=a.slice(),_=V}a.set(f),n.fill(2),o.fill(0),I.updateMatrixWorld(!0),c=l=null,h=I.getObjectByProperty("isDirectionalLight",!0)?.position.clone().normalize(),d.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),x.setFromProjectionMatrix(d),m.setFromMatrixColumn(F.matrixWorld,0).normalize(),w.length=0,I.traverseVisible($=>{$.userData.waterShadow?w.push($):$.isMesh&&S($,V)});for(let $=1;$<r;$+=2){let Q=1.7*G+$*.411;for(let se=Math.abs(Math.floor(Math.sin(Q)*34));se<i;se+=61){let me=$*i+se;o[me]===1&&(a[me]=4287788368),o[me+1]===1&&(a[me+1]=4287788368)}}V===1&&R(G,l),c&&R(G,c,!0);for(let $ of w)C($,F);t.putImageData(s,0,0),t.save(),D(),I.traverseVisible($=>{($.isMesh||$.isSprite)&&!$.userData.waterShadow&&C($,F)}),V===2&&(I.traverseVisible(A),ie>0&&(t.fillStyle="rgba(115,167,245,"+ie*.29+")",t.fillRect(0,0,i,r))),t.restore(),(V===2||c)&&I.traverseVisible(L),E0(t,F,J,i,r,D)}function O(...I){t.save();try{t.setTransform(1,0,0,1,0,0),k(...I)}finally{t.restore()}}return[M,O]}function ha(e,t=""){if(!e?.seats||e.phase==="settlement")return[];let i=e.seats,r=e.duel,n=[];for(let a=0;a<i.length;a++){let s=i[a];if(s.out||!s.id)continue;let o=r?.from===s.id,l=o?r.to:s.markId;if(!l||l===s.id)continue;let c=i.findIndex(x=>x.id===l&&!x.out);if(c<0)continue;let h=t===s.id,d=t===l,p=o?ac(a+1,c+1):a+1+" 号指向 "+(c+1)+" 号";n.push({from:a+1,to:c+1,live:o,mine:h,incoming:d,label:p,priority:o?0:h?1:d?2:s.id===e.actorId?3:4})}return n.sort((a,s)=>a.priority-s.priority||a.from-s.from)}var Mo=e=>"向 "+e+" 号开枪",ac=(e,t)=>e+" 号"+Mo(t);function R0(e,t,i,r){if(!["take","aim","fire"].includes(i)||!e?.seats)return null;let n=e.seats.findIndex(h=>h.id===t&&!h.out)+1,a=e.seats.findIndex(h=>h.id===r&&!h.out)+1;if(!n||!a||n===a)return null;let s=ha(e,t).find(h=>h.mine)?.to||0,o=s===a,l=i==="fire",c=l?"开枪":i==="take"?"拿牌并指向":o?"保持指向":"改指";return{from:n,to:a,before:s,verb:c,caption:l?"开枪目标":i==="take"?"即将指向":o?"保持原指向":"即将改指",confirm:l?Mo(a):c+" "+a+" 号",text:n+" 号 → "+a+" 号"}}function sc(e){return!Array.isArray(e)||e.length!==3||!e.every(t=>["loyal","crooked","chief","boss"].includes(t))?"":e.includes("boss")?e.includes("chief")?"":"blocked":e.includes("chief")||e.filter(t=>t==="loyal").length>=2?"clear":"blocked"}var L0=["avalon","undercover","cipher"];function l4(e,t){let i=t?3.78:5.25,r=t?3.38:5.84,n=t?2.34:3.46,a=[{x:-i,z:-2.39},{x:i,z:-2.42}],s=(h,d)=>[{x:-h,z:d+.05},{x:h,z:d+.17}],o=(h,d,p=.4)=>[{x:-h,z:d+.08},{x:0,z:d+p},{x:h,z:d+.05}],l=t?8.13:7.39;return{5:[...o(r*.83,1.86,1.26),...s(n,l-.45)],6:[...a,...s(r*.81,2.39),...s(n,l-.48)],7:[...a,...o(r,2.52,-1.21),...s(n,l-.34)],8:[...a,...o(r,1.44,.49),...o(r*.82,l-.42,.58)],9:[...a,...s(n,1.02),...o(r,4.15,.13),...s(n,l)],10:[...a,...o(r,1.25,.39),...s(t?1.78:2.93,4.39),...o(r,l,.33)]}[e]}function c4(e,t,i){let r=Math.ceil(e/2),n=e-r;return Array.from({length:e},(a,s)=>{let o=s<r?-1:1,l=s<r?s:e-1-s,c=o<0?r:n,h=c===1?3:c===2?[-.04,5.22][l]:c===3?[-.87,2.94,6.63][l]:[-1.66,1.29,4.35,7.28][l];return{x:o*((t?i===1?2.36:2.85:i===1?3.64:4.63)+(i===1?l%2?.28:-.25:-.24*Math.sin(l*2.12))),z:h*(t?1.128:1.037),side:o}})}function I0(e,t,i){return e===0?l4(t,i):c4(t,i,e)}function P0(e,t){let i=e>=4?t?1.24:1.57:t?1.5:1.65;return Array.from({length:e},(r,n)=>{let a=n-(e-1)*.5;return{x:a*i,z:-2.55+Math.abs(a)*(e>=4?.21:.12)}})}var D0=(e,t)=>(e.z<0?2:1)*e.x-(t.z<0?2:1)*t.x,Id=e=>e<0?.165+Math.min(3.4,-e)*.074:.154,U0=(e,t,i)=>i?t>8?.89:.965:e===0?1.12:1.019;function k0(e,t){let i=t<670,r=e/t<.815;return e/t>=.815&&e/t<1.22?Math.min(e/18,t/19.85):Math.min(e/(r?10.15:19.8),t/(r?i?25.3:23.35:i?21.3:20.1))}function oc(e,t=""){let i=e.game,r=e.settings.gameType,n=L0.indexOf(r),a=i?e.players.length:e.capacity,s=b=>b?e.players.findIndex(w=>w.id===b):-1,o=i?.phase||"waiting",l=b=>i?.seats?.[b],c=o==="speech"||o==="speaking"||o==="discussion",h=c?(i.spokenNumbers||i.speechNumbers||[]).map(b=>b-1):[],d=n===0&&["speech","vote","vote_result","mission","mission_result"].includes(o)?(i.selectedIds||[]).map(s).filter(b=>b>=0):[],p=o==="round_result"||o==="settlement",v=(n===1&&i?i.eliminated||[]:[]).filter(b=>b.alignment==="undercover").map(b=>s(b.playerId)),m=i?c?s(i.currentSpeakerId):n===2&&o!=="brief"?s(i.keeperId||i.actorId):n===0&&o==="select"?s(i.captainId):-1:-1,g=!i&&e.players.some(b=>b.id===t&&b.isHost),u=h.slice(),y=Array.from({length:a},(b,w)=>{let E=e.players[w],S=l(w);if(!E)return{name:"空位",avatar:-1,tag:"",out:!1};let T=!!S?.out||!!i?.aliveIds&&!i.aliveIds.includes(E.id);(i?o==="brief"&&S?.locked:E.ready)&&u.push(w);let R=E.disconnected?"离线":i?T?"出局":E.id===i.captainId&&o!=="assassination"?"队长":S?.wounded?"受伤":i.nextId===E.id?"下位":o==="vote"&&i.ballot>1&&i.eligibleVoteIds?.includes(E.id)?"候选":"":E.isHost?"房主":E.bot?"桌友":E.ready?"就绪":"",A=S&&o!=="settlement"?S.face.map(L=>({chief:"探",boss:"主",loyal:"忠",crooked:"变"})[L]||""):[];return{name:E.nickname,avatar:_o(E.avatar)?E.avatar:0,tag:R,out:T,me:E.id===t,remove:!!(g&&E.bot),face:A.some(Boolean)?A:[],confirmed:A.length?sc(S.face):""}}),f=ha(i).map(b=>({from:b.from-1,to:b.to-1})).sort((b,w)=>b.from-w.from),_=n===2&&i?.events?.[i.events.length-1],M=n===1&&p&&!i.lastVote?.tied?s(i.lastVote?.eliminatedId):-1;return{id:n,n:a,phase:o,round:i?.round||0,seq:i?.phaseSeq||0,ordered:e.settings.speechMode==="ordered"||!e.settings.speechMode&&n===1,seats:y,team:d,done:u,caught:v,focus:m,route:f,result:M,verdict:M>=0?v.includes(M)?"caught":"miss":o==="mission_result"?i.lastMission?.success?"win":"lose":"",departure:n===0&&(o==="mission"||o==="mission_result"||o==="vote_result"&&i.lastVote?.approved===!0),action:_?{no:_.number,kind:_.code,by:s(_.by)}:null,duel:o==="duel"?[s(i.duel.from),s(i.duel.to)]:null,total:i?.missionSubmittedCount&&o==="mission"?i.missionSubmittedCount:o==="vote"&&i.voteSubmittedCount||0}}function N0(e,t,i=0){let r=Array.from({length:t},(n,a)=>({id:String(a+1),nickname:a?"桌友":"本人",avatar:a?(i+a)%10:i}));return oc({capacity:t,settings:{gameType:e},players:r})}function F0(e,t,i){return["team","vote","target"].includes(i)?(t?.players||[]).map(r=>e.players.findIndex(n=>n.id===r)).filter(r=>r>=0):[]}function lc(e){return e.verdict?e.verdict:e.departure?"ready":["speech","speaking","discussion"].includes(e.phase)?"speak":e.phase==="vote"?"ballot":e.duel?"armed":e.phase}var z0=["#ffd579","#91f0d9","#ffb180"],cc="#fff1d4",u4="#242039",Br=(e,t,i)=>Math.max(t,Math.min(i,e));function O0(e,t,i,r,n,a){let s=r-e.body;return{left:t-n/2+e.dx+e.side*(s*.36+(n-e.width)/2),top:i+e.dy-(s+a-e.height)*e.rise}}function H0(e,t,i){let r=null,n=1/0;for(let a of e){if(!a||!a.visible)continue;if(t>=a.left-2&&t<=a.right+2&&i>=a.top-3&&i<=a.bottom+3)return{index:a.i,label:!0};if(t<a.x||i<a.y||t>a.x+a.w||i>a.y+a.h)continue;let s=Math.abs((t-a.cx)/(a.w/2))+Math.abs((i-a.cy)/(a.h/2));s<n&&(n=s,r={index:a.i,label:!1})}return r}function B0(e,t,i,r,n,a){e.beginPath(),e.moveTo(t+a,i),e.lineTo(t+r-a,i),e.quadraticCurveTo(t+r,i,t+r,i+a),e.lineTo(t+r,i+n-a),e.quadraticCurveTo(t+r,i+n,t+r-a,i+n),e.lineTo(t+a,i+n),e.quadraticCurveTo(t,i+n,t,i+n-a),e.lineTo(t,i+a),e.quadraticCurveTo(t,i,t+a,i),e.closePath()}function V0(){let e=new Map,t=[];function i(){t.length=0}function r(l,c,h){let d=h+"-"+c;return e.has(d)||(e.size>280&&e.clear(),e.set(d,Math.ceil(l.measureText(c).width))),e.get(d)}function n(l,c,h,d,p,x){let{w:v,h:m,bottom:g,head:u,scale:y,narrow:f,id:_}=x,{foot:M,tip:b,side:w,close:E,compact:S,walk:T,follow:C,detail:R}=p,A=p.alpha,L=h.seats[c],D=L.avatar<0,k=Br(M.y-b.y,20,m*.6),O=g-u<315||f&&(m<700&&h.n>=7||v<368),I=C&&!E?t[c]:null,F=w&&!E&&(_===2||O||!f||h.n>=7),V=w<0?M.x:v-M.x,G=V-k*.29-3,J=O?10.5:f?11.6:v<700?11.5:13,_e=I?.size||J,ie=R?_e+Math.round((14-_e)*R*4)/4:E?14:J,$=D?"":L.out?"出局":L.tag,Q=!!L.face?.length,se=$==="桌友"?"":$,me=S&&!E?Math.max(25,y*1.15):O?Math.min(v*.27,84):f?Math.min(v*.27,104):Math.min(v*.16,120),X=S&&y<44&&!E,K=X?"":Array.from(L.name||"").slice(0,f?3:5).join("");_===1&&(L.out||f&&F&&L.me)&&(K=L.out&&L.me?"":Array.from(K).slice(0,2).join(""));let ae=String(c+1),N=d.done||d.picked,ge=X||I?.short&&!L.out?"":L.remove?"×":[L.me?"我":"",se].filter(Boolean).join("·"),Re=X||L.remove?"":d.speaking?"voice":N?"✓":d.eligible?"○":"",Xe=!X&&!E&&!D&&!L.out&&!L.remove&&h.phase!=="waiting",fe=Math.max(42,Math.min(k*.83,106)),De,be;function xe(){l.font="bold "+ie+"px sans-serif",De=Re||Xe?Math.ceil(ie+3):0,be=r(l,ae,ie)+r(l,ge,ie)+14+(ge?4:0)+De}if(xe(),F&&!C&&ge&&(_===2||L.out)){let Be=Array.from(K).slice(0,2).join("");for(;ie>9.5&&be+r(l,Be,ie)>G;)ie=Math.max(9.5,ie-.5),xe()}if(I){if(L.out||(K=Array.from(K).slice(0,I.letters).join("")),I.side&&F&&R){let Be=be+r(l,K,ie);Be>G&&(ie=Br(Math.floor(ie*(G-15)/Math.max(1,Be-15)*4)/4,9.5,ie),xe())}me=Math.max(me,I.width*ie/_e+3,L.out?be+r(l,K,ie):0)}else F&&!C&&(me=Math.min(me,Math.max(be,G)));for(;K&&r(l,K,ie)+be>me;)K=Array.from(K).slice(0,-1).join("");ge&&Array.from(K).length===1&&Array.from(L.name).length>1&&(K="");let tt=Math.max(25,be+r(l,K,ie)-(K?0:4)),Ae=Math.round(ie*1.81),rt=Br(k*.45,15,v*.3)+4,H=Q?10:0,U=tt/2,j=F?M.y-k*.41-Ae/2:D?M.y-k*.43:M.y+3,te=M.x+(F?w*(rt+U):0)-U;if(I){let Be=O0(I,M.x,M.y,k,tt,Ae);te=Be.left,j=Be.top}let ue=Math.round(Br(j,u+1,g-Ae-H-2)),ee=Math.round(Br(te,2,v-tt-2));C&&R&&(F?A*=Br((V-tt-k*.24+1)/5,0,1):A*=Br((6-Math.max(Math.abs(te-ee),Math.abs(j-ue)))/5,0,1));let Le=A>.04&&!T&&b.y>u-9&&M.y<g+1&&M.x>8&&M.x<v-8&&(!S||!E||Math.abs(te-ee)<4);return{i:c,visible:Le,left:ee,right:ee+tt,top:ue,bottom:ue+Ae+H,width:tt,height:Ae,x:M.x-fe*.5,y:b.y-4,w:fe,h:k+8,cx:M.x,cy:M.y-k*.5,size:ie,number:ae,nick:K,suffix:ge,symbol:Re,actionWidth:De,minWidth:Math.max(25,be-4),seat:L,mark:d,alpha:A,empty:D,files:Q,accent:d.speaking?cc:z0[_]}}function a(l,c,h,d,p){if(h4(l,c,h,d),!!p)for(let x of l){if(!x?.visible)continue;let v=x.h-8,m=x.left+x.width/2-x.cx,g=x.top-x.cy-v/2,u=Math.abs(m)>x.width/2?Math.sign(m):0;t[x.i]={dx:m,dy:g,side:u,body:v,rise:u?.41:g<-v?1:0,size:x.size,width:x.width,height:x.height,total:x.bottom-x.top,letters:Array.from(x.nick).length,short:x.width<x.minWidth}}}function s(l,c,h,d){let p=[],x=[],v=(m,g)=>m.left<g.right&&g.left<m.right&&m.top<g.bottom&&g.top<m.bottom;for(let m=0;m<t.length;m++){let g=t[m];if(!g)continue;let{x:u,y,body:f}=l(m),_=f*.24,M={left:u-_,right:u+_,top:y-f,bottom:y},b=O0(g,u,y,f,g.width,g.height),w=Math.round(Br(b.left,2,c-g.width-2)),E=Math.round(b.top),S={left:w,top:E,right:w+g.width,bottom:E+g.total};if(E<h||S.bottom>d||v(M,S))return!1;for(let T of p)if(v(T,M)||v(T,S))return!1;for(let T of x)if(v(T,S))return!1;p.push(S),x.push(M)}return!0}function o(l,c,h){if(!c.visible)return;let{left:d,top:p,width:x,height:v,mark:m,seat:g,size:u,accent:y}=c;l.save(),l.globalAlpha=c.alpha*(m.dim?.78:1)*(m.focus?1:1-.64*h),l.font="bold "+u+"px sans-serif",l.textBaseline="middle",l.textAlign="left";let f=(m.picked||m.focus||m.team)&&!g.out,_=m.eligible||!m.dim&&(g.me||m.done||m.candidate||m.team);B0(l,d+.5,p+.5,x-1,v-1,Math.min(7,v*.32)),l.fillStyle=m.speaking?u4:f?y:g.out?"rgba(13,21,36,.82)":"rgba(8,16,32,.93)",l.fill(),m.speaking&&m.team&&(l.save(),l.clip(),l.fillStyle=z0[0],l.fillRect(d,p,7+r(l,c.number,u),v),l.restore()),l.lineWidth=m.speaking?1.65:m.eligible?1.55:_?1.3:.83,l.strokeStyle=m.speaking?cc:f?"#ffeac5":_?y:"rgba(229,211,184,.56)",c.empty&&l.setLineDash([3,2]),l.stroke(),l.setLineDash([]);let M=p+v*.53,b=Math.round(M),w=m.speaking?cc:f?"#171927":g.out?"#bac7d2":"#fffbef",E=m.speaking?cc:f?"#292132":m.done?"#96f1d5":y;if(l.fillStyle=m.speaking&&m.team?"#292132":E,l.fillText(c.number,d+5,b),c.nick&&(l.fillStyle=w,l.fillText(c.nick,d+9+r(l,c.number,u),b)),c.suffix&&(l.textAlign="right",l.fillStyle=g.remove||!f&&g.confirmed==="blocked"?"#ffb29b":E,l.fillText(c.suffix,d+x-5-c.actionWidth,b)),c.symbol){let S=d+x-5-u*.5;if(c.symbol==="voice"){let T=x<c.minWidth?d+(7+r(l,c.number,u)+x)/2:S;l.strokeStyle=w,l.lineWidth=u*.136,l.lineCap="round",l.beginPath();for(let C=-2;C<=2;C++){let R=T+C*u*.235,A=u*(C===0?.43:Math.abs(C)===1?.27:.11);l.moveTo(R,b-A),l.lineTo(R,b+A)}l.stroke()}else c.symbol==="✓"?(l.textAlign="center",l.fillStyle=E,l.fillText("✓",S,b)):(l.strokeStyle=y,l.lineWidth=1.3,l.beginPath(),l.arc(S,b,u*.32,0,Math.PI*2),l.stroke())}if(c.files){l.textAlign="center",l.font="bold 9px sans-serif";let S=d+x/2,T=p+v+4;for(let C=0;C<3;C++){let R=g.face[C];l.fillStyle=R==="主"||R==="变"?"#fba88e":R?"#94edd9":"#243345",B0(l,S+(C-1)*14-6,T-5,12,11,2),l.fill(),l.fillStyle=R?"#0b1826":"#a0b6c7",l.fillText(R||"·",S+(C-1)*14,T+.5)}}l.restore()}return{block:n,draw:o,layout:a,release:i,fits:s}}function h4(e,t,i,r){let n=e.filter(l=>l&&!l.empty),a=[],s=(l,c)=>Math.max(0,Math.min(l.right,c.right)-Math.max(l.left,c.left))*Math.max(0,Math.min(l.bottom,c.bottom)-Math.max(l.top,c.top)),o=n.map(l=>{let c=(l.h-8)*.29+1;return{left:l.cx-c,right:l.cx+c,top:l.y+2,bottom:l.y+l.h-2}});for(let l of e){if(!l||!l.visible)continue;let c=l.bottom-l.top,h=l.cx>t/2?1:-1,d=l.y+l.h-4,p=l.y+4,x=(l.h-8)*.32+3,v,m=1/0,g=Math.max(26,Math.ceil(l.size*(l.actionWidth?3.2:2.25)));for(let u of[l.width,l.minWidth,Math.min(l.width,g)]){let y=x+u/2,f=[[l.left+l.width/2,l.top],[l.cx,d+3],[l.cx+h*y,l.cy-c/2],[l.cx-h*y,l.cy-c/2],[l.cx,p-c-3],[l.cx+h*y,d-c],[l.cx-h*y,d-c],[l.cx+h*y,p],[l.cx-h*y,p],[l.cx+u*.28,d+3],[l.cx-u*.28,d+3]];for(let[_,M]of f){let b=Br(Math.round(_-u*.5),2,t-u-2),w=Br(Math.round(M),Math.ceil(i+1),Math.floor(r-c-2)),E={left:b,top:w,right:b+u,bottom:w+c,width:u},S=0;for(let T of o)S+=s(E,T)*3;for(let T of a)S+=s(E,T)*2;if(S<m&&(v=E,m=S),!m)break}if(!m)break}v.width<l.width&&(l.nick="",v.width<l.minWidth&&(l.suffix="")),Object.assign(l,v),a.push({left:l.left-2,right:l.right+2,top:l.top-2,bottom:l.bottom+2})}}function Pd(e,t=!1){if(t&&(e*=1.45),e<0||e>=1.39)return null;let i=ze(e/.296)*(1-ze((e-.924)/.466)),r=ze((e-.101)/.307)*(1-ze((e-.804)/.391)),n=ze((e-.301)/.59)*Math.PI*(t?2:2.8);return{look:i,arm:r,bend:r*((t?2.1:2.261)+.238*Math.sin(n-.66)),nod:i*(.049*Math.sin((e-.095)*6.4)),turn:r*(.29+.113*Math.cos(n))}}function Dd(e,t,i,r=1){let n=i.arm*r;e.rotation.z=e.rotation.z*(1-n)+t*i.bend*r,e.rotation.y=-t*i.turn*r,e.rotation.x=ct(e.rotation.x,.073,n)}function G0(e,t,i,r){let n=Pd(i-e.hello);if(!n)return;let a=e.root.position,s=t.tx-a.x+t.depth*Math.cos(t.pitch)*Math.sin(t.angle),o=t.ty-a.y-1.13+t.depth*Math.sin(t.pitch),l=t.tz-a.z+t.depth*Math.cos(t.pitch)*Math.cos(t.angle),c=ct(t.angle,Math.atan2(s,l),t.blend),h=ct(t.pitch,Math.atan2(o,Math.hypot(s,l)),t.blend),d=c-e.facing,x=Gt(Math.atan2(Math.sin(d),Math.cos(d)),-1.07,1.07)*n.look;if(e.body.rotation.y=x*.31,e.head.rotation.y=e.head.rotation.y*(1-n.look)+x*.69,e.head.rotation.x=ct(e.head.rotation.x,-Gt(h*.72,.04,.51),n.look)+n.nod,e.head.rotation.z=.052*n.look,r)return;let v=e.gun||a.x>0?-1:1;Dd(v===1?e.right:e.left,v,n)}function $0(e,t,i,r){let n=!!r&&r[0]===e&&r[1]===t,a=!!r&&r[0]===t&&r[1]===e;return i&&(a||!n&&e>t)?null:{both:i&&!n,weight:r&&!n?.56:1}}function W0(e,t,i,r=!1){let n=t.x-e.x,a=t.y-e.y,s=Math.hypot(n,a);if(s<.25)return null;let o=n/s,l=a/s,c=r?Math.min(3.25,s*.08):Math.min(.95,s*.06),h=r?c:Math.min(i,s*.56),d=p=>({x:e.x+p*o,y:e.y+p*l});return{start:d(c),end:d(s-h),ux:o,uy:l,length:s-c-h,angle:Math.atan2(a,n),mutual:r}}function d4(e,t){let{start:i,ux:r,uy:n,length:a}=e,s=[];for(let{left:c,right:h,top:d,bottom:p}of t){let x=0,v=a;if(Math.abs(r)<1e-6){if(i.x<c||i.x>h)continue}else{let m=(c-i.x)/r,g=(h-i.x)/r;x=Math.max(x,Math.min(m,g)),v=Math.min(v,Math.max(m,g))}if(Math.abs(n)<1e-6){if(i.y<d||i.y>p)continue}else{let m=(d-i.y)/n,g=(p-i.y)/n;x=Math.max(x,Math.min(m,g)),v=Math.min(v,Math.max(m,g))}v>x&&s.push([x,v])}let o=[],l=0;for(let[c,h]of s.sort((d,p)=>d[0]-p[0]))c>l+.25&&o.push([l,c]),l=Math.max(l,h);return l<a-.25&&o.push([l,a]),o}function j0(e,t,i,r,n){if(!t||r<.015)return;let{start:a,length:s,angle:o,mutual:l}=t,c=d4(t,i);if(!c.length)return;e.save(),e.globalAlpha=r,e.translate(a.x,a.y),e.rotate(o),e.lineCap="round",e.lineJoin="round";let h=Math.min(n?4.6:5.85,s*(l?.231:.47)),d=s<38?[2.5,3.3]:n?[4,5]:[6,7];function p(x,v){e.strokeStyle=v,e.lineWidth=x,e.setLineDash(d);for(let[y,f]of c)e.lineDashOffset=y,e.beginPath(),e.moveTo(y,0),e.lineTo(f,0),e.stroke();e.setLineDash([]),e.lineDashOffset=0;let m=(y,f,_)=>{let M=Math.min(h,_*.69);M<.65||(e.beginPath(),e.moveTo(y-f*M*1.2,M*.83),e.lineTo(y,0),e.lineTo(y-f*M*1.2,-M*.83),e.stroke())},[g,u]=c[c.length-1];u===s&&m(s,1,u-g),l&&c[0][0]===0&&m(0,-1,c[0][1])}p(n?3.6:4.2,"rgba(9,17,30,.85)"),p(n?1.8:2.04,"#cdd1d6"),e.restore()}function uc(e=new Date){let t=e.getHours()+(e.getMinutes()+e.getSeconds()/60)/60,i=(t-12.5)*Math.PI/12,r=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),n=r((t-4.9)/1.95)*r((20-t)/1.85),a=Math.max(0,Math.cos(i*.825)),s=n*r((a-.53)/.39);return{x:Math.sin(i-.565),altitude:a,day:n,warmth:(1-s)*n,white:s}}var er=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Hr=(e,t,i)=>Et(e.x+(t.x-e.x)*i,0,e.z+(t.z-e.z)*i);function X0(e,t,i){let r=Math.abs(e);return t<-2.97||t>(i?9.68:8.72)?!1:t<-1.83?r<(i?4.42:6.12):t<.55?r<=2.1:r<(i?4.17:7.29)}function q0(e,t,i,r){let n=er(e,t),a=t.x-e.x,s=t.z-e.z;if(n<1e-4)return!1;for(let l of r){let c=Hr(e,t,Gt(((l.x-e.x)*a+(l.z-e.z)*s)/(n*n)));if(er(l,c)<1.075)return!1}let o=Math.ceil(n/.068);for(let l=1;l<o;l++){let c=Hr(e,t,l/o);if(!X0(c.x,c.z,i)||c.z<.64&&c.z>-1.95&&Math.abs(c.x)>1.94)return!1}return!0}function f4(e,t,i,r){if(q0(e,t,i,r))return[e,t];let n=[],a=h=>{X0(h.x,h.z,i)&&r.every(d=>er(d,h)>1.08)&&n.push(h)};for(let h of[-1.84,-1.22,0,1.22,1.84])for(let d of[-2.03,-1.23,.71,1.7])a(Et(h,0,d));for(let h of r)if(!(h.z<0))for(let d=0;d<12;d++){let p=2*Math.PI*d/12;a(Et(h.x+1.25*Math.cos(p),0,h.z+1.25*Math.sin(p)))}let s=[e,t,...n],o=new Map([[0,0]]),l=new Map,c=new Set;for(;o.size;){let h=-1,d=1/0;for(let[x,v]of o){let m=v+er(s[x],t);m<d&&(d=m,h=x)}if(h===1){let x=[t];for(;h!==0;)h=l.get(h),x.unshift(s[h]);return x}let p=o.get(h);o.delete(h),c.add(h);for(let x=1;x<s.length;x++){if(c.has(x))continue;let v=p+er(s[h],s[x])+.018;v>=(o.get(x)??1/0)||!q0(s[h],s[x],i,r)||(l.set(x,h),o.set(x,v))}}throw Error("No safe crossing")}function p4(e){let t=[e[0]];for(let a=1;a<e.length-1;a++){let s=e[a],o=Hr(s,e[a-1],.088),l=Hr(s,e[a+1],.088),c=.166;er(o,s)>c&&o.copy(Hr(s,o,c/er(s,o))),er(l,s)>c&&l.copy(Hr(s,l,c/er(s,l)));for(let h=0;h<=4;h++){let d=h/4;t.push(Hr(Hr(o,s,d),Hr(s,l,d),d))}}t.push(e[e.length-1]);let i=0,r=[0];for(let a=1;a<t.length;a++)i+=er(t[a-1],t[a]),r.push(i);function n(a){let s=i*Gt(a),o=1;for(;o<r.length-1&&r[o]<s;)o++;return Hr(t[o-1],t[o],(s-r[o-1])/(r[o]-r[o-1]||1))}return{sample:n,length:i}}function Ud(e,t){return ze((t-e.delay)/e.duration)}function So(e,t){return e.sample(Ud(e,t))}function kd(e,t,i,r){if(i.some(o=>o.z>-.33)&&t.every(o=>e[o].z<-.33)){let o=e.map((h,d)=>t.includes(d)?i[t.indexOf(d)]:h),l=kd(o,t,t.map(h=>e[h]),r),c=Math.max(...[...l.values()].map(h=>h.duration+h.delay));return new Map([...l].map(([h,d])=>[h,{...d,delay:c-d.duration-d.delay,sample:p=>d.sample(1-p)}]))}let n=t.map((o,l)=>({i:o,start:e[o],end:i[l]}));n.sort((o,l)=>(t.length>3?Math.abs(l.end.x)-Math.abs(o.end.x):0)||er(o.start,o.end)-er(l.start,l.end));let a=new Map,s=(o,l)=>{for(let c=0;c<Math.max(o.delay+o.duration,l.delay+l.duration);c+=1/27)if(er(So(o,c),So(l,c))<1.02)return!0;return!1};for(let{i:o,start:l,end:c}of n){let h=e.map((p,x)=>a.has(x)?a.get(x).end:p).filter((p,x)=>x!==o),d=p4(f4(l,c,r,h));d.end=c,d.delay=.105*a.size,d.duration=.53+d.length*.149;for(let p of a.values()){let x=0;for(;s(d,p)&&x++<54;)d.delay+=.095}a.set(o,d)}return a}var m4=e=>Math.max(0,Math.min(1,e)),Si=(e,t,i)=>e+(t-e)*i,hc=e=>{let t=m4(e);return t*t*(3-2*t)*.35+.325*(1-Math.cos(Math.PI*t))};function Z0(e,t,i,r,n,a,s,o){let l=e/t,c=t/i,h=r?.716:l>1.6?.69:.705,d=r?n?.505:.525:t<=490?.481:a===0?.536:.549,p=Math.min(.28,(r?132:85)/t),x=1-Math.min(.305,(r?n?150:168:t<=490?84:n?114:139)/t),v=Math.max(1.73,...s.map(w=>w.height)),m=Math.max(2,...s.map(w=>2*(Math.abs(w.x)+w.radius))),g=Math.max(m/(r?.804:.737),s.length===2?4.71:5.69),u=Math.max(g/l,(v+.14)/Math.min(.41,(x-p)*.69)),y=.365+v*.5,f=(p+x)*.5+(r?.084:.039),_=u*l,M=s.length===2?.085:.06,b=Math.max(6.38,_*.89,u*.62);return{w:e,h:t,ratio:l,scale:i,overhead:c,pitch:h,horizon:d,yaw:o,focusY:y,targetH:u,distance:b,screenFocus:f,shotAngle:M,top:p,bottom:x}}function dc(e,t,i=0,r=0,n=0){let a=e,s=a.overhead*Math.pow(a.targetH/a.overhead,t)/(1+n),o=1-(1-t)**1.44,l=a.distance+(45-a.distance)*(1-t)**1.7,c=Si(a.yaw,a.shotAngle,t),h=Si(a.pitch,.086,t)+.036*Math.sin(Math.PI*t),d=-2.49*o+r;return{pitch:h,angle:c,depth:l,ratio:a.ratio,height:s,blend:t*.92,tx:i,ty:a.focusY*o,tz:d,offset:Si(a.horizon,a.screenFocus,t)}}function Y0(e,t,i){return{yaw:(i?.134:.172)*Math.tanh(3.15*e),tilt:.079*Math.tanh(3.45*t)}}function Nd(e,t,i=!1,r=0,n=!0){let a=e.angle,s=(n?3.02:2.36)*Math.sin(t);e.tx-=s*Math.cos(a),e.tz+=s*Math.sin(a),e.height*=1+(n?i?2.25:1.22:.32)*t*t+.88*r*r;let o=e.pitch;return e.pitch+=r,e.offset-=3.45*(Math.sin(e.pitch)-Math.sin(o))/e.height,e}function wo(e,t,i,r){let n=t-e.tx,a=i-e.ty,s=r-e.tz,o=Math.cos(e.angle),l=Math.sin(e.angle),c=Math.cos(e.pitch),h=Math.sin(e.pitch),d=n*l+s*o,p=a*h+d*c,x=1-e.blend*p/e.depth,v=x*e.height;return{x:.5+(n*o-s*l)/(v*e.ratio),y:e.offset-(a*c-d*h)/v,scale:x}}function K0(e,t){let{tx:i,ty:r,tz:n,angle:a,pitch:s,offset:o,depth:l,ratio:c,height:h,blend:d}=t;e.position.set(i+Math.sin(a)*l*Math.cos(s),r+Math.sin(s)*l,n+Math.cos(a)*l*Math.cos(s)),e.lookAt(i,r,n),e.updateMatrixWorld(),e.left=-c*h*.5,e.right=-e.left,e.top=h*.5,e.bottom=-e.top;let p=.135,x=l+79,v=-d/l,m=1-d,g=1-2*o,u=m-v*p,y=m-v*x,f=-(u+y)/(x-p),_=f*p-u;e.projectionMatrix.set(2/(c*h),0,0,0,0,2/h,g*v,g*m,0,0,f,_,0,0,v,m),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function J0(e,t,i,r,n){let a=Math.max(1.5,Math.min(2.25,1.18+i*.37)),s=.17,o=()=>{for(let l=1;l<=48;l++){let c=l/48,h=s+a*c,d=dc(e,hc(c));for(let p of t){let x=r(p,h),v=n(x.z,x.x),m=wo(d,x.x,v,x.z),g=wo(d,x.x,v+p.height+.065,x.z),u=p.radius/(d.height*d.ratio*g.scale);if(m.y>e.bottom-.009||g.y<e.top+.02||Math.min(g.x,m.x)<.045+u||Math.max(g.x,m.x)>.955-u)return!1}}return!0};for(;s<i&&!o();)s+=.0825;return{delay:s,span:a}}function Q0(e,t,i){let r=i[0],n=i[i.length-1],a=i.length===1,s=t===1,o=e.ratio<.815,l=Math.sign(r.x),c=(r.x+n.x)*.5,h=(r.z+n.z)*.5,d=-l*[.235,.619,.37][t],p=n.x-r.x,x=n.z-r.z,v=!a&&Math.abs(x)>5.39;if(!a)if(Math.abs(p)<1.35)d=-l*(o?v?.484:1.14:1.115);else{let S=Math.atan2(x*Math.sign(p),Math.abs(p));if(o&&v){let T=Math.acos(Math.min(.89,4.22/Math.hypot(p,x)));d=Math.sign(S)*T-S}else d=-Math.max(-.94,Math.min(.94,S))*(o?.51:.84)}let m=a?[.279,.206,.289][t]:o?v?.708:.4:v?.369:.283,g=s?c+l*.09:c,u=s?h-.09:h,y=Math.max(...i.map(S=>S.height)),f=s?1.126:t===0?1.21:1.177,_=(e.top+e.bottom)/2+(o?v?.013:.046:.04),M=Math.hypot(n.x-r.x,n.z-r.z),b=a?5.33:Math.max(6.35,(o&&v?2.34:1.47)*M),w={pitch:m,angle:d,depth:b,ratio:e.ratio,height:1,blend:o&&v?.44:.76,tx:g,ty:f,tz:u,offset:_},E=a?Math.max(3.62/e.ratio,4.72):Math.max(y/.419,4.65);for(let S of i)for(let T of[.09,S.height+.27])for(let C of[-1,1]){let R=Math.max(S.radius,.51),A=wo(w,S.x+R*C*Math.cos(d),T,S.z-R*C*Math.sin(d));E=Math.max(E,Math.abs(A.x-.5)/(o?.405:.383),(A.y-_)/Math.max(.128,e.bottom-_-.022),(_-A.y)/Math.max(.128,_-e.top-.018))}return w.height=E,w.ids=i.map(S=>S.i),w}function e1(e,t){let i=Math.hypot(t.tx-e.tx,t.tz-e.tz);return Math.min(.89,.39+.028*i+.145*Math.abs(e.angle-t.angle)+.16*Math.abs(Math.log(t.height/e.height)))}function Fd(e,t,i){let r=Math.max(0,Math.min(1,i)),n=Math.hypot(t.tx-e.tx,t.tz-e.tz),a=4*r*(1-r)*Math.min(1,n/7.7);return{pitch:Si(e.pitch,t.pitch,r)+.115*a,angle:Si(e.angle,t.angle,r),depth:Si(e.depth,t.depth,r)+1.45*a,ratio:t.ratio,height:e.height*Math.pow(t.height/e.height,r)*(1+.169*a),blend:Si(e.blend,t.blend,r)-.13*a,tx:Si(e.tx,t.tx,r),ty:Si(e.ty,t.ty,r),tz:Si(e.tz,t.tz,r),offset:Si(e.offset,t.offset,r)}}function t1(e,t,i){let r=1-(1-i)**2.03;return{pitch:Si(e.pitch,t.pitch,i),angle:Si(e.angle,t.angle,i),depth:t.depth+(e.depth-t.depth)*(1-i)**1.53,ratio:e.ratio,height:e.height*Math.pow(t.height/e.height,i),blend:Si(e.blend,t.blend,i),tx:Si(e.tx,t.tx,r),ty:Si(e.ty,t.ty,r),tz:Si(e.tz,t.tz,r),offset:Si(e.offset,t.offset,i)}}var g4=[[1185838,7891332,16427688],[332072,479339,4700339],[133148,729414,3691380]];function v4(e,t){let i=g4[t],r={top:{value:new je(i[0])},middle:{value:new je(i[1])},rim:{value:new je(i[2])},time:{value:0},storm:{value:0},slope:{value:.68},power:{value:t===0?1:t===1?0:2}},n=new Mi({side:bi,depthWrite:!1,uniforms:r,vertexShader:`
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
      }`}),a=new Ot(new Vl(61,40,22),n);return a.renderOrder=-100,e.add(a),(s,o,l=0)=>{n.uniforms.time.value=s,n.uniforms.slope.value=o,n.uniforms.storm.value=l}}function x4(e,t){let i=et(e),r=mt(i),n=ni(183),{block:a,roof:s,drum:o}=r,l=t===2;for(let c=0;c<3;c++){let h=(l?[-10.43,-17.95,-28.52]:[-20.53,-25.92,-35.71])[c],d=l?[1.47,4.05,7.76]:[.75,2.72,4.65],p=c===2?1449275:c?1580599:l?1451580:1388868;a(0,-4.6,h,65,4.02,3.04,1513521);for(let x=-27;x<27;){let v=.82+n()*(.745+c*.39),m=h-n()*1.24,g=(.7+n()*.82)*d[c],u=kt(p,.73+n()*.61),y=l&&c>0&&n()>.53,f=1/(1+c*.2);if(a(x,-.69,m,v,g+.63,v*.78,u),l){a(x,g-.17,m,v*1.03,.127,v*.83,3752025);let M=y?g*.29:.24+n()*.42;if(a(x,g-.05,m,v*.71,M,v*.62,u),y){a(x,g+M-.08,m,v*.45,.47,v*.36,u),o(x,g+M+.35,m,.068,.86,5067623,5,.019),o(x,g+M+1.2,m,.052,.067,16738871,6,.03,!0);for(let b of[-1,1])a(x+b*v*.296,g-.01,m+v*.316,.04,M*.91,.036,16749906,0,!0)}}else s(x,g-.09,m,v+.11,.47,v*.85,v*.53,.091,2183786),c&&n()>.51&&o(x,g+.23,m,.19,.8,2314857,6,0);let _=Math.max(1,Math.floor(g/.39));for(let M of[0,1,-1]){if(!c&&M)continue;let b=(w,E,S,T,C,R,A=!1)=>{let L=M?x+M*(v*.501+S):x+w,D=M?m+w*.78:m+v*.391+S;a(L,E,D,M?.035:T,C,M?T*.74:.038,R,0,A)};for(let w=-1;w<=1;w++){let E=w*v*.255;b(E,.03,.015,v*.18,g-.18,989486);for(let S=0;S<_;S++)n()<(l?.62:.4)||b(E,.076+S*(g-.15)/_,.045,l?.099:.133,l?.088:.172,l&&n()>.23?7978205:n()>.33?16492650:16767620,!0);y&&w&&b(E+.126*v,.06,.032,.033,g-.2,7360595)}}x+=v+.12+n()*.42}}r.flush(!1),i.traverse(c=>{c.isMesh&&(c.material=c.material.clone(),c.material.fog=!1,c.material.isMeshBasicMaterial&&c.material.color.set(l?7508924:13411211))})}function i1(e,t,i){let r=et(e),n=v4(r,t);return t>0&&x4(r,t),n}function r1(e){let t=et(e.body,0,.736,.52);e.body.userData.seat=e.i,t.name="quest-map";let i=mt(t);i.block(0,-.203,0,.856,.418,.035,16764803);for(let l of[-.348,-.18,.064,.2]){let c=l<0?.073:-.15;i.tri([[l,c,.02],[l+.07,c+.103,.023],[l+.156,c,.026]],l>0?5011022:10384462)}i.block(.327,.089,.056,.052,.035,.023,11351600);for(let l of[-1,1])i.drum(l*.429,-.247,0,.041,.506,16767889,9),i.drum(l*.429,-.192,0,.046,.034,9517097,9),i.drum(l*.429,.168,0,.046,.034,9517097,9),i.block(0,.172*l,.024,.8,.012,.013,11430972);for(let l=0;l<11;l++){let c=-.35+l*.067,h=.074*Math.sin(l*.91);i.block(c,h,.034,.042,.024,.014,8861995)}i.block(.31,.012,.03,.075,.081,.025,6505536);for(let l of[-1,1])i.block(.31+.039*l,.07,.03,.034,.074,.034,6898232);i.flush(!1);let r=et(e.body);r.name="quest-torch";let n=mt(r);n.drum(0,-.165,0,.034,.63,6897706,8),n.drum(0,.22,0,.05,.041,14921045,8),n.drum(0,.34,0,.096,.116,11036990,8,.133),n.drum(0,.431,0,.124,.03,16764519,8,.166),n.flush(!1);let a=et(r,0,.46,0),s=mt(a);s.drum(0,0,0,.113,.122,16751650,6,.142,!0),s.drum(0,.122,0,.14,.233,16760115,6,.024,!0),s.drum(.014,.04,.074,.078,.217,16774576,6,.009,!0),s.flush(!1);let o=Xt(a,0,.17,0,1.64,16753717,.66);for(let l of[t,r])for(let c of l.children)c.isMesh&&(c.userData.beamBlocker=!0);return t.visible=r.visible=!1,(l,c,h,d,p,x)=>{let v=h===Math.floor((d-1)*.5);if(t.visible=c>.01&&v,r.visible=c>.01&&!v&&(h===0||h===d-1),!r.visible&&!t.visible)return;let m=h<d/2?-1:1,g=v?[e.left,e.right]:[m<0?e.left:e.right];for(let u of g)u.rotation.z=ct(u.rotation.z,v?0:m*(.65+x*.1),c),u.rotation.x=ct(u.rotation.x,-1.32-x*.18+p*.69,c);e.head.rotation.x+=c*(.14+p*.17-x*.17),v?(t.scale.setScalar(c),t.rotation.x=-.22+.018*Math.cos(l*1.4)-p*.23,t.position.y=.64+.077*x-.194*p):(r.position.set(m*(.61+.038*x),.749+x*.06-.206*p,.34-.101*p),r.rotation.z=-m*(.195+.263*p),r.scale.setScalar(c),a.scale.y=(.91+.107*Math.cos(l*11.25+h))*(1-p),a.visible=p<.985,a.rotation.z=.109*Math.sin(l*5.53+h),o.material.opacity=(.73+.067*Math.cos(l*8.8))*(1-p))}}function _4(e,{period:t,offset:i,on:r,dusk:n,idle:a}){let s=(e+i)%t;return a+(1-a)*ze(s/n)*(1-ze((s-r)/n))}function zd(e,t){let i=et(e),r=mt(i),n=[],a=ni(t);function s(l,c,h,d,p,x,v,m=0,g=!1){let u=10.7+a()*12.5,y={period:u,offset:a()*u,on:u*(.57+a()*.25),dusk:.78+a()*.85,idle:g?1:.009+a()*.016,last:-1};n.push(y),r.block(l,c,h,d,p,x,v,m,!0)}function o(){r.flush(!1);let l=i.children[0].geometry.getAttribute("color"),c=l.array.slice(),h=c.length/n.length;return d=>{let p=!1;for(let x=0;x<n.length;x++){let v=n[x],m=_4(d,v);if(Math.abs(v.last-m)<.0016)continue;let g=h*x;for(let u=g;u<g+h;u+=3)l.array[u]=.0028+c[u]*m,l.array[u+1]=.0051+c[u+1]*m,l.array[u+2]=.016+c[u+2]*m;p=!0,v.last=m}p&&(l.needsUpdate=!0)}}return{add:s,finish:o}}var o1=11098935,Ai=15181137,y4=1658214,b4=2329479,M4=16755782,wr=14333829,vs=1581369,n1=[12876883,13471837,10506832,12230789,9987429,13204575,13282705];function a1(e,t,i,r,n,a,s,o,l=0){let{block:c,roof:h,drum:d}=e;c(i,r,n,a,s,a*.69,o);let p=n+a*.345;c(i,r+s-.28,n,a+.13,.11,a*.69+.1,wr),c(i,r+s-.15,n,a+.21,.18,a*.69+.23,vs),h(i,r+s,n,a+.32,.64,a*.69+.29,a*.61,.13,l%3===0?b4:8404786),c(i,r+s+.59,n,a*.65,.11,.16,Ai);let x=Math.max(2,Math.floor(a/.62)),v=a/x,m=Math.max(1,Math.floor((s-.16)/1.03));for(let g=0;g<m;g++){let u=r+.31+(s-.15)*g/m;for(let y=0;y<x;y++){let f=i-a*.5+(y+.5)*v;c(f,u,p+.018,v*.57,.62,.056,vs),(g+2*y+l)%5!==0&&(t.add(f,u+.045,p+.052,v*.4,.51,.034,(y+g)%2===0?16758619:16765828,0,g===0&&y===1),c(f,u,p+.082,.032,.61,.025,5451561)),c(f,u-.093,p+.084,v*.72,.12,.14,wr),y%2&&g===m-1&&ms(e,f,u+.46,p+.06,v*.235,.06,.1,wr,7)}}l%2&&c(i+a*.32,r+s+.12,n,.33,.73,.42,10376249)}function S4(e,t,i,r){let{block:n,drum:a,beam:s}=t,o=1.2,l=-7.78,c=(v,m,g,u)=>{a(v,m,g,u*.92,.93*u,14396787,16),a(v,m+u*.91,g,u*1.03,.13,Ai,16);let y=[[0,1],[.23,.98],[.54,.81],[.73,.55],[.89,.18]];for(let f=0;f<y.length-1;f++){let[_,M]=y[f],[b,w]=y[f+1];a(v,m+u+.06+_*u,g,M*u,(b-_)*u,2128773,16,w*u);for(let E=0;E<16;E+=2){let S=(T,C)=>[v+Math.cos(Lt*E/16)*u*C,m+u+.065+T*u,g+Math.sin(Lt*E/16)*u*C];s(S(_,M),S(b,w),.023,14987367)}}a(v,m+1.88*u,g,.175*u,.21,Ai,8,.1*u),a(v,m+1.96*u,g,.061,.39,Ai,6,.02);for(let f=0;f<12;f++){let _=f*Lt/12,M=u*.92*Math.sin(_),b=u*.92*Math.cos(_);n(v+M,m+.16,g+b,u*.16,u*.46,.042,16761449,_,!0)}};n(o,.24,l,5.2,2.63,3.25,14855538),n(o,2.79,l,5.38,.21,3.47,Ai);for(let v=-3;v<=3;v++){let m=o+v*.712;n(m,.36,l+1.65,.53,1.94,.11,2701132),i.add(m,.56,l+1.72,.287,1.38,.08,v%2?16758886:16765580,0,v===0),n(m,1.41,l+1.772,.295,.04,.02,7817290),n(m+.32,.32,l+1.87,.112,2.24,.25,16179106),ms(t,m,2.08,l+1.79,.268,.074,.28,wr,9)}c(o,2.96,l,1.6),c(o-1.99,2.91,l-.06,.777),c(o+1.92,2.91,l-.09,.769);let h=-2.66,d=-7.65;n(h,.21,d,1.51,5.42,1.59,11298129);for(let v of[-1,1])n(h+v*.69,.32,d+.79,.17,4.43,.16,wr);for(let v=0;v<4;v++)n(h,.98+v*.78,d+.8,.24,.49,.063,vs),i.add(h,.99+v*.78,d+.84,.108,.43,.024,M4,0,v===3);n(h,4.33,d,1.7,.21,1.73,wr),n(h,4.54,d,1.51,1.17,1.69,y4);for(let v of[-1,1])for(let m=-1;m<2;m++)n(h+m*.61,4.58,d+v*.79,.116,1.17,.162,wr);n(h,5.61,d,1.66,.16,1.85,wr),t.roof(h,5.77,d,2.04,1.52,2.15,.087,.087,1143413),a(h,7.26,d,.035,.44,Ai,6);let p=et(e,h,5.5,d+.7),x=mt(p);x.drum(0,-.58,0,.298,.115,Ai,12,.28),x.drum(0,-.48,0,.267,.39,16760152,12,.135),x.drum(0,-.65,0,.075,.12,16764261,6),x.flush(),r.push((v,m)=>p.rotation.z=Math.sin(v*9)*m*.46)}function s1(e,t,i=!1){let{block:r}=e,n=i?11569775:14199160,a=i?.42:.13,s=i?10:7;for(let o=-s;o<=s;o++){let l=o*.215,c=a+Math.cos(o*Rt/(s*2+1))*(i?.522:.33);r(l,c-.34,t,.226,.34,1.32,kt(n,o%2?.96:.89));for(let h of[-1,1])r(l,c-.09,t+h*.6,.223,.146,.225,wr),!(!i&&Math.abs(o)>5)&&(o%2||r(l,c+.053,t+h*.6,.112,.33,.097,12290907),r(l,c+.367,t+h*.6,.217,.093,.155,Ai))}}function w4(e,t){let i=et(e,-.15,-.47,4.71),r=mt(i);for(let n=-8;n<=8;n++){let a=Math.abs(n)/8,s=Math.sin(n*.31)*.09;r.block(s,.11*a,0+n*.201,.87-.61*a*a,.19+.18*a**4,.21,vs);for(let o of[-1,1])r.block(s+o*(.397-.298*a*a),.19+.11*a+.18*a**4,n*.201,.07,.097,.205,Ai)}r.block(0,.26,0,.62,.099,.6,10237760),r.beam([-.24,.28,-.5],[.33,1,-.5],.039,Ai),r.beam([.34,1,-.5],[.36,-.19,1],.034,o1),r.beam([.05,.24,1.58],[.18,.83,1.71],.046,Ai),r.beam([.05,.24,-1.58],[-.18,.92,-1.71],.052,Ai),Vn(i,r,0,.32,-.89,.53,16762218,!0),r.flush(),t.push(n=>{i.rotation.y=.143+Math.cos(n*.29)*.074,i.rotation.z=.044*Math.sin(n*.89),i.position.y=-.53+.046*Math.sin(n*1.43),i.position.z=4.81+.37*Math.cos(n*.41)})}function T4(e,t,i,r,n,a){let s=[14189366,2918301,10046557,3507828,9716298,2396297,13994056,5596067][a],o=et(e,i,.124,r-.47);o.rotation.y=-n*.87;let l=mt(o);l.block(0,.03,-.27,1.76,2.01,.56,9326903),l.block(0,.14,.04,1.54,1.71,.06,5713206),l.block(0,.49,.074,1.45,1.17,.039,16758602,0,!0);for(let p=-2;p<=2;p++)l.block(.263*p,.39,.124,.055,1.39,.079,vs);for(let p=0;p<4;p++)l.block(0,.41+.29*p,.113,1.44,.043,.07,o1);for(let p of[-1,1])l.block(p*.83,.04,.12,.117,1.97,.18,5647409);l.block(0,.18,.29,1.84,.54,.59,7026480),l.block(0,.67,.36,1.96,.11,.72,wr);for(let p=-3;p<=3;p++){let x=p%2?s:16764816;l.block(p*.296,1.91,.28,.296,.086,1.33,x,[.34,0,0]),l.block(p*.296,1.54,.89,.298,.25,.093,x),l.stone(p*.22,.87,.42,.125,.128,.13,15897385,p)}for(let p of[-1,0,1]){let x=p*.426;a%4===1?(l.block(x,.75,.51,.379,.118,.34,9521220),l.block(x,.875,.52,.334,.129,.31,15978644),l.block(x,.998,.5,.355,.09,.355,3552333)):a%4===2?(l.drum(x,.789,.417,.14,.209,10044458,6,.172),l.stone(x,.971,.4,.153,.21,.141,4626798,p),l.stone(x+.055,1.087,.415,.075,.111,.091,15716699,p)):a%4===3&&(l.block(x,.792,.411,.272,.31,.25,11826492),l.block(x,.8,.54,.055,.31,.019,16765044))}l.flush();let c=et(o,0,1.81,.178),h=mt(c);for(let p=0;p<9;p++)h.block(0,-.121*(p+1),0,1.51,.108,.053,p%2?9064505:5779770);for(let p of[-1,1])h.block(p*.54,-1.04,.067,.09,.97,.08,Ai);h.block(0,-.68,.08,1.54,.113,.08,15381094),h.block(0,-.69,.159,.221,.266,.06,15313987),h.block(0,-.685,.194,.071,.115,.023,4993076),h.flush(!1);let d=Xt(o,0,1.22,.39,2.6,16757592,.46);return p=>{c.scale.y=Math.max(.011,p),d.material.opacity=.44*(1-p)}}function l1(e,t,i){let r=mt(e),n=ni(293),a=[],s=ps(e,405575,1277569,16759371,-.54,-14,!1,!0),o=t?4.77:6.74,{block:l,beam:c}=r,h=et(e,0,.135,-1.03);h.scale.set(1,.61,.766);let d=mt(h),p=zd(h,248),x=zd(e,895);S4(h,d,p,a);for(let m of[-1,1]){for(let y=0;y<7;y++){let f=m*(4.56+y*2.31),_=-7.44-n()*1.27;a1(d,p,f,.21,_,2.26,1.94+n()*2.82,n1[(y+(m>0?1:3))%7],y+3)}d.block(m*9,-1,-7.38,18,1.22,3.8,5388106);for(let y=0;y<23;y++)d.block(m*(.4+y*.81),-.49,-5.45,.79,.75,.31,y%2?7889240:9990753),y%3===0&&Vn(h,d,m*(.4+y*.81),.24,-5.45,.72,16757581);for(let y=0;y<10;y++){let f=m*(o+1.55+.23*Math.sin(y)),_=-4.58+y*2.19,M=2+n()*.54;a1(r,x,f,.09,_,M,1.88+n()*2.06,n1[(y+(m>0?5:2))%7],y+2)}let g=1.135,u=o+1.55;l(m*(g+u)*.5,-1.3,4.33,u-g,1.38,17.6,7689050);for(let y=0;y<36;y++){let f=-4.17+y*.495,_=m*1.23;l(_,-.36,f,.23,.54,.495,y%2?wr:12423788);for(let M=0;M<9;M++){let b=1.67+.6*M;if(b>u-.25)continue;let w=b<o-.32;l(b*m,.074,f,.598,.052,.49,kt(w?4351095:6569289,.75+.39*n())),M===0&&l(b*m,.129,f,.058,.01,.49,12682825),M===4&&y%2===0&&l(b*m,.13,f,.12,.01,.12,13474402,.78)}y%6===1&&(r.drum(_,-.81,f,.086,1.21,vs,8),r.drum(_,.31,f,.1,.083,Ai,8))}}a.push(p.finish(),x.finish()),d.flush(),s1(r,-3.82,!0),s1(r,i.length<7?2.24:1.42),w4(e,a);for(let m of[-1,1]){for(let g=0;g<4;g++){let u=m*(4.78+g*2.26);Xt(e,u,1.08,-5.52,2.9,16756810,.45)}for(let g=0;g<13;g++){let u=m*(o+.2),y=-3.2+g*1.13;r.drum(u,.12,y,.24,.34,11362120,7,.29);for(let f=0;f<5;f++)r.stone(u+(n()-.5)*.54,.54+n()*.29,y+(n()-.5)*.52,.22,.24,.18,f%2?5150310:3636572,f)}}let v=i.map(({x:m,z:g,side:u},y)=>{let f=u*(t?4.42:5.98),_=T4(e,r,f,g,u,y);ai(e,f-u*.95,.161,g,3.1,2.71,16750142,.55);let M=m-u*(t?.79:1.18),b=g-.51,w=et(e,M,.11,b),E=mt(w);E.drum(0,0,0,.055,1.51,4271153,6),E.beam([0,1.51,0],[-u*.41,1.51,0],.041,Ai),E.flush(!1);let S=et(w,-u*.31,1.5,0),T=mt(S);T.drum(0,-.623,0,.165,.082,8474928,8),T.drum(0,-.546,0,.194,.331,y%2?16760153:16750918,8,.2,!0),T.drum(0,-.212,0,.16,.055,Ai,8),T.drum(0,-.16,0,.026,.16,Ai);for(let k=0;k<3;k++)T.drum(0,-.51+k*.124,0,.202,.018,13327134,8);T.drum(0,-.695,0,.032,.098,9317422,6),T.flush();let C=Xt(S,0,-.36,.15,1.99,16756808,.42),R=ai(e,m,.155,g,3.28,3.82,16695139,.11),A=Xt(e,m,.78,g,2.72,7798753,0),L=0,D=.24;return(k,O)=>{let I=O.focus===y&&O.state==="speak",F=O.gone.has(y),V=F&&O.history.includes(y),G=O.active===y&&["caught","miss"].includes(O.state),J=O.still||O.snapLights,_e=I?.68+(J?0:.26*(1-ze(O.age/1.3))):0;L=J?_e:ct(L,_e,1-Math.exp(-(I?32:12)*O.dt));let ie=F?.05:O.spoken.has(y)?.42:.24;D=J?ie:ct(D,ie,1-Math.exp(-6*O.dt));let $=L,Q=O.subjects.length&&!O.subjects.includes(y)?ze((O.shot-.17)/.55):0;w.position.y=.11-Q*1.89,S.rotation.z=.112*Math.sin(k*1.8+1.1*y),C.material.opacity=Math.min(1,D+$+(F?0:.07*Math.sin(k*2+y))),C.scale.setScalar(1.5+$*1.9),R.material.opacity=F?.09:.12+$,A.material.opacity=$*.44,_(V?G?ze((O.age-(O.fixed?.23:1.51))/.42):1:0)}});for(let m=0;m<19;m++){let g=m/18,u=(m+1)/18,y=E=>[(E-.5)*14,2.26+5.34*(E-.5)**2,-4.72-.2*Math.cos(E*Lt)];if(r.beam(y(g),y(u),.017,3680056),m%2!==1)continue;let[f,_,M]=y(g),b=et(e,f,_,M),w=mt(b);Vn(b,w,0,-.49,0,.76,16757590,!1),w.flush(!1),a.push(E=>b.rotation.z=.133*Math.sin(E*1.59+m))}return r.flush(),{floor:()=>.149,step(m,g){s(m,0,g),a.forEach(u=>u(m,g.state==="speak"?1-ze(g.age):0)),v.forEach(u=>u(m,g))}}}var fc=[6.08,26.76,52.55,75.22,96.15];function E4(e,t=!1){if(t)return{power:0,rumble:-1};let i=Math.floor(e/119),r=e-i*119,n=fc.length-1;for(;n>=0&&fc[n]>r;)n--;if(n<0)return{power:0,rumble:-1};let a=r-fc[n],s=i*fc.length+n;return{power:a>=1.37?0:ze(a/.17)*(1-ze((a-.17)/1.2))**2,age:a,event:s,rumble:a>.83&&a<1.58?s:-1}}function A4(e){let t=ni(1204),i=[0,1,2].map(r=>{let n=[],a=(h,d,p,x,v)=>{let m=[[h,d,p]];for(let g=0;g<x;g++){let u=m[m.length-1];m.push([u[0]+(t()-.5)*v+.097,u[1]-.27-.36*t(),u[2]+t()*.072]),n.push(...u,...m[m.length-1])}return m},s=a(0,8,0,16,1.22);for(let h of[4,8,11])a(...s[h],4,1.54);let o=new ri;o.setAttribute("position",new Vt(n,3));let l=new Bl({color:12970751,transparent:!0,opacity:0,depthWrite:!1,blending:Dr,fog:!1}),c=new cd(o,l);return c.position.set([1.73,-3.76,.06][r],.05,-9.07),e.add(c),c});return r=>{i.forEach((n,a)=>{n.visible=r.power>.01&&r.event%3===a,n.visible&&(n.material.opacity=r.power*.84*(1-ze((r.age-.23)/.35)))})}}function C4(e,t,i,r,n,a){let l=[],c=[],h=[],d=et(e,t,r,i),p=new je(15058069),x=new je(n),v=new ri;for(let u=0;u<=5;u++)for(let y=0;y<=11;y++){let f=y/11,_=u/5;l.push(0,0,0);let M=y<1||y===3||y===4&&u===2?p:x;if(c.push(M.r,M.g,M.b),y&&u){let b=u*12+y,w=b-1,E=w-11-1,S=E+1;h.push(b,w,E,b,E,S)}}v.setIndex(h);let m=new Vt(l,3);m.setUsage(un),v.setAttribute("position",m),v.setAttribute("color",new Vt(c,3));let g=new Ot(v,new po({side:ui,vertexColors:!0,flatShading:!0}));return g.frustumCulled=!1,d.add(g),u=>{let y=.54+.22*Math.sin(.93*u+a)+.19*Math.sin(1.85*u-.4*a);for(let f=0;f<=5;f++)for(let _=0;_<=11;_++){let M=_/11,b=f/5,w=1.47-.32*Math.sin(Math.PI*b),E=6.9*M-4.9*u+.33*b+a+.86*Math.sin(1.1*u);m.setXYZ(f*12+_,-M*(w-.079*Math.sin(E)-.04*b),-.633*b-.23*M*(.98-y)+M*.066*Math.cos(E),M*(.07+Math.sin(E)*.23+y*Math.cos(E*1.42)*.049))}m.needsUpdate=!0,v.computeVertexNormals()}}function c1(e,t,i){let r=[];for(let n of[-1,1]){let a=n*(i+1.04),s=-4.16+(n>0?.26:.05),o=n>0?2.72:2.51;t.drum(a,.14,s,.101,.29,1057075,8),t.drum(a,.41,s,.032,o-.29,11637090,7,.023),t.drum(a,o+.08,s,.063,.096,16767866,7,.039,!0),r.push(C4(e,a,s,o,n>0?14242109:13519422,n*3.66))}return n=>r.forEach(a=>a(n))}function R4(e,t){let i=ni(1326),r=t?910:1420,n=t?19:33,a=Array.from({length:r},()=>[(i()-.5)*n,i()*26-12.26,i()*13.4,8.1+3.7*i(),.082+i()*.257,i()]),s=new ri,o=new ii(new Float32Array(r*6),3).setUsage(un);s.setAttribute("position",o);let l=[];for(let d of a){let p=.11+.69*d[5];l.push(p*.31,p*.49,p*.7,p*.07,p*.11,p*.19)}s.setAttribute("color",new Vt(l,3));let c=new Bl({vertexColors:!0,transparent:!0,opacity:.54,blending:Dr,fog:!1,depthWrite:!1}),h=new cd(s,c);return h.frustumCulled=!1,h.renderOrder=5,e.add(h),(d,p,x)=>{if(h.visible=!p.still,!h.visible)return;let v=.24+.063*Math.sin(d*.91)+.031*Math.cos(d*.43);for(let m=0;m<r;m++){let[g,u,y,f,_]=a[m],M=(y+d*f)%13.4,b=12.64-M,w=g-v*(M-7),E=u+M*.047;o.setXYZ(m*2,w,b,E),o.setXYZ(m*2+1,w+v*_,b+_,E-.047*_)}o.needsUpdate=!0,c.opacity=(.53+x.power*.14)*(1-.34*p.shot)}}function u1(e,t){let i=R4(e,t),r=A4(e),n=null,a=-1;return(s,o)=>{n===null&&(n=s);let l=E4(s-n,o.still);return i(s,o,l),r(l),l.rumble>=0&&l.rumble!==a&&(a=l.rumble,o.onThunder?.()),l.power}}var Pi=1515573,da=3359573,mc=9978426,pn=13469516;var xs=16762216,h1=12749918,f1=.001,p1=.156,gc=f1+p1,Bd=1.27,Hd=-4.65,m1=.36,g1=47,Vd=.177;function L4(e,t,i,r,n){let a=i*r,s=a+i*1.09,o=Vn(e,t,s,gc,n,.87,xs,!0,!0),l=ai(e,o.position.x,gc+.006,o.position.z,3.18,3.18,16756050,.43),c={left:Math.max(-.5,(a-Bd-s)/l.scale.x),right:Math.min(.5,(a+Bd-s)/l.scale.x),low:Math.max(-.5,(n-Hd-(g1-1)*m1-Vd)/l.scale.y),high:Math.min(.5,(n-Hd+Vd)/l.scale.y)},h=l.geometry=l.geometry.clone(),{position:d,uv:p}=h.attributes;for(let x=0;x<d.count;x++){let v=d.getX(x)<0?c.left:c.right,m=d.getY(x)<0?c.low:c.high;d.setXY(x,v,m),p.setXY(x,v+.5,m+.5)}l.userData.deckClip=c}function d1(e,t,i,r=1){let{beam:n,block:a}=e;for(let o of[-1,1]){let l=t+1.06*o;n([l,.27,i],[t+.31*o,3.05,i],.14,12278070,!1,!0),n([l,.27,i-.7],[t+.31*o,3.05,i-.7],.14,12278070,!1,!0),n([t-.9,.8,i],[t+.42,2.64,i],.055,da)}a(t,3,i-.36,1.95,.18,1.46,Pi),a(t-.64*r,3.18,i-.41,.61,.74,1.1,10240303),a(t-.64*r,3.37,i+.17,.37,.35,.05,16758602,0,!0);let s=(o,l=0)=>[t+r*(o*5.41-.62),3.38+o*2.4+l,i];for(let o of[0,.36])n(s(0,o),s(1,o),.071,pn,!1,!0);for(let o=0;o<11;o++)n(s(o/11,o%2?.36:0),s((o+1)/11,o%2?0:.36),.046,mc);n(s(.08,.33),[t,5.6,i],.091,mc),n([t,5.6,i],s(.9,.38),.018,Pi),n(s(.98,.25),[t+r*4.68,4.1,i],.018,Pi),a(t+r*4.68,3.86,i,.19,.27,.16,pn)}function I4(e,t){let{drum:n,block:a,beam:s}=t;n(-1.18,0,-6.23,1.7,.36,da,14),n(-1.18,.36,-6.23,1.32,.52,7693157,12,1.22);for(let v=0;v<4;v++){let m=1.13-v*.102;n(-1.18,.88+v*.86,-6.23,m,.86,v%2?11877171:13686483,14,m-.1);let g=.91+v*.86;for(let u of[.05,1.28,-1.27]){let y=-1.18+m*Math.sin(u),f=-6.23+m*Math.cos(u);a(y,g+.18,f,.18,.45,.064,Pi,u),a(y+.04*Math.sin(u),g+.23,f+.04*Math.cos(u),.095,.31,.03,xs,u,!0)}}n(-1.18,4.32,-6.23,.77,.26,Pi,14,1.27),n(-1.18,4.58,-6.23,1.27,.09,14787412,14),n(-1.18,4.67,-6.23,.768,.89,15308343,16,.768,!0);for(let v=0;v<14;v++){let m=Lt*v/14,g=Lt*(v+1)/14,u=(y,f,_)=>[-1.18+_*Math.sin(y),f,-6.23+_*Math.cos(y)];s(u(m,4.88,1.13),u(g,4.88,1.13),.018,Pi),s(u(m,4.64,1.13),u(m,4.88,1.13),.023,Pi),v%2||s(u(m,4.68,.79),u(m,5.63,.79),.063,Pi)}n(-1.18,5.55,-6.23,1.06,.16,Pi,14),n(-1.18,5.71,-6.23,1.07,.82,mc,14,.16),n(-1.18,6.48,-6.23,.091,.4,pn,7,.03);let o=et(e,-1.18,5.135,-6.23),l=et(o,0,0,.969),c=mt(l);c.block(0,-.247,-.085,.644,.49,.335,da),c.block(0,-.216,.094,.526,.43,.047,pn),c.block(0,-.164,.13,.432,.328,.029,16775116,0,!0),c.flush(!1);let h=et(l,0,0,.15),d=Xt(h,0,0,.017,3.83,16767124,.96),p=Et(),x=Et();return{source:p,halo:d,aim(v){e.worldToLocal(x.copy(v)),o.rotation.y=Math.atan2(x.x- -1.18,x.z- -6.23);let m=Math.hypot(x.x- -1.18,x.z- -6.23)-l.position.z;return l.rotation.x=Math.atan2(o.position.y-x.y,m),h.getWorldPosition(p),p}}}function Od(e,t,i,r,n,a){let{block:s,roof:o,beam:l}=e;s(t,0,i,r,n,2.75,a);for(let c=-2;c<=2;c++){let h=t+c*.17*r;s(h,.09,i+1.38,.058,n*.91,.096,7943983),s(h+.03,n+.03,i+.84,.039,.47,1.35,5465210,[.53,0,0])}s(t,.24,i+1.53,r+.12,.16,.17,7816515),s(t,.15,i+1.38,r+.07,.27,.14,da),s(t,n-.2,i,r+.05,.21,2.83,Pi);for(let c=0;c<5;c++){let h=t+(c-2)*r*.19;s(h,.59,i+1.422,r*.138,n-.97,.094,Pi),c%3!==0&&(s(h,.73,i+1.478,r*.094,n-1.24,.039,xs,0,!0),s(h,n*.52,i+1.517,r*.097,.082,.037,da))}o(t,n,i,r+.31,.85,3.19,r+.29,.21,3621979),s(t,n+.81,i,r+.43,.12,.26,pn);for(let c=0;c<8;c++){let h=t+r*(c-3.5)/8;l([h,n,i+1.59],[h,n+.83,i+.11],.026,da)}s(t+.23*r,n+.39,i-.2,.36,.94,.41,6895928)}function P4(e,t,i){let r=et(e,t,-.61,i),n=mt(r);for(let a=-7;a<=7;a++){let s=Math.abs(a)/7,o=1.59-s**3*.89;n.block(0,0,.296*a,o,.43+.28*s,.302,Pi),n.block(0,.4+.28*s,.296*a,o,.12,.304,11817520),n.block(0,.52+.28*s,.296*a,o,.07,.304,13276506)}return n.block(0,.54,0,1.23,.76,1.46,8933444),n.block(0,.87,0,1.25,.31,1.48,xs,0,!0),n.block(0,1.19,0,1.43,.17,1.71,da),n.block(.12,1.35,-.18,.43,.45,.47,11875636),n.beam([0,.64,1.06],[0,2.3,1.06],.039,13737570),n.beam([0,2.21,1.08],[0,.79,-1.83],.014,Pi),Vn(r,n,0,1.95,1.08,.44,xs,!1),n.flush(),a=>{r.rotation.y=-.46+Math.cos(a*.32)*.046,r.rotation.z=Math.sin(a*1.42)*.043,r.position.y=-.62+.049*Math.sin(a*1.84)}}function pc(e,t,i,r,n){e.block(t,i,r,n,n,n,10048306);for(let a of[-1,1])e.block(t+a*n*.41,i,r+n*.52,.081,n,.07,13079383),e.block(t,i+n*(.5+.39*a),r+n*.52,n,.089,.07,13603412);e.beam([t-n*.34,i+.07,r+n*.54],[t+n*.34,i+n-.07,r+n*.54],.071,15510883,!1,!0);for(let a=-1;a<2;a++)e.block(t+a*n*.33,i+n,r,n*.302,.023,n*.98,11892040)}function D4(e,t){let i=rc(.115,1.12,.44,.92),r=Et(0,1,0),n=Et();return e.add(i),(a,s,o)=>{n.subVectors(t,a),i.scale.y=n.length()+o,i.quaternion.setFromUnitVectors(r,n.normalize()),i.position.copy(t).addScaledVector(n,-i.scale.y*.5),i.material.uniforms.power.value=s,i.visible=s>.001}}function v1(e,t,i){let r=ni(901),n=mt(e),a=ps(e,464171,2711685,16756582,-.56,-13.5,!0),s=u1(e,t),o=t?2.89:4.69,{beam:l,block:c,drum:h}=n,d=et(e),p=mt(d),x=c1(d,p,o);p.flush(),d.traverse(Hn),c(0,-1,-6.8,36,1.15,4.44,1976634),c(0,.09,-6.8,36,.18,4.56,3293261);for(let E=0;E<45;E++)c(E*.8-17.6,0,-4.52,.49,.23,.18,E%2?pn:Pi);let v=et(e,0,.08,-1.91);v.scale.set(1,.798,.652);let m=mt(v),g=I4(v,m);Od(m,1.96,-6.78,3.78,1.99,mc),Od(m,-5.51,-6.86,4.44,2.25,6374231),Od(m,10.08,-7.47,4.8,1.75,5325139),d1(m,6,-6.46,-1),d1(m,-9.36,-6.4,1);for(let E=-7;E<=7;E++){let S=E*1.77;E%3===0&&Vn(v,m,S,(.27-v.position.y)/v.scale.y,-4.69,.81,16763494,!0,!0),Math.abs(E)>3&&(pc(m,S,.269,-5.05,.81),E%3===0&&pc(m,S,1.08,-5.05,.71))}m.flush();let u=[];for(let E of[-1,1]){c(E*o,-.254,3.62,2.47,.29,16.95,4074293);for(let S=0;S<g1;S++){let T=Hd+m1*S;c(E*o,f1,T,2*Bd,p1,Vd*2,kt(S%2?7164512:8610134,.82+r()*.24));for(let C of[-1,1]){let R=E*o+C*1.11;c(R,.156,T,.028,.011,.041,pn),S%5===1&&(h(R,-.9,T,.128,1.51,4730422,9),h(R,.44,T,.142,.097,12552791,9),h(R,.56,T,.133,.06,13146986,9))}if(S%5===1&&S<46){let C=E*(o+1.11),R=.459,A=[C,R-.26,T+.9];l([C,R,T],A,.029,h1),l(A,[C,R,T+1.8],.029,h1)}}for(let S=0;S<7;S++){let T=E*(o+1.62+r()*.45),C=1.4*S-1.45;S===3||S===4||(c(T,-.34,C,1.44,.46,1.35,7818040),pc(n,T,.13,C,.88),S===2&&pc(n,T,1.04,C,.64))}for(let S of[-3.7,3.32,9.31])L4(e,n,E,o,S);t||u.push(P4(e,8.9*E,2.25+E*1.3))}for(let E of[-2.79,9.37]){c(0,-.315,E,o*2,.36,1.48,5388354);let S=2*o-2.61,T=Math.round(S/.36);for(let C=0;C<T;C++)c((C-(T-1)/2)*S/T,.041,E,S/T-.009,.117,1.52,C%2?7492966:5588054);for(let C of[-1,1])for(let R=0;R<10;R++){let A=(R-4.5)*S/10;c(A,.167,E+C*.69,S/10,.048,.1,R%2?15643481:3880768)}}let y=i.map(E=>{let S=E.x-.89*E.side,T=E.z+.22;n.block(S,.16,T,.169,.24,.28,Pi);let C=et(e,S,.4,T),R=mt(C);return R.block(0,0,0,.14,.16,.24,xs,0,!0),R.flush(!1),Xt(C,0,.08,0,1.16,16763248,.5)});n.flush();let f=Et(0,.38,1),_=D4(e,g.source),M=Xt(e,0,0,0,1.25,16762734,.17),b=ai(e,0,gc+.007,0,2.38,2.38,16764549,0),w=0;return{floor:()=>.188,step(E,S){let T=s(E,S);x(E),a(E,T,S),u.forEach(F=>F(E));let C=i[S.focus],R=!C&&!S.still&&S.state==="waiting",A=R?Math.sin(E*.42):0,L=C||{x:A*(o+1.04)-.7*A*A,z:1-5.04*A*A+.13*A},D=S.height||1.94,k=Et(L.x,C?.188+D*.58:.38+1.9*A*A,L.z),O=S.still||S.snapLights?1:1-Math.exp(-6.6*S.dt);f.lerp(k,O),g.aim(f);let I=Math.hypot(f.x-L.x,f.z-L.z);if(w=ct(w,C?.45:R?.36:.21,O),_(f,w*(1-S.shot*.31),C?D*.54:1),S.cast)for(let F of S.cast){let V=F.head.material.userData.keyLight;if(V.w=0,F.i!==S.focus||F.vacant)continue;let G=g.source.clone().sub(k).normalize();V.set(G.x,G.y,G.z,(1-ze(I/1.45))*.82)}return M.position.copy(f),M.material.opacity=C?.1*(1-ze(I/1.5)):0,g.halo.material.opacity=(.63+.066*Math.sin(E*1.22))*(1-S.shot*.54),b.position.set(f.x,gc+.007,f.z),b.material.opacity=C?.48*(1-ze(I/.67)):0,y.forEach((F,V)=>{F.material.opacity=ct(F.material.opacity,V===S.focus?.65:.05,O)}),T}}}function x1(e){let t=et(e.right,0,-.427,.028),i=et(t),r=mt(i);r.block(0,-.087,.12,.148,.151,.52,3158335),r.block(0,.044,.166,.164,.125,.69,14082787),r.block(0,.072,.49,.142,.084,.134,5595770),r.block(0,.079,.57,.087,.072,.025,2303546),r.block(0,-.241,-.02,.118,.25,.151,6895149),r.block(0,-.153,.177,.063,.082,.11,pn),r.block(0,.17,.426,.053,.036,.035,Pi),r.block(0,-.011,.055,.17,.061,.381,pn),r.flush();for(let a of i.children)a.material=e.right.material;i.scale.setScalar(1.23),t.visible=!1;let n=et(i,0,.084,.61);return{wrist:t,hand:i,tip:n}}function _1(e,t){let i=[];function s(f){t.block(f,.464+1.02,-3.13,.195,.55,.076,3351347);for(let S of[.464+1.071,.464+1.49])t.block(f,S,-3.13+.046,.091,.046,.027,12880970);t.beam([f,.464+1.16,-3.13],[f,.464+1.35,-3.13+.3],.046,3351347),t.beam([f,.464+1.31,-3.13],[f,.464+1.35,-3.13+.3],.037,3351347),t.beam([f,.464+.94,-3.13+.19],[f,.464+1.73,-3.13+.378],.058,7880755,!1,!0),t.drum(f,.464+1.285,-3.13+.272,.096,.106,3351347,8),t.drum(f,.464+1.58,-3.13+.353,.085,.197,3351347,8,.161),t.drum(f,.464+1.636,-3.13+.354,.126,.046,12880970,8,.142),t.drum(f,.464+1.764,-3.13+.365,.162,.069,3351347,8,.176);for(let S=0;S<5;S++){let T=S*Lt/5,C=.133*Math.cos(T),R=.133*Math.sin(T);t.drum(f+C,.464+1.791,-3.13+.36+R,.026,.109,12880970,5,.011)}let b=1.809+.464,w=Xt(e,f,b+.239,-3.13+.418,2.52,16747301,.68),E=Xt(e,f,b+.03,-3.13+.246,2.94,16349212,.31);i.push({x:f,y:b,z:-3.13+.356,halo:w,light:E,seed:i.length*2.37,power:1})}let o=new ri,l=new ii(new Float32Array(1080),3).setUsage(un),c=new ii(new Float32Array(l.array.length),3).setUsage(un);o.setAttribute("position",l),o.setAttribute("color",c),o.setAttribute("normal",new ii(new Float32Array(l.array.length),3));let h=new Ot(o,new hn({vertexColors:!0,side:ui}));h.frustumCulled=!1,e.add(h);let d=new je(16732950),p=new je(16755995),x=new je(16766023),v=new je(16774318),m=0,g=(f,_,M,b)=>{l.setXYZ(m,f,_,M),c.setXYZ(m,b.r,b.g,b.b),m++};function u(f,_,M,b,w,E,S,T){for(let R=0;R<5;R++){let A=Lt*R/5,L=Lt*(R+1)/5,D=f+w*Math.sin(A),k=M+w*Math.cos(A),O=f+w*Math.sin(L),I=M+w*Math.cos(L),F=_+.32*b,V=E*.23;g(D,_,k,S),g(O,_,I,S),g(D+V,F,k,S),g(D+V,F,k,S),g(O,_,I,S),g(O+V,F,I,S),g(D+V,F,k,S),g(O+V,F,I,S),g(f+E,_+b,M-.031,T)}}function y(f,_){m=0;for(let M of i){let{x:b,y:w,z:E,seed:S}=M,T=_.still?1:ze((_.age-.118)/.315);_.state==="lose"?M.power=1-T:_.still||_.dt===0?M.power=1-_.loss:M.power+=(1-M.power)*(1-Math.exp(-7*_.dt));let C=.082*Math.sin(f*9.22+S)+.064*Math.sin(f*14.7+.71*S),R=Math.sin(2.36*f+.37*E)*.071+.049*Math.sin(f*6.34+S),A=M.power*1.055,L=A*(.558+C+_.march*.081),D=A*.129;M.halo.material.opacity=M.power*(.72+C+_.march*.15),M.light.material.opacity=M.power*(.29+C*.39),!(A<.008)&&(u(b,w,E,L,D,A*(.084+R),d,p),u(b-D*.695,w,E+.018,L*(.67-.96*C),D*.56,A*(-.071+R),p,d),u(b+D*.792,w,E+.041,L*(.49+.81*C),D*.47,A*(.086+R),x,p),u(b,w+.013,E+D*.74,L*.682,D*.608,A*(.032+R*.61),v,x))}h.visible=m>0,o.setDrawRange(0,m),m&&(l.needsUpdate=!0,c.needsUpdate=!0)}return{sconce:s,update:y}}function y1(e,t,i){let r=new ri,n=new Float32Array(t*56*9),a=new Float32Array(n.length),s=new ii(n,3).setUsage(un),o=new ii(a,3).setUsage(un),l=new ii(new Float32Array(n.length),3);r.setAttribute("position",s),r.setAttribute("color",o),r.setAttribute("normal",l);let c=new Ot(r,new hn({vertexColors:!0,side:ui}));c.frustumCulled=!1,e.add(c);let h=(i?[1183266,3019819,4594486,8793155,2496565,12272208]:[3156803,16048036,16773327,12695731,6842757,16755516]).map(v=>new je(v)),d=0;function p(v,m,g,u){let y=h[u];for(let f of[v,m,g])s.setXYZ(d,f.x,f.y,f.z),o.setXYZ(d,y.r,y.g,y.b),d++}function x({x:v,y:m,z:g,yaw:u,bank:y,scale:f,beat:_,fold:M}){let b=Math.cos(u),w=Math.sin(u),E=Math.cos(y),S=Math.sin(y),T=(I,F,V)=>{let G=E*I-S*F;return{x:v+f*(b*G+w*V),y:m+f*(S*I+E*F),z:g+f*(b*V-w*G)}},C=T(0,.099,.241),R=T(0,-.141,.034),A=T(0,.129,-.073),L=T(0,.016,-.412),D=Math.sin(_),k=Math.cos(_-.43),O=1-M;for(let I of[-1,1]){let F=(N,ge,Re)=>T(I*N,ge,Re),V=F(.129,.01,.035),G=F(i?.125:.188,-.064,i?-.4:-.57);p(R,C,V,0),p(V,C,A,1),p(R,V,G,i?0:3),p(A,V,G,i?4:1),p(L,G,A,0),i?(p(F(.101,.048,.132),C,F(.119,.259,.092),0),p(F(.101,.052,.119),F(.115,.231,.106),A,2)):(p(F(.065,.066,.19),C,T(0,.046,.39),5),p(R,F(.061,-.205,0),F(.108,-.207,.065),0));let J=(N,ge,Re)=>F(ct(.09+(N-.1)*.086,N,O),ct(.05-N*.106,ge+(.26+.71*N)*D*N*.64,O),ct(.08-N*.546,Re+.11*N*k,O)),_e=J(.36,.204,.065),ie=J(.596,.29,.179),$=J(1.04,i?.051:.172,-.269),Q=J(.824,i?.033:.08,-.195),se=J(.72,i?-.123:.043,-.348),me=J(.534,i?-.039:.013,-.213),X=J(.421,i?-.174:.014,-.357),K=J(.285,-.091,-.224);p(V,_e,K,1),p(K,_e,ie,i?1:2),p(K,ie,X,i?0:3),p(X,ie,me,i?1:3),p(ie,me,se,i?2:4),p(ie,se,Q,i?1:0),p(ie,Q,$,i?0:4);let ae=J(.592,.248,.126);p(V,_e,ae,2),p(_e,ie,ae,i?3:1),p(ie,$,ae,i?3:4)}}return v=>{d=0;for(let m of v)m&&m.scale>.003&&x(m);c.visible=d>0,r.setDrawRange(0,d),d&&(s.needsUpdate=!0,o.needsUpdate=!0)}}var Tr=ni(143705),M1=Array.from({length:32},(e,t)=>({start:.46+t*.047+Tr()*.109,life:1.14+.41*Tr(),x:(Tr()-.5)*.51,y:1.886+.193*Tr(),z:-3.98-.14*Tr(),arc:2.81+Tr()*4.97,rise:.61+Tr()*2.48,side:t%2?-1:1,depth:4.38+Tr()*1.31,seed:Tr()*Lt,speed:21+Tr()*10,size:.167+Tr()*.119+(t%7===4?.076:0)}));function U4(e){let t=[];for(let i of M1){let r=(e-i.start)/i.life;if(r<0||r>1)continue;let n=Math.sin(r*9+i.seed),a=ze((r-.06)/.69),s=i.size*(.68+.81*a)*ze(r/.09)*(1-ze((r-.813)/.187)),o=i.x+i.side*(i.arc*r**1.62+n*.17*a),l=i.y+1.39*r+i.rise*r**1.71+.133*a*Math.sin(14*r+i.seed),c=i.z+r*i.depth;t.push({x:o,y:l,z:c,scale:s,beat:r*i.speed+i.seed,fold:0,yaw:i.side*(.078+.47*a),bank:i.side*(.14+.29*n)})}return t}var b1=[[-1.65,3.32,-3.65],[1.65,3.32,-3.65],[-3.55,2.65,-5.61],[3.55,2.65,-5.61],[-.55,3.32,-3.65],[1.1,3.32,-3.65]];function k4(e){return[0,1,2,3].map(t=>{let i=11.6+t*.95,r=e/i+[.095,.017,.578,.857][t],n=Math.floor(r),a=(r-n)*i,s=t<2?t:4+t%2,o=t<2?3-t:2+t%2,l=b1[n%2?o:s],c=b1[n%2?s:o],h=3.11+t*.18,d=Math.min(1,a/h),p=ze(d),x=Math.sin(d*Rt),v=ze(d*8)*(1-ze((d-.81)/.19)),m=x*(1.35+t*.22)+v*.072*Math.sin(e*10.4+t),g=Math.sign(c[0]-l[0]);return{x:ct(l[0],c[0],p),y:ct(l[1],c[1],p)+m+.075,z:ct(l[2],c[2],p)+x*(1.69+.22*t),yaw:g*(.72+v*.52)+.13*Math.sin(e*1.84+t),bank:v*Math.cos(Rt*d)*.246,scale:.368+t*.021,beat:e*(11.38+t*.47)+t*.531,fold:1-v}})}function S1(e){let t=y1(e,M1.length,!0),i=y1(e,4,!1);return(r,n)=>{let s=(n.still?0:1-ze(n.shot*2.2))*(1-ze(n.loss*2));i(s>0?k4(r).map(o=>({...o,scale:o.scale*s})):[]),t(!n.still&&n.state==="lose"?U4(n.age):[])}}function w1(e,t){let i=-t-8;return-.28+Math.min(4,i*.206)+.56*Math.sin(e*.39+t*.33)+.26*Math.sin(e*.82-t*.27)+.33*Math.cos(e*.24-t*.69)}function T1(e){let t=et(e),i=ni(2702),r=mt(t),{drum:n,beam:a,stone:s,tri:o}=r,l=(d,p,x,v,m)=>{n(d,p-.38*v,x,.081*v,1.19*v,3157303,5,.047*v);let g=4;for(let u=0;u<g;u++){let y=(.56-.083*u)*v,f=p+(.18+.38*u)*v,_=i()*Rt;n(d,f,x,y,v*(.81-.031*u),kt(m,.82+u*.136),7,y*.09,!1,_),n(d,f-.07*v,x,y*.65,v*.11,kt(m,.57),7,y*.97,!1,_)}},c=(d,p,x,v,m)=>{n(d,p-.37,x,.136*v,1.48*v,4928561,5,.073*v);for(let g=0;g<5;g++){let u=g*Lt/5,y=d+Math.cos(u)*v*.41,f=x+Math.sin(u)*v*.44;a([d,p+.36*v,x],[y,p+.87*v,f],.041*v,3681589),s(y,p+(1.06+i()*.31)*v,f,.54*v,.65*v,.61*v,kt(m,.82+i()*.42),u)}s(d,p+1.52*v,x,.724*v,.72*v,.71*v,kt(m,1.38),.29)};for(let d=-30;d<30;d++)for(let p=0;p<21;p++){let x=(m,g)=>[m*1.55,w1(m*1.55,-7.3-g*1.36),-7.3-g*1.36],v=kt(p<3?4607285:1851205,.8+i()*.4);o([x(d,p),x(d+1,p),x(d+1,p+1)],v),o([x(d+1,p+1),x(d,p+1),x(d,p)],v)}let h=[{z:-22,h:2.19,t:[2504275,2570581,3230050],step:2.25},{z:-18.4,h:2.08,t:[2374222,2048075,3560298],step:1.87},{z:-15.45,h:1.85,t:[1786184,1261123,2511708],step:1.37},{z:-13.12,h:1.72,t:[2115396,3434078,1851717],step:1.14},{z:-11.28,h:1.51,t:[2318667,2314572,2643027],step:1.05},{z:-9.55,h:1.23,t:[3428161,4285255,6321990],step:1.18}];for(let[d,p]of h.entries())for(let x=-28;x<28;x+=p.step*(i()*.43+.78)){let v=p.z+i()*1.33-.5,m=w1(x,v)-.15,g=p.h*(.54+i()*.58+Math.abs(Math.sin(x*.47))*.3),u=p.t[Math.floor(i()*3)];d>2&&i()<.23&&Math.abs(x)>3.8?c(x,m,v,g*.92,i()>.5?10764330:11363113):l(x,m,v,g,u)}for(let d of[-1,1])for(let p=0;p<42;p++){let x=d*(11+i()*13),v=-7.5+i()*5.4,m=.69+i()*1.78;s(x,-.44,v,m*1.31,m*.96,m*1.34,4542794,p),p%6===0?c(x,.31,v,m*.72,12609585):l(x,.12,v,m*.78,p%2?2311236:3366226)}r.flush(!1)}var xc=11569266,_s=16768930,A1=16761699,ur=14660708,N4=2574195,C1=2303044,F4=3746881,z4=7970130,To=[6247523,5785172,7953764,7692139,9663331];function fa(e,t,i,r,n,a,s,o=!1){let{drum:l,box:c,block:h,beam:d}=e,p=10,x=i+a;l(t,i,r,n*1.12,.41,8938588,p,n),l(t,i+.4,r,n,a-.38,13872518,p,n*.91),l(t,x-.32,r,n*.96,.095,14922603,p,n*1.04),l(t,x-.1,r,n*1.05,.16,_s,p,n*1.18),l(t,x+.06,r,n*1.19,.14,C1,p,n*1.26),l(t,x+.18,r,n*1.26,.09,ur,p,n*1.25);for(let m=0;m<p;m++){let g=(m+.5)*Lt/p,u=Math.cos(g),y=Math.sin(g),f=t+n*.9*y,_=r+n*.9*u;h(f,x-n*1.38,_,n*.25,n*.88,n*.05,F4,g),(m%3||o)&&h(f+y*.027,x-n*1.29,_+u*.027,n*.13,n*.65,n*.052,A1,g,!0),a>2.55&&(h(f,x-n*2.5,_,n*.21,n*.47,n*.11,6047829,g),h(f+y*.065,x-n*2.5,_+u*.065,n*.08,n*.4,n*.03,16760938,g,!0))}for(let m=0;m<3;m++)l(t,i+.5+m*.27,r,n*(1.01-m*.008),.038,11831657,p);for(let m=0;m<p;m+=2){let g=Lt*m/p;h(t+n*.977*Math.sin(g),i+.06,r+n*.977*Math.cos(g),.12,a-.37,.16,14335125,g)}let v=x+.27;l(t,v,r,n*1.25,s*.26,N4,p,n*.77),l(t,v+.26*s,r,n*.79,s*.68,3101827,p,n*.11);for(let m=0;m<4;m++){let g=.29+m*.143,u=n*(.8-(g-.26)*1.016);l(t,v+g*s,r,u+.025,.057,4612487,p,u+.015)}l(t,v+.94*s,r,n*.145,.2,ur,p,.01);for(let m=0;m<p;m+=2){let g=m*Lt/p,u=(y,f)=>[t+Math.sin(g)*n*f,y,r+Math.cos(g)*n*f];d(u(v,1.252),u(v+s*.26,.795),.018,ur),d(u(v+s*.26,.795),u(v+s*.94,.11),.016,ur)}return l(t,v+s,r,.025,o?.72:.29,16170337,6,.018),v+s}function O4(e,t,i,r,n,a){let{block:s}=e;s(t,r,a,i,n,1.44,xc),s(t,r+n-.18,a,i+.1,.15,1.54,_s),s(t,r+n-.4,a,i+.11,.12,1.58,9267029);for(let l=0;l<6;l++)for(let c=0;c<12;c++){if((l+5)*(c+11)%4===0)continue;let h=t-i/2+(c+.5+l%2*.38)*i/12;s(h,r+.12+l*.34,a+.721,.46,.31,.022,kt(11834240,.81+(c+36)*l%13*.028))}let o=Math.max(1,Math.round(i/.64));for(let l=0;l<o;l++){let c=t-i/2+(l+.5)*i/o;s(c,r+n,a+.54,.36,.42,.46,14859405),l%2===1&&(s(c,r+.55,a+.735,.14,.68,.06,4666440),s(c,r+.68,a+.77,.066,.45,.04,16495441,0,!0),s(c-.54,r,a+.81,.18,n-.45,.29,13411451))}}function E1(e,t,i,r,n,a,s){e.block(t,i-a,r,n,a,.044,s),e.tri([[t-n*.5,i-a,r+.001],[t+n*.5,i-a,r+.001],[t,i-a-.35,r+.001]],s),e.block(t,i,r,n+.24,.08,.12,ur);for(let l of[-1,1])e.block(t+l*(n*.5-.04),i-a,r+.031,.033,a,.023,ur);let o=i-a*.49;e.tri([[t,o+.28,r+.034],[t-.129,o,r+.034],[t,o-.28,r+.034],[t+.129,o,r+.034]],_s,!0),e.block(t,o-.02,r+.04,.43,.04,.025,ur)}function B4(e,t,i){let{block:n,drum:a,beam:s}=t;for(let b of[-1,1]){O4(t,5.8*b,6,.33,2.66,-4.65-1.5),fa(t,5.72*b,.24,-4.65-1.33,.88,3.26,1.46),fa(t,9.83*b,.09,-4.65-1.98,1.1,3.14,2),fa(t,3.5*b,.37,-4.65-2.37,.62,3.65,1.83),n(1.96*b,.31,-4.65,1.16,3.25,2.35,12884597),n(1.7*b,.33,-4.65+1.26,.32,2.14,.44,15710845),n(1.7*b,2.28,-4.65+1.25,.48,.18,.62,_s),n(1.64*b,.28,-4.65+1.3,.47,.35,.61,xc);let w=fa(t,2.58*b,.34,-4.65+.05,.72,3.12,1.67);i.push(bo(e,2.58*b,w+.32,-4.65,11872056,.76,.32,b)),E1(t,b*2.58,3.02,-4.65+.82,.65,1.17,9450308)}n(0,3.15,-4.65,3.8,.6,2.84,11831141),n(0,3.74,-4.65,4.52,.19,2.45,12292202),t.roof(0,3.92,-4.65-.1,4.19,1.21,1.85,3.51,.16,2111589),n(0,5.13,-4.65-.12,3.77,.08,.19,ur);for(let b=-2;b<=2;b++){let w=b*.73;n(w,4.02,-4.65+.71,.38,.52,.21,13078627),n(w,4.14,-4.65+.84,.18,.29,.065,A1,0,!0),t.roof(w,4.54,-4.65+.68,.52,.26,.61,.12,.18,3161438)}for(let b of[-1,1])E1(t,b*1.85,3.78,-4.65+1.32,.54,1.31,10039602);t.tri([[-.25,3.55,-4.65+1.57],[0,3.81,-4.65+1.57],[.25,3.55,-4.65+1.57],[0,3.26,-4.65+1.57]],16764785,!0);for(let b=-3;b<=3;b++)n(b*.55,3.91,-4.65+1,.33,.32,.52,13014897);n(0,3.385,-4.65,3.04,.2,2.27,12028529);for(let b=0;b<21;b++){let w=Rt*b/21,E=Rt*(b+1)/21,S=(T,C)=>[C*Math.cos(T),2.02+C*Math.sin(T),-4.65+1.465];t.tri([S(w,1.36),S(w,1.6),S(E,1.6),S(E,1.36)],b%2?16305807:13931367)}ms(t,0,1.99,-4.65+1.175,1.36,.28,.5,16306331,17);let o=et(e),l=mt(o),c=-4.65-.5;l.block(0,.21,c,2.78,3.09,.12,13525293,0,!0);for(let b=0;b<8;b++)l.block(0,.293+b*.075,-4.65+.82-b*.175,2.67,.091,.191,kt(16762485,.74+b*.045),0,!0),l.block(0,.369+b*.075,-4.65+.921-b*.175,2.5,.016,.015,16768920,0,!0);let h=[];for(let b=0;b<25;b++){let w=Rt*b/24;h.push([1.12*Math.cos(w),1.96+1.12*Math.sin(w),c+.08])}l.tri(h,16764006,!0),l.block(0,.86,c+.063,2.23,1.11,.04,16762213,0,!0);let d=[];for(let b of[-1,1]){for(let T=0;T<3;T++){let C=b*(.69+.237*T);l.block(C,.865,c+.147,.11,1.24-.053*T,.099,11818795),l.block(C,.87,c+.204,.027,1.18,.021,16771730,0,!0)}let w=et(e,b*1.332,.285,-4.65+1.112);d.push({leaf:w,sign:b});let E=mt(w),S=-b;for(let T=0;T<7;T++){let C=(T+.5)*.19,R=1.77+Math.sqrt(Math.max(.025,1.355**2-(1.332-C)**2));E.block(S*C,0,0,.19,R,.115,T%2?6896948:7685688),E.block(S*(C-.092),.002,.06,.009,R-.004,.011,4926514)}for(let T=0;T<3;T++){E.block(S*.664,.22+T*.72,.082,1.328,.103,.078,3220787);for(let C of[.185,.53,.89,1.18])E.block(S*C,.238+T*.72,.131,.064,.064,.035,ur)}E.block(S*1.301,0,.08,.058,3.08,.071,ur),E.drum(S*1.1,.897,.156,.086,.155,ur,6),E.flush()}for(let b=0;b<8;b++){let w=b*Rt/4,E=(S,T)=>[T*Math.cos(S),1.95+T*Math.sin(S),c+.177];l.tri([E(w,0),E(w-.28,.253),E(w,b%2?.39:.606),E(w+.28,.253)],16773045,!0)}l.flush(!1);let p=o.children.map(({geometry:b,material:w})=>{let E=b.getAttribute("color"),S=E.array.slice(),T=new Float32Array(S.length);for(let C=0;C<S.length;C+=3){let R=S[C+1],A=b.getAttribute("position"),L=A.getY(C/3),D=A.getX(C/3),k=(1-.49*Math.min(1,Math.abs(D)/1.2))*(1-.21*Math.min(1,Math.abs(L-1.65))),O=R>.79,I=R>.68;T[C]=w.isMeshBasicMaterial?O?.045:I?.97:(.082+1.43*R*R)*k:.078,T[C+1]=O?.002:I?.089:.006+.016*R,T[C+2]=O?.018:I?.052:.031+.033*R}return{paint:E,gold:S,crimson:T}}),x=-1,v=new je(16719941),m=new je(16749363),g=Xt(e,0,2.52,-4.65+1.61,5.38,16713254,0),u=[-1,1].map(b=>Xt(e,b*1.17,1.77,-4.65+1.57,2.14,16714274,0));for(let b=0;b<11;b++){let w=Lt*b/11,E=Lt*(b+1)/11,S=(T,C)=>[Math.cos(T)*C,4.59+Math.sin(T)*C,-4.65+.98];t.tri([S(w,0),S(w,.42),S(E,.42)],b%2?14977848:16768124,!0),s(S(w,.43),S(E,.43),.047,ur),s(S(w,.05),S(w,.4),.022,C1)}for(let b of[-1,1]){for(let w=0;w<4;w++){let E=b*(3.21+w*.62);n(E,.33,-4.65-.68,.42,1.71,.21,6768199),n(E,.58,-4.65-.56,.28,1.27,.1,3745081),n(E,.66,-4.65-.503,.17,1.07,.04,16757580,0,!0),n(E,1.15,-4.65-.473,.19,.061,.03,7422516),ms(t,E,2.05,-4.65-.67,.18,.057,.25,_s,7)}for(let w=0;w<23;w++){let E=b*(2.92+w*.19),S=1.81+.3*Math.sin(w*.73);w%4&&t.stone(E,S,-4.65-.71,.17,.42+.14*(w%3),.17,w%3?4544306:8623432,w*.41)}}let y=Xt(e,0,1.58,-4.65+1.63,5.1,16753203,.1),f=ai(e,0,.39,-4.65+2.38,5,4,16756304,.24),_=new Qm(16749363,4.5,6,1.35);e.add(_),_.position.set(0,1.9,-4.65+2.35),n(-.44,.44,-4.65-2.22,4.75,3.83,2.29,xc),t.roof(-.44,4.23,-4.65-2.22,4.92,.68,2.4,4.49,.1,3425643),fa(t,1.22,.54,-4.65-2.57,.74,3.72,1.87);let M=fa(t,-.74,.32,-4.65-1.8,.96,4.98,1.96,!0);return i.push(bo(e,-.74,M+.72,-4.65-1.8,12595768,1.27,.5)),fa(t,-1.23,.31,-4.65-3.22,.52,3.8,1.24),(b,w,E,S,T)=>{if(E!==x){for(let{paint:A,gold:L,crimson:D}of p){for(let k=0;k<L.length;k++)A.array[k]=ct(L[k],D[k],E);A.needsUpdate=!0}x=E,_.color.copy(m).lerp(v,E),y.material.color.copy(_.color),f.material.color.copy(_.color)}for(let{leaf:A,sign:L}of d)A.rotation.y=-L*w*1.448;let C=T?0:ze((S-.14)/.61)*(1-ze((S-1.13)/1.47)),R=E*w*(.63+.33*C+(T?0:.04*Math.sin(b*5.4)));y.material.opacity=(.111+.37*w)*(1-.7*E),f.material.opacity=.16+w*.68,g.material.opacity=R*.35,u.forEach(A=>A.material.opacity=R*.3),_.intensity=2+w*(8.15-3.1*E)+R*4.4}}function vc(e,t,i,r,n,a){e.drum(t,i,r,.12*n,n*.7,4664628,6);let s=a(),o=s>.72?[1453628,1593420,2650196]:s>.26?[1455672,2122583,5870940]:[2702660,3234640,5864257];for(let l=0;l<3;l++)e.drum(t,i+(.29+l*.46)*n,r,(.65-.12*l)*n,(.99-.07*l)*n,o[l],7,0,!1,a()*.82)}function H4(e,t,i,r,n,a){e.drum(t,i,r,.19*n,n*1.46,7355698,6,.12*n);for(let s=0;s<5;s++){let o=s*Lt/5,l=Math.cos(o)*.51*n,c=Math.sin(o)*.52*n;e.beam([t,i+.66*n,r],[t+l,i+1.32*n,r+c],.074*n,6108463),e.stone(t+l,i+1.45*n,r+c,.71*n,.7*n,.74*n,s%2?12143661:14709293,o)}e.stone(t,i+1.94*n,r,n*.91,.79*n,n*.9,15834425,.22);for(let s=0;s<5;s++)e.stone(t+(a()-.5)*n*1.55,i+(1.82+a()*.4)*n,r+(a()-.5)*n*1.6,n*.39,n*.31,n*.45,16760149,s)}function R1(e,t){T1(e);let i=mt(e),r=ni(181),n=[],a=_1(e,i),{block:s,drum:o,beam:l}=i,c=ps(e,869984,4230297,16562544,-.77,-9.95),h=et(e,0,.07,0),d=mt(h),p=B4(h,d,n),x=S1(e);for(let f of[-1,1])a.sconce(f*2.054);d.flush(),h.scale.set(1,.766,1),s(0,-2.3,-6.24,22,2.61,5.54,7821413),s(0,.24,-5.15,20,.09,4.2,10912103);for(let f=0;f<11;f++){let _=.34-f*.026;for(let M=-2;M<=2;M++)s(M*1.01,_-.15,-3.18+.34*f,.995,.15,.33,kt(14923136,.83+r()*.21));s(0,_+.012,-3.18+.34*f,2.69,.012,.338,8991549);for(let M of[-1,1])s(1.178*M,_+.026,-3.18+.34*f,.053,.012,.336,14987105);for(let M of[-1,1])f===2||f===3||(s(M*2.61,_-.38,-3.18+f*.34,.32,.63,.35,9925471),s(M*2.61,_+.23,-3.18+f*.34,.39,.12,.35,15118464))}for(let f of[-1,1]){let _=t?4.82:6.52,M=.5*(_+2.45);s(M*f,-.74,-2.55,_-2.4,.95,2.13,7229522);for(let b=0;b<5;b++){let w=-3.41+b*.416;s(f*M,.143,w,_-2.45,.14+(4-b)*.02,.403,b%2?11637880:11438196)}s(f*M,.126,-1.39,_-2.45,.27,.22,14267261);for(let b=0;b<5;b++){let w=f*(2.86+b*(_-3.26)/4);s(w,.32,-1.38,.22,.26,.21,13410418)}ai(e,f*(_-.9),.357,-2.4,2.82,2.16,16760648,.22)}let v=t?4.94:8.44,m=t?11.35:9.3;s(0,-1.43,(m+.02)*.5,v*2,1.48,m+.18,7498072),s(0,.033,(m+.02)*.5,v*2,.046,m+.18,6516300);let g=Math.ceil(m/.58);for(let f=0;f<g;f++){let _=.18+f*.58;for(let M=-11;M<=11;M++){let b=(M+(f%2?.5:0))*.805;if(Math.abs(b)>v-.31)continue;let w=Math.abs(b),E=w<2.09||[.8,4.45,7.86].some(C=>Math.abs(_-C)<1.15),S=E?10649712:6709611,T=Math.abs(w-2.13)<.29;w>v-1.3&&!E&&r()<.43||s(b,.076,_,.804,.04+r()*.013,.578,kt(T?11769461:S,.86+r()*.24))}}for(let f=0;f<18;f++)for(let _ of[-1,1]){let M=.34+f*.523;if(M>m)continue;let b=_*1.62;s(b,.132,M,.038,.008,.52,12883552),f%3===0&&s(b,.137,M,.144,.01,.144,14922852,.78539)}let u=t?4.3:3.83;for(let f=0;f<8;f++){let _=f*Rt/4,M=(w,E,S)=>[w*Math.sin(_+E),S,u+w*Math.cos(_+E)],b=f%2?1.31:1.89;i.tri([M(.09,0,.14),M(.62,-.4,.14),M(b,0,.14)],11175783),i.tri([M(.09,0,.14),M(b,0,.14),M(.62,.4,.14)],7624536)}for(let f of[-1,1]){for(let _=0;_<21;_++){let M=-6.95+_*.93,b=f*((M<-.4?10.4:v)+r()*.9),w=M<-.4?1.23:r()*.53;i.stone(b,w-1.7,M,1.6,1.82,1.9,To[_%5],r()*Rt),i.stone(b,w-.06,M,1.15,.34,1.62,kt(z4,.77+r()*.28),_),(_+(f<0?1:0))%6===1?H4(i,b+f*.37,w,M,.89+r()*.46,r):_%4!==2&&vc(i,b+f*.31,w,M,.75+r()*.72,r)}for(let _=0;_<13;_++){let M=f*(3.3+_*.8);i.stone(M,-.58,-4.18,1.04,1.26,1.09,To[_%To.length],r()*3),_%3===1&&M*f>6&&vc(i,M,.49,-4.12,.6+r()*.48,r)}for(let _=0;_<11;_++){let M=.62+_*.89;if(M>m)continue;let b=f*(v-.19);if(s(b,.09,M,.31,.25,.83,8480340),s(b,.34,M,.36,.06,.85,13019e3),_%3===1)for(let w=0;w<8;w++){let E=r()*6.28,S=r()*.63;i.stone(b+Math.sin(E)*S,.26,M+Math.cos(E)*S,.24,.24,.2,kt(6920536,.7+r()*.5),E)}}for(let _ of[.35,3.62,6.93,9.9]){if(_>m)continue;let M=f*(v-.38);s(M,.1,_,.47,.7,.48,xc),s(M,.8,_,.56,.11,.58,_s)}for(let _=0;_<80;_++){let M=f*(v-1.07+r()*1.35),b=r()*m,w=.12+r()*.19;i.stone(M,.126,b,.085,w,.1,r()<.25?16169030:6782542,r()*Lt)}for(let _=0;_<24;_++){let M=f*(1+r()*12);if(i.stone(M,-.99,m+.1+r()*1.8,1.4,1.06+r(),1.79,To[_%5],r()*Lt),_%6===0){let b=r()+.74,w=!t&&Math.abs(M)<v;vc(i,M,.06,m+1.22,w?.26*b:b,r)}}}for(let f=0;f<27;f++){let _=(r()>.5?1:-1)*(10.8+r()*11),M=r()*13-7;i.stone(_,-.59,M,2,1.3+r()*2,2.8,To[f%4],r()*Lt),vc(i,_,1.4,M,.77+r()*1.1,r)}i.flush();let y=[];for(let f=0;f<10;f++){let _=(f%2?1:-1)*(.68+r()*.39);ai(e,_,.27,-1.7+r()*.47,.49,.36,16764015,.14)}for(let f=0;f<8;f++){let _=-.16-f*.365,M=Id(_)+.048,b=ai(e,0,M,_,1.5,.42,16760656,0);y.push(b)}return{floor:Id,step(f,_){c(f);let M=_.gate||0;p(f,M,_.loss,_.age,_.still),x(f,_),a.update(f,_),n.forEach(b=>b(f)),y.forEach((b,w)=>b.material.opacity=ze(_.march*1.6-w*.085)*(.46+M*.42)*(1-_.loss))}}}var pa=[{sky:12111615,bounce:12940649,key:16765847,fog:12287364,accent:16761417,light:2.49,ambient:1.03},{sky:7916287,bounce:16755826,key:16766098,fog:480106,accent:6422495,light:1.91,ambient:1.27},{sky:9484525,bounce:6314640,key:10076668,fog:1585738,accent:16758113,light:1.31,ambient:1.08}];function L1(e,t){let i=new ns,r=new zn(-12,12,8,-8,.05,120),n=new as(16770748,2.2),a=Et(),s=new je,o=new je,l=null;n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:48}),n.shadow.bias=-36e-5,n.shadow.normalBias=.022;let c=new $l(14939391,15438952,1.9),h=new as(9364223,1.63);h.position.set(4,8,11),i.add(n,c,h);let d=0,p=0,x=0,v=0,m=1,g=!1,u=!1,y=0,f=null,_=0,M=0,b=null,w="",E,S,T,C,R=[],A=[],L=[],D="",k=0,O=-1,I=new Set,F=[],V=[],G=new Set,J=[],_e=0,ie=0,$=0,Q=0,se=!1,me=0,X=null,K=null,ae=!1,N=0,ge=null,Re=!1,Xe=0,fe=0,De=0,be=0,xe,tt=[],Ae=null,rt=0,H=null,U=-1,j=[],te=null,ue,ee=!1,Le=!0,Me=1,Be=!1,qe=V0(),ye=()=>g?.012:_===0?.097:.038,we=[R1,l1,v1];function Fe(P){let Z=P.clone().project(r);return{x:(Z.x+1)*d*.5,y:(1-Z.y)*p*.5}}function We(){se=!1,ie=ye(),Q=0}function Pe(){tt=L.map(re=>({i:re,x:R[re].target.x,height:R[re].height,radius:R[re].radius})),xe=Z0(d,p,m,g,u,_,tt,_e);let P=(x+7)/p,Z=(v-24)/p,ce=Math.max(...A.map(re=>re.z)),he=Math.sin(xe.pitch)*ce*m/p;xe.horizon=Math.min(xe.horizon+.038,Z-he-.012),xe.top=P,xe.bottom=Z,xe.screenFocus=(P+Z)*.5+.034,xe.targetH=Math.max(xe.targetH,2.55/Math.max(.36,(Z-P)*.75)),Ae&&(Ae.eye=W(Ae.ids))}function lt(P,Z,ce=0){if(ae||Re){ge=null,N=0;return}if(Math.abs(P-N)<1e-4){ge=null,N=P;return}ge={from:N,to:P,span:Z,start:y+ce}}function W(P){return Q0(xe,_,P.map(Z=>({i:Z,...A[Z],height:R[Z].height,radius:R[Z].radius})))}function Ue(P){if(ae||Re)return;if(!P){if(!Ae)return;if(N<.001){N=0,Ae=ge=null;return}(ge?.to!==0||ge.start>y)&&(lt(0,Math.max(.24,.48*N)),ge&&(ge.eye=X));return}We();let Z=W(P.ids),ce=!!(Ae&&X&&N>5e-4),he=P.action==="speech",re=ce?e1(X,Z):he?.92:Math.max(1.14,1.02+Math.abs(Z.angle-xe.yaw)*.49);Ae={...P,eye:Z,span:he?1.02:re},ce?ge={from:N,to:1,start:y,span:re,eye:X}:(N=0,lt(1,re,he?.045:.09))}function ke(){if(!ge||y<ge.start)return;let P=Gt((y-ge.start)/ge.span);ge.progress=hc(P),N=ct(ge.from,ge.to,ge.progress),!(P<1)&&(ge=null,N===0?Ae=null:Ae&&lt(0,Ae.span+.135,Ae.hold))}function Ke(){xe.yaw=_e;let P=dc(xe,_===0&&!Ae?N:0);if(Nd(P,(_e-ye())*(1-N),_===0&&M>=6,$*(1-N),g),_===0&&!Ae&&fe>0){let re=fe*Xe*N;P.height*=1+(g?.047:.236)*re,P.ty+=(g?.19:.405)*re}let Z=ge?.eye,ce=ge?.recover,he=ce&&y<ce.start+.44?Fd(ce.eye,P,hc((y-ce.start)/.44)):Z?Fd(Z,ge.to===1&&Ae?Ae.eye:P,ge.progress||0):Ae?t1(P,Ae.eye,N):P;X=he,K0(r,he),i.fog&&(i.fog.color.set(_===0?7828106:pa[_].fog),i.fog.near=he.depth+(_===0?1.7:1.84),i.fog.far=he.depth+(_===0?17:20))}function Te(P,Z,ce=!0){let he=T.floor(Z.z,Z.x);P.root.position.set(Z.x,he,Z.z),P.home=Et(Z.x,he,Z.z),P.face=-Math.atan2(Z.x,8)*.74,P.facing=P.root.rotation.y=P.face,P.target=P.home.clone(),P.start=P.home.clone(),P.mark.position.set(0,.015,0),P.motion=null}function ve(){S&&gs(S),S=et(i),E=Cd();let P=pa[_];c.color.set(P.sky),c.groundColor.set(P.bounce),c.intensity=P.ambient,n.intensity=P.light,l=null,h.intensity=_===0?1.91:1.68,h.color.set(_===0?10220031:_===1?8899071:16765081),i.fog=new zm(P.fog,47.7,69.5),C=i1(S,_,g),A=I0(_,M,g),T=we[_](S,g,A),R=A.map((Z,ce)=>{let he=b.seats[ce].avatar>=0,re=nc(S,b.seats[ce].avatar,U0(_,M,g),_===2);re.i=ce,re.vacant=!he;let Ce=new sa().setFromObject(re.body,!0);return re.height=Ce.max.y,re.radius=Math.max(.526,(Ce.max.x-Ce.min.x)*.55),_===0&&(re.props=r1(re)),_===2&&(re.gun=x1(re),re.body.traverse(Hn)),re.shadow=ai(re.root,0,.012,0,1.34,.89,1839653,.64,!0),re.mark=ai(re.root,0,.03,0,2.9,2.46,P.accent,0),Te(re,Z),re}),j=[]}function Ze(P,Z,ce,he,re=!1){if(!(P>0&&Z>0))return;let Ce=g;d=P,p=Z,x=Math.max(0,ce),v=p-Math.max(0,he);let Se=re?p+Math.min(214,d*.54):p;g=d/Se<.815||d<535&&d<Se*1.03,u=p<665,m=Math.min(k0(d,Se),(v-x-29)/12.8),m=Math.max(8,m),b&&(Ce!==g?(ve(),ji()):Pe())}let Je=P=>-P.target.x*.27;function jt(P,Z=!1){let ce=P?P0(L.length,g):L.map(Se=>R[Se].home),he=R.map(Se=>Se.root.position.clone()),re=ce.map(Se=>Et(Se.x,T.floor(Se.z,Se.x),Se.z)),Ce=Z||ae?null:kd(he,L,re,g);me=0,L.forEach((Se,Ee)=>{let He=R[Se];if(He.start.copy(he[Se]),He.target.copy(re[Ee]),He.motion=null,He.hello=null,!Ce)He.root.position.copy(He.target),He.facing=He.root.rotation.y=P?Je(He):He.face;else{let Ge=Ce.get(Se);He.motion={trip:Ge,at:y},me=Math.max(me,Ge.delay+Ge.duration)}})}function wt(P=!1){jt(!0,P)}function ki(){We(),_e=ye(),$=N=0,ge=Ae=X=null,f=null,qe.release(),Be=!1;for(let P of R)P.nameAlpha=1}function ji(){ki(),Le=!0,Me=1,ee=!1,k=y-12,me=rt=0,H=null;for(let P of R)Te(P,A[P.i]),P.hello=P.ping=null,P.fadeLevel=0;E=Cd(),D=lc(b),b.departure&&!b.verdict&&wt(!0),b.verdict&&(ee=!0),Xe=De=["win","lose"].includes(D)?1:0,fe=be=D==="lose"?1:0,Pe()}function qi(P){D=P,be=fe,De=Xe,k=y}function $s(){We();let P=!!Ae&&N>.001;if(wt(ae),Pe(),qi("march"),Ae=null,ae||Re)return;if(P){for(let ce of L)R[ce].motion.at+=.46;me+=.46}let Z=J0(xe,tt,me,(ce,he)=>{let re=R[ce.i];return re.motion?So(re.motion.trip,Math.max(0,he+y-re.motion.at)):re.target},T.floor);P&&(N=0,ge=null),lt(1,Z.span,Math.max(P?.48:0,Z.delay)),P&&(ge.recover={eye:X,start:y}),me=Math.max(me,Z.span+Z.delay)+.08}let Ws=1.1,Zo=1.14;function Ta(){ee=!0;let P=L;if(!P.length)return;try{jt(!1,ae)}catch{for(let ce of P)Te(R[ce],A[ce]);return}let Z=Math.max(1,me/Zo);for(let ce of P)if(R[ce].motion){R[ce].motion.at=k+Ws;let he=R[ce].motion.trip;he.duration/=Z,he.delay/=Z}}function Ea(){(N||Ae||ge)&&ki();for(let P of R)(P.motion||P.root.position.distanceToSquared(P.home)>1e-4)&&Te(P,A[P.i]),P.fadeLevel=0}let qn=.56;function js(P){!ae&&(P.ping==null||_===0||y-P.ping>=qn)&&(P.ping=y)}function Yo(P,Z={}){if(!P||P.n<1||P.id<0||P.id>2)return;let ce=b,he=P.id+"|"+P.n+"|"+P.seats.map(st=>st.avatar).join("."),re=w!==he;if(!re&&!Z.restore&&ce&&P.seq<ce.seq)return;let Se=re||!ce||ce.phase==="waiting"&&P.phase!=="waiting"||Z.restore;w=he,b=P,_=P.id,M=P.n;let Ee=J,He=!!te;J=Z.chosen||[],te=Z.interactive||null;let Ge=!!Z.still,at=!!Z.lock,vt=Ge&&!ae||at&&!Re;if(ae=Ge,Re=at,O=P.focus,I=new Set(P.seats.map((st,pt)=>st.out?pt:-1).filter(st=>st>=0)),V=P.route,G=new Set(P.done),F=P.caught,L=P.team.slice(),K=P.result<0?null:P.result,re&&ve(),_===0&&L.sort((st,pt)=>D0(A[st],A[pt])||st-pt),Se){ji();return}if(vt){if(ki(),ae)for(let st of R)st.ping=null;ae&&P.departure&&(ee?Ea():wt(!0))}let ot=ce.phase!==P.phase||P.seq!==ce.seq;te&&(!He||ot)&&Ea();let $e=lc(P)==="speak",Ut=P.done.filter(st=>!ce.done.includes(st));for(let st of Ut)(_!==0||!$e)&&js(R[st]),$e&&!P.ordered&&!ae&&(R[st].hello=y);if(P.phase==="select")for(let st of J)Ee.includes(st)||(R[st].ping=y,Ko(st));let qt=P.action&&P.action.no!==ce.action?.no;if(!ot&&!qt&&P.focus===ce.focus)return;if(Pe(),P.departure){if(P.verdict)ee=!1,(!ce.departure||D==="march")&&wt(!0),Ae=null,Pe(),qi(P.verdict),!ae&&!Re&&(N<.95?lt(1,.55):ge=null);else if(!ce.departure)try{$s()}catch{wt(!0),qi("ready"),ki()}return}ce.departure&&(Ea(),ee=!1);let Kt=lc(P);if(qi(Kt),te)return;if(_===1&&$e&&P.ordered&&P.done.length+1>=M-I.size)Ue(null);else if($e&&P.ordered&&O>=0&&!Z.aiming)Ue({ids:[O],hold:1.72,action:"speech"});else if(_===1&&P.verdict&&K!=null)Ue({ids:[K],hold:1.3,action:P.verdict});else if(_===2&&P.duel&&P.duel.every(st=>st>=0))(!ce.duel||P.duel.join()!=ce.duel.join())&&Ue({ids:P.duel,hold:1.25,action:"pair"});else if(_===2&&qt){let st=P.action.by;st>=0&&P.action.kind!=="start"&&js(R[st]);let pt=V.find(xt=>xt.from===st);U=st,H=null,rt=y+1.04,pt&&["take","aim","taser"].includes(P.action.kind)?(H=pt.to,rt=y+2.32,Ue({ids:[pt.from,pt.to],hold:.86,action:"pair"})):Ue(null)}else Ue(null)}function Ko(P){let Z=R[P];Z&&!Z.vacant&&!ae&&!I.has(P)&&!Z.motion&&(Z.hello==null||y-Z.hello>=1.36)&&(Z.hello=y)}function gu(P,Z){if(!b||!xe||Re||ae||D==="march")return;if(N>.001||Ae){Ue(null);return}se=!0;let ce=Y0(P,Z,g),he=_e-ye();function re(Ee,He){let Ge=dc(xe,0);return Ge.angle=ye()+Ee,Nd(Ge,Ee,_===0&&M>=6,He,g),qe.fits(at=>{let vt=R[at],ot=vt.root.position,$e=wo(Ge,ot.x,ot.y,ot.z),Ut=Gt((vt.height+.03)*Math.cos(Ge.pitch)*p/Ge.height,20,p*.6);return{x:$e.x*d,y:$e.y*p,body:Ut}},d,x,v)}function Ce(Ee){let He=ce.yaw*Ee,Ge=ce.tilt*Ee;return re(He,Ge)&&re(ct(he,He,.5),ct($,Ge,.5))}let Se=1;if(!b.departure&&!Ce(1)){Se=0;for(let Ee=.5;Ee>=1/64;Ee/=2)Ce(Se+Ee)&&(Se+=Ee)}ie=ye()+ce.yaw*Se,Q=ce.tilt*Se}function vu(){(Ae||N>0)&&Ue(null)}function xu(P){if(!Ae)return!1;if(P.gun&&V.some(Ee=>Ee.from===P.i))return!0;let Z=r.top-r.bottom,ce=Ee=>Fe(Ee.root.position.clone().add(Et(0,Ee.height*.55,0))),he=ce(P),re=p/Z,Ce=Fe(P.root.position).y-Fe(P.root.position.clone().add(Et(0,P.height,0))).y,Se=Ae.ids.map(Ee=>ce(R[Ee]));if(Ae.action==="speech"){let Ee=R[Ae.ids[0]],He=Fe(Ee.root.position),Ge=Fe(Ee.root.position.clone().add(Et(0,Ee.height,0)));if((he.x<Ce*.33||he.x>d-Ce*.33)&&Ce>(He.y-Ge.y)*.865)return!0}if(Se.length===2){let[Ee,He]=Se,Ge=He.x-Ee.x,at=He.y-Ee.y,vt=Gt(((he.x-Ee.x)*Ge+(he.y-Ee.y)*at)/(Ge*Ge+at*at||1)),ot=Math.hypot(he.x-Ee.x-vt*Ge,he.y-Ee.y-vt*at),$e=A[Ae.ids[0]].side===A[Ae.ids[1]].side,Ut=A[Ae.ids[0]].z,qt=A[Ae.ids[1]].z;if($e&&A[P.i].side===A[Ae.ids[0]].side&&A[P.i].z>Math.min(Ut,qt)&&A[P.i].z<Math.max(Ut,qt)||ot<Math.max(re*1.43,Ce*.76+10)||Ce>re*1.98||he.y>p*.63||Math.abs(Ut-qt)>5.5)return!0}return he.y+Ce*.45>p*.78||Ce>p*.52?!0:Se.some(Ee=>Math.abs(Ee.x-he.x)<re*1.61&&Math.abs(Ee.y-he.y)<re*2.16)}function _u(P,Z,ce){if(ae||Re||te||b.departure)return P.nameAlpha=1;let he=Ae?.action==="pair",re=ge?.eye&&ge.to===1,Ce=Z&&(Ae?.action!=="speech"||O===P.i),Se=!re||P.nameAlpha>0||ge.progress>(he?.86:.94),Ee=!Ae||Ce&&Se&&(!he||N>.64),He=Math.min(.4,ce*(Ee?7:10)),Ge=P.nameAlpha=Gt(P.nameAlpha+(Ee?He:-He));if(Ge!==(Ee?1:0)&&(Be=!0),!Ae)return Ge;let at=he?Math.max(1-ze(N/.12),ze((N-.51)/.29)):1;return Math.min(Ge,at)}function yu(P,Z,ce,he){let re=P.i,Ce=P.root.position,Se=!te&&L.includes(re)||_===0&&D==="select"&&J.includes(re),Ee=re===O&&!te,He=_===0&&!Ae&&["march","ready","win","lose","back"].includes(D),Ge=He?Se:!!Ae?.ids.includes(re),at=Ge?0:ze((N-.18)/.46),vt=N>.055&&Ae,ot=!Ge&&vt&&xu(P),$e=He||ot?at:0,qt=(Ae?.action==="speech"||Ae?.action==="pair"&&ge?.eye)&&N>.18&&!ae?ct(P.fadeLevel||0,$e,1-Math.exp(-ce*(Ge?27:19))):$e,Kt=P.fadeLevel=qt>.994?1:qt<.006?0:qt,_i=Kt>=1;if(P.root.visible=!_i&&!P.vacant,P.shadow.material.opacity=.64*(1-Kt),P.fade&&P.fade(1-Kt),_i){P.nameAlpha=0,j[re]=null,P.cover=null;return}let st=_===2&&V.find(Zi=>Zi.from===re),pt=st&&R[st.to].root.position,xt=0,Qt=P.face;if(P.motion){let{trip:Zi,at:Su}=P.motion,wu=Z-Su,Aa=Ud(Zi,wu);if(Ce.copy(So(Zi,wu)),wu>=Zi.delay&&Aa<1){xt=Math.sin(Aa*Zi.length*5.17)*Math.min(1,Math.sin(Rt*Aa)*4);let tp=Zi.sample(Aa-.018),ip=Zi.sample(Aa+.018);Qt=Math.atan2(ip.x-tp.x,ip.z-tp.z)}Ce.y=T.floor(Ce.z,Ce.x)+.069*Math.abs(xt),(Aa>=1||ae)&&(P.motion=null,Ce.copy(P.target),He&&Se&&!ee&&(Qt=Je(P)))}else He&&Se&&!ee&&(Qt=Je(P));_===1&&(Qt=P.face*1.6,Ge&&(Qt=ct(Qt,-Math.sign(Ce.x)*.92,N))),_!==1&&Ae?.action==="speech"&&Ge&&(Qt=ct(P.face,Ae.eye.angle,N)),st&&(Qt=Math.atan2(pt.x-Ce.x,pt.z-Ce.z));let Ni=Qt-P.facing;P.facing+=Math.atan2(Math.sin(Ni),Math.cos(Ni))*(ae?1:1-Math.exp(-11*ce)),P.root.rotation.y=P.facing;let ti=ae?0:Math.sin(Z*1.59+re*1.72),Fi=P.ping==null?1:Z-P.ping,qs=ae?0:_===0?.43*Gt(1-Fi/.89)**2:.2*ze(Fi/.11)*(1-ze((Fi-.11)/(qn-.11))),Xi=I.has(re);if(P.head.rotation.z=P.body.rotation.y=P.left.rotation.y=P.right.rotation.y=0,P.head.rotation.y=Xi?-.42:ti*.065,P.head.rotation.x=Xi?.29:ti*.025,P.body.position.y=Xi?-.028:ti*.009,P.left.rotation.z=-.115-(D==="speak"&&Ee?.19:0),D==="speak"&&Ee&&!ae&&(P.left.rotation.z-=N*(.216+.082*Math.sin(3.8*Z))),P.right.rotation.z=.13,P.left.rotation.x=xt*.62,P.right.rotation.x=-xt*.62,P.gun){let Zi=st?1:0;P.cock=ae?Zi:ct(P.cock||0,Zi,1-Math.exp(-11*ce)),P.right.rotation.z=.15*(1-P.cock),P.right.rotation.x=-P.cock*Rt*.492,P.gun.wrist.visible=!!st}if(!ae&&!Xi&&P.hello!=null&&!P.motion&&(Z-P.hello>=1.39?P.hello=null:G0(P,X,Z,Se&&He)),P.props){let Zi=D==="march"&&!Re&&!ae?ze((N-.62)/.29):1,Su=He&&Se&&!P.motion&&!ee?Zi:0;P.props(ae?0:Z,Su,L.indexOf(re),L.length,fe,Xe*(1-fe))}P.footA.rotation.x=-xt*.71,P.footB.rotation.x=xt*.71;let bu=!!te&&te.includes(re),Qf=_===0&&D==="speak"&&Ee,gv=Se||Ee&&_!==2&&!Qf;P.mark.material.opacity=Xi?0:(gv?.71:bu?.22:0)+qs;let Xs=Fe(Ce),Mu=Fe(Ce.clone().add(Et(0,P.height+.03,0))),ep=Math.max(9,(Xs.y-Mu.y)*.395)+2;P.cover=P.root.visible?{left:Xs.x-ep,right:Xs.x+ep,top:Mu.y-3,bottom:Xs.y+2}:null;let vv=Ge&&(He&&N>.81||Ae?.action==="pair"&&N>.4),xv={picked:J.includes(re),team:!te&&L.includes(re),focus:Ee||vv,speaking:Qf,candidate:b.seats[re].tag==="候选",done:G.has(re),eligible:bu,dim:!!te&&!bu},_v=He?N>.82&&Ge:_===2&&!!Ae&&N>.4,yv=_u(P,Ge,ce)*Me;j[re]=qe.block(ue,re,b,xv,{foot:Xs,tip:Mu,side:A[re].side,alpha:yv,close:_v,follow:he,detail:he?N:0,compact:He&&Se&&!ee,walk:!!P.motion},{w:d,h:p,bottom:v,head:x,scale:m,narrow:g,id:_})}function z(P=!1){if(_!==2||!V.length)return;S.updateMatrixWorld(!0);let Z=new Map;for(let he of V){let re=R[he.from],Ce=R[he.to],Se=re.gun;if(!re?.root.visible||!Ce)continue;let Ee=V.some(st=>st.to===he.from&&st.from===he.to),He=Se.wrist.getWorldPosition(Et()),Ge=Ee?Ce.gun.wrist.getWorldPosition(Et()):Ce.root.position.clone().add(Et(0,.873,0)),at=Ge.clone().sub(He).normalize(),vt=Et(0,1,0).cross(at).normalize(),ot=at.clone().cross(vt),$e=new Ft().makeBasis(vt,ot,at);if(Se.hand.quaternion.setFromRotationMatrix($e).premultiply(Se.wrist.getWorldQuaternion(new yr).invert()),Se.hand.updateMatrixWorld(!0),!Ce.root.visible)continue;let Ut=Fe(Se.tip.getWorldPosition(Et())),qt=Fe(Ge),Kt=Et().setFromMatrixColumn(r.matrixWorld,0).multiplyScalar(.56),_i=Fe(Ge.clone().add(Kt));Z.set(he.from,{a:Ut,b:qt,reciprocal:Ee,inset:Math.hypot(qt.x-_i.x,qt.y-_i.y)+1.4})}if(P)return;let ce=j.map(he=>he?.visible?{left:he.left-2,right:he.right+2,top:he.top-2,bottom:he.bottom+2}:null);for(let he of V){let re=Z.get(he.from);if(!re)continue;let Ce=$0(he.from,he.to,re.reciprocal,b.duel);if(!Ce)continue;let Se=Ae&&Ae.ids.includes(he.from)&&Ae.ids.includes(he.to),Ee=he.from===O||re.reciprocal&&he.to===O,He=(Se?1:1-ze(N/.44))*(V.length>2&&!Ee?.75:1);if(He<.015)continue;let Ge=re.reciprocal?Z.get(he.to)?.a:re.b;if(!Ge)continue;let at=[];for(let ot of R)ot.i!==he.from&&ot.i!==he.to&&ot.root.visible&&ot.cover&&at.push(ot.cover),ce[ot.i]&&at.push(ce[ot.i]);let vt=re.reciprocal?3:re.inset;j0(ue,W0(re.a,Ge,vt,Ce.both),at,He*Ce.weight,g)}}function Y(P,Z){if(!b||!Z||!d||!p)return[];ue=Z;let ce=f==null?0:Gt((P-f)/1e3,0,.175),he=l==null;if(he||f==null||Math.abs(P-l)>=15e3){let pt=uc(),xt=_===0?.62:_===1?.29:.13;l=P,a.set(12*pt.x,12+8*pt.altitude,4),s.set(pa[_].key).lerp(o.set(11323903),xt*(1-pt.day)).lerp(o.set(16755817),xt*pt.warmth).lerp(o.set(16775665),xt*pt.white)}let re=he||ae?1:1-Math.exp(-ce*1.8);n.position.lerp(a,re),n.color.lerp(s,re),y+=ce,f=P;let Ce=y,Se=y-k;ke(),D==="march"&&Se>=me&&(qi("ready"),Se=0),_===0&&(D==="win"||D==="lose")&&!ee&&(Se>=.99&&N>.001&&!ge&&lt(0,1.02),Se>=Ws&&Ta());let Ee=1-Math.exp(-(se?13:8.4)*ce);if(_e+=Ee*(ie-_e),$+=Ee*(Q-$),_===0){let pt=D==="win"||D==="lose";Xe=ct(De,pt?1:0,ae?1:ze(Se/(pt?1.06:.66))),fe=ct(be,D==="lose"?1:0,ae?1:ze(Se/(pt?.46:.73)))}if(_===0){let pt=fe*Xe;c.intensity=pa[0].ambient*(1-.49*pt),n.intensity=pa[0].light*(1-.42*pt),h.intensity=1.91*(1-.17*pt)}Ke();let He=D==="march"?ze(Se/Math.max(.1,me)):["ready","win","lose"].includes(D)?1:0,Ge=!ae&&_===2&&y<rt,at=T.step(ae?0:y,{shot:N,eye:X,w:d,h:p,header:x,gate:Xe,publicAim:Ge?H:null,march:He,loss:fe,focus:Ge?U:O,selected:L,gone:I,state:Ge?H==null?"noted":"armed":D,history:F,age:Se,active:K,spoken:G,still:ae,snapLights:Le,dt:ce,subjects:Ae?.ids||[],fixed:ae||Re,onThunder:t,cast:_===2?R:null,height:R[Ge?U:O]?.height});Le=!1,C&&C(ae?0:y,X.pitch,at);let vt=_===2?at*.48:0;if(_===2){let pt=vt*(1-.33*N);c.intensity=pa[2].ambient+pt*.87,n.intensity=pa[2].light+pt*1.51,h.intensity=1.044+pt*.067}let ot=_===0&&b.departure&&!ae,$e=ot&&(D==="march"||ge||b.verdict&&!ee||L.some(pt=>{let xt=R[pt];return xt.motion||Math.cos(xt.facing-(ee?xt.face:Je(xt)))<.996}));Me=ot?$e?0:Gt(Me+ce*7):1,Be=!1;let Ut=!b.departure&&(!!Ae||se||Math.abs(_e-ye())+Math.abs($)>1e-4);for(let pt of R)yu(pt,Ce,ce,Ut);Ut||qe.layout(j,d,x,v,!b.departure);let Kt=_===1&&Se<4.4&&K!=null&&(D==="caught"||D==="miss")?R[K]:null,_i=E(Ce,!!Kt,Kt?.root.position,ae,Re||ae,Kt?.height),st=()=>{z();for(let pt of j)pt&&qe.draw(ue,pt,_i&&_i.point!==R[pt.i].root.position?_i.power:0)};return _===2&&V.length&&z(!0),e(i,r,_,Ce,_i,N,vt),st(),j}function oe(){f=null,We()}function le(){S&&gs(S),S=null,R=[],b=null,j=[],ue=null,n.shadow.dispose?.()}return{accept:Yo,resize:Ze,frame:Y,wave:Ko,pan:gu,release:We,pause:oe,overview:vu,dispose:le,hit:(P,Z)=>H0(j,P,Z),zoom:()=>N,active:()=>!ae&&(!!ge||!!Ae||Be||D==="march"||!!se||R.some(P=>P.motion||P.hello!=null)||y-k<2.5),view:()=>({phase:D,zoom:N,focus:O,gate:Xe,loss:fe,actors:R.map(P=>[P.root.position.x,P.root.position.z])})}}function _c(e,t=!1){if(t)return C0(e);let i={alpha:!0,antialias:!0,powerPreference:"high-performance"},r=e.getContext("webgl2",i);if(!r)throw Error("Use software surface");let n=new a0({canvas:e,context:r,...i});return n.shadowMap.enabled=!0,n.shadowMap.type=Qh,n.outputColorSpace=ci,n.setClearColor(0,0),[n,A0(n)]}function Gd(e,{paused:t,thunder:i,preview:r=!1}={}){let n=e.parentElement,a=e.closest(".parlor"),s=document.createElement("canvas"),o=document.createElement("canvas"),l=o.getContext("2d");e.replaceChildren(s,o);let c=null,h,d,p,x=!0,v=!1,m=0,g=0,u=!0,y=null,f=null,_=[],M,b=0,w=0,E=0,S=0,T=0,C=!0,R=!1,A=1,L=[];function D(X,K,ae,N){X.addEventListener(K,ae,N),L.push(()=>X.removeEventListener(K,ae,N))}function k(X){if(c){try{h.dispose?.(),c.dispose()}catch{}c=null}if(X){let K=document.createElement("canvas");e.replaceChildren(K,o),[d,h]=_c(K,!0)}else[c,h]=_c(s),d=c;e.dataset.surface=c?"gl":"cpu",w=0,E=0,u=!0}try{k(!1)}catch{k(!0)}p=L1((...X)=>h(...X),i);function O(){let X=e.getBoundingClientRect(),K=Math.round(X.width),ae=Math.round(X.height);if(!ae||!K)return!1;let N=r?null:n.querySelector(".board-inner");if(!r&&!N)return!1;let ge=N?.getBoundingClientRect()||X;return S=Math.max(0,ge.top-X.top),T=Math.max(0,X.bottom-ge.bottom),A=Math.min(devicePixelRatio||1,2,1700/Math.max(K,ae)),(w!==K||E!==ae)&&(w=K,E=ae,d.setPixelRatio(c?Math.min(A,1.75):A),d.setSize(K,ae,!1),o.width=Math.round(A*K),o.height=Math.round(A*ae)),p.resize(K,ae,S,T),f&&(f.style.cssText="left:"+(X.left-ge.left)+"px;top:"+(X.top-ge.top)+"px;width:"+K+"px;height:"+ae+"px"),u=!1,!0}function I(X){for(let[K,ae]of _.entries()){let N=X[K],ge=!!N?.visible;if(ae.hidden===ge&&(ae.hidden=!ge),!ge)continue;let Re=Math.floor(Math.min(N.left,N.x)),Xe=Math.floor(Math.min(N.top,N.y)),fe=Math.ceil(Math.max(N.right,N.x+N.w)),De=Math.ceil(Math.max(N.bottom,N.y+N.h)),be="left:"+Re+"px;top:"+Xe+"px;width:"+(fe-Re)+"px;height:"+(De-Xe)+"px";ae._bounds!==be&&(ae._bounds=be,ae.style.cssText=be)}}function F(){m&&cancelAnimationFrame(m),m=0,C=!1,p.pause(),M=null}function V(){return document.hidden||t?.()||!e.isConnected}function G(){if(x){if(c)try{k(!0),J(performance.now());return}catch{}F(),v=!0,e.hidden=!0,n.classList.remove("painted");for(let X of _)X.hidden=!1,X.style.cssText=""}}function J(X){if(u&&!O())return;l.setTransform(A,0,0,A,0,0),l.clearRect(0,0,w,E);let K=p.frame(X,l);r||I(K),n.classList.add("painted"),e.dataset.camera=p.zoom()>.06?"focus":"overview",g=X}function _e(X){if(m=0,!x||v)return;if(V())return F();let K=y?.options.still?6:c?p.active()?40:24:12;if(u||X-g>=1e3/K)try{J(X)}catch(ae){console.warn("Scene fallback",ae.name),G()}!v&&!y?.options.still&&ie()}function ie(){!x||v||!y||V()||(C||(C=!0,u=!0),m||(m=requestAnimationFrame(_e)))}let $=typeof ResizeObserver<"u"?new ResizeObserver(()=>{u=!0,ie()}):null;$?.observe(e);function Q(X,K={}){if(!x)return;let ae=n.querySelector(".scene-keys");if(f!==ae&&($?.disconnect(),$?.observe(e),f=ae,f&&$?.observe(f.parentElement),_=f?[...f.children]:[],u=!0),!v){y?.options.chosen?.length&&!K.chosen?.length&&V()&&l.clearRect(0,0,o.width,o.height),y={view:X,options:K};try{if(u&&!O())return;p.accept(X,{...K,restore:K.restore||R}),R=!1,V()||J(performance.now())}catch(N){console.warn("Scene update fallback",N.name),G()}ie()}}function se(X){let K=e.getBoundingClientRect();return[X.clientX-K.left,X.clientY-K.top]}D(n,"pointerdown",X=>{!X.isPrimary||X.button!==0||X.target.closest(".seat")||!r&&!X.target.closest(".board-inner")||(M={x:X.clientX,y:X.clientY,k:X.pointerId})}),D(n,"pointermove",X=>{if(!M||X.pointerId!==M.k)return;let K=X.clientX-M.x,ae=X.clientY-M.y;Math.hypot(K,ae)<5&&!M.gesture||(M.gesture||n.setPointerCapture?.(X.pointerId),M.gesture=!0,p.pan(K/w,ae/E))});let me=()=>{M&&(M.gesture&&(b=performance.now()+308),M=null,p.release())};return D(n,"pointercancel",me),D(n,"pointerup",me),D(n,"lostpointercapture",me),D(n,"click",X=>{if(v||V()||X.detail===0||!r&&!X.target.closest(".board-inner"))return;if(performance.now()<b){X.stopPropagation();return}let K=_.indexOf(X.target.closest(".seat")),ae=p.hit(...se(X))||(K<0?null:{index:K,label:!1});if(!ae){p.zoom()>.01&&p.overview(),X.stopPropagation();return}let N=_[ae.index];if(r||!ae.label&&!y.options.aiming&&(N?.dataset.act==="guestInfo"||N?.dataset.act==="seat"||N?.dataset.act==="removeBot"||!N?.dataset.act)){p.wave(ae.index),X.stopPropagation(),ie();return}if(!N||N.tagName!=="BUTTON"||N.disabled){X.stopPropagation();return}X.target.closest(".seat")!==N&&(X.stopPropagation(),N.click())},!0),D(s,"webglcontextlost",X=>{X.preventDefault(),x&&c&&G()}),D(document,"visibilitychange",()=>{document.hidden?(R=!0,F()):(y&&Q(y.view,{...y.options,restore:!0}),ie())}),D(window,"resize",()=>{u=!0,ie()}),{update:Q,overview:p.overview,refresh(){V()?F():ie()},dispose(){x&&(x=!1,F(),$?.disconnect(),L.forEach(X=>X()),p.dispose(),h.dispose?.(),c&&(c.dispose(),c.forceContextLoss?.()),e.replaceChildren(),n.classList.remove("painted"))}}}var bc=10380867,hr=15841890,Di=16767627,Ao=1842476,Wi=16764530,ma=8384228,yc=16734012,V4={avalon:{rock:5588545,stone:15055475,base:3616836,edge:16300370,water:4032143,bright:16767866},undercover:{rock:2114635,stone:7391930,base:1125434,edge:14791533,water:1402741,bright:9764850},cipher:{rock:2434619,stone:13396818,base:2236727,edge:13533271,water:3159628,bright:16740430}},Gn={avalon:{title:"日蚀王庭",name:"阿瓦隆",yaw:-.42,pitch:.4,sky:"#ffb44b",light:"#ffdc85",dark:"#54251b"},undercover:{title:"假面之夜",name:"谁是卧底",yaw:-.35,pitch:.37,sky:"#46dfd3",light:"#b2fff5",dark:"#0a464e"},cipher:{title:"雾港警署",name:"无间风云",yaw:.38,pitch:.38,sky:"#ff5049",light:"#ffd7a2",dark:"#641525"}};function G4(e,t){let{drum:i,at:r,box:n}=e,a=V4[t];i(0,-57,0,123,13,bc,24,153,B),i(0,-44,0,156,7,a.base,24,158),i(0,-37,0,160,4,hr,32,171,B),i(0,-33,0,171,20,a.base,32,187),i(0,-16,0,185,4,a.edge,32,190,B),i(0,-12,0,189,10,Ao,40,189),i(0,-3,0,190,3,Di,48,188,B),i(0,0,0,184,1,a.water,48,184,vo);let s=On(208),o={avalon:[8436653,2910580,3571856,16109193],undercover:[3185049,1261399,1997184,16502149],cipher:[6699077,1910585,8533048,16747097]}[t];for(let l=0;l<320;l++){let c=s()*dt,h=60+s()*112,d=Math.cos(c)*h,p=Math.sin(c)*h,x=2+s()*14,v=.5+s()*1.6,m=o[l%13===0?3:l%3];e.face([[d-x,1.2,p],[d,1.2,p+v],[d+x,1.2,p],[d,1.2,p-v]],m,l%13===0?Qe:0)}for(let l=0;l<36;l++)r(0,0,0,dt*l/36,()=>{let c=l%3===0;n(0,c?-11:-9,189,c?5:2,c?7:3,2,c?a.bright:a.edge,c?Qe:B),c&&n(0,-29,180,17,8,3,a.edge,B)})}function ys(e,t,i,r,n,a=3233600){let{drum:s}=e;s(t,i,r,n*.05,n*.45,5718832,5);for(let o=0;o<3;o++)s(t,i+n*(.18+o*.2),r,n*(.23-o*.035),n*.42,o===2?a+791046:a,7,0)}function mn(e,t,i,r,n=1,a=Wi){let{drum:s,glow:o}=e;s(t,i,r,3*n,20*n,bc,6,1.4*n,B),s(t,i+18*n,r,3*n,8*n,a,6,4*n,Qe),s(t,i+26*n,r,5*n,5*n,hr,6,0,B),o(t,i+22*n,r,24*n,a,.77)}function Eo(e,t,i,r,n,a,s,o,l=!1){for(let c=0;c<n;c++)e.at(0,0,0,dt*c/n,()=>{e.pane(0,t,i,a+3,s+2,Ao,0),e.pane(0,t+1,i+.6,a,s,o),l&&e.face([[-a/2,t+s,i+.6],[a/2,t+s,i+.6],[0,t+s+6,i+.6]],o,Qe),c%2===0&&e.glow(0,t+s*.5,r,a*2.3,o,.42)})}function $4(e,t){let{at:i,drum:r,box:n,glow:a,beam:s,flag:o,accent:l}=e,c=On(781),h=3360090,d=14069369,p=15648130;r(0,1,-13,127,43,6837579,14,114,0,9275991);for(let v=0;v<18;v++){let m=v*dt/18,g=112+c()*19,u=15+c()*28,y=Math.cos(m)*g,f=Math.sin(m)*g-13;f>58&&Math.abs(y)<42||(r(y,1,f,24+c()*10,u,c()>.4?10188628:7561547,6,18+c()*11,0,8881736,m),v%3!==1&&ys(e,y,u,f,27+c()*24))}r(0,42,-14,108,5,p,12,106,B),r(0,47,-14,100,4,8546379,12,99,0,13738352);function x(v,m,g,u,y,f,_=Wi,M=!1){i(v,g,m,0,()=>{let b=u>=20?10:8;r(0,0,0,u+4,7,bc,b,u+2,B),r(0,7,0,u,y-7,d,b,u*.88),r(0,y-8,0,u,4,Di,b,u,B),r(0,y-4,0,u,5,6638404,b,u+3),r(0,y,0,u+4,4,p,b,u+3,B),Eo(e,y-27,u*.93,u,b,u*.19,12,_,!0),y>80&&(r(0,y-50,0,u,3,hr,b,u,B),Eo(e,y-81,u*.94,u,b,u*.17,17,16689225,!0)),r(0,y+4,0,u+6,f*.78,h,b,u*.21),r(0,y+4+f*.78,0,u*.27,f*.22,hr,b,0,B);for(let w=0;w<b;w+=2){let E=dt*w/b;s([Math.sin(E)*(u+5),y+5,Math.cos(E)*(u+5)],[0,y+f+5,0],.95,Di,3,B)}r(0,y+f+3,0,1.3,M?24:8,Di,5,1,B),M?o(0,y+f+26,0,36,"#c23c28"):a(0,y+f+11,0,8,Di,.53)})}r(-7,50,-34,56,56,9855821,8,51),r(-7,106,-34,54,6,Di,8,55,B),x(-7,-34,109,30,75,59,Wi,!0);for(let v=0;v<10;v++)i(-7,0,-34,v*dt/10,()=>{n(0,109,28,4,46,4,15122291,B),n(0,51,54,6,58,6,14724200),e.pane(7,65,54,4,25,16767857)});x(46,-48,52,16,92,44),x(-58,-31,50,19,77,48),x(12,-80,52,15,85,46),x(-87,10,42,14,53,36),x(76,16,47,20,63,54);for(let v=-3;v<=3;v++)v&&i(0,0,-11,v*.355,()=>{n(0,49,82,30,26,12,d),n(0,74,82,32,3,15,hr,B);for(let m=-1;m<=1;m++)n(m*10,77,83,5,6,11,p);e.pane(0,56,88.4,4,12,16752190)});for(let v of[-1,1])x(25*v,61,49,14,45,31);n(0,50,55,29,40,17,10972479),n(0,87,55,30,4,19,hr,B),e.pane(0,50,64,17,25,16756032),e.face([[-8.5,75,64],[8.5,75,64],[0,83,64]],Wi,Qe),a(0,65,68,47,16757572,.92),t?.gate&&t.gate(e);for(let v=0;v<11;v++)n(0,42-v*3.5,76+8.4*v,28,7,9,10519392,0,15715205);for(let v of[-17,17])if(s([v,55,75],[v,20,163],2.4,hr,5,B),!t?.gate)for(let m=0;m<4;m++)mn(e,v,48-m*11,81+25*m,.64);for(let[v,m,g]of[[-99,47,41],[85,57,42],[-58,62,50],[26,84,34],[-95,-60,45]])ys(e,v,43,m,g),ys(e,v-12,44,m+4,g*.7,4744522);for(let v=0;v<8;v++){let m=v*2.41;r(160*Math.cos(m),.8,160*Math.sin(m),9+v%3,7,6447187,5,4)}l("birds",0,0,0,{count:5})}function W4(e,t){let{at:i,drum:r,box:n,roof:a,beam:s,pane:o,flag:l,glow:c,accent:h}=e,d=15190943,p=3310983,x=9684910,v=1324617;function m(y,f,_,M,b,w){n(y,f,_,M,b,w,v),n(y,f+b,_,M+4,4,w+5,hr,B,x)}function g(y,f,_,M){let b=0;for(let w=1;w<=5;w++){let E=w*Math.PI/10,S=M*(Math.sin(E)-Math.sin(b));r(y,f+M*Math.sin(b),_,M*Math.cos(b),S,p,16,w===5?0:M*Math.cos(E),Jt);for(let T=0;T<8;T++){let C=T*dt/8,R=A=>[y+(M+1)*Math.cos(C)*Math.cos(A),f+(M+1)*Math.sin(A),_+(M+1)*Math.sin(C)*Math.cos(A)];s(R(b),R(E),1.15,Di,4,B)}b=E}r(y,f+M,_,M*.22,4,hr,10,M*.24,B),r(y,f+M+4,_,M*.15,10,ma,8,M*.13,Qe),r(y,f+M+14,_,M*.18,13,Di,8,0,B),c(y,f+M+10,_,22,ma,.75)}function u(y,f,_,M,b,w){for(let E=0;E<=M;E++){let S=y+b*E;r(S,f,_,3,w,d,8,2.7),n(S,f+w-6,_,8,6,8,Di,B),E<M&&(s([S,f+w-6,_],[S+b*.5,f+w+1,_],2,d),s([S+b*.5,f+w+1,_],[S+b,f+w-6,_],2,d),o(S+b/2,f+4,_-5,7,w*.54,Wi),c(S+b/2,f+11,_,17,Wi,.64))}n(y+M*b/2,f+w,_,M*b+8,5,8,d,B)}m(0,1,-36,209,15,131),m(-74,1,11,88,9,74),m(93,1,5,58,9,61),r(8,20,-42,64,65,v,12,62),r(8,82,-42,65,6,d,16,65,B),r(8,88,-42,58,29,6068114,16,57),i(8,88,-42,0,()=>Eo(e,4,58,58,16,7,17,ma,!0)),r(8,115,-42,61,6,Di,16,61,B),g(8,121,-42,57),n(2,19,6,118,46,54,v),n(2,63,6,128,7,61,d),a(2,70,6,122,25,59,27,8,p,Jt),u(-50,20,42,6,18,38);for(let y of[-46,54])r(y,62,16,22,31,v,12,21),i(y,62,16,0,()=>Eo(e,7,22,22,8,5,15,Wi)),r(y,90,16,24,5,Di,12,24,B),g(y,95,16,22);i(-81,13,4,0,()=>{n(0,0,0,31,138,31,10450519);for(let y of[-15,15])for(let f of[-15,15])n(y,0,f,4,140,4,d);for(let y=0;y<4;y++)i(0,0,0,y*dt/4,()=>{for(let f=0;f<3;f++)o(0,35+27*f,15.7,5,12,3288120,0);o(0,109,15.7,14,14,ma)});n(0,135,0,40,7,40,Di,B),t?.bell?t.bell(e):n(0,142,0,22,37,22,Wi,Qe);for(let y of[-13,13])for(let f of[-13,13])n(y,141,f,5,34,5,d);n(0,174,0,38,6,38,Di,B),a(0,180,0,43,56,43,0,0,2653053,Jt),s([0,236,0],[0,254,0],1.5,Di,5,B),l(0,253,0,27,"#50dfbc"),c(0,156,0,54,Wi,.86)}),i(83,19,-39,0,()=>{n(0,0,0,36,58,55,v),u(-14,0,33,2,14,34),g(0,58,0,27)}),i(8,0,-42,Math.PI,()=>{Eo(e,33,63,64,16,7,27,Wi,!0);for(let y=0;y<16;y++)i(0,0,0,(y+.5)*dt/16,()=>{n(0,20,63,4,62,4,d),n(0,66,63,7,9,7,hr,B)})});for(let y of[-112,-124,-135])mn(e,-42,1,y,.95,ma);for(let y of[-77,-50,32,58])ys(e,y,9,-99,31+Math.abs(y)/4,1527372);for(let y=-6;y<=6;y++){let f=14+28*Math.cos(y/6*Math.PI/2),_=y*15;n(_,f-5,75,15.5,6,28,7180162,0,d),y%3===0&&n(_,1,75,11,f-5,22,4681841);for(let M of[62,88])n(_,f,M,2.7,9,2.7,hr,B),y<6&&s([_,f+9,M],[_+15,23+28*Math.cos((y+1)/6*Math.PI/2),M],1.7,hr,4,B);y%4===0&&mn(e,_,f,88,.72,ma)}for(let y=0;y<5;y++)ys(e,115+y*6,1,45-y*20,37+y%2*17,1267546),ys(e,-128+y*5,1,-45-y*13,28+y*4,2313549);for(let y of[-120,125]){let f=()=>{let _=[[-48,20,0],[-38,7,0],[-19,5,0],[19,5,0],[38,8,0],[47,19,0]];for(let M=0;M<_.length-1;M++){let[b,w]=_[M],[E,S]=_[M+1];n((b+E)/2,0,0,E-b,Math.min(w,S),10,Ao);for(let T of[-1,1])s([b,w,T*5],[E,S,T*5],1.4,Di,4,B)}n(0,5,0,18,6,12,10631232),mn(e,27,8,0,.62)};y===125&&t?.gondola?t.gondola(e,f):i(y===125?10:0,1,y,.12,f)}for(let y=0;y<5;y++)mn(e,Math.cos(y*1.25)*149,2,Math.sin(y*1.25)*147,.77,y%2?Wi:ma);h("lanterns",0,0,0,{count:12})}function j4(e,t){let{at:i,drum:r,box:n,beam:a,roof:s,pane:o,face:l,glow:c,accent:h}=e,d=4666949,p=2639448,x=2368314,v=On(218),m=16733006;function g(u,y,f,_,M,b,w,E=0){i(u,0,y,0,()=>{if(n(0,6,0,f,M-6,_,b,0,6636372),n(0,M-5,0,f+1.6,4,_+1.6,Ao),n(0,M,0,f*.74,5,_*.78,4999256),E===1){for(let S=0;S<3;S++)n(0,M+S*8,0,f*(.8-.18*S),9,_*(.8-.18*S),8606036);a([0,M+20,0],[0,M+48,0],1.1,bc,5,B),r(0,M+45,0,2.3,4,m,5,1,Qe),c(0,M+47,0,19,yc,.85)}else if(E===2){n(0,M-.4,0,f+1.2,2,_+1.2,m,Qe);for(let S of[-1,1])n(S*f*.47,13,_*.501,1.5,M-12,2,m,Qe)}for(let S=0;S<4;S++)i(0,0,0,dt*S/4,()=>{let T=S%2===0?f:_,C=(S%2===0?_:f)/2+.28;for(let R=0;R<w;R++){let A=(R-(w-1)/2)*(T-6)/w;o(A,12,C-.18,(T-8)/w*.76,M-18,1515055,0);for(let L=19;L<M-9;L+=11){if(v()<.51)continue;let D=v();o(A,L,C,(T-6)/w*.59,4.5,D<.56?16757607:D<.8?m:7061217,Qe)}}if(E===3)for(let R=0;R<2;R++){let A=R*M*.41+11,L=(R+1)*M*.41+11;for(let D of[-1,1])a([-D*T*.49,A,C+1],[D*T*.49,L,C+1],1.17,16762020,4,Qe)}})})}r(0,1,-52,112,9,d,14,111),n(0,1,-9,254,12,84,p),n(0,11,-9,253,2.6,84,15114861,B);for(let u of[[-101,-42,28,33,107,p,3,1],[-68,-82,31,30,161,d,4,2],[-31,-56,37,37,210,x,4,3],[7,-95,24,28,134,p,3,0],[51,-64,46,43,221,d,5,1],[94,-42,29,32,150,x,3,2],[2,-38,33,39,103,d,4,0],[-75,-20,34,30,72,d,3,0],[61,-14,35,36,94,p,4,2],[112,-11,26,35,63,d,3,0],[-100,15,22,21,44,p,3,2],[22,1,33,28,61,Ao,3,1]])g(...u);for(let u=-5;u<=5;u+=2)mn(e,u*22,13,33,.69,16760691);n(0,13,28,247,3,3,m,Qe),i(t?.landscape?62:-33,13,t?.landscape?24:8,0,()=>{r(0,0,0,16,63,11301203,8,11);for(let u=0;u<3;u++)r(0,15+u*17,0,15-u,4,yc,8,14-u,Qe);r(0,61,0,15,6,x,10),r(0,67,0,9,14,16768151,10,10,Qe),r(0,81,0,15,17,8731445,8,0),c(0,74,0,50,16760696,.96),h("beacon",0,75,0),t?.lens&&t.lens(e)}),t?.landscape||i(-16,1,98,-.09,()=>{let u=[[-55,0,-9],[46,0,-9],[51,0,0],[46,0,9],[-55,0,9],[-58,0,0]],y=[[-72,15,-15],[58,15,-15],[71,15,0],[58,15,15],[-72,15,15],[-78,15,0]];e.loft(u,y,5317677,0,13398336),n(26,15,0,38,13,21,8860466),n(26,28,0,46,4,25,2367795);for(let _=0;_<6;_++)o(_*6+11,19,11,3.8,5,Wi,Qe);function f(_,M,b,w){a([_,14,0],[_,M+7,0],1.8,3941669,6);let E=6;for(let S=0;S<E;S++){let T=(D,k)=>{let O=D/E;return[_+(k?1:-.21)*b*(1-.62*O)+Math.sin(O*3.14)*6,w+O*(M-w)+(k?-10:2),5+Math.sin(O*3.14)*4]},C=T(S,!1),R=T(S,!0),A=T(S+1,!0),L=T(S+1,!1);l([C,R,A,L],S%2?15418932:16738112,Xl),a(C,R,1.25,8267811,4),a(C,L,1,Di,4,B),a(R,A,.9,Wi,4,B)}c(_,M+5,0,12,Wi,.72)}f(-45,94,24,34),f(-13,131,35,38),mn(e,-62,16,4,.72,yc),mn(e,51,16,1,.68)});for(let u=0;u<4;u++){let y=121+u*10,f=77-u*16;t?.dock?t.dock(e,y,f,u):mn(e,y,1,f,.67,yc)}h("storm",0,0,0)}var I1={avalon:$4,undercover:W4,cipher:j4},$d=new Map;function P1(e,t){if(!Object.hasOwn(I1,e))throw Error("Unknown miniature");return ls(e,i=>{t?.landscape||G4(i,e),I1[e](i,t)})}function Mc(e,t=!1){return t?P1(e,{landscape:!0}):($d.has(e)||$d.set(e,P1(e)),$d.get(e))}var Co=["avalon","undercover","cipher"];function Sc(e,t,i=0,r=0){let n=Math.max(120,t-i-r),a=e/n>1.18,s=Math.max(1,Math.min(e/(a?17.6:10),n/(a?10.2:14.9))),o=Math.min(e,s*(a?23:12.25)),l=a?o*.313:o*.266,c=Math.max(0,520-n)*.039;return{zones:Co.map((d,p)=>{let x=e*.5+(p===1?-l:p===2?l:0),v=i+n*(a?p?.49:.346:p?.566:.253),m=i+n*(a?p?.685:.536:p?.706:.38)+c,g=i+n*(a?p?.153:0:p?.384:0)+(!a&&p?c:0),u=Math.floor(Math.min(e*(a?.303:p?.462:.654),a?l-4:p?l*2-4:e,Math.max(138,s*(a?6.33:p?5.33:6.3)))),y=Math.round(x-u/2);return{id:d,left:y,top:Math.round(g),width:u,height:Math.round(m)-Math.round(g),x,y:v}}),wide:a,unit:s,hub:i+n*(a?.857:.865),area:n,top:i,bottom:r,w:e,h:t}}var wc=[16763496,7667686,16744544],Ro=2502727,Wd=11893828,U1=16768914,ga=12619089,D1=[4732997,1459802,2439253],q4=[6848845,2722424,4547703],X4=new je;function Z4(e,t,i,r,n,a){e.drum(t,i,r,n*.048,n*.47,5652552,5);for(let s=0;s<3;s++)e.drum(t,i+n*(.13+.213*s),r,n*(.266-s*.046),n*.46,kt(a,.67+.22*s),6,0,!1,s*.42)}function k1(e,t,i,r,n,a,s=.9){return t.drum(i,.035,r,.106,n,Ro,6,.076),t.drum(i,.035+n-.06,r,.1,.046,ga,6),t.drum(i,.035+n,r,.074,.165*s,a,6,.085,!0),t.drum(i,.035+n+.165*s,r,.105,.082,Wd,6,.019),Xt(e,i,.035+n+.084,r,.95,a,.81)}function Lo(e){let t=new Map,i=[],r=[];e.traverse(a=>{let s=a.material;if(s){if(a.userData.beamBlocker){s.userData.atlasFade=!0,r.push(s);return}if(s.transparent){i.push([s,s.opacity,s.uniforms?.power?.value]);return}if(!t.has(s)){let o=s.clone();o.userData.atlasFade=!0,o.onBeforeCompile=s.onBeforeCompile,t.set(s,o)}a.material=t.get(s)}});let n=-1;return a=>{if(n!==a){n=a,e.visible=a>0;for(let s of t.values())s.opacity=a,s.transparent!==a<1&&(s.transparent=a<1,s.needsUpdate=!0);for(let s of r)s.opacity=a,s.blending=a<1?Pr:0;for(let[s,o,l]of i)s.opacity=o*a,l!=null&&(s.uniforms.power.value=l*a)}}}function Y4(e,t,i,r){let n=[],a=r.end,s=Math.hypot(r.x-a.x,r.z-a.z),o=[76,75,38][t]*i;function l(h,d,p,x,v){let m=(h+d)*i*.5,g=(h-d)*i;e.block(0,-.036,m,x*i,p*i+.036,g,v),n.push([h*i,p*i])}if(t===0){l(181,173,7,28,12293734),l(173,164.5,10.5,28,13346929);for(let h=0;h<7;h++)n.push([(164.5-h*8.4)*i,(14+h*3.5)*i]);l(109.4,104.9,38.7,28,14728577),l(104.9,100.5,41.5,28,13609584),l(100.5,94,44.3,28,14728577),l(94,87,47.4,28,13609584),l(87,70,51.4,28,14728577)}else if(t===1){for(let h=0;h<7;h++)l(138-h*7,131-h*7,10+h*4.75,28,h%2?12957586:15190943);n.push([89*i,43*i])}else for(let h=0;h<9;h++)l(132-h*11,121-h*11,Math.min(13.6,7+h*1.1),42,h%2?7951434:9069394);function c(h,d=.088){let p=.065;for(let[x,v]of n){if(h>=x+d)break;p+=(v-p)*ze((x+d-h)/d)}return p}return h=>{let d=h*(1-o/s),p=s*(1-d);return{x:a.x+(r.x-a.x)*d,y:c(p),z:a.z+(r.z-a.z)*d,depth:p,heightAt:c}}}function N1(e,t,i,r,n,a,s){let o=et(e),l=et(o);l.rotation.y=a,l.userData.atlasPort=i;let c=mt(l),h=mt(l),d=[],p=t(i,!0),x=n*(r===0?.0158:.0133),v=ni(113+r);for(let y of p.faces){let[f,_,M]=y.center;if(r===1&&Math.abs(f)<12&&M>84&&M<93&&_>=42)continue;let b=r===1&&Math.abs(f)<61&&M>110&&M<136,w=y.vertices.map(R=>b?[((R[0]-10)*.67-58)*x,R[1]*.67*x,((R[2]-125)*.67+103)*x]:[R[0]*x,R[1]*x,R[2]*x]),[E,S,T]=y.rgb,C=X4.setRGB(E/255,S/255,T/255,ci);y.material===2&&C.multiplyScalar(1.03),y.material===1&&C.multiplyScalar(.83),y.material===4&&C.multiplyScalar(1.15),c.tri(w,C,y.material===1)}c.flush();for(let{at:y,color:f,r:_,strength:M}of p.glows){if(_<19)continue;let b=Xt(l,y[0]*x,y[1]*x,y[2]*x,x*_*2.04,f,M*(r===0?.5:.82));r===0&&(b.userData.gateLamp=!0)}for(let{at:y,color:f,length:_}of p.flags)d.push(bo(l,y[0]*x,y[1]*x,y[2]*x,f,_*x*1.45,_*x*.66)),Hn(l.children[l.children.length-1]);let m=n*(r?1.79:2.2),g=r===0?7631705:r===1?5605762:5268859;h.drum(0,-.94,0,m*.93,.89,D1[r],14,m),h.drum(0,-.13,0,m+.016,.103,g,14,m),r===1&&h.drum(0,-.07,0,m,.085,1469817,16,m);for(let y=0;y<21;y++){let f=y*Lt/21,_=Math.cos(f),M=Math.sin(f);if(M>.55&&Math.abs(_)<.58)continue;let b=.26+v()*.42,w=_*m,E=M*m;h.stone(w,-.35,E,.19+v()*.26,b,.32,kt(D1[r],1+v()*.45),f),y%3!==2&&r!==2&&(h.stone(w,b-.41,E,.24,.17,.23,kt(q4[r],.88+v()*.33),f+.3),M<.28&&Z4(h,w,b-.31,E,.52+v()*.93,r?1532513:2382935))}if(r===2){for(let f of[-1,1]){h.block(.97*f,0,.62,1.07,.09,.19,9919822);for(let _=0;_<6;_++)h.block((.56+_*.157)*f,.089,.62,.105,.025,.09,16755815,0,!0)}let y=p.accents.find(f=>f.type==="beacon");if(y){let[f,_,M]=y.at,b=et(l,f*x,(_-1)*x,M*x),w=et(b,0,0,10*x),E=-f*x,S=Math.hypot(s.end.x-s.x,s.end.z-s.z)-M*x,T=Math.atan2(E,S),C=rc(.022,.3,.59),R=b.position.y-(.065+.515*.36);C.rotation.x=-Math.atan2(Math.hypot(E,S)-w.position.z,R),C.scale.y=(b.position.y+.514)/Math.cos(C.rotation.x),C.position.set(0,-C.scale.y/2,0).applyQuaternion(C.quaternion),w.add(C),Xt(w,0,0,.004,.53,16772530,.81),d.push(A=>{b.rotation.y=T+(.75-T)*(.5+.5*Math.sin(A*.55))})}}let u=Y4(h,r,x,s);return h.flush(),ai(o,0,-.505,0,m*3.5,m*3.25,464425,.83,!0).userData.waterShadow=!0,{root:o,radius:m,gate:u,dim:Lo(o),update(y){for(let f of d)f(y)}}}function F1(e,t,i,r){let n=et(e,t,0,i),a=mt(n);n.scale.setScalar(r);let s=(o,l,c,h,d=36,p=!1)=>a.drum(0,l,0,o,c,h,d,o,p);s(1.94,-.84,.53,Ro),s(2.03,-.33,.09,Wd),s(2.08,-.25,.12,2371914),s(2.075,-.134,.065,ga),s(2.025,-.074,.07,3621206),s(1.8,-.003,.017,ga),s(1.765,.014,.009,2175048),s(1.48,.023,.008,9856063),s(1.45,.031,.008,2306894);for(let o=0;o<24;o++){let l=o*Lt/24,c=Math.sin(l),h=Math.cos(l);if(a.block(c*1.912,.002,h*1.912,o%3?.036:.09,.018,o%3?.095:.135,o%3?ga:U1,l,o%3===0),o%3)continue;let d=(x,v)=>[h*x+c*v,.045,-c*x+h*v],p=d(0,o%2?1.04:1.42);a.tri([d(-.31,.43),p,d(0,.256)],9922111),a.tri([d(0,.256),p,d(.31,.43)],14921065)}s(.6,.046,.016,ga,16),s(.536,.062,.01,Ro,16);for(let o of[-1,1]){k1(n,a,o*1.76,.79,.34,16761434);for(let l=0;l<4;l++){let c=.72+l*.161;a.block(Math.sin(c)*o*1.97,0,Math.cos(c)*1.97,.27,.18,.105,5325137,o*c),a.block(Math.sin(c)*o*1.97,.18,Math.cos(c)*1.97,.28,.038,.118,ga,o*c)}}return a.flush(),ai(n,0,-.51,0,6,5.82,398374,.9,!0).userData.waterShadow=!0,n.dim=Lo(n),n}var z1=[6180945,7100243,7494740,6312022];function K4(e,t,i,r){let n=et(e),a=et(e),s=mt(n),o=mt(a),l=34,c=(i-.1)*.5,h=t;for(let m=0,g=0;g<l;m++){let u=Math.min(l,g+r*(1+1.5*ze(g/20))),y=t-g,f=t-u+Math.min(.012,(u-g)*.5),_=t-u>=-1.6?s:o;_===s&&(h=t-u);let M=kt(z1[3-m%4],1-.76*ze(g/14));_.tri([[-c,.009,y],[c,.009,y],[c,.009,f],[-c,.009,f]],M),g=u}function d(m,g,u){let y=(g+u)*.5,f=g-u;m.block(0,-.233,y,i,.233,f,2629943);for(let _ of[-1,1])m.block(_*i*.5,-.07,y,.096,.081,f,8542264);m.flush(!1)}d(s,t,h),d(o,h,t-l);let p=Lo(n),x=Lo(a);function v(m,g=m){p(m),x(g),a.renderOrder=g>.7&&g<1?-1:0}return v(0),v}function O1(e,t,i,r,n,a){let s=i.x-t.x,o=i.z-t.z,l=Math.hypot(s,o),c=et(e,t.x,0,t.z),h=mt(c);c.userData.atlasRoad=Co[a],c.rotation.y=Math.atan2(s,o);let d=Math.min(l*.36,r*.96),p=Math.max(d+.42,l-n),x=p-d,v=a?.919:1.04,m=(p+d)/2,g=Math.ceil(x/.312),u=x/g;h.block(0,-.233,m,v,.235,x+.11,2629943),h.block(0,-.182,m,v+.026,.05,x+.08,11301185);for(let w=0;w<g;w++){let E=d+(w+.5)*u;h.block(0,.005,E,v-.1,.037,u*.956,z1[w%4]),w%3===1&&h.block(0,.043,E,.068,.012,.068,16764281,Rt/4,!0)}let y=p-.87,f=Math.min(y,a?Math.max(2.43,1.32*l/Math.abs(s)):4.1),_=Math.round((y-f)/2.8);for(let w of[-1,1]){let E=w*v*.5;h.block(E,.008,m,.096,.069,x+.039,Wd),h.block(E,.078,m,.025,.012,x,16764281,0,!0);for(let S=0;S<=_;S++){let T=_?f+S*(y-f)/_:(f+y)/2;h.block(E,-.92,T,.18,.997,.192,Ro),k1(c,h,E,T,.22,wc[a],.9)}}h.drum(0,-.55,p,.67,.56,Ro,12,.715),h.drum(0,.009,p,.733,.036,ga,12),h.drum(0,.046,p,.664,.019,7493446,12);for(let w of[-1,1])h.drum(w*.523,.065,p,.068,.014,U1,8,.068,!0);h.flush(),ai(c,0,-.506,m,v*2.36,x+1.1,331294,.68,!0).userData.waterShadow=!0;let M=Lo(c),b=ai(c,0,.068,0,1.38,1.87,wc[a],0);return{dim:M,extend:K4(c,d,v,u),focus(w,E){b.position.z=Math.min(p,Math.max(d,w*(l-n+.047)+.16)),b.material.opacity=E*.74}}}var jd={dawn:[2434643,16757654,1586523,5277088,6444413,16767428],day:[1059157,10216427,735590,2394513,3235449,16773071],dusk:[2366280,16749146,2105418,5455475,6437203,16761991],night:[527910,4282763,464942,737618,1518920,16768416]};function H1(e,t){return(t===1?[268842,5622713,333609,942439,1065554,16771001]:t===2?[658724,14576216,725032,2701136,2369340,16764598]:t===0?jd.dusk:jd[e]||jd.night).map(r=>new je(r))}var B1=`
 varying vec3 pt;varying vec2 clip;
 void main(){
    pt=(modelMatrix*vec4(position,1.)).xyz;
    vec4 p=projectionMatrix*viewMatrix*vec4(pt,1.);
    clip=p.xy/p.w*.5+.5;
    gl_Position=p;
 }`,V1=`
 varying vec3 pt;varying vec2 clip;
 uniform vec3 zenith,rim,deep,lagoon;
 uniform float time,night;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float noise2(vec2 p){
    vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y);
 }`,J4=V1+`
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
 }`,Q4=V1+`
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
 }`;function G1(e,t,i,r,n,a,s){let[o,l,c,h,d]=r,p=et(e),x={time:{value:0},night:{value:+n},zenith:{value:o},rim:{value:l},deep:{value:c},lagoon:{value:h},ports:{value:i.map(R=>new q(R.x,R.z,R.radius))},neon:{value:wc.map(R=>new je(R))}},v={value:new Ct},m={value:new je},g=new Ot(new Vl(102,24,12),new Mi({vertexShader:B1,fragmentShader:J4,depthWrite:!1,side:bi,uniforms:{...x,slope:{value:0}}}));g.renderOrder=-4,p.add(g);let u=(a>=0?i[a].z:i[0].z)-(t.wide?4.25:5.55),y=new Ot(new Mr(112,88,6,4),new Mi({vertexShader:B1,fragmentShader:Q4,uniforms:{...x,solar:v,shine:m,foam:{value:1}}}));y.rotation.x=-Math.PI/2,y.position.set(0,-.514,u+43.6),y.renderOrder=-2,p.add(y);let f=mt(p),_=ni(1240);for(let R=0;R<3;R++)for(let A=-33;A<34;){let L=u-R*1.72-(.6+_()*1.67),D=1+_()*2.33,k=(.32+R*.417+_()*1.51)*(.44+.56*Math.min(1,Math.abs(A)/6)),O=kt(d,.52+R*.14+_()*.28).lerp(l,.045+.054*R*R);if(f.stone(A,-1.31,L,D,k+1.08,2.08,O,_()*Lt),R===0&&a!==2)for(let I=0;I<6;I++){let F=k*.54+.35+_()*1.1,V=A+_()*2.52-1.27,G=L+1.58+_()*.65;for(let J=0;J<3;J++)f.drum(V,-.62+J*F*.24,G,F*(.315-J*.06),F*.614,kt(d,.42+J*.22).lerp(l,.025),6,0)}R===0&&a===2&&f.block(A,-1,L,1,.62+_()*3.5,2,O),A+=D*.73}let M=Math.min(19,t.w/t.unit),b=t.h/t.unit,w=a<0?.72+Math.abs(i[1].x)/(s-i[1].z):0;for(let R of[-1,1])for(let A=0;A<28;A++){let L=u+A*(b*1.62+7)/28,D=.4+.6*Math.cos(A*1.11),k=.5*M+.91+.61*D+Math.max(0,L-s-1)*w,O=R*(k+_()*.52),I=.52+_()*1.35,F=kt(d,.3+_()*.44);if(f.stone(O,-.54,L,1.55,I,1.81,F,L),A%3){let V=I-.6,G=.64+_(),J=R*(k-.39);for(let _e=0;_e<3;_e++)f.drum(J,V+_e*.31*G,L,G*(.54-.102*_e),G*.95,kt(F,.87+_e*.32),6,0)}}f.flush(!1);let E=Array.from({length:17},(R,A)=>{let L=(1+A%2*.36)*(.39*M)*(A%2?-1:1),D=u+_()*b*1.5,k=_()*2;return{point:Xt(p,L,k,D,.11+_()*.16,16765842),y:k,x:L}}),S=i[a<0?0:a],T=new je(16750386),C=new je(16776171);return(R,A)=>{x.time.value=R;let L=S.x+.358*M*A.x,D=S.z-1.6-1.42*A.altitude;v.value.set(L,D,.427+.13*(1-A.altitude),A.day*(a===2?.38:1)),m.value.copy(T).lerp(C,A.white);for(let[k,{point:O,x:I,y:F}]of E.entries())O.position.x=I+.72*Math.sin(R*.27+k),O.position.y=F+.255*Math.cos(R*.53+k*.8),O.material.opacity=.48+.39*Math.sin(R*.92+k*4)}}var qd=.667,Xd=e=>Math.atan2(Math.sin(e),Math.cos(e)),Po=-.22,Io=.84,q1=e=>ze(e/.21),$1=(e,t)=>Po+Xd(e-Po)*q1(t),W1=(e,t)=>(e-t.h*.5)/t.unit/Math.sin(qd);function e5(e,t,i){let r=new as(t[5],i?2.13:2.42);r.position.set(-11,18,6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:58}),r.shadow.bias=-38e-5,r.shadow.normalBias=.014;let n=new $l(i?12046847:16186367,12681829,i?1.46:1.76),a=new as(9953279,1.46);return a.position.set(7,6,-9),e.add(r,n,a),r}function j1(e){let t=e.geometry.attributes.position,i=[],r=1/0;for(let n=0;n<t.count;n++){let a=t.getY(n);if(a>r)continue;a<r&&(r=a,i.length=0);let s=Et().fromBufferAttribute(t,n);i.some(o=>o.equals(s))||i.push(s)}return i}function t5(e,t,i){let r=nc(e,t,i,!0),{root:n,body:a,left:s,right:o,head:l,footA:c,footB:h}=r;n.userData.traveller=!0,a.children[0].material.color.setScalar(.83);let d=a.children[0].material.userData.keyLight;a.traverse(Hn);let p=c.position.y,x=h.position.y,v=j1(c),m=j1(h),g=Et();function u(_,M,b){_.updateMatrix();let w=n.scale.y,E=0;for(let S of M){g.copy(S).applyMatrix4(_.matrix).applyMatrix4(a.matrix);let T=b.heightAt?(b.heightAt(b.depth-g.z*w,.04)-b.y)/w:0;E=Math.max(E,T-g.y)}_.position.y+=E}a.position.z=-6*.00558;let y=ai(n,0,.004,0,1.48,1.08,593187,.91,!0);function f(_,M,b,w,E,S,T,C,R,A){n.scale.setScalar(i*(1-.5*T));let L=1-ze((C-.76)/.21);n.visible=L>0,r.fade(L),n.position.set(_.x,_.y,_.z),n.rotation.y=M,d.set(-Math.sin(M)*.84,.54,-Math.cos(M)*.84,.47*T);let D=Math.sin(b)*w,k=Math.cos(b)*w;a.position.y=82*.00558-.432+.043*Math.abs(k),a.rotation.x=w*.084,a.rotation.z=D*.032,l.rotation.y=S+Math.sin(E*.63)*.126*(1-w)*(1-R*.84),l.rotation.x=-.067+.032*k-.13*R,c.rotation.x=D*.7,h.rotation.x=-D*.7;let O=.042*D*D;if(c.position.y=p+O+.158*Math.max(0,k),h.position.y=x+O+.158*Math.max(0,-k),w&&(a.updateMatrix(),u(c,v,_),u(h,m,_)),s.rotation.x=-D*.82,o.rotation.x=D*.82,s.rotation.z=-.078,o.rotation.z=.078,o.rotation.y=0,A?.pose){let I=1-ze(A.release);Dd(o,1,A.pose,I),l.rotation.x+=A.pose.nod*.55*I}y.material.opacity=(.81-.19*Math.abs(k))*L}return{walk:f,root:n,head:l}}function X1(e,t,i){let r=new zn(-1,1,1,-1,.1,195),n=new ns,a=new je(16776693),s=new je(16310723),o,l,c,h,d,p,x,v,m=-1,g=!0,u="night",y=0,f=!1,_=!1,M=0,b,w=-1/0,E=!1,S=null,T=1.67,C=-1,R=-1,A=0,L=0,D=0,k=0,O=!1,I,F=!1,V=!1,G=null,J=1,_e={yaw:Po,look:0,glance:0,stride:0,phase:0},ie=null;function $(){I?.resolve(),I=null}function Q(){return!l||R<0||f||_?Promise.resolve():O?I?.ready||Promise.resolve():(Xe()||(F=!0),O=!0,I={},I.ready=new Promise(fe=>{I.resolve=fe}),I.ready)}function se(){O&&D&&(F=!0),O=!1,$()}function me(){se(),ie=null,D=0,A===1&&(k=1)}function X(fe,De,be=0,xe=0){!fe||!De||o&&o.w===fe&&o.h===De&&o.top===be&&o.bottom===xe||(o=Sc(fe,De,be,xe),g=!0)}function K(fe){let De=Co.indexOf(fe.focus),be=fe.result&&De>=0;(be||fe.still||De!==R)&&se();let xe=fe.sky||"night",tt=Number(fe.avatar)||0;(u!==xe||_!==!!be||be&&De!==R)&&(g=!0),d&&y!==tt&&(gs(d.root),d=null),R!==De&&(F=!0,E=!!l&&De>=0&&!be&&!fe.still),u=xe,y=tt,_=!!be,R=De,f=!!fe.still,(De>=0||C<0||!A||f||M>=o?.w)&&(M=fe.aside||0),(f||_||!l)&&(ie=null,G=null,V=!1,J=1,D=0,C=R,A=C===-1?0:1,k=A,L=0),C===-1&&R>=0&&(C=R)}function ae(){l&&(gs(l),p.shadow.dispose?.(),l=d=x=null)}function N(){ae(),m=_?R:-1,l=et(n);let fe=H1(u,m),De=u==="night"||m===2;p=e5(l,fe,De);let be=o.wide;c={x:0,y:.072,z:W1(o.hub,o)};let xe=be?1.06:1;x=o.zones.map(({id:tt,x:Ae,y:rt},H)=>{let U=(H?1.77:2.16)*xe,j={x:(Ae-o.w/2)/o.unit,z:W1(rt,o),radius:U};if(_&&H!==R)return j;let te=[3.03,2,1.97][H]*xe,ue=j.z-c.z,ee=Math.hypot(j.x,ue);j.yaw=Math.atan2(-j.x,-ue);let Le=_?H===1?.33:H===2?-.36:0:j.yaw,Me=Gt(1-te/ee);return j.end={x:j.x*Me,z:c.z+ue*Me},j.length=ee*Me,j.bearing=Math.atan2(j.x,ue),j.city=N1(l,t,tt,H,xe,Le,j),j.city.root.position.set(j.x,0,j.z),_||(j.road=O1(l,c,j,1.97,te,H)),j}),h=_?null:F1(l,0,c.z,1),v=G1(l,o,x,fe,De,m,c.z),g=!1}function ge(fe){if(L=0,C<0||f||_)return;let De=R===C;if(ie&&(O||!De||ie.release>0?(ie.release+=fe/.16,(!ie.pose||ie.release>=1)&&(ie=null)):k===1&&(ie.age+=fe,ie.pose=Pd(ie.age,!0),ie.pose||(ie=null))),D&&(!O||!De)){D=Gt(D-fe/.48);return}if(V===De){V=!De;let tt=x[C],Ae=$1(V?tt.yaw:tt.bearing,A),rt=Xd(Ae-_e.yaw);G=Math.abs(rt)>.035?{from:_e,delta:rt,u:0,duration:.09+.17*Math.abs(rt)/Rt}:null,G&&(J=0),k=0}if(G){if(G.u=Gt(G.u+fe/G.duration),G.u<1)return;G=null;return}if(J=Gt(J+fe/.12),De&&A===1){O?k>0?k=Gt(k-fe/.26):D=Gt(D+fe/.89):k=Gt(k+fe/.31);return}k=0;let be=De?C===0?.93:.8:R>=0?.63:C===0?1.38:1.26,xe=Gt(A+(De?1:-1)*fe/be);De&&xe===1&&!O&&(ie={age:0,release:0,pose:null}),L=Math.sign(xe-A),E&&De&&A<Io&&xe>=Io&&(E=!1,i?.()),A=xe,!A&&!De&&(C=R,L=0,V=!1,J=1)}function Re(fe){if(!o)return;let De=S==null?0:Gt((fe-S)/1e3,0,F?.033:.144);F=!1,S=fe,g&&N(),f||(T+=De,ge(De));let be=f?2:T,xe=ze(A),tt=ze(D),Ae=Gt((A-.09)/.87),rt=ze(Ae),H=ze((A-.3)/.25),U={x:0,z:0},j=0,te=qd,ue=o.unit,ee=.5,Le=.5,Me={...c};if(C>=0){let we=x[C],Fe=M>0&&!_,Pe=Math.min((o.w-M)*.75/(C===0?5.28:4.74),o.h*(_?.046:Fe?.103:C===0?.052:.059))/o.unit;ue=o.unit*Math.pow(Pe,xe),Me.x=we.end.x*rt,Me.z=ct(c.z,we.end.z,rt),Me.y=.042+.03*(1-ze((rt*we.length-.46)/.27))+.023*ze((.8-(1-rt)*we.length)/.25),U={x:we.x*xe,z:we.z*xe},te=ct(qd,_?.412:C===0?.5:.41,xe),j=(_?[0,-.23,.23][C]:we.yaw)*xe,ee=ct(.5,.5-M*.5/o.w,xe),Le=ct(.5,_?.262:Fe?.553:.294,xe)-(!_&&!Fe?.054*Math.sin(Rt*xe):0),_||we.road.focus(rt,Math.sin(rt*Rt)),D&&(Object.assign(Me,we.city.gate(tt)),U.x=ct(we.x,Me.x,tt),U.z=ct(we.z,Me.z,tt),te=ct(te,.285,tt),ee=ct(ee,.5,tt),Le=ct(Le,.59,tt),ue*=1+(Fe?.82:1.26)*tt)}if(!_){d||(d=t5(l,y,1.03));let we=x[C],Fe=ze(k),We=Math.sin(Rt*Fe),Pe=D?Gt(Math.min(D,1-D)*6):We>.001?.34*We:L?Gt(Math.min(A,1-A)*8)*J:0,lt=we?$1(V?we.yaw:we.bearing+(C===1?Rt:-Rt)*Fe,A):Po,W=Fe,Ue=C===0?2.5:2,ke=ct(Ae,rt,.2)*Ue,Ke=ct(D,tt,.2)*(C===0?2:1.5),Te=-(ke+Fe+Ke)*Lt;if(V?(W=Math.max(0,_e.look-De/.36),Te=rt*Ue*Lt,Pe*=.87*ze((A-.07)/.15)*ze((1-A)/.16)):L&&(Pe*=.9*ze(Ae/.16)*ze((1-Ae)/.16)),G){let{from:Ze,delta:Je,u:jt}=G,wt=ze(jt);lt=Ze.yaw+Je*wt,W=Ze.look*(1-wt),Te=Ze.phase-Rt*wt,Pe=Ze.stride*(1-ze(jt*2))+.23*Math.sin(wt*Rt)}let ve=we&&!V?.09*Xd(we.bearing-Po)*Math.sin(Rt*q1(A)):0;d.walk(Me,lt,Te,Pe,be,ve,xe,D,W,ie),G&&(d.head.rotation.y=ct(G.from.glance,d.head.rotation.y,ze(G.u))),_e={yaw:d.root.rotation.y,look:W,glance:d.head.rotation.y,stride:Pe,phase:Te},h.dim(1-ze((A-.55)/(Io-.55)))}for(let[we,Fe]of x.entries()){if(!Fe.city||(Fe.city.update(be),_))continue;let We=we===C||C<0?1:1-ze((A-.32)/.57);Fe.city.dim(We),we!==C&&Fe.road.focus(0,0),Fe.road.dim(We),Fe.road.extend(we===C?H:0,we===C?ze((A-.65)/(Io-.65)):0)}(!b||fe-w>=15e3)&&(b=uc(),w=fe),p.position.set(14*b.x,12+10*b.altitude,6),p.color.set(16753764).lerp(a,b.white).lerp(s,1-b.day),p.intensity=1.81+.28*b.day,v(be,b);let Be=o.w/ue,qe=o.h/ue;r.left=-ee*Be,r.right=Be*(1-ee),r.top=Le*qe,r.bottom=-(1-Le)*qe;let ye=Et(U.x,0,U.z);r.position.set(ye.x+42*Math.sin(j)*Math.cos(te),42*Math.sin(te),ye.z+42*Math.cos(j)*Math.cos(te)),r.lookAt(ye),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),e(n,r,m<0?u==="dusk"?0:1:m,be,null,0,0),O&&D===1&&$()}function Xe(){return f||_?!1:ie||G||R!==C||D!==(O?1:0)?!0:C>=0&&(A<1||k!==(O?0:1))}return{resize:X,accept:K,frame:Re,active:Xe,enter:Q,cancelEntry:se,progress:()=>A,atLanding:()=>C===R&&A>=Io,pause(){me(),E=!1,S=null,w=-1/0},dispose(){me(),ae()}}}function Z1(e,t,i){let r=e.parentElement,n=r.querySelector(".lobby-foot"),a=r.querySelector(".welcome"),s=Array.from(r.querySelectorAll('.gateways [data-act="choose"]')),o=X1((...I)=>h(...I),Mc,t),l,c,h,d,p=0,x=0,v="",m=!1,g=!1,u=!1,y,f=()=>u||g||document.hidden||!e.isConnected;function _(I){if(y)return y.ready;if(f()||!c||l.still||l.result||l.focus!==I)return null;let F=y={};F.ready=new Promise(V=>{F.finish=()=>{y===F&&(y=null,clearTimeout(F.timer),V())}}),F.timer=setTimeout(F.finish,2500);try{Promise.resolve(o.enter()).then(F.finish,F.finish),p||(p=requestAnimationFrame(A))}catch{F.finish()}return F.ready}function M(){y?.finish(),u||o.cancelEntry()}function b(){p&&cancelAnimationFrame(p),p=0}function w(){y?.finish(),b(),o.pause()}function E(){d?.removeEventListener("webglcontextlost",S),h?.dispose?.(),c?.dispose?.(),c?.forceContextLoss?.(),c=h=null,v=""}function S(I){I.preventDefault(),u||(E(),m=!0,L(l))}function T(){let I=e.getBoundingClientRect(),F=Math.round(I.width),V=Math.round(I.height);if(!F||!V)return!1;let G=a?Math.round(a.getBoundingClientRect().bottom-I.top)+7:0,J=n?Math.round(I.bottom-n.getBoundingClientRect().top)+8:0,_e=Sc(F,V,G,J);s.forEach((se,me)=>{let{left:X,top:K,width:ae,height:N}=_e.zones[me],ge="left:"+X+"px;top:"+K+"px;width:"+ae+"px;height:"+N+"px";se.getAttribute("style")!==ge&&se.setAttribute("style",ge)});let ie=0;if(l.result){let se=r.querySelector(".play-surface")?.getBoundingClientRect();se&&(ie=Math.max(0,F-se.width-2*(se.left-I.left)))}else if(l.focus&&(F>=850||F>V&&V<=470)){let se=document.querySelector("dialog[open][data-kind=config]");se&&(ie=se.offsetWidth+Math.min(F*.062,84))}o.resize(F,V,G,J),o.accept({...l,aside:ie}),c||(d=document.createElement("canvas"),[c,h]=_c(d,m),m||d.addEventListener("webglcontextlost",S),e.dataset.surface=m?"cpu":"gl");let $=Math.min(devicePixelRatio||1,1.75,1640/Math.max(F,V)),Q=[F,V,$].join("/");return Q!==v&&(c.setPixelRatio($),c.setSize(F,V,!1),v=Q),!0}function C(I){o.frame(I),d.parentElement!==e&&e.replaceChildren(d);let F=o.active()?"walking":"rest";e.dataset.motion!==F&&(e.dataset.motion=F);let V=!l.focus&&o.progress()>.18;e.classList.contains("returning")!==V&&e.classList.toggle("returning",V),l.focus&&!l.result&&o.atLanding?.()&&i?.(l.focus),x=I}function R(){if(w(),E(),!m)return m=!0,L(l);e.dataset.surface="unavailable",e.classList.remove("returning"),l.focus&&!l.result&&i?.(l.focus)}function A(I){if(p=0,f())return w();let F=o.active()?m?20:60:m?6:20;if(I-x>1e3/F-1)try{C(I)}catch{return R()}l.still||(p=requestAnimationFrame(A))}function L(I,F=g){if(l=I,g=F,!I||f())return w();(l.still||l.result)&&y?.finish();try{if(!T())return;C(performance.now())}catch{return R()}!p&&!l.still&&(p=requestAnimationFrame(A))}let D=()=>L(l),k=typeof ResizeObserver<"u"?new ResizeObserver(D):null;for(let I of[e,a,n])I&&k?.observe(I);document.addEventListener("visibilitychange",D),window.addEventListener("resize",D),window.addEventListener("pagehide",w),window.addEventListener("pageshow",D);function O(){u=!0,w(),k?.disconnect(),document.removeEventListener("visibilitychange",D),window.removeEventListener("resize",D),window.removeEventListener("pagehide",w),window.removeEventListener("pageshow",D),o.dispose(),E(),e.replaceChildren(),e.removeAttribute("data-motion"),e.classList.remove("returning")}return{host:e,update:L,enter:_,cancelEntry:M,deferDraw:b,dispose:O}}var Tc=[[0,"night","今夜玩哪一局？"],[5,"dawn","早安，开一局？"],[10,"day","今天玩哪一局？"],[17,"dusk","傍晚，来一局？"],[20,"night","今晚玩哪一局？"]];function Do(e=new Date){let t=e.getHours(),i=Tc.length-1;for(;i&&t<Tc[i][0];)i--;let[,r,n]=Tc[i];return{id:r,title:n,file:(r==="night"?"wintergarden":r)+".webp"}}function Y1(e,t=()=>new Date){let i=null;function r(){i!==null&&clearTimeout(i),i=null}function n(){r();let a=t(),s=new Date(a.getTime()),o=Tc.find(([l])=>l>a.getHours());s.setHours(o?o[0]:24,0,0,0),i=setTimeout(n,Math.max(50,s.getTime()-a.getTime()+25)),typeof i?.unref=="function"&&i.unref(),e(Do(a))}return{start:n,stop:r}}var K1={pawn:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zM8 4h4v4H8zM4 8h4v4H4zm4 4h4v4H8zm-4 4h4v4H4zM16 4h4v4h-4zm-4 4h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4z"/>',cube:'<path d="M14 4h4v2h-4zm-4-2h4v2h-4zM6 8h4v2H6zm0 10h4v2H6zm4-8h4v2h-4zm0 10h4v2h-4zm4-12h4v2h-4zm0 10h4v2h-4zM6 4h4v2H6zM2 6h4v2H2zm0 10h4v2H2zM18 6h4v2h-4zm0 10h4v2h-4z"/>  <path d="M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2z"/>',photo:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-4 8h2v2h-2zm-2 2h2v2h-2zm4 0h2v2h-2zm-8 0h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z"/>  <path d="M20 16h2v2h-2zM8 16h2v2H8zm-2 2h2v2H6zM8 6h2v2H8zM6 8h2v2H6zm2 2h2v2H8zm2-2h2v2h-2z"/>',expand:'<path d="M4 13h16v-2H4zm7-8h2V3h-2zM9 7h4V5H9zm4 0h2V5h-2zm2 2h2V7h-2zM7 9h8V7H7zm4 10h2v2h-2zm-2-2h4v2H9zm4 0h2v2h-2zm2-2h2v2h-2zm-8 0h8v2H7z"/>',pivot:'<path d="M17 5h2v2h-2zM5 17h2v2H5zm6-14h2v6h-2zM9 1h2v8H9zm0 8h2v2H9zm10 8H9v2h10zM5 7H3v10h2z"/>  <path d="M13 15h-2v6h2zm2-2h-2v8h2zm0 8h-2v2h2zM5 5h10v2H5zm14 12h2V7h-2z"/>',people:'<path d="M5 2h6v2H5zm10 0h4v2h-4zM5 10h6v2H5zm10 0h4v2h-4zm4-6h2v6h-2zm-8 0h2v6h-2zM3 4h2v6H3zM0 18h2v4H0zm14 0h2v4h-2zm8 0h2v4h-2zM4 14h8v2H4zm12 0h4v2h-4zM2 16h2v2H2zm10 0h2v2h-2zm8 0h2v2h-2z"/>',clock:'<path d="M6 2h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zm-2-2h2v2h-2zM4 4h2v2H4zm2 18h12v-2H6zm12-2h2v-2h-2zM4 20h2v-2H4zm7-14h2v7h-2zm2 7h2v2h-2zm2 2h2v2h-2z"/>',history:'<path d="M6 2h14v2H6zm0 18h14v2H6zM20 4h2v16h-2zM4 4h2v16H4z"/>  <path d="M2 7h6v2H2zm0 4h6v2H2zm0 4h6v2H2zM16 4h2v16h-2z"/>',speaker:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm10 0h-4v-2h4v2ZM7 10H5v4h2v2H3V8h4v2Zm14 6h-2V8h2v8Zm-4-2h-2v-4h2v4ZM9 8H7V6h2v2Zm10 0h-4V6h4v2Z"/>',mute:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm-2-8H5v4h2v2H3V8h4v2Zm10.001 5.224h-2v-2H17v-2h-1.999v-2h2v2H19v2h-1.999v2Zm3.999 0h-2v-2h2v2Zm0-4h-2v-2h2v2ZM9 8H7V6h2v2Z"/>',book:'<path d="M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z"/>',arrow:'<path d="M4 11v2h16v-2zm12 2v2h2v-2zm-2 2v2h2v-2zm-2 2v2h2v-2zm4-6V9h2v2z"/>  <path d="M14 15V7h2v8zm-2 2V5h2v12z"/>',right:'<path d="M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z"/>',down:'<path d="M13 16h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 10H5V8h2v2Zm12 0h-2V8h2v2Z"/>',back:'<path d="M20 11v2H4v-2zM8 13v2H6v-2zm2 2v2H8v-2zm2 2v2h-2v-2zm-4-6V9H6v2z"/>  <path d="M10 15V7H8v8zm2 2V5h-2v12z"/>',close:'<path d="M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z"/>',key:'<path d="M11 18H3V16H11V18ZM23 15H21V18H17V16H19V13H21V11H11V8H13V9H23V15ZM3 16H1V8H3V16ZM17 16H15V15H13V16H11V13H17V16ZM9 14H5V10H9V14ZM11 8H3V6H11V8Z"/>',ticket:'<path d="M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM4 8h16v4H4zm2 6h6v2H6z"/>',check:'<path d="M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z"/>',plus:'<path d="M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z"/>',copy:'<path d="M8 6h12v2H8zM4 2h12v2H4zm2 6h2v12H6zM2 4h2v12H2zm6 16h12v2H8zM20 8h2v12h-2zm-4-4h2v2h-2zM4 16h2v2H4z"/>',chat:'<path d="M20 2H4v2h16zm0 14H6v2h14zm2-12h-2v12h2zM4 4H2v18h2zm2 14H4v2h2zm0-6h4v2H6zm0-4h8v2H6z"/>',send:'<path d="M4 19h4v2H2v-8h2v6Zm8 0H8v-2h4v2Zm4-2h-4v-2h4v2Zm4-2h-4v-2h4v2Zm-10-2H4v-2h6v2Zm12 0h-2v-2h2v2ZM8 5H4v6H2V3h6v2Zm12 6h-4V9h4v2Zm-4-2h-4V7h4v2Zm-4-2H8V5h4v2Z"/>',star:'<path d="M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4z"/>',cards:'<path d="M6 8h12v2H6zm0 4h8v2H6zM4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2z"/>',eye:'<path d="M16 20H8v-2h8v2Zm-8-2H4v-2h4v2Zm12 0h-4v-2h4v2ZM4 16H2v-2h2v2Zm10-6h-2v2h2v-2h2v4h-2v2h-4v-2H8v-4h2V8h4v2Zm8 6h-2v-2h2v2ZM2 14H0v-4h2v4Zm22 0h-2v-4h2v4ZM4 10H2V8h2v2Zm18 0h-2V8h2v2ZM8 8H4V6h4v2Zm12 0h-4V6h4v2Zm-4-2H8V4h8v2Z"/>',lock:'<path d="M5 8h14v2H5zm0 12h14v2H5zM3 10h2v10H3zm16 0h2v10h-2zM7 4h2v4H7zm2-2h6v2H9zm6 2h2v4h-2z"/>',replay:'<path d="M13 20H9V18H13V20ZM19 16H21V18H19V20H17V18H15V16H17V8H19V16ZM9 18H7V16H9V18ZM7 6H9V8H7V16H5V8H3V6H5V4H7V6ZM15 16H13V14H15V16ZM23 16H21V14H23V16ZM3 10H1V8H3V10ZM11 10H9V8H11V10ZM17 8H15V6H17V8ZM15 6H11V4H15V6Z"/>',flag:'<path d="M4 2h2v20H4z"/>  <path d="M4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z"/>',play:'<path d="M15 11h-2V9h2zm0 4h-2v-2h2zm-2 2h-2v-2h2zm0-8h-2V7h2zm-2-2H9V5h2zM9 21H7V3h2zm6-8h2v-2h-2zm-6 4h2v2H9z"/>',crown:'<path d="M3 3h2v12H3zm16 0h2v12h-2zm-8 0h2v2h-2zM9 5h2v2H9zM5 5h2v2H5z"/>  <path d="M3 3h2v2H3zm4 4h2v2H7zm6-2h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2zM5 15h14v2H5zm-2 4h18v2H3z"/>',shuffle:'<path d="M10 19H2v-2h8v2Zm12 0h-8v-2h8v2Zm-10-2h-2v-6h2v6Zm6-10h2v2h2v2h-2v2h-2v2h-2v-4h-4V9h4V5h2v2ZM8 11H2V9h6v2Z"/>',spy:'<path d="M15 10h5v2h-5zM4 10h5v2H4zm16 2h2v5h-2zM9 12h2v5H9zm4 0h2v5h-2zM2 12h2v5H2zm13 5h5v2h-5zM4 17h5v2H4zm7-5h2v2h-2zM2 6h2v6H2zm18 0h2v6h-2zM4 4h2v2H4zm14 0h2v2h-2zM6 12h3v2H6zm11 0h3v2h-3zM4 14h2v3H4zm11 0h2v3h-2zm-9 2h3v1H6zm11 0h3v1h-3zm-9-2h1v2H8zm11 0h1v2h-1z"/>',shield:'<path d="M4 2h16v2H4zM2 4h2v10H2zm18 0h2v10h-2zM4 14h2v2H4zm2 2h2v2H6zm4 4h4v2h-4zm10-6h-2v2h2zm-2 2h-2v2h2zm-2 2h-2v2h2zm-6 0H8v2h2z"/>',mask:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',dossier:'<path d="M4 4h6v2H4zm0 14h16v2H4zM20 8h2v10h-2zM2 6h2v12H2zm8 0h10v2H10z"/>',case:'<path d="M2 8h2v12H2zm18 0h2v12h-2zM4 6h16v2H4zm0 14h16v2H4zM8 4h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2z"/>',focus:'<path d="M5 1h14v2H5zM3 3h2v2H3zm0 16h2v2H3zm16 0h2v2h-2zm0-16h2v2h-2zm2 2h2v14h-2zM5 21h14v2H5zM1 5h2v14H1zm8 0h6v2H9zM5 9h2v6H5zm4 8h6v2H9zm8-8h2v6h-2zm-6 0h2v2h-2zM7 7h2v2H7zm0 8h2v2H7zm8 0h2v2h-2zm0-8h2v2h-2zm-6 4h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2z"/>',menu:'<path d="M20 18H4v-2h16v2Zm0-5H4v-2h16v2Zm0-5H4V6h16v2Z"/>',pair:'<path d="M7 2h14v2H7zm0 14h14v2H7zm-4 4h14v2H3zM5 4h2v12H5zM1 8h2v12H1zm20-4h2v12h-2zm-4 6h2v2h-2zm2 2h2v2h-2zm-4 0h2v2h-2zm-2 2h2v2h-2zm-2-8h2v2h-2zM9 8h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2zM3 6h2v2H3zm14 12h2v2h-2z"/>',moon:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',undo:'<path d="M18 20h-6v-2h6v2Zm2-2h-2v-8h2v8Zm-10-4H8v-2H6v-2H4V8h2V6h2V4h2v4h8v2h-8v4Z"/>',trophy:'<path d="M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z"/>'};var It={avalon:{name:"阿瓦隆",type:"阵营推理",time:"30–60",min:5,max:10,intro:"三次远征成功，守住梅林。",steps:[["秘密身份","好人要完成三次任务，邪恶阵营要破坏三次。梅林认得大部分坏人，却不能暴露自己。"],["组队与投票","队长点棋子选人，讨论后分别点「发言完毕」，再投票。同意过半才出发。连续三次否决后，下一支队伍讨论完直接出发。"],["执行任务","队员秘密出牌。好人只能出成功，坏人可选失败。通常有一张失败牌就失败，7 人及以上的第四轮需要两张。"],["最后的机会","好人完成三次任务后，刺客还有一次机会指出梅林。命中则邪恶阵营翻盘，猜错则好人获胜。"]],hint:"第一次玩？当好人就观察投票，当坏人也可以先帮忙完成任务。"},undercover:{name:"谁是卧底",type:"语言推理",time:"10–20",min:3,max:8,intro:"说出线索，找出拿到不同词的人。",steps:[["看自己的暗号","多数人拿到同一个词，卧底拿到另一个相近的词。只有暗号是确定的，谁都可能是卧底。"],["描述暗号","每人说一个特征，不要直接说出暗号。说完请点「发言完毕」。线上依次发言，线下自行决定先后。"],["投出怀疑对象","点一位玩家，再确认投票。最高票出局，平票时只在并列玩家中重投。出局后可以旁观。"],["揭晓胜负","找出所有卧底，平民获胜。场上卧底人数达到平民人数，卧底获胜。"]],hint:"第一句可以从使用场景说起，给自己留一点余地。"},cipher:{name:"无间风云",type:"警匪推理",time:"15–30",min:4,max:8,intro:"查清身份，保住己方首领。",steps:[["确认阵营","每人三张底牌。探长带领忠警，主谋带领黑警，首领牌优先。没有首领牌，就看忠诚与变节哪种更多。"],["每回合选一项行动","调查一张暗牌、领装备、拿枪牌或开枪。领装备和拿枪牌都要亮一张自己的暗牌，全部已亮则免。"],["瞄准与开枪","拿枪时先选目标，下次轮到你才能开枪。持枪时若调查或领装备，行动后可以改指。开枪后 24 秒自动结算，全员表态可提前结算。开枪者可在结算前撤回。"],["保护首领","没有人阻止时，目标亮出全部底牌。普通成员出局，首领第一次受伤并补装备，第二次出局。对方首领出局即胜。一人集齐两张首领牌则独赢。"],["使用装备","共 16 种装备，每人只留一件。有人开枪时，「证人保护」能阻止开枪，旁观者可用「替身通行证」代替目标。选「不干预」后就不能再用装备。"],["咖啡接手","在别人的回合打出咖啡，等对方结束后轮到你，再从你的位置继续。"]],hint:"初次试玩先查一张牌。只看到一张忠诚，还不能确定对方是忠警。"}},wi={good:"好人",evil:"邪恶",civilian:"平民",undercover:"卧底",honest:"忠警",crooked:"黑警",solo:"双面人"},pe=(e,t=20)=>`<svg class="glyph" aria-hidden="true" width="${t}" height="${t}" fill="currentColor" viewBox="0 0 24 24">${K1[e]||""}</svg>`,Ne=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Ti(e,t=""){let i=hi(e);return`<span aria-hidden="true" class="portrait ${t}" data-animal="${i.name}"><img class="portrait-strip${i.duo?" duo-strip":i.masked?" masked-strip":""}" alt="" draggable="false" src="./art/${i.photo}" style="left:-${i.x}%;top:-${i.y}%"></span>`}var bs=e=>`<span aria-hidden="true" class="illustration ${e}"></span>`,Zd=e=>`<span class="metadata">${pe("people",17)} ${e.min}–${e.max} 人<i></i>${pe("clock",16)} ${e.time} 分钟</span>`,Yd=()=>'<span class="trim" aria-hidden="true"></span>';function J1(e){let t=It[e];return`<div class="guide ${e}"><div class="guide-banner"><div class="minor-heading">${pe("book")} 游戏规则</div>
    <h2 id="dialog-title">${t.name}${e==="cipher"?" · 雾港对峙":""}</h2>${Zd(t)}
    <p>${t.intro}</p></div>
    <ol>${t.steps.map(([i,r])=>`<li><div><strong>${i}</strong><p>${r}</p></div></li>`).join("")}</ol>
    <aside>${pe("star",16)}${t.hint}</aside></div>`}var ne=(e,t,i="plain",r=!1,n="")=>`<button type="button" class="${i}" data-act="${e}" ${r?"disabled":""} ${n}>${t}</button>`,va=(e,t,i,r="")=>ne(e,pe(t),"tool",!1,`aria-label="${i}" title="${i}" ${r}`);function Q1(e){return`<canvas width="640" height="548" data-realm="${e}" class="miniature" aria-hidden="true"></canvas>`}var i5=(e,t)=>typeof e=="string"&&e.startsWith(t)&&/^[A-Za-z0-9_-]{32}$/.test(e.slice(t.length));function r5(e){let t=crypto.getRandomValues(new Uint8Array(24));return e+btoa(String.fromCharCode(...t)).replace(/\+/g,"-").replace(/\//g,"_")}function Kd(e,t,i){let r=["avalon","undercover","cipher"].includes(i)?"invite-"+i+".html":"",n=new URL("./"+r,e);return n.searchParams.set("room",String(t)),n.href}async function Ec(e,t,i=""){let r=new AbortController,n=setTimeout(()=>r.abort(),i?15e3:8500);try{let a={"Content-Type":"application/json"};i&&(a["X-Roundtable-Book"]=i);let s=await fetch(e,{method:"POST",headers:a,body:JSON.stringify(i?{...t,avatar20:!0}:t),signal:r.signal,credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer"}),o=await s.json();if(s.status>=500)throw Error("暂时无法连接房间服务。");if(!s.ok||!o.ok)throw Object.assign(new Error(o.error||"操作没有完成，请重试"),{code:o.errorCode||"REQUEST",active:o.active});return o}finally{clearTimeout(n)}}function Ms(e){return Object.assign(new Error(e),{code:"STORAGE"})}function eg(e,t){if(!e)return null;let i=new URL(e),r=["127.0.0.1","localhost"].includes(i.hostname);if(i.protocol!=="https:"&&!r)throw Error("请使用安全的连接。");let n="WX1.",a=g=>i5(g,n),s=i.href,o="roundtable.wechat.v1";function l(){try{let g=t().getItem(o);return a(g)?g:null}catch{return null}}function c(g){if(!a(g))throw Ms("存档码格式不正确。");try{if(t().setItem(o,g),l()===g)return}catch{}throw Ms("请允许当前浏览器保存网站数据，再使用云存档。")}let h=l();function d(){if(!h){let g=l()||r5(n);c(g),h=g}if(l()!==h)throw Ms("此设备已切换存档，请刷新页面。");return h}async function p(g){let u=d(),y=await Ec(s,g,u);if(h!==u||l()!==u)throw Ms("此设备已切换存档，请刷新页面。");return y}async function x(g){let u=g.trim();if(!a(u))throw Ms("请输入以 "+n+" 开头的完整个人存档码。");let y=await Ec(s,{op:"book"},u);if(!y.profile)throw Ms("找不到这份存档，请核对后重试。");return{key:u,profile:y.profile,active:y.active}}function v(g){c(g),h=g}function m(){h&&h===l()&&t().removeItem(o),h=null}return{call:p,preview:x,use:v,forget:m,storageName:o,exists:()=>!!h,key:()=>h&&l()===h?h:null}}function Ac(){let e=crypto.getRandomValues(new Uint8Array(1))[0]%Sr.length;return{avatar:e,nickname:Sr[e]}}function tg(){return'<span class="edition" title="微信和网页共用同一张桌">微信同桌</span>'}function Jd(e){return!e||!It[e.id]?"":ne("resume",pe("replay",16)+"继续"+It[e.id].name+" · "+Ne(e.code),"resume-room")}function ig(e){return`<div class="archive-bar"><div class="archive-note">${pe(e?"check":"key",17)}
    <span>${e?"已连接云存档":"保存名片或开局时建立云存档"}</span></div>
    ${ne("archive",e?"备份与恢复":"找回存档","inline")}</div>`}function rg(e,t){return`<div class="sheet archive">
    <div class="minor-heading">${pe("lock",17)} 仅自己可见</div><h2 id="dialog-title">个人云存档</h2>
    <p class="note">微信与网页共用同一份 WX1 存档。</p>
    ${t?`<div class="archive-person">${Ti(e.avatar)}
      <div><b>${Ne(e.nickname)}</b><small>个人资料和已结束的对局自动保存</small></div></div>
      <p>换设备前请备份个人存档码。凭它就能找回名片和战绩，这也是唯一的恢复凭证。</p>
      <div class="archive-warning">${pe("lock",18)}<span>请保存在安全的地方。邀请朋友只需要房间号，别把存档码发给任何人。</span></div>
      ${ne("copyBook",pe("copy",18)+"复制个人存档码","primary")}
      ${ne("revealBook",pe("eye",16)+"显示存档码","secondary",!1,'aria-pressed="false"')}
      <div class="secret-output" hidden><input id="backup-value" aria-label="我的个人存档码" readonly autocomplete="off" spellcheck="false"></div>`:"<p>已经玩过？输入之前备份的个人存档码，在这里继续使用自己的头像、昵称和对局记录。</p>"}
    ${ne("restoreBook",pe("key",17)+(t?"使用其他存档":"输入个人存档码"),t?"secondary":"primary")}
    <p class="privacy-note">无需注册。昵称和头像会显示给同桌玩家。个人记录保存游戏、时间、人数、自己的身份和赛果，不保存聊天内容与他人身份。房间闲置约四小时后失效。</p>
    <div class="archive-actions">
       ${ne("editCard","返回名片","inline")}
       ${t?ne("bookOptions","存档管理","inline"):""}
    </div></div>`}function ng(e){return`<form class="sheet archive" id="restore-book">
    <div class="minor-heading">${pe("key",17)} 跨设备恢复</div><h2 id="dialog-title">找回个人存档</h2>
    <p>请在原设备上点右上角头像，打开「备份与恢复」并复制存档码。</p>
    <label for="restore-value">个人存档码</label>
    <input id="restore-value" type="password" class="field" name="pass" maxlength="90" placeholder="WX1. …" autocomplete="off" autocapitalize="none" spellcheck="false" required>
    ${e?"<small>这会切换本机的存档。请先备份当前存档码，原记录会保留在云端。</small>":""}
    <button class="primary">核对存档</button>${ne("archive","返回","secondary")}</form>`}function ag(e){return`<div class="sheet archive"><h2 id="dialog-title">使用这份存档？</h2>
    <div class="archive-person">${Ti(e.avatar)}<strong>${Ne(e.nickname)}</strong></div>
    <p>确认后，本设备将同步这份名片和对局记录。</p>
    ${ne("useBook","确认使用","primary")}${ne("archive","取消","secondary")}</div>`}function sg(){return`<div class="sheet archive"><h2 id="dialog-title">存档管理</h2>
    <p>退出后本机将不再关联这份云存档。请先备份存档码，否则无法找回。</p>
    ${ne("archive","返回备份","primary")}
    ${ne("forgetBook","仅在本机退出","secondary")}
    ${ne("erasePrompt","删除我的云存档","danger")}</div>`}function og(){return`<form class="sheet archive" id="erase-book">
    <h2 id="dialog-title">删除云存档？</h2>
    <p>删除后，所有设备上的这份名片、战绩和存档码都将失效。此操作无法撤销。</p>
    <label for="confirm-erase">请输入「删除」以确认</label>
    <input id="confirm-erase" name="confirm" class="field" required autocomplete="off" pattern="删除" maxlength="2">
    <button class="danger" disabled>永久删除</button>
    ${ne("archive","取消","secondary")}</form>`}function lg(e){return`<div class="sheet archive"><h2 id="dialog-title">已在另一张桌边</h2>
    <p>${Ne(It[e.id]?.name)} · ${Ne(e.code)}。一份存档只能占一个座位，回到原桌后可以继续或离开。</p>
    ${ne("resume","回到原桌","primary")}${ne("close","返回大厅","secondary")}</div>`}var n5=e=>new Date(e).toLocaleString("zh-CN",{year:"numeric",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1});function Qd(e,t,i=1){let{wins:r,total:n,entries:a,before:s}=t,o=a.map(l=>{let c=It[l.id],h=l.role||wi[l.side];if(!c)return"";let d=Ne(l.count)+" 人",p=l.seconds<60?"不到 1 分钟":Math.max(1,Math.round(l.seconds/60))+" 分钟",x=l.id==="avalon"?"任务 "+l.trace.filter(v=>v==="win").length+" 成 "+l.trace.filter(v=>v==="loss").length+" 败":"共 "+l.rounds+(l.id==="cipher"?" 回合":" 轮");return`<details class="past-game ${l.id}">
      <summary>
        <span class="mini-art">${bs(l.id)}</span>
        <span class="past-name"><b>${c.name}</b><small>${n5(l.at)} · ${d}</small></span>
        <span class="past-label ${l.won?"victory":""}">${l.won?"胜利":"落败"}<small>${Ne(h)}</small></span>
        ${pe("down",15)}
      </summary>
      <div class="past-result">${Ne(wi[l.winner])}胜利 · ${x}<small>${p}${l.practice?" · 单人试玩":""}${l.reason?" · "+Ne(l.reason):""}</small></div>
    </details>`}).join("");return`<div class="sheet archive results">
    <h2 id="dialog-title">对局记录</h2>
    <div class="stats">
      ${Ti(e.avatar)}
      <div><b>${Ne(e.nickname)}</b><small>${n?"云端记录":"个人名片"}</small></div>
      <span><strong>${n}</strong>总局数</span><span><strong>${r}</strong>获胜</span>
    </div>
    ${n?`<div class="past-list">${o}</div>`:`<div class="empty">${pe("history",37)}<p>还没有完成的对局</p><small>每次结算都会自动记录你的身份和赛果。</small>${ne("close","去选一局","secondary")}</div>`}
    ${i>1||s?`<div class="book-pages">${ne("newer","上一页","inline",i===1)}<span>${i}</span>${ne("older","下一页","inline",!s)}</div>`:""}
    ${ne("archive",pe("key",16)+"存档备份与恢复","inline archive-link")}</div>`}function Cc(e=0){let t=null,i=e;return{advance(r){return t!==null&&(i+=Math.max(0,Math.min(160,r-t))),t=r,i},read(){return i},pause(){t=null}}}function Er(e,t){let i=Math.min(1,Math.max(0,e/t));return i*i*(3-2*i)}function Rc(e=0){let t=Cc(e),i=Cc(e),r=t;return{focus(n){let a=n?i:t;return a===r?!1:(r.pause(),r=a,r.pause(),!0)},read:()=>r.read(),pause:()=>r.pause(),advance:n=>r.advance(n)}}function cg(e,t,i="",r=!1){if(e&&e.posture===t&&e.mark===i)return e;let n={posture:t,mark:i,pose:null,lighting:[0,0,0,0],move:null};if(!e?.pose||r||i==="private"||e.mark==="private"||e.mark==="nominated"&&i!=="voting"||e.mark==="voting"&&!i)return n;let a=i==="joining"||i==="nominated",s=i==="runoff"&&e.mark!=="runoff";return!a&&!s&&e.posture===t&&!e.move||(n.move={from:e.pose.slice(),glow:e.lighting[3],raised:a,candidate:s,start:null}),n}function ug(e,t,i,r){let n=e.move;n&&n.start==null&&(n.start=i);let a=n?Math.max(0,i-n.start):0;if(!n||r||a>=(n.raised||n.candidate?660:230))return e.pose=t,e.move=null,e.lighting[3]=0,t;let s=Er(a,220),o=t.map((h,d)=>n.from[d]+(h-n.from[d])*s),l=n.raised?.92:n.candidate?.48:0,c=a<85?n.glow+(l-n.glow)*Er(a,85):l*(1-Er(a-85,575));return e.lighting[3]=c,n.raised&&(o[2]+=.32*Math.sin(Math.PI*Er(a,395))),e.pose=o,o}var Ss=[{id:"lens",title:"显影镜",effect:"查验另一人的一张暗牌，不消耗本轮行动。",when:"任意行动阶段"},{id:"press",title:"记者证",effect:"选一张你亲自查过、仍然有效的暗牌，向全桌公开。",when:"任意行动阶段"},{id:"veil",title:"化名册",effect:"收回你的一张普通明牌，重新混排自己的暗牌。已受伤时不可用。",when:"任意行动阶段"},{id:"swap",title:"调包信",effect:"交换自己与另一人各一张暗牌。可能更换阵营，集齐两张首领牌可独赢。",when:"任意行动阶段"},{id:"seal",title:"封存令",effect:"让另一位持牌者交回枪牌，解除其指向。",when:"任意行动阶段"},{id:"witness",title:"证人保护",effect:"阻止本次开枪，开枪者交回枪牌。已表态后不能再用。",when:"开枪后、结算前"},{id:"shift",title:"换班表",effect:"改变轮转方向，此后按新方向行动。",when:"任意行动阶段"},{id:"aid",title:"急救箱",effect:"移除一名在场首领的受伤标记。已经亮出的牌仍然公开。",when:"任意行动阶段"},{id:"return",title:"接应车",effect:"令一名出局的普通成员以公开身份回到桌边。",when:"任意行动阶段"},{id:"mirror",title:"替身通行证",effect:"仅旁观者可在表态前替代目标。每次开枪限改一次，倒计时继续。",when:"开枪后、结算前"},{id:"split",title:"密令改签",effect:"把自己的一张普通暗牌在忠诚与变节间翻转，可能换队。首领牌不能改签。",when:"任意行动阶段"},{id:"coffee",title:"咖啡",effect:"当前回合结束后由你行动，再从你的位置按当前方向轮转。已有接手人时不能用。",when:"其他玩家的回合"},{id:"bag",title:"证物袋",effect:"把一位桌友的装备交给另一位桌友，不能交给自己。收到第二件时由接收者选留一件。",when:"任意行动阶段"},{id:"polygraph",title:"测谎仪",effect:"与另一人互查全部暗牌。双方只在各自的私人笔记里看到结果。",when:"任意行动阶段"},{id:"serum",title:"吐真剂",effect:"指定一位还有暗牌的玩家，由对方自己选一张公开。可以指定自己。",when:"任意行动阶段"},{id:"taser",title:"电击器",effect:"自己行动且没有枪牌时，从另一人接手枪牌并立即选定指向。本回合不能开枪。",when:"自己的行动阶段"}];var ko=Ss.map(e=>e.id),No=["quest","sunstone","bloodstone","approve","reject","mark","chest","crown","ballot","lantern"],a5=new Set(ko.concat(No)),ef=new Map,nt=14723153,Zt=11366206,si=16771258,Yt=1974580,Uo=4605272,Lc=7484711,Ts=1209198,tf=7662559,Es=16742739,xa=9644353,ws=2181233,s5=5517387;function fg(e){return a5.has(e)?(ef.has(e)||ef.set(e,ls(e,t=>o5(t,e))),ef.get(e)):null}function o5(e,t){let{drum:i,box:r,beam:n,face:a,joint:s,at:o}=e,l=(v,m,g,u,y,f,_,M=0)=>r(v,m-y*.5,g,u,y,f,_,M),c=(v,m,g,u,y=0)=>n(v,m,g,u,8,y),h=(v,m,g,u,y,f,_=0,M=24)=>n([v,m,g],[v,m,g+y],u,f,M,_),d=(v,m,g,u,y,f)=>{let _=[[v-u,m,g],[v,m+y,g],[v+u,m,g],[v,m-y,g]];for(let M=0;M<4;M++)a([_[M],_[(M+1)%4],[v,m,g+u*.6]],f,M===0?Qe:Jt)};function p(v,m,g,u){for(let y of[-1,1])for(let f of[-1,1])l(y*(v-12),m+f*(u-6),g,25,9,9,nt,B),l(y*(v-6),m+f*(u-13),g,9,25,9,nt,B)}function x(v,m,g,u=nt){l(v,m,g,26,35,10,u,B),l(v,m,g+6,13,16,4,Yt),l(v,m+5,g+10,7,17,4,nt)}if(t==="lens"){c([-134,-80,0],[-15,68,0],21,Zt,B),c([-133,-81,0],[-64,6,0],23,Lc),c([-144,-95,0],[-133,-81,0],26,nt,B),c([-71,-3,0],[-61,10,0],28,nt,B),h(41,119,-19,107,37,nt,B),h(41,119,18,95,5,Yt),h(41,119,23,85,6,2777963,Jt),h(41,119,29,77,4,4697780,Jt),h(41,119,-23,89,6,3843763,Jt);for(let v=0;v<3;v++)c([8+v*18,171-v*6,36],[-11+v*16,143-v*11,36],5-v,12386292,Qe);d(93,69,32,7,11,si)}else if(t==="press"){l(0,56,0,254,166,97,Yt),l(0,129,1,258,36,100,9603207,B),l(0,-24,0,256,16,100,Zt,B),l(-61,169,4,78,63,58,Uo),l(-61,173,34,54,26,7,si,Qe),l(61,129,52,42,26,12,ws,Jt),i(87,146,2,19,18,xa,12,19,B);for(let v=0;v<4;v++)h(10,49,40+v*21,76-v*5,22,[Zt,Uo,nt,Yt][v],B);h(10,49,126,44,7,ws,Jt),h(10,49,135,32,4,2700627,Jt),h(-2,66,139,10,2,9556450,Qe);for(let v=0;v<3;v++)l(-97+v*9,36,52,4,91,6,5327186);for(let v=0;v<4;v++)l(-68+v*39,44,-51,25,37,9,Uo)}else if(t==="veil"){l(0,67,0,191,254,51,Yt),l(4,70,0,192,243,44,si);for(let v of[-27,27])l(0,70,v,208,262,13,ws);l(-89,70,0,31,260,74,4470098);for(let v of[-40,-18,155,176])l(-89,v,0,34,8,77,nt,B);p(98,70,36,125);for(let v of[-1,1]){c([8,44,38],[v*67,112,38],11,nt,B);for(let m=0;m<3;m++)l(7+v*(35+12*m),83-m*17,39,28,7,9,nt,B)}d(8,66,48,19,40,si),l(27,-56,1,19,49,6,xa)}else if(t==="swap"){l(0,60,0,299,187,28,14067058),l(0,61,10,288,180,20,si),a([[-146,149,25],[146,149,25],[0,34,32]],16500621);for(let v of[-1,1])c([v*143,151,26],[0,34,34],3,Zt),c([v*141,-24,26],[v*36,57,25],2,Zt);h(0,43,27,39,12,xa,0,13),h(0,43,40,30,8,12399928,B,12),d(0,43,50,13,21,si),l(0,60,-18,266,159,4,13469532),l(0,61,-22,255,149,4,si)}else if(t==="seal")l(0,-42,0,211,55,138,Zt,B),l(0,-60,0,218,15,146,5317420),l(0,-12,0,196,17,129,nt,B),i(0,-5,0,60,27,nt,12,39,B),i(0,22,0,43,42,Lc,12,27),i(0,64,0,27,64,9650476,12,60),i(0,127,0,60,45,10570036,12,48),i(0,172,0,48,15,nt,12,33,B),i(0,59,0,34,8,nt,12,33,B),d(0,-37,71,16,22,si);else if(t==="witness"){for(let v=0;v<3;v++){let m=126-14*v,g=v*13;l(0,120,g,2*m,129-v*15,19,[Zt,si,ws][v],v<2?B:0),a([[-m,66+v*2,g+10],[m,66+v*2,g+10],[0,-86+14*v,g+10]],[Zt,si,ws][v])}h(0,82,37,54,13,1583428);for(let v=0;v<5;v++){let m=dt*v/5,g=u=>[Math.sin(u)*77,82+Math.cos(u)*77,54];a([[0,82,64],g(m),g(m+2*dt/5)],v%2?nt:si,B)}d(0,82,63,25,30,nt);for(let v of[-1,1])for(let m=0;m<3;m++)l(v*(84-m*12),96-m*26,41,8,21,6,nt,B)}else if(t==="shift"){h(0,207,-10,28,17,nt,B),h(0,207,8,15,4,Yt),l(0,176,1,36,26,41,Zt,B),h(0,55,-22,124,48,Zt,B),h(0,55,27,121,9,nt,B),h(0,55,37,107,8,1452089);for(let v=0;v<12;v++){let m=Math.sin(v*dt/12),g=Math.cos(v*dt/12);c([m*80,55+g*80,49],[m*97,55+g*97,49],4,si,B)}s(4,0,55,57,()=>c([0,55,57],[4,120,57],4,16412756,Qe)),c([4,55,54],[-42,78,54],5,nt,B),h(0,55,58,13,8,nt,B)}else if(t==="bag"){l(0,43,0,218,204,64,7553066),l(0,54,5,228,173,69,13210712),l(0,85,40,222,116,9,9786423),a([[-111,134,47],[111,134,47],[94,87,47],[0,31,48],[-94,87,47]],15910797);for(let v of[-1,1])c([0,33,50],[v*96,90,50],3,Zt,B),l(v*79,39,1,15,198,79,6173994),x(v*79,12,45),l(v*50,161,0,14,52,20,Yt),l(v*50,144,0,24,18,24,nt,B);l(0,188,0,110,18,22,Lc),l(0,192,0,74,18,26,6765610),h(0,43,48,36,9,8659254,0,12),h(0,43,58,29,5,13579584,0,12),d(0,43,64,12,16,nt)}else if(t==="polygraph"){l(0,56,-5,262,220,94,Yt),l(0,56,42,245,200,12,Zt,B),l(0,56,50,237,192,11,4281957),l(0,86,55,211,111,13,Yt),l(0,86,63,194,96,5,931899);for(let m=-3;m<=3;m++)l(m*24,86,67,1.6,93,2,2909027);for(let m=-1;m<=1;m++)l(0,86+m*25,67,192,1.6,2,2909027);let v=[[-95,80],[-64,80],[-47,103],[-31,80],[-15,80],[2,125],[20,49],[36,94],[52,80],[93,80]];v.slice(1).forEach(([m,g],u)=>c([...v[u],71],[m,g,71],3.4,8323019,Qe));for(let m of[-80,80])h(m,-4,56,21,16,Yt,B),h(m,-4,72,16,3,nt,B),l(m,-4,77,4,16,3,Yt);for(let m of[-1,0,1])l(m*23,-5,60,14,11,6,m?Ts:Es,Qe);for(let m of[-89,89])l(m,-61,0,41,14,71,Zt,B)}else if(t==="serum"){i(0,-74,0,66,17,Zt,12,77,B),i(0,-57,0,76,127,3771804,12,83,Jt),i(0,70,0,83,49,9629413,12,35,Jt),i(0,119,0,34,48,3771804,12,34,Jt),i(0,160,0,43,17,nt,12,43,B),i(0,177,0,27,31,11890492,10,33),i(0,207,0,34,5,15316860,10),i(0,-19,0,81,61,16768949,12,84),d(0,10,86,18,25,1794662);for(let g of[-36,-22])c([g,58,74],[g,72,74],3,si,Qe);for(let g of[-.4,2.9])o(0,0,0,g,()=>l(-52,-39,58,6,17,6,9629413,Qe))}else if(t==="taser"){l(0,53,0,168,268,67,Yt),l(0,60,0,184,220,79,13991465),l(0,69,41,152,172,13,3419448);for(let v of[-1,1])l(84*v,70,45,9,180,6,nt,B),l(53*v,188,0,33,25,45,Zt,B),l(53*v,205,0,22,12,33,9761773,Qe);for(let v=-2;v<=2;v++)l(v*22,-50,37,10,28,7,Uo);a([[6,144,50],[-51,55,50],[-6,55,50],[41,144,50]],16764214,Qe),a([[-8,83,51],[50,83,51],[-26,-5,51]],16771695,Qe),l(0,72,-43,111,120,8,Uo);for(let v=-2;v<=2;v++)l(0,72+v*18,-49,90,6,6,Yt)}else if(t==="coffee"){for(let[u,y,f,_,M]of[[-92,119,10,2311766,139],[-82,139,9,nt,141],[-73,141,5,16770490,134]])i(-13,u,0,y,f,_,24,M,_===nt?B:0);i(-19,-68,0,58,13,Zt,16,63,B),i(-19,-55,0,63,107,16770490,16,91),i(-19,-29,0,71,51,2311766,16,84);for(let[u,y]of[[-31,71],[22,85]])i(-19,u,0,y,5,nt,16,y+1,B);i(-19,52,0,93,10,Zt,16,93,B),i(-19,62,0,93,4,si,16,91),i(-19,66,0,79,1,4858905,20),i(-19,67,0,71,1,9585442,20),i(-21,68,-3,61,1,4857877,20);let g=[[61,42,0],[111,44,0],[127,24,0],[126,-6,0],[105,-25,0],[45,-38,0]];g.slice(1).forEach((u,y)=>c(g[y],u,12,16770490,B)),e.at(-19,-2,80,0,()=>d(0,0,0,17,20,nt));for(let[u,y]of[[-46,118],[10,159]]){let f=[[u,82,2],[u-10,99,2],[u+10,116,1],[u+11,y+6,1],[u-8,y+23,0]];f.slice(1).forEach((_,M)=>c(f[M],_,5-M*.65,16768949,Qe))}}else if(t==="aid"||t==="chest"){let v=t==="aid";l(0,46,0,242,177,125,v?Ts:Lc),l(0,93,0,245,8,127,Yt),l(0,-42,0,242,12,125,Zt,B);for(let g of[-1,1])l(g*46,147,0,13,36,26,nt,B),l(g*95,49,0,13,185,132,v?8830130:l5),x(g*79,87,68);l(0,169,0,103,23,28,Yt),v?(l(0,25,68,115,32,9,hg),l(0,25,68,32,115,9,hg)):(l(0,30,66,90,73,12,Zt,B),l(0,30,73,71,53,6,Yt),d(0,30,77,16,22,nt))}else if(t==="return"){l(0,24,0,320,88,146,15635526,B),l(0,1,0,326,25,156,Yt),l(-8,96,0,185,71,118,3560040,Jt),l(-8,135,0,201,13,127,nt,B),l(-8,152,0,51,21,27,pg,Qe);for(let v of[-1,1]){for(let m of[-1,1])h(m*99,0,v===1?72:-93,45,21,Yt),h(m*99,0,v===1?94:-101,28,9,Zt,B),h(m*99,0,v===1?103:-106,12,4,9082531,B),l(v*160,39,m*49,7,21,28,v>0?si:Es,Qe);l(-6,103,v*60,11,62,8,nt,B);for(let m=0;m<9;m++)l(m*17-74,51+m%2*10,v*73,16,10,5,Yt)}}else if(t==="mirror"){h(0,62,-18,121,36,Zt,B,12),h(0,62,20,114,7,ws,Jt,12);for(let v of[-1,1])l(v*53,86,36,90,87,20,si),l(v*48,81,49,48,26,9,Yt),l(v*72,136,43,63,17,14,nt,B),l(v*40,37,42,47,23,15,dg),l(v*83,158,40,14,51,13,nt,B);l(0,60,45,36,112,33,dg),d(0,118,55,18,31,tf),l(0,-64,-8,26,56,26,nt,B)}else if(t==="split")for(let v of[-1,1])o(v*53,v*18,v*29,v*.32,()=>{l(0,67,0,156,232,18,nt,B),l(0,67,0,140,216,21,v===1?xa:Ts),d(0,67,14,37,57,v===1?Es:tf),p(65,67,14,97)});else c5(e,t,l,h,d,c)}var l5=5385522,hg=15988970,pg=16768642,dg=14259532;function c5(e,t,i,r,n,a){let{drum:s,at:o,beam:l}=e;if(t==="quest"){i(0,60,0,191,210,12,15911303);for(let c of[-1,1]){a([-114,63+c*110,0],[114,63+c*110,0],22,15314284);for(let h of[-1,1])a([h*108,63+c*110,0],[h*129,63+c*110,0],27,nt,B)}for(let c=0;c<3;c++)i(-11,139-c*17,8,122-c*31,6,7,11627078);r(10,28,9,40,13,xa),n(10,28,24,18,26,nt)}else if(t==="sunstone"||t==="bloodstone"){let c=t==="sunstone",h=c?4514765:16734277;s(0,-74,0,110,22,Yt,10,113),s(0,-52,0,115,14,nt,10,103,B),s(0,-38,0,95,17,c?Ts:xa,10,80,B),s(0,-26,0,36,104,c?2139034:13186881,6,83,Jt),s(0,78,0,83,148,h,6,0,Jt);for(let d=0;d<5;d++)o(0,0,0,d*dt/5,()=>{s(0,-26,86,26,69,nt,4,0,B),n(0,-40,108,10,13,h)})}else if(["approve","reject","mark"].includes(t)){let c=t==="approve"?Ts:t==="reject"?xa:s5;if(r(0,62,-22,131,47,Zt,B),r(0,62,25,132,8,nt,B),r(0,62,34,115,6,c),t==="approve")a([-64,63,52],[-15,12,52],15,si,B),a([-15,12,52],[71,112,52],15,si,B);else if(t==="reject")for(let h of[-1,1])a([-59*h,124,51],[59*h,1,51],15,si,B);else{r(0,62,41,76,6,Es,Qe),r(0,62,47,61,6,c),n(0,62,55,18,22,Es);for(let h=0;h<4;h++){let d=dt*h/4;a([Math.cos(d)*49,62+Math.sin(d)*49,57],[Math.cos(d)*95,62+Math.sin(d)*95,57],6,nt,B)}}}else if(t==="crown"){s(0,-33,0,112,61,Zt,12,121,B),s(0,-20,0,121,33,nt,12,121,B);for(let c=0;c<8;c++)o(0,0,0,dt*c/8,()=>{e.roof(0,20,107,96,c%2?100:146,39,9,13,nt,B),s(0,c%2?115:160,107,13,18,si,6,9,B),n(0,56,127,16,22,c%2?tf:Es)})}else if(t==="ballot")i(0,23,0,211,133,146,Ts),i(0,82,0,227,23,159,Zt,B),i(0,94,0,139,7,22,Yt),i(0,129,0,109,111,9,si),i(0,171,0,114,9,10,nt),n(0,18,75,20,27,nt);else if(t==="lantern"){s(0,-64,0,91,33,Yt,8,79),s(0,-33,0,84,14,nt,8,85,B),s(0,-17,0,62,146,pg,8,61,Qe);for(let c=0;c<8;c++)o(0,0,0,c*dt/8,()=>i(0,48,67,10,171,10,Zt,B));s(0,122,0,95,52,nt,8,41,B),s(0,174,0,42,16,Yt,8,38),r(0,209,-6,26,13,nt,B),r(0,209,7,16,4,Yt)}}function Fo(e){let t=e[0],i=e[1],r=e[2];return Math.sqrt(t*t+i*i+r*r)}function of(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function u5(e,t,i,r){return e[0]=t,e[1]=i,e[2]=r,e}function mg(e,t,i){return e[0]=t[0]+i[0],e[1]=t[1]+i[1],e[2]=t[2]+i[2],e}function gg(e,t,i){return e[0]=t[0]-i[0],e[1]=t[1]-i[1],e[2]=t[2]-i[2],e}function h5(e,t,i){return e[0]=t[0]*i[0],e[1]=t[1]*i[1],e[2]=t[2]*i[2],e}function d5(e,t,i){return e[0]=t[0]/i[0],e[1]=t[1]/i[1],e[2]=t[2]/i[2],e}function rf(e,t,i){return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e}function f5(e,t){let i=t[0]-e[0],r=t[1]-e[1],n=t[2]-e[2];return Math.sqrt(i*i+r*r+n*n)}function p5(e,t){let i=t[0]-e[0],r=t[1]-e[1],n=t[2]-e[2];return i*i+r*r+n*n}function vg(e){let t=e[0],i=e[1],r=e[2];return t*t+i*i+r*r}function m5(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}function g5(e,t){return e[0]=1/t[0],e[1]=1/t[1],e[2]=1/t[2],e}function lf(e,t){let i=t[0],r=t[1],n=t[2],a=i*i+r*r+n*n;return a>0&&(a=1/Math.sqrt(a)),e[0]=t[0]*a,e[1]=t[1]*a,e[2]=t[2]*a,e}function Lg(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function xg(e,t,i){let r=t[0],n=t[1],a=t[2],s=i[0],o=i[1],l=i[2];return e[0]=n*l-a*o,e[1]=a*s-r*l,e[2]=r*o-n*s,e}function v5(e,t,i,r){let n=t[0],a=t[1],s=t[2];return e[0]=n+r*(i[0]-n),e[1]=a+r*(i[1]-a),e[2]=s+r*(i[2]-s),e}function x5(e,t,i,r,n){let a=Math.exp(-r*n),s=t[0],o=t[1],l=t[2];return e[0]=i[0]+(s-i[0])*a,e[1]=i[1]+(o-i[1])*a,e[2]=i[2]+(l-i[2])*a,e}function _5(e,t,i){let r=t[0],n=t[1],a=t[2],s=i[3]*r+i[7]*n+i[11]*a+i[15];return s=s||1,e[0]=(i[0]*r+i[4]*n+i[8]*a+i[12])/s,e[1]=(i[1]*r+i[5]*n+i[9]*a+i[13])/s,e[2]=(i[2]*r+i[6]*n+i[10]*a+i[14])/s,e}function y5(e,t,i){let r=t[0],n=t[1],a=t[2],s=i[3]*r+i[7]*n+i[11]*a+i[15];return s=s||1,e[0]=(i[0]*r+i[4]*n+i[8]*a)/s,e[1]=(i[1]*r+i[5]*n+i[9]*a)/s,e[2]=(i[2]*r+i[6]*n+i[10]*a)/s,e}function b5(e,t,i){let r=t[0],n=t[1],a=t[2];return e[0]=r*i[0]+n*i[3]+a*i[6],e[1]=r*i[1]+n*i[4]+a*i[7],e[2]=r*i[2]+n*i[5]+a*i[8],e}function M5(e,t,i){let r=t[0],n=t[1],a=t[2],s=i[0],o=i[1],l=i[2],c=i[3],h=o*a-l*n,d=l*r-s*a,p=s*n-o*r,x=o*p-l*d,v=l*h-s*p,m=s*d-o*h,g=c*2;return h*=g,d*=g,p*=g,x*=2,v*=2,m*=2,e[0]=r+h+x,e[1]=n+d+v,e[2]=a+p+m,e}var S5=(function(){let e=[0,0,0],t=[0,0,0];return function(i,r){of(e,i),of(t,r),lf(e,e),lf(t,t);let n=Lg(e,t);return n>1?0:n<-1?Math.PI:Math.acos(n)}})();function w5(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}var gn=class Ig extends Array{constructor(t=0,i=t,r=t){return super(t,i,r),this}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(t){this[0]=t}set y(t){this[1]=t}set z(t){this[2]=t}set(t,i=t,r=t){return t.length?this.copy(t):(u5(this,t,i,r),this)}copy(t){return of(this,t),this}add(t,i){return i?mg(this,t,i):mg(this,this,t),this}sub(t,i){return i?gg(this,t,i):gg(this,this,t),this}multiply(t){return t.length?h5(this,this,t):rf(this,this,t),this}divide(t){return t.length?d5(this,this,t):rf(this,this,1/t),this}inverse(t=this){return g5(this,t),this}len(){return Fo(this)}distance(t){return t?f5(this,t):Fo(this)}squaredLen(){return vg(this)}squaredDistance(t){return t?p5(this,t):vg(this)}negate(t=this){return m5(this,t),this}cross(t,i){return i?xg(this,t,i):xg(this,this,t),this}scale(t){return rf(this,this,t),this}normalize(){return lf(this,this),this}dot(t){return Lg(this,t)}equals(t){return w5(this,t)}applyMatrix3(t){return b5(this,this,t),this}applyMatrix4(t){return _5(this,this,t),this}scaleRotateMatrix4(t){return y5(this,this,t),this}applyQuaternion(t){return M5(this,this,t),this}angle(t){return S5(this,t)}lerp(t,i){return v5(this,this,t,i),this}smoothLerp(t,i,r){return x5(this,this,t,i,r),this}clone(){return new Ig(this[0],this[1],this[2])}fromArray(t,i=0){return this[0]=t[i],this[1]=t[i+1],this[2]=t[i+2],this}toArray(t=[],i=0){return t[i]=this[0],t[i+1]=this[1],t[i+2]=this[2],t}transformDirection(t){let i=this[0],r=this[1],n=this[2];return this[0]=t[0]*i+t[4]*r+t[8]*n,this[1]=t[1]*i+t[5]*r+t[9]*n,this[2]=t[2]*i+t[6]*r+t[10]*n,this.normalize()}},_g=new gn,T5=1,E5=1,yg=!1,Pg=class{constructor(e,t={}){e.canvas||console.error("gl not passed as first argument to Geometry"),this.gl=e,this.attributes=t,this.id=T5++,this.VAOs={},this.drawRange={start:0,count:0},this.instancedCount=0,this.gl.renderer.bindVertexArray(null),this.gl.renderer.currentGeometry=null,this.glState=this.gl.renderer.state;for(let i in t)this.addAttribute(i,t[i])}addAttribute(e,t){if(this.attributes[e]=t,t.id=E5++,t.size=t.size||1,t.type=t.type||(t.data.constructor===Float32Array?this.gl.FLOAT:t.data.constructor===Uint16Array?this.gl.UNSIGNED_SHORT:this.gl.UNSIGNED_INT),t.target=e==="index"?this.gl.ELEMENT_ARRAY_BUFFER:this.gl.ARRAY_BUFFER,t.normalized=t.normalized||!1,t.stride=t.stride||0,t.offset=t.offset||0,t.count=t.count||(t.stride?t.data.byteLength/t.stride:t.data.length/t.size),t.divisor=t.instanced||0,t.needsUpdate=!1,t.usage=t.usage||this.gl.STATIC_DRAW,t.buffer||this.updateAttribute(t),t.divisor){if(this.isInstanced=!0,this.instancedCount&&this.instancedCount!==t.count*t.divisor)return console.warn("geometry has multiple instanced buffers of different length"),this.instancedCount=Math.min(this.instancedCount,t.count*t.divisor);this.instancedCount=t.count*t.divisor}else e==="index"?this.drawRange.count=t.count:this.attributes.index||(this.drawRange.count=Math.max(this.drawRange.count,t.count))}updateAttribute(e){let t=!e.buffer;t&&(e.buffer=this.gl.createBuffer()),this.glState.boundBuffer!==e.buffer&&(this.gl.bindBuffer(e.target,e.buffer),this.glState.boundBuffer=e.buffer),t?this.gl.bufferData(e.target,e.data,e.usage):this.gl.bufferSubData(e.target,0,e.data),e.needsUpdate=!1}setIndex(e){this.addAttribute("index",e)}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}setInstancedCount(e){this.instancedCount=e}createVAO(e){this.VAOs[e.attributeOrder]=this.gl.renderer.createVertexArray(),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.bindAttributes(e)}bindAttributes(e){e.attributeLocations.forEach((t,{name:i,type:r})=>{if(!this.attributes[i]){console.warn(`active attribute ${i} not being supplied`);return}let n=this.attributes[i];this.gl.bindBuffer(n.target,n.buffer),this.glState.boundBuffer=n.buffer;let a=1;r===35674&&(a=2),r===35675&&(a=3),r===35676&&(a=4);let s=n.size/a,o=a===1?0:a*a*4,l=a===1?0:a*4;for(let c=0;c<a;c++)this.gl.vertexAttribPointer(t+c,s,n.type,n.normalized,n.stride+o,n.offset+c*l),this.gl.enableVertexAttribArray(t+c),this.gl.renderer.vertexAttribDivisor(t+c,n.divisor)}),this.attributes.index&&this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.attributes.index.buffer)}draw({program:e,mode:t=this.gl.TRIANGLES}){this.gl.renderer.currentGeometry!==`${this.id}_${e.attributeOrder}`&&(this.VAOs[e.attributeOrder]||this.createVAO(e),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.gl.renderer.currentGeometry=`${this.id}_${e.attributeOrder}`),e.attributeLocations.forEach((r,{name:n})=>{let a=this.attributes[n];a.needsUpdate&&this.updateAttribute(a)});let i=2;this.attributes.index?.type===this.gl.UNSIGNED_INT&&(i=4),this.isInstanced?this.attributes.index?this.gl.renderer.drawElementsInstanced(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i,this.instancedCount):this.gl.renderer.drawArraysInstanced(t,this.drawRange.start,this.drawRange.count,this.instancedCount):this.attributes.index?this.gl.drawElements(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i):this.gl.drawArrays(t,this.drawRange.start,this.drawRange.count)}getPosition(){let e=this.attributes.position;if(e.data)return e;if(!yg)return console.warn("No position buffer data found to compute bounds"),yg=!0}computeBoundingBox(e){e||(e=this.getPosition());let t=e.data,i=e.size;this.bounds||(this.bounds={min:new gn,max:new gn,center:new gn,scale:new gn,radius:1/0});let r=this.bounds.min,n=this.bounds.max,a=this.bounds.center,s=this.bounds.scale;r.set(1/0),n.set(-1/0);for(let o=0,l=t.length;o<l;o+=i){let c=t[o],h=t[o+1],d=t[o+2];r.x=Math.min(c,r.x),r.y=Math.min(h,r.y),r.z=Math.min(d,r.z),n.x=Math.max(c,n.x),n.y=Math.max(h,n.y),n.z=Math.max(d,n.z)}s.sub(n,r),a.add(r,n).divide(2)}computeBoundingSphere(e){e||(e=this.getPosition());let t=e.data,i=e.size;this.bounds||this.computeBoundingBox(e);let r=0;for(let n=0,a=t.length;n<a;n+=i)_g.fromArray(t,n),r=Math.max(r,this.bounds.center.squaredDistance(_g));this.bounds.radius=Math.sqrt(r)}remove(){for(let e in this.VAOs)this.gl.renderer.deleteVertexArray(this.VAOs[e]),delete this.VAOs[e];for(let e in this.attributes)this.gl.deleteBuffer(this.attributes[e].buffer),delete this.attributes[e]}},A5=1,bg={},Dg=class{constructor(e,{vertex:t,fragment:i,uniforms:r={},transparent:n=!1,cullFace:a=e.BACK,frontFace:s=e.CCW,depthTest:o=!0,depthWrite:l=!0,depthFunc:c=e.LEQUAL}={}){e.canvas||console.error("gl not passed as first argument to Program"),this.gl=e,this.uniforms=r,this.id=A5++,t||console.warn("vertex shader not supplied"),i||console.warn("fragment shader not supplied"),this.transparent=n,this.cullFace=a,this.frontFace=s,this.depthTest=o,this.depthWrite=l,this.depthFunc=c,this.blendFunc={},this.blendEquation={},this.stencilFunc={},this.stencilOp={},this.transparent&&!this.blendFunc.src&&(this.gl.renderer.premultipliedAlpha?this.setBlendFunc(this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA):this.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA)),this.vertexShader=e.createShader(e.VERTEX_SHADER),this.fragmentShader=e.createShader(e.FRAGMENT_SHADER),this.program=e.createProgram(),e.attachShader(this.program,this.vertexShader),e.attachShader(this.program,this.fragmentShader),this.setShaders({vertex:t,fragment:i})}setShaders({vertex:e,fragment:t}){if(e&&(this.gl.shaderSource(this.vertexShader,e),this.gl.compileShader(this.vertexShader),this.gl.getShaderInfoLog(this.vertexShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${Mg(e)}`)),t&&(this.gl.shaderSource(this.fragmentShader,t),this.gl.compileShader(this.fragmentShader),this.gl.getShaderInfoLog(this.fragmentShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${Mg(t)}`)),this.gl.linkProgram(this.program),!this.gl.getProgramParameter(this.program,this.gl.LINK_STATUS))return console.warn(this.gl.getProgramInfoLog(this.program));this.uniformLocations=new Map;let i=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_UNIFORMS);for(let a=0;a<i;a++){let s=this.gl.getActiveUniform(this.program,a);this.uniformLocations.set(s,this.gl.getUniformLocation(this.program,s.name));let o=s.name.match(/(\w+)/g);s.uniformName=o[0],s.nameComponents=o.slice(1)}this.attributeLocations=new Map;let r=[],n=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let s=this.gl.getActiveAttrib(this.program,a),o=this.gl.getAttribLocation(this.program,s.name);o!==-1&&(r[o]=s.name,this.attributeLocations.set(s,o))}this.attributeOrder=r.join("")}setBlendFunc(e,t,i,r){this.blendFunc.src=e,this.blendFunc.dst=t,this.blendFunc.srcAlpha=i,this.blendFunc.dstAlpha=r,e&&(this.transparent=!0)}setBlendEquation(e,t){this.blendEquation.modeRGB=e,this.blendEquation.modeAlpha=t}setStencilFunc(e,t,i){this.stencilRef=t,this.stencilFunc.func=e,this.stencilFunc.ref=t,this.stencilFunc.mask=i}setStencilOp(e,t,i){this.stencilOp.stencilFail=e,this.stencilOp.depthFail=t,this.stencilOp.depthPass=i}applyState(){this.depthTest?this.gl.renderer.enable(this.gl.DEPTH_TEST):this.gl.renderer.disable(this.gl.DEPTH_TEST),this.cullFace?this.gl.renderer.enable(this.gl.CULL_FACE):this.gl.renderer.disable(this.gl.CULL_FACE),this.blendFunc.src?this.gl.renderer.enable(this.gl.BLEND):this.gl.renderer.disable(this.gl.BLEND),this.cullFace&&this.gl.renderer.setCullFace(this.cullFace),this.gl.renderer.setFrontFace(this.frontFace),this.gl.renderer.setDepthMask(this.depthWrite),this.gl.renderer.setDepthFunc(this.depthFunc),this.blendFunc.src&&this.gl.renderer.setBlendFunc(this.blendFunc.src,this.blendFunc.dst,this.blendFunc.srcAlpha,this.blendFunc.dstAlpha),this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB,this.blendEquation.modeAlpha),this.stencilFunc.func||this.stencilOp.stencilFail?this.gl.renderer.enable(this.gl.STENCIL_TEST):this.gl.renderer.disable(this.gl.STENCIL_TEST),this.gl.renderer.setStencilFunc(this.stencilFunc.func,this.stencilFunc.ref,this.stencilFunc.mask),this.gl.renderer.setStencilOp(this.stencilOp.stencilFail,this.stencilOp.depthFail,this.stencilOp.depthPass)}use({flipFaces:e=!1}={}){let t=-1;this.gl.renderer.state.currentProgram===this.id||(this.gl.useProgram(this.program),this.gl.renderer.state.currentProgram=this.id),this.uniformLocations.forEach((i,r)=>{let n=this.uniforms[r.uniformName];for(let a of r.nameComponents){if(!n)break;if(a in n)n=n[a];else{if(Array.isArray(n.value))break;n=void 0;break}}if(!n)return Sg(`Active uniform ${r.name} has not been supplied`);if(n&&n.value===void 0)return Sg(`${r.name} uniform is missing a value parameter`);if(n.value.texture)return t=t+1,n.value.update(t),nf(this.gl,r.type,i,t);if(n.value.length&&n.value[0].texture){let a=[];return n.value.forEach(s=>{t=t+1,s.update(t),a.push(t)}),nf(this.gl,r.type,i,a)}nf(this.gl,r.type,i,n.value)}),this.applyState(),e&&this.gl.renderer.setFrontFace(this.frontFace===this.gl.CCW?this.gl.CW:this.gl.CCW)}remove(){this.gl.deleteProgram(this.program)}};function nf(e,t,i,r){r=r.length?C5(r):r;let n=e.renderer.state.uniformLocations.get(i);if(r.length)if(n===void 0||n.length!==r.length)e.renderer.state.uniformLocations.set(i,r.slice(0));else{if(R5(n,r))return;n.set?n.set(r):L5(n,r),e.renderer.state.uniformLocations.set(i,n)}else{if(n===r)return;e.renderer.state.uniformLocations.set(i,r)}switch(t){case 5126:return r.length?e.uniform1fv(i,r):e.uniform1f(i,r);case 35664:return e.uniform2fv(i,r);case 35665:return e.uniform3fv(i,r);case 35666:return e.uniform4fv(i,r);case 35670:case 5124:case 35678:case 36306:case 35680:case 36289:return r.length?e.uniform1iv(i,r):e.uniform1i(i,r);case 35671:case 35667:return e.uniform2iv(i,r);case 35672:case 35668:return e.uniform3iv(i,r);case 35673:case 35669:return e.uniform4iv(i,r);case 35674:return e.uniformMatrix2fv(i,!1,r);case 35675:return e.uniformMatrix3fv(i,!1,r);case 35676:return e.uniformMatrix4fv(i,!1,r)}}function Mg(e){let t=e.split(`
`);for(let i=0;i<t.length;i++)t[i]=i+1+": "+t[i];return t.join(`
`)}function C5(e){let t=e.length,i=e[0].length;if(i===void 0)return e;let r=t*i,n=bg[r];n||(bg[r]=n=new Float32Array(r));for(let a=0;a<t;a++)n.set(e[a],a*i);return n}function R5(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function L5(e,t){for(let i=0,r=e.length;i<r;i++)e[i]=t[i]}var af=0;function Sg(e){af>100||(console.warn(e),af++,af>100&&console.warn("More than 100 program warnings - stopping logs."))}var sf=new gn,I5=1,Ug=class{constructor({canvas:e=document.createElement("canvas"),width:t=300,height:i=150,dpr:r=1,alpha:n=!1,depth:a=!0,stencil:s=!1,antialias:o=!1,premultipliedAlpha:l=!1,preserveDrawingBuffer:c=!1,powerPreference:h="default",autoClear:d=!0,webgl:p=2}={}){let x={alpha:n,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h};this.dpr=r,this.alpha=n,this.color=!0,this.depth=a,this.stencil=s,this.premultipliedAlpha=l,this.autoClear=d,this.id=I5++,p===2&&(this.gl=e.getContext("webgl2",x)),this.isWebgl2=!!this.gl,this.gl||(this.gl=e.getContext("webgl",x)),this.gl||console.error("unable to create webgl context"),this.gl.renderer=this,this.setSize(t,i),this.state={},this.state.blendFunc={src:this.gl.ONE,dst:this.gl.ZERO},this.state.blendEquation={modeRGB:this.gl.FUNC_ADD},this.state.cullFace=!1,this.state.frontFace=this.gl.CCW,this.state.depthMask=!0,this.state.depthFunc=this.gl.LEQUAL,this.state.premultiplyAlpha=!1,this.state.flipY=!1,this.state.unpackAlignment=4,this.state.framebuffer=null,this.state.viewport={x:0,y:0,width:null,height:null},this.state.textureUnits=[],this.state.activeTextureUnit=0,this.state.boundBuffer=null,this.state.uniformLocations=new Map,this.state.currentProgram=null,this.extensions={},this.isWebgl2?(this.getExtension("EXT_color_buffer_float"),this.getExtension("OES_texture_float_linear")):(this.getExtension("OES_texture_float"),this.getExtension("OES_texture_float_linear"),this.getExtension("OES_texture_half_float"),this.getExtension("OES_texture_half_float_linear"),this.getExtension("OES_element_index_uint"),this.getExtension("OES_standard_derivatives"),this.getExtension("EXT_sRGB"),this.getExtension("WEBGL_depth_texture"),this.getExtension("WEBGL_draw_buffers")),this.getExtension("WEBGL_compressed_texture_astc"),this.getExtension("EXT_texture_compression_bptc"),this.getExtension("WEBGL_compressed_texture_s3tc"),this.getExtension("WEBGL_compressed_texture_etc1"),this.getExtension("WEBGL_compressed_texture_pvrtc"),this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),this.vertexAttribDivisor=this.getExtension("ANGLE_instanced_arrays","vertexAttribDivisor","vertexAttribDivisorANGLE"),this.drawArraysInstanced=this.getExtension("ANGLE_instanced_arrays","drawArraysInstanced","drawArraysInstancedANGLE"),this.drawElementsInstanced=this.getExtension("ANGLE_instanced_arrays","drawElementsInstanced","drawElementsInstancedANGLE"),this.createVertexArray=this.getExtension("OES_vertex_array_object","createVertexArray","createVertexArrayOES"),this.bindVertexArray=this.getExtension("OES_vertex_array_object","bindVertexArray","bindVertexArrayOES"),this.deleteVertexArray=this.getExtension("OES_vertex_array_object","deleteVertexArray","deleteVertexArrayOES"),this.drawBuffers=this.getExtension("WEBGL_draw_buffers","drawBuffers","drawBuffersWEBGL"),this.parameters={},this.parameters.maxTextureUnits=this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),this.parameters.maxAnisotropy=this.getExtension("EXT_texture_filter_anisotropic")?this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0}setSize(e,t){this.width=e,this.height=t,this.gl.canvas.width=e*this.dpr,this.gl.canvas.height=t*this.dpr,this.gl.canvas.style&&Object.assign(this.gl.canvas.style,{width:e+"px",height:t+"px"})}setViewport(e,t,i=0,r=0){this.state.viewport.width===e&&this.state.viewport.height===t||(this.state.viewport.width=e,this.state.viewport.height=t,this.state.viewport.x=i,this.state.viewport.y=r,this.gl.viewport(i,r,e,t))}setScissor(e,t,i=0,r=0){this.gl.scissor(i,r,e,t)}enable(e){this.state[e]!==!0&&(this.gl.enable(e),this.state[e]=!0)}disable(e){this.state[e]!==!1&&(this.gl.disable(e),this.state[e]=!1)}setBlendFunc(e,t,i,r){this.state.blendFunc.src===e&&this.state.blendFunc.dst===t&&this.state.blendFunc.srcAlpha===i&&this.state.blendFunc.dstAlpha===r||(this.state.blendFunc.src=e,this.state.blendFunc.dst=t,this.state.blendFunc.srcAlpha=i,this.state.blendFunc.dstAlpha=r,i!==void 0?this.gl.blendFuncSeparate(e,t,i,r):this.gl.blendFunc(e,t))}setBlendEquation(e,t){e=e||this.gl.FUNC_ADD,!(this.state.blendEquation.modeRGB===e&&this.state.blendEquation.modeAlpha===t)&&(this.state.blendEquation.modeRGB=e,this.state.blendEquation.modeAlpha=t,t!==void 0?this.gl.blendEquationSeparate(e,t):this.gl.blendEquation(e))}setCullFace(e){this.state.cullFace!==e&&(this.state.cullFace=e,this.gl.cullFace(e))}setFrontFace(e){this.state.frontFace!==e&&(this.state.frontFace=e,this.gl.frontFace(e))}setDepthMask(e){this.state.depthMask!==e&&(this.state.depthMask=e,this.gl.depthMask(e))}setDepthFunc(e){this.state.depthFunc!==e&&(this.state.depthFunc=e,this.gl.depthFunc(e))}setStencilMask(e){this.state.stencilMask!==e&&(this.state.stencilMask=e,this.gl.stencilMask(e))}setStencilFunc(e,t,i){this.state.stencilFunc===e&&this.state.stencilRef===t&&this.state.stencilFuncMask===i||(this.state.stencilFunc=e||this.gl.ALWAYS,this.state.stencilRef=t||0,this.state.stencilFuncMask=i||0,this.gl.stencilFunc(e||this.gl.ALWAYS,t||0,i||0))}setStencilOp(e,t,i){this.state.stencilFail===e&&this.state.stencilDepthFail===t&&this.state.stencilDepthPass===i||(this.state.stencilFail=e,this.state.stencilDepthFail=t,this.state.stencilDepthPass=i,this.gl.stencilOp(e,t,i))}activeTexture(e){this.state.activeTextureUnit!==e&&(this.state.activeTextureUnit=e,this.gl.activeTexture(this.gl.TEXTURE0+e))}bindFramebuffer({target:e=this.gl.FRAMEBUFFER,buffer:t=null}={}){this.state.framebuffer!==t&&(this.state.framebuffer=t,this.gl.bindFramebuffer(e,t))}getExtension(e,t,i){return t&&this.gl[t]?this.gl[t].bind(this.gl):(this.extensions[e]||(this.extensions[e]=this.gl.getExtension(e)),t?this.extensions[e]?this.extensions[e][i].bind(this.extensions[e]):null:this.extensions[e])}sortOpaque(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:e.zDepth!==t.zDepth?e.zDepth-t.zDepth:t.id-e.id}sortTransparent(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.zDepth!==t.zDepth?t.zDepth-e.zDepth:t.id-e.id}sortUI(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:t.id-e.id}getRenderList({scene:e,camera:t,frustumCull:i,sort:r}){let n=[];if(t&&i&&t.updateFrustum(),e.traverse(a=>{if(!a.visible)return!0;a.draw&&(i&&a.frustumCulled&&t&&!t.frustumIntersectsMesh(a)||n.push(a))}),r){let a=[],s=[],o=[];n.forEach(l=>{l.program.transparent?l.program.depthTest?s.push(l):o.push(l):a.push(l),l.zDepth=0,!(l.renderOrder!==0||!l.program.depthTest||!t)&&(l.worldMatrix.getTranslation(sf),sf.applyMatrix4(t.projectionViewMatrix),l.zDepth=sf.z)}),a.sort(this.sortOpaque),s.sort(this.sortTransparent),o.sort(this.sortUI),n=a.concat(s,o)}return n}render({scene:e,camera:t,target:i=null,update:r=!0,sort:n=!0,frustumCull:a=!0,clear:s}){i===null?(this.bindFramebuffer(),this.setViewport(this.width*this.dpr,this.height*this.dpr)):(this.bindFramebuffer(i),this.setViewport(i.width,i.height)),(s||this.autoClear&&s!==!1)&&(this.depth&&(!i||i.depth)&&(this.enable(this.gl.DEPTH_TEST),this.setDepthMask(!0)),(this.stencil||!i||i.stencil)&&(this.enable(this.gl.STENCIL_TEST),this.setStencilMask(255)),this.gl.clear((this.color?this.gl.COLOR_BUFFER_BIT:0)|(this.depth?this.gl.DEPTH_BUFFER_BIT:0)|(this.stencil?this.gl.STENCIL_BUFFER_BIT:0))),r&&e.updateMatrixWorld(),t&&t.updateMatrixWorld(),this.getRenderList({scene:e,camera:t,frustumCull:a,sort:n}).forEach(o=>{o.draw({camera:t})})}};function P5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}function D5(e,t,i,r,n){return e[0]=t,e[1]=i,e[2]=r,e[3]=n,e}function U5(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=i*i+r*r+n*n+a*a;return s>0&&(s=1/Math.sqrt(s)),e[0]=i*s,e[1]=r*s,e[2]=n*s,e[3]=a*s,e}function k5(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function N5(e){return e[0]=0,e[1]=0,e[2]=0,e[3]=1,e}function F5(e,t,i){i=i*.5;let r=Math.sin(i);return e[0]=r*t[0],e[1]=r*t[1],e[2]=r*t[2],e[3]=Math.cos(i),e}function wg(e,t,i){let r=t[0],n=t[1],a=t[2],s=t[3],o=i[0],l=i[1],c=i[2],h=i[3];return e[0]=r*h+s*o+n*c-a*l,e[1]=n*h+s*l+a*o-r*c,e[2]=a*h+s*c+r*l-n*o,e[3]=s*h-r*o-n*l-a*c,e}function z5(e,t,i){i*=.5;let r=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l+s*o,e[1]=n*l+a*o,e[2]=a*l-n*o,e[3]=s*l-r*o,e}function O5(e,t,i){i*=.5;let r=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l-a*o,e[1]=n*l+s*o,e[2]=a*l+r*o,e[3]=s*l-n*o,e}function B5(e,t,i){i*=.5;let r=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l+n*o,e[1]=n*l-r*o,e[2]=a*l+s*o,e[3]=s*l-a*o,e}function H5(e,t,i,r){let n=t[0],a=t[1],s=t[2],o=t[3],l=i[0],c=i[1],h=i[2],d=i[3],p,x,v,m,g;return x=n*l+a*c+s*h+o*d,x<0&&(x=-x,l=-l,c=-c,h=-h,d=-d),1-x>1e-6?(p=Math.acos(x),v=Math.sin(p),m=Math.sin((1-r)*p)/v,g=Math.sin(r*p)/v):(m=1-r,g=r),e[0]=m*n+g*l,e[1]=m*a+g*c,e[2]=m*s+g*h,e[3]=m*o+g*d,e}function V5(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=i*i+r*r+n*n+a*a,o=s?1/s:0;return e[0]=-i*o,e[1]=-r*o,e[2]=-n*o,e[3]=a*o,e}function G5(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e[3]=t[3],e}function $5(e,t){let i=t[0]+t[4]+t[8],r;if(i>0)r=Math.sqrt(i+1),e[3]=.5*r,r=.5/r,e[0]=(t[5]-t[7])*r,e[1]=(t[6]-t[2])*r,e[2]=(t[1]-t[3])*r;else{let n=0;t[4]>t[0]&&(n=1),t[8]>t[n*3+n]&&(n=2);let a=(n+1)%3,s=(n+2)%3;r=Math.sqrt(t[n*3+n]-t[a*3+a]-t[s*3+s]+1),e[n]=.5*r,r=.5/r,e[3]=(t[a*3+s]-t[s*3+a])*r,e[a]=(t[a*3+n]+t[n*3+a])*r,e[s]=(t[s*3+n]+t[n*3+s])*r}return e}function W5(e,t,i="YXZ"){let r=Math.sin(t[0]*.5),n=Math.cos(t[0]*.5),a=Math.sin(t[1]*.5),s=Math.cos(t[1]*.5),o=Math.sin(t[2]*.5),l=Math.cos(t[2]*.5);return i==="XYZ"?(e[0]=r*s*l+n*a*o,e[1]=n*a*l-r*s*o,e[2]=n*s*o+r*a*l,e[3]=n*s*l-r*a*o):i==="YXZ"?(e[0]=r*s*l+n*a*o,e[1]=n*a*l-r*s*o,e[2]=n*s*o-r*a*l,e[3]=n*s*l+r*a*o):i==="ZXY"?(e[0]=r*s*l-n*a*o,e[1]=n*a*l+r*s*o,e[2]=n*s*o+r*a*l,e[3]=n*s*l-r*a*o):i==="ZYX"?(e[0]=r*s*l-n*a*o,e[1]=n*a*l+r*s*o,e[2]=n*s*o-r*a*l,e[3]=n*s*l+r*a*o):i==="YZX"?(e[0]=r*s*l+n*a*o,e[1]=n*a*l+r*s*o,e[2]=n*s*o-r*a*l,e[3]=n*s*l-r*a*o):i==="XZY"&&(e[0]=r*s*l-n*a*o,e[1]=n*a*l-r*s*o,e[2]=n*s*o+r*a*l,e[3]=n*s*l+r*a*o),e}var j5=P5,q5=D5,X5=k5,Z5=U5,Y5=class extends Array{constructor(e=0,t=0,i=0,r=1){super(e,t,i,r),this.onChange=()=>{},this._target=this;let n=["0","1","2","3"];return new Proxy(this,{set(a,s){let o=Reflect.set(...arguments);return o&&n.includes(s)&&a.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}get w(){return this[3]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set w(e){this._target[3]=e,this.onChange()}identity(){return N5(this._target),this.onChange(),this}set(e,t,i,r){return e.length?this.copy(e):(q5(this._target,e,t,i,r),this.onChange(),this)}rotateX(e){return z5(this._target,this._target,e),this.onChange(),this}rotateY(e){return O5(this._target,this._target,e),this.onChange(),this}rotateZ(e){return B5(this._target,this._target,e),this.onChange(),this}inverse(e=this._target){return V5(this._target,e),this.onChange(),this}conjugate(e=this._target){return G5(this._target,e),this.onChange(),this}copy(e){return j5(this._target,e),this.onChange(),this}normalize(e=this._target){return Z5(this._target,e),this.onChange(),this}multiply(e,t){return t?wg(this._target,e,t):wg(this._target,this._target,e),this.onChange(),this}dot(e){return X5(this._target,e)}fromMatrix3(e){return $5(this._target,e),this.onChange(),this}fromEuler(e,t){return W5(this._target,e,e.order),t||this.onChange(),this}fromAxisAngle(e,t){return F5(this._target,e,t),this.onChange(),this}slerp(e,t){return H5(this._target,this._target,e,t),this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this._target[3]=e[t+3],this.onChange(),this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e}},K5=1e-6;function J5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function Q5(e,t,i,r,n,a,s,o,l,c,h,d,p,x,v,m,g){return e[0]=t,e[1]=i,e[2]=r,e[3]=n,e[4]=a,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e[9]=h,e[10]=d,e[11]=p,e[12]=x,e[13]=v,e[14]=m,e[15]=g,e}function eS(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function tS(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],x=t[11],v=t[12],m=t[13],g=t[14],u=t[15],y=i*o-r*s,f=i*l-n*s,_=i*c-a*s,M=r*l-n*o,b=r*c-a*o,w=n*c-a*l,E=h*m-d*v,S=h*g-p*v,T=h*u-x*v,C=d*g-p*m,R=d*u-x*m,A=p*u-x*g,L=y*A-f*R+_*C+M*T-b*S+w*E;return L?(L=1/L,e[0]=(o*A-l*R+c*C)*L,e[1]=(n*R-r*A-a*C)*L,e[2]=(m*w-g*b+u*M)*L,e[3]=(p*b-d*w-x*M)*L,e[4]=(l*T-s*A-c*S)*L,e[5]=(i*A-n*T+a*S)*L,e[6]=(g*_-v*w-u*f)*L,e[7]=(h*w-p*_+x*f)*L,e[8]=(s*R-o*T+c*E)*L,e[9]=(r*T-i*R-a*E)*L,e[10]=(v*b-m*_+u*y)*L,e[11]=(d*_-h*b-x*y)*L,e[12]=(o*S-s*C-l*E)*L,e[13]=(i*C-r*S+n*E)*L,e[14]=(m*f-v*M-g*y)*L,e[15]=(h*M-d*f+p*y)*L,e):null}function kg(e){let t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],p=e[11],x=e[12],v=e[13],m=e[14],g=e[15],u=t*s-i*a,y=t*o-r*a,f=t*l-n*a,_=i*o-r*s,M=i*l-n*s,b=r*l-n*o,w=c*v-h*x,E=c*m-d*x,S=c*g-p*x,T=h*m-d*v,C=h*g-p*v,R=d*g-p*m;return u*R-y*C+f*T+_*S-M*E+b*w}function Tg(e,t,i){let r=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],p=t[9],x=t[10],v=t[11],m=t[12],g=t[13],u=t[14],y=t[15],f=i[0],_=i[1],M=i[2],b=i[3];return e[0]=f*r+_*o+M*d+b*m,e[1]=f*n+_*l+M*p+b*g,e[2]=f*a+_*c+M*x+b*u,e[3]=f*s+_*h+M*v+b*y,f=i[4],_=i[5],M=i[6],b=i[7],e[4]=f*r+_*o+M*d+b*m,e[5]=f*n+_*l+M*p+b*g,e[6]=f*a+_*c+M*x+b*u,e[7]=f*s+_*h+M*v+b*y,f=i[8],_=i[9],M=i[10],b=i[11],e[8]=f*r+_*o+M*d+b*m,e[9]=f*n+_*l+M*p+b*g,e[10]=f*a+_*c+M*x+b*u,e[11]=f*s+_*h+M*v+b*y,f=i[12],_=i[13],M=i[14],b=i[15],e[12]=f*r+_*o+M*d+b*m,e[13]=f*n+_*l+M*p+b*g,e[14]=f*a+_*c+M*x+b*u,e[15]=f*s+_*h+M*v+b*y,e}function iS(e,t,i){let r=i[0],n=i[1],a=i[2],s,o,l,c,h,d,p,x,v,m,g,u;return t===e?(e[12]=t[0]*r+t[4]*n+t[8]*a+t[12],e[13]=t[1]*r+t[5]*n+t[9]*a+t[13],e[14]=t[2]*r+t[6]*n+t[10]*a+t[14],e[15]=t[3]*r+t[7]*n+t[11]*a+t[15]):(s=t[0],o=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],x=t[7],v=t[8],m=t[9],g=t[10],u=t[11],e[0]=s,e[1]=o,e[2]=l,e[3]=c,e[4]=h,e[5]=d,e[6]=p,e[7]=x,e[8]=v,e[9]=m,e[10]=g,e[11]=u,e[12]=s*r+h*n+v*a+t[12],e[13]=o*r+d*n+m*a+t[13],e[14]=l*r+p*n+g*a+t[14],e[15]=c*r+x*n+u*a+t[15]),e}function rS(e,t,i){let r=i[0],n=i[1],a=i[2];return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*n,e[5]=t[5]*n,e[6]=t[6]*n,e[7]=t[7]*n,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function nS(e,t,i,r){let n=r[0],a=r[1],s=r[2],o=Math.hypot(n,a,s),l,c,h,d,p,x,v,m,g,u,y,f,_,M,b,w,E,S,T,C,R,A,L,D;return Math.abs(o)<K5?null:(o=1/o,n*=o,a*=o,s*=o,l=Math.sin(i),c=Math.cos(i),h=1-c,d=t[0],p=t[1],x=t[2],v=t[3],m=t[4],g=t[5],u=t[6],y=t[7],f=t[8],_=t[9],M=t[10],b=t[11],w=n*n*h+c,E=a*n*h+s*l,S=s*n*h-a*l,T=n*a*h-s*l,C=a*a*h+c,R=s*a*h+n*l,A=n*s*h+a*l,L=a*s*h-n*l,D=s*s*h+c,e[0]=d*w+m*E+f*S,e[1]=p*w+g*E+_*S,e[2]=x*w+u*E+M*S,e[3]=v*w+y*E+b*S,e[4]=d*T+m*C+f*R,e[5]=p*T+g*C+_*R,e[6]=x*T+u*C+M*R,e[7]=v*T+y*C+b*R,e[8]=d*A+m*L+f*D,e[9]=p*A+g*L+_*D,e[10]=x*A+u*L+M*D,e[11]=v*A+y*L+b*D,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}function aS(e,t){return e[0]=t[12],e[1]=t[13],e[2]=t[14],e}function Ng(e,t){let i=t[0],r=t[1],n=t[2],a=t[4],s=t[5],o=t[6],l=t[8],c=t[9],h=t[10];return e[0]=Math.hypot(i,r,n),e[1]=Math.hypot(a,s,o),e[2]=Math.hypot(l,c,h),e}function sS(e){let t=e[0],i=e[1],r=e[2],n=e[4],a=e[5],s=e[6],o=e[8],l=e[9],c=e[10],h=t*t+i*i+r*r,d=n*n+a*a+s*s,p=o*o+l*l+c*c;return Math.sqrt(Math.max(h,d,p))}var Fg=(function(){let e=[1,1,1];return function(t,i){let r=e;Ng(r,i);let n=1/r[0],a=1/r[1],s=1/r[2],o=i[0]*n,l=i[1]*a,c=i[2]*s,h=i[4]*n,d=i[5]*a,p=i[6]*s,x=i[8]*n,v=i[9]*a,m=i[10]*s,g=o+d+m,u=0;return g>0?(u=Math.sqrt(g+1)*2,t[3]=.25*u,t[0]=(p-v)/u,t[1]=(x-c)/u,t[2]=(l-h)/u):o>d&&o>m?(u=Math.sqrt(1+o-d-m)*2,t[3]=(p-v)/u,t[0]=.25*u,t[1]=(l+h)/u,t[2]=(x+c)/u):d>m?(u=Math.sqrt(1+d-o-m)*2,t[3]=(x-c)/u,t[0]=(l+h)/u,t[1]=.25*u,t[2]=(p+v)/u):(u=Math.sqrt(1+m-o-d)*2,t[3]=(l-h)/u,t[0]=(x+c)/u,t[1]=(p+v)/u,t[2]=.25*u),t}})();function oS(e,t,i,r){let n=Fo([e[0],e[1],e[2]]),a=Fo([e[4],e[5],e[6]]),s=Fo([e[8],e[9],e[10]]);kg(e)<0&&(n=-n),i[0]=e[12],i[1]=e[13],i[2]=e[14];let o=e.slice(),l=1/n,c=1/a,h=1/s;o[0]*=l,o[1]*=l,o[2]*=l,o[4]*=c,o[5]*=c,o[6]*=c,o[8]*=h,o[9]*=h,o[10]*=h,Fg(t,o),r[0]=n,r[1]=a,r[2]=s}function lS(e,t,i,r){let n=e,a=t[0],s=t[1],o=t[2],l=t[3],c=a+a,h=s+s,d=o+o,p=a*c,x=a*h,v=a*d,m=s*h,g=s*d,u=o*d,y=l*c,f=l*h,_=l*d,M=r[0],b=r[1],w=r[2];return n[0]=(1-(m+u))*M,n[1]=(x+_)*M,n[2]=(v-f)*M,n[3]=0,n[4]=(x-_)*b,n[5]=(1-(p+u))*b,n[6]=(g+y)*b,n[7]=0,n[8]=(v+f)*w,n[9]=(g-y)*w,n[10]=(1-(p+m))*w,n[11]=0,n[12]=i[0],n[13]=i[1],n[14]=i[2],n[15]=1,n}function cS(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=i+i,o=r+r,l=n+n,c=i*s,h=r*s,d=r*o,p=n*s,x=n*o,v=n*l,m=a*s,g=a*o,u=a*l;return e[0]=1-d-v,e[1]=h+u,e[2]=p-g,e[3]=0,e[4]=h-u,e[5]=1-c-v,e[6]=x+m,e[7]=0,e[8]=p+g,e[9]=x-m,e[10]=1-c-d,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function uS(e,t,i,r,n){let a=1/Math.tan(t/2),s=1/(r-n);return e[0]=a/i,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=(n+r)*s,e[11]=-1,e[12]=0,e[13]=0,e[14]=2*n*r*s,e[15]=0,e}function hS(e,t,i,r,n,a,s){let o=1/(t-i),l=1/(r-n),c=1/(a-s);return e[0]=-2*o,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*l,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*c,e[11]=0,e[12]=(t+i)*o,e[13]=(n+r)*l,e[14]=(s+a)*c,e[15]=1,e}function dS(e,t,i,r){let n=t[0],a=t[1],s=t[2],o=r[0],l=r[1],c=r[2],h=n-i[0],d=a-i[1],p=s-i[2],x=h*h+d*d+p*p;x===0?p=1:(x=1/Math.sqrt(x),h*=x,d*=x,p*=x);let v=l*p-c*d,m=c*h-o*p,g=o*d-l*h;return x=v*v+m*m+g*g,x===0&&(c?o+=1e-6:l?c+=1e-6:l+=1e-6,v=l*p-c*d,m=c*h-o*p,g=o*d-l*h,x=v*v+m*m+g*g),x=1/Math.sqrt(x),v*=x,m*=x,g*=x,e[0]=v,e[1]=m,e[2]=g,e[3]=0,e[4]=d*g-p*m,e[5]=p*v-h*g,e[6]=h*m-d*v,e[7]=0,e[8]=h,e[9]=d,e[10]=p,e[11]=0,e[12]=n,e[13]=a,e[14]=s,e[15]=1,e}function Eg(e,t,i){return e[0]=t[0]+i[0],e[1]=t[1]+i[1],e[2]=t[2]+i[2],e[3]=t[3]+i[3],e[4]=t[4]+i[4],e[5]=t[5]+i[5],e[6]=t[6]+i[6],e[7]=t[7]+i[7],e[8]=t[8]+i[8],e[9]=t[9]+i[9],e[10]=t[10]+i[10],e[11]=t[11]+i[11],e[12]=t[12]+i[12],e[13]=t[13]+i[13],e[14]=t[14]+i[14],e[15]=t[15]+i[15],e}function Ag(e,t,i){return e[0]=t[0]-i[0],e[1]=t[1]-i[1],e[2]=t[2]-i[2],e[3]=t[3]-i[3],e[4]=t[4]-i[4],e[5]=t[5]-i[5],e[6]=t[6]-i[6],e[7]=t[7]-i[7],e[8]=t[8]-i[8],e[9]=t[9]-i[9],e[10]=t[10]-i[10],e[11]=t[11]-i[11],e[12]=t[12]-i[12],e[13]=t[13]-i[13],e[14]=t[14]-i[14],e[15]=t[15]-i[15],e}function fS(e,t,i){return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=t[3]*i,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*i,e[9]=t[9]*i,e[10]=t[10]*i,e[11]=t[11]*i,e[12]=t[12]*i,e[13]=t[13]*i,e[14]=t[14]*i,e[15]=t[15]*i,e}var Ic=class extends Array{constructor(e=1,t=0,i=0,r=0,n=0,a=1,s=0,o=0,l=0,c=0,h=1,d=0,p=0,x=0,v=0,m=1){return super(e,t,i,r,n,a,s,o,l,c,h,d,p,x,v,m),this}get x(){return this[12]}get y(){return this[13]}get z(){return this[14]}get w(){return this[15]}set x(e){this[12]=e}set y(e){this[13]=e}set z(e){this[14]=e}set w(e){this[15]=e}set(e,t,i,r,n,a,s,o,l,c,h,d,p,x,v,m){return e.length?this.copy(e):(Q5(this,e,t,i,r,n,a,s,o,l,c,h,d,p,x,v,m),this)}translate(e,t=this){return iS(this,t,e),this}rotate(e,t,i=this){return nS(this,i,e,t),this}scale(e,t=this){return rS(this,t,typeof e=="number"?[e,e,e]:e),this}add(e,t){return t?Eg(this,e,t):Eg(this,this,e),this}sub(e,t){return t?Ag(this,e,t):Ag(this,this,e),this}multiply(e,t){return e.length?t?Tg(this,e,t):Tg(this,this,e):fS(this,this,e),this}identity(){return eS(this),this}copy(e){return J5(this,e),this}fromPerspective({fov:e,aspect:t,near:i,far:r}={}){return uS(this,e,t,i,r),this}fromOrthogonal({left:e,right:t,bottom:i,top:r,near:n,far:a}){return hS(this,e,t,i,r,n,a),this}fromQuaternion(e){return cS(this,e),this}setPosition(e){return this.x=e[0],this.y=e[1],this.z=e[2],this}inverse(e=this){return tS(this,e),this}compose(e,t,i){return lS(this,e,t,i),this}decompose(e,t,i){return oS(this,e,t,i),this}getRotation(e){return Fg(e,this),this}getTranslation(e){return aS(e,this),this}getScaling(e){return Ng(e,this),this}getMaxScaleOnAxis(){return sS(this)}lookAt(e,t,i){return dS(this,e,t,i),this}determinant(){return kg(this)}fromArray(e,t=0){return this[0]=e[t],this[1]=e[t+1],this[2]=e[t+2],this[3]=e[t+3],this[4]=e[t+4],this[5]=e[t+5],this[6]=e[t+6],this[7]=e[t+7],this[8]=e[t+8],this[9]=e[t+9],this[10]=e[t+10],this[11]=e[t+11],this[12]=e[t+12],this[13]=e[t+13],this[14]=e[t+14],this[15]=e[t+15],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e[t+4]=this[4],e[t+5]=this[5],e[t+6]=this[6],e[t+7]=this[7],e[t+8]=this[8],e[t+9]=this[9],e[t+10]=this[10],e[t+11]=this[11],e[t+12]=this[12],e[t+13]=this[13],e[t+14]=this[14],e[t+15]=this[15],e}};function pS(e,t,i="YXZ"){return i==="XYZ"?(e[1]=Math.asin(Math.min(Math.max(t[8],-1),1)),Math.abs(t[8])<.99999?(e[0]=Math.atan2(-t[9],t[10]),e[2]=Math.atan2(-t[4],t[0])):(e[0]=Math.atan2(t[6],t[5]),e[2]=0)):i==="YXZ"?(e[0]=Math.asin(-Math.min(Math.max(t[9],-1),1)),Math.abs(t[9])<.99999?(e[1]=Math.atan2(t[8],t[10]),e[2]=Math.atan2(t[1],t[5])):(e[1]=Math.atan2(-t[2],t[0]),e[2]=0)):i==="ZXY"?(e[0]=Math.asin(Math.min(Math.max(t[6],-1),1)),Math.abs(t[6])<.99999?(e[1]=Math.atan2(-t[2],t[10]),e[2]=Math.atan2(-t[4],t[5])):(e[1]=0,e[2]=Math.atan2(t[1],t[0]))):i==="ZYX"?(e[1]=Math.asin(-Math.min(Math.max(t[2],-1),1)),Math.abs(t[2])<.99999?(e[0]=Math.atan2(t[6],t[10]),e[2]=Math.atan2(t[1],t[0])):(e[0]=0,e[2]=Math.atan2(-t[4],t[5]))):i==="YZX"?(e[2]=Math.asin(Math.min(Math.max(t[1],-1),1)),Math.abs(t[1])<.99999?(e[0]=Math.atan2(-t[9],t[5]),e[1]=Math.atan2(-t[2],t[0])):(e[0]=0,e[1]=Math.atan2(t[8],t[10]))):i==="XZY"&&(e[2]=Math.asin(-Math.min(Math.max(t[4],-1),1)),Math.abs(t[4])<.99999?(e[0]=Math.atan2(t[6],t[5]),e[1]=Math.atan2(t[8],t[0])):(e[0]=Math.atan2(-t[9],t[10]),e[1]=0)),e}var Cg=new Ic,mS=class extends Array{constructor(e=0,t=e,i=e,r="YXZ"){super(e,t,i),this.order=r,this.onChange=()=>{},this._target=this;let n=["0","1","2"];return new Proxy(this,{set(a,s){let o=Reflect.set(...arguments);return o&&n.includes(s)&&a.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set(e,t=e,i=e){return e.length?this.copy(e):(this._target[0]=e,this._target[1]=t,this._target[2]=i,this.onChange(),this)}copy(e){return this._target[0]=e[0],this._target[1]=e[1],this._target[2]=e[2],this.onChange(),this}reorder(e){return this._target.order=e,this.onChange(),this}fromRotationMatrix(e,t=this.order){return pS(this._target,e,t),this.onChange(),this}fromQuaternion(e,t=this.order,i){return Cg.fromQuaternion(e),this._target.fromRotationMatrix(Cg,t),i||this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e}},gS=class{constructor(){this.parent=null,this.children=[],this.visible=!0,this.matrix=new Ic,this.worldMatrix=new Ic,this.matrixAutoUpdate=!0,this.worldMatrixNeedsUpdate=!1,this.position=new gn,this.quaternion=new Y5,this.scale=new gn(1),this.rotation=new mS,this.up=new gn(0,1,0),this.rotation._target.onChange=()=>this.quaternion.fromEuler(this.rotation,!0),this.quaternion._target.onChange=()=>this.rotation.fromQuaternion(this.quaternion,void 0,!0)}setParent(e,t=!0){this.parent&&e!==this.parent&&this.parent.removeChild(this,!1),this.parent=e,t&&e&&e.addChild(this,!1)}addChild(e,t=!0){~this.children.indexOf(e)||this.children.push(e),t&&e.setParent(this,!1)}removeChild(e,t=!0){~this.children.indexOf(e)&&this.children.splice(this.children.indexOf(e),1),t&&e.setParent(null,!1)}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.worldMatrixNeedsUpdate||e)&&(this.parent===null?this.worldMatrix.copy(this.matrix):this.worldMatrix.multiply(this.parent.worldMatrix,this.matrix),this.worldMatrixNeedsUpdate=!1,e=!0);for(let t=0,i=this.children.length;t<i;t++)this.children[t].updateMatrixWorld(e)}updateMatrix(){this.matrix.compose(this.quaternion,this.position,this.scale),this.worldMatrixNeedsUpdate=!0}traverse(e){if(!e(this))for(let t=0,i=this.children.length;t<i;t++)this.children[t].traverse(e)}decompose(){this.matrix.decompose(this.quaternion._target,this.position,this.scale),this.rotation.fromQuaternion(this.quaternion)}lookAt(e,t=!1){t?this.matrix.lookAt(this.position,e,this.up):this.matrix.lookAt(e,this.position,this.up),this.matrix.getRotation(this.quaternion._target),this.rotation.fromQuaternion(this.quaternion)}};function vS(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[4],e[4]=t[5],e[5]=t[6],e[6]=t[8],e[7]=t[9],e[8]=t[10],e}function xS(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=i+i,o=r+r,l=n+n,c=i*s,h=r*s,d=r*o,p=n*s,x=n*o,v=n*l,m=a*s,g=a*o,u=a*l;return e[0]=1-d-v,e[3]=h-u,e[6]=p+g,e[1]=h+u,e[4]=1-c-v,e[7]=x-m,e[2]=p-g,e[5]=x+m,e[8]=1-c-d,e}function _S(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function yS(e,t,i,r,n,a,s,o,l,c){return e[0]=t,e[1]=i,e[2]=r,e[3]=n,e[4]=a,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e}function bS(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1,e}function MS(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,p=-h*a+o*l,x=c*a-s*l,v=i*d+r*p+n*x;return v?(v=1/v,e[0]=d*v,e[1]=(-h*r+n*c)*v,e[2]=(o*r-n*s)*v,e[3]=p*v,e[4]=(h*i-n*l)*v,e[5]=(-o*i+n*a)*v,e[6]=x*v,e[7]=(-c*i+r*l)*v,e[8]=(s*i-r*a)*v,e):null}function Rg(e,t,i){let r=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],p=i[0],x=i[1],v=i[2],m=i[3],g=i[4],u=i[5],y=i[6],f=i[7],_=i[8];return e[0]=p*r+x*s+v*c,e[1]=p*n+x*o+v*h,e[2]=p*a+x*l+v*d,e[3]=m*r+g*s+u*c,e[4]=m*n+g*o+u*h,e[5]=m*a+g*l+u*d,e[6]=y*r+f*s+_*c,e[7]=y*n+f*o+_*h,e[8]=y*a+f*l+_*d,e}function SS(e,t,i){let r=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],p=i[0],x=i[1];return e[0]=r,e[1]=n,e[2]=a,e[3]=s,e[4]=o,e[5]=l,e[6]=p*r+x*s+c,e[7]=p*n+x*o+h,e[8]=p*a+x*l+d,e}function wS(e,t,i){let r=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],p=Math.sin(i),x=Math.cos(i);return e[0]=x*r+p*s,e[1]=x*n+p*o,e[2]=x*a+p*l,e[3]=x*s-p*r,e[4]=x*o-p*n,e[5]=x*l-p*a,e[6]=c,e[7]=h,e[8]=d,e}function TS(e,t,i){let r=i[0],n=i[1];return e[0]=r*t[0],e[1]=r*t[1],e[2]=r*t[2],e[3]=n*t[3],e[4]=n*t[4],e[5]=n*t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function ES(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],x=t[11],v=t[12],m=t[13],g=t[14],u=t[15],y=i*o-r*s,f=i*l-n*s,_=i*c-a*s,M=r*l-n*o,b=r*c-a*o,w=n*c-a*l,E=h*m-d*v,S=h*g-p*v,T=h*u-x*v,C=d*g-p*m,R=d*u-x*m,A=p*u-x*g,L=y*A-f*R+_*C+M*T-b*S+w*E;return L?(L=1/L,e[0]=(o*A-l*R+c*C)*L,e[1]=(l*T-s*A-c*S)*L,e[2]=(s*R-o*T+c*E)*L,e[3]=(n*R-r*A-a*C)*L,e[4]=(i*A-n*T+a*S)*L,e[5]=(r*T-i*R-a*E)*L,e[6]=(m*w-g*b+u*M)*L,e[7]=(g*_-v*w-u*f)*L,e[8]=(v*b-m*_+u*y)*L,e):null}var AS=class extends Array{constructor(e=1,t=0,i=0,r=0,n=1,a=0,s=0,o=0,l=1){return super(e,t,i,r,n,a,s,o,l),this}set(e,t,i,r,n,a,s,o,l){return e.length?this.copy(e):(yS(this,e,t,i,r,n,a,s,o,l),this)}translate(e,t=this){return SS(this,t,e),this}rotate(e,t=this){return wS(this,t,e),this}scale(e,t=this){return TS(this,t,e),this}multiply(e,t){return t?Rg(this,e,t):Rg(this,this,e),this}identity(){return bS(this),this}copy(e){return _S(this,e),this}fromMatrix4(e){return vS(this,e),this}fromQuaternion(e){return xS(this,e),this}fromBasis(e,t,i){return this.set(e[0],e[1],e[2],t[0],t[1],t[2],i[0],i[1],i[2]),this}inverse(e=this){return MS(this,e),this}getNormalMatrix(e){return ES(this,e),this}},CS=0,zg=class extends gS{constructor(e,{geometry:t,program:i,mode:r=e.TRIANGLES,frustumCulled:n=!0,renderOrder:a=0}={}){super(),e.canvas||console.error("gl not passed as first argument to Mesh"),this.gl=e,this.id=CS++,this.geometry=t,this.program=i,this.mode=r,this.frustumCulled=n,this.renderOrder=a,this.modelViewMatrix=new Ic,this.normalMatrix=new AS,this.beforeRenderCallbacks=[],this.afterRenderCallbacks=[]}onBeforeRender(e){return this.beforeRenderCallbacks.push(e),this}onAfterRender(e){return this.afterRenderCallbacks.push(e),this}draw({camera:e}={}){e&&(this.program.uniforms.modelMatrix||Object.assign(this.program.uniforms,{modelMatrix:{value:null},viewMatrix:{value:null},modelViewMatrix:{value:null},normalMatrix:{value:null},projectionMatrix:{value:null},cameraPosition:{value:null}}),this.program.uniforms.projectionMatrix.value=e.projectionMatrix,this.program.uniforms.cameraPosition.value=e.worldPosition,this.program.uniforms.viewMatrix.value=e.viewMatrix,this.modelViewMatrix.multiply(e.viewMatrix,this.worldMatrix),this.normalMatrix.getNormalMatrix(this.modelViewMatrix),this.program.uniforms.modelMatrix.value=this.worldMatrix,this.program.uniforms.modelViewMatrix.value=this.modelViewMatrix,this.program.uniforms.normalMatrix.value=this.normalMatrix),this.beforeRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}));let t=this.program.cullFace&&this.worldMatrix.determinant()<0;this.program.use({flipFaces:t}),this.geometry.draw({mode:this.mode,program:this.program}),this.afterRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}))}};var oi=640,Hi=548,Dc=360,Pc=1.21;function Uc(e,t){return[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t)]}function Cs([e,t,i],[r,n,a,s]){let o=e*n+i*r;return[oi/2+(e*r-i*n)*Pc,Dc-(t*a-o*s)*Pc,t*s+o*a]}var RS=`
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
}`,LS=`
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
}`;function Bg(e,t){let i={alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"low-power"},r=e.getContext("webgl2",i)||e.getContext("webgl",i);if(!r)return null;let n=new Ug({...i,canvas:e,width:oi,height:Hi}),a=new Dg(r,{vertex:RS,fragment:LS,cullFace:null,uniforms:{orbit:{value:[1,0,1,0]},pose:{value:la},lighting:{value:la}}});if(!r.getProgramParameter(a.program,r.LINK_STATUS))return null;let s=new Map;function o(l){s.get(l).geometry.remove(),s.delete(l)}return e.addEventListener("webglcontextlost",l=>{l.preventDefault(),t()},{once:!0}),(l,c,h=la,d=la)=>{if(r.isContextLost())return null;if(!s.has(l)){if(l.transient)for(let x of s.keys())x.transient&&o(x);s.size>=24&&o(s.keys().next().value);let p=new Pg(r,u0(l));s.set(l,new zg(r,{geometry:p,program:a,frustumCulled:!1}))}return a.uniforms.orbit.value=c,a.uniforms.pose.value=h,a.uniforms.lighting.value=d,n.render({scene:s.get(l),sort:!1,frustumCull:!1,update:!1}),e}}var As=e=>Math.max(0,Math.min(255,e+.5))|0,IS=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;function Og(e,t,i){return IS?4278190080|As(i)<<16|As(t)<<8|As(e):As(e)<<24|As(t)<<16|As(i)<<8|255}function PS(e,t,i,r){let[n,a,s]=i,[o,l,c,h]=t,d=n*l+s*o,p=n*o-s*l,x=a*c-d*h,v=a*h+d*c,m=Math.max(0,-p*.56+x*.74+v*.36),g=.53+.45*m+.16*Math.max(a,0),u=9*(1-m),y=u,f=u*1.48,[_,M,b]=e.rgb,w=e.material;if(r&&(!e.bone||e.bone[3]<3)){let[E,S,T,C]=r,R=w===Qe;_+=E*(R?255-_:.1*_+22)+S*(R?255-_:12-.4*_)+T*(R?147-_:-.34*_),M+=E*(R?244-M:17)+S*(R?87-M:3-.52*M)+T*(R?221-M:-.19*M),b+=E*(R?162-b:-.1*b)+S*(R?53-b:26-.28*b)+T*(R?242-b:37);let A=C*(R?.64:w===vo?.2:.36);_+=A*(_+66),M+=A*(M+48),b+=A*(b+24)}if(w===Qe||w===vo)return Og(_,M,b);if(w===Xl&&(g=.87+.2*m,u=y=f=0),w===B||w===Jt){let E=Math.pow(Math.max(0,-p*.29+x*.39+v*.875),14);if(w===B)g*=1.12,u+=173*E,y+=117*E,f+=79*E;else{let S=E+.12*Math.max(0,1-v);u+=76*S,y+=161*S,f+=178*S}}if(e.bone){let E=Math.max(0,p*.83+x*.55+v*.03)*(1-Math.max(_,M,b)/255);u+=18*E,y+=23.5*E,f+=35*E}return Og(_*g+u,M*g+y,b*g+f)}function Hg(e,t=.8){let i=e.width=Math.round(oi*t),r=e.height=Math.round(Hi*t),n=e.getContext("2d"),a=n.createImageData(i,r),s=new Uint32Array(a.data.buffer),o=new Float32Array(i*r);function l(h,d,p,x){let v=h[0],m=d[0],g=p[0],u=h[1],y=d[1],f=p[1],_=Math.max(0,Math.ceil(Math.min(v,m,g))),M=Math.min(i-1,Math.floor(Math.max(v,m,g))),b=Math.max(0,Math.ceil(Math.min(u,y,f))),w=Math.min(r-1,Math.floor(Math.max(u,y,f)));if(_>M||b>w)return;let E=(m-v)*(f-u)-(y-u)*(g-v);if(Math.abs(E)<.001)return;let S=(f-u)/E,T=(v-g)/E,C=(u-y)/E,R=(m-v)/E,A=d[2]-h[2],L=p[2]-h[2];for(let D=b;D<=w;D++){let k=(_-v)*S+(D-u)*T,O=(_-v)*C+(D-u)*R,I=D*i+_;for(let F=_;F<=M;F++,k+=S,O+=C,I++){if(k<-1e-5||O<-1e-5||k+O>1.00001)continue;let V=h[2]+k*A+O*L;V>=o[I]&&(o[I]=V,s[I]=x)}}}let c=[];return(h,d,p=la,x=null)=>{let[v,m,g,u]=d;s.fill(0),o.fill(-1e5);for(let y of h.faces){let f=os(y.normal,y.bone,p,!0);if(!y.double&&f[1]*u+(f[0]*m+f[2]*v)*g<-1e-4)continue;let _=PS(y,d,f,x);for(let M=0;M<y.vertices.length;M++){let[b,w,E]=os(y.vertices[M],y.bone,p),S=b*m+E*v,T=c[M]||(c[M]=[0,0,0]);T[0]=(oi/2+(b*v-E*m)*Pc)*t,T[1]=(Dc-(w*g-S*u)*Pc)*t,T[2]=w*u+S*g}for(let M=1;M<y.vertices.length-1;M++)l(c[0],c[M],c[M+1],_)}return n.putImageData(a,0,0),e}}var DS=new Set([...ec,...ko,...No]);function Ei(e,t="still",i=0,r="idle",n=""){return DS.has(e)?`<span class="piece-body ${t==="spin"?"portable":""}" aria-hidden="true" style="--still:url('./art/pieces/${e}.webp')">
    <canvas width="256" height="219" class="piece-mesh" data-piece="${e}" data-mode="${t}" data-side="${i}" data-pose="${r}"${n?' data-mark="'+n+'"':""}></canvas>
  </span>`:""}var kc=(e,t,i)=>Math.max(t,Math.min(e,i)),US=e=>e==="sunstone"||e==="bloodstone",kS=new Set(ec);function NS(e,t,i){let r=Math.sin(t);return e==="cheer"?[r*.19,-1.95+r*.18,2.1+r*.3,0]:e==="signal"?[r*.2,-.17,2.21+r*.27,0]:e==="ready"?[r*.14,-.18,1.36+r*.15,0]:e==="quiet"?[-.42,0,0,0]:[i?.18*r:0,-.12,.14+(i?.036*r:0),0]}function Vg(e,t){let i=Rc(),r=[],n=0,a=null,s=0,o=!1,l=new Map,c=new WeakMap;function h(f){let{canvas:_,mode:M}=f,w=M==="spin"?640:M==="moment"?410:M==="token"?244:M==="seat"?190:138;return _.width!==w&&(_.width=w,_.height=Math.round(w*Hi/oi)),f}function d(f){let _=f.dataset.piece,M=f.dataset.mode,b=Number(f.dataset.side),w=kS.has(_),E=M==="spin",S=M==="seat",[T,C]=w?x0(_):[0,US(_)?.22:.13],R=S?b*.44:w?T:b||(["lens","press","return"].includes(_)?-.37:.29),A={canvas:f,ctx:f.getContext("2d"),id:_,mode:M,key:"",free:E,human:w,isSeat:S,posture:f.dataset.pose,begin:i.read(),home:R,restPitch:C,yaw:R,goal:R,pitch:C,tilt:C,hover:0,over:!1,velocity:0,model:w?tc(_):fg(_)};return c.set(f,A),h(A)}function p(f,_,M){let{canvas:b,id:w,human:E,mode:S,posture:T,free:C,model:R,ctx:A}=f,L=f===a?.slot;if(!R||!b.isConnected)return!1;let D=!t.matches;C&&o&&!L&&D&&(f.goal-=M*.53),!L&&Math.abs(f.velocity)>.01&&(f.goal+=f.velocity*M,f.velocity*=Math.exp(-5*M));let k=L||!D?1:1-Math.exp(-15*M);f.yaw+=(f.goal+f.hover-f.yaw)*k,f.pitch+=(f.tilt-f.pitch)*k;let O=Math.abs(f.goal+f.hover-f.yaw)>.002||Math.abs(f.tilt-f.pitch)>.002||Math.abs(f.velocity)>.01||L,I=S==="moment"&&D,F=D&&(I||f.over||C||T==="signal"||T==="cheer"),V=F?_*.0033:0,G=kc((_-f.begin)/1480,0,1),J=f.yaw+(I?Math.PI*2*(1-Math.pow(1-G,3)):0),_e=Uc(J,f.pitch),ie=E?NS(f.over&&f.isSeat?"signal":T,V,C):[0,0,0,w==="shift"?-V*.62:0];f.hand&&(ie=ug(f.hand,ie,_,!D)),lr[w]&&(ie[0]*=.55,ie[1]*=.27,ie[2]*=.27);let $=[w,S,J.toFixed(3),f.pitch.toFixed(3),...ie.map(X=>X.toFixed(2)),f.hand?.lighting[3].toFixed(3)].join("|");if($===f.key)return O||!!f.hand?.move;f.key=$;let Q=!F&&!O&&!C&&!f.hand?.move,se=Q&&l.get($),me=se||e(R,_e,ie,f.hand?.lighting);if(A.clearRect(0,0,b.width,b.height),A.drawImage(me,0,0,b.width,b.height),!se&&lr[w]&&_e[0]>.45)for(let X of R.glows){let[K,ae]=Cs(X.at,_e),N=b.width/oi,ge=A.createRadialGradient(K*N,ae*N,0,K*N,ae*N,X.r*N*1.6),Re="#"+X.color.toString(16).padStart(6,"0");ge.addColorStop(0,Re+"a6"),ge.addColorStop(1,Re+"00"),A.save(),A.globalCompositeOperation="screen",A.fillStyle=ge,A.fillRect(K*N-X.r*2*N,ae*N-X.r*2*N,4*X.r*N,4*X.r*N),A.restore()}if(Q&&!se){let X=document.createElement("canvas");X.width=b.width,X.height=b.height,X.getContext("2d").drawImage(b,0,0),l.size>=52&&l.delete(l.keys().next().value),l.set($,X)}return b.classList.remove("unavailable"),b.classList.add("sculpted"),O||!!f.hand?.move}function x(f){if(n=0,document.hidden||!r.length)return;let _=a||o?17:33;if(s&&f-s<_-1){n=requestAnimationFrame(x);return}let M=kc(s?(f-s)/1e3:.016,.001,.12),b=t.matches?i.read():i.advance(f),w=!1;s=f;for(let S of r)try{p(S,b,M)&&(w=!0)}catch{S.key="",S.canvas.classList.remove("sculpted"),S.canvas.classList.add("unavailable")}let E=r.some(S=>S.canvas.isConnected&&(S.human&&(S.free||S.over||S.posture==="signal"||S.posture==="cheer")||S.id==="shift"&&(S.free||S.over)||S.mode==="moment"&&b-S.begin<1520));!t.matches&&(w||o||a||E)?n=requestAnimationFrame(x):i.pause()}function v(){!n&&r.length&&!document.hidden&&(n=requestAnimationFrame(x))}function m(f,_=!1){i.focus(_),n&&cancelAnimationFrame(n),n=0;let M=Array.from(f.querySelectorAll("canvas[data-piece]")).filter(b=>b.getClientRects().length);r=M.map(b=>{let w=c.get(b)||d(b);return w.isSeat&&(w.posture=b.dataset.pose,w.hand=cg(w.hand,w.posture,b.dataset.mark,t.matches||document.hidden)),w}),a&&!M.includes(a.canvas)&&(a=null),(t.matches||!r.some(b=>b.free))&&(o=!1),s=0,r.length?x(performance.now()):i.pause()}function g(f=0){for(let _ of r.filter(M=>M.free))_.velocity=0,f?_.goal+=f:(_.goal=_.home+Math.round((_.yaw-_.home)/(Math.PI*2))*Math.PI*2,_.tilt=_.restPitch);v()}function u(f){return o=f&&!t.matches&&r.some(_=>_.free),v(),o}document.addEventListener("pointerdown",f=>{if(!f.isPrimary||f.button!==0||a)return;let _=f.target.closest("canvas[data-piece]"),M=c.get(_);if(!M?.free)return;let b=Math.max(100,_.getBoundingClientRect().width);a={slot:M,canvas:_,pointer:f.pointerId,x:f.clientX,y:f.clientY,angle:M.yaw,pitch:M.pitch,width:b,time:performance.now(),last:f.clientX,moved:!1,speed:0},M.velocity=0,M.goal=M.yaw}),document.addEventListener("pointermove",f=>{let _=a;if(!_||f.pointerId!==_.pointer){if(t.matches||f.pointerType!=="mouse")return;let w=f.target.closest(".seat,.cast-seat,.avatar-option,.actions button");for(let E of r){if(E.free)continue;let S=w&&w.contains(E.canvas);!!S!==E.over&&(E.over=!!S,E.hover=S?.37:0,v())}return}let M=f.clientX-_.x;if(Math.abs(M)<4&&!_.moved)return;if(!_.moved){try{_.canvas.setPointerCapture(_.pointer)}catch{a=null;return}_.canvas.classList.add("held"),_.moved=!0}let b=performance.now();_.speed=(f.clientX-_.last)*5500/(_.width*Math.max(8,b-_.time)),_.last=f.clientX,_.time=b,_.slot.goal=_.angle-M*5.5/_.width,_.slot.tilt=kc(_.pitch+(f.clientY-_.y)*.8/_.width,-.14,.52),t.matches&&(s=0),v()},{passive:!0});function y(f){if(!a||f.pointerId!==a.pointer)return;let{slot:_,canvas:M,speed:b,moved:w}=a;a=null,M.classList.remove("held"),M.hasPointerCapture(f.pointerId)&&M.releasePointerCapture(f.pointerId),w&&f.type==="pointerup"&&!t.matches&&(_.velocity=kc(-b,-5,5)),v()}for(let f of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(f,y);return document.addEventListener("visibilitychange",()=>{document.hidden&&(n&&cancelAnimationFrame(n),n=s=0,i.pause(),a?.canvas.classList.remove("held"),a=null)}),{sync:m,auto:u,turn:g}}var FS='<span class="brand"><img alt="" width="43" height="43" src="./art/mark.svg">圆桌密令</span>',Fc=e=>va("sound",e?"speaker":"mute",e?"关闭音效":"开启音效",`aria-pressed="${e}"`);function Gg(e,t){let i=t?"<small>"+(t.linked?"云存档":"我的名片")+"</small>":"";return Ti(e.avatar)+"<span>"+Ne(e.nickname)+i+"</span>"+pe("down",16)}function $g(e,t,i){let r=e.querySelector("main.lobby.theatre");if(!r||!r.classList.contains("miniatures"))return!1;let n=e.querySelector(".masthead .profile"),a=r.querySelector(".lobby-foot");if(!n||!a)return!1;let s=Gg(t,i);n.dataset.identity!==s&&(n.innerHTML=s,n.dataset.identity=s);let o=a.querySelector(".resume-room"),l=i?.active;return l?(!o||!o.textContent.includes(l.code)||!o.textContent.includes(It[l.id]?.name))&&(o?.remove(),a.insertAdjacentHTML("afterbegin",Jd(l))):o?.remove(),!0}function cf(e){return`<section class="sheet hall-options"><h2 id="dialog-title">更多</h2>
    ${ne("history",pe("history",20)+"对局记录","secondary")}
    ${ne("models",pe("pawn",20)+"模型馆","secondary")}
    ${ne("sound",pe(e?"speaker":"mute",19)+(e?"关闭音效":"开启音效"),"secondary")}</section>`}function Wg(e,t=null,i=Do()){return`<div class="atlas-host" aria-hidden="true" data-sky="${i.id}"></div><header class="masthead${t?" is-online":""}"><div class="bar"><div class="logo-line">${FS}${t?tg():""}</div>
    <nav aria-label="桌游工具">
      ${ne("toolbox",pe("menu",20)+"更多","hall-more",!1,'aria-label="更多" title="对局记录、模型馆与音效" aria-haspopup="dialog"')}
      ${ne("profile",Gg(e,t),"profile",!1,'aria-label="编辑头像和昵称" title="编辑头像和昵称"')}
    </nav></div></header>
    <main class="lobby theatre miniatures">
      <div class="welcome"><span class="flourish"></span><h1>${i.title}</h1><span class="flourish"></span></div>
      <div class="gateways">${Object.entries(It).map(([r,n])=>`
        <button type="button" class="destination ${r}" data-act="choose" data-id="${r}" aria-label="选择${n.name}" aria-describedby="details-${r}">
          <span class="gate-title">
            <strong>${n.name}${pe("right",15)}</strong>
            <span id="details-${r}">${n.min}–${n.max} 人 <i>·</i> ${n.time} 分钟</span>
          </span>
        </button>`).join("")}
      </div>
      <div class="lobby-foot">${t?.active?Jd(t.active):""}${ne("join",pe("ticket",21)+"输入房间号加入"+pe("arrow",18),"join-entry")}</div>
    </main>`}function Nc(e,t,i,r){return`<label class="choice-row"><span><strong>${t}</strong><small>${i}</small></span>
    <input data-opt="${e}" type="checkbox" role="switch" ${r?"checked":""}></label>`}function uf({id:e,count:t,options:i}){if(e==="avalon"){let r=t===10?4:t>=7?3:2,n=i.advanced&&r>2?r===4?"含莫德雷德和奥伯伦":"含莫德雷德":"经典阵容";return`好人 ${t-r} 人　邪恶 ${r} 人 <span>${n}</span>`}if(e==="undercover"){let r=t>=7&&i.double?2:1;return`平民 ${t-r} 人　卧底 ${r} 人 <span>${t>=7?"可选双卧底":"7 人起可选双卧底"}</span>`}return"每人 3 张底牌 <span>探长与主谋各 1 人</span>"}function zc(e,t=5){return{id:e,count:t,options:{free:!0},expanded:!1}}function hf({count:e,options:t}){return{speechMode:t.free===!1?"ordered":"free",rolePreset:e>=7&&t.advanced?"advanced":"classic",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,undercoverCount:e>=7&&t.double?2:1}}function df(e){let t=e?.gameType,i=e?.playerCount;if(!Object.hasOwn(It,t)||!Number.isInteger(i)||i<It[t].min||i>It[t].max)return null;let r=e.speechMode==="free"||e.speechMode==="ordered"?{speechMode:e.speechMode}:{};return t==="avalon"?{...r,gameType:t,playerCount:i,rolePreset:i>=7&&e.rolePreset==="advanced"?"advanced":"classic",hiddenVote:e.hiddenVote===!0,earlyAssassin:e.earlyAssassin===!0}:t==="undercover"?{...r,gameType:t,playerCount:i,undercoverCount:i>=7&&e.undercoverCount===2?2:1}:{...r,gameType:t,playerCount:i}}function jg(e){let t=df(e);if(!t)return null;let{gameType:i,playerCount:r}=t;return{id:i,count:r,options:{free:t.speechMode!=="ordered",advanced:t.rolePreset==="advanced",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,double:t.undercoverCount===2},expanded:!1}}function qg(e){let t=e?It[e.id].name+" · "+e.count+" 人":"";return`<div class="sheet expired ${e?.id||""}">
    <div class="minor-heading">${pe("clock",16)} ${t||"重新入座"}</div>
    <h2 id="dialog-title">座位已失效</h2>
    <p>房间已关闭或座位已被替换。若朋友还在桌边，可以向房主确认最新房间号。</p>
    ${e?ne("restoreTable",pe("cards",19)+"沿用设置开新桌","primary"):""}
    ${ne("join",pe("ticket",19)+"输入房间号加入",e?"secondary":"primary")}
    ${ne("close","返回大厅","inline")}
  </div>`}function vn(e,t){let{id:i,count:r,options:n}=e,a=It[i],s=hf(e).speechMode==="free",o=Array.from({length:a.max-a.min+1},(d,p)=>p+a.min),l={avalon:1,cipher:4}[i],c={avalon:"角色图鉴",cipher:"雾港装备 · 16"}[i],h=l==null?"":ne("browse",pe(l===4?"case":"pair",17)+c,"inline",!1,'data-i="'+l+'"');return`<div class="configuration ${i}">
    <div class="setup-scroll">
    <div class="gateway-head">
      <div class="setting"><h2 id="dialog-title">${a.name}</h2>${Zd(a)}</div>
      ${ne("world",pe("expand",16)+"看棋盘","inline",!1,'aria-label="放大场景" data-id="'+i+'"')}
      ${ne("rules",pe("book",16)+"玩法","inline")}
    </div>
    <div class="config-main">
      <h3>${a.intro}</h3>
      <div class="roster">
        <div class="between"><strong>本桌人数 <small>含自己</small></strong>${h}</div>
        <div class="count-chooser" role="group" aria-label="选择人数">
          ${o.map(d=>ne("setCount",String(d),"",!1,`data-i="${d}" aria-label="${d} 人" aria-pressed="${d===r}"`)).join("")}
        </div>
        <small class="lineup" aria-live="polite">${uf(e)}</small>
      </div>
      ${i==="cipher"?"":`<div class="speech-options" role="group" aria-label="发言方式">
        ${ne("speechMode","线下·自由发言","",!1,'data-id="free" aria-pressed="'+s+'"')}
        ${ne("speechMode","线上·依次发言","",!1,'data-id="ordered" aria-pressed="'+!s+'"')}
      </div>`}
      ${i==="avalon"?`<details ${e.expanded?"open":""}><summary>进阶设置 ${pe("down",17)}</summary>
        ${r>=7?Nc("advanced","进阶角色","7 人起加入莫德雷德，10 人再加入奥伯伦",n.advanced):""}
        ${Nc("hiddenVote","隐藏投票","只显示票数，不公布个人选择",n.hiddenVote)}
        ${Nc("earlyAssassin","提前刺杀","猜错梅林则好人立即获胜",n.earlyAssassin)}
        </details>`:i==="undercover"&&r>=7?Nc("double","两名卧底","平民需找出两名卧底",n.double):""}

        ${i==="cipher"?`<div class="guide-entry"><span>Good Cop Bad Cop 实体版</span>
          <div>${ne("manual",pe("people",16)+"实体桌助手","inline")}${ne("library",pe("book",15)+"16 张装备","inline")}</div></div>`:""}
    </div></div>
      <div class="config-buttons">
        ${ne("create",pe("people",19)+"和朋友开桌","primary")}
        ${ne("quick",pe("play",18)+"单人试玩","secondary")}
        <p class="note">试玩将自动加入 ${r-1} 位虚拟桌友</p>
      </div>
    </div>`}function ff(e){return`<div class="pawn-preview">${Ei(hi(e).model,"spin",-.28)}</div>
    <span class="pawn-name">${cr[e]} · 左右拖动可旋转</span>`}function pf(e,t){return cr.map((i,r)=>hi(r).masked===t?ne("avatar",Ti(r),"avatar-option",!1,`title="${i}" aria-label="${i}" aria-pressed="${r===e}" data-i="${r}"`):"").join("")}function Xg(e,t=null){return`<form id="profile" class="sheet">
    <h2 id="dialog-title">你的桌边名片</h2>
    <div id="pawn-choice">${ff(e.avatar)}</div>
    <div class="look-tabs" role="group" aria-label="头像系列">
      ${["动物","面具"].map((i,r)=>ne("avatarGroup",i,"look-tab",!1,'data-i="'+r+'" aria-pressed="'+(Number(hi(e.avatar).masked)===r)+'"')).join("")}
    </div>
    <div class="avatars" id="looks">${pf(e.avatar,hi(e.avatar).masked)}</div>
    <label for="nickname">昵称</label>
    <input class="field" id="nickname" name="nickname" maxlength="10" autocomplete="nickname" placeholder="输入昵称" value="${Ne(e.nickname)}" required>
    <button class="primary">保存名片</button>${t?ig(t.linked):""}</form>`}function Oc(e,t,i=!1){return`<form id="join" class="sheet"><div class="minor-heading">${pe("ticket")} 好友邀请</div>
    <h2 id="dialog-title">加入房间</h2>

    <p class="note">${i?t?"收到好友邀请。确认昵称后就能入座。":"输入朋友分享的六位房间号。微信和网页都能加入。":"请向房主索取这个网页版的 6 位房间号。"}</p>
    <input id="room-number" name="code" required pattern="[0-9]{6}" maxlength="6" inputmode="numeric" class="field code" placeholder="000000" aria-label="6 位房间号" autocomplete="off" value="${Ne(t)}">
    <label for="nickname">我的昵称</label>
    <div class="identity-edit">${Ti(e.avatar)}<input class="field" name="nickname" id="nickname" value="${Ne(e.nickname)}" required maxlength="10"></div>
    <button class="primary" ${t.length===6?"":"disabled"}>加入房间 ${pe("arrow",18)}</button>
  </form>`}function Zg(e){return`<div class="sheet"><h2 id="dialog-title">对局记录</h2><p class="note">仅保留本机最近 30 局的公开结果。</p>
    ${e.length?`<div class="history-list">${e.map(({id:t,at:i,score:r,count:n,winner:a,trace:s})=>`<div class="history-card ${t}">
       <span class="mini-art">${bs(t)}</span>
       <div><strong>${It[t].name}</strong><small>${Ne(i)}　${Ne(n)} 人</small></div>
       <div><strong>${Ne(a)}</strong><small>${Ne(r)}</small>
         ${Array.isArray(s)&&s.length?'<div class="history-trace" aria-label="历轮任务">'+s.slice(0,5).map(o=>o==="win"?'<i title="成功">'+pe("check",12)+"</i>":'<i class="lost" title="失败">'+pe("close",12)+"</i>").join("")+"</div>":""}
       </div></div>`).join("")}</div>`:`<div class="empty">${pe("history",39)}<p>还没有完成的对局</p>${ne("close","去选一局","secondary")}</div>`}
  </div>`}var Ci=Object.freeze({done:"发言完毕",end:"结束讨论",undo:"撤销确认",again:"再次点击可撤销选择",vote:"确认投票",revote:"重新投票",voted:"你已投票",free:"自由发言",ordered:"依次发言",turn:"轮到你发言",out:"你已出局"}),mf="说完请点「"+Ci.done+"」",Bc=Object.freeze({sending:"正在提交选票",checking:"正在核对投票状态",retry:"未收到选票，请重新选择"});function Hc(e){return!!e&&(typeof e.approved=="boolean"||!!e.players?.length||!!e.mode||!!e.early)}function Vc(e,t){let i=e?.room.game;return!!i&&i.phase==="vote"&&i.phaseId===t&&e.room.status==="playing"&&!!e.privateView&&e.privateView.alive!==!1&&!e.privateView.voted}var zS=e=>e==="speech"||e==="speaking"||e==="discussion";function Yg(e,t){let i=e?.room,r=t?.room,n=r?.game,a=n?.lastVote;if(i?.status!=="playing"||r?.status!=="settled"||n?.gameType!=="undercover"||i.game?.gameId!==n.gameId||!a?.eliminatedId||a.tied)return null;let s=r.players.findIndex(l=>l.id===a.eliminatedId);if(s<0||!["undercover","civilian"].includes(a.eliminatedAlignment))return null;let o=a.eliminatedAlignment==="undercover";return{title:o?"抓到卧底":"未抓到卧底",detail:s+1+" 号 "+r.players[s].nickname+" 出局",type:"result",finding:o?"caught":"miss",label:"查看结果"}}function Rs(e){let{room:t,privateView:i,me:r}=e,n=t.game;if(!n||!zS(n.phase)||!i)return null;let a=i.alive!==!1&&(!n.aliveIds||n.aliveIds.includes(r)),s=!!i.speechDone,o=t.settings.speechMode==="free"||!t.settings.speechMode&&n.phase==="speech",c=(n.aliveIds?.length??n.seats?.filter(p=>!p.out).length??t.players.length)-(n.spokenCount??n.speechDoneCount??0),h=a&&!s&&(o||n.currentSpeakerId===r),d="还差 "+c+" 人发言";return{can:h,free:o,progress:d,undo:a&&s&&t.settings.speechMode==="free",finish:a&&n.phase==="discussion"&&!!i.actions?.endTalk,detail:a?h?mf+" · "+d:s&&n.phase==="discussion"&&i.actions?.endTalk?"已确认 · "+d+"，结束将跳过其余发言":s?"已确认 · "+d:d:Ci.out+" · "+d}}var Kg={select:"正在组队",speech:"队伍讨论",vote:"投票中",mission:"执行中",vote_result:"投票结束"};function Jg(e,t=0,i=""){let r=e.game;if(r?.gameType!=="avalon"||!Number.isInteger(t)||t<0||t>5)return null;let n=e.players.length,a=e.status==="playing"&&!r.winner,s=d=>e.players.findIndex(p=>p.id===d)+1,o=d=>(d||[]).map(s).filter(Boolean).map(p=>({n:p,name:e.players[p-1].nickname})),l=r.missionResults||[],c=l.filter(d=>d.success).length,h=[];for(let d=5;d>0;d--){if(t?t!==d:d>r.round)continue;let p=l.find(T=>T.round===d),x=a&&d===r.round&&!!Kg[r.phase]&&!p,v=(r.voteResults||[]).filter(T=>T.round===d),m=v.find(T=>T.approved),g=x&&["speech","vote","mission"].includes(r.phase),u=o(p?.teamIds||m?.teamIds||(g?r.selectedIds:[])),y=s(p?.captainId||m?.captainId||(x?r.captainId:null)),f=p?!!p.direct:!!(g&&r.forceNext),_=r.missionSizes[d-1],M=p?.threshold||(d===4&&n>=7?2:1),b=p?p.success?"won":"lost":x?"live":"future",w=p?p.success?"任务成功":"任务失败":x?Kg[r.phase]:a&&r.phase!=="assassination"?"尚未开始":"未执行",E="";x&&(r.phase==="select"&&(E=r.forceNext?"本次直接出发":"已否决 "+(r.rejectCount||0)+" / 3"),r.phase==="speech"&&(E="已发言 "+r.speechDoneCount+" / "+n),r.phase==="vote"&&(E="已投票 "+r.voteSubmittedCount+" / "+n),r.phase==="mission"&&(E="已出牌 "+r.missionSubmittedCount+" / "+_),r.phase==="vote_result"&&v.length&&(w=m?"提名通过":"提名未通过"));let S=v.map((T,C)=>{let R=d+"-"+(C+1),A=!e.settings.hiddenVote&&Array.isArray(T.choices)&&T.choices.length>0,L=k=>A?o(T.choices.filter(O=>O.approved===k).map(O=>O.playerId)):[],D=T.approve+T.reject;return{key:R,number:C+1,approved:T.approved,approve:T.approve,reject:T.reject,captain:s(T.captainId),width:D?Math.round(100*T.approve/D):0,team:T.approved&&u.length?[]:o(T.teamIds),visible:A,yes:L(!0),no:L(!1),open:A&&i===R}}).reverse();h.push({k:d,round:d,title:w,state:b,current:x,progress:E,team:u,captain:y,direct:f,required:_,threshold:M,rule:M===2?"两张失败牌才会失败":"一张失败牌即失败",teamLabel:g&&!m&&!f?"提名队员":"出发队员",missing:!!p&&!u.length,completed:!!p,failCards:p?.failCards??0,reports:S})}return{expedition:!0,round:t,items:h,won:c,lost:l.length-c,opened:i,heading:r.winner?"本局结束":r.phase==="assassination"?"终局 · 寻找梅林":""}}var vf={select:"组队",speech:"讨论",discussion:"讨论",vote:"投票",vote_result:"投票结果",mission:"任务",mission_result:"任务结果",assassination:"终局",speaking:"描述",round_result:"揭晓",brief:"确认底牌",turn:"行动",aim:"调整指向",keep:"选择装备",disclose:"公开底牌",duel:"开枪",settlement:"终局"},e2=(e,t)=>e.players.findIndex(i=>i.id===t)+1;function Ri(e,t){let i=e2(e,t);return i?i+" 号 "+Ne(e.players[i-1].nickname):"桌友"}var OS=(e,t)=>t.map(i=>Ri(e,i)).join("、");function t2(e,t=null){let i=e.game;if(!i||i.gameType!=="avalon")return"";let r=i.phase==="select"&&Array.isArray(t);if(i.phase==="select"&&!r)return`<div class="crew" aria-hidden="true" data-slots="${i.required}">${'<span class="crew-open">—</span>'.repeat(i.required)}</div>`;if(!r&&!["speech","vote","vote_result","mission","mission_result"].includes(i.phase))return"";let n=r?t:i.selectedIds;if(!n.length&&!r)return"";let a=Array.from({length:i.required},(s,o)=>{let l=n[o],c=e2(e,l);return c?`<span class="crew-seat" title="${Ri(e,l)}"><i>${c}</i><b>${Ne(e.players[c-1].nickname)}</b></span>`:'<span class="slot-empty" aria-label="待选">'+pe("plus",14)+"</span>"});return`<div class="crew" aria-label="${r?"正在选择":"本轮队伍"}" data-slots="${i.required}">
    ${a.join("")}${r&&n.length?ne("clearTeam",pe("undo",15)+"重选","redo-pick",!1,'aria-label="重新选择队员"'):""}</div>`}function Qg(e){let t=e.game;if(!t)return"已有 "+e.players.length+" 人入座";let i=(r,n,a)=>r+" "+n+" / "+a;switch(t.phase){case"select":return Ri(e,t.captainId)+" 选择 "+t.required+" 名队员";case"speech":case"discussion":return i("已发言",t.speechDoneCount,t.seats?.filter(r=>!r.out).length??e.players.length);case"vote":return i("已投票",t.voteSubmittedCount,t.aliveIds?.length||e.players.length);case"mission":return i("已出牌",t.missionSubmittedCount,t.required);case"speaking":return t.currentSpeakerId?Ri(e,t.currentSpeakerId)+" 发言中":i("已发言",t.spokenCount,t.aliveIds.length);case"assassination":return"等待刺客指出梅林";case"vote_result":return t.lastVote.approved?"提名通过":"提名未通过";case"mission_result":return t.lastMission.success?"远征成功":"远征失败";case"round_result":return t.lastVote.tied?"最高票并列":Ri(e,t.lastVote.eliminatedId)+" 出局";case"settlement":return wi[t.winner]+"胜利";case"duel":return Ri(e,t.duel.from)+" 向 "+Ri(e,t.duel.to)+" 开枪";case"disclose":return"等待"+Ri(e,t.keeperId)+"选择公开牌";case"keep":return"等待"+Ri(e,t.keeperId)+"保留装备";case"turn":case"aim":return"轮到 "+Ri(e,t.actorId);default:return vf[t.phase]||"正在进行"}}function $c(e,t=0){return e?.gameType!=="avalon"?"":`<div class="rounds" role="group" aria-label="远征记录">${e.missionSizes.map((i,r)=>{let n=e.missionResults[r],a=n?n.success?"sunstone":"bloodstone":"quest",s=!e.winner&&e.phase!=="assassination"&&e.round===r+1,o=n?n.success?"good":"bad":s?"current":"",l="第 "+(r+1)+" 轮 · "+i+" 人"+(n?n.success?" · 成功":" · 失败":s?" · 本轮":"");return ne("round",Ei(a,"icon")+"<b>"+(n?pe(n.success?"check":"close",14):i)+"</b>","stamp "+o,!1,`data-i="${r+1}" title="${l}" aria-label="查看${l}"${t?' aria-pressed="'+(t===r+1)+'"':s?' aria-current="step"':""}`)}).join("")}</div>`}function xf(e){if(!e)return"";let t=e.gameType==="cipher",i=`<span class="progress-title">第<b>${t?e.turn:e.round}</b>${t?"回合":"轮"}<em>${vf[e.phase]||"揭晓"}</em></span>`,r=e.gameType==="avalon"?$c(e):`<div class="score">${t&&e.phase!=="brief"&&!e.duel?`<span>${e.direction===1?"顺":"逆"}时针 · 公池 ${e.supply} / ${e.capacity}</span>`:pe("people",16)+" 在场 "+(t?e.seats.filter(n=>!n.out).length:e.aliveIds.length)+" 人"}</div>`;return`<div class="timeline">${i}${r}</div>`}var Gc=(e,t,i="")=>`<div class="record ${i}"><b>${e}</b><p>${t}</p></div>`;function gf(e,t){let i=e.map(r=>r.n+" 号 "+Ne(r.name)).join("、");return`<div class="quest-people" aria-label="${t}　${i}">${e.map(r=>`<span title="${r.n} 号 ${Ne(r.name)}"><i>${r.n}</i><b>${Ne(r.name)}</b></span>`).join("")}</div>`}function BS(e){let t=`<span class="vote-count" aria-label="同意 ${e.approve}　反对 ${e.reject}"><span class="agree">同意 <b>${e.approve}</b></span><span class="oppose">反对 <b>${e.reject}</b></span></span>`,r=`<span class="totals">${`<span class="balance" aria-hidden="true"><i style="width:${e.width}%"></i></span>`}${t}</span>`,n=(a,s)=>s.length?`<div class="ballot-side"><small>${a}</small>${gf(s,a)}</div>`:"";return`<section class="vote-line">
    <div class="report-heading"><strong>提名 ${e.number}</strong>${e.captain?`<small>${e.captain} 号队长</small>`:""}<span class="verdict ${e.approved?"agree":"oppose"}">${e.approved?"通过":"否决"}</span></div>
    ${e.team.length?gf(e.team,"提名"):""}
    ${e.visible?`<details data-report="${e.key}"><summary>${r}<span class="fold-votes">票型 ${pe("down",13)}</span></summary>
    ${n("同意",e.yes)}${n("反对",e.no)}</details>`:`<div class="hidden-tally">${r}<small>隐藏投票</small></div>`}
  </section>`}function i2(e,t){let i=Jg(e,t);if(!i)return"";let r=n=>n.team.length?`<div class="quest-team"><small>${n.teamLabel}</small>${gf(n.team,"队员")}</div>`:n.missing?'<small class="roster-gap">这轮未留存出发名单</small>':"";return`<div class="sheet journal avalon quest-log">
    <div class="minor-heading">${pe("flag",16)} 阿瓦隆 · ${e.players.length} 人</div>
    <div class="quest-heading"><h2 id="dialog-title">远征记录</h2><div class="quest-score"><span class="agree">成功 <b>${i.won}</b></span><span class="oppose">失败 <b>${i.lost}</b></span></div></div>
    <div class="quest-nav">${ne("log","全部","all-rounds",!1,'aria-pressed="'+!t+'"')}${$c(e.game,t)}</div>
    ${!t&&i.heading?`<p class="end-caption">${i.heading}</p>`:""}
    ${i.items.map(n=>`<article class="quest-block ${n.state}">
      <div class="quest-title"><small>第 ${n.round} 轮</small><strong>${n.title}</strong>
        ${n.completed?`<span class="quest-fails">失败牌 <b>${n.failCards}</b> 张</span>`:`<small class="quest-live">${n.progress}</small>`}</div>
      <div class="quest-rule">${n.captain?n.captain+" 号队长 · ":""}${n.required} 人 · ${n.rule}${n.direct?" · 直接出发":""}</div>
      ${r(n)}${n.reports.map(BS).join("")}
    </article>`).join("")}
    ${ne("close",e.game.winner?"回到结算":"回到桌面","secondary")}
  </div>`}function HS(e){let t=e.game;if(!t)return Gc("等待开桌",Qg(e),"live");let i=t.gameType,r=e.status==="settled"?"本局结束":(i==="cipher"?"第 "+t.turn+" 回合":"第 "+t.round+" 轮")+" · "+vf[t.phase],n=i==="avalon"&&t.selectedIds.length&&["speech","vote","vote_result","mission","mission_result"].includes(t.phase)?"<br>队员　"+OS(e,t.selectedIds):"";return Gc(r,Qg(e)+n,"live")}function Wc({room:e},t){return t?i2(e,t):""}function jc({room:e}){let t=e.game,i=e.settings.gameType,r=[];return t?.gameType==="avalon"?i2(e,0):(t?.gameType==="cipher"?t.events.forEach(n=>r.push(Gc("第 "+n.turn+" 回合",Ne(n.text)))):t&&t.voteResults.forEach(n=>r.push(Gc(`第 ${n.round} 轮${n.ballot>1?" · 重投":""} · ${n.tied?"平票重投":Ri(e,n.eliminatedId)+" 出局"+(n.eliminatedAlignment?" · "+wi[n.eliminatedAlignment]:"")}`,n.tally.map(a=>Ri(e,a.playerId)+"　"+a.count+" 票").join("<br>")))),`<div class="sheet journal ${i}"><h2 id="dialog-title">本局记录</h2><p>${It[i].name} · ${e.players.length} 人在座</p>
    ${HS(e)}${r.reverse().join("")}${ne("close",t?.winner?"回到结算":"回到桌面","secondary")}</div>`)}var VS={9:[[50,13.5],[71,18],[90.5,40],[84,70],[62,86],[38,86],[16,70],[9.5,40],[29,18]],10:[[50,13.5],[71,18],[90.5,35],[90.5,65],[71,82],[50,86.5],[29,82],[9.5,65],[9.5,35],[29,18]]},GS={7:[[50,14],[75,18],[90,51],[67,84],[33,84],[10,51],[25,18]],8:[[50,14],[72,17],[90.5,50],[72,83],[50,86],[28,83],[9.5,50],[28,17]]};function _f(e,t,i=!1){let r=i?GS[t]:VS[t];if(r)return r[e];let n=2*Math.PI*e/t;return[50+41*Math.sin(n),50-(i?37:38)*Math.cos(n)]}var _a={chief:"探长",boss:"主谋",loyal:"忠诚",crooked:"变节"},Vr="ABC",$S={chief:"你是忠警首领。让同伴信任你，一起找出主谋。",boss:"你是黑警首领。隐藏身份，找出对面的探长。",officer:"保护探长。查出主谋，让主谋出局。",insider:"保护主谋。找出探长，让探长出局。"};function qc(e,t="spin"){return ko.indexOf(e)<0?"":`<span aria-hidden="true" class="prop-art">${Ei(e,t)}</span>`}function yf(e,t=""){return`<span class="actor actor-avalon" data-art="${e.key}"><img class="figure" draggable="false" alt="${Ne(t)}" src="${e.painting}"></span>`}function bf(e){return`<span class="court-seal" aria-hidden="true">
    <img class="personal-seal" draggable="false" alt="" src="${e.seal}">
    <svg viewBox="-60 -60 120 120" fill="none" stroke="currentColor" focusable="false">
      <path d="M-7-48a48.5 48.5 0 0 0-41 41m0 14a48.5 48.5 0 0 0 41 41m14 0a48.5 48.5 0 0 0 41-41m0-14a48.5 48.5 0 0 0-41-41"/>
      <path fill="currentColor" stroke="none" d="M0-59l3 10-3 6-3-6zM0 59l3-10-3-6-3 6zM-55 0l6-2 4 2-4 2zM55 0l-6-2-4 2 4 2z"/>
    </svg>
  </span>`}function r2(e,t){if(e!=="avalon")return"";let i=Yl[t.role];return i?`<span class="print" aria-hidden="true">${yf(i)}</span>
      <span class="crest-light" aria-hidden="true">${bf(i)}</span>`:""}function n2(e){let t=hi(hs(2,e));return t.masked?'<span class="actor mask-art'+(t.duo?" duo-art":"")+'" aria-hidden="true" style="--x:'+t.x/(t.duo?1:3)+"%;--y:"+(t.y?100:0)+'%"></span>':""}function ya(e,t,i=!1){return`<span class="file-chip ${e||"unknown"}"><b>${Vr[t]}</b><span>${_a[e]||"未公开"}</span>${e?"<small>"+(i?"明牌":"暗牌")+"</small>":""}</span>`}function Xc(e){return e==="avalon"?"我的身份":e==="undercover"?"我的暗号":"我的档案"}var WS={avalon:["日蚀王庭","圆桌已经集结，你的誓言只属于自己。"],undercover:["假面之夜","记住你的暗号，别让其他人看到。"],cipher:["雾港警署","翻开档案，确认你真正效忠的一方。"]};function jS(e,t,i="reveal"){return`<div class="sheet secret ${t}">
    <div class="minor-heading">${pe("lock",15)} 仅你可见</div>
    <button type="button" data-act="${i}" class="sealed card-back" aria-label="轻触卡背翻开">
      <span class="foil"></span>${Yd()}<span class="token">${pe({avalon:"shield",undercover:"mask",cipher:"spy"}[t],44)}</span>
      <span class="back-setting">${WS[t][0]}</span>
      <strong id="dialog-title">${e}</strong>
      <small>请避开他人视线</small>
      <span class="back-crown" aria-hidden="true">${pe("star",14)}${pe("star",22)}${pe("star",14)}</span>
    </button>
    ${ne(i,pe("eye",18)+"翻开查看","primary")}
    <small class="peek-hint">回桌后长按「${e}」速览，松手即藏。</small>
  </div>`}function qS(e,t,i){let r=e.room.game.seats.find(s=>s.id===e.me),n=!!e.privateView.actions.lock;return`<div class="file-row">${[...t].map((s,o)=>{let l=e.privateView.files[Number(s)],c=r.face[Number(s)],h=ya(l,o,c);return n?ne("sortFile",h,i===o?"lifting":"",!1,`aria-label="交换 ${Vr[o]} ${_a[l]}" data-i="${o}" aria-pressed="${i===o}"`):h}).join("")}</div>
    ${n?"<small>"+(i==null?"可点两张牌互换位置，确认后锁定。":"再点一张牌，与 "+Vr[i]+" 交换。")+"</small>":""}`}function tr(e,t,i="012",r=null){let{room:n,privateView:a}=e,s=n.settings.gameType,o=n.game;if(!t)return jS(Xc(s),s);let l=n.players.findIndex(u=>u.id===e.me);if(s==="undercover")return`<div class="sheet secret faceup undercover word-card">
    <div class="code-window">
      <span class="confidential">${pe("lock",14)}仅你可见</span>
      <span class="code-label">你的暗号</span>
      <h2 id="dialog-title" class="code-word">${Ne(a.word)}</h2>
      <span class="code-rule" aria-hidden="true"></span>
    </div>
    <div class="role-copy"><p>描述一个特征，别直接说出暗号。</p><small>你也可能是卧底。</small></div>
    ${ne("close",pe("lock",18)+"收起，回到桌面","primary")}
  </div>`;let c=s==="avalon",h=s==="cipher",d=a.role,p=c?a.alignment+"阵营":wi[a.alignment]+"阵营",x="";c?x=`<p class="calling">${Ne(a.summary)}</p><div class="knowledge">
      <b>${Ne(a.knowledgeTitle)}</b>
      ${a.knowledgePlayers.length?`<div class="knows">${a.knowledgePlayers.map(u=>`<span><em>${u.seatNumber}</em> ${Ne(u.nickname)}</span>`).join("")}</div>`:""}
      <small>${Ne(a.caveat)}</small></div>`:x=`<p>${$S[a.roleKey]||""}</p>${qS(e,i,r)}
      ${a.hand.length?`<div class="gear-line">${qc(a.hand[0].id,"icon")}<span><b>${Ne(a.hand[0].title)}</b> · ${Ne(a.hand[0].effect)}</span></div>`:""}`;let v=a.canAssassinate&&n.settings.earlyAssassin&&["select","speech","vote"].includes(o.phase),m=h&&a.actions.lock,g=c?a.alignment==="邪恶":h&&a.alignment==="crooked";return`<div class="sheet secret faceup ${s} ${g?"enemy":""}">
    <div class="role-window">
      ${Mf(s,a,l)}
      <div class="role-overlay" aria-hidden="true"></div><span class="foil"></span>${Yd()}
      <span class="confidential" title="离开窗口或 30 秒无操作时自动收起">${pe("lock",14)}仅你可见</span>
      <div class="role-live"><span class="affiliation">${p}</span><h2 id="dialog-title">${Ne(d)}</h2></div>
    </div>
    <div class="role-copy">${x}</div>
    ${ne(m?"lock":"close",pe("lock",18)+(m?"确认底牌，入场":"收起，回到桌面"),"primary")}
    ${v?ne("early","提前刺杀","danger"):""}
  </div>`}function Mf(e,t,i){let r=Md(e,t,i),n=r2(e,t);if(!r)return n;let a=`<div class="figure-display">${Ei(r,"spin",-.32)}</div>`;return n?`${n}
    ${a}
    <div class="face-controls">
      ${ne("togglePrint",pe("photo",15)+"<span>原画</span>","print-toggle",!1,'aria-label="查看原画" aria-pressed="false"')}</div>`:a}function a2(e,t,i,r){let n=e==="undercover"?hi(r).model:Md(e,t,i);return`<span class="final-portrait ${e}">${n?Ei(n,"token",-.19):r2(e,t)}</span>`}var Zc={inspect:"调查",draw:"领装备",take:"拿枪牌",aim:"确认指向",fire:"开枪",showFile:"公开底牌",gear:"使用装备",withdraw:"撤回开枪",pass:"不干预",vouch:"替人担保",keep:"保留装备"},Yc=(e,t)=>Ne(e.room.players.find(i=>i.id===t)?.nickname||"桌友"),Gr=(e,t)=>e.room.players.findIndex(i=>i.id===t)+1,$n=(e,t)=>Gr(e,t)+" 号 · "+Yc(e,t),xn=(e,t,i="secondary",r="")=>{let n={inspect:"lens",draw:"chest",take:"mark",fire:"mark",vouch:"witness"}[e];return ne("move",(n?Ei(n,"icon"):r?pe(r,17):"")+(t||Zc[e]),i,!1,'data-command="'+e+'"')},Vi=(e,t,i="",r="")=>({title:e,detail:t,buttons:i,type:r}),s2=e=>`<div class="ack">${pe("check",16)}${e}</div>`,XS=e=>Math.max(0,Math.ceil((e.until-Date.now())/1e3)),JA=Object.fromEntries(Ss.map(e=>[e.id,e.title]));function ZS(e,t,i){if(i.actions.gear)return"使用装备";let r=i.hand[0]?.id;if(r==="coffee"){if(e.nextId)return"已有下一位行动者";if(t===e.actorId)return"等其他人行动时使用"}return r==="taser"?e.actorId!==t?"限自己的行动阶段":e.seats.find(n=>n.id===t)?.markId?"已有枪牌，不能接手":"暂无可接手的枪牌":r==="bag"&&e.phase==="turn"?"需要两位其他在场玩家和一件装备":"暂无合适时机或目标"}function o2(e,t){let i=t?.actions||{};return{notes:!!t?.notes?.length,gear:!!t?.hand?.length&&!i.keep&&!(e?.duel&&i.gear)&&!i.lock,file:!i.lock}}function l2(e,t){let{room:i,privateView:r,me:n}=e,a=i.game,s=r.actions,o=t.mode&&s[t.mode];if(!r.alive)return Vi("你已出局","留在桌边旁观，阵营获胜时你也能赢。");if(t.mode!=="fire"&&o&&o.some(p=>p.targetId)){let p={bag:"先点装备持有人，再选接收人。",taser:"先选一位持枪牌的玩家，再选新指向。",serum:"点选一人，由该玩家自行选牌公开。",polygraph:"选一位互查对象。结果只记入双方的私人笔记。"},x={inspect:"点选一名玩家，再私下查看一张暗牌。",take:o.some(v=>v.own!=null)?"点选一名玩家，再选自己的底牌公开。":"底牌已全部公开，点选一名玩家。",aim:"点选新目标，确认前保持原指向。",gear:p[r.hand[0]?.id]||r.hand[0]?.effect};return Vi(t.mode==="gear"?r.hand[0].title:t.mode==="take"?"枪牌要指向谁？":t.mode==="aim"?"改指哪一位？":Zc[t.mode]+" · 点选玩家",x[t.mode],ne("cancelMove","取消选择","secondary"),"select-agent")}if(a.phase==="brief")return s.lock?Vi("确认你的秘密身份","每人三张底牌，只有你能看到自己的完整档案。",ne("private","查看档案","primary")):Vi("等待其他人入场","你的档案已收起。",s2("已就绪"));let l=a.seats.find(p=>p.id===n);if(a.phase==="duel"){let p=a.duel,x=Gr(e,p.from),v=Gr(e,p.to),m=p.to===n?x+" 号向你开枪":p.from===n?"你"+Mo(v):ac(x,v);if(s.withdraw)return Vi(m,"结算前可撤回，枪牌会归还公池。",xn("withdraw",null,"secondary"));if(!s.pass)return Vi(m,"等待其他人表态或倒计时结束。",s2("已表态"));let g=s.gear?ne("equipment","用装备","primary"):"",u=s.vouch?"亮一张暗牌可以救下对方。每人仅能担保一次。":s.gear?"可先用「"+r.hand[0].title+"」，表态后不能再用。":"倒计时结束自动结算。全员表态可提前结算。";return Vi(m,u,xn("pass",null,"secondary")+g+(s.vouch?xn("vouch",null,"primary"):""))}if(a.phase==="disclose")return s.showFile?Vi("吐真剂 · 轮到你亮牌","自行选择一张暗牌，确认后全桌可见。",xn("showFile","选择公开的牌","primary","eye")):Vi("等待"+$n(e,a.keeperId)+"亮牌","选牌公开后，继续当前回合。");if(a.phase==="keep")return s.keep?Vi("两件装备只留一件","选好之前，其他行动暂时暂停。",ne("equipment","选择保留","primary")):Vi("等待"+Yc(e,a.keeperId)+"挑选装备","每人只能保留一件。");if(a.phase==="aim")return s.aim?Vi("要更换指向吗？","当前指向 "+$n(e,l.markId),xn("aim","更换目标")+ne("sameAim","保持指向","primary")):Vi("等待"+Yc(e,a.actorId)+"确认指向","确认后轮到下一位。");if(a.actorId!==n)return Vi($n(e,a.actorId)+" 行动中",l.markId?"你正指向 "+Gr(e,l.markId)+" 号。":s.gear?"现在可以使用「"+r.hand[0].title+"」。":"");let c=(s.inspect?xn("inspect",null,"primary"):"")+(s.draw?xn("draw"):"")+(s.take?xn("take"):"")+(s.fire?xn("fire",Mo(Gr(e,l.markId)),"danger"):""),h=ha(a,n).filter(p=>p.incoming),d=a.borrowed?"已用电击器，本回合不能开枪。":h.length?h.map(p=>p.from).join("、")+" 号正指向你。":l.markId?"你正指向 "+Gr(e,l.markId)+" 号，调查或领装备后可以改指。":a.supply?s.inspect?"调查结果仅你可见。":"":"枪牌已领完。";return Vi("轮到你行动",d,c)}function c2(e,t){if(e.phase==="duel"){let i=e.duel;return`<span>${i.passed.length} / ${e.seats.filter(r=>!r.out).length-1} 已表态</span><strong class="versus">${ac(Gr(t,i.from),Gr(t,i.to))}</strong>
      <span class="timer" data-until="${i.until}">${t.privateView?.remainingMs==null?XS(i):Math.ceil(t.privateView.remainingMs/1e3)} 秒</span>`}return e.phase==="brief"?`<span>档案确认</span><strong>${e.seats.filter(i=>i.locked).length} / ${e.seats.length}</strong><span>等待入场</span>`:`<span>${e.direction===1?"顺时针":"逆时针"} · 枪牌</span>
    <div class="pool">${Array.from({length:e.capacity},(i,r)=>`<i class="${r<e.supply?"available":""}">${pe("focus",17)}</i>`).join("")}</div>
    <span aria-label="公池剩余 ${e.supply} 枚，共 ${e.capacity} 枚">${e.supply} / ${e.capacity}</span>`}function u2(e,t,i){let r=t.seats.find(c=>c.id===e.id);if(r.out)return{out:!0,tag:"出局"};let n=(t.keeperId||t.actorId)===e.id,a=t.phase==="brief"?r.locked?"已就绪":"":t.duel?.to===e.id?"开枪目标":n?t.phase==="keep"?"选装备":t.phase==="disclose"?"选明牌":"行动中":t.nextId===e.id?"下一位":r.wounded?"受伤":"",s=ha(t,i.me),o=s.find(c=>c.from===Gr(i,e.id)),l=s.filter(c=>c.to===Gr(i,e.id));return{active:n,tag:a,mark:o?.to||0,incoming:l.map(c=>c.from),wounded:r.wounded,threatened:t.duel?.to===e.id}}function h2(e,t){let i=e.seats.find(n=>n.id===t),r={chief:"探",boss:"主",loyal:"忠",crooked:"变"};return`<span class="strips" aria-label="公开底牌">${i.face.map((n,a)=>`<i class="${n||""}" title="${Vr[a]} ${_a[n]||"未公开"}">${r[n]||Vr[a]}</i>`).join("")}</span>`}function d2(e,t){let i=ha(e,t);if(!i.length)return"";let r=i.map((n,a)=>`<span class="route-pair${a===0?" focus-route":""}${n.live?" showdown":e.duel?"":n.mine?" own":n.incoming?" incoming":""}" aria-label="${n.label}">${n.live?"<strong>开枪</strong>":""}<b>${n.from}</b><i>→</i><b>${n.to}</b></span>`).join("");return`<div class="marker-ledger" role="group" aria-label="枪牌指向">${e.duel?"":"<strong>枪牌指向</strong>"}${r}</div>`}var YS=(e,t)=>e.privateView.actions[t]||[],Sf=(e,t,i,r,n,a=!1)=>ne(e,r,"slot-option"+(n?" chosen":""),a,`data-key="${t}" data-i="${i}" aria-pressed="${n}"`),KS=(e,t,i)=>`<p class="pick-title">${t[0]?.item==="veil"?"选一张自己的普通明牌":"选一张自己的暗牌"}</p><div class="file-row">${e.privateView.files.map((r,n)=>Sf("pickFile","own",n,ya(r,n,!!e.room.game.seats.find(a=>a.id===e.me).face[n]),i===n,!t.some(a=>a.own===n))).join("")}</div>`,JS={showFile:"吐真剂生效，请选择一张自己的暗牌公开。",inspect:"查验结果仅你可见，自动存进私人笔记。",draw:"如手中已有装备，抽完后必须二选一。",take:"拿枪牌后先瞄准，下次轮到你才能开枪。",fire:"其他人最多有 24 秒用装备或表态。结算前可以撤回。",vouch:"消耗本局唯一的担保机会，阻止本次开枪。",aim:"确认后本回合结束。",withdraw:"撤回后交回枪牌，本回合结束。"};function Kc(e,t){let{mode:i,player:r,slot:n,own:a}=t,s=i==="gear",o=YS(e,i).filter(E=>!E.targetId||E.targetId===r),l=e.room.players[t.recipient]?.id,c=o.find(E=>(E.slot==null||E.slot===n)&&(E.own==null||E.own===a)&&(!E.recipientId||E.recipientId===l)),h=e.room.players.flatMap((E,S)=>o.some(T=>T.recipientId===E.id)?[{i:S,n:S+1,name:E.nickname}]:[]),d=o[0]?.item==="taser"?"接手后指向谁？":"转交给谁？",p=h.length?`<p class="pick-title">${d}</p>
    <div class="recipient-row">${h.map(E=>Sf("pickFile","recipient",E.i,"<b>"+E.n+"</b> <span>"+Ne(E.name)+"</span>",t.recipient===E.i)).join("")}</div>`:"",x=r&&e.room.game.seats.find(E=>E.id===r),v=o.some(E=>E.own!=null),m=o.some(E=>E.slot!=null),g=v&&["vouch","draw","take","showFile"].includes(i),u=R0(e.room.game,e.me,i,r),y=u?`<div class="proposed-target"><small>${u.caption} · 确认后生效</small><strong>${u.from} 号　→　${u.to} 号</strong><span>${Yc(e,r)}</span></div>`:x?`<div class="suspect-line">${Ti(e.room.players.find(E=>E.id===r).avatar)}<span>${$n(e,r)}</span></div>`:"",f=s?e.privateView.hand[0].effect:JS[i]||"",_=s?e.privateView.hand[0].title:Zc[i],M=m?`<p class="pick-title">点选对方一张暗牌</p>
    <div class="file-row">${x.face.map((E,S)=>{let T=e.privateView.notes.find(A=>A.targetId===r&&A.slot===S),C=T?T.value:E,R=`<span class="file-chip ${C||"unknown"}"><b>${Vr[S]}</b><span>${_a[C]||"未查验"}</span>
        <small>${E?"公开":T?"你查过":"暗牌"}</small></span>`;return Sf("pickFile","slot",S,R,S===n,!o.some(A=>A.slot===S))}).join("")}</div>`:"",b=g?"确认后全桌将看见"+(a==null?"你选的底牌":" "+Vr[a]+"「"+_a[e.privateView.files[a]]+"」")+"。":"";return{html:`<div class="sheet action-sheet cipher">
    <div class="minor-heading">${pe("lock",15)} 仅你可见</div>
    <h2 id="dialog-title">${_}</h2>${s&&!m&&!v&&!h.length?'<div class="confirm-gear">'+qc(e.privateView.hand[0].id)+"</div>":""}<p>${f}</p>${y}${p}${M}
    ${v?KS(e,o,a):""}
    ${b?`<p class="alert-cost">${pe("eye",17)} <span data-cost>${b}</span></p>`:""}
    ${ne("commit",u?u.confirm:"确认"+(s?"使用":Zc[i]),i==="fire"?"danger":"primary",!c)}
    ${ne("cancelMove","取消","secondary")}</div>`,ready:c,plan:u,message:b,recipients:h,routeTitle:d}}function zo(e,t=!1){let i=e.privateView,r=!!i.actions.keep,n=r?"二选一，未保留的装备放回牌库底。":"装备不占一次常规行动。用完即交回牌库。";return`<div class="sheet gear-sheet cipher">
    <div class="minor-heading">${pe("case",16)} 仅你可见</div>
    <h2 id="dialog-title">${r?"选择保留一件":"我的装备"}</h2>
    <p>${i.hand.length?n:"手中没有装备。轮到你时，可以选择领装备。"}</p>
    <div class="kit-list ${r?"two":""}">${i.hand.map((a,s)=>`<div class="${t&&s===i.hand.length-1?"just-drawn":""}">
      ${r?`<span class="kit-label">${s?e.room.game.received?"新收到":"新抽到":"原有"}</span>`:""}
      ${qc(a.id)}<h3>${Ne(a.title)}</h3><small>${Ne(a.when)}</small><p>${Ne(a.effect)}</p>
      ${r?ne("keep","保留"+a.title,"primary",!1,`data-id="${a.id}"`):ne("move",ZS(e.room.game,e.me,i),"primary",!i.actions.gear,'data-command="gear"')}
    </div>`).join("")}</div></div>`}function f2(e,t){let r=(e.room.game.seats.find(a=>a.id===t)?.face||[]).map((a,s)=>a||e.privateView.notes.find(o=>o.targetId===t&&o.slot===s)?.value),n=sc(r);return n==="blocked"?"三张已核对 · 确认黑警阵营":n==="clear"?"三张已核对 · 未发现黑警":"线索不足，暂不能确认阵营"}function Jc(e){return`<div class="sheet cipher"><div class="minor-heading">${pe("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">查验笔记</h2>
    <p>只保留仍有效的线索。换牌、改签、重排或公开后，旧线索会移除。</p>
    ${e.privateView.notes.map((t,i,r)=>`<div class="record note-row"><div><b>${$n(e,t.targetId)}</b>
      ${r.findIndex(n=>n.targetId===t.targetId)===i?"<small>"+f2(e,t.targetId)+"</small>":""}
      <small>第 ${t.turn} 回合 · ${Vr[t.slot]} 位</small></div>
      <strong class="label-${t.value}">${_a[t.value]}</strong></div>`).join("")||"<p>还没有线索。选「调查」后，点一位玩家。</p>"}
    ${ne("close","收好笔记","secondary")}</div>`}function p2(e,t){return`<div class="sheet cipher find"><div class="minor-heading">${pe("lock",16)} 已记入私人笔记</div>
    <h2 id="dialog-title">查验结果</h2><p>${$n(e,t.targetId)} 的 ${Vr[t.slot]} 位</p>
    <div class="evidence-card slot-${t.slot}">${ya(t.value,t.slot)}<i class="scan-line" aria-hidden="true"></i></div>
    <p>${f2(e,t.targetId)}。请勿展示屏幕。</p>
    ${ne("close","收起情报","primary")}</div>`}function m2(e,t){let i=e.room.game,r=i.seats.find(a=>a.id===t),n=e.privateView.actions.inspect?.some(a=>a.targetId===t);return`<div class="sheet cipher">
    <div class="guest-object suspect">${Ei(hi(e.room.players.find(a=>a.id===t).avatar).model,"spin",-.29)}</div>
    <h2 id="dialog-title">${$n(e,t)}</h2>
    <p>${r.out?"已出局":r.wounded?"首领受伤":"在场"}　·　${r.markId?"枪牌指向 "+$n(e,i.duel?.from===r.id?i.duel.to:r.markId):"没有枪牌"}</p>
    <div class="file-row">${r.face.map((a,s)=>ya(a,s,!!a)).join("")}</div>
    ${r.vouched==null?"":"<p>"+(r.vouched?"已替人担保":"尚未担保")+" · "+(r.protected?"已被担保过":"未被担保")+"</p>"}
    ${n?ne("checkSeat","调查该玩家","primary",!1,'data-id="'+t+'"'):ne("close","回到桌边","secondary")}</div>`}function g2(){return`<div class="sheet cipher">
    <div class="minor-heading">${pe("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">继续选择装备</h2>
    <p>你有两件装备待取舍。避开他人视线，再打开装备箱。</p>
    ${ne("equipment",pe("case",18)+"挑选装备","primary")}
  </div>`}var QS=(e,t)=>Ne(e.players.find(i=>i.id===t)?.nickname||"桌友"),ew=(e,t)=>t.map(i=>Ri(e,i)).join("、"),ir=(e,t,i="primary",r=!1)=>{let n={success:"sunstone",sabotage:"bloodstone",approve:"approve",reject:"reject",team:"quest",vote:"ballot"}[e];return ne(e,(n?Ei(n,"icon"):"")+t,i,r)},di=(e,t,i="",r="")=>({title:e,detail:t,buttons:i,type:r}),wf=e=>`<div class="ack">${pe("check",17)} ${e}</div>`;function tw(e,t){let{room:i}=e,r=i.game,n=t.free?Ci.free:t.can?Ci.turn:Ri(i,r.currentSpeakerId)+" 发言",a=(t.finish?ne("endTalk",pe("people",16)+Ci.end,"secondary end-talk",!1,'title="结束全桌讨论，回到你的行动"'):"")+(t.can?ir("speak",Ci.done):t.undo?ir("undoSpeech",Ci.undo,"secondary"):"");return di(n,t.detail,a,"discussion")}var iw=e=>ir("target","确认刺杀","danger",!e),_n=e=>e.room.players.find(t=>t.id===e.me);function rw({room:e,privateView:t,me:i},r){let n=e.game,a=o=>Ri(e,o),s=r.players;if(r.early||n.phase==="assassination")return t.canAssassinate?di("谁是梅林？",s[0]?"已选 "+a(s[0])+" · "+Ci.again:"点选一位玩家。猜错则好人立即获胜。",(r.early?ir("cancelEarly","取消","secondary"):"")+iw(s.length),"target"):di("刺客正在寻找梅林","等待刺杀结果，猜错则好人获胜。");switch(n.phase){case"select":return i===n.captainId?di("选出 "+n.required+" 名远征队员",s.length?Ci.again:n.forceNext?"本次无需投票，发言后直接出发":"你是队长，也可以选自己。",ir("team","确认队伍","primary",s.length!==n.required),"team"):di("队长正在选人",a(n.captainId)+" 要选出 "+n.required+" 名队员");case"vote":{if(t.voted)return di("等待其他人投票","已投票 "+n.voteSubmittedCount+" / "+e.players.length,wf(Ci.voted));let o=typeof r.approved=="boolean",l=(c,h)=>ne(c?"approve":"reject",(r.approved===c?pe("check",15):"")+h,"secondary ballot-option"+(r.approved===c?" marked":""),!1,'aria-pressed="'+(r.approved===c)+'"');return di("同意这支队伍吗？",o?Ci.again:r.ballot==="retry"?Bc.retry:(e.settings.hiddenVote?"匿名投票":"结束后公开票型")+"，"+(Math.floor(e.players.length/2)+1)+" 票同意即通过。",l(!1,"反对")+l(!0,"同意")+ne("submitVote",Ci.vote,"primary",!o),"team-ballot")}case"vote_result":return di(n.lastVote.approved?"提名通过":"提名未通过",`${n.lastVote.approve} 票同意 · ${n.lastVote.reject} 票反对`,"","result");case"mission":{let o=n.threshold===2?"本轮需要两张失败牌才失败。":"一张失败牌即可使任务失败。";return n.selectedIds.includes(i)?di(t.missionSubmitted?"任务执行中":"秘密选择任务牌",o+"不公开出牌人。",t.missionSubmitted?wf("已提交任务牌"):(t.canFailMission?ir("sabotage","失败","danger"):"")+ir("success","成功")):di("等待任务队员","你不在队伍中。"+o)}case"mission_result":return di(n.lastMission.success?"任务成功":"任务失败",`失败牌 ${n.lastMission.failCards} 张 · 已成功 ${n.successCount} 次`,"","result")}return di("正在入席","等待开局")}function nw({room:e,privateView:t,me:i},r){let n=e.game;if(n.phase==="vote"){if(!t.alive)return di("等待在场玩家投票","你已出局，本轮仅可旁观。");if(t.voted)return di("等待其他人投票","已投票 "+n.voteSubmittedCount+" / "+n.aliveIds.length,wf(Ci.voted));let s=r.players[0];return di(n.ballot>1?"平票重投":"投给谁？",s?"已选 "+Ri(e,s)+" · "+Ci.again:r.ballot==="retry"?Bc.retry:n.ballot>1?"只能投给 "+n.eligibleVoteIds.filter(o=>o!==i).map(o=>e.players.findIndex(l=>l.id===o)+1).sort((o,l)=>o-l).join("、")+" 号":"点选一名在场玩家，不能投给自己。",ir("vote",n.ballot>1?Ci.revote:Ci.vote,"primary",!s),"vote")}let a=n.lastVote;return a.tied?di("最高票并列",ew(e,a.tiedIds)+" 进入重投","","result"):{...di(a.eliminatedAlignment==="undercover"?"抓到卧底":"未抓到卧底",QS(e,a.eliminatedId)+" 出局，继续下一轮。","","result"),finding:a.eliminatedAlignment==="undercover"?"caught":"miss"}}function aw(e,t,i){let{room:r,me:n}=e,a=r.game,s=!a,o=s?r.capacity:r.players.length,l=a&&r.settings.gameType==="cipher",c=Array.from({length:o},(h,d)=>{let[p,x]=_f(d,o,l),v=`style="left:${p}%;top:${x}%"`,m=r.players[d];if(!m)return ne("invite",'<span class="seat-face">'+(d+1)+"</span>空位","seat vacant",!1,v+' aria-label="'+(d+1)+' 号空位，邀请朋友"');let g=l?u2(m,a,e):null,u=m.id===n,y=g?.out||a?.aliveIds&&!a.aliveIds.includes(m.id),f=y&&!l?wi[a?.eliminated?.find(G=>G.playerId===m.id)?.alignment]:"",_=m.id===a?.currentSpeakerId,M=m.id===a?.captainId&&a.phase!=="assassination",b=["vote","team","target"].includes(i.type),w=b&&t.players.includes(m.id),E=l&&t.mode&&e.privateView.actions[t.mode]?.some(G=>G.targetId===m.id),S=a?.selectedIds?.includes(m.id)&&a.phase!=="select"&&!t.early&&a.phase!=="assassination",T=a?.phase==="vote"&&a.ballot>1&&a.eligibleVoteIds?.includes(m.id),C=i.type==="team"&&!w&&t.players.length>=a.required,R=l?!t.mode||E:i.type==="team"||i.type==="vote"&&!u&&a.eligibleVoteIds.includes(m.id)||i.type==="target"&&!u,A=l?g.tag:s?m.isHost?"房主":m.ready?"已准备":"未准备":y?f||"已出局":M?"队长":_?"发言中":T?"候选":"",L=!s&&!l&&!b&&!R,D=l?(g.mark?" · 指向"+g.mark+"号":"")+(g.incoming?.length?" · 被"+g.incoming.join("、")+"号指向":""):"",k=d+1+"号 "+Ne(m.nickname)+D+(u?"（我）":"")+(A?" · "+A:"")+(f?" · 已出局":"")+(S?" · 队员":""),O=s&&_n(e).isHost&&m.bot,I='<i data-piece="'+hi(m.avatar).model+'"></i>',F=`<span class="seat-status">
        ${A?`<span class="seat-tag">${A}</span>`:""}
        ${w||S?'<span class="seat-mark" aria-hidden="true">'+pe(w?"check":"people",14)+"</span>":""}
        ${g?.wounded&&A!=="受伤"?'<span class="wound" aria-label="受伤">伤</span>':""}
        ${O?'<span class="remove-mark">'+pe("close",14)+"</span>":""}
      </span>
      <span class="seat-face">${I}</span>
      ${l?h2(a,m.id):""}
      <span class="seat-caption"><span class="seat-number" aria-hidden="true">${d+1}</span><b>${Ne(m.nickname)}</b>${u?"<em>我</em>":""}</span>`,V=`seat ${g?.mark?"holder":""} ${R&&b?"selectable":""} ${g?.active?"acting":""} ${g?.incoming?.length?"has-incoming":""} ${g?.threatened?"threatened":""} ${E?"eligible":""} ${w||S?"picked":""} ${y?"out":""} ${_?"speaking":""} ${u?"mine":""} ${T?"candidate":""}`;return R||O||L?ne(O?"removeBot":L?"guestInfo":"seat",F,V,C,v+` data-id="${m.id}"${b?' aria-pressed="'+w+'"':""} aria-label="${O?"移除":L?"查看棋子 ":l&&!t.mode?"查看":w?"取消选择":C?"队员已选满，":"选择"}${k}"`):`<div class="${V}" ${v} title="${k}${m.bot?" · 虚拟桌友":""}">${F}</div>`});return`<div class="scene-keys" data-board="${r.settings.gameType}" aria-label="玩家座位">${c.join("")}</div>`}function sw(e){let{room:t}=e,i=_n(e),n=(t.settings.undercoverCount===2?7:It[t.settings.gameType].min)-t.players.length,a=t.players.filter(s=>!s.ready).length;return i.isHost?di(n>0?"还差 "+n+" 人可以开局":a?"还差 "+a+" 人准备":"全员就绪",t.settings.undercoverCount===2&&n>0?"双卧底至少需要 7 人。可以添加虚拟桌友。":t.players.some(s=>s.bot)?"点带 × 的名牌移除虚拟桌友。":t.players.length<t.capacity?"分享房间号，或添加虚拟桌友。":"",(t.players.length<t.capacity?ir("addBot",pe("plus",17)+"虚拟桌友","secondary"):"")+ir("start","开始对局","primary",n>0||!!a)):di("等待房主开局",i.ready?"已准备。":"准备好后请点「准备」。",ir("ready",i.ready?"取消准备":"准备",i.ready?"secondary":"primary"))}function Oo(e,t){if(e.room.status==="waiting")return sw(e);if(e.room.game?.phase==="vote"&&!e.privateView?.voted&&["sending","checking"].includes(t.ballot)){let r=e.room.game;return di(Bc[t.ballot],"已投票 "+r.voteSubmittedCount+" / "+(r.aliveIds?.length||e.room.players.length),"","submitting")}let i=Rs(e);return i?tw(e,i):{avalon:rw,undercover:nw,cipher:l2}[e.room.settings.gameType](e,t)}function v2(e,t,i=null){if(i)return`<section class="stage final-moment">
    ${xf(e.room.game)}<div class="board-inner"></div>
    <div class="directive reveal"><div class="instruction" aria-live="polite"><h2 class="finding ${i.finding}">${i.title}</h2>
    <p>${Ne(i.detail)} · ${Qc(e).winner}</p></div>
    <div class="actions">${ne("results",i.label,"primary")}</div></div>
  </section>`;if(e.room.status==="settled")return uw(e);let{room:r}=e,n=r.game,a=r.settings.gameType,s=!n,o=Oo(e,t),l=a==="undercover"&&o.type==="submitting"&&t.ballot==="sending",c=`<div class="invite"><small>${a==="cipher"?"房间号":r.settings.speechMode==="free"?"自由发言":r.settings.speechMode==="ordered"?"依次发言":"房间号"}</small>${ne("copy",e.code+pe("copy",18),"room-code",!1,'aria-label="复制房间号 '+e.code+'"')}${r.players.length<r.capacity?ne("invite","邀请","invite-friends"):""}</div>`,h=r.players.find(v=>v.disconnected&&!v.bot&&v.id!==e.me&&(_n(e).isHost||v.isHost)),d=h?ne("replacePrompt",Ne(h.nickname)+" 已离线 · "+(s?"移出座位":"交给虚拟桌友")+pe("right",14),"absent",!1,'data-id="'+h.id+'"'):"",p=a==="cipher"&&n?.events?.at(-1),x=a==="cipher"&&n?d2(n,e.me):"";return`<section class="stage ${n?"":"waiting"} ${n?.phase==="duel"?"showdown":""} ${o.buttons&&!o.buttons.startsWith("<div")?"new-turn":""}">
    ${d}
    ${n?xf(n):c}${n?.duel?'<div class="scene-clock">'+c2(n,e)+"</div>":""}${n?.duel?'<div class="deadline-line" aria-hidden="true"></div>':""}
    <div class="board-inner">${aw(e,t,o)}</div>
    ${x||(p?`<button class="radio-log" data-act="log">${pe("history",15)} <span>${Ne(p.text)}</span> ${pe("right",14)}</button>`:"")}
    <div class="directive ${o.type==="result"?"reveal":""}">
      <div class="instruction" aria-live="polite"><h2${o.finding?' class="finding '+o.finding+'"':""}>${o.title}</h2>${t.early?"":t2(r,o.type==="team"?t.players:null)}<p>${o.detail}</p></div>
      <div class="actions">${o.buttons||'<div class="pending'+(l?" primary":"")+'"><i></i><i></i><i></i></div>'}</div>
    </div>
  </section>`}function x2(e,t){let i=e.room.settings.gameType,r=It[i],n=(a,s,o)=>ne(a,pe(s,18)+"<span>"+o+"</span>","tool labeled",!1,'aria-label="'+o+'" title="'+o+'"');return`<div class="parlor scene-room ${i}">
    <div class="world-stage" aria-hidden="true"></div>
    <header class="table-bar"><div>${va("exit","back","离开房间")}<h1>${r.name}</h1>
      <span class="table-id">${ne("copy",pe("ticket",17)+e.code,"inline",!1,'title="复制房间号"')}</span></div>
      <nav>${ne("camera",pe("cube",18),"tool scene-camera",!1,'aria-label="固定视角" title="固定视角" aria-pressed="false"')}${Fc(t)}${i==="cipher"&&e.room.status==="playing"?n("notes","dossier","查验笔记"):""}${n("rules","book","玩法说明")}${n("log","history","本局记录")}${ne("discussion",pe("chat"),"tool mobile-chat",!1,'aria-label="查看聊天"')}</nav>
    </header>
    <main class="table-layout">
      <div class="play-surface"><div class="scenery" aria-hidden="true"></div><div id="game-area"></div></div>
      <aside class="sidebar">
        <div id="personal"></div>
        <button class="chat-shade" data-act="dismiss-chat" tabindex="-1" aria-label="回到牌桌"></button>
        <section class="conversation" aria-label="同桌聊天" tabindex="-1"><header><strong>${pe("chat",18)} 同桌聊天</strong><small id="roster"></small>${va("dismiss-chat","close","收起聊天")}</header>
          <button class="chat-context" type="button" data-act="dismiss-chat" hidden></button>
          <div id="messages" tabindex="0" role="log" aria-label="桌友消息"></div>
          <form id="talk"><input name="message" maxlength="100" placeholder="说点什么…" autocomplete="off" aria-label="聊天消息">
          <button aria-label="发送消息">${pe("send",18)}</button></form>
        </section>
        <button class="chat-preview" data-act="discussion"></button>
      </aside>
    </main>
  </div>`}function ow(e,t){let i=e.room.players.find(r=>r.id===t.playerId);return i?`<div class="message">${Ti(i.avatar)}<div><small><em>${e.room.players.indexOf(i)+1}</em> ${Ne(i.nickname)}${i.id===e.me?" · 我":i.bot?" · 虚拟桌友":""}</small><p>${Ne(t.text)}</p></div></div>`:""}function _2(e,t,i,r){let{messages:n,room:{players:a}}=e,s=n.at(-1),o=s?.id||0,l=s?a.map(x=>x.id+(x.bot?"*":"")).join("/"):"";if(t.lastMessage===o&&t.roster===l)return;let c=o>(t.lastMessage||0),h=t.scrollHeight-t.scrollTop-t.clientHeight<65,d=t.scrollTop;t.innerHTML=s?n.map(x=>ow(e,x)).join(""):'<div class="silence">'+pe("chat",30)+"<p>这里还很安静</p><small>消息仅本桌可见。</small></div>",t.scrollTop=h||c&&s.playerId===e.me?t.scrollHeight:d;let p=a.find(x=>x.id===s?.playerId);i.innerHTML=pe("chat",17)+"<span>"+(p?a.indexOf(p)+1+" 号 "+Ne(p.nickname)+"　"+Ne(s.text):"同桌聊天")+"</span>"+pe("right",16),t.lastMessage!==o&&i.classList.toggle("unread",c&&s.playerId!==e.me&&!r),t.lastMessage=o,t.roster=l}function Qc(e){let t=e.room.game,i=t.gameType==="avalon"?t.missionResults.map(r=>r.success?"win":"loss"):[];return{winner:wi[t.winner]+"胜利",trace:i,score:t.gameType==="avalon"?`任务 ${t.successCount} 成 ${t.failCount} 败`:t.gameType==="cipher"?`共 ${t.turn} 回合`:`共 ${t.round} 轮`}}function lw(e){return e.wordReveal?(e.lastVote?.eliminatedAlignment==="undercover"?"抓到卧底 · ":e.lastVote?.eliminatedAlignment==="civilian"?"未抓到卧底 · ":"")+"平民词「"+e.wordReveal.civilianWord+"」　卧底词「"+e.wordReveal.undercoverWord+"」":e.gameType!=="avalon"?e.winReason:e.failCount>=3?"三次远征失败，邪恶阵营获胜。":e.assassinationEarly?e.winner==="evil"?"刺客提前认出梅林，邪恶阵营获胜。":"刺客提前出手猜错了人，好人阵营获胜。":e.successCount>=3?e.winner==="evil"?"三次远征成功，刺客最终认出梅林，邪恶阵营翻盘。":"三次远征成功，刺客没能认出梅林。":e.winReason}function cw(e){if(!_n(e).isHost)return"<small>等待房主开始下一局</small>";let t=e.room.players.length,i=e.room.settings.gameType,r=Object.entries(It).filter(([s])=>s!==i).map(([,s])=>s);if(r.some(s=>t>=s.min&&t<=s.max))return ne("switch",pe("shuffle",16)+"换个游戏","inline");let n=Math.min(...r.map(s=>s.min)),a=Math.max(...r.map(s=>s.max));return'<small class="switch-limit">'+(t<n?"其他游戏至少需要 "+n+" 人。":"其他游戏最多支持 "+a+" 人。")+"可返回大厅调整人数。</small>"}function uw(e){let t=e.room.game,{winner:i,score:r}=Qc(e),n=t.roleReveals.find(o=>o.playerId===e.me),a=n?(n.alignment===t.winner?"你赢了":"本局落败")+" · "+(n.role||wi[n.alignment]):"",s=lw(t);return`<section class="finish">
    <div class="laurels">
      <div class="verdict"><span class="genre">${r}</span><h2>${i}</h2><span class="personal">${Ne(a)}</span></div>
    </div>
    <div class="epilogue"><p>${Ne(s)}</p></div>
    ${$c(t)}
    <small class="cast-tip">${t.gameType==="undercover"?"点玩家":"点角色"}查看回顾 ${pe("right",14)}</small>
    <div class="cast" data-total="${t.roleReveals.length}">${t.roleReveals.map((o,l)=>{let c=e.room.players.find(p=>p.id===o.playerId),h=o.alignment===t.winner?'<i class="medal" aria-label="获胜">'+pe("crown",14)+"</i>":"",d=c.id===e.me?"我":Ne(c.nickname);return ne("curtain",a2(t.gameType,o,l,c.avatar)+h+"<b>"+d+"</b><small>"+Ne(o.role||wi[o.alignment])+"</small>","cast-seat "+(o.alignment===t.winner?"won":"")+(c.id===e.me?" human":""),!1,`data-i="${l}" style="--rank:${l}" aria-label="查看${l+1}号 ${Ne(c.nickname)} ${Ne(o.role||wi[o.alignment])} ${h?"获胜 ":""}的个人回顾"`)}).join("")}</div>
    <div class="actions">${ir("home","返回大厅","secondary")}${_n(e).isHost?ir("rematch",pe("replay",17)+"再来一局"):""}</div>
    ${cw(e)}
  </section>`}function y2(e,t){let i=e.room.game,r=e.room.players.findIndex(o=>o.id===t);if(r<0||!i||e.room.status!=="playing")return"";let n=e.room.players[r],a=[];if(e.room.settings.gameType==="avalon")i.captainId===t&&a.push("本轮队长"),i.selectedIds?.includes(t)&&a.push("本轮队员");else if(i.currentSpeakerId===t&&a.push("发言中"),i.aliveIds&&!i.aliveIds.includes(t)){let o=i.eliminated?.find(l=>l.playerId===t);a.push(o?"第 "+o.round+" 轮出局 · "+wi[o.alignment]:"已出局")}a.length||a.push("在场");let s=e.messages.filter(o=>o.playerId===t).at(-1);return`<div class="sheet public-guest ${e.room.settings.gameType}">
    <div class="minor-heading">${pe("people",15)} 公开棋子 · ${r+1} 号</div>
    <div class="guest-object">${Ei(hi(n.avatar).model,"spin",-.33)}</div>
    <h2 id="dialog-title">${Ne(n.nickname)}</h2>
    <p>${a.join(" · ")}${n.bot?" · 虚拟桌友":""}</p>
    ${s?`<blockquote>“${Ne(s.text)}”</blockquote>`:""}
    ${ne("close","回到桌面","secondary")}</div>`}var gt,Ls=!0,yn="lobby",ba,b2=!1,S2={lobby:[293.66,440,587.33],avalon:[196,293.66,392,493.88,587.33],undercover:[220,329.63,440,523.25,659.26],cipher:[164.81,246.94,329.63,392,493.88]},M2={select:[1,2],open:[0,1,2],phase:[1,3],duel:[2,0,2,0],done:[0,1,2,3,4],send:[3],cancel:[2,0],crest:[1,3,4],dim:[1,0],rescue:[4,2,3]};function bn(e,t,i,r,n,a="sine",s=.009){let o=gt.createOscillator(),l=gt.createGain();o.type=a,o.frequency.setValueAtTime(e,t),l.gain.setValueAtTime(1e-5,t),l.gain.exponentialRampToValueAtTime(r,t+s),l.gain.exponentialRampToValueAtTime(1e-5,t+i),o.connect(l).connect(n),o.start(t),o.stop(t+i+.05)}var eu;function hw(e){if(!gt||!["open","select","duel","done","rescue","crest","dim"].includes(e))return;if(!eu){eu=gt.createBuffer(1,Math.ceil(gt.sampleRate*.32),gt.sampleRate);let o=eu.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1}let t=e==="open",i=gt.createBufferSource(),r=gt.createBiquadFilter(),n=gt.createGain(),a=gt.currentTime;i.buffer=eu,r.type="bandpass",r.Q.value=.84,r.frequency.setValueAtTime(t?730:1680,a),r.frequency.exponentialRampToValueAtTime(t?4200:320,a+(t?.14:.06)),n.gain.setValueAtTime(1e-4,a),n.gain.exponentialRampToValueAtTime(t?.035:.018,a+(t?.055:.006)),n.gain.exponentialRampToValueAtTime(1e-4,a+(t?.25:.115)),i.connect(r).connect(n).connect(gt.destination),i.start(a),i.stop(a+.31);let s=e==="dim"?.79:e==="duel"?.65:1;bn(340*s,a+.025,.12,.014,gt.destination,"triangle",.002),bn(207*s,a+.05,.16,.019,gt.destination,"sine",.002)}function Tf(){if(!ba)return;let{bus:e,room:t,loop:i,clock:r}=ba;ba=null,clearInterval(r);let n=gt.currentTime;e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(1e-5,n,.055),t.stop(n+.24),i.stop(n+.24),setTimeout(()=>e.disconnect(),500)}function dw(){if(!gt||Ls||document.hidden||ba||yn==="lobby")return;let e=gt.createGain(),t=gt.currentTime;e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(.6,t+1),e.connect(gt.destination);let i=S2[yn],r=gt.createBuffer(1,2*gt.sampleRate,gt.sampleRate),n=r.getChannelData(0),a=0;for(let d=0;d<n.length;d++)a=.985*a+.015*(Math.random()*2-1),n[d]=(yn==="cipher"?a+.13*(Math.random()-.5):a)*.085;let s=gt.createBufferSource();s.buffer=r,s.loop=!0,s.connect(e),s.start();let o=gt.createOscillator(),l=gt.createGain();o.frequency.value=i[0]/2,l.gain.value=.011,o.connect(l).connect(e),o.start();let c=0;function h(){let d=gt.currentTime,p=i[[0,1,3,1,2,4][c++%6]];bn(p,d,5,.013,e,"sine",1),bn(p*1.5,d+.18,4,.008,e,"sine",.6),yn==="undercover"&&bn(p*2,d+1.1,2.8,.009,e,"sine",.18)}h(),ba={room:s,loop:o,bus:e,clock:setInterval(h,4800)}}function tu(){if(!(Ls||document.hidden))try{if(!gt&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;gt||=new AudioContext,gt.state==="suspended"&&gt.resume().catch(()=>{}),dw()}catch{}}function Ef(e){Ls=!e,b2||(b2=!0,document.addEventListener("visibilitychange",()=>{document.hidden?(Tf(),gt?.suspend().catch(()=>{})):gt&&tu()}),document.addEventListener("pointerdown",()=>{(!gt||gt.state==="suspended")&&tu()},{passive:!0})),Ls&&(Tf(),gt?.suspend().catch(()=>{}))}function Bo(e){yn!==e&&Tf(),yn=e,document.body.dataset.world=e,gt&&tu()}function w2(){if(!gt||Ls||document.hidden||yn!=="cipher"||!ba)return;let e=gt.currentTime;for(let t of[48,63,81,104])bn(t,e+Math.random()*.09,1.46,.043,ba.bus,"sine",.09)}function zt(e="select"){if(Ls||document.hidden||(tu(),!gt))return;let t=S2[yn],i=gt.currentTime;if(e==="step"||e==="land"){let r=e==="step";bn(t[r?0:2]*1.2,i,r?.18:.32,r?.03:.015,gt.destination,"sine");return}hw(e);for(let[r,n]of(M2[e]||M2.select).entries()){let a=t[n%t.length]*(e==="duel"?.5:1.4),s=i+r*(e==="done"?.105:.063);bn(a,s,.58,.035,gt.destination,yn==="avalon"?"triangle":"sine"),bn(a*2,s,.23,.006,gt.destination)}}function T2(e){let t=e.getContext("2d"),i=matchMedia("(prefers-reduced-motion: reduce)"),r=Cc(),n,a=[],s=0,o=0;function l(){e.width=innerWidth,e.height=innerHeight,n=Array.from({length:Math.min(80,Math.ceil(innerWidth/17))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,t:Math.random()*8,v:Math.random()+.3})),d()}function c(p){if(s=0,document.hidden||i.matches||(s=requestAnimationFrame(c),o&&p-o<(a.length?24:40)))return;let x=Math.min(o?(p-o)/1e3:.016,.12),v=r.advance(p);o=p,t.clearRect(0,0,innerWidth,innerHeight);let m=document.body.dataset.world,g=m==="cipher";t.fillStyle=m==="undercover"?"#93ffef":m==="avalon"?"#ffbb55":"#ffda87";for(let u of n){if(g){if(u.y+=x*200*u.v,u.y>innerHeight&&(u.y-=innerHeight),u.y>=.54*innerHeight)continue;t.globalAlpha=(.07+.05*u.v)*Er(Math.min(u.y,.54*innerHeight-u.y),30),t.fillRect(u.x,u.y,.8,8*u.v);continue}u.y-=x*u.v*(m==="avalon"?15:8),u.x+=x*Math.sin(v*6e-4+u.t)*7,u.y<0&&(u.y+=innerHeight),t.globalAlpha=(.21+.18*Math.sin(u.t+v*.001*u.v))*Er(Math.min(u.y,innerHeight-u.y),27),t.fillRect(u.x,u.y,1.3*u.v,(m==="avalon"?2.2:1.3)*u.v)}a=a.filter(u=>u.life>0);for(let u of a)u.x+=u.vx*x,u.y+=u.vy*x,u.vy+=250*x,u.life-=x,t.globalAlpha=Math.max(0,u.life),t.fillStyle=u.color,t.fillRect(u.x,u.y,u.r,u.r)}function h(){document.hidden||i.matches||s||(s=requestAnimationFrame(c))}function d(){cancelAnimationFrame(s),s=o=0,r.pause(),a=[],t.clearRect(0,0,innerWidth,innerHeight),h()}return document.addEventListener("pointerdown",h,{passive:!0}),document.addEventListener("keydown",h),window.addEventListener("focus",h),window.addEventListener("resize",l),document.addEventListener("visibilitychange",d),i.addEventListener?.("change",d),l(),(p,x,v=16)=>{if(!(document.hidden||i.matches)){h(),a.length>144&&(a=a.slice(-144));for(let m=0;m<v;m++){let g=Math.random()*2*Math.PI,u=(30+Math.random()*110)*(v>30?2:1);a.push({x:p,y:x,vx:Math.cos(g)*u,vy:Math.sin(g)*u-80,life:.5+Math.random()*.45,r:1+Math.random()*2.5,color:["#ffe7a6","#d7f4dc","#eba759"][m%3]})}}}}var Af=[["勒索信","Blackmail","换牌","选自己以外的两名在场玩家，各取一张底牌对调，保留原有的明暗状态。重新判断阵营，集齐两张首领牌者立即独赢。"],["咖啡","Coffee","顺序","在别人的回合使用。该回合结束后由你接手，再从你这里按当前方向继续。"],["除颤器","Defibrillator","救援","让已经出局的普通角色重返桌面。首领出局时对局已结束。"],["证物袋","Evidence Bag","转交","选一张别人手中的装备，交给另一位桌友，不能交给自己。超出上限时由接收人先弃到上限，不能先用一张来免弃。"],["闪光弹","Flashbang","洗牌","选一位玩家，由这位玩家混排自己的三张底牌并重新摆放。旧位置的查验笔记不再可靠。"],["警犬组","K-9 Unit","枪牌","让一个持有枪牌的席位交回该标记。"],["金属探测器","Metal Detector","调查","按顺序分别调查每个持有枪牌的席位，各查一张暗牌。"],["栽赃证据","Planted Evidence","变节","指定一人，也可以选自己。此人所有普通底牌的阵营反向解读，持续至终局，首领牌不变。"],["测谎仪","Polygraph","调查","你先逐张私查对方的全部暗牌，然后对方同样查看你的全部暗牌。"],["审查报告","Report Audit","公开","每个还有暗牌的玩家各自选一张公开。此牌见于第一、二版。"],["禁制令","Restraining Order","开枪","有人开枪时使用。持枪者必须改指另一名合法目标，并继续执行开枪行动。只剩两人时无法改指。"],["烟雾弹","Smoke Grenade","顺序","反转之后的轮转方向。"],["监控摄像机","Surveillance Camera","调查","有人完成调查时立即使用，公开刚被查过的那张底牌。"],["电击器","Taser","枪牌","限自己回合且没有枪牌时。把别人的枪牌移到自己面前，本回合不能开枪。"],["吐真剂","Truth Serum","公开","指定一位玩家，由那位玩家自己选一张暗牌公开。"],["窃听器","Wiretap","调查","选两名不同玩家，各自查验一张暗牌，结果只有你知道。"]],A2=[["逸马 · 2016 中文玩法","https://gameurlife.pixnet.net/blog/posts/10326772276"],["2Plus · 中文版配件","https://2plus.com.tw/product/q096-good-cop-bad-cop/"],["发行方 · 逐牌检索","https://pullthepingames.com/CardSearch?Game=GoodCopBadCop"],["设计者 · 版本差异","https://forum.boardgamearena.com/viewtopic.php?p=145544"]];function C2(e){return"https://pullthepingames.com/CardSearch/ComponentDetails?id=GoodCopBadCop_"+e.replace(/[^A-Za-z0-9]/g,"")}var Cf={"Report Audit":"第三、四版基础套牌没有这张装备。","Surveillance Camera":"第四版变为持续回查。这里按早期版本，只公开这一次调查的牌。","Truth Serum":"第四版改为由出牌者挑选具体牌位。早期版由被指定的玩家选牌。"},fw=["勒索 交換 換牌","咖啡 順序 插隊","心臟除顫器 心脏除颤器 復活 复活","證物袋 移交 轉交","閃光彈 混洗","警犬 警犬隊 警犬組 收槍","金屬探測器 調查","栽贓證據 倒戈 變節","測謊儀 調查","審查報告 審核報告 公開","禁制令 轉向","煙霧彈 反轉 換方向","監視器 監控攝像機 监视器 監控鏡頭 攝影機 监控摄像头 調查 公開","電擊器 電擊槍 轉移","吐真劑 自白劑 自白剂 公開","竊聽器 調查"],E2=e=>e.normalize("NFKC").toLowerCase().replace(/[\s·-]/g,"");function R2(e){let t=E2(e);return Af.filter((i,r)=>E2([...i,fw[r]].join(" ")).includes(t))}function Rf(e){return{turn:1,actor:0,direction:1,coffee:null,count:e,players:Array.from({length:e},(t,i)=>({name:i+1+" 号",status:"active",to:null,up:[!1,!1,!1]}))}}var iu=e=>Math.ceil(e.count/2)-e.players.filter(t=>t.to!==null).length,rr=e=>e?.status!=="out";function I2(e,t,i,r){let n=JSON.parse(JSON.stringify(e)),a=n.players[i];if(!a)return e;let s=Number(r);switch(t){case"name":if(!String(r).trim())return e;a.name=Array.from(String(r).trim()).slice(0,10).join("");break;case"face":if(![0,1,2].includes(s))return e;a.up[s]=!a.up[s];break;case"to":if(s===-1)a.to=null;else if(rr(a)&&n.players[s]&&rr(n.players[s])&&s!==i&&(iu(n)>0||a.to!==null))a.to=s;else return e;break;case"state":if(!["out","hurt","active"].includes(r))return e;a.status=r,rr(a)&&!rr(n.players[n.actor])&&(n.actor=i),rr(a)||(n.coffee===i&&(n.coffee=null),a.to=null,n.players.forEach(o=>{o.to===i&&(o.to=null)}),n.actor===i&&(n.actor=L2(n),n.coffee=null));break;case"reverse":n.direction*=-1;break;case"coffee":if(!rr(a)||i===n.actor)return e;n.coffee=n.coffee===i?null:i;break;case"give":if(!rr(a))return e;n.actor=i,n.coffee=null;break;case"next":n.actor=L2(n),n.coffee=null,n.turn++;break;default:return e}return n}function L2(e){if(e.coffee!=null&&rr(e.players[e.coffee]))return e.coffee;for(let t=1;t<=e.count;t++){let i=(e.actor+e.direction*t+e.count)%e.count;if(rr(e.players[i]))return i}return e.actor}function Lf(e,t){let i=e.players[e.actor];return`<div class="parlor cipher manual">
    <header class="table-bar"><div>${va("exitManual","back","返回开桌")}<h1>无间风云</h1><span class="physical-tag">实体桌</span></div>
      <nav>${ne("library",pe("book",17)+"装备速查","inline")}</nav></header>
    <main class="surface-cloth">
      <div class="manual-info"><strong>第 ${e.turn} 回合</strong><span>枪牌余 ${iu(e)} / ${Math.ceil(e.count/2)}</span>
        ${ne("pf-reverse",pe("replay",16)+(e.direction===1?"顺时针":"逆时针"),"inline")}</div>
      <h2>${rr(i)?"轮到 "+Ne(i.name):"等待调整座位"}</h2>
      <p>${e.coffee!=null?"咖啡 · 下一位 "+Ne(e.players[e.coffee].name):"用实体牌发牌，点座位记录公开信息。"}</p>
      <div class="manual-cast">${e.players.map((r,n)=>ne("pf-edit",`
        <span class="manual-avatar">${Ei("guest"+n,"seat",-.15,r.status==="out"?"quiet":e.actor===n?"signal":"idle")}${r.name===n+1+" 号"?"":"<i>"+(n+1)+"</i>"}</span><b>${Ne(r.name)}</b><span class="strips">${r.up.map((a,s)=>`<i class="${a?"open":""}">${a?"明":"ABC"[s]}</i>`).join("")}</span>
        <small>${r.status==="out"?"出局":r.status==="hurt"?"受伤":"在场"}${r.to!==null?" · → "+(r.to+1)+" 号":""}</small>`,"manual-seat "+(n===e.actor?"current ":"")+(r.status==="out"?"out":""),!1,`data-i="${n}"`)).join("")}
      </div>
      <div class="actions">${ne("pf-undo",pe("back",16)+"撤销","secondary",!t)}
        ${ne("pf-next","下一位"+pe("arrow",17),"primary",!e.players.some(rr))}</div>
      ${ne("pf-reset","重新摆桌","inline")}
    </main></div>`}function If(e,t){let i=e.players[t];return`<div class="sheet cipher">
    <div class="minor-heading">实体桌 · ${t+1} 号位</div><h2 id="dialog-title">公开标记</h2>
    <form id="seat-name"><input class="field" name="nickname" value="${Ne(i.name)}" maxlength="10" aria-label="席位称呼" required><button type="submit" class="secondary">改名</button></form>
    <p class="row-title">状态</p><div class="manual-row">${["在场","受伤","出局"].map((r,n)=>{let a=["active","hurt","out"][n];return ne("pf-state",r,i.status===a?"chosen":"",!1,`data-value="${a}" aria-pressed="${i.status===a}"`)}).join("")}</div>
    <p class="row-title">已公开的底牌</p><div class="manual-row">${i.up.map((r,n)=>ne("pf-face","ABC"[n]+(r?" · 明":" · 暗"),r?"chosen":"",!1,`data-value="${n}" aria-pressed="${r}"`)).join("")}</div>
    ${rr(i)?`<p class="row-title">枪牌指向 · 剩余 ${iu(e)}</p><div class="manual-row">${e.players.map((r,n)=>n===t||!rr(r)?"":ne("pf-to",Ne(r.name),i.to===n?"chosen":"",i.to===null&&!iu(e),`data-value="${n}" aria-pressed="${i.to===n}"`)).join("")}${i.to!=null?ne("pf-to","归还","",!1,'data-value="-1"'):""}</div>
    ${e.actor!==t?ne("pf-coffee",e.coffee===t?"取消咖啡标记":"咖啡 · 下回合接手","secondary"):""}
    ${ne("pf-give","设为当前行动者","secondary",e.actor===t)}`:""}
    ${ne("close","完成","primary")}</div>`}function P2(){return`<div class="sheet library cipher">
    <div class="minor-heading">Good Cop Bad Cop · 实体桌参考</div>
    <h2 id="dialog-title">装备速查</h2>
    <p>早期基础版 16 张，按手中卡面和人数标识使用。雾港联机也有 16 种，牌表和时机不同。</p>
    <div class="catalog-filter"><input id="find-item" class="field" type="search" placeholder="搜牌名、用途或效果" autocomplete="off" aria-label="搜索实体装备">
    <div class="lookup-meta"><span>点牌名看用法</span><output id="match-count" for="find-item">16 / 16</output></div></div>
    <div class="equipment-index">${Af.map(([e,t,i,r])=>`
      <details data-item="${Ne(t)}"><summary><strong>${e}</strong><small>${t}</small><span>${i}</span>${pe("down",15)}</summary>
        <p>${r}</p>
        ${Cf[t]?'<p class="edition-note">'+Cf[t]+"</p>":""}
        <a class="issuer" href="${C2(t)}" target="_blank" rel="noreferrer noopener">查阅发行方说明 ${pe("right",14)}</a></details>`).join("")}
      <p class="no-hits" hidden>基础清单未找到匹配项，请核对版本或尝试英文名。</p>
    </div>
    <footer>资料来源 ${A2.map(([e,t])=>`<a href="${t}" target="_blank" rel="noreferrer noopener">${e}</a>`).join("")}</footer></div>`}function D2({canOpen:e,reveal:t,conceal:i,target:r=document,windowTarget:n=window}){let a=null,s=null,o=l=>{if(!a||l?.pointerId!=null&&a.pointer!==l.pointerId)return;let c=a;a=null,clearTimeout(c.delay),c.button.classList.remove("peeking"),c.open&&(s=c.button,i())};r.addEventListener("pointerdown",l=>{if(s=null,a){o();return}let c=l.target.closest("button.private-action");if(!c||!l.isPrimary||l.button!==0||c.disabled)return;let h=e();if(!h)return;let d={button:c,deal:h,pointer:l.pointerId,x:l.clientX,y:l.clientY,open:!1};a=d,c.classList.add("peeking"),d.delay=setTimeout(()=>{if(a!==d||!c.isConnected||e()!==h)return o();d.open=!0,t()},420)},!0),r.addEventListener("pointermove",l=>{a?.pointer===l.pointerId&&!a.open&&Math.hypot(l.clientX-a.x,l.clientY-a.y)>9&&o()},{capture:!0,passive:!0});for(let l of["pointerup","pointercancel"])r.addEventListener(l,o,!0);return r.addEventListener("visibilitychange",()=>{r.hidden&&o()}),n.addEventListener("pagehide",()=>o()),n.addEventListener("blur",()=>o()),r.documentElement.addEventListener("pointerleave",o),r.addEventListener("contextmenu",l=>{(a||l.target.closest("button.private-action"))&&l.preventDefault()}),r.addEventListener("click",l=>{s&&l.detail!==0&&(l.preventDefault(),l.stopImmediatePropagation()),s=null},!0),o}function U2({hide:e,hasDraft:t=()=>!1,timeout:i=3e4,target:r=document,win:n=window,channelFactory:a=s=>new BroadcastChannel(s)}){let s,o=!1,l=0,c=0,h=()=>{!o&&!t()||(d(),e())};function d(){o=!1,clearTimeout(l),l=0}function p(){clearTimeout(l),o&&(l=setTimeout(h,i))}function x(){if(r.hidden)return;let m=Date.now();if(!(m-c<280)){c=m;try{s?.postMessage("focus")}catch{}}}function v(){if(!s){try{s=a("roundtable-cover"),s.onmessage=m=>{m.data==="focus"&&h()}}catch{}x()}}return r.addEventListener("visibilitychange",()=>{r.hidden?h():x()}),r.addEventListener("pointerdown",()=>{p(),x()},{capture:!0,passive:!0}),r.addEventListener("keydown",()=>{p(),x()},!0),r.addEventListener("scroll",p,{capture:!0,passive:!0}),n.addEventListener("blur",h),n.addEventListener("focus",x),n.addEventListener("pagehide",()=>{h(),s?.close(),s=null}),n.addEventListener("pageshow",v),v(),{arm(){o||(o=!0,r.hidden?h():p())},disarm:d}}var pw=["任务卷轴","成功水晶","失败水晶","同意票","反对票","指向标记","装备箱","王冠","票箱","发言灯"],mw=["卷轴上的数字是这一轮需要的远征人数。","远征成功，桌上留下一枚青色水晶。","远征失败，桌上留下一枚红色水晶。","支持队长提出的队伍。同意票过半才通过。","不同意队伍时投出。票数平分也不会通过。","只记录公开指向。还没有提交的目标不会被别人看见。","雾港中每人保留一件装备。","终局揭晓胜负，点击任何角色可看个人回顾。","在卧底局中选出怀疑的对象，最高票并列则重投。","轮到你时，给出一句不直接说出词语的描述。"],Is=[{label:"棋子",theme:"avalon",items:Sr.map((e,t)=>["guest"+t,e,"棋子跟随头像，不透露你的身份。"])},{label:"王庭",theme:"avalon",items:Object.values(lr).map(e=>[e.key,e.name,e.goal])},{label:"面具",theme:"undercover",items:ua.map(([e],t)=>["mask"+t,e+"面具","三款游戏通用的玩家外观，与身份无关。"])},{label:"雾港",theme:"cipher",items:[["chief","探长","忠警首领。找出主谋，争取同伴信任。"],["boss","主谋","黑警首领。隐藏身份，找出探长。"],["officer","忠警","查出主谋，保护探长。"],["insider","黑警","保护主谋，让探长出局。"],["double","双面人","同时持有两张首领牌的玩家独自获胜。"]]},{label:"装备",theme:"cipher",items:Ss.map(({id:e,title:t,when:i,effect:r})=>[e,t,i+" · "+r])},{label:"任务",theme:"avalon",items:No.map((e,t)=>[e,pw[t],mw[t]])}];function gw(e,t,i,r){let n=lr[i];if(n)return{caption:n.signature,art:`<div class="folio-painting">${yf(n,r+"原画")}</div>
      <div class="binding">${bf(n)}</div>`};if(e===0||e===2){let a=e===0?Ti(t):n2(t);return{caption:e===0?f0[t]:ua[t][1],art:`<div class="folio-plate" role="img" aria-label="${r}原画">${a}</div>
        <div class="binding">${pe("star",21)}</div>`}}return null}function k2(e,t,i,r,n=!0){let a=Is[e],s=a.items,[o,l,c]=s[t],h=hs(e,t),d=lr[o],p=gw(e,t,o,l),x=!!p&&n,v=!!p||e===3,m=(g,u,y,f)=>ne("pickModel",y,f,!1,'data-i="'+g+'" aria-label="'+u+'"');return`<div class="collection chapter-${e} ${a.theme} ${v?"royal-archive":""} ${x?"compare":""}" data-token="${o}">
    <div class="cab-title">${pe("pawn",20)}模型馆 <small>${Is.reduce((g,u)=>g+u.items.length,0)} 件</small></div>
    <div class="cab-sections">${Is.map(({label:g},u)=>ne("section",g,"",!1,'data-i="'+u+'" aria-pressed="'+(u===e)+'"')).join("")}</div>
    ${p?`<div class="pair-mode">
      ${ne("compare","立体与原画","",!1,'data-i="1" aria-pressed="'+x+'"')}
      ${ne("compare","只看棋子","",!1,'data-i="0" aria-pressed="'+!x+'"')}</div>`:""}
    <div class="turntable">
      ${m((t+s.length-1)%s.length,"上一件",pe("back",18),"tool prev")}
      <div class="orb"></div>
      ${x?p.art:""}
      <div class="folio-figure">${Ei(o,"spin")}</div>
      ${m((t+1)%s.length,"下一件",pe("arrow",18),"tool next")}
    </div>
    <div class="cab-heading" aria-live="polite" aria-atomic="true">${d?`<span class="royal-team ${d.side}">${d.side==="good"?"好人":"邪恶"}</span>`:""}<h2 id="dialog-title">${l}</h2><small>${t+1} / ${s.length}</small></div>
    <p>${p?`<strong>${p.caption}</strong> <span>${c}</span>`:c}</p>
    <div class="cab-controls">
      ${r?"":ne("spinPiece",pe("pivot",18)+"<span>自动旋转</span>","inline",!1,'aria-pressed="false"')}
      ${ne("homePiece",pe("replay",17)+"回正","inline")}
      ${h>=0?ne("adopt",h===i?"已选用":"选作头像和棋子","inline adopt",h===i,'data-i="'+h+'"'):""}
    </div>
    <div class="drawers" aria-label="选择模型">${s.map(([g,u],y)=>ne("pickModel",'<img src="./art/pieces/'+g+'.webp" alt="">'+(v?"<span>"+(e===2?ua[y][0]:u)+"</span>":""),"model-chip",!1,'aria-label="'+u+'" title="'+u+'" data-i="'+y+'" aria-pressed="'+(y===t)+'"')).join("")}</div>
    <small class="cab-help">${x?"左侧原画 · 右侧可拖动旋转":"拖动模型旋转 · 左右切换"}</small>
  </div>`}function N2(e,t,i){let r=e?.game,n=r?.roleReveals?.[i];if(e?.status!=="settled"||!n)return"";let a=n.playerId,s=e.players.find(_=>_.id===a),o=e.settings.gameType,l=n.role||wi[n.alignment],c=r.winner===n.alignment,h=[],d="";if(o==="avalon"){let _=r.voteResults.filter(w=>w.teamIds.includes(a)),M=_.filter(w=>w.approved).length;r.voteResults.length&&h.push(_.length?"曾在 "+_.length+" 次提名中入选，其中 "+M+" 次通过。":"这局没有入选过参与投票的队伍。");let b=r.voteResults.flatMap(w=>w.choices||[]).filter(w=>w.playerId===a);b.length?h.push("公开投票中，同意 "+b.filter(w=>w.approved).length+" 次，反对 "+b.filter(w=>!w.approved).length+" 次。"):r.voteResults.length&&h.push("本局采用隐藏投票，只公布总票数。"),r.voteResults.length||h.push("本局在首次投票前结束。")}else if(o==="undercover"){let _=n.alignment==="undercover"?r.wordReveal.undercoverWord:r.wordReveal.civilianWord,M=r.eliminated.find(w=>w.playerId===a),b=r.voteResults.reduce((w,E)=>w+(E.tally.find(S=>S.playerId===a)?.count||0),0);h.push("暗号「"+_+"」 · "+(M?"第 "+M.round+" 轮出局":"留在了最后")+"。"),h.push("全局收到 "+b+" 票，含平票后的重投。")}else{d='<div class="file-row">'+r.seats.find(b=>b.id===a).face.map((b,w)=>ya(b,w,!0)).join("")+"</div>";let M=r.events.filter(b=>b.by===a||b.target===a).slice(-3);for(let b of M)h.push("第 "+b.turn+" 回合 · "+b.text);M.length||h.push("本局没有相关的公开行动记录。")}let p=t.filter(_=>_.playerId===a).at(-1),x=r.roleReveals.length,v=(_,M,b)=>ne("curtain",pe(b,19),"tool",!1,'aria-label="'+M+'" data-i="'+(i+_+x)%x+'"'),m=o==="avalon",g=m&&n.alignment==="evil",u=o==="undercover"?"":wi[n.alignment]+"阵营",y=m?u:`${i+1} 号 · ${Ne(s.nickname)}${u?" · "+u:""}`,f=`<div class="turn-page">${v(-1,"上一位","back")}
    ${m?`<b>${Ne(s.nickname)}</b>`:""}<span>${i+1} / ${x}</span>
    ${v(1,"下一位","arrow")}</div>`;return o==="undercover"?`<div class="sheet recap undercover word-recap">
      <div class="recap-person">${Ti(s.avatar)}<div><small>${y}</small><h2 id="dialog-title">${Ne(l)} · ${c?"获胜":"落败"}</h2></div></div>
      <div class="role-copy">${h.map(_=>"<p>"+Ne(_)+"</p>").join("")}${p?"<blockquote>“"+Ne(p.text)+"”</blockquote>":""}</div>
      ${f}${ne("close","回到结算","secondary")}
    </div>`:`<div class="sheet secret faceup recap ${o} ${c?"winner":""}${g?" enemy":""}" data-seat="${i}">
    <div class="role-window">
      ${Mf(o,n,i)}<div class="role-overlay"></div><span class="foil"></span>
      <span class="confidential">${pe(c?"crown":"book",15)}${c?"获胜":"个人回顾"}</span>
      <div class="role-live"><span class="affiliation">${y}</span>
        <h2 id="dialog-title">${Ne(l)}</h2></div>
    </div>
    ${m?f:""}
    <div class="role-copy">${d}${h.map(_=>"<p>"+Ne(_)+"</p>").join("")}
      ${p?"<blockquote>“"+Ne(p.text)+"”</blockquote>":""}</div>
    ${m?"":f}
    ${ne("close","回到结算","secondary")}
  </div>`}function Ps(e){let t=e?.game;if(!t||e.status!=="playing")return null;let i=e.settings.gameType;if(i==="avalon"){let n=Array.from({length:5},(a,s)=>{let o=t.missionResults[s];return o?o.success?"win":"loss":t.round===s+1?"active":"dark"});return{id:i,beads:n,caption:"远征记录 · 青灯成功，红灯失败，金灯是本轮。"}}if(i==="undercover"){let n=e.players.map(a=>t.aliveIds.includes(a.id)?t.phase==="speaking"&&t.currentSpeakerId===a.id?"active":"win":"dark");return{id:i,beads:n,caption:"每盏灯代表一个座位。金灯正在发言，暗灯已出局。"}}let r=Array.from({length:t.capacity},(n,a)=>a<t.supply?"active":"dark");return{id:i,beads:r,caption:"亮灯表示公池里剩余的枪牌。"}}function F2(e,t,i){let r=t.length,n=Math.min(.335,1.38/Math.max(r-1,1));e.save();for(let a=0;a<r;a++){let s=(a-(r-1)/2)*n,o=320+199*Math.sin(s),l=346+77*Math.cos(s),c=t[a],h={active:"#ffe19a",dark:"#2f2735",win:"#77ffdc",loss:"#ff5e54"}[c],d=c==="active";if(c!=="dark"){let x=d?31+5*Math.sin(i*2.1):22,v=e.createRadialGradient(o,l,0,o,l,x);v.addColorStop(0,h+"ee"),v.addColorStop(1,h+"00"),e.fillStyle=v,e.fillRect(o-x,l-x,x*2,x*2)}e.save(),e.translate(o,l),e.rotate(Math.PI*.25),e.fillStyle="#160e17",e.fillRect(-12,-12,24,24),e.lineWidth=1.5,e.strokeStyle=c==="dark"?"#998478":"#ffebbd",e.strokeRect(-12,-12,24,24),e.fillStyle=h;let p=d?9:7;e.fillRect(-p,-p,p*2,p*2),e.restore()}e.restore()}function Pf(e,t,i,r){e.beginPath(),e.arc(t,i,r,0,dt)}function Mn(e,t,i,r,n,a=.7){let s=e.createRadialGradient(t,i,0,t,i,r);s.addColorStop(0,n),s.addColorStop(.38,n+"80"),s.addColorStop(1,n+"00"),e.globalAlpha=a,e.fillStyle=s,e.fillRect(t-r,i-r,r*2,r*2),e.globalAlpha=1}function Df(e,t,i,r,n){e.fillStyle=n,e.beginPath(),e.moveTo(t,i-r),e.lineTo(t+r*.19,i-r*.17),e.lineTo(t+r*.83,i),e.lineTo(t+r*.18,i+r*.17),e.lineTo(t,i+r),e.lineTo(t-r*.17,i+r*.18),e.lineTo(t-r*.87,i),e.lineTo(t-r*.17,i-r*.15),e.closePath(),e.fill()}function O2(e,t){let i=Gn[t],{light:r,sky:n}=i,a=t==="avalon",s=t==="undercover",o=a?244:s?383:276,l=a?147:s?145:168,c=a?90:s?96:121;e.save(),Mn(e,oi/2,255,292,n,.38),Mn(e,o,l,183,n,.68),e.globalAlpha=1;let h=e.createLinearGradient(0,l-c,0,l+c);if(h.addColorStop(0,s?"#fff7dd":a?"#ffe690":"#ffb585"),h.addColorStop(.42,r),h.addColorStop(1,n),Pf(e,o,l,c),e.fillStyle=h,e.fill(),e.save(),e.clip(),a){Pf(e,o+14,l-11,c*.92);let p=e.createRadialGradient(o+14,l-16,0,o+10,l-8,c);p.addColorStop(0,"#2a2333"),p.addColorStop(.8,"#603326"),p.addColorStop(1,"#ba6d32"),e.fillStyle=p,e.fill()}else if(s){let p=On(385);for(let x=0;x<19;x++)e.fillStyle=x%2===0?"#1e9fa31a":"#fdf5c143",Pf(e,o+(p()-.5)*182,l+(p()-.5)*180,2+p()*27),e.fill()}else{e.fillStyle="#9d233568";for(let p=0;p<17;p++)e.fillRect(o-c,l-42+p*10,2*c,1+p*.38)}e.restore();for(let p=0;p<3;p++){e.beginPath();let x=c+9+p*(p===1?7:19);e.arc(o,l,x,-Math.PI*.99,-Math.PI*.08),e.strokeStyle=r+(p===0?"ca":"80"),e.setLineDash(p===2?[2,7]:[]),e.lineWidth=p===2?2:1,e.stroke()}e.setLineDash([]);let d=On(781);for(let p=0;p<68;p++){let x=d()*dt,v=136+d()*127,m=320+v*Math.cos(x),g=246+v*Math.sin(x)*.83;e.globalAlpha=.37+d()*.6,Df(e,m,g,p%9===0?6:d()*2.4,r)}e.globalAlpha=1,e.strokeStyle=r+"61",e.beginPath(),e.ellipse(320,373,260,95,0,0,dt),e.stroke(),e.setLineDash([4,9]),e.beginPath(),e.ellipse(320,373,269,100,0,0,dt),e.stroke(),e.restore()}function B2(e,t,i,r){if(!r)return;let n=t.id,a=Gn[n];e.save(),e.clearRect(0,0,oi,Hi),e.drawImage(r,0,0,oi,Hi),e.globalCompositeOperation="source-atop";let s=e.createLinearGradient(0,95,0,485);s.addColorStop(0,a.light+"18"),s.addColorStop(.47,a.dark+"18"),s.addColorStop(.82,"#14172530"),s.addColorStop(1,"#090b2155"),e.fillStyle=s,e.fillRect(0,0,oi,Hi);let o=e.createLinearGradient(60,280,570,280);o.addColorStop(0,a.sky+"1d"),o.addColorStop(.48,"#1d183000"),o.addColorStop(.85,"#05091b36"),o.addColorStop(1,a.light+"1e"),e.fillStyle=o,e.fillRect(0,0,oi,Hi),e.globalCompositeOperation="screen";for(let l of t.glows){let[c,h,d]=Cs(l.at,i);if(d<-10&&l.at[1]<145)continue;let p="#"+l.color.toString(16).padStart(6,"0");Mn(e,c,h,l.r*1.46,p,l.strength*.78)}Mn(e,178,235,146,a.sky,.14),Mn(e,336,440,90,a.light,.16),e.restore()}function vw(e,t,i,r){let[n,a]=Cs(t.at,i),s=t.length*1.17;e.save(),e.translate(n,a),e.beginPath();let o=l=>3.7*Math.sin(l*.73-r*4)*l/14+l*.43;for(let l=0;l<2;l++)for(let c=0;c<=14;c++){let h=l?14-c:c;e.lineTo(s*h/14,o(h)+(l?(1-h/17)*14:0))}e.closePath(),e.fillStyle=t.color,e.fill(),e.lineWidth=1,e.strokeStyle="#ffdc8f",e.stroke(),e.restore()}function xw(e,t,i,r){let[n,a,s]=Cs(t.at,i);if(s<-22||i[0]<.06)return;let o=-.46+Math.sin(r*.61)*.42;e.save(),e.translate(n,a),e.rotate(o),e.globalCompositeOperation="screen";let l=e.createLinearGradient(0,0,235,0);l.addColorStop(0,"#ffe2aadd"),l.addColorStop(.27,"#ffb38d59"),l.addColorStop(1,"#ff876900"),e.fillStyle=l,e.beginPath(),e.moveTo(0,-4),e.lineTo(232,-44),e.lineTo(232,46),e.lineTo(0,4),e.fill(),Mn(e,0,0,19,"#fff7d8",1),e.restore()}function _w(e,t,i,r,n){e.beginPath(),e.moveTo(t-r,i+n),e.quadraticCurveTo(t-r*.6,i-3,t,i),e.quadraticCurveTo(t+r*.45,i-3,t+r,i+n*.83),e.lineWidth=2,e.strokeStyle="#34242a",e.stroke()}var z2=(()=>{let e=On(5917);return Array.from({length:64},()=>[e(),e(),e()])})();function H2(e,t,i,r,n=0){let{light:a,sky:s}=Gn[t.id];e.save();for(let x of t.flags)vw(e,x,i,r);for(let x of t.accents)if(x.type==="beacon"&&xw(e,x,i,r),x.type==="birds")for(let v=0;v<x.count;v++){let m=(v*13+r*23)%390;e.globalAlpha=Er(Math.min(m,390-m),45),_w(e,119+m,131-v*8+20*Math.sin(m*.025+v*.22),5+v*.7,Math.sin(v+r*6)*4),e.globalAlpha=1}let o=t.id==="cipher",l=t.id==="undercover";for(let x=0;x<z2.length;x++){let[v,m,g]=z2[x],u=(m*414+(o?r*210*(.7+g):-r*(13+12*g))%414+414)%414,y=76+v*484+(o?-u*.093:Math.sin(m*29+r*.86)*18),f=Math.sin(u/414*Math.PI);e.globalAlpha=f*(.3+.55*g),o?(e.fillStyle="#ffcbb951",e.beginPath(),e.moveTo(y,u),e.lineTo(y+1.35,u-15*g),e.lineTo(y+1.5,u-10*g),e.fill()):l&&x%9===0?(Mn(e,y,u,18,"#ffb84c",f*.7),e.globalAlpha=f,e.fillStyle="#ffca73",e.fillRect(y-2.7,u-4,5.4,8)):Df(e,y,u,1.6+g*2.3,a)}e.globalAlpha=1;let c=r*.65,h=oi/2+227*Math.cos(c),d=Dc+227*i[3]*Math.sin(c),p=Er(Math.sin(c),.32);p>0&&(e.globalCompositeOperation="screen",Mn(e,h,d,31,s,.7*p),e.globalAlpha=p,Df(e,h,d,11,"#fffad9"),e.globalAlpha=1),n&&(e.globalCompositeOperation="screen",e.strokeStyle=a,e.globalAlpha=n*.79,e.lineWidth=2,e.beginPath(),e.ellipse(320,375,214+83*(1-n),86+36*(1-n),0,0,dt),e.stroke(),Mn(e,320,273,220,s,n*.38)),e.restore()}var ru=(e,t,i)=>Math.min(i,Math.max(t,e)),nu=(e=oi,t=Hi)=>{let i=document.createElement("canvas");return i.width=e,i.height=t,i};function V2(){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=new Map,i=new WeakMap,r=Rc(2250),n=[],a=1,s=0,o=0,l=!0,c,h,d,p,x=!1,v=!1,m=null,g=Vg(f,e),u=()=>document.hidden||!n.length;function y(){c=null;for(let I of t.values())I.key="";S()}function f(I,F,V,G){let J;if(c===void 0){c=null;try{c=Bg(nu(),y)}catch{c=null}}try{J=c?.(I,F,V,G)}catch{c=null}return J||(h||=Hg(nu(),.86),J=h(I,F,V,G)),J}function _(I){let F=Uc(I.yaw,I.pitch),V=f(I.model,F);B2(I.island.getContext("2d"),I.model,F,V),I.camera=F,I.key=I.yaw+"_"+I.pitch}function M(I,F=!1){let V=F?"cover-"+I:I;if(t.has(V))return t.get(V);let G=Gn[I],J={id:I,theme:G,model:Mc(I),key:"",sky:nu(),island:nu(),yaw:G.yaw,pitch:G.pitch,goal:G.yaw,target:G.pitch,rate:0,pulse:-2e3};return O2(J.sky.getContext("2d"),I),t.set(V,J),J}function b(I,F){let V=I.getBoundingClientRect(),G=Math.min(2,Math.max(devicePixelRatio||1,1.33)),J=ru(Math.ceil(Math.min(I.clientWidth||V.width,(I.clientHeight||V.height)*oi/Hi)*G),156,oi);I.width!==J&&(I.width=J,I.height=Math.round(Hi*J/oi)),F.ctx.setTransform(I.width/oi,0,0,I.height/Hi,0,0)}function w(I,F,V){let{state:G,canvas:J,ctx:_e}=I,ie=r.read()/1e3,$=d?.s!==G;v&&I.zoom&&$&&!e.matches&&(G.goal+=V*.28),$&&Math.abs(G.rate)>.008&&(G.goal+=G.rate*V,G.rate*=Math.exp(-5*V));let Q=G.goal-G.yaw,se=G.target-G.pitch,me=e.matches||!$?1:1-Math.exp(-13*V);G.yaw+=Math.abs(Q)<5e-4?Q:Q*me,G.pitch+=Math.abs(se)<5e-4?se:se*me,G.key!==G.yaw+"_"+G.pitch&&_(G),_e.clearRect(0,0,oi,Hi),_e.drawImage(G.sky,0,0),_e.drawImage(G.island,0,0);let K=Math.max(0,1-(F-G.pulse)/1e3);H2(_e,G.model,G.camera,e.matches?2.25:ie,e.matches?0:K),m?.id===G.id&&F2(_e,m.beads,e.matches?0:ie),J.classList.add("painted")}function E(I){if(s=0,u()){r.pause();return}let V=!!d||v||n.some(({state:$})=>Math.abs($.goal-$.yaw)>.002)?x?38:17:1e3/(x?16:30);if(!l&&I-o<V-2){s=requestAnimationFrame(E);return}let G=performance.now(),J=ru(o?(I-o)/1e3:.016,.001,.12);o=I,e.matches||r.advance(I);let _e=!1;for(let $ of n)if($.canvas.isConnected)try{w($,I,J),_e=!0}catch{$.canvas.classList.remove("painted")}l=!1;let ie=performance.now()-G;a=.87*a+.13*ie,a>15&&(x=!0),a<5&&(x=!1),!e.matches&&_e?s=requestAnimationFrame(E):r.pause()}function S(){!u()&&!s&&(s=requestAnimationFrame(E))}function T(){let I=document.querySelector("dialog[open]"),F=I||document;if(r.focus(!!I)&&(o=0,I))for(let{state:G,canvas:J}of n)G.goal=G.yaw,G.target=G.pitch,G.rate=0,J.classList.remove("held");g.sync(F,!!I);let V=Array.from(F.querySelectorAll("canvas[data-realm]")).filter(G=>G.getClientRects().length);V.some(G=>G.closest(".observatory"))||(v=!1),d&&!V.includes(d.canvas)&&(d=null),n=V.map(G=>{let J=i.get(G);return J||(J={canvas:G,state:M(G.dataset.realm,!!G.closest(".exhibit")),ctx:G.getContext("2d"),zoom:!!G.closest(".observatory")},i.set(G,J)),b(G,J),J}),l=!0,n.length?n.some(G=>!G.state.camera||!G.canvas.classList.contains("painted"))&&!document.hidden?(s&&cancelAnimationFrame(s),E(performance.now())):S():(cancelAnimationFrame(s),s=0,o=0,r.pause())}let C=I=>n.find(F=>F.zoom&&F.state.id===I)?.state||M(I);function R(I,F){let V=C(I);V.goal+=F,V.rate=0,V.pulse=performance.now(),l=!0,S()}function A(I){let F=C(I),V=Math.round((F.goal-F.theme.yaw)/(2*Math.PI));F.goal=F.theme.yaw+V*2*Math.PI,F.target=F.theme.pitch,F.rate=0,l=!0,S()}function L(I){return v=I&&!e.matches,S(),v}function D(I){let F=t.get(I);!F||e.matches||(F.pulse=performance.now(),S())}function k(I){if(!d||I.pointerId!==d.pointer)return;let{s:F,canvas:V,drag:G,velocity:J}=d;d=null,G&&I.type==="pointerup"&&(p={button:V.closest("button")||V,time:performance.now()},F.rate=e.matches?0:ru(J,-3.8,3.8)),V.classList.remove("held"),V.hasPointerCapture(I.pointerId)&&V.releasePointerCapture(I.pointerId),l=!0,S()}document.addEventListener("pointerdown",I=>{if(p=null,I.button!==0||!I.isPrimary||d)return;let F=I.target.closest("canvas[data-realm]"),V=i.get(F);if(!V)return;let G=V.state,J=F.getBoundingClientRect();d={canvas:F,s:G,pointer:I.pointerId,x:I.clientX,y:I.clientY,yaw:G.yaw,pitch:G.pitch,last:I.clientX,at:performance.now(),drag:!1,velocity:0,width:Math.max(100,J.width)},G.rate=0,G.goal=G.yaw,G.pulse=performance.now(),S()}),document.addEventListener("pointermove",I=>{let F=d;if(F&&I.pointerId===F.pointer){let V=I.clientX-F.x,G=I.clientY-F.y;if(!F.drag&&Math.abs(V)<6)return;if(!F.canvas.isConnected||!F.canvas.getClientRects().length){d=null;return}if(!F.drag){F.drag=!0;try{F.canvas.setPointerCapture(I.pointerId)}catch{d=null;return}F.canvas.classList.add("held")}let J=performance.now();F.velocity=(I.clientX-F.last)*4200/(F.width*Math.max(8,J-F.at)),F.last=I.clientX,F.at=J,F.s.goal=F.yaw+V*4.2/F.width,F.s.target=ru(F.pitch+G*.55/F.width,.18,.56),l=!0,S();return}},{passive:!0}),document.addEventListener("pointerup",k),document.addEventListener("pointercancel",k),document.addEventListener("lostpointercapture",k),document.addEventListener("click",I=>{p&&performance.now()-p.time<550&&p.button.contains(I.target)&&I.detail!==0&&(I.preventDefault(),I.stopImmediatePropagation()),p=null},!0),document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(s),s=o=0,r.pause(),d?.canvas.classList.remove("held"),d=null):T()}),e.addEventListener?.("change",()=>{e.matches&&(v=!1),T()}),window.addEventListener("resize",T,{passive:!0});function O(I){m=Ps(I)}return{sync:T,spin:R,reset:A,auto:L,pulse:D,score:O,pieces:g}}function G2(e,t){let i=e?.room.game,r=t?.room.game;if(!i||!r||i.gameId!==r.gameId||t.room.status!=="playing")return{};if(r.gameType==="avalon"&&r.missionResults.length>i.missionResults.length)return{seal:r.missionResults.length};if(r.gameType==="undercover"&&r.phase==="vote"&&r.ballot>1&&i.phase!=="vote")return{runoff:!0};if(i.phaseId!==r.phaseId||i.phase!==r.phase)return{};let n={vote:"voted",mission:"missionSubmitted",speech:"speechDone",speaking:"speechDone",discussion:"speechDone"}[r.phase];return n&&!e.privateView?.[n]&&t.privateView?.[n]?{received:!0}:{}}function $2(e,t,i){if(!e||!t||e.gameId!==t.gameId||t.phaseId===e.phaseId||t.seats?.find(a=>a.id===i)?.out)return"";let r=t.duel,n=e.duel;if(r)return!n||n.to!==r.to?"duel":"";if(t.phase==="keep"||t.phase==="disclose")return t.keeperId===i?"phase":"";if(t.phase==="discussion")return t.actorId===i?"send":"phase";if(t.phase==="turn"&&t.actorId===i&&(t.actorId!==e.actorId||e.phase==="brief"||n))return"phase";if(n){let a=t.events||[],s=a[a.length-1]?.code;return["vouch","witness","withdraw"].includes(s)?"rescue":"dim"}return t.phase==="aim"?t.actorId===i?"send":"":t.phase==="turn"&&(e.actorId!==t.actorId||e.phase==="discussion")&&e.actorId===i?"send":""}function Uf(e,t){return e==="inspect"||e==="gear"&&t?.item==="lens"?"find":e==="gear"&&t?.item==="polygraph"?"notes":e==="draw"?"equipment":e==="keep"?"kept":""}function W2(e,t,i){if(!t||!i||t.gameId!==i.gameId||t.phase===i.phase)return"";let r={selectTeam:"组队已确认",finishSpeech:"发言完毕",speechDone:"发言完毕",vote:"你已投票",mission:"任务牌已提交",showFile:"已公开底牌",lock:"档案已确认",keep:"装备已保留"}[e],n={speech:"开始讨论",vote:"开始投票",speaking:"下一位发言",vote_result:"查看投票结果",round_result:"查看揭晓",mission:"执行任务",mission_result:"查看任务结果",turn:"继续行动",aim:"确认指向",settlement:"查看结果"}[i.phase];return r&&n?r+" · "+n:""}function j2(e,t){return e.privateView.notes.find(i=>i.targetId===t.targetId&&i.slot===t.slot)}function q2(e,t){return!e?.hand||!t?.hand?!1:!!e.actions?.keep==!!t.actions?.keep&&!!e.actions?.gear==!!t.actions?.gear&&e.hand.length===t.hand.length&&e.hand.every((i,r)=>i.id===t.hand[r].id)}var yw={avalon:"王庭已点亮烽火，谁值得托付下一次远征？",undercover:"月色隐去面孔，只有言语会留下痕迹。",cipher:"灯塔扫过雾港。今晚，谁会替你作证？"};function Ho(e,t,i,r="",n=t,a=0){if(n)return`<div class="observatory scene-look ${e}" data-id="${e}">
    <h2 id="dialog-title">${It[e].name}${a?" · "+a+" 人":""}</h2>
    <div class="preview-port"><div class="scene-preview complete-board" data-ensemble="${e}"></div></div>
    <div class="preview-bar"><small>拖动空地调整视角</small>${ne("close",t?"回到桌面":"返回开桌设置","secondary")}</div>
  </div>`;let s=(o,l,c)=>ne("rotate",pe(l,19),"tool rotate-world",!1,'aria-label="'+o+'" data-dir="'+c+'"');return`<div class="observatory ${e}" data-id="${e}">
    ${t||a?`<div class="exhibit-tabs">${ne("showTable","对局场景","inline",!1,'aria-pressed="'+n+'"')}${ne("showIsland","场景模型","inline",!1,'aria-pressed="'+!n+'"')}</div>`:`<div class="small-type">${It[e].name}</div>`}
    <h2 id="dialog-title">${Gn[e].title}${n&&a?" · "+a+" 人桌":""}</h2>
    <div class="globe"><div class="plinth-shadow"></div>${Q1(e)}</div>
    <div class="orbit-controls">
    ${s("向左转动场景","back","-1")}
    ${i?"":ne("autoOrbit",pe("pivot",18)+"<span>自动旋转</span>","inline auto-orbit",!1,'aria-pressed="false"')}
    ${s("向右转动场景","arrow","1")}
    ${s("恢复默认视角","replay","0")}
    </div>
    <small>左右拖动或用方向键转动</small>
    <p class="${r?"legend":""}">${r||yw[e]}</p>
    ${ne("close",t?"回到桌面":"返回开桌设置","secondary")}
  </div>`}var X2=e=>Math.max(-1,Math.min(1,e));function Z2(e){let t,i,r=0,n=0,a=0,s=0,o=0,l=0,c=0,h=!1;function d(){if(t)for(let g of["--rx","--ry","--mx","--my","--gloss"])t.style.removeProperty(g);cancelAnimationFrame(i),i=0,s=o=l=c=n=a=0,t=null}function p(g){if(i=0,!t?.isConnected||document.hidden||e.matches)return d();let u=Math.max(.002,Math.min(.032,(g-r)/1e3));r=g;for(let y=0;y<2;y++){let f=u*.5;l+=(290*(n-s)-27*l)*f,c+=(290*(a-o)-27*c)*f,s+=l*f,o+=c*f}t.style.setProperty("--mx",50+50*s+"%"),t.style.setProperty("--my",50+50*o+"%"),t.style.setProperty("--rx",-o*4.2+"deg"),t.style.setProperty("--ry",s*6.4+"deg"),t.style.setProperty("--gloss",h?".9":"0"),Math.abs(s-n)+Math.abs(o-a)+Math.abs(l)+Math.abs(c)>.005?i=requestAnimationFrame(p):h||d()}function x(g,u,y){g&&g!==t&&(d(),t=g),t&&(h=!!g,n=u,a=y,i||(r=performance.now()-16,i=requestAnimationFrame(p)))}function v(g){if(e.matches||document.hidden||!g.isPrimary)return;let u=g.target.closest(".poster,.role-window,.card-back,.kit-list>div");if(u&&!u.querySelector(".miniature.held,.piece-mesh.held")){let y=u.getBoundingClientRect();x(u,X2(2*(g.clientX-y.left)/y.width-1),X2(2*(g.clientY-y.top)/y.height-1))}else h&&x(null,0,0)}function m(){h&&x(null,0,0)}return document.addEventListener("pointermove",v,{passive:!0}),document.addEventListener("pointerdown",v,{passive:!0}),document.addEventListener("pointerup",g=>{g.pointerType!=="mouse"&&m()}),document.documentElement.addEventListener("pointerleave",m),document.addEventListener("pointercancel",m),document.addEventListener("visibilitychange",d),e.addEventListener?.("change",d),d}var ht=e=>document.querySelector(e),Ie=ht("#panel"),$i=ht("#shell");function bw({target:e}){e?.classList?.contains("portrait-strip")&&e.naturalWidth>0&&(e.classList.add("ready"),e.parentElement?.classList.add("has-art"))}document.addEventListener("load",bw,!0);window.addEventListener("online",()=>{for(let e of document.querySelectorAll(".portrait-strip:not(.ready)"))e.complete&&!e.naturalWidth&&(e.src=e.src)});var Q2=location.pathname.replace(/invite-(avalon|undercover|cipher)\.html$/,""),ft=eg(ht('meta[name="roundtable-service"]')?.content,()=>localStorage),Ff=ft?"rt.wechat.":"rt.",nr=0,Cr=null,zs=null,Fs=0,Go=!1,Us=[null],$o=null,Mw=T2(ht("#dust")),xi=matchMedia("(prefers-reduced-motion: reduce)"),fr=V2(),ev=matchMedia("(max-width:860px)"),Wf=Z2(xi),Y2=0,Sn=null,au=null,zf=null,ks=mr("fixedView",!1),Yr=null,uu=0;function tv(){clearTimeout(uu),Yr&&(Yr=null,de?.room.status==="settled"&&Ui())}function jf(){Sn?.dispose(),Sn=null}function Sw(){let e=Ie.open&&Ie.querySelector(".scene-preview")||null;if(e!==zf&&(au?.dispose(),au=null,zf=e,e&&(au=Gd(e,{preview:!0}))),e&&Mt){let t=de?oc(de.room,de.me):N0(Mt.id,Mt.count,Pt.avatar);au.update(t,{still:xi.matches})}}function ww(){return Ie.open||document.body.classList.contains("chat-open")}function hu(e){let t=ht(".play-surface");if(!t)return;let i=de.room.status==="settled"&&!Yr;t.classList.toggle("result-page",i);let r=ht(".scene-camera");if(r){r.hidden=i;let o=ks||xi.matches,l=xi.matches?"已减少动态效果":o?"开启自动运镜":"固定视角";r.disabled=xi.matches,r.title=l,r.setAttribute("aria-label",l),r.setAttribute("aria-pressed",String(o))}if(i){jf(),(!Gi||!Gi.host.isConnected)&&Jr();return}let n=Yr?"result":Oo(de,it).type,a=!!it.mode||["team","vote","target"].includes(n),s=[...t.querySelectorAll(".scene-keys .seat")];Sn||(Sn=Gd(t.querySelector(".scenery"),{paused:ww,thunder:w2})),Sn.update(oc(de.room,de.me),{restore:e,still:xi.matches,lock:ks,aiming:a,chosen:F0(de.room,it,n),interactive:a?s.map((o,l)=>o.tagName==="BUTTON"&&!o.disabled?l:-1).filter(o=>o>=0):null}),(it.mode||it.early)&&Sn.overview?.()}var Gi=null;function qf(){let e=ht(".result-page")&&de?.room.status==="settled",t=e?ht(".parlor .world-stage"):$i.querySelector(".atlas-host");if(Gi&&Gi.host!==t&&(Gi.dispose(),Gi=null),!t)return;Gi||(Gi=Z1(t,()=>zt("land"),iv));let i=e?de.room.settings.gameType:Oe==="config"?Mt?.id:"",r=Ie.open&&(Oe!=="config"||!!e);!e&&!r&&t.classList.toggle("in-world",Oe==="config"),Gi.update({sky:t.dataset.sky,focus:i,result:!!e,avatar:Pt.avatar,still:xi.matches},r)}function iv(e){Oe!=="config"||Mt?.id!==e||!Ie.classList.contains("departing")||(clearTimeout(fu),Ie.classList.remove("departing"),Ie.contains(document.activeElement)||(Ie.querySelector("#dialog-title")||Ie.querySelector(".dismiss"))?.focus({preventScroll:!0}))}function Jr(){cancelAnimationFrame(Y2),Gi?.deferDraw(),Y2=requestAnimationFrame(()=>{qf(),Sn?.refresh();try{Sw()}catch{zf?.classList.add("unavailable")}try{fr.sync()}catch{document.body.classList.add("static-worlds")}})}function mr(e,t,i="localStorage"){try{return JSON.parse(window[i].getItem(Ff+e))??t}catch{return t}}function pi(e,t,i="localStorage"){try{t===null?window[i].removeItem(Ff+e):window[i].setItem(Ff+e,JSON.stringify(t))}catch{}}function Tw(){return[...crypto.getRandomValues(new Uint8Array(20))].map(e=>e.toString(16).padStart(2,"0")).join("")}function Ew(){if(!ft)return{nickname:"赤狐",avatar:0};try{for(let e of["seat","preset","paper-open"])sessionStorage.removeItem("rt.night."+e);if(!ft.exists()){let e=JSON.parse(localStorage.getItem("rt.night.profile")||"null");if(typeof e?.nickname=="string"&&e.nickname.trim()&&Number.isInteger(e.avatar)&&cr[e.avatar])return{nickname:Array.from(e.nickname.trim()).slice(0,10).join(""),avatar:e.avatar}}}catch{}return Ac()}var Pt=mr("profile",Ew());ft&&ft.exists()&&(nr=mr("revision",0));var $r=mr("sound",!1),de=null,Mt=null,Ns=null,Oe="",qo="",du="",Kr=null,K2,Of,Vo,fi=mr("seat",null,"sessionStorage"),it={},Bf,kf=!1,Wo=0,Ar=0,Wn="012",Wr=null,$t=null,jr=[],su=0,lu,Ma,Sa,rv=0,ou=null,fu,cu="",Ds=0,Zr=0,wa=0,nv=!0,pu="";Ef($r);var Os=U2({hide:Aw,hasDraft:()=>de?.room.status==="playing"&&Hc(it)});function Aw(){if(Hc(it)&&ht("#game-area")?.contains(document.activeElement)&&document.activeElement.blur(),["archive","restoreBook","confirmBook","eraseBook"].includes(Oe)){zs=null,Nt();return}let e=Oe==="revealed";Vf(),Oe&&["move","notes","find","equipment","assassinate","peek"].includes(Oe)&&Nt(),Wn="012",Wr=null,e&&de?.room.status==="playing"&&Ye("private",tr(de,!1)),de?.room.status==="playing"&&Hc(it)&&(En(),Ui())}function Wt(e){clearTimeout(K2);let t=ht("#alerts");t.replaceChildren(),Ie.querySelector(".local-alert")?.remove();let i=Ie.open?document.createElement("div"):t;Ie.open&&(i.className="local-alert",i.role="status",Ie.append(i)),i.textContent=e,K2=setTimeout(()=>{i===t?i.replaceChildren():i.remove()},de&&e.includes(" · ")?1500:3100)}function Nt(){clearTimeout(fu),Sa=null,zs=null,Os.disarm(),Oe==="move"&&de&&(En(),Ui()),Oe="",Ma=null,Ie.close(),Ie.replaceChildren(),Wf(),Jr(),Of?.isConnected&&Of.focus({preventScroll:!0})}function qr(e=0,t=0){if(!Is[e]?.items[t]||de||$t)return;Zr=e,wa=t,fr.pieces.auto(!1),Ye("models",k2(Zr,wa,Pt.avatar,xi.matches,nv));let i=Ie.querySelector(".model-chip[aria-pressed=true]");if(i){let r=i.parentElement;r.scrollLeft=i.offsetLeft-r.offsetLeft-(r.clientWidth-i.clientWidth)/2}}function Ye(e,t,i=!1){Sa=null,document.body.classList.contains("chat-open")&&wn(!1),Ie.open||(Of=document.activeElement);let r=(Ie.querySelector(".setup-scroll")||Ie).scrollTop,n=e==="config"&&!Ie.open&&!xi.matches&&Gi&&Gi.host===$i.querySelector(".atlas-host")&&Gi.host.dataset.surface!=="unavailable",a=Oe===e,s=a?document.activeElement:null,o=s?.dataset?.act,l=a&&e==="revealed"&&Ie.querySelector(".role-window"),c=a&&(e==="revealed"||e==="curtain")&&!!Ie.querySelector(".role-window.original");Oe==="config"&&e!=="config"&&Mt&&(Mt.expanded=!!Ie.querySelector("details")?.open),e!=="confirmBook"&&(zs=null),Oe=e,Ie.className=i?"wide":"",clearTimeout(fu),n&&(Ie.classList.add("departing"),fu=setTimeout(iv,1500,Mt.id)),Ie.dataset.kind=e;let h=de?.room.game?.duel&&e!=="leave",d=h?'<div class="duel-watch">'+pe("clock",15)+'开枪结算还剩 <strong data-side-clock role="timer"></strong></div>':"";Ie.innerHTML=ne("close",pe("close",20),"tool dismiss",!1,'aria-label="关闭"')+d+t;let p=l&&Ie.querySelector(".role-window");if(p&&l.querySelector("[data-piece]")?.dataset.piece===p.querySelector("[data-piece]")?.dataset.piece&&l.querySelector(".role-live")?.textContent===p.querySelector(".role-live")?.textContent)p.replaceWith(l),l.parentElement.classList.add("updated");else if(c){let v=Ie.querySelector(".print-toggle");v&&av(v,!0)}h&&cv(),Ie.open||Ie.showModal();let x=Ie.querySelector(".setup-scroll")||Ie;if(x.scrollTop=a?r:0,Wf(),Jr(),a){if(o){let m=[...Ie.querySelectorAll("button[data-act]:not(:disabled)")].find(u=>u.dataset.act===o&&u.dataset.i===s.dataset.i&&u.dataset.id===s.dataset.id&&u.dataset.dir===s.dataset.dir&&u.dataset.key===s.dataset.key&&u.dataset.value===s.dataset.value),g=m;if(e==="models"&&o==="pickModel"){let u=s.classList.contains("model-chip")?".model-chip[aria-pressed=true]":s.classList.contains("next")?".tool.next":".tool.prev";g=Ie.querySelector(u)||m}g?.focus({preventScroll:!0})}}else{let v=e==="join"&&Ie.querySelector("input:not([type=checkbox])")||Ie.querySelector("#dialog-title")||Ie.querySelector(".dismiss");v?.matches("h2,strong")&&(v.tabIndex=-1),v?.focus({preventScroll:!0})}["revealed","move","notes","find","equipment","assassinate","peek","restoreBook","confirmBook","eraseBook"].includes(e)?Os.arm():Os.disarm()}function av(e,t){e.closest(".role-window").classList.toggle("original",t),e.setAttribute("aria-pressed",String(t)),e.setAttribute("aria-label",t?"查看立体棋子":"查看原画"),e.innerHTML=pe(t?"cube":"photo",15)+"<span>"+(t?"立体":"原画")+"</span>"}function Xf(){if(!(Oe==="config"&&Kr?.op==="create")){if(Oe==="resumePrompt"){Nt(),Hs();return}if(["restoreBook","confirmBook","bookOptions","eraseBook"].includes(Oe))return ov();if(Oe==="models"&&pu==="config"&&Mt&&!de){pu="",Ye("config",vn(Mt,Pt),!0),Ie.querySelector("[data-act=browse]")?.focus({preventScroll:!0});return}if(Oe==="world"&&!de)return Ye("config",vn(Mt,Pt),!0);if(Oe==="library"&&du==="guide")return Hf("cipher",qo);if(Oe==="library"&&du==="config"||Oe==="guide"&&qo==="config")return Ye("config",vn(Mt,Pt),!0);Nt()}}Ie.addEventListener("cancel",e=>{e.preventDefault(),Xf()});Ie.addEventListener("click",e=>{if(e.target!==Ie)return;let t=Ie.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&Xf()});function Tn(){pr=!1,Yr=null,clearTimeout(uu),jf(),Ar++,clearTimeout(Bf),de=null,fi=null,it={},Wo=0,Cr=null,clearInterval(lu),cu="",Bo("lobby"),fr.score(null),pi("seat",null,"sessionStorage"),pi("preset",null,"sessionStorage"),Nt(),document.title="圆桌密令 · 游戏大厅",document.body.classList.remove("chat-open"),ht("#connection").textContent="",Hs()}var Bs=Y1(e=>{let t=$i.querySelector(".atlas-host");if(!t||de||$t){Bs.stop();return}let i=$i.querySelector(".welcome h1");i&&i.textContent!==e.title&&(i.textContent=e.title),t.dataset.sky!==e.id&&(t.dataset.sky=e.id),Jr()});function Xo(){!document.hidden&&$i.querySelector(".atlas-host")?Bs.start():Bs.stop()}window.addEventListener("pageshow",Xo);window.addEventListener("pagehide",Bs.stop);window.addEventListener("online",Xo);document.addEventListener("visibilitychange",Xo);function Hs(){let e=ft?{active:Cr,linked:nr>0}:null;if($g($i,Pt,e))return Xo();Wf(),$i.innerHTML=Wg(Pt,e,Do()),Xo(),Jr()}function Vs(e){Pt={nickname:e.nickname,avatar:e.avatar},nr=e.revision||0,pi("profile",Pt),ft&&pi("revision",nr)}async function mu(){if(!ft?.exists())return;let e=++Fs;try{let t=await Gs({op:"book"});if(e!==Fs||de||$t||fi)return;t.profile?Vs(t.profile):nr&&(ft.forget(),Vs(Ac()),Wt("原存档已失效，请重新保存名片。")),Cr=t.active,(!Ie.open||Cr)&&Hs()}catch{e===Fs&&Wt("云存档暂时无法连接，网络恢复后会重试。")}}async function Zf(e){if(!ft){Vs(e);return}if(nr&&Pt.nickname===e.nickname&&Pt.avatar===e.avatar)return;++Fs;let t=await Gs({op:"save",nickname:e.nickname,avatar:e.avatar,revision:nr});Vs(t.profile)}function sv(){Ns={...Pt},Ye("profile",Xg(Pt,ft?{linked:!!nr}:null))}function ov(){!ft||de||$t||Ye("archive",rg(Pt,nr>0))}function lv(){++Fs,ft.forget(),pi("profile",null),pi("revision",null),Pt=Ac(),nr=0,Cr=null,Us=[null],$o=null,Tn()}async function jo(e){if(Go||Kr)return;let t=document.activeElement;Go=!0,document.body.classList.add("busy"),t?.setAttribute("aria-busy","true");try{await e()}catch(i){i.code==="PROFILE_CHANGED"&&(await mu(),Oe==="profile"&&sv()),Wt(typeof i.code=="string"?i.message:"暂时连接不上云存档，请重试。")}finally{t?.removeAttribute("aria-busy"),document.body.classList.remove("busy"),Go=!1}}async function Nf(e){if(!ft)return Ye("history",Zg(mr("history",[]).filter(i=>Object.hasOwn(It,i.id))));let t={ok:!0,total:0,wins:0,before:null,entries:[]};return ft.exists()?jo(async()=>{let i=await Gs({op:"history",before:e.at(-1)});de||$t||(Us=e,$o=i.before,Ye("history",Qd(Pt,i,e.length)),Ie.scrollTop=0)}):Ye("history",Qd(Pt,t))}function Cw(){!ft||!Cr?.token||de||$t||(++Ar,Nt(),fi=Cr.token,pi("seat",fi,"sessionStorage"),Cr=null,history.replaceState(null,"",Q2),$i.innerHTML='<main class="lobby">'+Jf()+"</main>",Kf())}function J2(e){Mt=zc(e),Ye("config",vn(Mt,Pt),!0)}function Hf(e,t){qo=t;let i=e==="cipher"?ne("library",pe("book",16)+"实体版装备索引","inline physical-help"):"";Ye("guide",J1(e)+i+`<div class="guide-bottom">${ne("rulesBack",t==="game"?"回到桌面":t==="config"?"返回开桌设置":"开始游戏","primary",!1,'data-id="'+e+'"')}</div>`)}function Rw(e){if(ft)return;let{room:t}=e,i=t.game,r=mr("history",[]);r.some(n=>n.key===i.gameId)||(r.unshift({key:i.gameId,id:t.settings.gameType,at:new Date().toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),count:t.players.length,...Qc(e)}),pi("history",r.slice(0,30)))}function wn(e){let t=ht(".conversation");if(!t)return;e=!!e&&ev.matches;let i=document.body.classList.contains("chat-open");document.body.classList.toggle("chat-open",e),Sn?.refresh();for(let r of $i.querySelectorAll(".table-bar, #game-area, #personal, .chat-preview"))r.inert=e;e?(i||(ou=document.activeElement),t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),ht("#messages").scrollTop=ht("#messages").scrollHeight,ht(".chat-preview")?.classList.remove("unread"),t.focus({preventScroll:!0})):i&&(t.removeAttribute("role"),t.removeAttribute("aria-modal"),ou?.isConnected&&ou.focus({preventScroll:!0}),ou=null)}ev.addEventListener?.("change",()=>wn(!1));document.addEventListener("keydown",e=>{if(e.key!=="Tab"||!document.body.classList.contains("chat-open"))return;let t=ht(".conversation"),i=Array.from(t.querySelectorAll('button:enabled,input:enabled,[tabindex="0"],#messages')).filter(a=>a.getClientRects().length),r=i[0],n=i.at(-1);(document.activeElement===t||document.activeElement===(e.shiftKey?r:n))&&(e.preventDefault(),(e.shiftKey?n:r)?.focus())});function Lw(e){let t=ht(".chat-context"),i=e.room.game;if(!t)return;let r=i?.phase,n=e.room.status==="playing"&&(Rs(e)?.can||r==="vote"&&e.privateView.alive!==!1&&!e.privateView.voted||r==="select"&&i.captainId===e.me||r==="mission"&&i.selectedIds.includes(e.me)&&!e.privateView.missionSubmitted||r==="turn"&&i.actorId===e.me||r==="aim"&&i.actorId===e.me||(r==="keep"||r==="disclose")&&i.keeperId===e.me||r==="duel");if(t.hidden=!n,!n)return;let a={vote:"轮到你投票",select:"你是队长，请选队",mission:"轮到你出牌",turn:"轮到你行动",aim:"请确认指向",keep:"请选择保留的装备",disclose:"请选择要公开的底牌",duel:"开枪后等待表态"},s=Rs(e)?.can?mf:a[r];t.dataset.phase!==r&&(t.dataset.phase=r,t.innerHTML=pe("flag",16)+"<span>"+s+"</span>回桌"+pe("right",15))}function En(){it={mode:"",player:"",slot:null,own:null,players:[],early:!1}}function cv(){let e=Ie.querySelector("[data-side-clock]");if(!e)return;let t=Math.max(0,Math.ceil((Ds-performance.now())/1e3)),i=t?t+" 秒":"结算中";e.textContent!==i&&(e.textContent=i),e.parentElement.classList.toggle("urgent",t<6)}function Yf(){clearInterval(lu);let e=ht("[data-until]");if(!e){cu="";return}let t=Math.max(0,de.privateView?.remainingMs??Number(e.dataset.until)-Date.now()),i=de.room.game.gameId+":"+e.dataset.until,r=performance.now()+t;Ds=i===cu?Math.min(Ds,r):r,cu=i;let n=ht(".deadline-line"),a=e.closest(".center-mark");function s(){let o=Math.max(0,Math.ceil((Ds-performance.now())/1e3)),l=o?o+" 秒":"结算中";if(e.textContent!==l&&(e.textContent=l),Ie.open&&cv(),n){let c=Math.min(1,Math.max(0,(Ds-performance.now())/24e3));n.style.setProperty("--left",c),a?.style.setProperty("--life",c),a?.classList.toggle("urgent",o<6),n.classList.toggle("last",o<6)}(!o||!e.isConnected)&&clearInterval(lu)}s(),Ds>performance.now()&&(lu=setInterval(s,200))}var pr=!1;function Iw(e,t){let i=new Map;for(let r of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let n=r.dataset.piece;i.has(n)||i.set(n,[]),i.get(n).push(r)}if(e.innerHTML=t,!!i.size)for(let r of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let n=i.get(r.dataset.piece)?.shift();n&&n.dataset.side===r.dataset.side&&n.dataset.pose===r.dataset.pose&&r.replaceWith(n)}}function Ui(e=!1,t={}){let i=ht("#game-area"),{room:r,me:n}=de,a=r.game,s=pr;fr.score(r),pr=!1;let o=i.contains(document.activeElement)?document.activeElement.dataset:null,l=v2(de,it,Yr);if(i.source===l){hu(s);return}let c=new Set([...i.querySelectorAll(".crew-seat i")].map(d=>d.textContent));i.source=l,Iw(i,l),hu(s);let h=i.querySelector(".actions .ack");if(!xi.matches&&!document.hidden&&!Ie.open&&(t.received&&h?.classList.add("received"),t.seal&&i.querySelector('.stamp[data-i="'+t.seal+'"]')?.classList.add("sealed-now"),t.runoff&&i.querySelector(".scene-keys")?.classList.add("runoff"),a?.phase==="select"&&a.captainId===n&&it.players.length))for(let d of i.querySelectorAll(".crew-seat"))c.has(d.querySelector("i").textContent)||d.classList.add("joined");Jr(),Yf(),e&&!Sn&&r.status!=="settled"&&i.firstElementChild.classList.add("arrive"),o?.act&&[...i.querySelectorAll("button")].find(p=>p.dataset.act===o.act&&p.dataset.id===o.id&&p.dataset.i===o.i)?.focus({preventScroll:!0})}function uv(e){try{return Dw(e),!0}catch(t){return console.error("Table view could not be rendered:",t.name),Ie.close(),Ie.replaceChildren(),Oe="",de=null,fi=e.token,pi("seat",fi,"sessionStorage"),$i.innerHTML='<main class="lobby"><h2>桌面暂时无法显示</h2>'+ne("retry","重新载入本桌","primary")+ne("home","返回大厅","secondary")+"</main>",!1}}function Pw(e,t){let i=e.room.game;return i?i.phase==="duel"||i.currentSpeakerId===e.me&&t?.currentSpeakerId!==e.me||i.phaseId!==t?.phaseId&&(["vote","mission","speech","assassination"].includes(i.phase)||i.actorId===e.me||i.keeperId===e.me||i.captainId===e.me):!1}function Dw(e){if(de&&(e.token!==de.token||e.version<de.version))return;if(de&&e.version===de.version){e.room.game?.duel&&(de=e,Yf());return}let t=de,i=e.room.game,r=t?.room.game,n=e.room.settings.gameType;if(n==="cipher"&&i&&i.variant!=="harbour-1"){Tn(),Wt(ft?"规则版本已更新，请刷新后再试。":"本机服务仍在使用旧规则，请从新版启动器进入。");return}let a=!de||r?.gameId!==i?.gameId,s=a&&!pr,o=a||i?.phaseId!==r?.phaseId,l=n==="cipher"&&i,c=e.room.status==="settled";(a||!c)&&(Yr=null,clearTimeout(uu)),c&&!a&&!pr&&!xi.matches&&!document.hidden&&t.room.status==="playing"&&(Yr=Yg(t,e),Yr&&(uu=setTimeout(tv,2500))),de=e,(!fi||fi!==e.token)&&(fi=e.token,pi("seat",fi,"sessionStorage")),a&&(pi("preset",df(e.room.settings),"sessionStorage"),Nt(),du="",wn(!1),document.title=It[n].name+" · 圆桌密令",Bo(n),Wn="012",Wr=null,Bs.stop(),jf(),$i.innerHTML=x2(e,$r));let h=l&&i.phase==="duel"&&(!r?.duel||r.duel.to!==i.duel.to||a);if((h||c&&(a||t?.room.status!=="settled"))&&(wn(!1),Oe&&Oe!=="leave"&&Nt(),h&&ht("#alerts").replaceChildren()),l&&!e.privateView?.actions?.lock&&(Wn="012",Wr=null),i?.phase==="vote"&&e.privateView?.voted&&!it.early&&(it.players=[],it.approved=null,delete it.ballot),r?.duel&&i&&!i.duel&&!c&&Ie.open&&Ie.querySelector("[data-side-clock]")){let _=!Kr&&["move","equipment"].includes(Oe);Nt(),_&&Wt("开枪已结算，未提交的操作已收起")}if(Oe==="peek"&&o&&Vf(),(Oe==="world"||Oe==="seat")&&Pw(e,r)&&Nt(),o){En();let _=Sa&&l&&Sa.gameId===i.gameId&&!h&&!i.duel&&e.privateView.alive&&!c;if((["assassinate","replace","seat","equipment-cover"].includes(Oe)||Oe==="move"&&!_||c)&&Nt(),l&&!_&&["equipment","notes"].includes(Oe)&&(e.privateView.alive!==t?.privateView.alive||r?.duel||h?Nt():Oe==="equipment"?q2(t.privateView,e.privateView)||Ye("equipment",zo(e)):e.privateView.actions.keep?Ye("equipment",zo(e,!0)):JSON.stringify(e.privateView.notes)!==JSON.stringify(t.privateView.notes)&&Ye("notes",Jc(e))),c)Rw(e),pr||zt("done"),!Yr&&!xi.matches&&Mw(innerWidth*.42,innerHeight*.36,24);else if(l&&!a){let M=!pr&&$2(r,i,e.me);M&&zt(M)}else if(!pr&&(a||i?.phase!==r?.phase||i?.actorId!==r?.actorId)){let M=a?"open":"phase";!a&&i?.phase==="mission_result"?M=i.lastMission.success?"crest":"dim":!a&&i?.phase==="vote_result"?M=i.lastVote.approved?"crest":"dim":!a&&i?.phase==="round_result"&&(M=i.lastVote.tied?"phase":"dim"),zt(M)}}else!pr&&i?.phase==="speaking"&&i.currentSpeakerId===e.me&&r?.currentSpeakerId!==e.me&&zt("phase");let d=_n(e),p=e.room.status==="playing",x=l?o2(i,e.privateView):null,v=p&&(!l||x.file)?ne("private",pe("lock",16)+Xc(n),"private-action",!1,'title="点按打开，长按快速查看，松开收起"'):"",m=p&&x?.gear?ne("equipment",pe("case",16)+"装备","gear-action"):"",g=`<div class="my-seat">${Ti(d.avatar)}<span>${Ne(d.nickname)}<small>${d.isHost?"房主":"玩家"} · ${e.room.players.indexOf(d)+1} 号位</small></span>${v}${m}</div>`,u=ht("#personal");u.source!==g&&(u.innerHTML=g,u.source=g);let y=e.room.players.filter(_=>_.bot).length;ht("#roster").textContent=e.room.players.length+" 人"+(y?" · "+y+" 位虚拟桌友":"");let f=p&&e.privateView?.alive===!1;ht("#talk input").disabled=ht("#talk button").disabled=f,ht("#talk input").placeholder=f?"出局后仅可旁观":"说点什么…",ht('.table-bar [data-act="notes"]')?.toggleAttribute("hidden",!p||!x?.notes),Ui(a||r?.phase!==i?.phase,G2(t,e)),_2(e,ht("#messages"),ht(".chat-preview"),document.body.classList.contains("chat-open")),Lw(e),p&&s&&!h&&l&&e.privateView.actions.keep?Ye("equipment-cover",g2()):p&&s&&!h?(wn(!1),Ye("private",tr(e,!1))):p&&l&&["revealed","peek"].includes(Oe)&&JSON.stringify(t?.privateView?.files)!==JSON.stringify(e.privateView.files)?(Vf(),Ye("private",tr(e,!1))):p&&Oe==="revealed"&&o?l?Ye("revealed",tr(e,!0)):!l&&r?.phase!==i?.phase&&Ye("revealed",tr(e,!0)):(Oe==="log"||Oe==="round")&&kw(),p&&l&&!a&&e.privateView.roleKey!==t.privateView.roleKey&&!h&&Oe!=="leave"&&(wn(!1),Ye("private",tr(e,!1)),Wt("你的档案发生变化，请重新确认身份")),p&&l&&Oe==="find"&&Ma&&!e.privateView.notes.some(_=>_.targetId===Ma.targetId&&_.slot===Ma.slot&&_.value===Ma.value&&_.turn===Ma.turn)&&(Nt(),Wt("底牌已变化，这条线索已移除"))}async function Gs(e){return ft?ft.call(e):Ec("/api/table",e)}function hv(){Wo=0,ht("#connection").textContent=""}function jn(e=ft?1050:700){clearTimeout(Bf),fi&&(Bf=setTimeout(Kf,document.hidden?15e3:e))}function dv(){let e=jg(de?.room.settings||mr("preset",null,"sessionStorage"));Tn(),Mt=e,Ye("expired",qg(e))}async function Kf(){if(!fi)return;if(kf){jn();return}kf=!0;let e=fi,t=Ar,i=it.ballot==="checking"?de?.room.game?.phaseId:null;try{let r=ft?de?.version:void 0,n=await Gs({op:"sync",token:e,version:r});if(t!==Ar||e!==fi)return;(Wo||!de)&&(pr=!0),hv(),document.hidden||(n.unchanged?(pr=!1,de?.version===n.version&&de?.room.game?.duel&&Number.isFinite(n.remainingMs)&&(de.privateView.remainingMs=n.remainingMs,Yf())):uv(n),i&&it.ballot==="checking"&&n.version===de?.version&&Vc(de,i)&&(it.ballot="retry",Ui()))}catch(r){if(t!==Ar||e!==fi)return;["NO_ROOM","NO_SESSION"].includes(r.code)?dv():(Wo++,ht("#connection").textContent="连接中断，正在重新连接…",!de&&!ht("#reconnect")&&($i.innerHTML='<main class="lobby" id="reconnect">'+Jf()+ne("home","返回大厅","secondary")+"</main>"))}finally{kf=!1;let r=ft?de?.room.game?.duel?600:de?.room.status==="settled"?2600:de?.room.status==="waiting"?1350:1100:650;jn(Math.min(7500,r*2**Wo))}}function Jf(){return"<h2>正在回到房间…</h2>"}function Uw(e){Gi&&qf();let t=Gi,i=t?.enter(e),r=Array.from(Ie.children);for(let l of r)l.inert=!0;i&&Ie.classList.add("entering");let n=ht("#connection"),a="正在开桌…",s=setTimeout(()=>{!n.textContent&&Oe==="config"&&(n.textContent=a)},1100);function o(){clearTimeout(s),n.textContent===a&&(n.textContent="")}return{ready:i,received:o,finish(l){o(),Ie.classList.remove("entering");for(let c of r)c.inert=!1;!l&&i&&t.cancelEntry()}}}async function Xr(e,t={}){if(Kr)return!1;let i=e==="create"||e==="join",r={op:e,...t};i||(r.token=fi);let n=i?JSON.stringify(r):null;r.requestId=i&&Vo?.signature===n&&Date.now()-Vo.time<115e3?Vo.id:Tw();let a=Ar;Kr=r,document.body.classList.add("busy");let s=document.activeElement;s?.setAttribute("aria-busy","true");let o;try{if(e==="create"&&Oe==="config"&&(o=Uw(t.gameType)),i&&ft&&await Zf({nickname:t.nickname,avatar:t.avatar}),o&&a!==Ar)return!1;let l=await Gs(r);if(o?.received(),o?.ready&&a===Ar&&await o.ready,a!==Ar)return!1;if(Vo=null,e==="leave")return Tn(),!0;hv();let c=uv(l);return jn(),c}catch(l){if(o?.finish(!1),o=null,a!==Ar)return!1;if(Oe==="config"&&s?.isConnected&&s.focus({preventScroll:!0}),i&&l.code==="ACTIVE_ROOM"&&l.active)return Cr=l.active,Ye("resumePrompt",lg(Cr)),!1;l.code==="PROFILE_CHANGED"&&await mu();let c=typeof l.code=="string";return i&&!c&&(Vo={signature:n,id:r.requestId,time:Date.now()}),!i&&["NO_SESSION","NO_ROOM"].includes(l.code)?(e==="leave"?Tn():dv(),!1):e==="leave"&&!c?(Wt("连接中断，请稍后再试"),!1):(i||jn(0),(e!=="play"||t.action!=="vote"||c&&!["TEMPORARY","NETWORK"].includes(l.code))&&Wt(c?l.message:"网络连接失败，请重试"),!1)}finally{o?.finish(a===Ar),Kr=null,s?.removeAttribute("aria-busy"),document.body.classList.remove("busy")}}function dr(e,t={}){let i=de.room.game,{phaseId:r,gameId:n}=i;if(e==="vote"){if(Kr||!Vc(de,r)||["sending","checking"].includes(it.ballot))return Promise.resolve(!1);En(),it.ballot="sending",Ui()}return Xr("play",{action:e,payload:t,phaseId:r,gameId:n}).then(a=>{!a&&e==="vote"&&Vc(de,r)&&(it.ballot="checking",Ui(),jn(0)),a&&de?.room.game?.phaseId===r&&zt("send");let s=a&&W2(e,i,de?.room.game);return s&&!Oe&&Wt(s),a})}function kw(){let e=Oe==="round"?Wc(de,rv):jc(de);if(!e||Ie.source===e)return;let t=[...Ie.querySelectorAll("details[open]")].map(n=>n.dataset.report),i=document.activeElement?.closest("details")?.dataset.report,r=Ie.scrollTop;Ye(Oe,e),Ie.source=e;for(let n of Ie.querySelectorAll("[data-report]"))t.includes(n.dataset.report)&&(n.open=!0),n.dataset.report===i&&n.querySelector("summary")?.focus({preventScroll:!0});Ie.scrollTop=r}function Nw(){if($r=!$r,Ef($r),Bo($t?"cipher":de?.room.settings.gameType||"lobby"),pi("sound",$r),zt(),Oe==="tools"){Ye("tools",cf($r));return}let e=ht('[data-act="sound"]'),t=document.activeElement===e;e.outerHTML=Fc($r),t&&ht('[data-act="sound"]')?.focus({preventScroll:!0}),Wt($r?"音效已开启":"音效已关闭")}function Fw(){let{players:e,settings:t}=de.room,i=Object.entries(It).filter(([r])=>r!==t.gameType).map(([r,n])=>{let a=e.length<n.min||e.length>n.max;return ne("other",`<span class="mini-art">${bs(r)}</span><span>${n.name}<small>${n.min}–${n.max} 人${a?" · 当前人数不符":""}</small></span>${pe("right")}`,"game-row",a,'data-id="'+r+'"')}).join("");Ye("switch",`<div class="sheet"><h2 id="dialog-title">换个游戏</h2><p>保留本桌 ${e.length} 人，选好后直接开始下一局。</p>${i}</div>`)}function zw(e){let{room:t}=de,i=Oo(de,it);if(t.settings.gameType==="cipher")return it.mode?$f(it.mode,e):Ye("seat",m2(de,e));if(["team","vote","target"].includes(i.type)){if(it.players.includes(e))it.players=it.players.filter(r=>r!==e);else if(i.type==="team"){if(it.players.length===t.game.required){Wt("队员已选满");return}it.players.push(e)}else it.players=[e];zt("select"),Ui()}}async function Ow(){if(!de){Tn();return}if(de.room.status==="settled"){await Xr("leave");return}Ye("leave",`<div class="sheet"><h2 id="dialog-title">离开房间？</h2><p>${de.room.status==="playing"?"离开后无法重返本局。有其他真人在场时，虚拟桌友会接替你。":"你的座位会被释放。"}${_n(de).isHost?"房主将自动交给下一位真人，最后一位离开后房间关闭。":""}</p>${ne("close","留在桌边","primary")}${ne("leave","确认离开","secondary")}</div>`)}function Bw(){let e=ht("#talk input"),t=e.value.trim();t&&Xr("chat",{text:t}).then(i=>{i&&(e.value.trim()===t&&(e.value=""),zt("send"))})}var Vf=D2({canOpen(){return Kr||document.hidden||Ie.open||de?.room.status!=="playing"||de.privateView?.actions?.lock||de.room.game?.duel?null:de.room.game.gameId},reveal(){Ye("peek",tr(de,!0))},conceal(){Oe==="peek"&&Nt()}});document.addEventListener("click",async e=>{let t=e.target.closest("button[data-act]");if(!t||t.disabled)return;let{act:i,id:r,i:n}=t.dataset;if(i.startsWith("pf-"))return pv(i.slice(3),t.dataset);if((Kr||Go)&&!["close","sound","dismiss-chat"].includes(i))return;let a=de?.room.settings.gameType;switch(i){case"retry":return location.reload();case"results":return tv();case"toolbox":return Ye("tools",cf($r));case"camera":ks=!ks,pi("fixedView",ks),hu(!1),Wt(ks?"已固定视角":"已开启自动运镜");return;case"sound":return Nw();case"models":return pu="lobby",zt("open"),qr(1,0);case"browse":return Oe!=="config"?void 0:(pu="config",zt("open"),qr(Number(n),0));case"compare":return Oe!=="models"||Zr>2?void 0:(nv=n==="1",zt("select"),qr(Zr,wa));case"section":return zt("select"),qr(Number(n),0);case"pickModel":return zt("select"),qr(Zr,Number(n));case"adopt":{let s=hs(Zr,wa);if(Oe!=="models"||s<0||Number(n)!==s)return;let o=Pt.nickname===cr[Pt.avatar]?cr[s]:Pt.nickname;return jo(async()=>{await Zf({nickname:o,avatar:s}),Hs(),zt("open"),Oe==="models"&&qr(Zr,wa)})}case"homePiece":{let s=Ie.querySelector("[data-act=spinPiece]");return fr.pieces.auto(!1),s&&(s.setAttribute("aria-pressed","false"),s.querySelector("span").textContent="自动旋转"),fr.pieces.turn()}case"spinPiece":{let s=fr.pieces.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"togglePrint":{if(!t.closest(".secret.avalon"))return;av(t,!t.closest(".role-window").classList.contains("original")),Jr();return}case"curtain":{let s=N2(de?.room,de?.messages||[],Number(n));if(!s)return;zt("select"),Ye("curtain",s),Ie.scrollTop=0;return}case"world":return Oe==="config"&&(Mt.expanded=!!Ie.querySelector("details")?.open),Object.hasOwn(It,r)?(zt("open"),Ye("world",Ho(r,!!de,xi.matches,Ps(de?.room)?.caption,!0,de?0:Mt.count))):void 0;case"showIsland":case"showTable":return Oe!=="world"?void 0:(Gf(),Ye("world",Ho(a||Mt.id,!!de,xi.matches,Ps(de?.room)?.caption,i==="showTable",de?0:Mt.count)));case"rotate":{let s=Ie.querySelector(".observatory")?.dataset.id;if(!s)return;let o=Number(t.dataset.dir);return o?fr.spin(s,o*Math.PI/4):(Gf(),fr.reset(s)),zt("select")}case"autoOrbit":{let s=fr.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"close":return Xf();case"manual":return fv();case"exitManual":return pi("paper-open",null,"sessionStorage"),$t=null,jr=[],Tn(),Ye("config",vn(Mt,Pt),!0);case"library":return du=Oe,Ye("library",P2());case"move":return $f(t.dataset.command);case"equipment":return Ye("equipment",zo(de));case"notes":return Ye("notes",Jc(de));case"checkSeat":return $f("inspect",r);case"sameAim":return dr("aim",{targetId:de.room.game.seats.find(s=>s.id===de.me).markId});case"sortFile":{let s=Number(n);if(Wr==null)Wr=s;else{let o=[...Wn];[o[s],o[Wr]]=[o[Wr],o[s]],Wn=o.join(""),Wr=null}return Ye("revealed",tr(de,!0,Wn,Wr))}case"lock":return Nt(),dr("lock",{order:Wn});case"keep":return Oe==="equipment"&&de.privateView.actions.keep?.some(s=>s.item===r)?mv("keep",{item:r},t):void 0;case"pickFile":return Hw(t);case"cancelMove":return Nt(),En(),Ui();case"commit":return Vw();case"choose":return zt("step"),J2(r);case"instructions":return Hf(r,"lobby");case"history":return Nf([null]);case"older":return $o?Nf([...Us,$o]):void 0;case"newer":return Us.length>1?Nf(Us.slice(0,-1)):void 0;case"profile":case"editCard":return sv();case"archive":return ov();case"resume":return Cw();case"restoreBook":return Ye("restoreBook",ng(!!nr));case"useBook":{if(Oe!=="confirmBook"||!zs||!ft)return;++Fs;let s=zs;try{ft.use(s.key)}catch(o){return Wt(o.message)}Vs(s.profile),Us=[null],$o=null,Tn(),Cr=s.active,Hs(),Wt("已恢复名片和对局记录");return}case"copyBook":{if(Oe!=="archive"||!nr||!ft?.key())return;try{await navigator.clipboard.writeText(ft.key()),Wt("存档码已复制。请妥善保存，不要转发。")}catch{Wt("请点「显示存档码」后手动复制。")}return}case"revealBook":{if(Oe!=="archive"||!nr||!ft?.key())return;let s=ht("#backup-value"),o=s.parentElement.hidden;s.parentElement.hidden=!o,t.setAttribute("aria-pressed",String(o)),t.innerHTML=pe("eye",16)+(o?"隐藏存档码":"显示存档码"),s.value=o?ft.key():"",o?(s.select(),Os.arm()):Os.disarm();return}case"bookOptions":return Ye("bookOptions",sg());case"erasePrompt":return Ye("eraseBook",og());case"forgetBook":ft&&Oe==="bookOptions"&&(lv(),Wt("已在本机退出，原云存档仍保留。"));return;case"avatarGroup":return Oe!=="profile"||t.getAttribute("aria-pressed")==="true"?void 0:(Ie.querySelectorAll(".look-tab").forEach(s=>s.setAttribute("aria-pressed",s===t)),ht("#looks").innerHTML=pf(Ns.avatar,n==="1"),zt("select"));case"avatar":{if(Oe!=="profile"||!_o(Number(n)))return;let s=ht("#nickname");return s.value===cr[Ns.avatar]&&(s.value=cr[n]),Ns.avatar=Number(n),ht("#pawn-choice").innerHTML=ff(Ns.avatar),Jr(),Ie.querySelectorAll(".avatar-option").forEach(o=>o.setAttribute("aria-pressed",o===t)),zt()}case"restoreTable":return Oe==="expired"&&Mt?Ye("config",vn(Mt,Pt),!0):void 0;case"join":return Ye("join",Oc(Pt,"",!!ft));case"rules":return Hf(a||Mt.id,a?"game":"config");case"rulesBack":return qo==="game"?Nt():qo==="config"?Ye("config",vn(Mt,Pt),!0):J2(r);case"speechMode":{if(Oe!=="config"||Mt.id==="cipher")return;Mt.options.free=r==="free";for(let s of Ie.querySelectorAll(".speech-options button"))s.setAttribute("aria-pressed",String(s===t));return zt("select")}case"setCount":{if(Oe!=="config")return;let{min:s,max:o}=It[Mt.id],l=Number(n);return!Number.isInteger(l)||l<s||l>o||l===Mt.count?void 0:(Mt.count=l,Mt.expanded=!!Ie.querySelector("details")?.open,Ye("config",vn(Mt,Pt),!0),zt("select"))}case"quick":case"create":{if(Oe!=="config"||!Ie.open||!Mt||de||$t||!Ie.contains(t))return;let{id:s,count:o}=Mt,l=hf(Mt);await Xr("create",{gameType:s,count:o,settings:l,...Pt,quick:i==="quick"});return}case"invite":{let s=["127.0.0.1","localhost","[::1]"].includes(location.hostname),o=Kd(location.href,de.code,ft?a:null);return Ye("invite",`<div class="sheet"><h2 id="dialog-title">邀请同桌</h2>
        <p>${ft?"朋友可在微信输入房间号，也可以通过链接在网页入座。":s?"当前是本机试玩。可在新标签页打开链接，模拟另一位玩家。若要用多部手机，请用局域网入口开桌。":"把链接分享给同一网络的朋友。打开后只需确认昵称，就能入座。"}</p>
        <label for="invite-link">房间号　${de.code}</label>
        <input class="field" id="invite-link" value="${Ne(o)}" readonly>
        ${ne("copy-link",pe("copy")+"复制邀请链接","primary")}
        ${ft&&navigator.share?ne("sendInvite","系统分享","secondary"):""}</div>`)}case"sendInvite":{if(!ft||Oe!=="invite"||!navigator.share||!de)return;try{await navigator.share({title:It[a].name+" · 圆桌密令",text:"一起玩"+It[a].name+" · 房间号 "+de.code,url:Kd(location.href,de.code,a)})}catch(s){s.name!=="AbortError"&&Wt("可改用复制邀请链接")}return}case"copy-link":{let s=ht("#invite-link");s.focus(),s.select();try{await navigator.clipboard.writeText(s.value),Wt("已复制邀请链接")}catch{Wt("链接已选中，可长按或用快捷键复制")}return}case"copy":try{await navigator.clipboard.writeText(de.code),Wt("已复制房间号 "+de.code)}catch{Wt("在相同网页输入房间号 "+de.code)}return;case"exit":case"home":return Ow();case"addBot":case"start":case"leave":case"rematch":return Xr(i);case"ready":return Xr("ready",{ready:!_n(de).ready});case"replacePrompt":{let s=de.room.players.find(l=>l.id===r&&l.disconnected);if(!s)return;let o=de.room.status==="waiting";return Ye("replace",`<div class="sheet"><h2 id="dialog-title">${o?"移出":"替换"}离线玩家？</h2>
        <p>${Ne(s.nickname)} 已超过 90 秒未连接。${o?"移出后座位将空出。":"将由虚拟桌友接手，原玩家无法再回到本局。"}${s.isHost?"你将成为新房主。":""}此操作无法撤销。</p>
        ${ne("replace",o?"确认移出":"确认替换","danger",!1,'data-id="'+r+'"')}${ne("close","再等等","secondary")}</div>`)}case"replace":return Nt(),Xr("replace",{targetId:r,gameId:de.room.game?.gameId||""});case"removeBot":return Xr("removeBot",{targetId:r});case"switch":return Fw();case"other":return Xr("rematch",{gameType:r});case"log":return Ie.source=jc(de),Ye("log",Ie.source);case"round":{let s=Wc(de,Number(n));if(!s)return;rv=Number(n),Ie.source=s,zt("select"),Ye("round",s),Ie.scrollTop=0;return}case"discussion":return wn(!0);case"dismiss-chat":return wn(!1);case"private":return Ye("private",tr(de,!1));case"reveal":return Wr=null,zt("open"),Ye("revealed",tr(de,!0,Wn));case"early":return Nt(),it.early=!0,it.players=[],Ui();case"cancelEarly":return En(),Ui();case"guestInfo":{let s=y2(de,r);s&&Ye("seat",s);return}case"seat":return zw(r);case"vote":return dr("vote",{targetId:it.players[0]});case"clearTeam":return Oo(de,it).type!=="team"?void 0:(it.players=[],zt("select"),Ui(),ht(".seat.selectable")?.focus({preventScroll:!0}));case"team":return dr("selectTeam",{selectedIds:it.players});case"approve":case"reject":{let s=i==="approve";return it.approved=it.approved===s?null:s,zt("select"),Ui()}case"submitVote":return typeof it.approved=="boolean"&&dr("vote",{approved:it.approved});case"undoSpeech":case"endTalk":return dr(i,{});case"success":case"sabotage":return dr("mission",{success:i==="success"});case"target":{let s=de.room.players.find(o=>o.id===it.players[0]);return s?Ye("assassinate",`<div class="sheet"><h2 id="dialog-title">确认刺杀${Ne(s.nickname)}？</h2><p>猜错则好人获胜。确认后本局立即结束，无法撤销。</p>
        ${ne("assassinate","确认刺杀","danger")}${ne("close","重新选择","secondary")}</div>`):void 0}case"assassinate":return Nt(),dr("assassinate",{targetId:it.players[0],early:it.early});case"speak":return Rs(de)?.can&&dr(a==="undercover"?"finishSpeech":"speechDone",{})}});document.addEventListener("input",e=>{if(e.target.id==="confirm-erase"&&(ht("#erase-book .danger").disabled=e.target.value!=="删除"),e.target.id==="find-item"){let t=new Set(R2(e.target.value).map(r=>r[1])),i=Array.from(Ie.querySelectorAll("details"));i.forEach(r=>{r.hidden=!t.has(r.dataset.item)}),ht("#match-count").textContent=t.size+" / "+i.length,Ie.querySelector(".no-hits").hidden=t.size>0}e.target.id==="room-number"&&(e.target.value=e.target.value.replace(/\D/g,"").slice(0,6),ht("#join .primary").disabled=e.target.value.length!==6)});document.addEventListener("change",e=>{Oe==="config"&&e.target.dataset.opt&&(Mt.options[e.target.dataset.opt]=e.target.checked,Ie.querySelector(".lineup").innerHTML=uf(Mt),zt("select"))});document.addEventListener("submit",async e=>{if(e.preventDefault(),Kr||Go)return;let t=e.target;if(t.id==="restore-book"&&ft&&Oe==="restoreBook")return jo(async()=>{let n=await ft.preview(t.elements.pass.value);Oe!=="restoreBook"||!t.isConnected||document.hidden||(zs=n,Ye("confirmBook",ag(n.profile)))});if(t.id==="erase-book"&&ft&&Oe==="eraseBook"&&t.elements.confirm.value==="删除")return jo(async()=>{await Gs({op:"erase",confirm:"erase-my-archive"}),lv(),Wt("你的云存档已删除")});if(t.id==="talk")return Bw();if(t.id==="seat-name")return pv("name",{value:t.elements.nickname.value});let i=t.elements.nickname?.value.trim();if(!i||!i.replace(/[<>]/g,"").trim())return Wt("请输入昵称");let r={nickname:i.replace(/[<>]/g,"").trim(),avatar:t.id==="join"?Pt.avatar:Ns.avatar};if(t.id==="join"){if(!await Xr("join",{...r,code:t.elements.code.value}))return;history.replaceState(null,"",Q2)}if(t.id==="join"&&!ft&&Vs(r),t.id==="profile")return jo(async()=>{await Zf(r),t.isConnected&&Nt(),Hs(),Wt(ft?"名片已保存到云端":"名片已更新")})});function Gf(){fr.auto(!1);let e=Ie.querySelector(".auto-orbit");e&&(e.setAttribute("aria-pressed","false"),e.querySelector("span").textContent="自动旋转")}xi.addEventListener?.("change",()=>{if(xi.matches&&Gf(),Oe==="config"&&qf(),de&&hu(!0),Oe==="models"&&qr(Zr,wa),Oe==="world"){let e=de?.room.settings.gameType||Mt.id,t=!!Ie.querySelector(".complete-board");Ye("world",Ho(e,!!de,xi.matches,Ps(de?.room)?.caption,t,de?0:Mt.count))}});document.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){if(Oe==="models"){e.preventDefault();let t=Is[Zr].items.length;qr(Zr,(wa+t+(e.key==="ArrowLeft"?-1:1))%t);return}if(Oe==="curtain"){e.preventDefault(),Ie.querySelectorAll("[data-act=curtain]")[e.key==="ArrowLeft"?0:1]?.click();return}Oe==="world"&&(e.preventDefault(),fr.spin(Ie.querySelector(".observatory").dataset.id,(e.key==="ArrowLeft"?-1:1)*Math.PI/5))}});document.addEventListener("visibilitychange",()=>{document.hidden?(pr=!!fi,Oe==="seat"&&Nt(),jn()):fi&&jn(0)});window.addEventListener("online",()=>{fi?jn(0):$t||mu()});window.addEventListener("storage",e=>{ft&&(e.key===ft.storageName||e.key===null)&&(pi("seat",null,"sessionStorage"),pi("profile",null),pi("revision",null),location.reload())});document.addEventListener("keydown",e=>{e.key==="Escape"&&!Ie.open&&wn(!1)});if(fi)$i.innerHTML='<main class="lobby">'+Jf()+"</main>",Kf();else{Tn();let e=new URL(location.href).searchParams,t=e.get("room"),i=mr("paper-open",null,"sessionStorage");if(/^\d{6}$/.test(t||""))Ye("join",Oc(Pt,t,!!ft));else if(e.get("view")==="join")Ye("join",Oc(Pt,"",!!ft));else if(e.get("view")==="court")qr(1,0);else if(e.get("view")==="models")qr(hi(Pt.avatar).chapter,hi(Pt.avatar).index);else if(Object.hasOwn(It,e.get("table")||"")){let r=e.get("table"),n=It[r],a=Number(e.get("count")),s=Number.isInteger(a)&&a>=n.min&&a<=n.max?a:5;Mt=zc(r,s),Ye("world",Ho(r,!1,xi.matches,"",!0,s))}else Number.isInteger(i)&&i>=4&&i<=8&&(Mt=zc("cipher",i),fv());$t||mu()}function fv(e=!1){Nt();let t=Mt.count,i=mr("assistant."+t,mr("assistant",null,"sessionStorage"),"sessionStorage");$t=!e&&i?.count===t&&i.players?.length===t?i:Rf(t),pi("paper-open",t,"sessionStorage");let r=mr("undo."+t,[],"sessionStorage");jr=Array.isArray(r)&&!e?r.filter(n=>n?.count===t&&n.players?.length===t).slice(-50):[],Bs.stop(),Bo("cipher"),document.title="实体桌助手 · 无间风云",$i.innerHTML=Lf($t,jr.length>0),Jr()}function pv(e,{i:t,value:i}){if($t){if(e==="edit")return su=Number(t),Ye("manualSeat",If($t,su));if(e==="reset")return Ye("reset",`<div class="sheet"><h2 id="dialog-title">重新摆桌？</h2><p>将重置本桌公开标记，保留称呼。可撤销上一步。</p>
      ${ne("pf-new","确认重置","primary")}${ne("close","取消","secondary")}</div>`);if(e==="undo"){if(!jr.length)return;$t=jr.pop()}else{let r=e==="new"?Rf($t.count):I2($t,e,su,i);if(r===$t)return;e==="new"&&(r.players.forEach((n,a)=>{n.name=$t.players[a].name}),Nt()),jr.push($t),jr.length>50&&jr.shift(),$t=r}pi("assistant."+$t.count,$t,"sessionStorage"),pi("undo."+$t.count,jr,"sessionStorage"),$i.innerHTML=Lf($t,!!jr.length),Jr(),(e==="give"||e==="name"||e==="coffee")&&Nt(),Oe==="manualSeat"&&Ye("manualSeat",If($t,su)),zt(e==="next"?"phase":"select")}}function $f(e,t=""){let i=de?.privateView?.actions?.[e];if(!i?.length)return Nt(),Wt("当前行动已更新，请重新选择");if(e==="pass")return dr("pass");if(e==="fire"&&(t=i[0].targetId),!(t&&!i.some(r=>r.targetId===t))){if(Nt(),En(),it.mode=e,it.player=t,!t&&i.some(r=>r.targetId)){Ui();return}Ye("move",Kc(de,it).html)}}function Hw(e){if(Oe!=="move"||e.disabled)return;let{key:t,i}=e.dataset,r=Number(i);if(!["own","slot","recipient"].includes(t)||it[t]===r)return;Os.arm(),it[t]=r;let{ready:n,message:a}=Kc(de,it);for(let o of Ie.querySelectorAll('[data-act="pickFile"]')){let l=it[o.dataset.key]===Number(o.dataset.i);o.setAttribute("aria-pressed",String(l)),o.classList.toggle("chosen",l)}let s=Ie.querySelector("[data-cost]");s&&(s.textContent=a),Ie.querySelector('[data-act="commit"]').disabled=!n}async function mv(e,t,i){let r=Uf(e,t),n=de.room.game,a=Sa={gameId:n.gameId},s=i?.closest(".kit-list>div"),o=i||Ie.querySelector('[data-act="commit"]'),l=o.textContent;o.textContent=r==="kept"?"正在收好…":r==="equipment"?"正在领取…":"正在查验…",s?.classList.add("keeping"),Ie.classList.add("submitting");let c=await dr(e,t);if(a!==Sa)return;Sa=null,o.textContent=l,Ie.classList.remove("submitting"),s?.classList.remove("keeping");let h=de?.room.game;if(document.hidden||h?.gameId!==n.gameId||h.duel||de.room.status!=="playing"||!de.privateView.alive){Nt();return}if(!c){n.phaseId!==h.phaseId&&Nt();return}if(En(),Ui(),r==="notes")return Ye("notes",Jc(de));if(r==="find"){let d=j2(de,t);if(d)return Ma=d,Ye("find",p2(de,d))}else if(r==="equipment")return Ye("equipment",zo(de,!0));if(Nt(),r==="kept"&&de.privateView.hand[0]?.id===t.item&&!xi.matches){let d=ht(".my-seat .gear-action");d?.classList.add("stowed"),d?.addEventListener("animationend",()=>d.classList.remove("stowed"),{once:!0})}}async function Vw(){if(Oe!=="move")return;let{ready:e}=Kc(de,it);if(!e)return;let t=it.mode,i=de.room.game.gameId;if(Uf(t,e))return mv(t,e);Nt(),En(),Ui(),!(!await dr(t,e)||de?.room.game?.gameId!==i||de.room.status!=="playing"||de.room.game.duel||document.hidden)&&(e.item==="split"||e.item==="swap")&&Ye("private",tr(de,!1))}
