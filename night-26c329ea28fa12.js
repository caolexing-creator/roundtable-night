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
*/var ov=0,Yf=1,lv=2,rm=1,jh=2,sn=3,On=0,vr=1,lr=2,Nn=0,Pi=1,Di=2,Kf=3,Jf=4,cv=5,ia=100,uv=101,hv=102,dv=103,fv=104,pv=200,mv=201,gv=202,vv=203,eh=204,th=205,xv=206,_v=207,yv=208,bv=209,Mv=210,Sv=211,wv=212,Tv=213,Ev=214,rh=0,ih=1,nh=2,Ja=3,ah=4,sh=5,oh=6,lh=7,qh=0,Av=1,Cv=2,Fn=0,Rv=1,Lv=2,Iv=3,Pv=4,Dv=5,Uv=6,kv=7,im=300,Qa=301,es=302,ch=303,uh=304,Ul=306,hh=1e3,aa=1001,dh=1002,Zr=1003,Nv=1004,Xo=1005,ai=1006,xu=1007,sa=1008,Ui=1009,nm=1010,am=1011,no=1012,Xh=1013,cn=1014,on=1015,co=1016,Zh=1017,Yh=1018,ao=1020,sm=35902,om=35899,lm=1021,cm=1022,xi=1023,so=1026,oo=1027,um=1028,Kh=1029,hm=1030,Jh=1031,Qh=1033,bl=33776,Ml=33777,Sl=33778,wl=33779,fh=35840,ph=35841,mh=35842,gh=35843,vh=36196,xh=37492,_h=37496,yh=37808,bh=37809,Mh=37810,Sh=37811,wh=37812,Th=37813,Eh=37814,Ah=37815,Ch=37816,Rh=37817,Lh=37818,Ih=37819,Ph=37820,Dh=37821,Uh=36492,kh=36494,Nh=36495,Fh=36283,zh=36284,Oh=36285,Hh=36286,Cl=2300,Bh=2301,_u=2302,Qf=2400,ep=2401,tp=2402,Fv=3200,zv=3201,dm=0,Ov=1,kn="",or="srgb",ts="srgb-linear",Rl="linear",zt="srgb",Ca=7680,rp=519,Hv=512,Bv=513,Vv=514,fm=515,Gv=516,$v=517,Wv=518,jv=519,Vh=35044,hn=35048,ip="300 es",Ii=2e3,Ll=2001,is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let i=r[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let i=r.slice(0);for(let n=0,a=i.length;n<a;n++)i[n].call(this,e);e.target=null}}},Rr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yu=Math.PI/180,Gh=180/Math.PI;function zn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rr[e&255]+Rr[e>>8&255]+Rr[e>>16&255]+Rr[e>>24&255]+"-"+Rr[t&255]+Rr[t>>8&255]+"-"+Rr[t>>16&15|64]+Rr[t>>24&255]+"-"+Rr[r&63|128]+Rr[r>>8&255]+"-"+Rr[r>>16&255]+Rr[r>>24&255]+Rr[i&255]+Rr[i>>8&255]+Rr[i>>16&255]+Rr[i>>24&255]).toLowerCase()}function St(e,t,r){return Math.max(t,Math.min(r,e))}function qv(e,t){return(e%t+t)%t}function bu(e,t,r){return(1-r)*e+r*t}function Li(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Ot(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var at=class pm{constructor(t=0,r=0){pm.prototype.isVector2=!0,this.x=t,this.y=r}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,r){return this.x=t,this.y=r,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let r=this.x,i=this.y,n=t.elements;return this.x=n[0]*r+n[3]*i+n[6],this.y=n[1]*r+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,r){return this.x=St(this.x,t.x,r.x),this.y=St(this.y,t.y,r.y),this}clampScalar(t,r){return this.x=St(this.x,t,r),this.y=St(this.y,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(St(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y;return r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this}rotateAround(t,r){let i=Math.cos(r),n=Math.sin(r),a=this.x-t.x,s=this.y-t.y;return this.x=a*i-s*n+t.x,this.y=a*n+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_i=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,n,a,s){let o=r[i+0],l=r[i+1],c=r[i+2],h=r[i+3],d=n[a+0],f=n[a+1],x=n[a+2],v=n[a+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(s===1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=v;return}if(h!==v||o!==d||l!==f||c!==x){let m=1-s,g=o*d+l*f+c*x+h*v,u=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let _=Math.sqrt(y),M=Math.atan2(_,g*u);m=Math.sin(m*M)/_,s=Math.sin(s*M)/_}let p=s*u;if(o=o*m+d*p,l=l*m+f*p,c=c*m+x*p,h=h*m+v*p,m===1-s){let _=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=_,l*=_,c*=_,h*=_}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,r,i,n,a){let s=r[i],o=r[i+1],l=r[i+2],c=r[i+3],h=n[a],d=n[a+1],f=n[a+2],x=n[a+3];return e[t]=s*x+c*h+o*f-l*d,e[t+1]=o*x+c*d+l*h-s*f,e[t+2]=l*x+c*f+s*d-o*h,e[t+3]=c*x-s*h-o*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,n=e._z,a=e._order,s=Math.cos,o=Math.sin,l=s(r/2),c=s(i/2),h=s(n/2),d=o(r/2),f=o(i/2),x=o(n/2);switch(a){case"XYZ":this._x=d*c*h+l*f*x,this._y=l*f*h-d*c*x,this._z=l*c*x+d*f*h,this._w=l*c*h-d*f*x;break;case"YXZ":this._x=d*c*h+l*f*x,this._y=l*f*h-d*c*x,this._z=l*c*x-d*f*h,this._w=l*c*h+d*f*x;break;case"ZXY":this._x=d*c*h-l*f*x,this._y=l*f*h+d*c*x,this._z=l*c*x+d*f*h,this._w=l*c*h-d*f*x;break;case"ZYX":this._x=d*c*h-l*f*x,this._y=l*f*h+d*c*x,this._z=l*c*x-d*f*h,this._w=l*c*h+d*f*x;break;case"YZX":this._x=d*c*h+l*f*x,this._y=l*f*h+d*c*x,this._z=l*c*x-d*f*h,this._w=l*c*h-d*f*x;break;case"XZY":this._x=d*c*h-l*f*x,this._y=l*f*h-d*c*x,this._z=l*c*x+d*f*h,this._w=l*c*h+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],n=t[8],a=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=r+s+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-o)*f,this._y=(n-l)*f,this._z=(a-i)*f}else if(r>s&&r>h){let f=2*Math.sqrt(1+r-s-h);this._w=(c-o)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(n+l)/f}else if(s>h){let f=2*Math.sqrt(1+s-r-h);this._w=(n-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(o+c)/f}else{let f=2*Math.sqrt(1+h-r-s);this._w=(a-i)/f,this._x=(n+l)/f,this._y=(o+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,n=e._z,a=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=r*c+a*s+i*l-n*o,this._y=i*c+a*o+n*s-r*l,this._z=n*c+a*l+r*o-i*s,this._w=a*c-r*s-i*o-n*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let r=this._x,i=this._y,n=this._z,a=this._w,s=a*e._w+r*e._x+i*e._y+n*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=r,this._y=i,this._z=n,this;let o=1-s*s;if(o<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*r+t*this._x,this._y=f*i+t*this._y,this._z=f*n+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,s),h=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=a*h+this._w*d,this._x=r*h+this._x*d,this._y=i*h+this._y*d,this._z=n*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),n=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class mm{constructor(t=0,r=0,i=0){mm.prototype.isVector3=!0,this.x=t,this.y=r,this.z=i}set(t,r,i){return i===void 0&&(i=this.z),this.x=t,this.y=r,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,r){return this.x=t.x*r.x,this.y=t.y*r.y,this.z=t.z*r.z,this}applyEuler(t){return this.applyQuaternion(np.setFromEuler(t))}applyAxisAngle(t,r){return this.applyQuaternion(np.setFromAxisAngle(t,r))}applyMatrix3(t){let r=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*r+a[3]*i+a[6]*n,this.y=a[1]*r+a[4]*i+a[7]*n,this.z=a[2]*r+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let r=this.x,i=this.y,n=this.z,a=t.elements,s=1/(a[3]*r+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*r+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*r+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*r+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(t){let r=this.x,i=this.y,n=this.z,a=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*n-o*i),h=2*(o*r-a*n),d=2*(a*i-s*r);return this.x=r+l*c+s*d-o*h,this.y=i+l*h+o*c-a*d,this.z=n+l*d+a*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let r=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*r+a[4]*i+a[8]*n,this.y=a[1]*r+a[5]*i+a[9]*n,this.z=a[2]*r+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,r){return this.x=St(this.x,t.x,r.x),this.y=St(this.y,t.y,r.y),this.z=St(this.z,t.z,r.z),this}clampScalar(t,r){return this.x=St(this.x,t,r),this.y=St(this.y,t,r),this.z=St(this.z,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,r){let i=t.x,n=t.y,a=t.z,s=r.x,o=r.y,l=r.z;return this.x=n*l-a*o,this.y=a*s-i*l,this.z=i*o-n*s,this}projectOnVector(t){let r=t.lengthSq();if(r===0)return this.set(0,0,0);let i=t.dot(this)/r;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mu.copy(this).projectOnVector(t),this.sub(Mu)}reflect(t){return this.sub(Mu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(St(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return r*r+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,r,i){let n=Math.sin(r)*t;return this.x=n*Math.sin(i),this.y=Math.cos(r)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,r,i){return this.x=t*Math.sin(r),this.y=i,this.z=t*Math.cos(r),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(t){let r=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=r,this.y=i,this.z=n,this}setFromMatrixColumn(t,r){return this.fromArray(t.elements,r*4)}setFromMatrix3Column(t,r){return this.fromArray(t.elements,r*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,r=Math.random()*2-1,i=Math.sqrt(1-r*r);return this.x=i*Math.cos(t),this.y=r,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Mu=new X,np=new _i,pt=class gm{constructor(t,r,i,n,a,s,o,l,c){gm.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,r,i,n,a,s,o,l,c)}set(t,r,i,n,a,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=r,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],this}extractBasis(t,r,i){return t.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let r=t.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,n=r.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],x=i[5],v=i[8],m=n[0],g=n[3],u=n[6],y=n[1],p=n[4],_=n[7],M=n[2],b=n[5],S=n[8];return a[0]=s*m+o*y+l*M,a[3]=s*g+o*p+l*b,a[6]=s*u+o*_+l*S,a[1]=c*m+h*y+d*M,a[4]=c*g+h*p+d*b,a[7]=c*u+h*_+d*S,a[2]=f*m+x*y+v*M,a[5]=f*g+x*p+v*b,a[8]=f*u+x*_+v*S,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[3]*=t,r[6]*=t,r[1]*=t,r[4]*=t,r[7]*=t,r[2]*=t,r[5]*=t,r[8]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return r*s*h-r*o*c-i*a*h+i*o*l+n*a*c-n*s*l}invert(){let t=this.elements,r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,f=o*l-h*a,x=c*a-s*l,v=r*d+i*f+n*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/v;return t[0]=d*m,t[1]=(n*c-h*i)*m,t[2]=(o*i-n*s)*m,t[3]=f*m,t[4]=(h*r-n*l)*m,t[5]=(n*a-o*r)*m,t[6]=x*m,t[7]=(i*l-c*r)*m,t[8]=(s*r-i*a)*m,this}transpose(){let t,r=this.elements;return t=r[1],r[1]=r[3],r[3]=t,t=r[2],r[2]=r[6],r[6]=t,t=r[5],r[5]=r[7],r[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let r=this.elements;return t[0]=r[0],t[1]=r[3],t[2]=r[6],t[3]=r[1],t[4]=r[4],t[5]=r[7],t[6]=r[2],t[7]=r[5],t[8]=r[8],this}setUvTransform(t,r,i,n,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+t,-n*c,n*l,-n*(-c*s+l*o)+o+r,0,0,1),this}scale(t,r){return this.premultiply(Su.makeScale(t,r)),this}rotate(t){return this.premultiply(Su.makeRotation(-t)),this}translate(t,r){return this.premultiply(Su.makeTranslation(t,r)),this}makeTranslation(t,r){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,r,0,0,1),this}makeRotation(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,i,r,0,0,0,1),this}makeScale(t,r){return this.set(t,0,0,0,r,0,0,0,1),this}equals(t){let r=this.elements,i=t.elements;for(let n=0;n<9;n++)if(r[n]!==i[n])return!1;return!0}fromArray(t,r=0){for(let i=0;i<9;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Su=new pt;function vm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Il(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Xv(){let e=Il("canvas");return e.style.display="block",e}var ap={};function lo(e){e in ap||(ap[e]=!0,console.warn(e))}function Zv(e,t,r){return new Promise(function(i,n){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:n();break;case e.TIMEOUT_EXPIRED:setTimeout(a,r);break;default:i()}}setTimeout(a,r)})}var sp=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),op=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yv(){let e={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===zt&&(n.r=ln(n.r),n.g=ln(n.g),n.b=ln(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===zt&&(n.r=Ka(n.r),n.g=Ka(n.g),n.b=Ka(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===kn?Rl:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return lo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return lo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(n,a)}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[ts]:{primaries:t,whitePoint:i,transfer:Rl,toXYZ:sp,fromXYZ:op,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:or},outputColorSpaceConfig:{drawingBufferColorSpace:or}},[or]:{primaries:t,whitePoint:i,transfer:zt,toXYZ:sp,fromXYZ:op,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:or}}}),e}var Lt=Yv();function ln(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ka(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ra,Kv=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ra===void 0&&(Ra=Il("canvas")),Ra.width=e.width,Ra.height=e.height;let i=Ra.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),r=Ra}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Il("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),n=i.data;for(let a=0;a<n.length;a++)n[a]=ln(n[a]/255)*255;return r.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ln(t[r]/255)*255):t[r]=ln(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Jv=0,ed=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jv++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let n;if(Array.isArray(i)){n=[];for(let a=0,s=i.length;a<s;a++)i[a].isDataTexture?n.push(wu(i[a].image)):n.push(wu(i[a]))}else n=wu(i);r.url=n}return t||(e.images[this.uuid]=r),r}};function wu(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Kv.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Qv=0,Tu=new X,yi=class Tl extends is{constructor(t=Tl.DEFAULT_IMAGE,r=Tl.DEFAULT_MAPPING,i=aa,n=aa,a=ai,s=sa,o=xi,l=Ui,c=Tl.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qv++}),this.uuid=zn(),this.name="",this.source=new ed(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tu).x}get height(){return this.source.getSize(Tu).y}get depth(){return this.source.getSize(Tu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let i=t[r];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let n=this[r];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${r}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[r]=i}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==im)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hh:t.x=t.x-Math.floor(t.x);break;case aa:t.x=t.x<0?0:1;break;case dh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hh:t.y=t.y-Math.floor(t.y);break;case aa:t.y=t.y<0?0:1;break;case dh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yi.DEFAULT_IMAGE=null;yi.DEFAULT_MAPPING=im;yi.DEFAULT_ANISOTROPY=1;var Et=class xm{constructor(t=0,r=0,i=0,n=1){xm.prototype.isVector4=!0,this.x=t,this.y=r,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,r,i,n){return this.x=t,this.y=r,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this.w=t.w+r.w,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this.w+=t.w*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this.w=t.w-r.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let r=this.x,i=this.y,n=this.z,a=this.w,s=t.elements;return this.x=s[0]*r+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*r+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*r+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*r+s[7]*i+s[11]*n+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let r=Math.sqrt(1-t.w*t.w);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let r,i,n,a,s=t.elements,o=s[0],l=s[4],c=s[8],h=s[1],d=s[5],f=s[9],x=s[2],v=s[6],m=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-x)<.01&&Math.abs(f-v)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+x)<.1&&Math.abs(f+v)<.1&&Math.abs(o+d+m-3)<.1)return this.set(1,0,0,0),this;r=Math.PI;let u=(o+1)/2,y=(d+1)/2,p=(m+1)/2,_=(l+h)/4,M=(c+x)/4,b=(f+v)/4;return u>y&&u>p?u<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(u),n=_/i,a=M/i):y>p?y<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(y),i=_/n,a=b/n):p<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(p),i=M/a,n=b/a),this.set(i,n,a,r),this}let g=Math.sqrt((v-f)*(v-f)+(c-x)*(c-x)+(h-l)*(h-l));return Math.abs(g)<.001&&(g=1),this.x=(v-f)/g,this.y=(c-x)/g,this.z=(h-l)/g,this.w=Math.acos((o+d+m-1)/2),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,r){return this.x=St(this.x,t.x,r.x),this.y=St(this.y,t.y,r.y),this.z=St(this.z,t.z,r.z),this.w=St(this.w,t.w,r.w),this}clampScalar(t,r){return this.x=St(this.x,t,r),this.y=St(this.y,t,r),this.z=St(this.z,t,r),this.w=St(this.w,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this.w+=(t.w-this.w)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this.w=t.w+(r.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this.w=t[r+3],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t[r+3]=this.w,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this.w=t.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ex=class extends is{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);let i={width:e,height:t,depth:r.depth},n=new yi(i);this.textures=[];let a=r.count;for(let s=0;s<a;s++)this.textures[s]=n.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,n=this.textures.length;i<n;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=r,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new ed(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends ex{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},_m=class extends yi{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Zr,this.minFilter=Zr,this.wrapR=aa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},tx=class extends yi{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Zr,this.minFilter=Zr,this.wrapR=aa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},oa=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let n=r.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=n.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(n,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zo.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Zo.copy(r.boundingBox)),Zo.applyMatrix4(e.matrixWorld),this.union(Zo)}let i=e.children;for(let n=0,a=i.length;n<a;n++)this.expandByObject(i[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Yo.subVectors(this.max,Xs),La.subVectors(e.a,Xs),Ia.subVectors(e.b,Xs),Pa.subVectors(e.c,Xs),Rn.subVectors(Ia,La),Ln.subVectors(Pa,Ia),Zn.subVectors(La,Pa);let t=[0,-Rn.z,Rn.y,0,-Ln.z,Ln.y,0,-Zn.z,Zn.y,Rn.z,0,-Rn.x,Ln.z,0,-Ln.x,Zn.z,0,-Zn.x,-Rn.y,Rn.x,0,-Ln.y,Ln.x,0,-Zn.y,Zn.x,0];return!Eu(t,La,Ia,Pa,Yo)||(t=[1,0,0,0,1,0,0,0,1],!Eu(t,La,Ia,Pa,Yo))?!1:(Ko.crossVectors(Rn,Ln),t=[Ko.x,Ko.y,Ko.z],Eu(t,La,Ia,Pa,Yo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(en[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),en[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),en[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),en[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),en[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),en[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),en[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),en[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(en),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},en=[new X,new X,new X,new X,new X,new X,new X,new X],mi=new X,Zo=new oa,La=new X,Ia=new X,Pa=new X,Rn=new X,Ln=new X,Zn=new X,Xs=new X,Yo=new X,Ko=new X,Yn=new X;function Eu(e,t,r,i,n){for(let a=0,s=e.length-3;a<=s;a+=3){Yn.fromArray(e,a);let o=n.x*Math.abs(Yn.x)+n.y*Math.abs(Yn.y)+n.z*Math.abs(Yn.z),l=t.dot(Yn),c=r.dot(Yn),h=i.dot(Yn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var rx=new oa,Zs=new X,Au=new X,kl=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):rx.setFromPoints(e).getCenter(r);let i=0;for(let n=0,a=e.length;n<a;n++)i=Math.max(i,r.distanceToSquared(e[n]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);let t=Zs.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(Zs,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Au.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(Au)),this.expandByPoint(Zs.copy(e.center).sub(Au))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tn=new X,Cu=new X,Jo=new X,In=new X,Ru=new X,Qo=new X,Lu=new X,ym=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tn.copy(this.origin).addScaledVector(this.direction,t),tn.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){Cu.copy(e).add(t).multiplyScalar(.5),Jo.copy(t).sub(e).normalize(),In.copy(this.origin).sub(Cu);let n=e.distanceTo(t)*.5,a=-this.direction.dot(Jo),s=In.dot(this.direction),o=-In.dot(Jo),l=In.lengthSq(),c=Math.abs(1-a*a),h,d,f,x;if(c>0)if(h=a*o-s,d=a*s-o,x=n*c,h>=0)if(d>=-x)if(d<=x){let v=1/c;h*=v,d*=v,f=h*(h+a*d+2*s)+d*(a*h+d+2*o)+l}else d=n,h=Math.max(0,-(a*d+s)),f=-h*h+d*(d+2*o)+l;else d=-n,h=Math.max(0,-(a*d+s)),f=-h*h+d*(d+2*o)+l;else d<=-x?(h=Math.max(0,-(-a*n+s)),d=h>0?-n:Math.min(Math.max(-n,-o),n),f=-h*h+d*(d+2*o)+l):d<=x?(h=0,d=Math.min(Math.max(-n,-o),n),f=d*(d+2*o)+l):(h=Math.max(0,-(a*n+s)),d=h>0?n:Math.min(Math.max(-n,-o),n),f=-h*h+d*(d+2*o)+l);else d=a>0?-n:n,h=Math.max(0,-(a*d+s)),f=-h*h+d*(d+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Cu).addScaledVector(Jo,d),f}intersectSphere(e,t){tn.subVectors(e.center,this.origin);let r=tn.dot(this.direction),i=tn.dot(tn)-r*r,n=e.radius*e.radius;if(i>n)return null;let a=Math.sqrt(n-i),s=r-a,o=r+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,n,a,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(r=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(r=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),c>=0?(n=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(n=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),r>a||n>i||((n>r||isNaN(r))&&(r=n),(a<i||isNaN(i))&&(i=a),h>=0?(s=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(s=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),r>o||s>i)||((s>r||r!==r)&&(r=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,tn)!==null}intersectTriangle(e,t,r,i,n){Ru.subVectors(t,e),Qo.subVectors(r,e),Lu.crossVectors(Ru,Qo);let a=this.direction.dot(Lu),s;if(a>0){if(i)return null;s=1}else if(a<0)s=-1,a=-a;else return null;In.subVectors(this.origin,e);let o=s*this.direction.dot(Qo.crossVectors(In,Qo));if(o<0)return null;let l=s*this.direction.dot(Ru.cross(In));if(l<0||o+l>a)return null;let c=-s*In.dot(Lu);return c<0?null:this.at(c/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class $h{constructor(t,r,i,n,a,s,o,l,c,h,d,f,x,v,m,g){$h.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,n,a,s,o,l,c,h,d,f,x,v,m,g)}set(t,r,i,n,a,s,o,l,c,h,d,f,x,v,m,g){let u=this.elements;return u[0]=t,u[4]=r,u[8]=i,u[12]=n,u[1]=a,u[5]=s,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=x,u[7]=v,u[11]=m,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $h().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){let r=this.elements,i=t.elements,n=1/Da.setFromMatrixColumn(t,0).length(),a=1/Da.setFromMatrixColumn(t,1).length(),s=1/Da.setFromMatrixColumn(t,2).length();return r[0]=i[0]*n,r[1]=i[1]*n,r[2]=i[2]*n,r[3]=0,r[4]=i[4]*a,r[5]=i[5]*a,r[6]=i[6]*a,r[7]=0,r[8]=i[8]*s,r[9]=i[9]*s,r[10]=i[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,n=t.y,a=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let f=s*h,x=s*d,v=o*h,m=o*d;r[0]=l*h,r[4]=-l*d,r[8]=c,r[1]=x+v*c,r[5]=f-m*c,r[9]=-o*l,r[2]=m-f*c,r[6]=v+x*c,r[10]=s*l}else if(t.order==="YXZ"){let f=l*h,x=l*d,v=c*h,m=c*d;r[0]=f+m*o,r[4]=v*o-x,r[8]=s*c,r[1]=s*d,r[5]=s*h,r[9]=-o,r[2]=x*o-v,r[6]=m+f*o,r[10]=s*l}else if(t.order==="ZXY"){let f=l*h,x=l*d,v=c*h,m=c*d;r[0]=f-m*o,r[4]=-s*d,r[8]=v+x*o,r[1]=x+v*o,r[5]=s*h,r[9]=m-f*o,r[2]=-s*c,r[6]=o,r[10]=s*l}else if(t.order==="ZYX"){let f=s*h,x=s*d,v=o*h,m=o*d;r[0]=l*h,r[4]=v*c-x,r[8]=f*c+m,r[1]=l*d,r[5]=m*c+f,r[9]=x*c-v,r[2]=-c,r[6]=o*l,r[10]=s*l}else if(t.order==="YZX"){let f=s*l,x=s*c,v=o*l,m=o*c;r[0]=l*h,r[4]=m-f*d,r[8]=v*d+x,r[1]=d,r[5]=s*h,r[9]=-o*h,r[2]=-c*h,r[6]=x*d+v,r[10]=f-m*d}else if(t.order==="XZY"){let f=s*l,x=s*c,v=o*l,m=o*c;r[0]=l*h,r[4]=-d,r[8]=c*h,r[1]=f*d+m,r[5]=s*h,r[9]=x*d-v,r[2]=v*d-x,r[6]=o*h,r[10]=m*d+f}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ix,t,nx)}lookAt(t,r,i){let n=this.elements;return qr.subVectors(t,r),qr.lengthSq()===0&&(qr.z=1),qr.normalize(),Pn.crossVectors(i,qr),Pn.lengthSq()===0&&(Math.abs(i.z)===1?qr.x+=1e-4:qr.z+=1e-4,qr.normalize(),Pn.crossVectors(i,qr)),Pn.normalize(),el.crossVectors(qr,Pn),n[0]=Pn.x,n[4]=el.x,n[8]=qr.x,n[1]=Pn.y,n[5]=el.y,n[9]=qr.y,n[2]=Pn.z,n[6]=el.z,n[10]=qr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,n=r.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],x=i[13],v=i[2],m=i[6],g=i[10],u=i[14],y=i[3],p=i[7],_=i[11],M=i[15],b=n[0],S=n[4],E=n[8],w=n[12],T=n[1],C=n[5],R=n[9],A=n[13],L=n[2],U=n[6],P=n[10],z=n[14],I=n[3],O=n[7],V=n[11],W=n[15];return a[0]=s*b+o*T+l*L+c*I,a[4]=s*S+o*C+l*U+c*O,a[8]=s*E+o*R+l*P+c*V,a[12]=s*w+o*A+l*z+c*W,a[1]=h*b+d*T+f*L+x*I,a[5]=h*S+d*C+f*U+x*O,a[9]=h*E+d*R+f*P+x*V,a[13]=h*w+d*A+f*z+x*W,a[2]=v*b+m*T+g*L+u*I,a[6]=v*S+m*C+g*U+u*O,a[10]=v*E+m*R+g*P+u*V,a[14]=v*w+m*A+g*z+u*W,a[3]=y*b+p*T+_*L+M*I,a[7]=y*S+p*C+_*U+M*O,a[11]=y*E+p*R+_*P+M*V,a[15]=y*w+p*A+_*z+M*W,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],n=t[8],a=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],x=t[14],v=t[3],m=t[7],g=t[11],u=t[15];return v*(+a*l*d-n*c*d-a*o*f+i*c*f+n*o*x-i*l*x)+m*(+r*l*x-r*c*f+a*s*f-n*s*x+n*c*h-a*l*h)+g*(+r*c*d-r*o*x-a*s*d+i*s*x+a*o*h-i*c*h)+u*(-n*o*h-r*l*d+r*o*f+n*s*d-i*s*f+i*l*h)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=r,n[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],x=t[11],v=t[12],m=t[13],g=t[14],u=t[15],y=d*g*c-m*f*c+m*l*x-o*g*x-d*l*u+o*f*u,p=v*f*c-h*g*c-v*l*x+s*g*x+h*l*u-s*f*u,_=h*m*c-v*d*c+v*o*x-s*m*x-h*o*u+s*d*u,M=v*d*l-h*m*l-v*o*f+s*m*f+h*o*g-s*d*g,b=r*y+i*p+n*_+a*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return t[0]=y*S,t[1]=(m*f*a-d*g*a-m*n*x+i*g*x+d*n*u-i*f*u)*S,t[2]=(o*g*a-m*l*a+m*n*c-i*g*c-o*n*u+i*l*u)*S,t[3]=(d*l*a-o*f*a-d*n*c+i*f*c+o*n*x-i*l*x)*S,t[4]=p*S,t[5]=(h*g*a-v*f*a+v*n*x-r*g*x-h*n*u+r*f*u)*S,t[6]=(v*l*a-s*g*a-v*n*c+r*g*c+s*n*u-r*l*u)*S,t[7]=(s*f*a-h*l*a+h*n*c-r*f*c-s*n*x+r*l*x)*S,t[8]=_*S,t[9]=(v*d*a-h*m*a-v*i*x+r*m*x+h*i*u-r*d*u)*S,t[10]=(s*m*a-v*o*a+v*i*c-r*m*c-s*i*u+r*o*u)*S,t[11]=(h*o*a-s*d*a-h*i*c+r*d*c+s*i*x-r*o*x)*S,t[12]=M*S,t[13]=(h*m*n-v*d*n+v*i*f-r*m*f-h*i*g+r*d*g)*S,t[14]=(v*o*n-s*m*n-v*i*l+r*m*l+s*i*g-r*o*g)*S,t[15]=(s*d*n-h*o*n+h*i*l-r*d*l-s*i*f+r*o*f)*S,this}scale(t){let r=this.elements,i=t.x,n=t.y,a=t.z;return r[0]*=i,r[4]*=n,r[8]*=a,r[1]*=i,r[5]*=n,r[9]*=a,r[2]*=i,r[6]*=n,r[10]*=a,r[3]*=i,r[7]*=n,r[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,n))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),n=Math.sin(r),a=1-i,s=t.x,o=t.y,l=t.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*s,0,c*l-n*o,h*l+n*s,a*l*l+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,n,a,s){return this.set(1,i,a,0,t,1,s,0,r,n,1,0,0,0,0,1),this}compose(t,r,i){let n=this.elements,a=r._x,s=r._y,o=r._z,l=r._w,c=a+a,h=s+s,d=o+o,f=a*c,x=a*h,v=a*d,m=s*h,g=s*d,u=o*d,y=l*c,p=l*h,_=l*d,M=i.x,b=i.y,S=i.z;return n[0]=(1-(m+u))*M,n[1]=(x+_)*M,n[2]=(v-p)*M,n[3]=0,n[4]=(x-_)*b,n[5]=(1-(f+u))*b,n[6]=(g+y)*b,n[7]=0,n[8]=(v+p)*S,n[9]=(g-y)*S,n[10]=(1-(f+m))*S,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,r,i){let n=this.elements,a=Da.set(n[0],n[1],n[2]).length(),s=Da.set(n[4],n[5],n[6]).length(),o=Da.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],gi.copy(this);let l=1/a,c=1/s,h=1/o;return gi.elements[0]*=l,gi.elements[1]*=l,gi.elements[2]*=l,gi.elements[4]*=c,gi.elements[5]*=c,gi.elements[6]*=c,gi.elements[8]*=h,gi.elements[9]*=h,gi.elements[10]*=h,r.setFromRotationMatrix(gi),i.x=a,i.y=s,i.z=o,this}makePerspective(t,r,i,n,a,s,o=Ii,l=!1){let c=this.elements,h=2*a/(r-t),d=2*a/(i-n),f=(r+t)/(r-t),x=(i+n)/(i-n),v,m;if(l)v=a/(s-a),m=s*a/(s-a);else if(o===Ii)v=-(s+a)/(s-a),m=-2*s*a/(s-a);else if(o===Ll)v=-s/(s-a),m=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,r,i,n,a,s,o=Ii,l=!1){let c=this.elements,h=2/(r-t),d=2/(i-n),f=-(r+t)/(r-t),x=-(i+n)/(i-n),v,m;if(l)v=1/(s-a),m=s/(s-a);else if(o===Ii)v=-2/(s-a),m=-(s+a)/(s-a);else if(o===Ll)v=-1/(s-a),m=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let n=0;n<16;n++)if(r[n]!==i[n])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},Da=new X,gi=new kt,ix=new X(0,0,0),nx=new X(1,1,1),Pn=new X,el=new X,qr=new X,lp=new kt,cp=new _i,ki=class bm{constructor(t=0,r=0,i=0,n=bm.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,n=this._order){return this._x=t,this._y=r,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let n=t.elements,a=n[0],s=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],f=n[6],x=n[10];switch(r){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(St(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-St(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return lp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lp,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return cp.setFromEuler(this),this.setFromQuaternion(cp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var Mm=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ax=0,up=new X,Ua=new _i,rn=new kt,tl=new X,Ys=new X,sx=new X,ox=new _i,hp=new X(1,0,0),dp=new X(0,1,0),fp=new X(0,0,1),pp={type:"added"},lx={type:"removed"},ka={type:"childadded",child:null},Iu={type:"childremoved",child:null},Or=class El extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=El.DEFAULT_UP.clone();let t=new X,r=new ki,i=new _i,n=new X(1,1,1);function a(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new kt},normalMatrix:{value:new pt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=El.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=El.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return Ua.setFromAxisAngle(t,r),this.quaternion.multiply(Ua),this}rotateOnWorldAxis(t,r){return Ua.setFromAxisAngle(t,r),this.quaternion.premultiply(Ua),this}rotateX(t){return this.rotateOnAxis(hp,t)}rotateY(t){return this.rotateOnAxis(dp,t)}rotateZ(t){return this.rotateOnAxis(fp,t)}translateOnAxis(t,r){return up.copy(t).applyQuaternion(this.quaternion),this.position.add(up.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(hp,t)}translateY(t){return this.translateOnAxis(dp,t)}translateZ(t){return this.translateOnAxis(fp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?tl.copy(t):tl.set(t,r,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(Ys,tl,this.up):rn.lookAt(tl,Ys,this.up),this.quaternion.setFromRotationMatrix(rn),n&&(rn.extractRotation(n.matrixWorld),Ua.setFromRotationMatrix(rn),this.quaternion.premultiply(Ua.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pp),ka.child=t,this.dispatchEvent(ka),ka.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(lx),Iu.child=t,this.dispatchEvent(Iu),Iu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pp),ka.child=t,this.dispatchEvent(ka),ka.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,r);if(a!==void 0)return a}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,sx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,ox,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}traverse(t){t(this);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].updateMatrixWorld(t)}updateWorldMatrix(t,r){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),r===!0){let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(t.animations,l))}}if(r){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),d=s(t.shapes),f=s(t.skeletons),x=s(t.animations),v=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),x.length>0&&(i.animations=x),v.length>0&&(i.nodes=v)}return i.object=n,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Or.DEFAULT_UP=new X(0,1,0);Or.DEFAULT_MATRIX_AUTO_UPDATE=!0;Or.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new X,nn=new X,Pu=new X,an=new X,Na=new X,Fa=new X,mp=new X,Du=new X,Uu=new X,ku=new X,Nu=new Et,Fu=new Et,zu=new Et,ja=class qa{constructor(t=new X,r=new X,i=new X){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,n){n.subVectors(i,r),vi.subVectors(t,r),n.cross(vi);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,r,i,n,a){vi.subVectors(n,r),nn.subVectors(i,r),Pu.subVectors(t,r);let s=vi.dot(vi),o=vi.dot(nn),l=vi.dot(Pu),c=nn.dot(nn),h=nn.dot(Pu),d=s*c-o*o;if(d===0)return a.set(0,0,0),null;let f=1/d,x=(c*l-o*h)*f,v=(s*h-o*l)*f;return a.set(1-x-v,v,x)}static containsPoint(t,r,i,n){return this.getBarycoord(t,r,i,n,an)===null?!1:an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(t,r,i,n,a,s,o,l){return this.getBarycoord(t,r,i,n,an)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,an.x),l.addScaledVector(s,an.y),l.addScaledVector(o,an.z),l)}static getInterpolatedAttribute(t,r,i,n,a,s){return Nu.setScalar(0),Fu.setScalar(0),zu.setScalar(0),Nu.fromBufferAttribute(t,r),Fu.fromBufferAttribute(t,i),zu.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(Nu,a.x),s.addScaledVector(Fu,a.y),s.addScaledVector(zu,a.z),s}static isFrontFacing(t,r,i,n){return vi.subVectors(i,r),nn.subVectors(t,r),vi.cross(nn).dot(n)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,n){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,r,i,n){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),vi.cross(nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return qa.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,i,n,a){return qa.getInterpolation(t,this.a,this.b,this.c,r,i,n,a)}containsPoint(t){return qa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,n=this.b,a=this.c,s,o;Na.subVectors(n,i),Fa.subVectors(a,i),Du.subVectors(t,i);let l=Na.dot(Du),c=Fa.dot(Du);if(l<=0&&c<=0)return r.copy(i);Uu.subVectors(t,n);let h=Na.dot(Uu),d=Fa.dot(Uu);if(h>=0&&d<=h)return r.copy(n);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return s=l/(l-h),r.copy(i).addScaledVector(Na,s);ku.subVectors(t,a);let x=Na.dot(ku),v=Fa.dot(ku);if(v>=0&&x<=v)return r.copy(a);let m=x*c-l*v;if(m<=0&&c>=0&&v<=0)return o=c/(c-v),r.copy(i).addScaledVector(Fa,o);let g=h*v-x*d;if(g<=0&&d-h>=0&&x-v>=0)return mp.subVectors(a,n),o=(d-h)/(d-h+(x-v)),r.copy(n).addScaledVector(mp,o);let u=1/(g+m+f);return s=m*u,o=f*u,r.copy(i).addScaledVector(Na,s).addScaledVector(Fa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Ou(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var Ve=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=or){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Lt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,i=Lt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Lt.colorSpaceToWorking(this,i),this}setHSL(e,t,r,i=Lt.workingColorSpace){if(e=qv(e,1),t=St(t,0,1),r=St(r,0,1),t===0)this.r=this.g=this.b=r;else{let n=r<=.5?r*(1+t):r+t-r*t,a=2*r-n;this.r=Ou(a,n,e+1/3),this.g=Ou(a,n,e),this.b=Ou(a,n,e-1/3)}return Lt.colorSpaceToWorking(this,i),this}setStyle(e,t=or){function r(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=i[1],s=i[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=i[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=or){let r=Sm[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ln(e.r),this.g=ln(e.g),this.b=ln(e.b),this}copyLinearToSRGB(e){return this.r=Ka(e.r),this.g=Ka(e.g),this.b=Ka(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=or){return Lt.workingToColorSpace(Lr.copy(this),e),Math.round(St(Lr.r*255,0,255))*65536+Math.round(St(Lr.g*255,0,255))*256+Math.round(St(Lr.b*255,0,255))}getHexString(e=or){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Lt.workingColorSpace){Lt.workingToColorSpace(Lr.copy(this),t);let r=Lr.r,i=Lr.g,n=Lr.b,a=Math.max(r,i,n),s=Math.min(r,i,n),o,l,c=(s+a)/2;if(s===a)o=0,l=0;else{let h=a-s;switch(l=c<=.5?h/(a+s):h/(2-a-s),a){case r:o=(i-n)/h+(i<n?6:0);break;case i:o=(n-r)/h+2;break;case n:o=(r-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Lt.workingColorSpace){return Lt.workingToColorSpace(Lr.copy(this),t),e.r=Lr.r,e.g=Lr.g,e.b=Lr.b,e}getStyle(e=or){Lt.workingToColorSpace(Lr.copy(this),e);let t=Lr.r,r=Lr.g,i=Lr.b;return e!==or?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,t,r){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(rl);let r=bu(Dn.h,rl.h,t),i=bu(Dn.s,rl.s,t),n=bu(Dn.l,rl.l,t);return this.setHSL(r,i,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,n=e.elements;return this.r=n[0]*t+n[3]*r+n[6]*i,this.g=n[1]*t+n[4]*r+n[7]*i,this.b=n[2]*t+n[5]*r+n[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lr=new Ve;Ve.NAMES=Sm;var cx=0,la=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=Pi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=eh,this.blendDst=th,this.blendEquation=ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Pi&&(r.blending=this.blending),this.side!==On&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==eh&&(r.blendSrc=this.blendSrc),this.blendDst!==th&&(r.blendDst=this.blendDst),this.blendEquation!==ia&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ja&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rp&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ca&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ca&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ca&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(n){let a=[];for(let s in n){let o=n[s];delete o.metadata,a.push(o)}return a}if(t){let n=i(e.textures),a=i(e.images);n.length>0&&(r.textures=n),a.length>0&&(r.images=a)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=new Array(i);for(let n=0;n!==i;++n)r[n]=t[n].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dn=class extends la{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sr=new X,il=new at,ux=0,Qt=class{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ux++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=Vh,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,n=this.itemSize;i<n;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)il.fromBufferAttribute(this,t),il.applyMatrix3(e),this.setXY(t,il.x,il.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix3(e),this.setXYZ(t,sr.x,sr.y,sr.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix4(e),this.setXYZ(t,sr.x,sr.y,sr.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)sr.fromBufferAttribute(this,t),sr.applyNormalMatrix(e),this.setXYZ(t,sr.x,sr.y,sr.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)sr.fromBufferAttribute(this,t),sr.transformDirection(e),this.setXYZ(t,sr.x,sr.y,sr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Li(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Ot(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Li(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Li(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Li(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array),i=Ot(i,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vh&&(e.usage=this.usage),e}},wm=class extends Qt{constructor(e,t,r){super(new Uint16Array(e),t,r)}},Tm=class extends Qt{constructor(e,t,r){super(new Uint32Array(e),t,r)}},Ht=class extends Qt{constructor(e,t,r){super(new Float32Array(e),t,r)}},hx=0,ii=new kt,Hu=new Or,za=new X,Xr=new oa,Ks=new oa,gr=new X,er=class Em extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vm(t)?Tm:wm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new pt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,r,i){return ii.makeTranslation(t,r,i),this.applyMatrix4(ii),this}scale(t,r,i){return ii.makeScale(t,r,i),this.applyMatrix4(ii),this}lookAt(t){return Hu.lookAt(t),Hu.updateMatrix(),this.applyMatrix4(Hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(za).negate(),this.translate(za.x,za.y,za.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let i=[];for(let n=0,a=t.length;n<a;n++){let s=t[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ht(i,3))}else{let i=Math.min(t.length,r.count);for(let n=0;n<i;n++){let a=t[n];r.setXYZ(n,a.x,a.y,a.z||0)}t.length>r.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,n=r.length;i<n;i++){let a=r[i];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(gr.addVectors(this.boundingBox.min,Xr.min),this.boundingBox.expandByPoint(gr),gr.addVectors(this.boundingBox.max,Xr.max),this.boundingBox.expandByPoint(gr)):(this.boundingBox.expandByPoint(Xr.min),this.boundingBox.expandByPoint(Xr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kl);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Xr.setFromBufferAttribute(t),r)for(let a=0,s=r.length;a<s;a++){let o=r[a];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(gr.addVectors(Xr.min,Ks.min),Xr.expandByPoint(gr),gr.addVectors(Xr.max,Ks.max),Xr.expandByPoint(gr)):(Xr.expandByPoint(Ks.min),Xr.expandByPoint(Ks.max))}Xr.getCenter(i);let n=0;for(let a=0,s=t.count;a<s;a++)gr.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(gr));if(r)for(let a=0,s=r.length;a<s;a++){let o=r[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gr.fromBufferAttribute(o,c),l&&(za.fromBufferAttribute(t,c),gr.add(za)),n=Math.max(n,i.distanceToSquared(gr))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=r.position,n=r.normal,a=r.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new X,l[E]=new X;let c=new X,h=new X,d=new X,f=new at,x=new at,v=new at,m=new X,g=new X;function u(E,w,T){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,T),f.fromBufferAttribute(a,E),x.fromBufferAttribute(a,w),v.fromBufferAttribute(a,T),h.sub(c),d.sub(c),x.sub(f),v.sub(f);let C=1/(x.x*v.y-v.x*x.y);isFinite(C)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(C),g.copy(d).multiplyScalar(x.x).addScaledVector(h,-v.x).multiplyScalar(C),o[E].add(m),o[w].add(m),o[T].add(m),l[E].add(g),l[w].add(g),l[T].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,w=y.length;E<w;++E){let T=y[E],C=T.start,R=T.count;for(let A=C,L=C+R;A<L;A+=3)u(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let p=new X,_=new X,M=new X,b=new X;function S(E){M.fromBufferAttribute(n,E),b.copy(M);let w=o[E];p.copy(w),p.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(b,w);let T=_.dot(l[E])<0?-1:1;s.setXYZW(E,p.x,p.y,p.z,T)}for(let E=0,w=y.length;E<w;++E){let T=y[E],C=T.start,R=T.count;for(let A=C,L=C+R;A<L;A+=3)S(t.getX(A+0)),S(t.getX(A+1)),S(t.getX(A+2))}}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let f=0,x=i.count;f<x;f++)i.setXYZ(f,0,0,0);let n=new X,a=new X,s=new X,o=new X,l=new X,c=new X,h=new X,d=new X;if(t)for(let f=0,x=t.count;f<x;f+=3){let v=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(r,v),a.fromBufferAttribute(r,m),s.fromBufferAttribute(r,g),h.subVectors(s,a),d.subVectors(n,a),h.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,x=r.count;f<x;f+=3)n.fromBufferAttribute(r,f+0),a.fromBufferAttribute(r,f+1),s.fromBufferAttribute(r,f+2),h.subVectors(s,a),d.subVectors(n,a),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)gr.fromBufferAttribute(t,r),gr.normalize(),t.setXYZ(r,gr.x,gr.y,gr.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),x=0,v=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?x=l[m]*o.data.stride+o.offset:x=l[m]*h;for(let u=0;u<h;u++)f[v++]=c[x++]}return new Qt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new Em,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);r.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],x=t(f,i);l.push(x)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];r.addGroup(c.start,c.count,c.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let x=c[d];h.push(x.toJSON(t.data))}h.length>0&&(n[l]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(r))}let a=t.morphAttributes;for(let c in a){let h=[],d=a[c];for(let f=0,x=d.length;f<x;f++)h.push(d[f].clone(r));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},gp=new kt,Kn=new ym,nl=new kl,vp=new X,al=new X,sl=new X,ol=new X,Bu=new X,ll=new X,xp=new X,cl=new X,Ft=class extends Or{constructor(e=new er,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,n=r.length;i<n;i++){let a=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let r=this.geometry,i=r.attributes.position,n=r.morphAttributes.position,a=r.morphTargetsRelative;t.fromBufferAttribute(i,e);let s=this.morphTargetInfluences;if(n&&s){ll.set(0,0,0);for(let o=0,l=n.length;o<l;o++){let c=s[o],h=n[o];c!==0&&(Bu.fromBufferAttribute(h,e),a?ll.addScaledVector(Bu,c):ll.addScaledVector(Bu.sub(t),c))}t.add(ll)}return t}raycast(e,t){let r=this.geometry,i=this.material,n=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),nl.copy(r.boundingSphere),nl.applyMatrix4(n),Kn.copy(e.ray).recast(e.near),!(nl.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(nl,vp)===null||Kn.origin.distanceToSquared(vp)>(e.far-e.near)**2))&&(gp.copy(n).invert(),Kn.copy(e.ray).applyMatrix4(gp),!(r.boundingBox!==null&&Kn.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Kn)))}_computeIntersections(e,t,r){let i,n=this.geometry,a=this.material,s=n.index,o=n.attributes.position,l=n.attributes.uv,c=n.attributes.uv1,h=n.attributes.normal,d=n.groups,f=n.drawRange;if(s!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let m=d[x],g=a[m.materialIndex],u=Math.max(m.start,f.start),y=Math.min(s.count,Math.min(m.start+m.count,f.start+f.count));for(let p=u,_=y;p<_;p+=3){let M=s.getX(p),b=s.getX(p+1),S=s.getX(p+2);i=ul(this,g,e,r,l,c,h,M,b,S),i&&(i.faceIndex=Math.floor(p/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),v=Math.min(s.count,f.start+f.count);for(let m=x,g=v;m<g;m+=3){let u=s.getX(m),y=s.getX(m+1),p=s.getX(m+2);i=ul(this,a,e,r,l,c,h,u,y,p),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let m=d[x],g=a[m.materialIndex],u=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let p=u,_=y;p<_;p+=3){let M=p,b=p+1,S=p+2;i=ul(this,g,e,r,l,c,h,M,b,S),i&&(i.faceIndex=Math.floor(p/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=x,g=v;m<g;m+=3){let u=m,y=m+1,p=m+2;i=ul(this,a,e,r,l,c,h,u,y,p),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function dx(e,t,r,i,n,a,s,o){let l;if(t.side===vr?l=i.intersectTriangle(s,a,n,!0,o):l=i.intersectTriangle(n,a,s,t.side===On,o),l===null)return null;cl.copy(o),cl.applyMatrix4(e.matrixWorld);let c=r.ray.origin.distanceTo(cl);return c<r.near||c>r.far?null:{distance:c,point:cl.clone(),object:e}}function ul(e,t,r,i,n,a,s,o,l,c){e.getVertexPosition(o,al),e.getVertexPosition(l,sl),e.getVertexPosition(c,ol);let h=dx(e,t,r,i,al,sl,ol,xp);if(h){let d=new X;ja.getBarycoord(xp,al,sl,ol,d),n&&(h.uv=ja.getInterpolatedAttribute(n,o,l,c,d,new at)),a&&(h.uv1=ja.getInterpolatedAttribute(a,o,l,c,d,new at)),s&&(h.normal=ja.getInterpolatedAttribute(s,o,l,c,d,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new X,materialIndex:0};ja.getNormal(al,sl,ol,f.normal),h.face=f,h.barycoord=d}return h}var uo=class Am extends er{constructor(t=1,r=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=0,x=0;v("z","y","x",-1,-1,i,r,t,s,a,0),v("z","y","x",1,-1,i,r,-t,s,a,1),v("x","z","y",1,1,t,i,r,n,s,2),v("x","z","y",1,-1,t,i,-r,n,s,3),v("x","y","z",1,-1,t,r,i,n,a,4),v("x","y","z",-1,-1,t,r,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(d,2));function v(m,g,u,y,p,_,M,b,S,E,w){let T=_/S,C=M/E,R=_/2,A=M/2,L=b/2,U=S+1,P=E+1,z=0,I=0,O=new X;for(let V=0;V<P;V++){let W=V*C-A;for(let Q=0;Q<U;Q++){let be=Q*T-R;O[m]=be*y,O[g]=W*p,O[u]=L,c.push(O.x,O.y,O.z),O[m]=0,O[g]=0,O[u]=b>0?1:-1,h.push(O.x,O.y,O.z),d.push(Q/S),d.push(1-V/E),z+=1}}for(let V=0;V<E;V++)for(let W=0;W<S;W++){let Q=f+W+U*V,be=f+W+U*(V+1),me=f+(W+1)+U*(V+1),$=f+(W+1)+U*V;l.push(Q,be,$),l.push(be,me,$),I+=6}o.addGroup(x,I,w),x+=I,f+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Am(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let n=e[r][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=n.clone():Array.isArray(n)?t[r][i]=n.slice():t[r][i]=n}}return t}function zr(e){let t={};for(let r=0;r<e.length;r++){let i=rs(e[r]);for(let n in i)t[n]=i[n]}return t}function fx(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function Cm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Lt.workingColorSpace}var px={clone:rs,merge:zr},mx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xr=class extends la{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mx,this.fragmentShader=gx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=fx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let n=this.uniforms[i].value;n&&n.isTexture?t.uniforms[i]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[i]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[i]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[i]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[i]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[i]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[i]={type:"m4",value:n.toArray()}:t.uniforms[i]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}},Rm=class extends Or{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=new X,_p=new at,yp=new at,ni=class extends Rm{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gh*2*Math.atan(Math.tan(yu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,_p,yp),t.subVectors(yp,_p)}setViewOffset(e,t,r,i,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yu*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,n=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;n+=a.offsetX*i/o,t-=a.offsetY*r/l,i*=a.width/o,r*=a.height/l}let s=this.filmOffset;s!==0&&(n+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+i,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Oa=-90,Ha=1,vx=class extends Or{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ni(Oa,Ha,e,t);i.layers=this.layers,this.add(i);let n=new ni(Oa,Ha,e,t);n.layers=this.layers,this.add(n);let a=new ni(Oa,Ha,e,t);a.layers=this.layers,this.add(a);let s=new ni(Oa,Ha,e,t);s.layers=this.layers,this.add(s);let o=new ni(Oa,Ha,e,t);o.layers=this.layers,this.add(o);let l=new ni(Oa,Ha,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,n,a,s,o]=t;for(let l of t)this.remove(l);if(e===Ii)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ll)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,s,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,i),e.render(t,n),e.setRenderTarget(r,1,i),e.render(t,a),e.setRenderTarget(r,2,i),e.render(t,s),e.setRenderTarget(r,3,i),e.render(t,o),e.setRenderTarget(r,4,i),e.render(t,l),r.texture.generateMipmaps=v,e.setRenderTarget(r,5,i),e.render(t,c),e.setRenderTarget(h,d,f),e.xr.enabled=x,r.texture.needsPMREMUpdate=!0}},Lm=class extends yi{constructor(e=[],t=Qa,r,i,n,a,s,o,l,c){super(e,t,r,i,n,a,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xx=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new Lm(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new uo(5,5,5),n=new xr({name:"CubemapFromEquirect",uniforms:rs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:vr,blending:Nn});n.uniforms.tEquirect.value=t;let a=new Ft(i,n),s=t.minFilter;return t.minFilter===sa&&(t.minFilter=ai),new vx(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,r=!0,i=!0){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,r,i);e.setRenderTarget(n)}},Za=class extends Or{constructor(){super(),this.isGroup=!0,this.type="Group"}},_x={type:"move"},Vu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Za,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Za,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Za,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,n=null,a=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,r),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&n!==null&&(i=n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(_x)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Za;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},Im=class Pm{constructor(t,r=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ve(t),this.near=r,this.far=i}clone(){return new Pm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ns=class extends Or{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},yx=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vh,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let i=0,n=this.stride;i<n;i++)this.array[e+i]=t.array[r+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fr=new X,bp=class Dm{constructor(t,r,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=r,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let r=0,i=this.data.count;r<i;r++)Fr.fromBufferAttribute(this,r),Fr.applyMatrix4(t),this.setXYZ(r,Fr.x,Fr.y,Fr.z);return this}applyNormalMatrix(t){for(let r=0,i=this.count;r<i;r++)Fr.fromBufferAttribute(this,r),Fr.applyNormalMatrix(t),this.setXYZ(r,Fr.x,Fr.y,Fr.z);return this}transformDirection(t){for(let r=0,i=this.count;r<i;r++)Fr.fromBufferAttribute(this,r),Fr.transformDirection(t),this.setXYZ(r,Fr.x,Fr.y,Fr.z);return this}getComponent(t,r){let i=this.array[t*this.data.stride+this.offset+r];return this.normalized&&(i=Li(i,this.array)),i}setComponent(t,r,i){return this.normalized&&(i=Ot(i,this.array)),this.data.array[t*this.data.stride+this.offset+r]=i,this}setX(t,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[t*this.data.stride+this.offset]=r,this}setY(t,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[t*this.data.stride+this.offset+1]=r,this}setZ(t,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[t*this.data.stride+this.offset+2]=r,this}setW(t,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[t*this.data.stride+this.offset+3]=r,this}getX(t){let r=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(r=Li(r,this.array)),r}getY(t){let r=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(r=Li(r,this.array)),r}getZ(t){let r=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(r=Li(r,this.array)),r}getW(t){let r=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(r=Li(r,this.array)),r}setXY(t,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(r=Ot(r,this.array),i=Ot(i,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this}setXYZ(t,r,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(r=Ot(r,this.array),i=Ot(i,this.array),n=Ot(n,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,r,i,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(r=Ot(r,this.array),i=Ot(i,this.array),n=Ot(n,this.array),a=Ot(a,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)r.push(this.data.array[n+a])}return new Qt(new this.array.constructor(r),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Dm(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)r.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:r,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},td=class extends la{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ba,Js=new X,Va=new X,Ga=new X,$a=new at,Qs=new at,Um=new kt,hl=new X,eo=new X,dl=new X,Mp=new at,Gu=new at,Sp=new at,km=class extends Or{constructor(e=new td){if(super(),this.isSprite=!0,this.type="Sprite",Ba===void 0){Ba=new er;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new yx(t,5);Ba.setIndex([0,1,2,0,2,3]),Ba.setAttribute("position",new bp(r,3,0,!1)),Ba.setAttribute("uv",new bp(r,2,3,!1))}this.geometry=Ba,this.material=e,this.center=new at(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Va.setFromMatrixScale(this.matrixWorld),Um.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ga.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Va.multiplyScalar(-Ga.z);let r=this.material.rotation,i,n;r!==0&&(n=Math.cos(r),i=Math.sin(r));let a=this.center;fl(hl.set(-.5,-.5,0),Ga,a,Va,i,n),fl(eo.set(.5,-.5,0),Ga,a,Va,i,n),fl(dl.set(.5,.5,0),Ga,a,Va,i,n),Mp.set(0,0),Gu.set(1,0),Sp.set(1,1);let s=e.ray.intersectTriangle(hl,eo,dl,!1,Js);if(s===null&&(fl(eo.set(-.5,.5,0),Ga,a,Va,i,n),Gu.set(0,1),s=e.ray.intersectTriangle(hl,dl,eo,!1,Js),s===null))return;let o=e.ray.origin.distanceTo(Js);o<e.near||o>e.far||t.push({distance:o,point:Js.clone(),uv:ja.getInterpolation(Js,hl,eo,dl,Mp,Gu,Sp,new at),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function fl(e,t,r,i,n,a){$a.subVectors(e,r).addScalar(.5).multiply(i),n!==void 0?(Qs.x=a*$a.x-n*$a.y,Qs.y=n*$a.x+a*$a.y):Qs.copy($a),e.copy(t),e.x+=Qs.x,e.y+=Qs.y,e.applyMatrix4(Um)}var Nm=class extends yi{constructor(e=null,t=1,r=1,i,n,a,s,o,l=Zr,c=Zr,h,d){super(null,a,s,o,l,c,i,n,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$u=new X,bx=new X,Mx=new pt,ta=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=$u.subVectors(r,t).cross(bx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let r=e.delta($u),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/i;return n<0||n>1?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||Mx.getNormalMatrix(e),i=this.coplanarPoint($u).applyMatrix4(e),n=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jn=new kl,Sx=new at(.5,.5),pl=new X,ho=class{constructor(e=new ta,t=new ta,r=new ta,i=new ta,n=new ta,a=new ta){this.planes=[e,t,r,i,n,a]}set(e,t,r,i,n,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(i),s[4].copy(n),s[5].copy(a),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ii,r=!1){let i=this.planes,n=e.elements,a=n[0],s=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],f=n[7],x=n[8],v=n[9],m=n[10],g=n[11],u=n[12],y=n[13],p=n[14],_=n[15];if(i[0].setComponents(l-a,f-c,g-x,_-u).normalize(),i[1].setComponents(l+a,f+c,g+x,_+u).normalize(),i[2].setComponents(l+s,f+h,g+v,_+y).normalize(),i[3].setComponents(l-s,f-h,g-v,_-y).normalize(),r)i[4].setComponents(o,d,m,p).normalize(),i[5].setComponents(l-o,f-d,g-m,_-p).normalize();else if(i[4].setComponents(l-o,f-d,g-m,_-p).normalize(),t===Ii)i[5].setComponents(l+o,f+d,g+m,_+p).normalize();else if(t===Ll)i[5].setComponents(o,d,m,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){Jn.center.set(0,0,0);let t=Sx.distanceTo(e.center);return Jn.radius=.7071067811865476+t,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(pl.x=i.normal.x>0?e.max.x:e.min.x,pl.y=i.normal.y>0?e.max.y:e.min.y,pl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nl=class extends la{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pl=new X,Dl=new X,wp=new kt,to=new ym,ml=new kl,Wu=new X,Tp=new X,wx=class extends Or{constructor(e=new er,t=new Nl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[0];for(let i=1,n=t.count;i<n;i++)Pl.fromBufferAttribute(t,i-1),Dl.fromBufferAttribute(t,i),r[i]=r[i-1],r[i]+=Pl.distanceTo(Dl);e.setAttribute("lineDistance",new Ht(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let r=this.geometry,i=this.matrixWorld,n=e.params.Line.threshold,a=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),ml.copy(r.boundingSphere),ml.applyMatrix4(i),ml.radius+=n,e.ray.intersectsSphere(ml)===!1)return;wp.copy(i).invert(),to.copy(e.ray).applyMatrix4(wp);let s=n/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,c=r.index,h=r.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,v=f-1;x<v;x+=l){let m=c.getX(x),g=c.getX(x+1),u=gl(this,e,to,o,m,g,x);u&&t.push(u)}if(this.isLineLoop){let x=c.getX(f-1),v=c.getX(d),m=gl(this,e,to,o,x,v,f-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=d,v=f-1;x<v;x+=l){let m=gl(this,e,to,o,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=gl(this,e,to,o,f-1,d,f-1);x&&t.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,n=r.length;i<n;i++){let a=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function gl(e,t,r,i,n,a,s){let o=e.geometry.attributes.position;if(Pl.fromBufferAttribute(o,n),Dl.fromBufferAttribute(o,a),r.distanceSqToSegment(Pl,Dl,Wu,Tp)>i)return;Wu.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(Wu);if(!(l<t.near||l>t.far))return{distance:l,point:Tp.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var Ep=new X,Ap=new X,rd=class extends wx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[];for(let i=0,n=t.count;i<n;i+=2)Ep.fromBufferAttribute(t,i),Ap.fromBufferAttribute(t,i+1),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+Ep.distanceTo(Ap);e.setAttribute("lineDistance",new Ht(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Fl=class extends yi{constructor(e,t,r=cn,i,n,a,s=Zr,o=Zr,l,c=so,h=1){if(c!==so&&c!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,n,a,s,o,c,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ed(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Fm=class extends yi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},id=class zm extends er{constructor(t=1,r=1,i=1,n=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:i,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),a=Math.floor(a);let h=[],d=[],f=[],x=[],v=0,m=[],g=i/2,u=0;y(),s===!1&&(t>0&&p(!0),r>0&&p(!1)),this.setIndex(h),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(x,2));function y(){let _=new X,M=new X,b=0,S=(r-t)/i;for(let E=0;E<=a;E++){let w=[],T=E/a,C=T*(r-t)+t;for(let R=0;R<=n;R++){let A=R/n,L=A*l+o,U=Math.sin(L),P=Math.cos(L);M.x=C*U,M.y=-T*i+g,M.z=C*P,d.push(M.x,M.y,M.z),_.set(U,S,P).normalize(),f.push(_.x,_.y,_.z),x.push(A,1-T),w.push(v++)}m.push(w)}for(let E=0;E<n;E++)for(let w=0;w<a;w++){let T=m[w][E],C=m[w+1][E],R=m[w+1][E+1],A=m[w][E+1];(t>0||w!==0)&&(h.push(T,C,A),b+=3),(r>0||w!==a-1)&&(h.push(C,R,A),b+=3)}c.addGroup(u,b,0),u+=b}function p(_){let M=v,b=new at,S=new X,E=0,w=_===!0?t:r,T=_===!0?1:-1;for(let R=1;R<=n;R++)d.push(0,g*T,0),f.push(0,T,0),x.push(.5,.5),v++;let C=v;for(let R=0;R<=n;R++){let A=R/n*l+o,L=Math.cos(A),U=Math.sin(A);S.x=w*U,S.y=g*T,S.z=w*L,d.push(S.x,S.y,S.z),f.push(0,T,0),b.x=L*.5+.5,b.y=U*.5*T+.5,x.push(b.x,b.y),v++}for(let R=0;R<n;R++){let A=M+R,L=C+R;_===!0?h.push(L,L+1,A):h.push(L+1,L,A),E+=3}c.addGroup(u,E,_===!0?1:2),u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tx=class Om extends er{constructor(t=[],r=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:r,radius:i,detail:n};let a=[],s=[];o(n),c(i),h(),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(a.slice(),3)),this.setAttribute("uv",new Ht(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let p=new X,_=new X,M=new X;for(let b=0;b<r.length;b+=3)x(r[b+0],p),x(r[b+1],_),x(r[b+2],M),l(p,_,M,y)}function l(y,p,_,M){let b=M+1,S=[];for(let E=0;E<=b;E++){S[E]=[];let w=y.clone().lerp(_,E/b),T=p.clone().lerp(_,E/b),C=b-E;for(let R=0;R<=C;R++)R===0&&E===b?S[E][R]=w:S[E][R]=w.clone().lerp(T,R/C)}for(let E=0;E<b;E++)for(let w=0;w<2*(b-E)-1;w++){let T=Math.floor(w/2);w%2===0?(f(S[E][T+1]),f(S[E+1][T]),f(S[E][T])):(f(S[E][T+1]),f(S[E+1][T+1]),f(S[E+1][T]))}}function c(y){let p=new X;for(let _=0;_<a.length;_+=3)p.x=a[_+0],p.y=a[_+1],p.z=a[_+2],p.normalize().multiplyScalar(y),a[_+0]=p.x,a[_+1]=p.y,a[_+2]=p.z}function h(){let y=new X;for(let p=0;p<a.length;p+=3){y.x=a[p+0],y.y=a[p+1],y.z=a[p+2];let _=g(y)/2/Math.PI+.5,M=u(y)/Math.PI+.5;s.push(_,1-M)}v(),d()}function d(){for(let y=0;y<s.length;y+=6){let p=s[y+0],_=s[y+2],M=s[y+4],b=Math.max(p,_,M),S=Math.min(p,_,M);b>.9&&S<.1&&(p<.2&&(s[y+0]+=1),_<.2&&(s[y+2]+=1),M<.2&&(s[y+4]+=1))}}function f(y){a.push(y.x,y.y,y.z)}function x(y,p){let _=y*3;p.x=t[_+0],p.y=t[_+1],p.z=t[_+2]}function v(){let y=new X,p=new X,_=new X,M=new X,b=new at,S=new at,E=new at;for(let w=0,T=0;w<a.length;w+=9,T+=6){y.set(a[w+0],a[w+1],a[w+2]),p.set(a[w+3],a[w+4],a[w+5]),_.set(a[w+6],a[w+7],a[w+8]),b.set(s[T+0],s[T+1]),S.set(s[T+2],s[T+3]),E.set(s[T+4],s[T+5]),M.copy(y).add(p).add(_).divideScalar(3);let C=g(M);m(b,T+0,y,C),m(S,T+2,p,C),m(E,T+4,_,C)}}function m(y,p,_,M){M<0&&y.x===1&&(s[p]=y.x-1),_.x===0&&_.z===0&&(s[p]=M/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Om(t.vertices,t.indices,t.radius,t.details)}},Hm=class Bm extends Tx{constructor(t=1,r=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,r),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:r}}static fromJSON(t){return new Bm(t.radius,t.detail)}},bi=class Vm extends er{constructor(t=1,r=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:n};let a=t/2,s=r/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,f=r/l,x=[],v=[],m=[],g=[];for(let u=0;u<h;u++){let y=u*f-s;for(let p=0;p<c;p++){let _=p*d-a;v.push(_,-y,0),m.push(0,0,1),g.push(p/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<o;y++){let p=y+c*u,_=y+c*(u+1),M=y+1+c*(u+1),b=y+1+c*u;x.push(p,_,b),x.push(_,M,b)}this.setIndex(x),this.setAttribute("position",new Ht(v,3)),this.setAttribute("normal",new Ht(m,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vm(t.width,t.height,t.widthSegments,t.heightSegments)}},zl=class Gm extends er{constructor(t=1,r=32,i=16,n=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:i,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},r=Math.max(3,Math.floor(r)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],d=new X,f=new X,x=[],v=[],m=[],g=[];for(let u=0;u<=i;u++){let y=[],p=u/i,_=0;u===0&&s===0?_=.5/r:u===i&&l===Math.PI&&(_=-.5/r);for(let M=0;M<=r;M++){let b=M/r;d.x=-t*Math.cos(n+b*a)*Math.sin(s+p*o),d.y=t*Math.cos(s+p*o),d.z=t*Math.sin(n+b*a)*Math.sin(s+p*o),v.push(d.x,d.y,d.z),f.copy(d).normalize(),m.push(f.x,f.y,f.z),g.push(b+_,1-p),y.push(c++)}h.push(y)}for(let u=0;u<i;u++)for(let y=0;y<r;y++){let p=h[u][y+1],_=h[u][y],M=h[u+1][y],b=h[u+1][y+1];(u!==0||s>0)&&x.push(p,_,b),(u!==i-1||l<Math.PI)&&x.push(_,M,b)}this.setIndex(x),this.setAttribute("position",new Ht(v,3)),this.setAttribute("normal",new Ht(m,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gm(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fo=class extends la{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dm,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=qh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ex=class extends la{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ax=class extends la{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function vl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Cx(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Ol=class{constructor(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],n=t[r-1];r:{e:{let a;t:{i:if(!(e<i)){for(let s=r+2;;){if(i===void 0){if(e<n)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(n=i,i=t[++r],e<i)break e}a=t.length;break t}if(!(e>=n)){let s=t[1];e<s&&(r=2,n=s);for(let o=r-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(i=n,n=t[--r-1],e>=n)break e}a=r,r=0;break t}break r}for(;r<a;){let s=r+a>>>1;e<t[s]?a=s:r=s+1}if(i=t[r],n=t[r-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,n,i)}return this.interpolate_(r,n,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,n=e*i;for(let a=0;a!==i;++a)t[a]=r[n+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rx=class extends Ol{constructor(e,t,r,i){super(e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qf,endingEnd:Qf}}intervalChanged_(e,t,r){let i=this.parameterPositions,n=e-2,a=e+1,s=i[n],o=i[a];if(s===void 0)switch(this.getSettings_().endingStart){case ep:n=e,s=2*t-r;break;case tp:n=i.length-2,s=t+i[n]-i[n+1];break;default:n=e,s=r}if(o===void 0)switch(this.getSettings_().endingEnd){case ep:a=e,o=2*r-t;break;case tp:a=1,o=r+i[1]-i[0];break;default:a=e-1,o=t}let l=(r-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-r),this._offsetPrev=n*c,this._offsetNext=a*c}interpolate_(e,t,r,i){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(r-t)/(i-t),v=x*x,m=v*x,g=-d*m+2*d*v-d*x,u=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,y=(-1-f)*m+(1.5+f)*v+.5*x,p=f*m-f*v;for(let _=0;_!==s;++_)n[_]=g*a[c+_]+u*a[l+_]+y*a[o+_]+p*a[h+_];return n}},Lx=class extends Ol{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(r-t)/(i-t),h=1-c;for(let d=0;d!==s;++d)n[d]=a[l+d]*h+a[o+d]*c;return n}},Ix=class extends Ol{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ni=class{constructor(e,t,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=vl(t,this.TimeBufferType),this.values=vl(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:vl(e.times,Array),values:vl(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i)}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new Ix(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cl:t=this.InterpolantFactoryMethodDiscrete;break;case Bh:t=this.InterpolantFactoryMethodLinear;break;case _u:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cl;case this.InterpolantFactoryMethodLinear:return Bh;case this.InterpolantFactoryMethodSmooth:return _u}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e}return this}trim(e,t){let r=this.times,i=r.length,n=0,a=i-1;for(;n!==i&&r[n]<e;)++n;for(;a!==-1&&r[a]>t;)--a;if(++a,n!==0||a!==i){n>=a&&(a=Math.max(a,1),n=a-1);let s=this.getValueSize();this.times=r.slice(n,a),this.values=this.values.slice(n*s,a*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,n=r.length;n===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==n;s++){let o=r[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,a),e=!1;break}a=o}if(i!==void 0&&Cx(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===_u,n=e.length-1,a=1;for(let s=1;s<n;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(i)o=!0;else{let h=s*r,d=h-r,f=h+r;for(let x=0;x!==r;++x){let v=t[h+x];if(v!==t[d+x]||v!==t[f+x]){o=!0;break}}}if(o){if(s!==a){e[a]=e[s];let h=s*r,d=a*r;for(let f=0;f!==r;++f)t[d+f]=t[h+f]}++a}}if(n>0){e[a]=e[n];for(let s=n*r,o=a*r,l=0;l!==r;++l)t[o+l]=t[s+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,i=new r(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=Bh;var po=class extends Ni{constructor(e,t,r){super(e,t,r)}};po.prototype.ValueTypeName="bool";po.prototype.ValueBufferType=Array;po.prototype.DefaultInterpolation=Cl;po.prototype.InterpolantFactoryMethodLinear=void 0;po.prototype.InterpolantFactoryMethodSmooth=void 0;var Px=class extends Ni{constructor(e,t,r,i){super(e,t,r,i)}};Px.prototype.ValueTypeName="color";var Dx=class extends Ni{constructor(e,t,r,i){super(e,t,r,i)}};Dx.prototype.ValueTypeName="number";var Ux=class extends Ol{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=(r-t)/(i-t),l=e*s;for(let c=l+s;l!==c;l+=4)_i.slerpFlat(n,0,a,l-s,a,l,o);return n}},$m=class extends Ni{constructor(e,t,r,i){super(e,t,r,i)}InterpolantFactoryMethodLinear(e){return new Ux(this.times,this.values,this.getValueSize(),e)}};$m.prototype.ValueTypeName="quaternion";$m.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Ni{constructor(e,t,r){super(e,t,r)}};mo.prototype.ValueTypeName="string";mo.prototype.ValueBufferType=Array;mo.prototype.DefaultInterpolation=Cl;mo.prototype.InterpolantFactoryMethodLinear=void 0;mo.prototype.InterpolantFactoryMethodSmooth=void 0;var kx=class extends Ni{constructor(e,t,r,i){super(e,t,r,i)}};kx.prototype.ValueTypeName="vector";var Nx=class{constructor(e,t,r){let i=this,n=!1,a=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.abortController=new AbortController,this.itemStart=function(c){s++,n===!1&&i.onStart!==void 0&&i.onStart(c,a,s),n=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,s),a===s&&(n=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],x=l[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Fx=new Nx,zx=class{constructor(e){this.manager=e!==void 0?e:Fx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let r=this;return new Promise(function(i,n){r.load(e,i,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};zx.DEFAULT_MATERIAL_NAME="__DEFAULT";var nd=class extends Or{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Hl=class extends nd{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Or.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ju=new kt,Cp=new X,Rp=new X,Wm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ho,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,r=this.matrix;Cp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cp),Rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rp),t.updateMatrixWorld(),ju.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ju,t.coordinateSystem,t.reversedDepth),t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(ju)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Lp=new kt,ro=new X,qu=new X,Ox=class extends Wm{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){let r=this.camera,i=this.matrix,n=e.distance||r.far;n!==r.far&&(r.far=n,r.updateProjectionMatrix()),ro.setFromMatrixPosition(e.matrixWorld),r.position.copy(ro),qu.copy(r.position),qu.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(qu),r.updateMatrixWorld(),i.makeTranslation(-ro.x,-ro.y,-ro.z),Lp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lp,r.coordinateSystem,r.reversedDepth)}},jm=class extends nd{constructor(e,t,r=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=i,this.shadow=new Ox}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Hn=class extends Rm{constructor(e=-1,t=1,r=1,i=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,n=r-e,a=r+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=l*this.view.offsetX,a=n+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(n,a,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Hx=class extends Wm{constructor(){super(new Hn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends nd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Or.DEFAULT_UP),this.updateMatrix(),this.target=new Or,this.shadow=new Hx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Bx=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ad="\\[\\]\\.:\\/",Vx=new RegExp("["+ad+"]","g"),sd="[^"+ad+"]",Gx="[^"+ad.replace("\\.","")+"]",$x=/((?:WC+[\/:])*)/.source.replace("WC",sd),Wx=/(WCOD+)?/.source.replace("WCOD",Gx),jx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sd),qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sd),Xx=new RegExp("^"+$x+Wx+jx+qx+"$"),Zx=["material","materials","bones","map"],Yx=class{constructor(e,t,r){let i=r||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=r.length;i!==n;++i)r[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},Jt=class Xa{constructor(t,r,i){this.path=r,this.parsedPath=i||Xa.parseTrackName(r),this.node=Xa.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,i){return t&&t.isAnimationObjectGroup?new Xa.Composite(t,r,i):new Xa(t,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Vx,"")}static parseTrackName(t){let r=Xx.exec(t);if(r===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=i.nodeName.substring(n+1);Zx.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(r);if(i!==void 0)return i}if(t.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===r||o.uuid===r)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)t[r++]=i[n]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,i=r.objectName,n=r.propertyName,a=r.propertyIndex;if(t||(t=Xa.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=r.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[n];if(s===void 0){let c=r.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Yx;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Rw=new Float32Array(1);function Ip(e,t,r,i){let n=Kx(i);switch(r){case lm:return e*t;case um:return e*t/n.components*n.byteLength;case Kh:return e*t/n.components*n.byteLength;case hm:return e*t*2/n.components*n.byteLength;case Jh:return e*t*2/n.components*n.byteLength;case cm:return e*t*3/n.components*n.byteLength;case xi:return e*t*4/n.components*n.byteLength;case Qh:return e*t*4/n.components*n.byteLength;case bl:case Ml:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Sl:case wl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ph:case gh:return Math.max(e,16)*Math.max(t,8)/4;case fh:case mh:return Math.max(e,8)*Math.max(t,8)/2;case vh:case xh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _h:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case yh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case bh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Mh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case wh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Th:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ch:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Lh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ih:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ph:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Dh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Uh:case kh:case Nh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Fh:case zh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Oh:case Hh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function Kx(e){switch(e){case Ui:case nm:return{byteLength:1,components:1};case no:case am:case co:return{byteLength:2,components:1};case Zh:case Yh:return{byteLength:2,components:4};case cn:case Xh:case on:return{byteLength:4,components:1};case sm:case om:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function qm(){let e=null,t=!1,r=null,i=null;function n(a,s){r(a,s),i=e.requestAnimationFrame(n)}return{start:function(){t!==!0&&r!==null&&(i=e.requestAnimationFrame(n),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){r=a},setContext:function(a){e=a}}}function Jx(e){let t=new WeakMap;function r(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,h),o.onUploadCallback();let x;if(c instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=e.HALF_FLOAT:x=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=e.SHORT;else if(c instanceof Uint32Array)x=e.UNSIGNED_INT;else if(c instanceof Int32Array)x=e.INT;else if(c instanceof Int8Array)x=e.BYTE;else if(c instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((x,v)=>x.start-v.start);let f=0;for(let x=1;x<d.length;x++){let v=d[f],m=d[x];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let x=0,v=d.length;x<v;x++){let m=d[x];e.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,r(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:s}}var Qx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e_=`#ifdef USE_ALPHAHASH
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
#endif`,t_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,n_=`#ifdef USE_ALPHATEST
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
#endif`,s_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o_=`#ifdef USE_BATCHING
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
#endif`,l_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h_=`float G_BlinnPhong_Implicit( ) {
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
#endif`,f_=`#ifdef USE_BUMPMAP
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
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,__=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,M_=`#define PI 3.141592653589793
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
} // validated`,S_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,w_=`vec3 transformedNormal = objectNormal;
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
#endif`,T_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,R_="gl_FragColor = linearToOutputTexel( gl_FragColor );",L_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I_=`#ifdef USE_ENVMAP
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
#endif`,P_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,D_=`#ifdef USE_ENVMAP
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
#endif`,k_=`#ifdef USE_ENVMAP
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
#endif`,N_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,O_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H_=`#ifdef USE_GRADIENTMAP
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
}`,B_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$_=`uniform bool receiveShadow;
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
#endif`,W_=`#ifdef USE_ENVMAP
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
#endif`,j_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,X_=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Y_=`PhysicalMaterial material;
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
#endif`,K_=`struct PhysicalMaterial {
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
}`,J_=`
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
#endif`,Q_=`#if defined( RE_IndirectDiffuse )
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
#endif`,e3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,t3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,s3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,l3=`#if defined( USE_POINTS_UV )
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
#endif`,c3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p3=`#ifdef USE_MORPHTARGETS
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
#endif`,m3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,v3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_3=`#ifndef FLAT_SHADED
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
	#endif
#endif`,b3=`#ifdef USE_NORMALMAP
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
#endif`,M3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T3=`#ifdef USE_IRIDESCENCEMAP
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,C3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F3=`float getShadowMask() {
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
}`,z3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O3=`#ifdef USE_SKINNING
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
#endif`,H3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B3=`#ifdef USE_SKINNING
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
#endif`,V3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$3=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j3=`#ifdef USE_TRANSMISSION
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
#endif`,q3=`#ifdef USE_TRANSMISSION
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
#endif`,X3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,J3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Q3=`uniform sampler2D t2D;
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
}`,ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ty=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ny=`#include <common>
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
}`,ay=`#if DEPTH_PACKING == 3200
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
}`,sy=`#define DISTANCE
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
}`,oy=`#define DISTANCE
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
}`,ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`uniform float scale;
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
}`,hy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,fy=`uniform vec3 diffuse;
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
}`,py=`#define LAMBERT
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
}`,my=`#define LAMBERT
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
}`,gy=`#define MATCAP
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
}`,vy=`#define MATCAP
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
}`,xy=`#define NORMAL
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
}`,_y=`#define NORMAL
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
}`,yy=`#define PHONG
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
}`,by=`#define PHONG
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
}`,My=`#define STANDARD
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
}`,Sy=`#define STANDARD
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
}`,wy=`#define TOON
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
}`,Ty=`#define TOON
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
}`,Ey=`uniform float size;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Cy=`#include <common>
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
}`,Ry=`uniform vec3 color;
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
}`,Ly=`uniform float rotation;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:Qx,alphahash_pars_fragment:e_,alphamap_fragment:t_,alphamap_pars_fragment:r_,alphatest_fragment:i_,alphatest_pars_fragment:n_,aomap_fragment:a_,aomap_pars_fragment:s_,batching_pars_vertex:o_,batching_vertex:l_,begin_vertex:c_,beginnormal_vertex:u_,bsdfs:h_,iridescence_fragment:d_,bumpmap_pars_fragment:f_,clipping_planes_fragment:p_,clipping_planes_pars_fragment:m_,clipping_planes_pars_vertex:g_,clipping_planes_vertex:v_,color_fragment:x_,color_pars_fragment:__,color_pars_vertex:y_,color_vertex:b_,common:M_,cube_uv_reflection_fragment:S_,defaultnormal_vertex:w_,displacementmap_pars_vertex:T_,displacementmap_vertex:E_,emissivemap_fragment:A_,emissivemap_pars_fragment:C_,colorspace_fragment:R_,colorspace_pars_fragment:L_,envmap_fragment:I_,envmap_common_pars_fragment:P_,envmap_pars_fragment:D_,envmap_pars_vertex:U_,envmap_physical_pars_fragment:W_,envmap_vertex:k_,fog_vertex:N_,fog_pars_vertex:F_,fog_fragment:z_,fog_pars_fragment:O_,gradientmap_pars_fragment:H_,lightmap_pars_fragment:B_,lights_lambert_fragment:V_,lights_lambert_pars_fragment:G_,lights_pars_begin:$_,lights_toon_fragment:j_,lights_toon_pars_fragment:q_,lights_phong_fragment:X_,lights_phong_pars_fragment:Z_,lights_physical_fragment:Y_,lights_physical_pars_fragment:K_,lights_fragment_begin:J_,lights_fragment_maps:Q_,lights_fragment_end:e3,logdepthbuf_fragment:t3,logdepthbuf_pars_fragment:r3,logdepthbuf_pars_vertex:i3,logdepthbuf_vertex:n3,map_fragment:a3,map_pars_fragment:s3,map_particle_fragment:o3,map_particle_pars_fragment:l3,metalnessmap_fragment:c3,metalnessmap_pars_fragment:u3,morphinstance_vertex:h3,morphcolor_vertex:d3,morphnormal_vertex:f3,morphtarget_pars_vertex:p3,morphtarget_vertex:m3,normal_fragment_begin:g3,normal_fragment_maps:v3,normal_pars_fragment:x3,normal_pars_vertex:_3,normal_vertex:y3,normalmap_pars_fragment:b3,clearcoat_normal_fragment_begin:M3,clearcoat_normal_fragment_maps:S3,clearcoat_pars_fragment:w3,iridescence_pars_fragment:T3,opaque_fragment:E3,packing:A3,premultiplied_alpha_fragment:C3,project_vertex:R3,dithering_fragment:L3,dithering_pars_fragment:I3,roughnessmap_fragment:P3,roughnessmap_pars_fragment:D3,shadowmap_pars_fragment:U3,shadowmap_pars_vertex:k3,shadowmap_vertex:N3,shadowmask_pars_fragment:F3,skinbase_vertex:z3,skinning_pars_vertex:O3,skinning_vertex:H3,skinnormal_vertex:B3,specularmap_fragment:V3,specularmap_pars_fragment:G3,tonemapping_fragment:$3,tonemapping_pars_fragment:W3,transmission_fragment:j3,transmission_pars_fragment:q3,uv_pars_fragment:X3,uv_pars_vertex:Z3,uv_vertex:Y3,worldpos_vertex:K3,background_vert:J3,background_frag:Q3,backgroundCube_vert:ey,backgroundCube_frag:ty,cube_vert:ry,cube_frag:iy,depth_vert:ny,depth_frag:ay,distanceRGBA_vert:sy,distanceRGBA_frag:oy,equirect_vert:ly,equirect_frag:cy,linedashed_vert:uy,linedashed_frag:hy,meshbasic_vert:dy,meshbasic_frag:fy,meshlambert_vert:py,meshlambert_frag:my,meshmatcap_vert:gy,meshmatcap_frag:vy,meshnormal_vert:xy,meshnormal_frag:_y,meshphong_vert:yy,meshphong_frag:by,meshphysical_vert:My,meshphysical_frag:Sy,meshtoon_vert:wy,meshtoon_frag:Ty,points_vert:Ey,points_frag:Ay,shadow_vert:Cy,shadow_frag:Ry,sprite_vert:Ly,sprite_frag:Iy},Be={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Ri={basic:{uniforms:zr([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:zr([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:zr([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:zr([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:zr([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:zr([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:zr([Be.points,Be.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:zr([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:zr([Be.common,Be.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:zr([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:zr([Be.sprite,Be.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:zr([Be.common,Be.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:zr([Be.lights,Be.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ri.physical={uniforms:zr([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var xl={r:0,b:0,g:0},Qn=new ki,Py=new kt;function Dy(e,t,r,i,n,a,s){let o=new Ve(0),l=a===!0?0:1,c,h,d=null,f=0,x=null;function v(p){let _=p.isScene===!0?p.background:null;return _&&_.isTexture&&(_=(p.backgroundBlurriness>0?r:t).get(_)),_}function m(p){let _=!1,M=v(p);M===null?u(o,l):M&&M.isColor&&(u(M,1),_=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(p,_){let M=v(_);M&&(M.isCubeTexture||M.mapping===Ul)?(h===void 0&&(h=new Ft(new uo(1,1,1),new xr({name:"BackgroundCubeMaterial",uniforms:rs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Qn.copy(_.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Py.makeRotationFromEuler(Qn)),h.material.toneMapped=Lt.getTransfer(M.colorSpace)!==zt,(d!==M||f!==M.version||x!==e.toneMapping)&&(h.material.needsUpdate=!0,d=M,f=M.version,x=e.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ft(new bi(2,2),new xr({name:"BackgroundMaterial",uniforms:rs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Lt.getTransfer(M.colorSpace)!==zt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||x!==e.toneMapping)&&(c.material.needsUpdate=!0,d=M,f=M.version,x=e.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function u(p,_){p.getRGB(xl,Cm(e)),i.buffers.color.setClear(xl.r,xl.g,xl.b,_,s)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,_=1){o.set(p),l=_,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,u(o,l)},render:m,addToRenderList:g,dispose:y}}function Uy(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},n=f(null),a=n,s=!1;function o(T,C,R,A,L){let U=!1,P=d(A,R,C);a!==P&&(a=P,c(a.object)),U=x(T,A,R,L),U&&v(T,A,R,L),L!==null&&t.update(L,e.ELEMENT_ARRAY_BUFFER),(U||s)&&(s=!1,_(T,C,R,A),L!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return e.createVertexArray()}function c(T){return e.bindVertexArray(T)}function h(T){return e.deleteVertexArray(T)}function d(T,C,R){let A=R.wireframe===!0,L=i[T.id];L===void 0&&(L={},i[T.id]=L);let U=L[C.id];U===void 0&&(U={},L[C.id]=U);let P=U[A];return P===void 0&&(P=f(l()),U[A]=P),P}function f(T){let C=[],R=[],A=[];for(let L=0;L<r;L++)C[L]=0,R[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:A,object:T,attributes:{},index:null}}function x(T,C,R,A){let L=a.attributes,U=C.attributes,P=0,z=R.getAttributes();for(let I in z)if(z[I].location>=0){let O=L[I],V=U[I];if(V===void 0&&(I==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),I==="instanceColor"&&T.instanceColor&&(V=T.instanceColor)),O===void 0||O.attribute!==V||V&&O.data!==V.data)return!0;P++}return a.attributesNum!==P||a.index!==A}function v(T,C,R,A){let L={},U=C.attributes,P=0,z=R.getAttributes();for(let I in z)if(z[I].location>=0){let O=U[I];O===void 0&&(I==="instanceMatrix"&&T.instanceMatrix&&(O=T.instanceMatrix),I==="instanceColor"&&T.instanceColor&&(O=T.instanceColor));let V={};V.attribute=O,O&&O.data&&(V.data=O.data),L[I]=V,P++}a.attributes=L,a.attributesNum=P,a.index=A}function m(){let T=a.newAttributes;for(let C=0,R=T.length;C<R;C++)T[C]=0}function g(T){u(T,0)}function u(T,C){let R=a.newAttributes,A=a.enabledAttributes,L=a.attributeDivisors;R[T]=1,A[T]===0&&(e.enableVertexAttribArray(T),A[T]=1),L[T]!==C&&(e.vertexAttribDivisor(T,C),L[T]=C)}function y(){let T=a.newAttributes,C=a.enabledAttributes;for(let R=0,A=C.length;R<A;R++)C[R]!==T[R]&&(e.disableVertexAttribArray(R),C[R]=0)}function p(T,C,R,A,L,U,P){P===!0?e.vertexAttribIPointer(T,C,R,L,U):e.vertexAttribPointer(T,C,R,A,L,U)}function _(T,C,R,A){m();let L=A.attributes,U=R.getAttributes(),P=C.defaultAttributeValues;for(let z in U){let I=U[z];if(I.location>=0){let O=L[z];if(O===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(O=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(O=T.instanceColor)),O!==void 0){let V=O.normalized,W=O.itemSize,Q=t.get(O);if(Q===void 0)continue;let be=Q.buffer,me=Q.type,$=Q.bytesPerElement,ie=me===e.INT||me===e.UNSIGNED_INT||O.gpuType===Xh;if(O.isInterleavedBufferAttribute){let ce=O.data,de=ce.stride,Y=O.offset;if(ce.isInstancedInterleavedBuffer){for(let ee=0;ee<I.locationSize;ee++)u(I.location+ee,ce.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ee=0;ee<I.locationSize;ee++)g(I.location+ee);e.bindBuffer(e.ARRAY_BUFFER,be);for(let ee=0;ee<I.locationSize;ee++)p(I.location+ee,W/I.locationSize,me,V,de*$,(Y+W/I.locationSize*ee)*$,ie)}else{if(O.isInstancedBufferAttribute){for(let ce=0;ce<I.locationSize;ce++)u(I.location+ce,O.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ce=0;ce<I.locationSize;ce++)g(I.location+ce);e.bindBuffer(e.ARRAY_BUFFER,be);for(let ce=0;ce<I.locationSize;ce++)p(I.location+ce,W/I.locationSize,me,V,W*$,W/I.locationSize*ce*$,ie)}}else if(P!==void 0){let V=P[z];if(V!==void 0)switch(V.length){case 2:e.vertexAttrib2fv(I.location,V);break;case 3:e.vertexAttrib3fv(I.location,V);break;case 4:e.vertexAttrib4fv(I.location,V);break;default:e.vertexAttrib1fv(I.location,V)}}}}y()}function M(){E();for(let T in i){let C=i[T];for(let R in C){let A=C[R];for(let L in A)h(A[L].object),delete A[L];delete C[R]}delete i[T]}}function b(T){if(i[T.id]===void 0)return;let C=i[T.id];for(let R in C){let A=C[R];for(let L in A)h(A[L].object),delete A[L];delete C[R]}delete i[T.id]}function S(T){for(let C in i){let R=i[C];if(R[T.id]===void 0)continue;let A=R[T.id];for(let L in A)h(A[L].object),delete A[L];delete R[T.id]}}function E(){w(),s=!0,a!==n&&(a=n,c(a.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:E,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:m,enableAttribute:g,disableUnusedAttributes:y}}function ky(e,t,r){let i;function n(c){i=c}function a(c,h){e.drawArrays(i,c,h),r.update(h,i,1)}function s(c,h,d){d!==0&&(e.drawArraysInstanced(i,c,h,d),r.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let f=0;for(let x=0;x<d;x++)f+=h[x];r.update(f,i,1)}function l(c,h,d,f){if(d===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<c.length;v++)s(c[v],h[v],f[v]);else{x.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,d);let v=0;for(let m=0;m<d;m++)v+=h[m]*f[m];r.update(v,i,1)}}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ny(e,t,r,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=e.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(S){return!(S!==xi&&i.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let E=S===co&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Ui&&i.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==on&&!E)}function l(S){if(S==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=r.precision!==void 0?r.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=r.logarithmicDepthBuffer===!0,f=r.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),p=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:x,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:y,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:M,maxSamples:b}}function Fy(e){let t=this,r=null,i=0,n=!1,a=!1,s=new ta,o=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let x=d.length!==0||f||i!==0||n;return n=f,i=d.length,x},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){r=h(d,f,0)},this.setState=function(d,f,x){let v=d.clippingPlanes,m=d.clipIntersection,g=d.clipShadows,u=e.get(d);if(!n||v===null||v.length===0||a&&!g)a?h(null):c();else{let y=a?0:i,p=y*4,_=u.clippingState||null;l.value=_,_=h(v,f,p,x);for(let M=0;M!==p;++M)_[M]=r[M];u.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,x,v){let m=d!==null?d.length:0,g=null;if(m!==0){if(g=l.value,v!==!0||g===null){let u=x+m*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<u)&&(g=new Float32Array(u));for(let p=0,_=x;p!==m;++p,_+=4)s.copy(d[p]).applyMatrix4(y,o),s.normal.toArray(g,_),g[_+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function zy(e){let t=new WeakMap;function r(s,o){return o===ch?s.mapping=Qa:o===uh&&(s.mapping=es),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===ch||o===uh)if(t.has(s)){let l=t.get(s).texture;return r(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new xx(l.height);return c.fromEquirectangularTexture(e,s),t.set(s,c),s.addEventListener("dispose",n),r(c.texture,s.mapping)}else return null}}return s}function n(s){let o=s.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var Ya=4,Pp=[.125,.215,.35,.446,.526,.582],na=20,Xu=new Hn,Dp=new Ve,Zu=null,Yu=0,Ku=0,Ju=!1,ra=(1+Math.sqrt(5))/2,Wa=1/ra,Up=[new X(-ra,Wa,0),new X(ra,Wa,0),new X(-Wa,0,ra),new X(Wa,0,ra),new X(0,ra,-Wa),new X(0,ra,Wa),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Oy=new X,kp=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,i=100,n={}){let{size:a=256,position:s=Oy}=n;Zu=this._renderer.getRenderTarget(),Yu=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,r,i,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zu,Yu,Ku),this._renderer.xr.enabled=Ju,e.scissorTest=!1,_l(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qa||e.mapping===es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zu=this._renderer.getRenderTarget(),Yu=this._renderer.getActiveCubeFace(),Ku=this._renderer.getActiveMipmapLevel(),Ju=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:co,format:xi,colorSpace:ts,depthBuffer:!1},i=Np(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Np(e,t,r);let{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Hy(n)),this._blurMaterial=By(n,e,t)}return i}_compileMaterial(e){let t=new Ft(this._lodPlanes[0],e);this._renderer.compile(t,Xu)}_sceneToCubeUV(e,t,r,i,n){let a=new ni(90,1,t,r),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Dp),l.toneMapping=Fn,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null));let d=new dn({name:"PMREM.Background",side:vr,depthWrite:!1,depthTest:!1}),f=new Ft(new uo,d),x=!1,v=e.background;v?v.isColor&&(d.color.copy(v),e.background=null,x=!0):(d.color.copy(Dp),x=!0);for(let m=0;m<6;m++){let g=m%3;g===0?(a.up.set(0,s[m],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x+o[m],n.y,n.z)):g===1?(a.up.set(0,0,s[m]),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y+o[m],n.z)):(a.up.set(0,s[m],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y,n.z+o[m]));let u=this._cubeSize;_l(i,g*u,m>2?u:0,u,u),l.setRenderTarget(i),x&&l.render(f,a),l.render(e,a)}f.geometry.dispose(),f.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=v}_textureToCubeUV(e,t){let r=this._renderer,i=e.mapping===Qa||e.mapping===es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fp());let n=i?this._cubemapMaterial:this._equirectMaterial,a=new Ft(this._lodPlanes[0],n),s=n.uniforms;s.envMap.value=e;let o=this._cubeSize;_l(t,0,0,3*o,2*o),r.setRenderTarget(t),r.render(a,Xu)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let n=1;n<i;n++){let a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),s=Up[(i-n-1)%Up.length];this._blur(e,n-1,n,a,s)}t.autoClear=r}_blur(e,t,r,i,n){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,r,i,"latitudinal",n),this._halfBlur(a,e,r,r,i,"longitudinal",n)}_halfBlur(e,t,r,i,n,a,s){let o=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Ft(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[r]-1,x=isFinite(n)?Math.PI/(2*f):2*Math.PI/(2*na-1),v=n/x,m=isFinite(n)?1+Math.floor(c*v):na;m>na&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${na}`);let g=[],u=0;for(let b=0;b<na;++b){let S=b/v,E=Math.exp(-S*S/2);g.push(E),b===0?u+=E:b<m&&(u+=2*E)}for(let b=0;b<g.length;b++)g[b]=g[b]/u;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=a==="latitudinal",s&&(d.poleAxis.value=s);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-r;let p=this._sizeLods[i],_=3*p*(i>y-Ya?i-y+Ya:0),M=4*(this._cubeSize-p);_l(t,_,M,3*p,2*p),o.setRenderTarget(t),o.render(h,Xu)}};function Hy(e){let t=[],r=[],i=[],n=e,a=e-Ya+1+Pp.length;for(let s=0;s<a;s++){let o=Math.pow(2,n);r.push(o);let l=1/o;s>e-Ya?l=Pp[s-e+Ya-1]:s===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],x=6,v=6,m=3,g=2,u=1,y=new Float32Array(m*v*x),p=new Float32Array(g*v*x),_=new Float32Array(u*v*x);for(let b=0;b<x;b++){let S=b%3*2/3-1,E=b>2?0:-1,w=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];y.set(w,m*v*b),p.set(f,g*v*b);let T=[b,b,b,b,b,b];_.set(T,u*v*b)}let M=new er;M.setAttribute("position",new Qt(y,m)),M.setAttribute("uv",new Qt(p,g)),M.setAttribute("faceIndex",new Qt(_,u)),t.push(M),n>Ya&&n--}return{lodPlanes:t,sizeLods:r,sigmas:i}}function Np(e,t,r){let i=new un(e,t,r);return i.texture.mapping=Ul,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function _l(e,t,r,i,n){e.viewport.set(t,r,i,n),e.scissor.set(t,r,i,n)}function By(e,t,r){let i=new Float32Array(na),n=new X(0,1,0);return new xr({name:"SphericalGaussianBlur",defines:{n:na,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:od(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Fp(){return new xr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:od(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function zp(){return new xr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:od(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function od(){return`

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
	`}function Vy(e){let t=new WeakMap,r=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===ch||l===uh,h=l===Qa||l===es;if(c||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return r===null&&(r=new kp(e)),d=c?r.fromEquirectangular(o,d):r.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let x=o.image;return c&&x&&x.height>0||h&&x&&n(x)?(r===null&&(r=new kp(e)),d=c?r.fromEquirectangular(o):r.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function s(){t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:s}}function Gy(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=e.getExtension(i)}return t[i]=n,n}return{has:function(i){return r(i)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(i){let n=r(i);return n===null&&lo("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function $y(e,t,r,i){let n={},a=new WeakMap;function s(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",s),delete n[f.id];let x=a.get(f);x&&(t.remove(x),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,r.memory.geometries--}function o(d,f){return n[f.id]===!0||(f.addEventListener("dispose",s),n[f.id]=!0,r.memory.geometries++),f}function l(d){let f=d.attributes;for(let x in f)t.update(f[x],e.ARRAY_BUFFER)}function c(d){let f=[],x=d.index,v=d.attributes.position,m=0;if(x!==null){let y=x.array;m=x.version;for(let p=0,_=y.length;p<_;p+=3){let M=y[p+0],b=y[p+1],S=y[p+2];f.push(M,b,b,S,S,M)}}else if(v!==void 0){let y=v.array;m=v.version;for(let p=0,_=y.length/3-1;p<_;p+=3){let M=p+0,b=p+1,S=p+2;f.push(M,b,b,S,S,M)}}else return;let g=new(vm(f)?Tm:wm)(f,1);g.version=m;let u=a.get(d);u&&t.remove(u),a.set(d,g)}function h(d){let f=a.get(d);if(f){let x=d.index;x!==null&&f.version<x.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Wy(e,t,r){let i;function n(f){i=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function l(f,x){e.drawElements(i,x,a,f*s),r.update(x,i,1)}function c(f,x,v){v!==0&&(e.drawElementsInstanced(i,x,a,f*s,v),r.update(x,i,v))}function h(f,x,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,a,f,0,v);let m=0;for(let g=0;g<v;g++)m+=x[g];r.update(m,i,1)}function d(f,x,v,m){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<f.length;u++)c(f[u]/s,x[u],m[u]);else{g.multiDrawElementsInstancedWEBGL(i,x,0,a,f,0,m,0,v);let u=0;for(let y=0;y<v;y++)u+=x[y]*m[y];r.update(u,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function jy(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=o*(a/3);break;case e.LINES:r.lines+=o*(a/2);break;case e.LINE_STRIP:r.lines+=o*(a-1);break;case e.LINE_LOOP:r.lines+=o*a;break;case e.POINTS:r.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:n,update:i}}function qy(e,t,r){let i=new WeakMap,n=new Et;function a(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let x=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let v=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],p=o.morphAttributes.color||[],_=0;v===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let M=o.attributes.position.count*_,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*d),E=new _m(S,M,b,d);E.type=on,E.needsUpdate=!0;let w=_*4;for(let T=0;T<d;T++){let C=u[T],R=y[T],A=p[T],L=M*b*4*T;for(let U=0;U<C.count;U++){let P=U*w;v===!0&&(n.fromBufferAttribute(C,U),S[L+P+0]=n.x,S[L+P+1]=n.y,S[L+P+2]=n.z,S[L+P+3]=0),m===!0&&(n.fromBufferAttribute(R,U),S[L+P+4]=n.x,S[L+P+5]=n.y,S[L+P+6]=n.z,S[L+P+7]=0),g===!0&&(n.fromBufferAttribute(A,U),S[L+P+8]=n.x,S[L+P+9]=n.y,S[L+P+10]=n.z,S[L+P+11]=A.itemSize===4?n.w:1)}}f={count:d,texture:E,size:new at(M,b)},i.set(o,f),o.addEventListener("dispose",x)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let x=0;for(let m=0;m<c.length;m++)x+=c[m];let v=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:a}}function Xy(e,t,r,i){let n=new WeakMap;function a(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(r.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&r.update(l.instanceColor,e.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;n.get(f)!==c&&(f.update(),n.set(f,c))}return d}function s(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),r.remove(c.instanceMatrix),c.instanceColor!==null&&r.remove(c.instanceColor)}return{update:a,dispose:s}}var Xm=new yi,Op=new Fl(1,1),Zm=new _m,Ym=new tx,Km=new Lm,Hp=[],Bp=[],Vp=new Float32Array(16),Gp=new Float32Array(9),$p=new Float32Array(4);function ss(e,t,r){let i=e[0];if(i<=0||i>0)return e;let n=t*r,a=Hp[n];if(a===void 0&&(a=new Float32Array(n),Hp[n]=a),t!==0){i.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=r,e[s].toArray(a,o)}return a}function fr(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function pr(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function Bl(e,t){let r=Bp[t];r===void 0&&(r=new Int32Array(t),Bp[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function Zy(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function Yy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(fr(r,t))return;e.uniform2fv(this.addr,t),pr(r,t)}}function Ky(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(fr(r,t))return;e.uniform3fv(this.addr,t),pr(r,t)}}function Jy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(fr(r,t))return;e.uniform4fv(this.addr,t),pr(r,t)}}function Qy(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(fr(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),pr(r,t)}else{if(fr(r,i))return;$p.set(i),e.uniformMatrix2fv(this.addr,!1,$p),pr(r,i)}}function eb(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(fr(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),pr(r,t)}else{if(fr(r,i))return;Gp.set(i),e.uniformMatrix3fv(this.addr,!1,Gp),pr(r,i)}}function tb(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(fr(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),pr(r,t)}else{if(fr(r,i))return;Vp.set(i),e.uniformMatrix4fv(this.addr,!1,Vp),pr(r,i)}}function rb(e,t){let r=this.cache;r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function ib(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(fr(r,t))return;e.uniform2iv(this.addr,t),pr(r,t)}}function nb(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(fr(r,t))return;e.uniform3iv(this.addr,t),pr(r,t)}}function ab(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(fr(r,t))return;e.uniform4iv(this.addr,t),pr(r,t)}}function sb(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function ob(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(fr(r,t))return;e.uniform2uiv(this.addr,t),pr(r,t)}}function lb(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(fr(r,t))return;e.uniform3uiv(this.addr,t),pr(r,t)}}function cb(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(fr(r,t))return;e.uniform4uiv(this.addr,t),pr(r,t)}}function ub(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n);let a;this.type===e.SAMPLER_2D_SHADOW?(Op.compareFunction=fm,a=Op):a=Xm,r.setTexture2D(t||a,n)}function hb(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTexture3D(t||Ym,n)}function db(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTextureCube(t||Km,n)}function fb(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTexture2DArray(t||Zm,n)}function pb(e){switch(e){case 5126:return Zy;case 35664:return Yy;case 35665:return Ky;case 35666:return Jy;case 35674:return Qy;case 35675:return eb;case 35676:return tb;case 5124:case 35670:return rb;case 35667:case 35671:return ib;case 35668:case 35672:return nb;case 35669:case 35673:return ab;case 5125:return sb;case 36294:return ob;case 36295:return lb;case 36296:return cb;case 35678:case 36198:case 36298:case 36306:case 35682:return ub;case 35679:case 36299:case 36307:return hb;case 35680:case 36300:case 36308:case 36293:return db;case 36289:case 36303:case 36311:case 36292:return fb}}function mb(e,t){e.uniform1fv(this.addr,t)}function gb(e,t){let r=ss(t,this.size,2);e.uniform2fv(this.addr,r)}function vb(e,t){let r=ss(t,this.size,3);e.uniform3fv(this.addr,r)}function xb(e,t){let r=ss(t,this.size,4);e.uniform4fv(this.addr,r)}function _b(e,t){let r=ss(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function yb(e,t){let r=ss(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function bb(e,t){let r=ss(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function Mb(e,t){e.uniform1iv(this.addr,t)}function Sb(e,t){e.uniform2iv(this.addr,t)}function wb(e,t){e.uniform3iv(this.addr,t)}function Tb(e,t){e.uniform4iv(this.addr,t)}function Eb(e,t){e.uniform1uiv(this.addr,t)}function Ab(e,t){e.uniform2uiv(this.addr,t)}function Cb(e,t){e.uniform3uiv(this.addr,t)}function Rb(e,t){e.uniform4uiv(this.addr,t)}function Lb(e,t,r){let i=this.cache,n=t.length,a=Bl(r,n);fr(i,a)||(e.uniform1iv(this.addr,a),pr(i,a));for(let s=0;s!==n;++s)r.setTexture2D(t[s]||Xm,a[s])}function Ib(e,t,r){let i=this.cache,n=t.length,a=Bl(r,n);fr(i,a)||(e.uniform1iv(this.addr,a),pr(i,a));for(let s=0;s!==n;++s)r.setTexture3D(t[s]||Ym,a[s])}function Pb(e,t,r){let i=this.cache,n=t.length,a=Bl(r,n);fr(i,a)||(e.uniform1iv(this.addr,a),pr(i,a));for(let s=0;s!==n;++s)r.setTextureCube(t[s]||Km,a[s])}function Db(e,t,r){let i=this.cache,n=t.length,a=Bl(r,n);fr(i,a)||(e.uniform1iv(this.addr,a),pr(i,a));for(let s=0;s!==n;++s)r.setTexture2DArray(t[s]||Zm,a[s])}function Ub(e){switch(e){case 5126:return mb;case 35664:return gb;case 35665:return vb;case 35666:return xb;case 35674:return _b;case 35675:return yb;case 35676:return bb;case 5124:case 35670:return Mb;case 35667:case 35671:return Sb;case 35668:case 35672:return wb;case 35669:case 35673:return Tb;case 5125:return Eb;case 36294:return Ab;case 36295:return Cb;case 36296:return Rb;case 35678:case 36198:case 36298:case 36306:case 35682:return Lb;case 35679:case 36299:case 36307:return Ib;case 35680:case 36300:case 36308:case 36293:return Pb;case 36289:case 36303:case 36311:case 36292:return Db}}var kb=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=pb(t.type)}},Nb=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ub(t.type)}},Fb=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let n=0,a=i.length;n!==a;++n){let s=i[n];s.setValue(e,t[s.id],r)}}},Qu=/(\w+)(\])?(\[|\.)?/g;function Wp(e,t){e.seq.push(t),e.map[t.id]=t}function zb(e,t,r){let i=e.name,n=i.length;for(Qu.lastIndex=0;;){let a=Qu.exec(i),s=Qu.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===n){Wp(r,c===void 0?new kb(o,e,t):new Nb(o,e,t));break}else{let h=r.map[o];h===void 0&&(h=new Fb(o),Wp(r,h)),r=h}}}var Al=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<r;++i){let n=e.getActiveUniform(t,i),a=e.getUniformLocation(t,n.name);zb(n,a,this)}}setValue(e,t,r,i){let n=this.map[t];n!==void 0&&n.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let n=0,a=t.length;n!==a;++n){let s=t[n],o=r[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,n=e.length;i!==n;++i){let a=e[i];a.id in t&&r.push(a)}return r}};function jp(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}var Ob=37297,Hb=0;function Bb(e,t){let r=e.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,r.length);for(let s=n;s<a;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${r[s]}`)}return i.join(`
`)}var qp=new pt;function Vb(e){Lt._getMatrix(qp,Lt.workingColorSpace,e);let t=`mat3( ${qp.elements.map(r=>r.toFixed(4))} )`;switch(Lt.getTransfer(e)){case Rl:return[t,"LinearTransferOETF"];case zt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Xp(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),n=(e.getShaderInfoLog(t)||"").trim();if(i&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return r.toUpperCase()+`

`+n+`

`+Bb(e.getShaderSource(t),s)}else return n}function Gb(e,t){let r=Vb(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( value.rgb * ${r[0]}, value.a ) );`,"}"].join(`
`)}function $b(e,t){let r;switch(t){case Rv:r="Linear";break;case Lv:r="Reinhard";break;case Iv:r="Cineon";break;case Pv:r="ACESFilmic";break;case Uv:r="AgX";break;case kv:r="Neutral";break;case Dv:r="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),r="Linear"}return"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var yl=new X;function Wb(){Lt.getLuminanceCoefficients(yl);let e=yl.x.toFixed(4),t=yl.y.toFixed(4),r=yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jb(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function qb(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function Xb(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let a=e.getActiveAttrib(t,n),s=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),r[s]={type:a.type,location:e.getAttribLocation(t,s),locationSize:o}}return r}function io(e){return e!==""}function Zp(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(e){return e.replace(Zb,Kb)}var Yb=new Map;function Kb(e,t){let r=_t[t];if(r===void 0){let i=Yb.get(t);if(i!==void 0)r=_t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Wh(r)}var Jb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kp(e){return e.replace(Jb,Qb)}function Qb(e,t,r,i){let n="";for(let a=parseInt(t);a<parseInt(r);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Jp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function eM(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===rm?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===jh?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===sn&&(t="SHADOWMAP_TYPE_VSM"),t}function tM(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Qa:case es:t="ENVMAP_TYPE_CUBE";break;case Ul:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rM(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===es&&(t="ENVMAP_MODE_REFRACTION"),t}function iM(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case qh:t="ENVMAP_BLENDING_MULTIPLY";break;case Av:t="ENVMAP_BLENDING_MIX";break;case Cv:t="ENVMAP_BLENDING_ADD";break}return t}function nM(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let r=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,r),112)),texelHeight:i,maxMip:r}}function aM(e,t,r,i){let n=e.getContext(),a=r.defines,s=r.vertexShader,o=r.fragmentShader,l=eM(r),c=tM(r),h=rM(r),d=iM(r),f=nM(r),x=jb(r),v=qb(a),m=n.createProgram(),g,u,y=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(g=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v].filter(io).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v].filter(io).join(`
`),u.length>0&&(u+=`
`)):(g=[Jp(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),u=[Jp(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+c:"",r.envMap?"#define "+h:"",r.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor||r.batchingColor?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==Fn?"#define TONE_MAPPING":"",r.toneMapping!==Fn?_t.tonemapping_pars_fragment:"",r.toneMapping!==Fn?$b("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,Gb("linearToOutputTexel",r.outputColorSpace),Wb(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(io).join(`
`)),s=Wh(s),s=Zp(s,r),s=Yp(s,r),o=Wh(o),o=Zp(o,r),o=Yp(o,r),s=Kp(s),o=Kp(o),r.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",r.glslVersion===ip?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===ip?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let p=y+g+s,_=y+u+o,M=jp(n,n.VERTEX_SHADER,p),b=jp(n,n.FRAGMENT_SHADER,_);n.attachShader(m,M),n.attachShader(m,b),r.index0AttributeName!==void 0?n.bindAttribLocation(m,0,r.index0AttributeName):r.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function S(C){if(e.debug.checkShaderErrors){let R=n.getProgramInfoLog(m)||"",A=n.getShaderInfoLog(M)||"",L=n.getShaderInfoLog(b)||"",U=R.trim(),P=A.trim(),z=L.trim(),I=!0,O=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(I=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(n,m,M,b);else{let V=Xp(n,M,"vertex"),W=Xp(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+V+`
`+W)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(P===""||z==="")&&(O=!1);O&&(C.diagnostics={runnable:I,programLog:U,vertexShader:{log:P,prefix:g},fragmentShader:{log:z,prefix:u}})}n.deleteShader(M),n.deleteShader(b),E=new Al(n,m),w=Xb(n,m)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=n.getProgramParameter(m,Ob)),T},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=Hb++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}var sM=0,oM=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,r=e.fragmentShader,i=this._getShaderStage(t),n=this._getShaderStage(r),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new lM(e),t.set(e,r)),r}},lM=class{constructor(e){this.id=sM++,this.code=e,this.usedTimes=0}};function cM(e,t,r,i,n,a,s){let o=new Mm,l=new oM,c=new Set,h=[],d=n.logarithmicDepthBuffer,f=n.vertexTextures,x=n.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,T,C,R,A){let L=R.fog,U=A.geometry,P=w.isMeshStandardMaterial?R.environment:null,z=(w.isMeshStandardMaterial?r:t).get(w.envMap||P),I=z&&z.mapping===Ul?z.image.height:null,O=v[w.type];w.precision!==null&&(x=n.getMaxPrecision(w.precision),x!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",x,"instead."));let V=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,W=V!==void 0?V.length:0,Q=0;U.morphAttributes.position!==void 0&&(Q=1),U.morphAttributes.normal!==void 0&&(Q=2),U.morphAttributes.color!==void 0&&(Q=3);let be,me,$,ie;if(O){let It=Ri[O];be=It.vertexShader,me=It.fragmentShader}else be=w.vertexShader,me=w.fragmentShader,l.update(w),$=l.getVertexShaderID(w),ie=l.getFragmentShaderID(w);let ce=e.getRenderTarget(),de=e.state.buffers.depth.getReversed(),Y=A.isInstancedMesh===!0,ee=A.isBatchedMesh===!0,ae=!!w.map,N=!!w.matcap,se=!!z,pe=!!w.aoMap,Te=!!w.lightMap,fe=!!w.bumpMap,Ge=!!w.normalMap,we=!!w.displacementMap,Ae=!!w.emissiveMap,nt=!!w.metalnessMap,Ie=!!w.roughnessMap,Ze=w.anisotropy>0,B=w.clearcoat>0,D=w.dispersion>0,Z=w.iridescence>0,re=w.sheen>0,oe=w.transmission>0,le=Ze&&!!w.anisotropyMap,Se=B&&!!w.clearcoatMap,ve=B&&!!w.clearcoatNormalMap,De=B&&!!w.clearcoatRoughnessMap,ze=Z&&!!w.iridescenceMap,_e=Z&&!!w.iridescenceThicknessMap,ke=re&&!!w.sheenColorMap,We=re&&!!w.sheenRoughnessMap,je=!!w.specularMap,Re=!!w.specularColorMap,ut=!!w.specularIntensityMap,q=oe&&!!w.transmissionMap,Ne=oe&&!!w.thicknessMap,Pe=!!w.gradientMap,Ke=!!w.alphaMap,Me=w.alphaTest>0,ge=!!w.alphaHash,Ye=!!w.extensions,rt=Fn;w.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(rt=e.toneMapping);let jt={shaderID:O,shaderType:w.type,shaderName:w.name,vertexShader:be,fragmentShader:me,defines:w.defines,customVertexShaderID:$,customFragmentShaderID:ie,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:x,batching:ee,batchingColor:ee&&A._colorsTexture!==null,instancing:Y,instancingColor:Y&&A.instanceColor!==null,instancingMorph:Y&&A.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ce===null?e.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ts,alphaToCoverage:!!w.alphaToCoverage,map:ae,matcap:N,envMap:se,envMapMode:se&&z.mapping,envMapCubeUVHeight:I,aoMap:pe,lightMap:Te,bumpMap:fe,normalMap:Ge,displacementMap:f&&we,emissiveMap:Ae,normalMapObjectSpace:Ge&&w.normalMapType===Ov,normalMapTangentSpace:Ge&&w.normalMapType===dm,metalnessMap:nt,roughnessMap:Ie,anisotropy:Ze,anisotropyMap:le,clearcoat:B,clearcoatMap:Se,clearcoatNormalMap:ve,clearcoatRoughnessMap:De,dispersion:D,iridescence:Z,iridescenceMap:ze,iridescenceThicknessMap:_e,sheen:re,sheenColorMap:ke,sheenRoughnessMap:We,specularMap:je,specularColorMap:Re,specularIntensityMap:ut,transmission:oe,transmissionMap:q,thicknessMap:Ne,gradientMap:Pe,opaque:w.transparent===!1&&w.blending===Pi&&w.alphaToCoverage===!1,alphaMap:Ke,alphaTest:Me,alphaHash:ge,combine:w.combine,mapUv:ae&&m(w.map.channel),aoMapUv:pe&&m(w.aoMap.channel),lightMapUv:Te&&m(w.lightMap.channel),bumpMapUv:fe&&m(w.bumpMap.channel),normalMapUv:Ge&&m(w.normalMap.channel),displacementMapUv:we&&m(w.displacementMap.channel),emissiveMapUv:Ae&&m(w.emissiveMap.channel),metalnessMapUv:nt&&m(w.metalnessMap.channel),roughnessMapUv:Ie&&m(w.roughnessMap.channel),anisotropyMapUv:le&&m(w.anisotropyMap.channel),clearcoatMapUv:Se&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:ve&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:De&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ze&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:We&&m(w.sheenRoughnessMap.channel),specularMapUv:je&&m(w.specularMap.channel),specularColorMapUv:Re&&m(w.specularColorMap.channel),specularIntensityMapUv:ut&&m(w.specularIntensityMap.channel),transmissionMapUv:q&&m(w.transmissionMap.channel),thicknessMapUv:Ne&&m(w.thicknessMap.channel),alphaMapUv:Ke&&m(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ge||Ze),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!U.attributes.uv&&(ae||Ke),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:de,skinning:A.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:Q,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:w.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:ae&&w.map.isVideoTexture===!0&&Lt.getTransfer(w.map.colorSpace)===zt,decodeVideoTextureEmissive:Ae&&w.emissiveMap.isVideoTexture===!0&&Lt.getTransfer(w.emissiveMap.colorSpace)===zt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===lr,flipSided:w.side===vr,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ye&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&w.extensions.multiDraw===!0||ee)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function u(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)T.push(C),T.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(y(T,w),p(T,w),T.push(e.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function y(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function p(w,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){let T=v[w.type],C;if(T){let R=Ri[T];C=px.clone(R.uniforms)}else C=w.uniforms;return C}function M(w,T){let C;for(let R=0,A=h.length;R<A;R++){let L=h[R];if(L.cacheKey===T){C=L,++C.usedTimes;break}}return C===void 0&&(C=new aM(e,T,w,a),h.push(C)),C}function b(w){if(--w.usedTimes===0){let T=h.indexOf(w);h[T]=h[h.length-1],h.pop(),w.destroy()}}function S(w){l.remove(w)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:E}}function uM(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function n(s,o,l){e.get(s)[o]=l}function a(){e=new WeakMap}return{has:t,get:r,remove:i,update:n,dispose:a}}function hM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Qp(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function em(){let e=[],t=0,r=[],i=[],n=[];function a(){t=0,r.length=0,i.length=0,n.length=0}function s(d,f,x,v,m,g){let u=e[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:x,groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},e[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=x,u.groupOrder=v,u.renderOrder=d.renderOrder,u.z=m,u.group=g),t++,u}function o(d,f,x,v,m,g){let u=s(d,f,x,v,m,g);x.transmission>0?i.push(u):x.transparent===!0?n.push(u):r.push(u)}function l(d,f,x,v,m,g){let u=s(d,f,x,v,m,g);x.transmission>0?i.unshift(u):x.transparent===!0?n.unshift(u):r.unshift(u)}function c(d,f){r.length>1&&r.sort(d||hM),i.length>1&&i.sort(f||Qp),n.length>1&&n.sort(f||Qp)}function h(){for(let d=t,f=e.length;d<f;d++){let x=e[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:r,transmissive:i,transparent:n,init:a,push:o,unshift:l,finish:h,sort:c}}function dM(){let e=new WeakMap;function t(i,n){let a=e.get(i),s;return a===void 0?(s=new em,e.set(i,[s])):n>=a.length?(s=new em,a.push(s)):s=a[n],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function fM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={direction:new X,color:new Ve};break;case"SpotLight":r={position:new X,direction:new X,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new X,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":r={direction:new X,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":r={color:new Ve,position:new X,halfWidth:new X,halfHeight:new X};break}return e[t.id]=r,r}}}function pM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var mM=0;function gM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function vM(e){let t=new fM,r=pM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);let n=new X,a=new kt,s=new kt;function o(c){let h=0,d=0,f=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let x=0,v=0,m=0,g=0,u=0,y=0,p=0,_=0,M=0,b=0,S=0;c.sort(gM);for(let w=0,T=c.length;w<T;w++){let C=c[w],R=C.color,A=C.intensity,L=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=R.r*A,d+=R.g*A,f+=R.b*A;else if(C.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(C.sh.coefficients[P],A);S++}else if(C.isDirectionalLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,I=r.get(C);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,i.directionalShadow[x]=I,i.directionalShadowMap[x]=U,i.directionalShadowMatrix[x]=C.shadow.matrix,y++}i.directional[x]=P,x++}else if(C.isSpotLight){let P=t.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(R).multiplyScalar(A),P.distance=L,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,i.spot[m]=P;let z=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,z.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[m]=z.matrix,C.castShadow){let I=r.get(C);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,i.spotShadow[m]=I,i.spotShadowMap[m]=U,_++}m++}else if(C.isRectAreaLight){let P=t.get(C);P.color.copy(R).multiplyScalar(A),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=P,g++}else if(C.isPointLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){let z=C.shadow,I=r.get(C);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,I.shadowCameraNear=z.camera.near,I.shadowCameraFar=z.camera.far,i.pointShadow[v]=I,i.pointShadowMap[v]=U,i.pointShadowMatrix[v]=C.shadow.matrix,p++}i.point[v]=P,v++}else if(C.isHemisphereLight){let P=t.get(C);P.skyColor.copy(C.color).multiplyScalar(A),P.groundColor.copy(C.groundColor).multiplyScalar(A),i.hemi[u]=P,u++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let E=i.hash;(E.directionalLength!==x||E.pointLength!==v||E.spotLength!==m||E.rectAreaLength!==g||E.hemiLength!==u||E.numDirectionalShadows!==y||E.numPointShadows!==p||E.numSpotShadows!==_||E.numSpotMaps!==M||E.numLightProbes!==S)&&(i.directional.length=x,i.spot.length=m,i.rectArea.length=g,i.point.length=v,i.hemi.length=u,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=p,i.pointShadowMap.length=p,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=p,i.spotLightMatrix.length=_+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=S,E.directionalLength=x,E.pointLength=v,E.spotLength=m,E.rectAreaLength=g,E.hemiLength=u,E.numDirectionalShadows=y,E.numPointShadows=p,E.numSpotShadows=_,E.numSpotMaps=M,E.numLightProbes=S,i.version=mM++)}function l(c,h){let d=0,f=0,x=0,v=0,m=0,g=h.matrixWorldInverse;for(let u=0,y=c.length;u<y;u++){let p=c[u];if(p.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(p.matrixWorld),n.setFromMatrixPosition(p.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),d++}else if(p.isSpotLight){let _=i.spot[x];_.position.setFromMatrixPosition(p.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(p.matrixWorld),n.setFromMatrixPosition(p.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),x++}else if(p.isRectAreaLight){let _=i.rectArea[v];_.position.setFromMatrixPosition(p.matrixWorld),_.position.applyMatrix4(g),s.identity(),a.copy(p.matrixWorld),a.premultiply(g),s.extractRotation(a),_.halfWidth.set(p.width*.5,0,0),_.halfHeight.set(0,p.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),v++}else if(p.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(p.matrixWorld),_.position.applyMatrix4(g),f++}else if(p.isHemisphereLight){let _=i.hemi[m];_.direction.setFromMatrixPosition(p.matrixWorld),_.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function tm(e){let t=new vM(e),r=[],i=[];function n(h){c.camera=h,r.length=0,i.length=0}function a(h){r.push(h)}function s(h){i.push(h)}function o(){t.setup(r)}function l(h){t.setupView(r,h)}let c={lightsArray:r,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function xM(e){let t=new WeakMap;function r(n,a=0){let s=t.get(n),o;return s===void 0?(o=new tm(e),t.set(n,[o])):a>=s.length?(o=new tm(e),s.push(o)):o=s[a],o}function i(){t=new WeakMap}return{get:r,dispose:i}}var _M=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yM=`uniform sampler2D shadow_pass;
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
}`;function bM(e,t,r){let i=new ho,n=new at,a=new at,s=new Et,o=new Ex({depthPacking:zv}),l=new Ax,c={},h=r.maxTextureSize,d={[On]:vr,[vr]:On,[lr]:lr},f=new xr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:_M,fragmentShader:yM}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let v=new er;v.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Ft(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rm;let u=this.type;this.render=function(b,S,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let w=e.getRenderTarget(),T=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),R=e.state;R.setBlending(Nn),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let A=u!==sn&&this.type===sn,L=u===sn&&this.type!==sn;for(let U=0,P=b.length;U<P;U++){let z=b[U],I=z.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;n.copy(I.mapSize);let O=I.getFrameExtents();if(n.multiply(O),a.copy(I.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/O.x),n.x=a.x*O.x,I.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/O.y),n.y=a.y*O.y,I.mapSize.y=a.y)),I.map===null||A===!0||L===!0){let W=this.type!==sn?{minFilter:Zr,magFilter:Zr}:{};I.map!==null&&I.map.dispose(),I.map=new un(n.x,n.y,W),I.map.texture.name=z.name+".shadowMap",I.camera.updateProjectionMatrix()}e.setRenderTarget(I.map),e.clear();let V=I.getViewportCount();for(let W=0;W<V;W++){let Q=I.getViewport(W);s.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),R.viewport(s),I.updateMatrices(z,W),i=I.getFrustum(),_(S,E,I.camera,z,this.type)}I.isPointLightShadow!==!0&&this.type===sn&&y(I,E),I.needsUpdate=!1}u=this.type,g.needsUpdate=!1,e.setRenderTarget(w,T,C)};function y(b,S){let E=t.update(m);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,x.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new un(n.x,n.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(S,null,E,f,m,null),x.uniforms.shadow_pass.value=b.mapPass.texture,x.uniforms.resolution.value=b.mapSize,x.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(S,null,E,x,m,null)}function p(b,S,E,w){let T=null,C=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)T=C;else if(T=E.isPointLight===!0?l:o,e.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let R=T.uuid,A=S.uuid,L=c[R];L===void 0&&(L={},c[R]=L);let U=L[A];U===void 0&&(U=T.clone(),L[A]=U,S.addEventListener("dispose",M)),T=U}if(T.visible=S.visible,T.wireframe=S.wireframe,w===sn?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:d[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=e.properties.get(T);R.light=E}return T}function _(b,S,E,w,T){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===sn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let R=t.update(b),A=b.material;if(Array.isArray(A)){let L=R.groups;for(let U=0,P=L.length;U<P;U++){let z=L[U],I=A[z.materialIndex];if(I&&I.visible){let O=p(b,I,w,T);b.onBeforeShadow(e,b,S,E,R,O,z),e.renderBufferDirect(E,null,R,O,b,z),b.onAfterShadow(e,b,S,E,R,O,z)}}}else if(A.visible){let L=p(b,A,w,T);b.onBeforeShadow(e,b,S,E,R,L,null),e.renderBufferDirect(E,null,R,L,b,null),b.onAfterShadow(e,b,S,E,R,L,null)}}let C=b.children;for(let R=0,A=C.length;R<A;R++)_(C[R],S,E,w,T)}function M(b){b.target.removeEventListener("dispose",M);for(let S in c){let E=c[S],w=b.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}var MM={[rh]:ih,[nh]:oh,[ah]:lh,[Ja]:sh,[ih]:rh,[oh]:nh,[lh]:ah,[sh]:Ja};function SM(e,t){function r(){let q=!1,Ne=new Et,Pe=null,Ke=new Et(0,0,0,0);return{setMask:function(Me){Pe!==Me&&!q&&(e.colorMask(Me,Me,Me,Me),Pe=Me)},setLocked:function(Me){q=Me},setClear:function(Me,ge,Ye,rt,jt){jt===!0&&(Me*=rt,ge*=rt,Ye*=rt),Ne.set(Me,ge,Ye,rt),Ke.equals(Ne)===!1&&(e.clearColor(Me,ge,Ye,rt),Ke.copy(Ne))},reset:function(){q=!1,Pe=null,Ke.set(-1,0,0,0)}}}function i(){let q=!1,Ne=!1,Pe=null,Ke=null,Me=null;return{setReversed:function(ge){if(Ne!==ge){let Ye=t.get("EXT_clip_control");ge?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),Ne=ge;let rt=Me;Me=null,this.setClear(rt)}},getReversed:function(){return Ne},setTest:function(ge){ge?ce(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(ge){Pe!==ge&&!q&&(e.depthMask(ge),Pe=ge)},setFunc:function(ge){if(Ne&&(ge=MM[ge]),Ke!==ge){switch(ge){case rh:e.depthFunc(e.NEVER);break;case ih:e.depthFunc(e.ALWAYS);break;case nh:e.depthFunc(e.LESS);break;case Ja:e.depthFunc(e.LEQUAL);break;case ah:e.depthFunc(e.EQUAL);break;case sh:e.depthFunc(e.GEQUAL);break;case oh:e.depthFunc(e.GREATER);break;case lh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ke=ge}},setLocked:function(ge){q=ge},setClear:function(ge){Me!==ge&&(Ne&&(ge=1-ge),e.clearDepth(ge),Me=ge)},reset:function(){q=!1,Pe=null,Ke=null,Me=null,Ne=!1}}}function n(){let q=!1,Ne=null,Pe=null,Ke=null,Me=null,ge=null,Ye=null,rt=null,jt=null;return{setTest:function(It){q||(It?ce(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(It){Ne!==It&&!q&&(e.stencilMask(It),Ne=It)},setFunc:function(It,Ar,Ur){(Pe!==It||Ke!==Ar||Me!==Ur)&&(e.stencilFunc(It,Ar,Ur),Pe=It,Ke=Ar,Me=Ur)},setOp:function(It,Ar,Ur){(ge!==It||Ye!==Ar||rt!==Ur)&&(e.stencilOp(It,Ar,Ur),ge=It,Ye=Ar,rt=Ur)},setLocked:function(It){q=It},setClear:function(It){jt!==It&&(e.clearStencil(It),jt=It)},reset:function(){q=!1,Ne=null,Pe=null,Ke=null,Me=null,ge=null,Ye=null,rt=null,jt=null}}}let a=new r,s=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,x=[],v=null,m=!1,g=null,u=null,y=null,p=null,_=null,M=null,b=null,S=new Ve(0,0,0),E=0,w=!1,T=null,C=null,R=null,A=null,L=null,U=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,z=0,I=e.getParameter(e.VERSION);I.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(I)[1]),P=z>=1):I.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),P=z>=2);let O=null,V={},W=e.getParameter(e.SCISSOR_BOX),Q=e.getParameter(e.VIEWPORT),be=new Et().fromArray(W),me=new Et().fromArray(Q);function $(q,Ne,Pe,Ke){let Me=new Uint8Array(4),ge=e.createTexture();e.bindTexture(q,ge),e.texParameteri(q,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(q,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ye=0;Ye<Pe;Ye++)q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?e.texImage3D(Ne,0,e.RGBA,1,1,Ke,0,e.RGBA,e.UNSIGNED_BYTE,Me):e.texImage2D(Ne+Ye,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Me);return ge}let ie={};ie[e.TEXTURE_2D]=$(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=$(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=$(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=$(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ce(e.DEPTH_TEST),s.setFunc(Ja),fe(!1),Ge(Yf),ce(e.CULL_FACE),pe(Nn);function ce(q){h[q]!==!0&&(e.enable(q),h[q]=!0)}function de(q){h[q]!==!1&&(e.disable(q),h[q]=!1)}function Y(q,Ne){return d[q]!==Ne?(e.bindFramebuffer(q,Ne),d[q]=Ne,q===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=Ne),q===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=Ne),!0):!1}function ee(q,Ne){let Pe=x,Ke=!1;if(q){Pe=f.get(Ne),Pe===void 0&&(Pe=[],f.set(Ne,Pe));let Me=q.textures;if(Pe.length!==Me.length||Pe[0]!==e.COLOR_ATTACHMENT0){for(let ge=0,Ye=Me.length;ge<Ye;ge++)Pe[ge]=e.COLOR_ATTACHMENT0+ge;Pe.length=Me.length,Ke=!0}}else Pe[0]!==e.BACK&&(Pe[0]=e.BACK,Ke=!0);Ke&&e.drawBuffers(Pe)}function ae(q){return v!==q?(e.useProgram(q),v=q,!0):!1}let N={[ia]:e.FUNC_ADD,[uv]:e.FUNC_SUBTRACT,[hv]:e.FUNC_REVERSE_SUBTRACT};N[dv]=e.MIN,N[fv]=e.MAX;let se={[pv]:e.ZERO,[mv]:e.ONE,[gv]:e.SRC_COLOR,[eh]:e.SRC_ALPHA,[Mv]:e.SRC_ALPHA_SATURATE,[yv]:e.DST_COLOR,[xv]:e.DST_ALPHA,[vv]:e.ONE_MINUS_SRC_COLOR,[th]:e.ONE_MINUS_SRC_ALPHA,[bv]:e.ONE_MINUS_DST_COLOR,[_v]:e.ONE_MINUS_DST_ALPHA,[Sv]:e.CONSTANT_COLOR,[wv]:e.ONE_MINUS_CONSTANT_COLOR,[Tv]:e.CONSTANT_ALPHA,[Ev]:e.ONE_MINUS_CONSTANT_ALPHA};function pe(q,Ne,Pe,Ke,Me,ge,Ye,rt,jt,It){if(q===Nn){m===!0&&(de(e.BLEND),m=!1);return}if(m===!1&&(ce(e.BLEND),m=!0),q!==cv){if(q!==g||It!==w){if((u!==ia||_!==ia)&&(e.blendEquation(e.FUNC_ADD),u=ia,_=ia),It)switch(q){case Pi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Di:e.blendFunc(e.ONE,e.ONE);break;case Kf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Jf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Pi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Di:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Kf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}y=null,p=null,M=null,b=null,S.set(0,0,0),E=0,g=q,w=It}return}Me=Me||Ne,ge=ge||Pe,Ye=Ye||Ke,(Ne!==u||Me!==_)&&(e.blendEquationSeparate(N[Ne],N[Me]),u=Ne,_=Me),(Pe!==y||Ke!==p||ge!==M||Ye!==b)&&(e.blendFuncSeparate(se[Pe],se[Ke],se[ge],se[Ye]),y=Pe,p=Ke,M=ge,b=Ye),(rt.equals(S)===!1||jt!==E)&&(e.blendColor(rt.r,rt.g,rt.b,jt),S.copy(rt),E=jt),g=q,w=!1}function Te(q,Ne){q.side===lr?de(e.CULL_FACE):ce(e.CULL_FACE);let Pe=q.side===vr;Ne&&(Pe=!Pe),fe(Pe),q.blending===Pi&&q.transparent===!1?pe(Nn):pe(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),s.setFunc(q.depthFunc),s.setTest(q.depthTest),s.setMask(q.depthWrite),a.setMask(q.colorWrite);let Ke=q.stencilWrite;o.setTest(Ke),Ke&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Ae(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function fe(q){T!==q&&(q?e.frontFace(e.CW):e.frontFace(e.CCW),T=q)}function Ge(q){q!==ov?(ce(e.CULL_FACE),q!==C&&(q===Yf?e.cullFace(e.BACK):q===lv?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):de(e.CULL_FACE),C=q}function we(q){q!==R&&(P&&e.lineWidth(q),R=q)}function Ae(q,Ne,Pe){q?(ce(e.POLYGON_OFFSET_FILL),(A!==Ne||L!==Pe)&&(e.polygonOffset(Ne,Pe),A=Ne,L=Pe)):de(e.POLYGON_OFFSET_FILL)}function nt(q){q?ce(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function Ie(q){q===void 0&&(q=e.TEXTURE0+U-1),O!==q&&(e.activeTexture(q),O=q)}function Ze(q,Ne,Pe){Pe===void 0&&(O===null?Pe=e.TEXTURE0+U-1:Pe=O);let Ke=V[Pe];Ke===void 0&&(Ke={type:void 0,texture:void 0},V[Pe]=Ke),(Ke.type!==q||Ke.texture!==Ne)&&(O!==Pe&&(e.activeTexture(Pe),O=Pe),e.bindTexture(q,Ne||ie[q]),Ke.type=q,Ke.texture=Ne)}function B(){let q=V[O];q!==void 0&&q.type!==void 0&&(e.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function D(){try{e.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Z(){try{e.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function re(){try{e.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function oe(){try{e.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function le(){try{e.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Se(){try{e.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ve(){try{e.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function De(){try{e.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ze(){try{e.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _e(){try{e.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ke(q){be.equals(q)===!1&&(e.scissor(q.x,q.y,q.z,q.w),be.copy(q))}function We(q){me.equals(q)===!1&&(e.viewport(q.x,q.y,q.z,q.w),me.copy(q))}function je(q,Ne){let Pe=c.get(Ne);Pe===void 0&&(Pe=new WeakMap,c.set(Ne,Pe));let Ke=Pe.get(q);Ke===void 0&&(Ke=e.getUniformBlockIndex(Ne,q.name),Pe.set(q,Ke))}function Re(q,Ne){let Pe=c.get(Ne).get(q);l.get(Ne)!==Pe&&(e.uniformBlockBinding(Ne,Pe,q.__bindingPointIndex),l.set(Ne,Pe))}function ut(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},O=null,V={},d={},f=new WeakMap,x=[],v=null,m=!1,g=null,u=null,y=null,p=null,_=null,M=null,b=null,S=new Ve(0,0,0),E=0,w=!1,T=null,C=null,R=null,A=null,L=null,be.set(0,0,e.canvas.width,e.canvas.height),me.set(0,0,e.canvas.width,e.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:ce,disable:de,bindFramebuffer:Y,drawBuffers:ee,useProgram:ae,setBlending:pe,setMaterial:Te,setFlipSided:fe,setCullFace:Ge,setLineWidth:we,setPolygonOffset:Ae,setScissorTest:nt,activeTexture:Ie,bindTexture:Ze,unbindTexture:B,compressedTexImage2D:D,compressedTexImage3D:Z,texImage2D:ze,texImage3D:_e,updateUBOMapping:je,uniformBlockBinding:Re,texStorage2D:ve,texStorage3D:De,texSubImage2D:re,texSubImage3D:oe,compressedTexSubImage2D:le,compressedTexSubImage3D:Se,scissor:ke,viewport:We,reset:ut}}function wM(e,t,r,i,n,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap,d,f=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(B,D){return x?new OffscreenCanvas(B,D):Il("canvas")}function m(B,D,Z){let re=1,oe=Ze(B);if((oe.width>Z||oe.height>Z)&&(re=Z/Math.max(oe.width,oe.height)),re<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let le=Math.floor(re*oe.width),Se=Math.floor(re*oe.height);d===void 0&&(d=v(le,Se));let ve=D?v(le,Se):d;return ve.width=le,ve.height=Se,ve.getContext("2d").drawImage(B,0,0,le,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+le+"x"+Se+")."),ve}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),B;return B}function g(B){return B.generateMipmaps}function u(B){e.generateMipmap(B)}function y(B){return B.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?e.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function p(B,D,Z,re,oe=!1){if(B!==null){if(e[B]!==void 0)return e[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let le=D;if(D===e.RED&&(Z===e.FLOAT&&(le=e.R32F),Z===e.HALF_FLOAT&&(le=e.R16F),Z===e.UNSIGNED_BYTE&&(le=e.R8)),D===e.RED_INTEGER&&(Z===e.UNSIGNED_BYTE&&(le=e.R8UI),Z===e.UNSIGNED_SHORT&&(le=e.R16UI),Z===e.UNSIGNED_INT&&(le=e.R32UI),Z===e.BYTE&&(le=e.R8I),Z===e.SHORT&&(le=e.R16I),Z===e.INT&&(le=e.R32I)),D===e.RG&&(Z===e.FLOAT&&(le=e.RG32F),Z===e.HALF_FLOAT&&(le=e.RG16F),Z===e.UNSIGNED_BYTE&&(le=e.RG8)),D===e.RG_INTEGER&&(Z===e.UNSIGNED_BYTE&&(le=e.RG8UI),Z===e.UNSIGNED_SHORT&&(le=e.RG16UI),Z===e.UNSIGNED_INT&&(le=e.RG32UI),Z===e.BYTE&&(le=e.RG8I),Z===e.SHORT&&(le=e.RG16I),Z===e.INT&&(le=e.RG32I)),D===e.RGB_INTEGER&&(Z===e.UNSIGNED_BYTE&&(le=e.RGB8UI),Z===e.UNSIGNED_SHORT&&(le=e.RGB16UI),Z===e.UNSIGNED_INT&&(le=e.RGB32UI),Z===e.BYTE&&(le=e.RGB8I),Z===e.SHORT&&(le=e.RGB16I),Z===e.INT&&(le=e.RGB32I)),D===e.RGBA_INTEGER&&(Z===e.UNSIGNED_BYTE&&(le=e.RGBA8UI),Z===e.UNSIGNED_SHORT&&(le=e.RGBA16UI),Z===e.UNSIGNED_INT&&(le=e.RGBA32UI),Z===e.BYTE&&(le=e.RGBA8I),Z===e.SHORT&&(le=e.RGBA16I),Z===e.INT&&(le=e.RGBA32I)),D===e.RGB&&(Z===e.UNSIGNED_INT_5_9_9_9_REV&&(le=e.RGB9_E5),Z===e.UNSIGNED_INT_10F_11F_11F_REV&&(le=e.R11F_G11F_B10F)),D===e.RGBA){let Se=oe?Rl:Lt.getTransfer(re);Z===e.FLOAT&&(le=e.RGBA32F),Z===e.HALF_FLOAT&&(le=e.RGBA16F),Z===e.UNSIGNED_BYTE&&(le=Se===zt?e.SRGB8_ALPHA8:e.RGBA8),Z===e.UNSIGNED_SHORT_4_4_4_4&&(le=e.RGBA4),Z===e.UNSIGNED_SHORT_5_5_5_1&&(le=e.RGB5_A1)}return(le===e.R16F||le===e.R32F||le===e.RG16F||le===e.RG32F||le===e.RGBA16F||le===e.RGBA32F)&&t.get("EXT_color_buffer_float"),le}function _(B,D){let Z;return B?D===null||D===cn||D===ao?Z=e.DEPTH24_STENCIL8:D===on?Z=e.DEPTH32F_STENCIL8:D===no&&(Z=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===cn||D===ao?Z=e.DEPTH_COMPONENT24:D===on?Z=e.DEPTH_COMPONENT32F:D===no&&(Z=e.DEPTH_COMPONENT16),Z}function M(B,D){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==Zr&&B.minFilter!==ai?Math.log2(Math.max(D.width,D.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?D.mipmaps.length:1}function b(B){let D=B.target;D.removeEventListener("dispose",b),E(D),D.isVideoTexture&&h.delete(D)}function S(B){let D=B.target;D.removeEventListener("dispose",S),T(D)}function E(B){let D=i.get(B);if(D.__webglInit===void 0)return;let Z=B.source,re=f.get(Z);if(re){let oe=re[D.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&w(B),Object.keys(re).length===0&&f.delete(Z)}i.remove(B)}function w(B){let D=i.get(B);e.deleteTexture(D.__webglTexture);let Z=B.source,re=f.get(Z);delete re[D.__cacheKey],s.memory.textures--}function T(B){let D=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(D.__webglFramebuffer[re]))for(let oe=0;oe<D.__webglFramebuffer[re].length;oe++)e.deleteFramebuffer(D.__webglFramebuffer[re][oe]);else e.deleteFramebuffer(D.__webglFramebuffer[re]);D.__webglDepthbuffer&&e.deleteRenderbuffer(D.__webglDepthbuffer[re])}else{if(Array.isArray(D.__webglFramebuffer))for(let re=0;re<D.__webglFramebuffer.length;re++)e.deleteFramebuffer(D.__webglFramebuffer[re]);else e.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&e.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&e.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let re=0;re<D.__webglColorRenderbuffer.length;re++)D.__webglColorRenderbuffer[re]&&e.deleteRenderbuffer(D.__webglColorRenderbuffer[re]);D.__webglDepthRenderbuffer&&e.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let Z=B.textures;for(let re=0,oe=Z.length;re<oe;re++){let le=i.get(Z[re]);le.__webglTexture&&(e.deleteTexture(le.__webglTexture),s.memory.textures--),i.remove(Z[re])}i.remove(B)}let C=0;function R(){C=0}function A(){let B=C;return B>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+n.maxTextures),C+=1,B}function L(B){let D=[];return D.push(B.wrapS),D.push(B.wrapT),D.push(B.wrapR||0),D.push(B.magFilter),D.push(B.minFilter),D.push(B.anisotropy),D.push(B.internalFormat),D.push(B.format),D.push(B.type),D.push(B.generateMipmaps),D.push(B.premultiplyAlpha),D.push(B.flipY),D.push(B.unpackAlignment),D.push(B.colorSpace),D.join()}function U(B,D){let Z=i.get(B);if(B.isVideoTexture&&nt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Z.__version!==B.version){let re=B.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(Z,B,D);return}}else B.isExternalTexture&&(Z.__webglTexture=B.sourceTexture?B.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,Z.__webglTexture,e.TEXTURE0+D)}function P(B,D){let Z=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Z.__version!==B.version){ie(Z,B,D);return}r.bindTexture(e.TEXTURE_2D_ARRAY,Z.__webglTexture,e.TEXTURE0+D)}function z(B,D){let Z=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Z.__version!==B.version){ie(Z,B,D);return}r.bindTexture(e.TEXTURE_3D,Z.__webglTexture,e.TEXTURE0+D)}function I(B,D){let Z=i.get(B);if(B.version>0&&Z.__version!==B.version){ce(Z,B,D);return}r.bindTexture(e.TEXTURE_CUBE_MAP,Z.__webglTexture,e.TEXTURE0+D)}let O={[hh]:e.REPEAT,[aa]:e.CLAMP_TO_EDGE,[dh]:e.MIRRORED_REPEAT},V={[Zr]:e.NEAREST,[Nv]:e.NEAREST_MIPMAP_NEAREST,[Xo]:e.NEAREST_MIPMAP_LINEAR,[ai]:e.LINEAR,[xu]:e.LINEAR_MIPMAP_NEAREST,[sa]:e.LINEAR_MIPMAP_LINEAR},W={[Hv]:e.NEVER,[jv]:e.ALWAYS,[Bv]:e.LESS,[fm]:e.LEQUAL,[Vv]:e.EQUAL,[Wv]:e.GEQUAL,[Gv]:e.GREATER,[$v]:e.NOTEQUAL};function Q(B,D){if(D.type===on&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===ai||D.magFilter===xu||D.magFilter===Xo||D.magFilter===sa||D.minFilter===ai||D.minFilter===xu||D.minFilter===Xo||D.minFilter===sa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(B,e.TEXTURE_WRAP_S,O[D.wrapS]),e.texParameteri(B,e.TEXTURE_WRAP_T,O[D.wrapT]),(B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY)&&e.texParameteri(B,e.TEXTURE_WRAP_R,O[D.wrapR]),e.texParameteri(B,e.TEXTURE_MAG_FILTER,V[D.magFilter]),e.texParameteri(B,e.TEXTURE_MIN_FILTER,V[D.minFilter]),D.compareFunction&&(e.texParameteri(B,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(B,e.TEXTURE_COMPARE_FUNC,W[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Zr||D.minFilter!==Xo&&D.minFilter!==sa||D.type===on&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");e.texParameterf(B,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,n.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function be(B,D){let Z=!1;B.__webglInit===void 0&&(B.__webglInit=!0,D.addEventListener("dispose",b));let re=D.source,oe=f.get(re);oe===void 0&&(oe={},f.set(re,oe));let le=L(D);if(le!==B.__cacheKey){oe[le]===void 0&&(oe[le]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,Z=!0),oe[le].usedTimes++;let Se=oe[B.__cacheKey];Se!==void 0&&(oe[B.__cacheKey].usedTimes--,Se.usedTimes===0&&w(D)),B.__cacheKey=le,B.__webglTexture=oe[le].texture}return Z}function me(B,D,Z){return Math.floor(Math.floor(B/Z)/D)}function $(B,D,Z,re){let oe=B.updateRanges;if(oe.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,D.width,D.height,Z,re,D.data);else{oe.sort((ze,_e)=>ze.start-_e.start);let le=0;for(let ze=1;ze<oe.length;ze++){let _e=oe[le],ke=oe[ze],We=_e.start+_e.count,je=me(ke.start,D.width,4),Re=me(_e.start,D.width,4);ke.start<=We+1&&je===Re&&me(ke.start+ke.count-1,D.width,4)===je?_e.count=Math.max(_e.count,ke.start+ke.count-_e.start):(++le,oe[le]=ke)}oe.length=le+1;let Se=e.getParameter(e.UNPACK_ROW_LENGTH),ve=e.getParameter(e.UNPACK_SKIP_PIXELS),De=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,D.width);for(let ze=0,_e=oe.length;ze<_e;ze++){let ke=oe[ze],We=Math.floor(ke.start/4),je=Math.ceil(ke.count/4),Re=We%D.width,ut=Math.floor(We/D.width),q=je;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Re),e.pixelStorei(e.UNPACK_SKIP_ROWS,ut),r.texSubImage2D(e.TEXTURE_2D,0,Re,ut,q,1,Z,re,D.data)}B.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,Se),e.pixelStorei(e.UNPACK_SKIP_PIXELS,ve),e.pixelStorei(e.UNPACK_SKIP_ROWS,De)}}function ie(B,D,Z){let re=e.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(re=e.TEXTURE_2D_ARRAY),D.isData3DTexture&&(re=e.TEXTURE_3D);let oe=be(B,D),le=D.source;r.bindTexture(re,B.__webglTexture,e.TEXTURE0+Z);let Se=i.get(le);if(le.version!==Se.__version||oe===!0){r.activeTexture(e.TEXTURE0+Z);let ve=Lt.getPrimaries(Lt.workingColorSpace),De=D.colorSpace===kn?null:Lt.getPrimaries(D.colorSpace),ze=D.colorSpace===kn||ve===De?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let _e=m(D.image,!1,n.maxTextureSize);_e=Ie(D,_e);let ke=a.convert(D.format,D.colorSpace),We=a.convert(D.type),je=p(D.internalFormat,ke,We,D.colorSpace,D.isVideoTexture);Q(re,D);let Re,ut=D.mipmaps,q=D.isVideoTexture!==!0,Ne=Se.__version===void 0||oe===!0,Pe=le.dataReady,Ke=M(D,_e);if(D.isDepthTexture)je=_(D.format===oo,D.type),Ne&&(q?r.texStorage2D(e.TEXTURE_2D,1,je,_e.width,_e.height):r.texImage2D(e.TEXTURE_2D,0,je,_e.width,_e.height,0,ke,We,null));else if(D.isDataTexture)if(ut.length>0){q&&Ne&&r.texStorage2D(e.TEXTURE_2D,Ke,je,ut[0].width,ut[0].height);for(let Me=0,ge=ut.length;Me<ge;Me++)Re=ut[Me],q?Pe&&r.texSubImage2D(e.TEXTURE_2D,Me,0,0,Re.width,Re.height,ke,We,Re.data):r.texImage2D(e.TEXTURE_2D,Me,je,Re.width,Re.height,0,ke,We,Re.data);D.generateMipmaps=!1}else q?(Ne&&r.texStorage2D(e.TEXTURE_2D,Ke,je,_e.width,_e.height),Pe&&$(D,_e,ke,We)):r.texImage2D(e.TEXTURE_2D,0,je,_e.width,_e.height,0,ke,We,_e.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){q&&Ne&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Ke,je,ut[0].width,ut[0].height,_e.depth);for(let Me=0,ge=ut.length;Me<ge;Me++)if(Re=ut[Me],D.format!==xi)if(ke!==null)if(q){if(Pe)if(D.layerUpdates.size>0){let Ye=Ip(Re.width,Re.height,D.format,D.type);for(let rt of D.layerUpdates){let jt=Re.data.subarray(rt*Ye/Re.data.BYTES_PER_ELEMENT,(rt+1)*Ye/Re.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Me,0,0,rt,Re.width,Re.height,1,ke,jt)}D.clearLayerUpdates()}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Me,0,0,0,Re.width,Re.height,_e.depth,ke,Re.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Me,je,Re.width,Re.height,_e.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Pe&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,Me,0,0,0,Re.width,Re.height,_e.depth,ke,We,Re.data):r.texImage3D(e.TEXTURE_2D_ARRAY,Me,je,Re.width,Re.height,_e.depth,0,ke,We,Re.data)}else{q&&Ne&&r.texStorage2D(e.TEXTURE_2D,Ke,je,ut[0].width,ut[0].height);for(let Me=0,ge=ut.length;Me<ge;Me++)Re=ut[Me],D.format!==xi?ke!==null?q?Pe&&r.compressedTexSubImage2D(e.TEXTURE_2D,Me,0,0,Re.width,Re.height,ke,Re.data):r.compressedTexImage2D(e.TEXTURE_2D,Me,je,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Pe&&r.texSubImage2D(e.TEXTURE_2D,Me,0,0,Re.width,Re.height,ke,We,Re.data):r.texImage2D(e.TEXTURE_2D,Me,je,Re.width,Re.height,0,ke,We,Re.data)}else if(D.isDataArrayTexture)if(q){if(Ne&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Ke,je,_e.width,_e.height,_e.depth),Pe)if(D.layerUpdates.size>0){let Me=Ip(_e.width,_e.height,D.format,D.type);for(let ge of D.layerUpdates){let Ye=_e.data.subarray(ge*Me/_e.data.BYTES_PER_ELEMENT,(ge+1)*Me/_e.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ge,_e.width,_e.height,1,ke,We,Ye)}D.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,ke,We,_e.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,je,_e.width,_e.height,_e.depth,0,ke,We,_e.data);else if(D.isData3DTexture)q?(Ne&&r.texStorage3D(e.TEXTURE_3D,Ke,je,_e.width,_e.height,_e.depth),Pe&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,ke,We,_e.data)):r.texImage3D(e.TEXTURE_3D,0,je,_e.width,_e.height,_e.depth,0,ke,We,_e.data);else if(D.isFramebufferTexture){if(Ne)if(q)r.texStorage2D(e.TEXTURE_2D,Ke,je,_e.width,_e.height);else{let Me=_e.width,ge=_e.height;for(let Ye=0;Ye<Ke;Ye++)r.texImage2D(e.TEXTURE_2D,Ye,je,Me,ge,0,ke,We,null),Me>>=1,ge>>=1}}else if(ut.length>0){if(q&&Ne){let Me=Ze(ut[0]);r.texStorage2D(e.TEXTURE_2D,Ke,je,Me.width,Me.height)}for(let Me=0,ge=ut.length;Me<ge;Me++)Re=ut[Me],q?Pe&&r.texSubImage2D(e.TEXTURE_2D,Me,0,0,ke,We,Re):r.texImage2D(e.TEXTURE_2D,Me,je,ke,We,Re);D.generateMipmaps=!1}else if(q){if(Ne){let Me=Ze(_e);r.texStorage2D(e.TEXTURE_2D,Ke,je,Me.width,Me.height)}Pe&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,ke,We,_e)}else r.texImage2D(e.TEXTURE_2D,0,je,ke,We,_e);g(D)&&u(re),Se.__version=le.version,D.onUpdate&&D.onUpdate(D)}B.__version=D.version}function ce(B,D,Z){if(D.image.length!==6)return;let re=be(B,D),oe=D.source;r.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+Z);let le=i.get(oe);if(oe.version!==le.__version||re===!0){r.activeTexture(e.TEXTURE0+Z);let Se=Lt.getPrimaries(Lt.workingColorSpace),ve=D.colorSpace===kn?null:Lt.getPrimaries(D.colorSpace),De=D.colorSpace===kn||Se===ve?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let ze=D.isCompressedTexture||D.image[0].isCompressedTexture,_e=D.image[0]&&D.image[0].isDataTexture,ke=[];for(let ge=0;ge<6;ge++)!ze&&!_e?ke[ge]=m(D.image[ge],!0,n.maxCubemapSize):ke[ge]=_e?D.image[ge].image:D.image[ge],ke[ge]=Ie(D,ke[ge]);let We=ke[0],je=a.convert(D.format,D.colorSpace),Re=a.convert(D.type),ut=p(D.internalFormat,je,Re,D.colorSpace),q=D.isVideoTexture!==!0,Ne=le.__version===void 0||re===!0,Pe=oe.dataReady,Ke=M(D,We);Q(e.TEXTURE_CUBE_MAP,D);let Me;if(ze){q&&Ne&&r.texStorage2D(e.TEXTURE_CUBE_MAP,Ke,ut,We.width,We.height);for(let ge=0;ge<6;ge++){Me=ke[ge].mipmaps;for(let Ye=0;Ye<Me.length;Ye++){let rt=Me[Ye];D.format!==xi?je!==null?q?Pe&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,0,0,rt.width,rt.height,je,rt.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,ut,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Pe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,0,0,rt.width,rt.height,je,Re,rt.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye,ut,rt.width,rt.height,0,je,Re,rt.data)}}}else{if(Me=D.mipmaps,q&&Ne){Me.length>0&&Ke++;let ge=Ze(ke[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,Ke,ut,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(_e){q?Pe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,ke[ge].width,ke[ge].height,je,Re,ke[ge].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ut,ke[ge].width,ke[ge].height,0,je,Re,ke[ge].data);for(let Ye=0;Ye<Me.length;Ye++){let rt=Me[Ye].image[ge].image;q?Pe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,0,0,rt.width,rt.height,je,Re,rt.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,ut,rt.width,rt.height,0,je,Re,rt.data)}}else{q?Pe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,je,Re,ke[ge]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,ut,je,Re,ke[ge]);for(let Ye=0;Ye<Me.length;Ye++){let rt=Me[Ye];q?Pe&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,0,0,je,Re,rt.image[ge]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Ye+1,ut,je,Re,rt.image[ge])}}}g(D)&&u(e.TEXTURE_CUBE_MAP),le.__version=oe.version,D.onUpdate&&D.onUpdate(D)}B.__version=D.version}function de(B,D,Z,re,oe,le){let Se=a.convert(Z.format,Z.colorSpace),ve=a.convert(Z.type),De=p(Z.internalFormat,Se,ve,Z.colorSpace),ze=i.get(D),_e=i.get(Z);if(_e.__renderTarget=D,!ze.__hasExternalTextures){let ke=Math.max(1,D.width>>le),We=Math.max(1,D.height>>le);oe===e.TEXTURE_3D||oe===e.TEXTURE_2D_ARRAY?r.texImage3D(oe,le,De,ke,We,D.depth,0,Se,ve,null):r.texImage2D(oe,le,De,ke,We,0,Se,ve,null)}r.bindFramebuffer(e.FRAMEBUFFER,B),Ae(D)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,re,oe,_e.__webglTexture,0,we(D)):(oe===e.TEXTURE_2D||oe>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,re,oe,_e.__webglTexture,le),r.bindFramebuffer(e.FRAMEBUFFER,null)}function Y(B,D,Z){if(e.bindRenderbuffer(e.RENDERBUFFER,B),D.depthBuffer){let re=D.depthTexture,oe=re&&re.isDepthTexture?re.type:null,le=_(D.stencilBuffer,oe),Se=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ve=we(D);Ae(D)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ve,le,D.width,D.height):Z?e.renderbufferStorageMultisample(e.RENDERBUFFER,ve,le,D.width,D.height):e.renderbufferStorage(e.RENDERBUFFER,le,D.width,D.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Se,e.RENDERBUFFER,B)}else{let re=D.textures;for(let oe=0;oe<re.length;oe++){let le=re[oe],Se=a.convert(le.format,le.colorSpace),ve=a.convert(le.type),De=p(le.internalFormat,Se,ve,le.colorSpace),ze=we(D);Z&&Ae(D)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,ze,De,D.width,D.height):Ae(D)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ze,De,D.width,D.height):e.renderbufferStorage(e.RENDERBUFFER,De,D.width,D.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ee(B,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(r.bindFramebuffer(e.FRAMEBUFFER,B),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(D.depthTexture);Z.__renderTarget=D,(!Z.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),U(D.depthTexture,0);let re=Z.__webglTexture,oe=we(D);if(D.depthTexture.format===so)Ae(D)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,re,0,oe):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,re,0);else if(D.depthTexture.format===oo)Ae(D)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,re,0,oe):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function ae(B){let D=i.get(B),Z=B.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==B.depthTexture){let re=B.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),re){let oe=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,re.removeEventListener("dispose",oe)};re.addEventListener("dispose",oe),D.__depthDisposeCallback=oe}D.__boundDepthTexture=re}if(B.depthTexture&&!D.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let re=B.texture.mipmaps;re&&re.length>0?ee(D.__webglFramebuffer[0],B):ee(D.__webglFramebuffer,B)}else if(Z){D.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(r.bindFramebuffer(e.FRAMEBUFFER,D.__webglFramebuffer[re]),D.__webglDepthbuffer[re]===void 0)D.__webglDepthbuffer[re]=e.createRenderbuffer(),Y(D.__webglDepthbuffer[re],B,!1);else{let oe=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=D.__webglDepthbuffer[re];e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,le)}}else{let re=B.texture.mipmaps;if(re&&re.length>0?r.bindFramebuffer(e.FRAMEBUFFER,D.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=e.createRenderbuffer(),Y(D.__webglDepthbuffer,B,!1);else{let oe=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,le=D.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,le),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,le)}}r.bindFramebuffer(e.FRAMEBUFFER,null)}function N(B,D,Z){let re=i.get(B);D!==void 0&&de(re.__webglFramebuffer,B,B.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Z!==void 0&&ae(B)}function se(B){let D=B.texture,Z=i.get(B),re=i.get(D);B.addEventListener("dispose",S);let oe=B.textures,le=B.isWebGLCubeRenderTarget===!0,Se=oe.length>1;if(Se||(re.__webglTexture===void 0&&(re.__webglTexture=e.createTexture()),re.__version=D.version,s.memory.textures++),le){Z.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer[ve]=[];for(let De=0;De<D.mipmaps.length;De++)Z.__webglFramebuffer[ve][De]=e.createFramebuffer()}else Z.__webglFramebuffer[ve]=e.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ve=0;ve<D.mipmaps.length;ve++)Z.__webglFramebuffer[ve]=e.createFramebuffer()}else Z.__webglFramebuffer=e.createFramebuffer();if(Se)for(let ve=0,De=oe.length;ve<De;ve++){let ze=i.get(oe[ve]);ze.__webglTexture===void 0&&(ze.__webglTexture=e.createTexture(),s.memory.textures++)}if(B.samples>0&&Ae(B)===!1){Z.__webglMultisampledFramebuffer=e.createFramebuffer(),Z.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ve=0;ve<oe.length;ve++){let De=oe[ve];Z.__webglColorRenderbuffer[ve]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Z.__webglColorRenderbuffer[ve]);let ze=a.convert(De.format,De.colorSpace),_e=a.convert(De.type),ke=p(De.internalFormat,ze,_e,De.colorSpace,B.isXRRenderTarget===!0),We=we(B);e.renderbufferStorageMultisample(e.RENDERBUFFER,We,ke,B.width,B.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ve,e.RENDERBUFFER,Z.__webglColorRenderbuffer[ve])}e.bindRenderbuffer(e.RENDERBUFFER,null),B.depthBuffer&&(Z.__webglDepthRenderbuffer=e.createRenderbuffer(),Y(Z.__webglDepthRenderbuffer,B,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(le){r.bindTexture(e.TEXTURE_CUBE_MAP,re.__webglTexture),Q(e.TEXTURE_CUBE_MAP,D);for(let ve=0;ve<6;ve++)if(D.mipmaps&&D.mipmaps.length>0)for(let De=0;De<D.mipmaps.length;De++)de(Z.__webglFramebuffer[ve][De],B,D,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,De);else de(Z.__webglFramebuffer[ve],B,D,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);g(D)&&u(e.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(Se){for(let ve=0,De=oe.length;ve<De;ve++){let ze=oe[ve],_e=i.get(ze),ke=e.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ke=B.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(ke,_e.__webglTexture),Q(ke,ze),de(Z.__webglFramebuffer,B,ze,e.COLOR_ATTACHMENT0+ve,ke,0),g(ze)&&u(ke)}r.unbindTexture()}else{let ve=e.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ve=B.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(ve,re.__webglTexture),Q(ve,D),D.mipmaps&&D.mipmaps.length>0)for(let De=0;De<D.mipmaps.length;De++)de(Z.__webglFramebuffer[De],B,D,e.COLOR_ATTACHMENT0,ve,De);else de(Z.__webglFramebuffer,B,D,e.COLOR_ATTACHMENT0,ve,0);g(D)&&u(ve),r.unbindTexture()}B.depthBuffer&&ae(B)}function pe(B){let D=B.textures;for(let Z=0,re=D.length;Z<re;Z++){let oe=D[Z];if(g(oe)){let le=y(B),Se=i.get(oe).__webglTexture;r.bindTexture(le,Se),u(le),r.unbindTexture()}}}let Te=[],fe=[];function Ge(B){if(B.samples>0){if(Ae(B)===!1){let D=B.textures,Z=B.width,re=B.height,oe=e.COLOR_BUFFER_BIT,le=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Se=i.get(B),ve=D.length>1;if(ve)for(let ze=0;ze<D.length;ze++)r.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ze,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ze,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer);let De=B.texture.mipmaps;De&&De.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ze=0;ze<D.length;ze++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(oe|=e.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(oe|=e.STENCIL_BUFFER_BIT)),ve){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Se.__webglColorRenderbuffer[ze]);let _e=i.get(D[ze]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,_e,0)}e.blitFramebuffer(0,0,Z,re,0,0,Z,re,oe,e.NEAREST),l===!0&&(Te.length=0,fe.length=0,Te.push(e.COLOR_ATTACHMENT0+ze),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Te.push(le),fe.push(le),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,fe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),ve)for(let ze=0;ze<D.length;ze++){r.bindFramebuffer(e.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+ze,e.RENDERBUFFER,Se.__webglColorRenderbuffer[ze]);let _e=i.get(D[ze]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,Se.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+ze,e.TEXTURE_2D,_e,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let D=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[D])}}}function we(B){return Math.min(n.maxSamples,B.samples)}function Ae(B){let D=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function nt(B){let D=s.render.frame;h.get(B)!==D&&(h.set(B,D),B.update())}function Ie(B,D){let Z=B.colorSpace,re=B.format,oe=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Z!==ts&&Z!==kn&&(Lt.getTransfer(Z)===zt?(re!==xi||oe!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),D}function Ze(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=R,this.setTexture2D=U,this.setTexture2DArray=P,this.setTexture3D=z,this.setTextureCube=I,this.rebindTextures=N,this.setupRenderTarget=se,this.updateRenderTargetMipmap=pe,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=ae,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Ae}function TM(e,t){function r(i,n=kn){let a,s=Lt.getTransfer(n);if(i===Ui)return e.UNSIGNED_BYTE;if(i===Zh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Yh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===sm)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===om)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===nm)return e.BYTE;if(i===am)return e.SHORT;if(i===no)return e.UNSIGNED_SHORT;if(i===Xh)return e.INT;if(i===cn)return e.UNSIGNED_INT;if(i===on)return e.FLOAT;if(i===co)return e.HALF_FLOAT;if(i===lm)return e.ALPHA;if(i===cm)return e.RGB;if(i===xi)return e.RGBA;if(i===so)return e.DEPTH_COMPONENT;if(i===oo)return e.DEPTH_STENCIL;if(i===um)return e.RED;if(i===Kh)return e.RED_INTEGER;if(i===hm)return e.RG;if(i===Jh)return e.RG_INTEGER;if(i===Qh)return e.RGBA_INTEGER;if(i===bl||i===Ml||i===Sl||i===wl)if(s===zt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===bl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ml)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===wl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===bl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ml)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===wl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fh||i===ph||i===mh||i===gh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===fh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ph)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===vh||i===xh||i===_h)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===vh||i===xh)return s===zt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===_h)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===yh||i===bh||i===Mh||i===Sh||i===wh||i===Th||i===Eh||i===Ah||i===Ch||i===Rh||i===Lh||i===Ih||i===Ph||i===Dh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===yh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===bh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Mh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Th)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Eh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ah)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ch)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Rh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Lh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ih)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ph)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uh||i===kh||i===Nh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Uh)return s===zt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Nh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Fh||i===zh||i===Oh||i===Hh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Fh)return a.COMPRESSED_RED_RGTC1_EXT;if(i===zh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:r}}var EM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AM=`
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

}`,CM=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new Fm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new xr({vertexShader:EM,fragmentShader:AM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new bi(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},RM=class extends is{constructor(e,t){super();let r=this,i=null,n=1,a=null,s="local-floor",o=1,l=null,c=null,h=null,d=null,f=null,x=null,v=typeof XRWebGLBinding<"u",m=new CM,g={},u=t.getContextAttributes(),y=null,p=null,_=[],M=[],b=new at,S=null,E=new ni;E.viewport=new Et;let w=new ni;w.viewport=new Et;let T=[E,w],C=new Bx,R=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ie=_[$];return ie===void 0&&(ie=new Vu,_[$]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function($){let ie=_[$];return ie===void 0&&(ie=new Vu,_[$]=ie),ie.getGripSpace()},this.getHand=function($){let ie=_[$];return ie===void 0&&(ie=new Vu,_[$]=ie),ie.getHandSpace()};function L($){let ie=M.indexOf($.inputSource);if(ie===-1)return;let ce=_[ie];ce!==void 0&&(ce.update($.inputSource,$.frame,l||a),ce.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",P);for(let $=0;$<_.length;$++){let ie=M[$];ie!==null&&(M[$]=null,_[$].disconnect(ie))}R=null,A=null,m.reset();for(let $ in g)delete g[$];e.setRenderTarget(y),f=null,d=null,h=null,i=null,p=null,me.stop(),r.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){n=$,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){s=$,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",U),i.addEventListener("inputsourceschange",P),u.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,ce=null,de=null;u.depth&&(de=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=u.stencil?oo:so,ce=u.stencil?ao:cn);let Y={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:n};h=this.getBinding(),d=h.createProjectionLayer(Y),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new un(d.textureWidth,d.textureHeight,{format:xi,type:Ui,depthTexture:new Fl(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ie={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:n};f=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new un(f.framebufferWidth,f.framebufferHeight,{format:xi,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(s),me.setContext(i),me.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function P($){for(let ie=0;ie<$.removed.length;ie++){let ce=$.removed[ie],de=M.indexOf(ce);de>=0&&(M[de]=null,_[de].disconnect(ce))}for(let ie=0;ie<$.added.length;ie++){let ce=$.added[ie],de=M.indexOf(ce);if(de===-1){for(let ee=0;ee<_.length;ee++)if(ee>=M.length){M.push(ce),de=ee;break}else if(M[ee]===null){M[ee]=ce,de=ee;break}if(de===-1)break}let Y=_[de];Y&&Y.connect(ce)}}let z=new X,I=new X;function O($,ie,ce){z.setFromMatrixPosition(ie.matrixWorld),I.setFromMatrixPosition(ce.matrixWorld);let de=z.distanceTo(I),Y=ie.projectionMatrix.elements,ee=ce.projectionMatrix.elements,ae=Y[14]/(Y[10]-1),N=Y[14]/(Y[10]+1),se=(Y[9]+1)/Y[5],pe=(Y[9]-1)/Y[5],Te=(Y[8]-1)/Y[0],fe=(ee[8]+1)/ee[0],Ge=ae*Te,we=ae*fe,Ae=de/(-Te+fe),nt=Ae*-Te;if(ie.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(nt),$.translateZ(Ae),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),Y[10]===-1)$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Ie=ae+Ae,Ze=N+Ae,B=Ge-nt,D=we+(de-nt),Z=se*N/Ze*Ie,re=pe*N/Ze*Ie;$.projectionMatrix.makePerspective(B,D,Z,re,Ie,Ze),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function V($,ie){ie===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ie.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let ie=$.near,ce=$.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(ce=m.depthFar)),C.near=w.near=E.near=ie,C.far=w.far=E.far=ce,(R!==C.near||A!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,A=C.far),C.layers.mask=$.layers.mask|6,E.layers.mask=C.layers.mask&3,w.layers.mask=C.layers.mask&5;let de=$.parent,Y=C.cameras;V(C,de);for(let ee=0;ee<Y.length;ee++)V(Y[ee],de);Y.length===2?O(C,E,w):C.projectionMatrix.copy(E.projectionMatrix),W($,C,de)};function W($,ie,ce){ce===null?$.matrix.copy(ie.matrixWorld):($.matrix.copy(ce.matrixWorld),$.matrix.invert(),$.matrix.multiply(ie.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ie.projectionMatrix),$.projectionMatrixInverse.copy(ie.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Gh*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function($){o=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function($){return g[$]};let Q=null;function be($,ie){if(c=ie.getViewerPose(l||a),x=ie,c!==null){let ce=c.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let de=!1;ce.length!==C.cameras.length&&(C.cameras.length=0,de=!0);for(let ee=0;ee<ce.length;ee++){let ae=ce[ee],N=null;if(f!==null)N=f.getViewport(ae);else{let pe=h.getViewSubImage(d,ae);N=pe.viewport,ee===0&&(e.setRenderTargetTextures(p,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(p))}let se=T[ee];se===void 0&&(se=new ni,se.layers.enable(ee),se.viewport=new Et,T[ee]=se),se.matrix.fromArray(ae.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(ae.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(N.x,N.y,N.width,N.height),ee===0&&(C.matrix.copy(se.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),de===!0&&C.cameras.push(se)}let Y=i.enabledFeatures;if(Y&&Y.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=r.getBinding();let ee=h.getDepthInformation(ce[0]);ee&&ee.isValid&&ee.texture&&m.init(ee,i.renderState)}if(Y&&Y.includes("camera-access")&&v){e.state.unbindTexture(),h=r.getBinding();for(let ee=0;ee<ce.length;ee++){let ae=ce[ee].camera;if(ae){let N=g[ae];N||(N=new Fm,g[ae]=N);let se=h.getCameraImage(ae);N.sourceTexture=se}}}}for(let ce=0;ce<_.length;ce++){let de=M[ce],Y=_[ce];de!==null&&Y!==void 0&&Y.update(de,ie,l||a)}Q&&Q($,ie),ie.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ie}),x=null}let me=new qm;me.setAnimationLoop(be),this.setAnimationLoop=function($){Q=$},this.dispose=function(){}}},ea=new ki,LM=new kt;function IM(e,t){function r(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,Cm(e)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function n(g,u,y,p,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(g,u):u.isMeshToonMaterial?(a(g,u),d(g,u)):u.isMeshPhongMaterial?(a(g,u),h(g,u)):u.isMeshStandardMaterial?(a(g,u),f(g,u),u.isMeshPhysicalMaterial&&x(g,u,_)):u.isMeshMatcapMaterial?(a(g,u),v(g,u)):u.isMeshDepthMaterial?a(g,u):u.isMeshDistanceMaterial?(a(g,u),m(g,u)):u.isMeshNormalMaterial?a(g,u):u.isLineBasicMaterial?(s(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,y,p):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,r(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,r(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,r(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===vr&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,r(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===vr&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,r(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,r(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,r(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let y=t.get(u),p=y.envMap,_=y.envMapRotation;p&&(g.envMap.value=p,ea.copy(_),ea.x*=-1,ea.y*=-1,ea.z*=-1,p.isCubeTexture&&p.isRenderTargetTexture===!1&&(ea.y*=-1,ea.z*=-1),g.envMapRotation.value.setFromMatrix4(LM.makeRotationFromEuler(ea)),g.flipEnvMap.value=p.isCubeTexture&&p.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,r(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,r(u.aoMap,g.aoMapTransform))}function s(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,r(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,y,p){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*y,g.scale.value=p*.5,u.map&&(g.map.value=u.map,r(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,r(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,r(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,r(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function d(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function f(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,r(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,r(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function x(g,u,y){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,r(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,r(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,r(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,r(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,r(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===vr&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,r(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,r(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,r(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,r(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,r(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,r(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,r(u.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,u){u.matcap&&(g.matcap.value=u.matcap)}function m(g,u){let y=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function PM(e,t,r,i){let n={},a={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,p){let _=p.program;i.uniformBlockBinding(y,_)}function c(y,p){let _=n[y.id];_===void 0&&(v(y),_=h(y),n[y.id]=_,y.addEventListener("dispose",g));let M=p.program;i.updateUBOMapping(y,M);let b=t.render.frame;a[y.id]!==b&&(f(y),a[y.id]=b)}function h(y){let p=d();y.__bindingPointIndex=p;let _=e.createBuffer(),M=y.__size,b=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,M,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,p,_),_}function d(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let p=n[y.id],_=y.uniforms,M=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,p);for(let b=0,S=_.length;b<S;b++){let E=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,T=E.length;w<T;w++){let C=E[w];if(x(C,b,w,M)===!0){let R=C.__offset,A=Array.isArray(C.value)?C.value:[C.value],L=0;for(let U=0;U<A.length;U++){let P=A[U],z=m(P);typeof P=="number"||typeof P=="boolean"?(C.__data[0]=P,e.bufferSubData(e.UNIFORM_BUFFER,R+L,C.__data)):P.isMatrix3?(C.__data[0]=P.elements[0],C.__data[1]=P.elements[1],C.__data[2]=P.elements[2],C.__data[3]=0,C.__data[4]=P.elements[3],C.__data[5]=P.elements[4],C.__data[6]=P.elements[5],C.__data[7]=0,C.__data[8]=P.elements[6],C.__data[9]=P.elements[7],C.__data[10]=P.elements[8],C.__data[11]=0):(P.toArray(C.__data,L),L+=z.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,R,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function x(y,p,_,M){let b=y.value,S=p+"_"+_;if(M[S]===void 0)return typeof b=="number"||typeof b=="boolean"?M[S]=b:M[S]=b.clone(),!0;{let E=M[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[S]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function v(y){let p=y.uniforms,_=0,M=16;for(let S=0,E=p.length;S<E;S++){let w=Array.isArray(p[S])?p[S]:[p[S]];for(let T=0,C=w.length;T<C;T++){let R=w[T],A=Array.isArray(R.value)?R.value:[R.value];for(let L=0,U=A.length;L<U;L++){let P=A[L],z=m(P),I=_%M,O=I%z.boundary,V=I+O;_+=O,V!==0&&M-V<z.storage&&(_+=M-V),R.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=z.storage}}}let b=_%M;return b>0&&(_+=M-b),y.__size=_,y.__cache={},this}function m(y){let p={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(p.boundary=4,p.storage=4):y.isVector2?(p.boundary=8,p.storage=8):y.isVector3||y.isColor?(p.boundary=16,p.storage=12):y.isVector4?(p.boundary=16,p.storage=16):y.isMatrix3?(p.boundary=48,p.storage=48):y.isMatrix4?(p.boundary=64,p.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),p}function g(y){let p=y.target;p.removeEventListener("dispose",g);let _=s.indexOf(p.__bindingPointIndex);s.splice(_,1),e.deleteBuffer(n[p.id]),delete n[p.id],delete a[p.id]}function u(){for(let y in n)e.deleteBuffer(n[y]);s=[],n={},a={}}return{bind:l,update:c,dispose:u}}var Jm=class{constructor(e={}){let{canvas:t=Xv(),context:r=null,depth:i=!0,stencil:n=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=r.getContextAttributes().alpha}else f=a;let x=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,u=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let p=this,_=!1;this._outputColorSpace=or;let M=0,b=0,S=null,E=-1,w=null,T=new Et,C=new Et,R=null,A=new Ve(0),L=0,U=t.width,P=t.height,z=1,I=null,O=null,V=new Et(0,0,U,P),W=new Et(0,0,U,P),Q=!1,be=new ho,me=!1,$=!1,ie=new kt,ce=new X,de=new Et,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function ae(){return S===null?z:1}let N=r;function se(F,J){return t.getContext(F,J)}try{let F={alpha:!0,depth:i,stencil:n,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",Ne,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Ke,!1),N===null){let J="webgl2";if(N=se(J,F),N===null)throw se(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let pe,Te,fe,Ge,we,Ae,nt,Ie,Ze,B,D,Z,re,oe,le,Se,ve,De,ze,_e,ke,We,je,Re;function ut(){pe=new Gy(N),pe.init(),We=new TM(N,pe),Te=new Ny(N,pe,e,We),fe=new SM(N,pe),Te.reversedDepthBuffer&&d&&fe.buffers.depth.setReversed(!0),Ge=new jy(N),we=new uM,Ae=new wM(N,pe,fe,we,Te,We,Ge),nt=new zy(p),Ie=new Vy(p),Ze=new Jx(N),je=new Uy(N,Ze),B=new $y(N,Ze,Ge,je),D=new Xy(N,B,Ze,Ge),ze=new qy(N,Te,Ae),Se=new Fy(we),Z=new cM(p,nt,Ie,pe,Te,je,Se),re=new IM(p,we),oe=new dM,le=new xM(pe),De=new Dy(p,nt,Ie,fe,D,f,o),ve=new bM(p,D,Te),Re=new PM(N,Ge,Te,fe),_e=new ky(N,pe,Ge),ke=new Wy(N,pe,Ge),Ge.programs=Z.programs,p.capabilities=Te,p.extensions=pe,p.properties=we,p.renderLists=oe,p.shadowMap=ve,p.state=fe,p.info=Ge}ut();let q=new RM(p,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let F=pe.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=pe.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(F){F!==void 0&&(z=F,this.setSize(U,P,!1))},this.getSize=function(F){return F.set(U,P)},this.setSize=function(F,J,k=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=F,P=J,t.width=Math.floor(F*z),t.height=Math.floor(J*z),k===!0&&(t.style.width=F+"px",t.style.height=J+"px"),this.setViewport(0,0,F,J)},this.getDrawingBufferSize=function(F){return F.set(U*z,P*z).floor()},this.setDrawingBufferSize=function(F,J,k){U=F,P=J,z=k,t.width=Math.floor(F*k),t.height=Math.floor(J*k),this.setViewport(0,0,F,J)},this.getCurrentViewport=function(F){return F.copy(T)},this.getViewport=function(F){return F.copy(V)},this.setViewport=function(F,J,k,j){F.isVector4?V.set(F.x,F.y,F.z,F.w):V.set(F,J,k,j),fe.viewport(T.copy(V).multiplyScalar(z).round())},this.getScissor=function(F){return F.copy(W)},this.setScissor=function(F,J,k,j){F.isVector4?W.set(F.x,F.y,F.z,F.w):W.set(F,J,k,j),fe.scissor(C.copy(W).multiplyScalar(z).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(F){fe.setScissorTest(Q=F)},this.setOpaqueSort=function(F){I=F},this.setTransparentSort=function(F){O=F},this.getClearColor=function(F){return F.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(F=!0,J=!0,k=!0){let j=0;if(F){let G=!1;if(S!==null){let K=S.texture.format;G=K===Qh||K===Jh||K===Kh}if(G){let K=S.texture.type,ne=K===Ui||K===cn||K===no||K===ao||K===Zh||K===Yh,ye=De.getClearColor(),xe=De.getClearAlpha(),Ee=ye.r,Ue=ye.g,Oe=ye.b;ne?(x[0]=Ee,x[1]=Ue,x[2]=Oe,x[3]=xe,N.clearBufferuiv(N.COLOR,0,x)):(v[0]=Ee,v[1]=Ue,v[2]=Oe,v[3]=xe,N.clearBufferiv(N.COLOR,0,v))}else j|=N.COLOR_BUFFER_BIT}J&&(j|=N.DEPTH_BUFFER_BIT),k&&(j|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ne,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Ke,!1),De.dispose(),oe.dispose(),le.dispose(),we.dispose(),nt.dispose(),Ie.dispose(),D.dispose(),je.dispose(),Re.dispose(),Z.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ar),q.removeEventListener("sessionend",Ur),Ci.stop()};function Ne(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let F=Ge.autoReset,J=ve.enabled,k=ve.autoUpdate,j=ve.needsUpdate,G=ve.type;ut(),Ge.autoReset=F,ve.enabled=J,ve.autoUpdate=k,ve.needsUpdate=j,ve.type=G}function Ke(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Me(F){let J=F.target;J.removeEventListener("dispose",Me),ge(J)}function ge(F){Ye(F),we.remove(F)}function Ye(F){let J=we.get(F).programs;J!==void 0&&(J.forEach(function(k){Z.releaseProgram(k)}),F.isShaderMaterial&&Z.releaseShaderCache(F))}this.renderBufferDirect=function(F,J,k,j,G,K){J===null&&(J=Y);let ne=G.isMesh&&G.matrixWorld.determinant()<0,ye=uu(F,J,k,j,G);fe.setMaterial(j,ne);let xe=k.index,Ee=1;if(j.wireframe===!0){if(xe=B.getWireframeAttribute(k),xe===void 0)return;Ee=2}let Ue=k.drawRange,Oe=k.attributes.position,Je=Ue.start*Ee,ft=(Ue.start+Ue.count)*Ee;K!==null&&(Je=Math.max(Je,K.start*Ee),ft=Math.min(ft,(K.start+K.count)*Ee)),xe!==null?(Je=Math.max(Je,0),ft=Math.min(ft,xe.count)):Oe!=null&&(Je=Math.max(Je,0),ft=Math.min(ft,Oe.count));let ot=ft-Je;if(ot<0||ot===1/0)return;je.setup(G,j,ye,k,xe);let Rt,ht=_e;if(xe!==null&&(Rt=Ze.get(xe),ht=ke,ht.setIndex(Rt)),G.isMesh)j.wireframe===!0?(fe.setLineWidth(j.wireframeLinewidth*ae()),ht.setMode(N.LINES)):ht.setMode(N.TRIANGLES);else if(G.isLine){let He=j.linewidth;He===void 0&&(He=1),fe.setLineWidth(He*ae()),G.isLineSegments?ht.setMode(N.LINES):G.isLineLoop?ht.setMode(N.LINE_LOOP):ht.setMode(N.LINE_STRIP)}else G.isPoints?ht.setMode(N.POINTS):G.isSprite&&ht.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)lo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(pe.get("WEBGL_multi_draw"))ht.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let He=G._multiDrawStarts,Bt=G._multiDrawCounts,Xe=G._multiDrawCount,xt=xe?Ze.get(xe).bytesPerElement:1,ri=we.get(j).currentProgram.getUniforms();for(let ar=0;ar<Xe;ar++)ri.setValue(N,"_gl_DrawID",ar),ht.render(He[ar]/xt,Bt[ar])}else if(G.isInstancedMesh)ht.renderInstances(Je,ot,G.count);else if(k.isInstancedBufferGeometry){let He=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Bt=Math.min(k.instanceCount,He);ht.renderInstances(Je,ot,Bt)}else ht.render(Je,ot)};function rt(F,J,k){F.transparent===!0&&F.side===lr&&F.forceSinglePass===!1?(F.side=vr,F.needsUpdate=!0,Cn(F,J,k),F.side=On,F.needsUpdate=!0,Cn(F,J,k),F.side=lr):Cn(F,J,k)}this.compile=function(F,J,k=null){k===null&&(k=F),g=le.get(k),g.init(J),y.push(g),k.traverseVisible(function(G){G.isLight&&G.layers.test(J.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),F!==k&&F.traverseVisible(function(G){G.isLight&&G.layers.test(J.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights();let j=new Set;return F.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let K=G.material;if(K)if(Array.isArray(K))for(let ne=0;ne<K.length;ne++){let ye=K[ne];rt(ye,k,G),j.add(ye)}else rt(K,k,G),j.add(K)}),g=y.pop(),j},this.compileAsync=function(F,J,k=null){let j=this.compile(F,J,k);return new Promise(G=>{function K(){if(j.forEach(function(ne){we.get(ne).currentProgram.isReady()&&j.delete(ne)}),j.size===0){G(F);return}setTimeout(K,10)}pe.get("KHR_parallel_shader_compile")!==null?K():setTimeout(K,10)})};let jt=null;function It(F){jt&&jt(F)}function Ar(){Ci.stop()}function Ur(){Ci.start()}let Ci=new qm;Ci.setAnimationLoop(It),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(F){jt=F,q.setAnimationLoop(F),F===null?Ci.stop():Ci.start()},q.addEventListener("sessionstart",Ar),q.addEventListener("sessionend",Ur),this.render=function(F,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(J),J=q.getCamera()),F.isScene===!0&&F.onBeforeRender(p,F,J,S),g=le.get(F,y.length),g.init(J),y.push(g),ie.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),be.setFromProjectionMatrix(ie,Ii,J.reversedDepth),$=this.localClippingEnabled,me=Se.init(this.clippingPlanes,$),m=oe.get(F,u.length),m.init(),u.push(m),q.enabled===!0&&q.isPresenting===!0){let K=p.xr.getDepthSensingMesh();K!==null&&Qi(K,J,-1/0,p.sortObjects)}Qi(F,J,0,p.sortObjects),m.finish(),p.sortObjects===!0&&m.sort(I,O),ee=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ee&&De.addToRenderList(m,F),this.info.render.frame++,me===!0&&Se.beginShadows();let k=g.state.shadowsArray;ve.render(k,F,J),me===!0&&Se.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=m.opaque,G=m.transmissive;if(g.setupLights(),J.isArrayCamera){let K=J.cameras;if(G.length>0)for(let ne=0,ye=K.length;ne<ye;ne++){let xe=K[ne];Ws(j,G,F,xe)}ee&&De.render(F);for(let ne=0,ye=K.length;ne<ye;ne++){let xe=K[ne];$o(m,F,xe,xe.viewport)}}else G.length>0&&Ws(j,G,F,J),ee&&De.render(F),$o(m,F,J);S!==null&&b===0&&(Ae.updateMultisampleRenderTarget(S),Ae.updateRenderTargetMipmap(S)),F.isScene===!0&&F.onAfterRender(p,F,J),je.resetDefaultState(),E=-1,w=null,y.pop(),y.length>0?(g=y[y.length-1],me===!0&&Se.setGlobalState(p.clippingPlanes,g.state.camera)):g=null,u.pop(),u.length>0?m=u[u.length-1]:m=null};function Qi(F,J,k,j){if(F.visible===!1)return;if(F.layers.test(J.layers)){if(F.isGroup)k=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(J);else if(F.isLight)g.pushLight(F),F.castShadow&&g.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||be.intersectsSprite(F)){j&&de.setFromMatrixPosition(F.matrixWorld).applyMatrix4(ie);let K=D.update(F),ne=F.material;ne.visible&&m.push(F,K,ne,k,de.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||be.intersectsObject(F))){let K=D.update(F),ne=F.material;if(j&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),de.copy(F.boundingSphere.center)):(K.boundingSphere===null&&K.computeBoundingSphere(),de.copy(K.boundingSphere.center)),de.applyMatrix4(F.matrixWorld).applyMatrix4(ie)),Array.isArray(ne)){let ye=K.groups;for(let xe=0,Ee=ye.length;xe<Ee;xe++){let Ue=ye[xe],Oe=ne[Ue.materialIndex];Oe&&Oe.visible&&m.push(F,K,Oe,k,de.z,Ue)}}else ne.visible&&m.push(F,K,ne,k,de.z,null)}}let G=F.children;for(let K=0,ne=G.length;K<ne;K++)Qi(G[K],J,k,j)}function $o(F,J,k,j){let G=F.opaque,K=F.transmissive,ne=F.transparent;g.setupLightsView(k),me===!0&&Se.setGlobalState(p.clippingPlanes,k),j&&fe.viewport(T.copy(j)),G.length>0&&Ea(G,J,k),K.length>0&&Ea(K,J,k),ne.length>0&&Ea(ne,J,k),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function Ws(F,J,k,j){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[j.id]===void 0&&(g.state.transmissionRenderTarget[j.id]=new un(1,1,{generateMipmaps:!0,type:pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float")?co:Ui,minFilter:sa,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Lt.workingColorSpace}));let G=g.state.transmissionRenderTarget[j.id],K=j.viewport||T;G.setSize(K.z*p.transmissionResolutionScale,K.w*p.transmissionResolutionScale);let ne=p.getRenderTarget(),ye=p.getActiveCubeFace(),xe=p.getActiveMipmapLevel();p.setRenderTarget(G),p.getClearColor(A),L=p.getClearAlpha(),L<1&&p.setClearColor(16777215,.5),p.clear(),ee&&De.render(k);let Ee=p.toneMapping;p.toneMapping=Fn;let Ue=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),g.setupLightsView(j),me===!0&&Se.setGlobalState(p.clippingPlanes,j),Ea(F,k,j),Ae.updateMultisampleRenderTarget(G),Ae.updateRenderTargetMipmap(G),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Je=0,ft=J.length;Je<ft;Je++){let ot=J[Je],Rt=ot.object,ht=ot.geometry,He=ot.material,Bt=ot.group;if(He.side===lr&&Rt.layers.test(j.layers)){let Xe=He.side;He.side=vr,He.needsUpdate=!0,Wo(Rt,k,j,ht,He,Bt),He.side=Xe,He.needsUpdate=!0,Oe=!0}}Oe===!0&&(Ae.updateMultisampleRenderTarget(G),Ae.updateRenderTargetMipmap(G))}p.setRenderTarget(ne,ye,xe),p.setClearColor(A,L),Ue!==void 0&&(j.viewport=Ue),p.toneMapping=Ee}function Ea(F,J,k){let j=J.isScene===!0?J.overrideMaterial:null;for(let G=0,K=F.length;G<K;G++){let ne=F[G],ye=ne.object,xe=ne.geometry,Ee=ne.group,Ue=ne.material;Ue.allowOverride===!0&&j!==null&&(Ue=j),ye.layers.test(k.layers)&&Wo(ye,J,k,xe,Ue,Ee)}}function Wo(F,J,k,j,G,K){F.onBeforeRender(p,J,k,j,G,K),F.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),G.onBeforeRender(p,J,k,j,F,K),G.transparent===!0&&G.side===lr&&G.forceSinglePass===!1?(G.side=vr,G.needsUpdate=!0,p.renderBufferDirect(k,J,j,G,F,K),G.side=On,G.needsUpdate=!0,p.renderBufferDirect(k,J,j,G,F,K),G.side=lr):p.renderBufferDirect(k,J,j,G,F,K),F.onAfterRender(p,J,k,j,G,K)}function Cn(F,J,k){J.isScene!==!0&&(J=Y);let j=we.get(F),G=g.state.lights,K=g.state.shadowsArray,ne=G.state.version,ye=Z.getParameters(F,G.state,K,J,k),xe=Z.getProgramCacheKey(ye),Ee=j.programs;j.environment=F.isMeshStandardMaterial?J.environment:null,j.fog=J.fog,j.envMap=(F.isMeshStandardMaterial?Ie:nt).get(F.envMap||j.environment),j.envMapRotation=j.environment!==null&&F.envMap===null?J.environmentRotation:F.envMapRotation,Ee===void 0&&(F.addEventListener("dispose",Me),Ee=new Map,j.programs=Ee);let Ue=Ee.get(xe);if(Ue!==void 0){if(j.currentProgram===Ue&&j.lightsStateVersion===ne)return js(F,ye),Ue}else ye.uniforms=Z.getUniforms(F),F.onBeforeCompile(ye,p),Ue=Z.acquireProgram(ye,xe),Ee.set(xe,Ue),j.uniforms=ye.uniforms;let Oe=j.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Oe.clippingPlanes=Se.uniform),js(F,ye),j.needsLights=du(F),j.lightsStateVersion=ne,j.needsLights&&(Oe.ambientLightColor.value=G.state.ambient,Oe.lightProbe.value=G.state.probe,Oe.directionalLights.value=G.state.directional,Oe.directionalLightShadows.value=G.state.directionalShadow,Oe.spotLights.value=G.state.spot,Oe.spotLightShadows.value=G.state.spotShadow,Oe.rectAreaLights.value=G.state.rectArea,Oe.ltc_1.value=G.state.rectAreaLTC1,Oe.ltc_2.value=G.state.rectAreaLTC2,Oe.pointLights.value=G.state.point,Oe.pointLightShadows.value=G.state.pointShadow,Oe.hemisphereLights.value=G.state.hemi,Oe.directionalShadowMap.value=G.state.directionalShadowMap,Oe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Oe.spotShadowMap.value=G.state.spotShadowMap,Oe.spotLightMatrix.value=G.state.spotLightMatrix,Oe.spotLightMap.value=G.state.spotLightMap,Oe.pointShadowMap.value=G.state.pointShadowMap,Oe.pointShadowMatrix.value=G.state.pointShadowMatrix),j.currentProgram=Ue,j.uniformsList=null,Ue}function jo(F){if(F.uniformsList===null){let J=F.currentProgram.getUniforms();F.uniformsList=Al.seqWithValue(J.seq,F.uniforms)}return F.uniformsList}function js(F,J){let k=we.get(F);k.outputColorSpace=J.outputColorSpace,k.batching=J.batching,k.batchingColor=J.batchingColor,k.instancing=J.instancing,k.instancingColor=J.instancingColor,k.instancingMorph=J.instancingMorph,k.skinning=J.skinning,k.morphTargets=J.morphTargets,k.morphNormals=J.morphNormals,k.morphColors=J.morphColors,k.morphTargetsCount=J.morphTargetsCount,k.numClippingPlanes=J.numClippingPlanes,k.numIntersection=J.numClipIntersection,k.vertexAlphas=J.vertexAlphas,k.vertexTangents=J.vertexTangents,k.toneMapping=J.toneMapping}function uu(F,J,k,j,G){J.isScene!==!0&&(J=Y),Ae.resetTextureUnits();let K=J.fog,ne=j.isMeshStandardMaterial?J.environment:null,ye=S===null?p.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:ts,xe=(j.isMeshStandardMaterial?Ie:nt).get(j.envMap||ne),Ee=j.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ue=!!k.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Oe=!!k.morphAttributes.position,Je=!!k.morphAttributes.normal,ft=!!k.morphAttributes.color,ot=Fn;j.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(ot=p.toneMapping);let Rt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ht=Rt!==void 0?Rt.length:0,He=we.get(j),Bt=g.state.lights;if(me===!0&&($===!0||F!==w)){let Zt=F===w&&j.id===E;Se.setState(j,F,Zt)}let Xe=!1;j.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Bt.state.version||He.outputColorSpace!==ye||G.isBatchedMesh&&He.batching===!1||!G.isBatchedMesh&&He.batching===!0||G.isBatchedMesh&&He.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&He.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&He.instancing===!1||!G.isInstancedMesh&&He.instancing===!0||G.isSkinnedMesh&&He.skinning===!1||!G.isSkinnedMesh&&He.skinning===!0||G.isInstancedMesh&&He.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&He.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&He.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&He.instancingMorph===!1&&G.morphTexture!==null||He.envMap!==xe||j.fog===!0&&He.fog!==K||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Se.numPlanes||He.numIntersection!==Se.numIntersection)||He.vertexAlphas!==Ee||He.vertexTangents!==Ue||He.morphTargets!==Oe||He.morphNormals!==Je||He.morphColors!==ft||He.toneMapping!==ot||He.morphTargetsCount!==ht)&&(Xe=!0):(Xe=!0,He.__version=j.version);let xt=He.currentProgram;Xe===!0&&(xt=Cn(j,J,G));let ri=!1,ar=!1,kr=!1,Wt=xt.getUniforms(),Cr=He.uniforms;if(fe.useProgram(xt.program)&&(ri=!0,ar=!0,kr=!0),j.id!==E&&(E=j.id,ar=!0),ri||w!==F){fe.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Wt.setValue(N,"projectionMatrix",F.projectionMatrix),Wt.setValue(N,"viewMatrix",F.matrixWorldInverse);let Zt=Wt.map.cameraPosition;Zt!==void 0&&Zt.setValue(N,ce.setFromMatrixPosition(F.matrixWorld)),Te.logarithmicDepthBuffer&&Wt.setValue(N,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Wt.setValue(N,"isOrthographic",F.isOrthographicCamera===!0),w!==F&&(w=F,ar=!0,kr=!0)}if(G.isSkinnedMesh){Wt.setOptional(N,G,"bindMatrix"),Wt.setOptional(N,G,"bindMatrixInverse");let Zt=G.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Wt.setValue(N,"boneTexture",Zt.boneTexture,Ae))}G.isBatchedMesh&&(Wt.setOptional(N,G,"batchingTexture"),Wt.setValue(N,"batchingTexture",G._matricesTexture,Ae),Wt.setOptional(N,G,"batchingIdTexture"),Wt.setValue(N,"batchingIdTexture",G._indirectTexture,Ae),Wt.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&Wt.setValue(N,"batchingColorTexture",G._colorsTexture,Ae));let Gr=k.morphAttributes;if((Gr.position!==void 0||Gr.normal!==void 0||Gr.color!==void 0)&&ze.update(G,k,xt),(ar||He.receiveShadow!==G.receiveShadow)&&(He.receiveShadow=G.receiveShadow,Wt.setValue(N,"receiveShadow",G.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Cr.envMap.value=xe,Cr.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&J.environment!==null&&(Cr.envMapIntensity.value=J.environmentIntensity),ar&&(Wt.setValue(N,"toneMappingExposure",p.toneMappingExposure),He.needsLights&&hu(Cr,kr),K&&j.fog===!0&&re.refreshFogUniforms(Cr,K),re.refreshMaterialUniforms(Cr,j,z,P,g.state.transmissionRenderTarget[F.id]),Al.upload(N,jo(He),Cr,Ae)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Al.upload(N,jo(He),Cr,Ae),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Wt.setValue(N,"center",G.center),Wt.setValue(N,"modelViewMatrix",G.modelViewMatrix),Wt.setValue(N,"normalMatrix",G.normalMatrix),Wt.setValue(N,"modelMatrix",G.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let Zt=j.uniformsGroups;for(let Nr=0,qs=Zt.length;Nr<qs;Nr++){let $r=Zt[Nr];Re.update($r,xt),Re.bind($r,xt)}}return xt}function hu(F,J){F.ambientLightColor.needsUpdate=J,F.lightProbe.needsUpdate=J,F.directionalLights.needsUpdate=J,F.directionalLightShadows.needsUpdate=J,F.pointLights.needsUpdate=J,F.pointLightShadows.needsUpdate=J,F.spotLights.needsUpdate=J,F.spotLightShadows.needsUpdate=J,F.rectAreaLights.needsUpdate=J,F.hemisphereLights.needsUpdate=J}function du(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(F,J,k){let j=we.get(F);j.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),we.get(F.texture).__webglTexture=J,we.get(F.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:k,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,J){let k=we.get(F);k.__webglFramebuffer=J,k.__useDefaultFramebuffer=J===void 0};let fu=N.createFramebuffer();this.setRenderTarget=function(F,J=0,k=0){S=F,M=J,b=k;let j=!0,G=null,K=!1,ne=!1;if(F){let ye=we.get(F);if(ye.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(N.FRAMEBUFFER,null),j=!1;else if(ye.__webglFramebuffer===void 0)Ae.setupRenderTarget(F);else if(ye.__hasExternalTextures)Ae.rebindTextures(F,we.get(F.texture).__webglTexture,we.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Ue=F.depthTexture;if(ye.__boundDepthTexture!==Ue){if(Ue!==null&&we.has(Ue)&&(F.width!==Ue.image.width||F.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(F)}}let xe=F.texture;(xe.isData3DTexture||xe.isDataArrayTexture||xe.isCompressedArrayTexture)&&(ne=!0);let Ee=we.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Ee[J])?G=Ee[J][k]:G=Ee[J],K=!0):F.samples>0&&Ae.useMultisampledRTT(F)===!1?G=we.get(F).__webglMultisampledFramebuffer:Array.isArray(Ee)?G=Ee[k]:G=Ee,T.copy(F.viewport),C.copy(F.scissor),R=F.scissorTest}else T.copy(V).multiplyScalar(z).floor(),C.copy(W).multiplyScalar(z).floor(),R=Q;if(k!==0&&(G=fu),fe.bindFramebuffer(N.FRAMEBUFFER,G)&&j&&fe.drawBuffers(F,G),fe.viewport(T),fe.scissor(C),fe.setScissorTest(R),K){let ye=we.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+J,ye.__webglTexture,k)}else if(ne){let ye=J;for(let xe=0;xe<F.textures.length;xe++){let Ee=we.get(F.textures[xe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+xe,Ee.__webglTexture,k,ye)}}else if(F!==null&&k!==0){let ye=we.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ye.__webglTexture,k)}E=-1},this.readRenderTargetPixels=function(F,J,k,j,G,K,ne,ye=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=we.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&ne!==void 0&&(xe=xe[ne]),xe){fe.bindFramebuffer(N.FRAMEBUFFER,xe);try{let Ee=F.textures[ye],Ue=Ee.format,Oe=Ee.type;if(!Te.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Te.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=F.width-j&&k>=0&&k<=F.height-G&&(F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ye),N.readPixels(J,k,j,G,We.convert(Ue),We.convert(Oe),K))}finally{let Ee=S!==null?we.get(S).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,Ee)}}},this.readRenderTargetPixelsAsync=async function(F,J,k,j,G,K,ne,ye=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=we.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&ne!==void 0&&(xe=xe[ne]),xe)if(J>=0&&J<=F.width-j&&k>=0&&k<=F.height-G){fe.bindFramebuffer(N.FRAMEBUFFER,xe);let Ee=F.textures[ye],Ue=Ee.format,Oe=Ee.type;if(!Te.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Te.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Je),N.bufferData(N.PIXEL_PACK_BUFFER,K.byteLength,N.STREAM_READ),F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ye),N.readPixels(J,k,j,G,We.convert(Ue),We.convert(Oe),0);let ft=S!==null?we.get(S).__webglFramebuffer:null;fe.bindFramebuffer(N.FRAMEBUFFER,ft);let ot=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Zv(N,ot,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Je),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,K),N.deleteBuffer(Je),N.deleteSync(ot),K}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,J=null,k=0){let j=Math.pow(2,-k),G=Math.floor(F.image.width*j),K=Math.floor(F.image.height*j),ne=J!==null?J.x:0,ye=J!==null?J.y:0;Ae.setTexture2D(F,0),N.copyTexSubImage2D(N.TEXTURE_2D,k,0,0,ne,ye,G,K),fe.unbindTexture()};let qo=N.createFramebuffer(),pu=N.createFramebuffer();this.copyTextureToTexture=function(F,J,k=null,j=null,G=0,K=null){K===null&&(G!==0?(lo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),K=G,G=0):K=0);let ne,ye,xe,Ee,Ue,Oe,Je,ft,ot,Rt=F.isCompressedTexture?F.mipmaps[K]:F.image;if(k!==null)ne=k.max.x-k.min.x,ye=k.max.y-k.min.y,xe=k.isBox3?k.max.z-k.min.z:1,Ee=k.min.x,Ue=k.min.y,Oe=k.isBox3?k.min.z:0;else{let Gr=Math.pow(2,-G);ne=Math.floor(Rt.width*Gr),ye=Math.floor(Rt.height*Gr),F.isDataArrayTexture?xe=Rt.depth:F.isData3DTexture?xe=Math.floor(Rt.depth*Gr):xe=1,Ee=0,Ue=0,Oe=0}j!==null?(Je=j.x,ft=j.y,ot=j.z):(Je=0,ft=0,ot=0);let ht=We.convert(J.format),He=We.convert(J.type),Bt;J.isData3DTexture?(Ae.setTexture3D(J,0),Bt=N.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ae.setTexture2DArray(J,0),Bt=N.TEXTURE_2D_ARRAY):(Ae.setTexture2D(J,0),Bt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,J.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,J.unpackAlignment);let Xe=N.getParameter(N.UNPACK_ROW_LENGTH),xt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ri=N.getParameter(N.UNPACK_SKIP_PIXELS),ar=N.getParameter(N.UNPACK_SKIP_ROWS),kr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Rt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Rt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ee),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ue),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Oe);let Wt=F.isDataArrayTexture||F.isData3DTexture,Cr=J.isDataArrayTexture||J.isData3DTexture;if(F.isDepthTexture){let Gr=we.get(F),Zt=we.get(J),Nr=we.get(Gr.__renderTarget),qs=we.get(Zt.__renderTarget);fe.bindFramebuffer(N.READ_FRAMEBUFFER,Nr.__webglFramebuffer),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,qs.__webglFramebuffer);for(let $r=0;$r<xe;$r++)Wt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,we.get(F).__webglTexture,G,Oe+$r),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,we.get(J).__webglTexture,K,ot+$r)),N.blitFramebuffer(Ee,Ue,ne,ye,Je,ft,ne,ye,N.DEPTH_BUFFER_BIT,N.NEAREST);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||F.isRenderTargetTexture||we.has(F)){let Gr=we.get(F),Zt=we.get(J);fe.bindFramebuffer(N.READ_FRAMEBUFFER,qo),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,pu);for(let Nr=0;Nr<xe;Nr++)Wt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gr.__webglTexture,G,Oe+Nr):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gr.__webglTexture,G),Cr?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Zt.__webglTexture,K,ot+Nr):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Zt.__webglTexture,K),G!==0?N.blitFramebuffer(Ee,Ue,ne,ye,Je,ft,ne,ye,N.COLOR_BUFFER_BIT,N.NEAREST):Cr?N.copyTexSubImage3D(Bt,K,Je,ft,ot+Nr,Ee,Ue,ne,ye):N.copyTexSubImage2D(Bt,K,Je,ft,Ee,Ue,ne,ye);fe.bindFramebuffer(N.READ_FRAMEBUFFER,null),fe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Cr?F.isDataTexture||F.isData3DTexture?N.texSubImage3D(Bt,K,Je,ft,ot,ne,ye,xe,ht,He,Rt.data):J.isCompressedArrayTexture?N.compressedTexSubImage3D(Bt,K,Je,ft,ot,ne,ye,xe,ht,Rt.data):N.texSubImage3D(Bt,K,Je,ft,ot,ne,ye,xe,ht,He,Rt):F.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,K,Je,ft,ne,ye,ht,He,Rt.data):F.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,K,Je,ft,Rt.width,Rt.height,ht,Rt.data):N.texSubImage2D(N.TEXTURE_2D,K,Je,ft,ne,ye,ht,He,Rt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Xe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ri),N.pixelStorei(N.UNPACK_SKIP_ROWS,ar),N.pixelStorei(N.UNPACK_SKIP_IMAGES,kr),K===0&&J.generateMipmaps&&N.generateMipmap(Bt),fe.unbindTexture()},this.initRenderTarget=function(F){we.get(F).__webglFramebuffer===void 0&&Ae.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Ae.setTextureCube(F,0):F.isData3DTexture?Ae.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Ae.setTexture2DArray(F,0):Ae.setTexture2D(F,0),fe.unbindTexture()},this.resetState=function(){M=0,b=0,S=null,fe.reset(),je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Lt._getUnpackColorSpace()}};function Qm(e,t,r,i,n,a=0){if(!e||a>=.52)return null;let s=r<670,o=t/r<.815,l=r/e.height,h=r*e.offset-l*(8.09*Math.sin(e.pitch)+2.38*Math.cos(e.pitch))-i,d=Math.max(.29,Math.min(o?.548:.654,(h-5)/(l*1.72))),f=i+Math.max((s?7:8)+d*l*.8,h*(o?.415:.407)),x=(o?s?3.71:2.54:4.05)+Math.sin(e.angle)*(o?1.75:3.38),v=((f/r-e.offset)*e.height+(n-e.ty)*Math.cos(e.pitch))/Math.sin(e.pitch),m=Math.cos(e.angle),g=Math.sin(e.angle),u=e.tx+x*m+v*g,y=e.tz-x*g+v*m;return{x:u,z:Math.min(-8.91,y),r:d,energy:(1-Math.min(1,a/.52))**2}}var e0=`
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
  }`;var lt=2*Math.PI,Qe=1,H=2,go=3,Yt=4,$l=5,Vl=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],DM=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ld=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],cd=e=>{let t=Math.hypot(...e);return t<1e-7?null:e.map(r=>r/t)},t0=e=>[0,1,2].map(t=>e.reduce((r,i)=>r+i[t],0)/e.length),r0=(e,t,r,i,n,a)=>Array.from({length:n},(s,o)=>{let l=o*lt/n+a;return[e+Math.cos(l)*i,t,r+Math.sin(l)*i]}),Gl=(e,t,r,i,n)=>[[e-i/2,t,r-n/2],[e+i/2,t,r-n/2],[e+i/2,t,r+n/2],[e-i/2,t,r+n/2]],UM=e=>[e>>16&255,e>>8&255,e&255];function Bn(e){let t=e>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function ls(e,t){let r=[],i=[],n=[],a=[],s=[0,0,0,0],o=null,l=([b,S,E])=>{let[w,T,C,R]=s,A=Math.cos(R),L=Math.sin(R);return[w+b*A-E*L,T+S,C+b*L+E*A]},c=(b,S,E,w,T)=>{let C=s;s=[...l([b,S,E]),w+C[3]],T(),s=C};function h(b,S,E,w,T){let C=o;o=[...l([S,E,w]),b],T(),o=C}function d(b,S,E=0,w=null){let T=b.map(l),C=t0(T),R=cd(ld(Vl(T[1],T[0]),Vl(T[2],T[0])));R&&(w&&DM(R,Vl(C,l(w)))<0&&(T.reverse(),R=R.map(A=>-A)),r.push({vertices:T,normal:R,center:C,rgb:UM(S),material:E,double:!w,bone:o}))}function f(b,S,E,w=0,T=E){let C=t0(b.concat(S)),R=b.length;R>2&&d(b,E,w,C),S.length>2&&d(S,T,w,C);for(let A=0;A<R;A++){let L=(A+1)%R,U=S.length===1?[b[A],b[L],S[0]]:[b[A],b[L],S[L],S[A]];d(U,E,w,C)}}function x(b,S,E,w,T,C,R,A=0,L=R){f(Gl(b,S,E,w,C),Gl(b,S+T,E,w,C),R,A,L)}function v(b,S,E,w,T,C,R,A,L,U=0){f(Gl(b,S,E,w,C),R&&A?Gl(b,S+T,E,R,A):[[b,S+T,E]],L,U)}function m(b,S,E,w,T,C,R=12,A=w,L=0,U=C,P=0){f(r0(b,S,E,w,R,P),A>0?r0(b,S+T,E,A,R,P):[[b,S+T,E]],C,L,U)}function g(b,S,E,w,T=5,C=0){let R=cd(Vl(S,b));if(!R)return;let A=cd(ld(R,Math.abs(R[1])>.95?[1,0,0]:[0,1,0])),L=ld(R,A),U=[b,S].map(P=>Array.from({length:T},(z,I)=>{let O=I*lt/T;return P.map((V,W)=>V+E*(Math.cos(O)*A[W]+Math.sin(O)*L[W]))}));f(U[0],U[1],w,C)}function u(b,S,E,w,T,C,R=Qe){d([[b-w/2,S,E],[b+w/2,S,E],[b+w/2,S+T,E],[b-w/2,S+T,E]],C,R)}function y(b,S,E,w,T,C=.7){i.push({at:l([b,S,E]),r:w,color:T,strength:C})}function p(b,S,E,w,T){n.push({at:l([b,S,E]),length:w,color:T})}function _(b,S,E,w,T={}){a.push({type:b,at:l([S,E,w]),...T})}function M(b,S,E,w,T,C,R=ca){let A=Math.cos(T+s[3]),L=Math.sin(T+s[3]),U=l([S,E,w]),P=([I,O,V])=>[I*A-V*L,O,I*L+V*A],z=I=>P(I).map((O,V)=>U[V]+C*O);for(let I of b.faces){let O=I.vertices.map(W=>z(os(W,I.bone,R))),V=P(os(I.normal,I.bone,R,!0));r.push({...I,vertices:O,normal:V,center:z(os(I.center,I.bone,R)),bone:null})}for(let I of b.glows)i.push({...I,at:z(I.at),r:I.r*C});for(let I of b.flags)n.push({...I,at:z(I.at),length:I.length*C})}return t({at:c,joint:h,place:M,face:d,loft:f,drum:m,box:x,roof:v,beam:g,pane:u,glow:y,flag:p,accent:_}),{id:e,faces:r,glows:i,flags:n,accents:a}}var ca=Object.freeze([0,0,0,0]);function os(e,t,r,i=!1){if(t&&t[3]===5)return i||!r[3]?e:[e[0],e[1]+r[3],e[2]];if(!t||!r[t[3]-1])return e;let n=r[t[3]-1],a=Math.cos(n),s=Math.sin(n),o=i?0:t[0],l=i?0:t[1],c=i?0:t[2],h=e[0]-o,d=e[1]-l,f=e[2]-c;return t[3]===1?[o+h*a-f*s,e[1],c+h*s+f*a]:[o+h*a-d*s,l+h*s+d*a,e[2]]}function i0(e){let t=0;for(let l of e.faces)t+=(l.vertices.length-2)*3;let r=new Float32Array(t*3),i=new Float32Array(t*3),n=new Float32Array(t*4),a=new Float32Array(t*4),s=0,o=0;for(let l of e.faces){let c=l.vertices,h=l.rgb[0]/255,d=l.rgb[1]/255,f=l.rgb[2]/255;for(let x=1;x<c.length-1;x++)for(let v=0;v<3;v++){let m=c[v?x+v-1:0];r[s]=m[0],r[s+1]=m[1],r[s+2]=m[2],i[s]=l.normal[0],i[s+1]=l.normal[1],i[s+2]=l.normal[2],n[o]=h,n[o+1]=d,n[o+2]=f,n[o+3]=l.material,l.bone&&(a[o]=l.bone[0],a[o+1]=l.bone[1],a[o+2]=l.bone[2],a[o+3]=l.bone[3]),s+=3,o+=4}}return{position:{size:3,data:r},normal:{size:3,data:i},joint:{size:4,data:a},surface:{size:4,data:n}}}var kM=[["merlin","梅林","good","兜帽下的一点星光，金绶斜披过肩。","辨认潜伏的邪恶同伴，暗中引导远征。"],["percival","派西维尔","good","银盔如隼，双手拢在身前。","辨别梅林和莫甘娜，掩护梅林。"],["servant","忠臣","good","兜帽下是整面鸢盾，盾心有金色徽记。","观察组队和投票，协助远征成功。"],["assassin","刺客","evil","暗红兜帽与交叠的短披肩，斗篷斜落。","隐藏立场，寻找真正的梅林。"],["morgana","莫甘娜","evil","覆面长纱，月牙杖中悬着一颗星。","让派西维尔误认你是梅林。"],["mordred","莫德雷德","evil","尖冠与面甲连为一体，双肩如峰。","梅林看不见你。隐藏立场，阻碍远征。"],["oberon","奥伯伦","evil","兜帽下衣褶层叠，肩章上有独冠。","不与其他邪恶角色相认，独自寻找同伴。"],["minion","爪牙","evil","玄铁兜帽，手持一柄长矛。","与邪恶同伴配合，设法阻碍远征。"]],si=Object.fromEntries(kM.map(([e,t,r,i,n])=>{let a=e==="servant"?"loyal-servant":e;return[e,{key:e,name:t,side:r,signature:i,goal:n,painting:"./art/avalon/figures/"+a+"-v6.webp",seal:"./art/avalon/seals/"+a+(e==="percival"?"-v10":"-v5")+".jpg"}]})),jl=Object.fromEntries(Object.values(si).map(e=>[e.name,e])),fn=1512995,ud=592146,Wl=16771241,NM={merlin:[2368310,4210769,5325878,11632976,16700547,16772783],percival:[2499377,3684423,6510944,11704956,16772034,16768398],servant:[2564914,4340033,6574918,12029022,15912342,16769442],assassin:[2169127,4403261,5845306,10041394,14841936,16750709],morgana:[2627879,4990005,8989754,12872019,16755327,16763801],mordred:[2365735,4337984,4470077,8929851,13793106,16733748],oberon:[2367538,4207942,5587014,9921355,15243630,16759418],minion:[2104105,3551804,6308410,9982020,15045479,16738367]};function n0(e,t,r,i,n,a=.2){let s=i/2,o=n/2,l=Math.min(s,o)*a;return[[e-s+l,t,r-o],[e+s-l,t,r-o],[e+s,t,r-o+l],[e+s,t,r+o-l],[e+s-l,t,r+o],[e-s+l,t,r+o],[e-s,t,r+o-l],[e-s,t,r-o+l]]}function a0(e,t){let[r,i,n,a,s,o]=NM[t],{box:l,loft:c,beam:h,drum:d,face:f,at:x,joint:v,glow:m}=e,g=(A,L,U,P,z,I)=>m(A,L,U,P,z,I),u=(A,L,U,P,z,I,O=r,V=0)=>l(A,L-z/2,U,P,z,I,O,V),y=(A,L,U,P,z,I,O,V=0,W=.22)=>c(n0(A,L,U,P,I,W),n0(A,L+z,U,P,I,W),O,V),p=(A,L,U,P,z=H)=>h(A,L,U,P,5,z),_=(A,L,U,P,z,I,O=H)=>{let V=[[A-P,L,U],[A,L+z,U],[A+P,L,U],[A,L-z,U]];for(let W=0;W<4;W++)f([V[W],V[(W+1)%4],[A,L,U+P*.6]],W===0?o:I,W===0?Qe:O)},M=(A,L,U,P,z=o)=>{u(A,L,U,P*1.7,P*.24,4,z,Qe),u(A,L,U,P*.24,P*2.5,4,z,Qe),_(A,L,U+2,P*.43,P*.58,Wl,Qe)},b=(A,L,U,P,z,I,O,V,W=1,Q=26)=>{for(let be=0;be<Q;be++){let me=I+(O-I)*be/Q,$=I+(O-I)*(be+1)/Q,ie=(de,Y)=>[A+Math.cos(de)*Y,L+Math.sin(de)*Y*W,U],ce=be<Q*.44?V:s;f([ie(me,P-z),ie(me,P),ie($,P),ie($,P-z)],ce,H),f([ie(me,P),[...ie(me,P).slice(0,2),U-4],[...ie($,P).slice(0,2),U-4],ie($,P)],a,H)}};function S(A,L,U,P,z){if(A==="merlin"||A==="minion"||A==="percival"){for(let I of[-1,1])p([L-I*z,U,P],[L,U+z*.49,P],1.7,s),p([L-I*z,U,P],[L,U-z*.49,P],1.7,a);_(L,U,P+1,z*.23,z*.41,o),A==="merlin"&&b(L,U,P-1,z*.74,1.5,0,lt,a)}else if(A==="servant"){p([L-z,U+z*.65,P],[L+z,U+z*.65,P],2.2,s);for(let I of[-1,1])p([L+I*z,U+z*.65,P],[L+I*z*.76,U-z*.24,P],2,a),p([L+I*z*.76,U-z*.24,P],[L,U-z,P],2,s);p([L,U+z*.95,P+1],[L,U-z*1.28,P+1],1.9,s)}else if(A==="morgana")b(L,U+z*.98,P,z*.87,3,Math.PI*.95,lt+.16,a),b(L,U-z*.98,P,z*.87,3,-.16,Math.PI+.16,a),M(L,U,P+2,z*.28);else if(A==="mordred"){b(L,U,P,z*.62,z*.17,0,lt,s);for(let I=0;I<8;I++){let O=W=>[L+Math.cos(W)*z*.57,U+Math.sin(W)*z*.57,P],V=I*lt/8;f([O(V-.21),O(V+.21),[L+Math.cos(V)*z,U+Math.sin(V)*z,P]],s,H)}_(L,U,P+1,z*.16,z*.26,o)}else if(A==="oberon"){for(let I=-1;I<=1;I++)u(L+I*z*.61,U,P,4,I===0?1.5*z:z,4,s,H);u(L,U-z*.34,P,z*1.44,4,4,a,H),M(L+z*.88,U+z*.83,P+2,3)}else A==="assassin"&&(b(L,U,P,z,z*.24,.7,5.7,a),M(L+z,U,P,5))}let E=["merlin","morgana","mordred","oberon"].includes(t),w=t==="merlin"||t==="morgana"||t==="oberon";d(0,-110,0,98,7,fn,16,106),d(0,-103,0,106,5,a,16,106,H),d(0,-98,0,106,11,r,16,99,H),d(0,-87,0,99,3,s,16,95,H),d(0,-84,0,95,2,fn,16,95);for(let A=0;A<16;A++)x(0,0,0,A*lt/16,()=>u(0,-93,102,A%4?4:10,4,4,A%4?a:o,H));let T=t==="assassin"?-32:t==="morgana"?-24:t==="percival"?-13:0;for(let A=-5;A<=5;A++){let L=A*.344,U=t==="assassin"?9-Math.max(0,A)*.8:9;for(let P=0;P<U;P++){let z=P/8,I=68+z*z*34+(A%2===0?8:0),O=Math.sin(L)*I+T*z*z,V=-Math.cos(L)*I*.85-12,W=87-P*19.1,Q=A%2?r:i;x(O,W,V,-L,()=>{u(0,0,0,36+z*10,24,19,Q),u(0,1,-9,12,23,4,A%2?fn:r),Math.abs(A)===5&&u(A<0?-11:11,0,-1,5,23,22,a,H),P===8&&(u(0,-10,0,42,4,20,a,H),u(0,-14,0,41,7,21,r))})}}x(T*.09,0,-90,Math.PI,()=>{for(let A=0;A<6;A++)u(0,74-A*12,0,54-A*4,15,5,fn);S(t,0,54,5,17),t==="merlin"&&p([0,81,6],[0,29,6],2,a);for(let A of[-1,1])for(let L=0;L<9;L++){let U=L/8,P=A*(46+U*U*23)-T*U*U+T*.09;u(P,86-L*19,22*U*U-12,4,20,4,L===7?s:n,H),L===7&&_(P,86-L*19,23*U*U-8,5,8,a)}});for(let A of[-1,1])u(A*26,-22,0,35,99,42,r),u(A*26,-49,5,40,52,47,n,H),u(A*26,-64,11,41,29,62,fn),u(A*26,-76,15,44,11,67,i),u(A*26,-70,32,38,6,26,a,H);if(E)for(let A=0;A<8;A++){let L=16-A*12;y(0,L,-5,90+7*A,14,61+A*6,r),u(-23-A*3,L+6,29+A*3,10,14,5,i),u(4+A*.6,L+6,28+A*3,7,14,4,n),u(6+A*.6,L+6,31+A*3,2.5,14,2.5,a,H),u(39+A*2,L+6,27+A*3,9,14,8,i),A===7&&y(0,L,-4,140,4,101,a,H)}if(y(0,3,-3,101,90,70,i),y(0,1,0,104,16,74,fn),u(0,9,39,21,13,6,a,H),!w){for(let A=0;A<5;A++){let L=42+A*4;u(0,25+A*14,24,L*2,16,29,A%2?i:n,H),u(0,19+A*14,39,L*2,4,5,a,H)}u(0,47,42,7,69,6,s,H)}for(let A of[-1,1]){let L=A*63;v(A<0?2:3,L,84,-6,()=>{u(L,45,-1,32,102,46,r),u(L,2,8,33,30,40,i,H),u(L,-16,16,28,17,28,fn);for(let U=0;U<3;U++){let P=t==="mordred"?U*4:0;y(L+A*(6+P),68+U*10,-4,51-U*3,12,70-U*3,U===2?n:i,H),u(L+A*(6+P),70+U*10,31-U*1.4,48-U*3,3,3,U===2?s:a,H)}if(t==="mordred"){for(let U=0;U<3;U++)u(A*(88+U*8),95+U*6,1,22-U*4,11,46-U*13,n,H);u(A*107,111,2,10,4,20,s,H)}t==="oberon"&&A===1&&S("oberon",70,80,34,13)})}let C=t==="percival"||t==="mordred",R=t==="morgana";if(v(1,0,105,0,()=>{if(C){let A=t==="mordred",L=A?2828084:6512481;y(0,101,1,135,104,113,L,H,.33),y(0,204,-2,115,21,99,n,H,.36),y(0,221,-2,82,12,74,i,H);for(let U of[-1,1]){y(U*62,128,-5,22,70,78,n,H),u(U*58,145,40,20,81,41,L,H),u(U*56,144,61,5,76,7,a,H),u(U*26,158,58,52,14,6,ud);for(let P=0;P<5;P++){let z=U*(11+P*10),I=165+P*4;u(z,I,64,13,8,8,P<3?s:a,H),u(z,I-9,64,14,9,5,ud),u(z,I-8,67,10,3,5,A?14894393:16768931,Qe)}for(let P=0;P<3;P++)u(U*(18+P*12),125,61,6,27+P*5,5,A?fn:i);if(!A){for(let P=0;P<4;P++)u(U*(9+P*13),181+P*6,57-P*3,14,18,13,n,H);u(U*69,171,11,11,24,22,s,H)}}u(0,151,67,14,106,18,A?fn:s,H),u(0,171,77,6,75,8,A?a:Wl,H);for(let U=0;U<5;U++){y(0,110+U*16,-51,118-U*3,7,18,U%2?n:i,H);for(let P of[-1,1])u(P*69,134+13*U,-8-U*4,9,6,40,U%2?i:a,H)}if(A){y(0,200,0,155,12,137,n,H),y(0,209,0,149,4,126,a,H),y(0,213,0,145,6,119,i,H);for(let U=0;U<10;U++)x(0,0,0,U*lt/10,()=>{let P=U===0?59:U%2===0?50:26;u(0,221+P*.27,54,21,P*.64,20,n,H),u(0,221+P*.7,55,12,P*.36,13,a,H),u(0,220+P*.94,54,5,P*.26,6,s,H),u(0,211+P*.46,65,4,P*.72,3,a,H)});_(0,209,74,10,14,14895672)}else{for(let U=0;U<6;U++)u(0,191+U*10,57-U*7,17,14,19,a,H),u(0,197+U*10,65-U*7,7,11,10,Wl,H);_(0,149,78,12,32,s);for(let U of[-1,1])for(let P=0;P<4;P++)u(U*(14+P*11),139-P*4,66-P*2,13,29-P*3,7,n,H),u(U*(14+P*11),147-P*5,69-P*2,14,4,4,a,H)}}else{let A=R?2693414:t==="assassin"?3153971:r,L=t==="merlin"?7:t==="assassin"?6:5,U=t==="assassin"?-11:R?3:0;y(0,102,-14,146,103,111,A,0,.34);for(let P=0;P<L;P++){let z=P/(L-1),I=144-110*z;y(U*z,200+P*9,-9+15*z,I,11,124-79*z,P===L-1?n:i,0,.28),z>.65&&u(U*z,204+P*9,49-22*z,I*.52,7,6,n,H)}u(0,150,46,117,99,27,ud);for(let P of[-1,1])for(let z=0;z<4;z++)u(P*(35+6*z),190-19*z,-68,12,24,7,z%2?r:i),u(P*72,187-17*z,-21+z*7,8,20,15,z%2?r:i);u(0,152,-70,6,105,6,i),_(0,184,-74,5,8,n);for(let P of[-1,1]){u(P*58,147,44,25,101,39,A);for(let z=0;z<6;z++){let I=P*(57-z*10)+U*z/7,O=171+z*7;u(I,O+9,52,22,26,30,i),u(I,O,67,16,6,6,z>3?s:a,H),u(I,O-5,66,15,5,4,n,H)}for(let z=0;z<6;z++){let I=P*(58+(z<3?1:4));u(I,105+11*z,64,7,13,7,z>=4?a:n,H),u(P*72,130+z*11,9,6,16,60,i)}}if(u(U*.6,212,67,13,11,9,s,H),t==="merlin"){M(0,154,64,18);for(let P of[-1,1])u(21*P,154,65,3,3,3,s,Qe);for(let P=0;P<4;P++)u(0,219+P*9,50-P*7,8,11,10,a,H)}if(t==="assassin"){for(let P of[-1,1])u(P*21,147,60,11,3,3,13522240,Qe);for(let P=0;P<3;P++)u(-14+P*8,111+9*P,61,104-P*5,10,9,i)}if(R){for(let P=-3;P<=3;P++){let z=P===0?43:Math.abs(P)===2?31:17;u(P*18,206+z*.45,44,12,z,23,a,H),_(P*18,206+z,47,6,9,s)}for(let P of[-1,1])u(P*68,115,24,23,127,65,r),u(P*70,127,59,6,100,7,n),u(P*50,149,64,6,55,5,a,H),u(P*28,158,61,19,4,4,s,H),u(P*21,130,61,8,42,5,i);_(0,191,70,10,19,15231315),u(0,131,64,5,52,5,a,H)}t==="oberon"&&(b(0,160,-50,110,4,0,lt,a,1,40),b(0,160,-48,95,2,0,lt,s,1,36),M(88,222,-46,10)),t==="minion"&&(u(0,125,61,85,10,5,i),u(-24,121,65,21,8,3,n))}}),t==="merlin"){g(0,154,66,28,16760142,.5);for(let A=0;A<10;A++)u(-49+A*10,89-A*11,42,23,16,14,a,H),u(-55+A*10,90-A*11,50,9,12,5,s,H),u(55+A*2,62-A*14,39,14,23,15,i),u(45+A*2,62-A*14,46,5,19,6,a,H);S("merlin",-41,84,57,19);for(let A=0;A<7;A++)u(-53-A*4,35-A*17,38+A*2,14,21,16,i)}else if(t==="servant"){for(let A=0;A<11;A++){let L=A<4?102:102-(A-4)*14,U=53-A*12;u(24,U,66,L,14,17,a,H),u(24,U,76,Math.max(3,L-12),12,6,5325623,H)}u(24,54,72,111,6,21,s,H),u(24,2,83,5,90,5,s,H),u(24,29,84,29,4,5,s,H);for(let A of[-1,1])p([24+28*A,13,82],[24+21*A,-14,82],2.2,s),p([24+21*A,-14,82],[24,-29,82],2.2,s);for(let A=0;A<3;A++)u(10+A*11,59,72,9,16,17,i,H)}else if(t==="percival"){for(let A of[-1,1])for(let L=0;L<4;L++)u(A*(58-L*13),27+L*5,30+L*11,28,22,24,n,H),u(A*(56-L*13),34+L*5,39+L*11,26,5,7,a,H);u(0,43,76,43,21,20,n,H);for(let A=0;A<4;A++)u(-15+10*A,42,86,6,16,5,a,H);u(0,-14,71,9,119,9,i,H),u(0,-18,79,4,103,5,Wl,H),u(0,21,76,63,7,12,a,H),S("percival",0,20,86,14)}else if(t==="morgana"){for(let A=0;A<11;A++){let L=-31+Math.sin(A*.58)*21;u(L,69-A*14,47,23,16,14,n),u(L+11,69-A*14,54,5,14,6,s,H)}p([110,-77,42],[110,185,42],3.8,a),b(110,217,42,38,8,-Math.PI*1.26,Math.PI*.26,s),M(110,218,43,11),g(110,218,43,23,16741960,.58),_(110,170,46,8,13,s),u(91,34,39,57,25,19,n,H);for(let A=0;A<3;A++)u(109,26+A*8,52,19,6,10,i,H);for(let A=0;A<8;A++)u(-58-A*6,65-16*A,17+A*3,18+A*2,19,23,i),u(-64-A*6,59-16*A,27+A*3,6,17,6,a,H)}else if(t==="mordred"){S("mordred",0,62,62,24),g(0,158,69,24,14037032,.33),u(0,-24,56,5,97,6,10699320,H);for(let A of[-1,1])for(let L=0;L<7;L++)u(A*(53+3*L),47-17*L,34,13,21,13,r),u(A*(58+3*L),47-17*L,39,4,18,5,a,H)}else if(t==="oberon")for(let A=0;A<5;A++)for(let L of[-1,1]){let U=77-A*24,P=57+A*2;p([L*P,U+12,39],[0,U-16,61],9,i,0),p([L*P,U+16,47],[0,U-11,67],2.6,A===0?s:n)}else if(t==="minion"){u(-97,49,47,8,255,8,n,H),_(-97,194,48,15,34,a),S("minion",-97,180,59,18),u(-82,9,42,44,24,22,i);for(let A=0;A<4;A++)u(-96,-2+A*7,57,18,6,12,n,H);for(let A=0;A<4;A++)u(6,32-A*17,49,83-A*7,6,6,i,H)}else{for(let A=0;A<10;A++)u(-56+A*13,96-A*5,49,20,28,22,i),u(-56+A*13,90-A*5,61,17,5,7,n,H);S("assassin",31,61,66,15);for(let A=0;A<4;A++)u(-67+9*A,87-17*A,52,19,20,14,i);p([68,2,44],[40,-53,65],4,s),u(69,4,43,16,10,11,a,H);for(let A=0;A<7;A++)u(-66-A*6,41-A*15,13,19,22,53,i)}}var gt=14654531,Fi=16771244,mr=16773584,zi=10444845,yt=1052700,ql=2104880,cs=4014675,Oi=11978975,Xl=8579041,mt=[-1,1];function ua(e){let{box:t,loft:r,beam:i,face:n,drum:a,joint:s}=e,o=(m,g,u,y,p,_,M,b=0,S=M)=>t(m,g-p/2,u,y,p,_,M,b,S);function l(m,g,u,y,p,_){let M=y/2,b=p/2,S=Math.min(M,b,_);return[[m-M+S,g,u-b],[m+M-S,g,u-b],[m+M,g,u-b+S],[m+M,g,u+b-S],[m+M-S,g,u+b],[m-M+S,g,u+b],[m-M,g,u+b-S],[m-M,g,u-b+S]]}function c(m,g,u,y,p,_,M,b=0,S=8,E=M){r(l(m,g-p/2,u,y,_,S),l(m,g+p/2,u,y,_,S),M,b,E)}function h(m,g,u,y,p=0){r(m.map(([_,M])=>[_,M,g-u/2]),m.map(([_,M])=>[_,M,g+u/2]),y,p)}function d(m,g,u,y,p,_=mr){let M=[[m-y,g,u],[m,g+y*1.25,u],[m+y,g,u],[m,g-y*1.25,u]];for(let b=0;b<4;b++)n([M[b],M[(b+1)%4],[m,g,u+y*.65]],b===0?_:p,b===0?Qe:H)}function f(m,g,u,y,p,_,M=14){let b=S=>[m+Math.cos(S*lt/M)*y,g+Math.sin(S*lt/M)*y,u];for(let S=0;S<M;S++)i(b(S),b(S+1),p,_,4,H)}function x(m,g){a(0,-111,0,93,7,yt,20,101),a(0,-104,0,101,5,g,20,101,H),a(0,-99,0,101,11,m,20,95),a(0,-88,0,95,3,g,20,92,H),a(0,-85,0,91,1,2630962,20);for(let u of mt)o(u*22,-94,97,11,4,4,g,H);d(0,-94,99,6,g)}function v({cloth:m,trim:g,lining:u,hand:y,accent:p=gt,shoes:_=3481642}){x(u,p);for(let M of mt){let b=24*M;o(b,-36,0,35,68,40,u),c(b,-67,6,40,30,58,_),c(b,-81,6,42,6,60,yt),o(b,-56,1,39,9,48,g),o(b,-55,26,9,7,3,p,H);let S=65*M;s(M<0?2:3,S,66,0,()=>{c(S,33,0,34,77,46,m),c(S,68,0,40,24,51,m),o(S,5,2,36,13,48,u),o(S,10,2,37,5,49,p,H),o(S,-11,5,31,24,36,y),o(S-11*M,-8,24,12,14,11,y)})}c(0,29,0,96,111,61,m),c(0,-15,0,102,22,65,u),c(0,-24,0,103,5,66,g),o(0,20,32,27,81,6,u),o(0,83,1,83,20,59,g);for(let M of mt){o(M*32,27,33,27,98,9,m),o(M*42,8,34,10,33,7,u);for(let b=0;b<3;b++)o(M*24,3+b*17,40,5,5,4,p,H);o(M*27,31,-31,5,98,5,u)}o(0,4,-35,70,11,8,u),o(0,4,-40,19,15,5,p,H),o(0,4,-43,10,7,5,yt)}return{b:o,step:c,panel:h,gem:d,hoop:f,pedestal:x,suit:v}}var hd=[[16743990,9911334,16770749,1398615,2525561,16768432,9367211],[2697022,1381665,7365504,4272470,8665429,10363961,16701011],[16775143,12363662,16776172,2377601,4285856,16774872,7684375],[8029331,3751505,14866629,7877942,11422020,3221818,16763216],[16771288,12484989,16774875,9908550,13060955,16764300,9450569],[2304063,1250853,4671588,3228792,4745112,9404510,11790079],[11361072,7026984,15314030,3686965,5857349,10360886,16757836],[9994611,3550005,16769465,5386298,8671317,2365220,8768447],[15330288,2434611,16775148,1597012,2257260,16772543,8572401],[16758599,9911577,16770732,2253412,2850944,15704894,13336897]],s0=["赤耳白颊，孔雀绿外套搭象牙色领巾。","琥珀眼、金单片镜与暗红领结。","心形白面，蓝金披肩上扣着苍蓝宝石。","灰白鬓毛与深色高领。","粉耳长长，石榴红绒装配金别针。","黑羽长喙，外套一抹靛蓝。","圆耳棕毛，酒红领结。","眼周有深色斑纹，尾巴上有横纹。","黑色额纹、冰蓝眼，墨绿燕尾服。","鬃毛一层叠一层，围着金色领巾。"];function o0(e,t){let[r,i,n,a,s,o,l]=hd[t],{b:c,step:h,gem:d,suit:f,panel:x,hoop:v}=ua(e),m=t===0,g=t===1,u=t===2,y=t===3,p=t===4,_=t===5,M=t===6,b=t===7,S=t===8,E=t===9,w=y||_?Oi:gt;f({cloth:a,trim:s,lining:2367799,hand:r,accent:w});for(let T of mt)if(x([[T*17,19],[T*54,76],[T*28,92],[T*11,64]],41,12,s),e.beam([T*16,20,48],[T*50,75,48],2.5,w,4,H),h(T*42,58,-27,33,40,35,s),u||_)for(let C=0;C<4;C++)h(T*(29+5*C),44-C*23,-42-C*4,44,39,17,C%2?a:s);if(M||g){c(0,37,41,24,72,7,mr);for(let T of mt)x([[T*4,59],[T*29,76],[T*31,44]],54,12,o);c(0,60,57,19,19,14,11680316)}else if(y){for(let T=0;T<3;T++)h(0,65+9*T,0,106+T*4,10,93,T%2?4734280:o);for(let T=0;T<5;T++)c(-17,57-T*14,44,24,13,12,T%2?o:6902362)}else{for(let T=0;T<4;T++)h(T%2?4:0,71-T*13,45,57-T*10,15,13,o);d(0,65,54,11,u?1465026:w)}if(!u&&!_&&!M){let T=p?2:m||b||g?6:4;for(let C=0;C<T;C++){let R=m||p?33:g?17:23,A=b&&C%2?i:r;m&&C>=4&&(A=n),S&&C%2&&(A=yt),c(19+C*10,-28+C*8,-36-C*9,R,R+6,R,A)}}e.joint(1,0,98,0,()=>{let T=p?-7:0;h(0,157+T,0,150,130,126,r,0,14);for(let C of mt)c(C*35,141+T,-61,41,43,13,r);if(h(0,217+T,-3,126,18,108,r),p)for(let C of mt)c(C*37,239,-9,34,71,37,r),c(C*38,273,-9,23,13,28,r),c(C*37,241,12,17,51,7,14979979),c(C*37,263,14,10,11,5,16762535);else if(m||g||y)for(let C of mt){for(let R=0;R<4;R++)c(C*(50+5*R),219+R*16,0,52-R*12,19,46-R*6,R===3?m?yt:i:r);c(C*55,233,24,22,22,8,g?12546938:14054480),c(C*62,246,20,11,15,7,16034945),c(C*69,147,38,24,29,48,n),c(C*74,134,27,20,17,43,n)}else if(!u&&!_)for(let C of mt)h(C*56,220,0,45,41,41,S?yt:i),c(C*56,225,19,29,25,9,r),c(C*56,225,26,16,16,6,M?4334641:14385787);if(E){for(let C of mt){for(let R=0;R<6;R++){let A=R===0||R===5?66:R===3?91:81;h(C*A,99+R*26,-4,34-R*.4,44,125+R,R%2?11290909:13395494),c(C*(A-5),105+R*26,61+R*.6,29-R*.4,33,26,R%2?16623154:14843171)}h(C*34,238,-3,71,32,117,14711590),c(C*33,248,44,63,20,47,16229423)}c(0,245,15,51,47,95,15239214),c(0,231,60,38,27,27,16759105)}if(u){for(let C of mt){for(let R=0;R<4;R++)c(C*(38-6*R),176-R*22,64,73-R*11,29,16,R%2?mr:n),c(C*(68-11*R),170-R*22,70,11,27,17,15257514);h(C*38,195,63,59,22,29,n);for(let R=0;R<4;R++)c(C*(14+R*11),201-R*4,82,12,8,5,14335114);c(C*37,161,76,46,44,13,i),c(C*37,159,83,38,36,10,yt),c(C*33,165,90,10,12,4,mr,Qe);for(let R=0;R<3;R++)c(C*(76-R),184-R*26,-7-R*4,18,37,57-R*3,R%2?n:15586219)}c(0,126,84,19,38,31,gt),c(0,108,95,11,19,22,zi);return}if(_){for(let C of mt)for(let R=0;R<4;R++)c(C*(57+R*5),198-R*24,-20,35,34,80,R%2?3555681:r),c(C*(44-R*7),221+R*7,-46-R*13,24,19,35,R%2?cs:r);c(0,128,82,70,31,63,yt),c(0,139,99,49,24,66,3356743),c(0,128,128,29,20,35,2564913),c(0,120,140,18,19,20,yt),c(0,152,111,16,5,44,5726852);for(let C of mt)for(let R=0;R<3;R++)c(C*(24+R*16),182+4*R,64,22,7,9,4806265)}for(let C of mt){if(!_){if((m||y||g||b||S)&&(c(C*41,133,62,54,19,15,n),c(C*55,145,62,29,19,12,n),c(C*29,118,65,48,28,20,n)),(m||y)&&(c(C*47,199,63,44,9,9,n),c(C*34,187,65,32,8,9,i),c(C*64,177,33,25,12,76,i)),b&&(c(C*41,167,71,64,39,16,i),c(C*48,154,76,48,18,12,i),c(C*51,193,64,42,9,13,n),c(C*64,144,47,35,26,49,i),c(C*49,122,61,18,13,9,n)),S){c(C*19,213,55,15,23,27,yt),c(C*34,196,62,23,7,11,i);for(let L=0;L<3;L++)c(C*(61+L*3),185-L*21,36,30,9,71,i);c(C*19,122,93,14,6,7,yt)}if(p&&c(C*47,138,65,27,9,6,16034966),(g||M||E)&&c(C*36,190,64,26,6,7,g?6706032:i),E)for(let L=0;L<3;L++)c(C*(48+L*5),125+L*26,66,11,11,12,16233289);if(m||y||b||g||M)for(let L=0;L<3;L++)c(C*(74+L),168-L*20,-16+L*5,8,12,34-L*6,L===0?i:n)}let R=b?82:66,A=165+(p?-4:0);c(C*34,A,R,23,27,8,yt),c(C*34,A-3,R+5,15,16,5,l,H),c(C*34,A,R+8,7,15,4,yt),c(C*30,A+7,R+11,7,7,4,mr,Qe)}if(!_){let C=m||y?56:p?22:33;h(0,117,69,57,29,34,n);for(let R of mt)c(R*14,132,69+C*.36,30,27,C,n);if(c(0,145,69+C*.83,27,15,14,p?13260903:yt),c(0,138,69+C*.88,14,9,10,p?12740463:yt),S||g||p)for(let R of mt)for(let A=0;A<2;A++)e.beam([R*27,129+A*7,89],[R*76,124+A*16,83],1.4,g?Fi:8481385,4);p&&c(0,113,86,15,12,11,mr),S&&c(0,214,62,8,38,13,yt),g&&(v(35,163,83,26,3,gt,12),e.beam([61,161,84],[73,186,51],3,gt,4,H),e.beam([57,143,85],[72,85,59],1.7,gt,4,H),d(72,94,60,6,Fi))}})}var ha=[["新月","象牙白面具，额前一弯月，黑羽簇成冠。",1271139,534843,16770734,2497838,16765828],["金狮","金鬃团成卷，狮面下是一层层丝质领巾。",2109517,1055278,15904334,6305563,15579748],["长喙","三角帽镶着金边，银白长喙向下弯。",2179408,1516088,16772562,12102307,15841639],["翠蝶","鎏金线勾出四片翡翠蝶翼。",1402469,730683,1620136,3153968,16764793],["曜日","兜帽围着一整圈金色日芒。",1269873,1058103,16434015,3219769,16301908],["丑角","黑白菱格交错，尖帽两端各坠一枚铃。",3748936,1775659,16772033,3416879,14789470],["银鸮","银羽层叠，眼角上扬，肩上披着孔雀羽。",484199,599611,14738403,11511968,14476522],["蔷薇","黑金卷纹面具，发鬓别着一朵红玫瑰。",6697274,2235698,3416882,2496040,15248723],["霜鹿","银角分枝，蓝珐琅面具下系着白色领巾。",1527448,860227,1467839,1055025,14281983],["朱羽","红羽缀金，眉心嵌着一枚琥珀。",9970482,4919846,12854067,2168357,16761424]],Zl=1153415,vo=12154166,dd=10298676;function l0(e,t){let[,,r,i,n,a,s]=ha[t],{b:o,step:l,panel:c,gem:h,suit:d}=ua(e),f=t===1||t===4||t===6?H:0,x=t===8?2202866:t===9||t===7?13705798:t===6?Xl:t===5?Fi:Zl,v=(g,u,y,p)=>e.beam(g,u,y,p,5,H),m=t===4||t===0||t===3||t>=7;d({cloth:r,lining:i,trim:s,accent:s,hand:t===5?mr:i});for(let g=0;g<5;g++){l(0,56-g*24,-39-g*6,117+g*8,32,18,i),o(0,48-g*24,-49-g*6,93+g*8,4,4,r);for(let u of mt)o(u*(50+4*g),56-g*24,-49-g*6,8,26,5,s,H)}o(0,-50,-73,141,6,8,s,H);for(let g of mt){c([[18*g,9],[g*76,97],[g*45,104],[g*17,64]],41,11,r),v([g*16,8,49],[g*71,91,49],2.6,s);for(let u=0;u<5;u++)o(g*(42-u*5),62-u*7,51,5,5,4,s,H);if(m)for(let u=0;u<3;u++)l(g*(46+8*u),81+u*9,-11-u*10,43,39-u*5,89,r),o(g*(44+10*u),96+u*8,27-u*8,38,5,19,s,H)}if(t===1||t===2||t===8)for(let g=0;g<4;g++){l(0,71-g*15,56,40+g*7,17,12,g%2?16047542:mr);for(let u of mt)o(u*(13+g*2),70-g*15,64,6,15,5,13612945)}else if(t===5){for(let g=0;g<13;g++){let u=lt*g/13;l(72*Math.cos(u),76+6*Math.sin(u),58*Math.sin(u),33,23,29,mr),o(72*Math.cos(u),66+6*Math.sin(u),58*Math.sin(u),24,5,25,s,H)}for(let g of mt)for(let u=0;u<3;u++)h(g*30,44-u*26,41,12,u%2?mr:s)}else if(t===6)for(let g of mt)for(let u=0;u<5;u++){let y=g*(47+u*11),p=57+u*4;c([[y-g*16,p+13],[y,p+33],[y+g*18,p+28],[y+g*9,p-13]],36-u*2,14,u%2?Zl:r),h(y,p+18,49-u*2,7,Xl)}else{o(0,44,42,27,60,11,i);for(let g=0;g<3;g++)h(0,48-g*22,51,6,s)}h(0,66,70,13,x,Fi),e.joint(1,0,103,0,()=>{l(0,156,-8,149,129,119,a,0,15),l(0,219,-9,115,16,101,a),o(0,133,19,108,77,68,t===3?16108697:i);for(let y of mt){if(o(y*70,165,2,23,16,109,s,H),t!==1&&t!==4)for(let p=0;p<3;p++)l(y*81,148+p*29,p%2?-16:-28,20,26,28,a),o(y*91,149+p*29,p%2?-16:-28,8,10,15,p===1?s:t===6?Oi:r,H);l(y*69,146,-13,30,98,89,a);for(let p=0;p<3;p++){let _=t===2||t===6?14800062:t===1?vo:t===8?1848921:4863297;l(y*(71+3*(p%2)),177-29*p,22,25-p,31,44,p%2?a:_),o(y*72,186-29*p,45,17,5,6,_),l(y*(47-p*5),173-28*p,-64,40,28,23,a)}(m||t===6)&&(o(y*73,109,40,5,24,6,s,H),h(y*73,100,48,9,x))}if(m||t===6){for(let y=0;y<4;y++)l(0,192-y*28,-64,70-y*12,30,46-y*4,a);o(0,139,-85,58,14,11,s,H),h(0,141,-93,12,x)}if(t>=8)return FM(e,t===8,n,s);let u=t!==3?n:16770495;l(0,163,52,129,96,36,u,f,15),l(0,112,54,101,28,39,u,f),l(0,100,58,66,12,32,u,f);for(let y of mt)if(o(y*32,159,71,41,21,8,yt),o(y*51,166,72,13,17,8,yt),o(y*39,165,76,16,3,3,5394788),o(y*48,178,71,33,6,5,s,H),o(y*29,174,71,23,6,6,s,H),t!==6&&t!==2&&t!==3)for(let p=0;p<4;p++)o(y*(44-6*p),143-p*5,75,9,6,5,s,H),o(y*(56-3*p),125+p*6,74,5,8,4,s,H);if(t!==2&&t!==6&&t!==1&&(l(0,145,75,18,31,20,u,f),o(0,131,86,20,7,10,s,H),o(0,115,75,26,6,7,t===5?yt:zi),o(0,110,76,17,5,6,s,H)),t===0){for(let y of mt){for(let p=0;p<6;p++){let _=(41+11*p)*y,M=211+Math.sin(p*.44)*(y<0?53:44);l(_,M,17-p*4,21,23,25,yt),o(_+8*y,M+6,28-p*4,15,14,9,r),o(_-6*y,M-9,27-p*4,14,12,7,1523021),l((29+p*9)*y,219+Math.sin(p*.41)*37,37,16,19,23,3156035),o((32+p*9)*y,227+Math.sin(p*.41)*37,52,9,9,7,p%2?r:zi)}l(y*48,211,35,36,20,26,zi,H),h(y*49,213,50,12,s);for(let p=0;p<3;p++)o(y*(23+12*p),207,65,8,6,9,gt,H)}for(let y of mt)for(let p=0;p<4;p++)o(y*(22-3*p),200-p*5,73,8+p*2,7,6,zi,H);o(0,182,74,20,8,6,vo,H),h(0,214,68,8,x)}else if(t===1){for(let y=0;y<16;y++){let p=y*lt/16,_=83*Math.cos(p),M=171+79*Math.sin(p),b=y%2?gt:vo;l(_,M,11,38,38,117+y*.17,b,H),l(_,M,69,31,29,19,s,H),o(_+4,M-2,81,14,15,7,zi),o(_+6,M+2,87,8,6,7,Fi,H)}for(let y of mt)l(y*17,125,80,33,28,29,16039012,H),o(y*29,178,82,40,12,12,vo,H),o(y*19,113,95,14,6,4,zi);l(0,156,80,25,53,21,s,H),l(0,139,98,36,16,17,5976614),l(0,105,80,49,13,26,vo,H)}else if(t===2){l(0,215,-3,194,19,159,i),l(0,222,-5,154,35,112,i),c([[-94,209],[0,193],[96,209],[0,253]],69,23,1516856);for(let y of mt){v([y*95,209,84],[0,251,84],5,gt),c([[y*72,211],[y*106,228],[y*98,266],[y*57,225]],28,37,i);for(let p=0;p<5;p++){let _=-53-p*12,M=218+p*11;y<0&&o(_,M,-7,24,22,19,p%2?Zl:r)}o(y*54,142,73,10,19,5,gt,H)}h(0,223,87,13,s);for(let y=0;y<6;y++)l(0,150-y*8,76+y*14,51-7*y,34-y*3,30,n),o(0,167-y*9,86+y*14,7,5,16,s,H);o(0,99,154,10,14,14,zi,H);for(let y of mt)v([y*21,147,94],[y*6,111,155],2.3,gt)}else if(t===3){for(let y of mt){let p=(_,M,b)=>c(_.map(([S,E])=>[y*S,E]),M,10,b,H);p([[4,151],[12,195],[99,233],[87,185],[49,157]],80,s),p([[11,155],[16,190],[91,224],[81,190],[44,164]],87,Zl),p([[10,150],[55,162],[84,143],[58,109],[23,115]],79,gt),p([[17,145],[54,157],[76,142],[55,115],[26,121]],85,1281932),p([[17,154],[30,170],[69,181],[55,158],[33,152]],94,yt);for(let _=0;_<3;_++){let M=56+_*11,b=201-_*9;h(y*M,b,96,5,Xl),h(y*(62-_*14),133,92,5,Fi)}v([y*6,175,90],[y*33,212,85],2,gt),h(y*33,212,87,6,gt)}h(0,158,98,12,gt)}else if(t===4){l(0,164,-27,176,148,115,r,0,24),l(0,235,-25,126,35,106,r);for(let p=0;p<5;p++){l(0,225-p*20,-61-p*8,113-p*19,27,50,i);for(let _ of mt)l(_*(84-p),210-p*24,-7,16,13,79,p%2?i:2257268)}for(let p of mt)v([p*84,207,31],[p*76,111,31],3,gt);let y=(p,_)=>[_*Math.cos(p),159+_*Math.sin(p)];for(let p=0;p<20;p++){let _=lt*p/20,M=(E,w,T)=>c([y(_-.14,63),y(_+.14,63),y(_+.09,83),y(_+.035,E)],w,10,T,H);M(p%2?106:118,66,11889707),M(p%2?99:111,74,s);let[b,S]=y(_,71);h(b,S,80,6,Fi)}for(let p=0;p<3;p++)h(0,188+12*p,77,8,gt)}else if(t===5){for(let y of mt){for(let p=0;p<5;p++)l(y*(34+p*16),222+Math.sin(p*.78)*35,5,56-p*7,37-p*3,108-p*17,(y>0?p%2:!(p%2))?mr:ql);v([y*99,226,15],[y*102,195,16],3,gt),e.drum(y*102,182,16,12,19,gt,10,9,H),o(y*102,184,18,27,5,25,Fi,H);for(let[p,_]of[[29,195],[52,136],[26,116]])c([[p*y-13,_],[p*y,_+18],[p*y+13,_],[p*y,_-18]],78,6,ql)}l(0,216,15,54,61,104,2499648),h(0,195,79,14,gt),o(0,218,66,92,8,15,s,H)}else if(t===6){for(let y of mt){for(let p=0;p<5;p++){let _=y*(29+12*p),M=185+10*p;c([[_-13,M-28],[_+13,M-28],[_+y*17,M+23]],70-p,13,p%2?Oi:n,H),v([_,M-16,78-p],[_+y*9,M+10,78-p],2,9280689)}for(let p=0;p<4;p++)for(let _=0;_<2;_++){let M=y*(22+14*p),b=142-_*20+p*2;c([[M-11,b],[M+11,b],[M,b-24]],82-p-_*2,12,_%2?Oi:n,H)}o(37*y,158,78,44,19,9,yt),o(59*y,166,76,16,17,9,yt),l(79*y,183,-9,23,104,88,a)}c([[-19,166],[19,166],[0,100]],91,26,10267322,H),c([[-7,158],[7,158],[0,112]],107,8,mr,H)}else{for(let y of mt){for(let p=0;p<4;p++){let _=y*(19+p*13);o(_,188+Math.sin(p*1.1)*11,75,14,8,5,s,H),o(y*(19+p*9),107+p*3,74,10,6,4,gt,H)}v([y*12,140,80],[y*13,174,80],3,s),v([y*50,188,76],[y*59,153,75],3,s),h(y*11,179,77,8,gt)}for(let[y,p,_]of[[-61,213,34],[-78,173,19],[-34,234,19]]){for(let M=0;M<6;M++){let b=lt*M/6;l(y+Math.cos(b)*_*.56,p+Math.sin(b)*_*.54,62+M,_,_*.84,_,M%2?dd:13382468)}l(y,p,89,_,_,21,7805234),h(y,p+2,104,_*.28,16738400)}h(0,192,83,12,dd)}})}function FM(e,t,r,i){let{b:n,step:a,panel:s,gem:o}=ua(e),l=(d,f,x=2.6)=>e.beam(d,f,x,i,5,H);function c(d,f){let x,v;d.forEach(([m,g,u,y],p)=>{let _=d[p-1]||d[p],M=d[p+1]||d[p],b=Math.atan2(M[1]-_[1],M[0]-_[0]),S=Math.sin(b)*y,E=Math.cos(b)*y,w=t?y:y*.45,T=[m,g,u+w],C=y?[[m-S,g+E,u],T,[m+S,g-E,u],[m,g,u-w]]:[T];x&&(e.loft(x,C,f,H),t||l(v,T,y?2.2:1.5)),x=C,v=T})}let h=t?15067629:16770743;a(0,165,54,132,98,37,r,H,14),a(0,116,59,96,35,37,h),a(0,100,59,69,13,32,h);for(let d of mt){let f=(x,v,m)=>s(x.map(([g,u])=>[d*g,u]),v,7,m,H);for(let x=0;x<3;x++){let v=d*(59-18*x),m=197+x*8;a(v,m,-55-x*8,46,39,45,t?1189965:ql),n(v,m+8,-78-x*8,21,5,4,t?2442361:4793395)}if(l([d*64,172,-66],[0,141,-90],3),f([[4,146],[15,174],[67,186],[59,155],[33,143]],78,i),f([[10,150],[19,168],[60,178],[54,157],[31,148]],83,yt),f([[10,143],[54,144],[51,126],[27,108]],77,r),l([13*d,140,82],[31*d,110,82]),l([11*d,182,77],[58*d,199,70]),l([27*d,187,76],[43*d,202,76],2),l([44*d,202,76],[52*d,202,76],2),o(d*54,191,76,4,i),o(49*d,136,83,5,i),t){let x=(...v)=>c(v.map(([m,g,u,y])=>[m*d,g,u,y]),i);x([36,199,48,10],[58,226,45,10],[89,232,37,9],[108,245,28,7],[112,262,18,4],[106,271,13,0]),x([56,225,45,7],[47,244,47,5],[52,260,47,0]),x([81,229,39,8],[72,250,32,6],[82,271,22,0]),x([100,239,30,5],[95,255,26,0]),f([[51,195],[85,201],[93,220],[62,214]],49,i),f([[61,199],[81,205],[87,215],[67,210]],54,r),l([d*8,174,86],[d*18,137,96])}else{for(let x=0;x<3;x++){let v=140+x*23;c([[d*53,v,62,10],[d*76,v+6,51,13],[d*(91+x*4),v+26,36,0]],x===1?dd:r)}o(d*73,101,49,12,i),o(d*73,101,53,8,15214383)}}if(t)a(0,147,79,19,70,21,h,H),a(0,124,89,51,33,38,h,H),a(0,134,108,31,15,17,yt),n(-5,138,117,11,3,2,6648207),n(0,118,109,4,14,6,yt),n(0,111,108,38,4,6,yt),o(0,197,90,17,i),o(0,197,95,13,567551,Oi);else{c([[-9,193,55,9],[-27,222,54,22],[-58,244,38,20],[-93,246,20,11],[-115,229,4,0]],r),c([[12,196,59,13],[48,219,38,21],[72,246,27,12],[75,266,15,0]],14695208),c([[0,200,62,12],[11,231,52,24],[-2,256,34,15],[-41,270,19,0]],r);for(let d=0;d<3;d++)l([-34-14*d,225+9*d,60-d*9],[-52-14*d,218+8*d,46-d*8],1.9),l([7,218+13*d,70-8*d],[-11,228+12*d,59-8*d],1.9);e.loft([[-12,173,77],[12,173,77],[20,136,78],[-20,136,78]],[[0,124,109]],i,H),n(0,112,79,27,7,8,gt,H),o(0,197,81,20,i),o(0,197,88,14,16745493)}}var Hi={chief:[0,"深蓝制服、金肩章，银色的额发向一侧梳起。",2635610,1120300,5400718,2696503,16168322],officer:[1,"卷起衬衫袖口，黑背带之间垂着一枚金徽。",15590089,2828858,11836293,2169896,14525296],boss:[2,"金边墨镜、短须与敞开的酒红衬衫。",3679535,1775400,7222336,2958386,13865317],insider:[3,"齐耳黑发、金耳坠和一片绯红的高领。",2170673,1381670,4605013,1578280,16758670],double:[4,"一半金边墨镜，一半银色额发。",2564921,1250085,6501443,2892597,14389604]},c0=10362935,zM=13948638,OM=16771479,fd=2703457;function u0(e,t){let[,,r,i,n,a,s]=Hi[t],{b:o,step:l,panel:c,gem:h,suit:d,hoop:f}=ua(e),x=t==="officer",v=t==="insider",m=t==="double",g=p=>t==="chief"||m&&p<0,u=p=>t==="boss"||m&&p>0,y=(p,_,M,b)=>e.beam(p,_,M,b,5,H);d({cloth:r,trim:n,lining:i,hand:s,accent:x?9859154:v?10188945:gt,shoes:yt});for(let p of mt){let _=p*65,M=g(p)?Hi.chief[4]:n,b=g(p)?fd:r,S=x?r:g(p)?mr:u(p)?c0:7607595;if(o(p*13,50,41,26,65,16,S),c([[p*5,70],[p*18,48],[p*42,80],[p*9,94]],53,8,g(p)||x?mr:S),!x){o(p*30,23,42,36,91,11,b),c([[p*13,11],[p*47,57],[p*30,82],[p*9,49]],52,8,M),e.beam([p*13,11,57],[p*45,55,57],2,g(p)?Oi:v?7168628:10309972,4);for(let E=0;E<2;E++)o(p*21,5-E*16,50,6,6,5,g(p)?gt:7890544,H)}if(g(p)){l(_,73,0,41,12,52,fd);for(let E=0;E<3;E++)o(p*(49+10*E),79,4,5,5,47,gt,H);o(p*33,34,52,23,6,5,7637406),(p>0||m)&&(c([[p*21,53],[p*41,53],[p*39,39],[p*30,32],[p*22,39]],59,6,gt,H),h(p*31,45,64,6,OM)),o(p*29,-6,49,54,14,11,yt),o(p*4,-6,56,11,12,7,gt,H),o(p*6,36,51,12,67,4,yt);for(let E=0;E<2;E++)o(p*36,26,-35,4,82,6,fd)}u(p)&&(o(p*16,57,56,9,41,6,12399696),c([[0,47],[p*12,75],[p*10,85],[0,88]],59,6,s),p===1&&c([[21,32],[30,42],[44,34]],58,5,c0),o(p*28,31,-35,28,78,8,4793137)),x&&(o(p*35,32,48,13,108,9,2565169),o(p*34,13,54,16,10,4,8480333,H),o(p*35,12,56,10,4,4,yt),o(p*33,30,-37,16,102,7,3746105),e.beam([p*42,74,-41],[0,6,-47],6,3221553,4),y([p*30,81,56],[0,21,66],2.2,yt),e.joint(p<0?2:3,_,66,0,()=>{l(_,22,0,41,16,55,15919313),l(_,1,1,37,30,51,s),l(_,-14,1,34,15,41,s)})),v&&(l(p*60,65,-4,51,24,66,cs),e.beam([p*39,70,58],[p*52,75,33],3.4,9785426),o(p*33,30,-35,6,92,9,cs),e.beam([p*46,56,-40],[0,11,-43],3,5518664))}x&&(o(0,46,50,15,61,9,2565684),o(0,71,56,22,17,12,2696755),l(0,13,66,28,36,8,yt),h(0,15,73,13,gt,mr),l(0,-7,0,105,15,102,yt),o(0,-7,59,23,17,7,11176025,H)),v&&(l(0,80,0,99,23,82,8919090),e.beam([-36,58,62],[14,-15,60],2,8816796,4,H)),e.joint(1,0,97,0,()=>{l(0,153,3,139,117,113,s,0,12),l(0,102,15,103,19,85,s),l(0,190,-5,150,56,128,a),l(0,222,-14,119,28,96,a),l(0,143,-47,142,88,44,a);for(let p of mt){let _=p*69,M=g(p)&&m?Hi.chief[6]:s;if(m&&o(p*31,147,57,62,89,10,M),o(_,143,5,18,26,31,M),o(_,142,22,13,12,8,12746860),o(p*63,174,28,24,46,66,a),o(p*55,169,56,14,27,19,a),o(p*29,145,65,21,23,6,yt),o(p*30,141,68,13,10,5,x?3363419:6304066),o(p*25,149,71,7,7,4,mr,Qe),o(p*28,164,65,29,5,6,a),o(p*41,128,65,12,5,5,14846056),o(p*6,114,65,12,5,6,g(p)||v?10559802:8536884),(g(p)||v)&&(o(p*40,149,69,10,6,5,a),o(p*42,152,70,7,5,4,a),o(_,127,24,12,10,8,gt,H),h(_,116,29,7,gt)),g(p)&&(l(_,169,-8,25,85,87,3157056),o(p*64,167,44,13,52,18,8749972),o(p*55,174,55,12,32,22,zM),p<0))for(let b=0;b<6;b++){let S=-60+b*12;o(S,182+Math.sin(.4*b)*31,66,14,26,19,10920364),o(S,174+Math.sin(.4*b)*32,74,14,11,11,16314076),o(S,196+Math.sin(.4*b)*28,49,15,16,37,13618385)}if(u(p)){l(p*63,178,0,27,41,111,7762051),o(p*55,174,56,14,26,14,12235690),o(p*29,151,80,55,34,16,857123),o(p*29,147,88,47,24,5,3153199,Yt),o(p*29,167,87,57,4,5,gt,H),o(p*27,133,87,44,3,4,gt,H),o(p*57,151,87,4,31,4,12287825,H),o(p*68,152,46,7,7,81,gt,H);for(let b=0;b<3;b++)o(p*(40-b*6),155-b*3,92,7,4,4,11043965);for(let b=0;b<4;b++)o(p*(30-b*7),106-b*3,61,12,12,15,a);o(p*14,119,67,27,8,7,a),o(p*22,115,67,12,7,7,a),o(p*12,191,57,46,27,21,a),o(p*9,144,68,19,7,8,yt)}v&&(l(p*70,148,0,26,111,129,a),o(p*65,106,13,36,24,112,a),o(p*60,151,63,21,81,18,a),o(p*52,125,68,8,41,11,4665412),o(p*77,162,54,7,94,26,p<0?12071241:3420227),f(p*60,121,78,9,2,gt,9))}if((t==="chief"||m)&&(l(-19,168,-72,80,73,53,a),l(-19,168,-99,62,51,16,4405063),o(-19,165,-106,70,6,9,gt,H),l(-13,227,-1,81,27,106,a),h(-16,165,-114,10,Oi)),t==="boss"||m){let p=m?0:-2;for(let _=p;_<3;_++)l(_*23,216-_*4,21,31,28,82,a),o(_*23,206-_*4,64,26,8,9,5914181);if(o(0,154,86,18,5,8,gt,H),m)for(let _=0;_<5;_++)o(0,116+_*24,94,4,11,5,gt,H)}if(x){for(let p=0;p<7;p++){let _=-62+p*20,M=204+14*Math.sin(p*.96);l(_,M,39,27,63,62,a),o(_+4,M-23,70+p*.2,21,28,10,2828601),o(_-6,M+21,65,20,7,13,cs),o(_,M-39,68,9,15,7,a)}l(-13,233,14,91,26,97,a),l(-29,244,28,61,21,69,2893104),o(39,195,63,28,6,7,6505290);for(let p of mt)for(let _=0;_<3;_++)l(p*(69+_*3),202-_*21,-8-_*10,21,25,75,a)}if(v){l(0,151,-48,164,114,63,a),l(0,99,-51,168,27,60,a),o(0,192,60,115,42,18,a);for(let p=0;p<6;p++)o(-49+p*19,176+Math.sin(p*1.6)*6,67,17,26,12,a);o(-39,199,69,10,30,9,9318472),o(-16,206,67,31,6,8,6175049),o(0,115,67,24,7,5,12262460),o(-78,162,-27,14,86,86,5709880)}})}function md(e,t,r=0){if(e==="cipher")return Object.hasOwn(Hi,t.roleKey)?t.roleKey:void 0;if(e==="avalon")return jl[t.role]?.key}var Yl=[...hd.map((e,t)=>"guest"+t),...Object.keys(si),...Object.keys(Hi),...ha.map((e,t)=>"mask"+t)],HM=new Set(Yl),pd=new Map;function Kl(e){if(!HM.has(e))return null;if(!pd.has(e)){let t=ls(e,r=>{si[e]?a0(r,e):e.startsWith("guest")?o0(r,Number(e.slice(5))):e.startsWith("mask")?l0(r,Number(e.slice(4))):u0(r,e)});pd.set(e,t)}return pd.get(e)}function h0(e){return si[e]?[.29,.102]:e==="mask2"?[-.65,.12]:e==="mask3"||e==="mask4"?[-.16,.09]:e==="mask8"||e==="mask9"?[-.31,.11]:e==="guest5"?[-.54,.12]:e==="double"?[.08,.14]:e==="chief"||e==="insider"?[.21,.12]:[.29,.145]}var Mi=["赤狐","墨猫","雪鸮","灰狼","白兔","夜鸦","棕熊","浣熊","白虎","雄狮"],d0=["新月","金狮","长喙","翠蝶","曜日","丑角","银鸮","蔷薇","霜鹿","朱羽"],oi=[...Mi,...d0],xo=e=>Number.isInteger(e)&&e>=0&&e<oi.length;function cr(e){let t=xo(e)?e:0,r=t>=Mi.length,i=r?t-Mi.length:t,n=r&&i>=8,a=n?i-8:i,s=n?2:r?4:5;return{i:t,masked:r,duo:n,index:i,name:oi[t],model:(r?"mask":"guest")+i,chapter:r?2:0,x:a%s*100,y:Math.floor(a/s)*(r?133.333333:100),photo:n?"cast-venice-duo.webp":r?"cast-venice.jpg":"guests.jpg"}}function us(e,t){return!Number.isInteger(t)||t<0?-1:e===0&&t<Mi.length?t:e===2&&t<d0.length?Mi.length+t:-1}var Pt=Math.PI,Tt=2*Pt,wt=(e=0,t=0,r=0)=>new X(e,t,r),Kt=(e,t=0,r=1)=>Math.min(r,Math.max(t,e)),Mt=(e,t,r)=>e+(t-e)*r;function $e(e){return e=Kt(e),e*e*(3-2*e)}function tr(e){let t=e;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Dt(e,t){return new Ve(e).multiplyScalar(t)}var f0=new uo,BM=new Hm(1,0),gd=new Map,p0=wt(0,1,0);function m0(e,t){return gd.has(e)||gd.set(e,t()),gd.get(e)}var g0=new kt,_o=wt(),VM=wt(),Jl=new _i,Vn=new Ve,GM=new ki,ds=new fo({vertexColors:!0,flatShading:!0,side:lr});ds.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vPatina;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPatina=position;`),e.fragmentShader=`varying vec3 vPatina;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 cells=floor(vPatina*12.0);
    float grain=fract(52.982*fract(dot(cells,vec3(.06711056,.00583715,.0281994))));
    vec3 grainCoarse=floor(vPatina*3.);
    float mottle=fract(50.12*fract(dot(grainCoarse,vec3(.01236,.074821,.036746))));
    diffuseColor.rgb*=.93+grain*.082+mottle*.066;
  `)};var yd=new dn({vertexColors:!0,side:lr});function Gn(e){if(!e.isMesh||e.material.map||e.material.isShaderMaterial)return;let t=e.material;(t===ds||t===yd)&&(e.material=t.clone(),e.material.onBeforeCompile=t.onBeforeCompile,t=e.material),e.userData.beamBlocker=!0,e.renderOrder=3,t.transparent=!0,t.blending=0,t.depthTest=t.depthWrite=t.forceSinglePass=!0}function Ql(e,t,r,i=.84){let n=new xr({transparent:!0,depthTest:!1,depthWrite:!1,side:lr,uniforms:{power:{value:r},radii:{value:new at(e,t)},fadeStart:{value:i},direct:{value:0}},vertexShader:`uniform vec2 radii;varying vec3 span;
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
    }`});n.forceSinglePass=!0;let a=new Ft(new bi(2,1),n);return a.userData.harbour=!0,a.renderOrder=6,a.onBeforeRender=s=>{n.uniforms.direct.value=s.getRenderTarget()?0:1},a}function vt(e){let t=[[],[]],r=[[],[]];function i(f,x,v,m,g,u,y){t[f].push(x,v,m),r[f].push(g,u,y)}function n(f,x,v,m,g,u,y,p,_=0,M=!1){let b=+!!M,S=f.attributes.position,E=f.index,w=E?E.count:S.count;typeof _=="number"?Jl.setFromAxisAngle(p0,_):_?.isQuaternion?Jl.copy(_):Jl.setFromEuler(GM.set(..._)),g0.compose(_o.set(x,v,m),Jl,VM.set(g,u,y)),Vn.set(p);for(let T=0;T<w;T++)_o.fromBufferAttribute(S,E?E.getX(T):T).applyMatrix4(g0),i(b,_o.x,_o.y,_o.z,Vn.r,Vn.g,Vn.b)}function a(f,x,v=!1){Vn.set(x);for(let m=2;m<f.length;m++)for(let g of[f[0],f[m-1],f[m]])i(+v,...g,Vn.r,Vn.g,Vn.b)}function s(f,x,v,m,g,u,y,p=0,_=!1){n(f0,f,x+g*.5,v,m,g,u,y,p,_)}function o(f,x,v,m,g,u,y=12,p=m,_=!1,M=0){let b=p/m,S=m0("d"+y+"_"+b,()=>new id(b,1,1,y));n(S,f,x+g/2,v,m,g,m,u,M,_)}function l(f,x,v,m,g,u,y,p=0){n(BM,f,x,v,m,g,u,y,[.13+Math.sin(p*2)*.32,p,.14])}function c(f,x,v,m,g=!1,u=!1){let y=wt(...f),p=wt(...x),_=p.clone().sub(y),M=_.length();if(M<1e-4)return;let b=y.lerp(p,.5),S=new _i().setFromUnitVectors(p0,_.normalize()),E=u?f0:m0("beam",()=>new id(1,1,1,6));n(E,b.x,b.y,b.z,v,M,v,m,S,g)}function h(f,x,v,m,g,u,y,p,_,M=0){let b=Math.sin(M),S=Math.cos(M);function E(C,R,A){return[[-C,-R],[C,-R],[C,R],[-C,R]].map(([L,U])=>[f+.5*(L*S+U*b),A,v+.5*(U*S-L*b)])}let w=E(m,u,x),T=E(y,p,x+g);for(let C=0;C<4;C++){let R=(C+1)%4;a([w[R],w[C],T[C],T[R]],_)}a(T.slice().reverse(),_)}function d(f=!0){for(let x=0;x<2;x++){if(!t[x].length)continue;let v=new er;v.setAttribute("position",new Ht(t[x],3)),v.setAttribute("color",new Ht(r[x],3)),v.computeVertexNormals();let m=new Ft(v,x?yd:ds);m.castShadow=f&&x===0,m.receiveShadow=x===0,e.add(m),t[x].length=r[x].length=0}}return{block:s,drum:o,beam:c,roof:h,stone:l,tri:a,geom:n,flush:d}}function et(e,t=0,r=0,i=0){let n=new Za;return e.add(n),n.position.set(t,r,i),n}var vd=new Map;function ec(e,t,r=1,i=!1){let n=cr(t).model,a=et(e),s=et(a),o=.00558;if(!vd.has(n)){let x=Array.from({length:6},()=>({p:[],colors:[],origin:null}));for(let v of Kl(n).faces){if(v.center[1]<-78)continue;let m=v.bone?.[3]||(v.center[1]<-36?v.center[0]<0?4:5:0),g=x[m];g.origin||(g.origin=v.bone?.slice(0,3)||(m>=4?[m===4?-23:23,-27,0]:[0,0,0]));let u=new Ve().setRGB(...v.rgb.map(y=>y/255),or).multiplyScalar(1.2);for(let y=2;y<v.vertices.length;y++)for(let p of[v.vertices[0],v.vertices[y-1],v.vertices[y]])g.p.push(...p.map((_,M)=>(_-g.origin[M])*o)),g.colors.push(u.r,u.g,u.b)}vd.set(n,x.map(v=>{let m=new er;return m.setAttribute("position",new Ht(v.p,3)),m.setAttribute("color",new Ht(v.colors,3)),m.computeVertexNormals(),m.userData.player=!0,{g:m,origin:(v.origin||[0,0,0]).map(g=>g*o)}}))}let l=ds.clone(),c={value:1},h={value:i?1:0},d=new Et(0,1,0,0);l.userData.keyLight=d,l.onBeforeCompile=x=>{ds.onBeforeCompile(x),x.uniforms.matte=c,x.uniforms.harbourRim=h,x.uniforms.pawnLight={value:d},x.fragmentShader=`uniform vec4 pawnLight; uniform float harbourRim;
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
      #include <dithering_fragment>`)};let f=vd.get(n).map(({g:x,origin:v})=>{let m=new Ft(x,l);return m.position.set(...v),m.position.y+=.432,m.castShadow=m.receiveShadow=!0,s.add(m),m});return a.scale.setScalar(r),l.userData.matte=c,{root:a,body:s,fade:x=>{c.value=x},head:f[1],left:f[2],right:f[3],footA:f[4],footB:f[5]}}function _d(e=!1){let t=new Uint8Array(65536),r=e?[[0,1],[.48,.84],[.86,.26],[1,0]]:[[0,1],[.13,.76],[.38,.21],[.74,.043],[1,0]];for(let n=0;n<128;n++)for(let a=0;a<128;a++){let s=Math.min(1,Math.hypot(a-63.5,n-63.5)/64),o=(a+128*n)*4,l=Math.max(1,r.findIndex(d=>d[0]>=s)),c=r[l-1],h=r[l];t[o]=t[o+1]=t[o+2]=255,t[o+3]=Math.round(255*Mt(c[1],h[1],(s-c[0])/(h[0]-c[0])))}let i=new Nm(t,128,128);return i.magFilter=i.minFilter=ai,i.needsUpdate=!0,i}var hs,xd,v0=new bi;function Vt(e,t,r,i,n,a,s=.6){hs||(hs=_d());let o=new km(new td({map:hs,color:a,transparent:!0,blending:Di,depthWrite:!1,opacity:s,fog:!1}));return o.position.set(t,r,i),o.scale.set(n,n,1),e.add(o),o}function rr(e,t,r,i,n,a,s,o=.54,l=!1){hs||(hs=_d()),xd||(xd=_d(!0));let c=new dn({map:l?xd:hs,color:s,transparent:!0,blending:l?Pi:Di,depthWrite:!1,opacity:o}),h=new Ft(v0,c);return h.rotation.x=-Pt/2,h.scale.set(n,a,1),h.position.set(t,r,i),e.add(h),h}function $n(e,t,r,i,n,a=.6,s=16761968,o=!0,l=!1){let c=a;o&&(t.drum(r,i,n,.18*c,.18*c,3747640,6,.13*c),t.drum(r,i+.16*c,n,.064*c,1.16*c,4665913,6),i+=c*1.27),t.block(r,i,n,c*.3,.09*c,c*.3,4992032),t.block(r,i+.09*c,n,c*.22,.36*c,c*.22,s,0,!0);for(let d of[-1,1])t.block(r+.12*c*d,i+.04*c,n+.09*c,.025*c,.41*c,.03*c,6829354);return t.roof(r,i+.45*c,n,.39*c,.18*c,.39*c,.09*c,.09*c,11037490),t.drum(r,i+.59*c,n,.031*c,.09*c,16760158,6),Vt(e,r,i+(l?.27:.24)*c,n+(l?0:.14*c),2.3*c,s,.84)}function fs(e,t,r,i,n=-.63,a=-11,s=!1,o=!1){let l=o,c=l?125:70,h=new bi(110,c,8,14);h.rotateX(-Pt*.5);let d={time:{value:0},storm:{value:s?1:0},deep:{value:l?1:0},poolMoon:{value:new Et},flash:{value:0},dark:{value:new Ve(t)},foam:{value:new Ve(r)},spec:{value:new Ve(i)}},f=new xr({transparent:!0,depthWrite:!0,uniforms:d,vertexShader:`
    varying vec3 pt;
    void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}
  `,fragmentShader:`
    varying vec3 pt;uniform float time,storm,flash,deep;uniform vec3 dark,foam,spec;
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    ${e0}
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
  `}),x=new Ft(h,f);return x.position.set(0,n,l?-4.2:a+35),x.renderOrder=-1,e.add(x),(v,m=0,g=null)=>{d.time.value=v,d.flash.value=m;let u=l&&g?Qm(g.eye,g.w,g.h,g.header,n,g.shot):null;d.poolMoon.value.set(u?.x||0,u?.z||0,u?.r||1,u?.energy||0)}}function yo(e,t,r,i,n,a=.9,s=.42,o=1){let l=new bi(a,s,9,3);l.translate(a*.5,-s*.5,0);let c=new Ft(l,new fo({color:n,side:lr}));e.add(c),c.position.set(t,r,i),c.scale.x=o;let h=l.attributes.position,d=h.array.slice();return f=>{for(let x=0;x<h.count;x++){let v=d[x*3],m=v/a;h.setY(x,d[x*3+1]+m*.063*Math.sin(4*m+f*1.85)),h.setZ(x,.128*m*Math.cos(6*m+f*2.32+v+i))}h.needsUpdate=!0}}function ps(e,t,r,i,n,a,s,o,l=15){for(let c=0;c<l;c++){let h=c*Pt/l,d=(c+1)*Pt/l,f=(g,u,y)=>[t+Math.cos(g)*u,r+Math.sin(g)*u,i+y*s/2],x=f(d,n+a,1),v=f(h,n+a,1),m=Dt(o,.84+c*17%5*.047);e.tri([f(h,n,1),v,x,f(d,n,1)],m),e.tri([f(h,n,-1),f(h,n,1),f(d,n,1),f(d,n,-1)],m),e.tri([v,f(h,n+a,-1),f(d,n+a,-1),x],m)}}function ms(e){e.traverse(t=>{!t.isMesh&&!t.isSprite&&!t.isLineSegments||(!t.isSprite&&t.geometry!==v0&&!t.geometry.userData.player&&t.geometry.dispose(),t.material!==ds&&t.material!==yd&&t.material.dispose())}),e.removeFromParent()}function bd(){let e=null;return function(r,i,n,a,s,o){if(i&&n){(!e||e.target!==n||e.exit!=null)&&(e={target:n,start:r,power:0});let l=r-e.start,c=s?1.92:3.03,h=s?.11:.34,d=a?1:$e((l-h)/.47),f=a?1:$e((l-h*.45)/.38)*(1-$e((l-c)/.73));e.power=f,e.front=d,e.height=o}else e&&(e.exit==null&&(e.exit=r,e.strength=e.power),e.power=e.strength*(1-$e((r-e.exit)/.31)),e.power<.001&&(e=null));return!e||e.power<=0?null:{point:e.target,power:e.power,front:e.front,fixed:s,height:e.height}}}var x0=`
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
`;function $M(e,t,r,i){let n=t.point.clone().project(e),a=t.point.clone().add(wt(0,t.height||2.15,0)).project(e),s=(n.x+1)*r/2,o=(1-n.y)*i/2,l=(a.x-n.x)*r*.5,c=Math.max(8,(a.y-n.y)*i*.5),h=Math.max(6,c*.54),d=t.fixed?Math.max(0,o-h*3.8):0,f=d+(o-d)*t.front;return{x:s,y:o,r:h,origin:d,height:f,topX:s+l*(o-d)/c,frontX:s+l*(o-f)/c,midX:s+l*.5,midY:o-c*.5}}function _0(e,t,r,i,n,a){if(!r?.power)return;let{x:s,y:o,r:l,origin:c,height:h,topX:d,frontX:f,midX:x,midY:v}=$M(t,r,i,n),m=r.power;e.save(),e.setTransform(1,0,0,1,0,0),e.scale(1,1.22);let g=e.createRadialGradient(x,v/1.22,l*.31,x,v/1.22,l*1.43);g.addColorStop(0,"rgba(20,22,37,0)"),g.addColorStop(.5,"rgba(20,22,37,.09)"),g.addColorStop(1,"rgba(3,8,24,.69)"),e.globalAlpha=m,e.fillStyle=g,e.fillRect(0,0,i,n/1.22),e.setTransform(1,0,0,1,0,0),a?.();let u=e.createLinearGradient(0,c,0,Math.max(c+1,h));u.addColorStop(0,r.fixed?"rgba(255,242,201,0)":"rgba(255,242,201,.43)"),r.fixed&&u.addColorStop(.42,"rgba(255,242,201,.17)"),u.addColorStop(1,"rgba(255,224,159,.024)"),e.globalAlpha=m,e.fillStyle=u,e.beginPath();let y=(.17+.73*r.front)*l;e.moveTo(d-.17*l,c),e.lineTo(d+.17*l,c),e.lineTo(f+y,h),e.lineTo(f-y,h),e.closePath(),e.fill(),e.globalAlpha=m*(r.fixed?1:r.front),e.beginPath(),e.ellipse(s,o,l,.31*l,0,0,2*Math.PI),e.fillStyle="rgba(255,221,142,.31)",e.fill(),e.restore()}function y0(e){let t=new Fl(2,2,cn),r=new un(2,2,{depthTexture:t,depthBuffer:!0});r.texture.colorSpace=or;let i=new ns,n=new Hn(-1,1,1,-1,0,1),a={shaft:{value:new Et},worldFromClip:{value:new kt},fixedSpot:{value:0},groundY:{value:0},depthTerms:{value:new Et},tex:{value:r.texture},depth:{value:t},metre:{value:new at(.05,.05)},flash:{value:0},shade:{value:0},phase:{value:0},focusAmount:{value:0},sun:{value:new at(.78,.9)}},s=new xr({depthWrite:!1,depthTest:!1,uniforms:a,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tex,depth;uniform vec4 depthTerms;varying vec2 v;uniform vec2 metre,sun;uniform float shade,phase,focusAmount,flash;
    ${x0}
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
    }`}),o=new Ft(new bi(2,2),s);o.frustumCulled=!1,i.add(o);function l(c,h,d,f,x,v,m=0){a.flash.value=m,a.focusAmount.value=v||0,x?(a.fixedSpot.value=x.fixed?1:0,a.groundY.value=x.point.y,a.worldFromClip.value.multiplyMatrices(h.matrixWorld,h.projectionMatrixInverse),a.shaft.value.set(x.point.x,x.point.z,x.power,x.front)):a.shaft.value.set(0,0,0,0);let g=e.domElement;(g.width!==r.width||g.height!==r.height)&&r.setSize(g.width,g.height);let u=h.projectionMatrix.elements;a.depthTerms.value.set(u[10],u[14],u[11],u[15]),a.metre.value.set(h.zoom/(h.right-h.left),h.zoom/(h.top-h.bottom)),a.shade.value=d,a.phase.value=f,a.sun.value.set(d===0?.26:.65,.86),e.setRenderTarget(r),e.render(c,h),e.setRenderTarget(null),e.render(i,n)}return l.dispose=()=>{r.dispose(),s.dispose(),o.geometry.dispose()},l}var pn=e=>Math.max(0,Math.min(1,e)),Md=Uint8Array.from({length:1025},(e,t)=>Math.round(255*Math.pow(t/1024,1/2.23))),WM=Uint8Array.of(0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21);function jM(e){let{userData:t,opacity:r}=e.material;if(t.atlasFade)return Math.round(64*pn(r));let i=t.matte?.value;if(i<1){for(let n=e;n;n=n.parent)if(n.userData.traveller)return Math.round(64*pn(i))}return 64}function Sd(e,t,r){return 255<<24|Md[Math.floor(1024*pn(r))]<<16|Md[Math.floor(1024*pn(t))]<<8|Md[Math.floor(1024*pn(e))]}var qM=[["#232542","#ce8a74","#234655"],["#071d36","#24696e","#052e42"],["#050b1c","#15304f","#193955"]];function b0(e){let t=e.getContext("2d",{alpha:!1,willReadFrequently:!0}),r,i,n,a,s,o,l,c,h,d=new kt,f=new kt,x=new ho,v=new pt,m=new X,g=new X,u=new X,y=1,p,_,M={domElement:e,shadowMap:{},setClearColor(){},setPixelRatio(I){y=I},setSize(I,O){let V=Math.min(y,847/Math.max(I,O),Math.sqrt(34e4/(I*O)));r=Math.max(1,Math.round(I*V)),i=Math.max(1,Math.round(O*V)),e.width!==r&&(e.width=r),e.height!==i&&(e.height=i),n=new Float32Array(r*i),o=new Uint8Array(r*i),p=null}},b=new Float32Array(9),S=[];function E(I,O,V,W=64){let Q=I[0],be=I[1],me=I[3],$=I[4],ie=I[6],ce=I[7],de=Math.max(0,Math.ceil(Math.min(Q,me,ie))),Y=Math.min(r-1,Math.floor(Math.max(Q,me,ie))),ee=Math.max(0,Math.ceil(Math.min(be,$,ce))),ae=Math.min(i-1,Math.floor(Math.max(be,$,ce)));if(de>Y||ee>ae)return;let N=me-Q,se=$-be,pe=ie-Q,Te=ce-be,fe=N*Te-se*pe;if(Math.abs(fe)<.005)return;let Ge=Te/fe,we=-pe/fe,Ae=-se/fe,nt=N/fe,Ie=I[2],Ze=I[5]-Ie,B=I[8]-Ie;for(let D=ee;D<=ae;D++){let Z=(de-Q)*Ge+(D-be)*we,re=(de-Q)*Ae+(D-be)*nt,oe=D*r+de;if(W===64){for(let le=de;le<=Y;le++,Z+=Ge,re+=Ae,oe++){if(Z<-2e-4||re<-2e-4||Z+re>1.0002)continue;let Se=Ie+Z*Ze+re*B;Se>n[oe]||Se<-1||(n[oe]=Se,a[oe]=O,o[oe]=V)}continue}for(let le=de;le<=Y;le++,Z+=Ge,re+=Ae,oe++){if(WM[(D&7)*8+(le&7)]>=W||Z<-2e-4||re<-2e-4||Z+re>1.0002)continue;let Se=Ie+Z*Ze+re*B;Se>n[oe]||Se<-1||(n[oe]=Se,a[oe]=O,o[oe]=V)}}}function w(I,O){let V=I.material,W=I.geometry,Q=V.uniforms;if(!V.visible||V.opacity===0||I.isSprite||Q?.slope||Q?.power||V.map||I.frustumCulled&&!x.intersectsObject(I))return;let be=Q?.foam;be&&(l=Q?.poolMoon?.value,c=Q.solar?.value);let me=W.attributes.position.array,$=W.attributes.normal?.array,ie=W.attributes.color?.array,ce=I.userData.beamBlocker||W.userData.player;if(!ie&&!be&&!(ce&&V.color))return;let de=be?64:jM(I);if(!de)return;let Y=v.getNormalMatrix(I.matrixWorld).elements,ee=f.multiplyMatrices(d,I.matrixWorld).elements,ae=W.index?.array,N=Math.min(W.drawRange.count,ae?ae.length:me.length/3),se=V.isMeshBasicMaterial;for(let pe=0;pe<N;pe+=3){let Te=ae?ae[pe]*3:pe*3,fe=!0;for(let ze=0;ze<3;ze++){let _e=ae?ae[pe+ze]*3:Te+ze*3,ke=me[_e],We=me[_e+1],je=me[_e+2],Re=ke*ee[3]+We*ee[7]+je*ee[11]+ee[15];if(Re<.015){fe=!1;break}b[ze*3]=(1+(ee[0]*ke+ee[4]*We+ee[8]*je+ee[12])/Re)*r*.5,b[ze*3+1]=(1-(ee[1]*ke+ee[5]*We+ee[9]*je+ee[13])/Re)*i*.5,b[ze*3+2]=(ee[2]*ke+ee[6]*We+ee[10]*je+ee[14])/Re}if(!fe)continue;if(be){E(b,O===0?4285026585:O===1?4283646227:4282855964,1);continue}if(b[0]<0&&b[3]<0&&b[6]<0||b[0]>r&&b[3]>r&&b[6]>r)continue;let Ge=$[Te],we=$[Te+1],Ae=$[Te+2],nt=Ge*Y[0]+we*Y[3]+Ae*Y[6],Ie=Ge*Y[1]+we*Y[4]+Ae*Y[7],Ze=Ge*Y[2]+we*Y[5]+Ae*Y[8],B=h,D=se?1:.485+.49*Math.max(0,(B?B.x*nt+B.y*Ie+B.z*Ze:-.55*nt+.77*Ie+.31*Ze)/Math.max(1e-4,Math.hypot(nt,Ie,Ze))),Z=V.color,re=ie?ie[Te]:Z.r,oe=ie?ie[Te+1]:Z.g,le=ie?ie[Te+2]:Z.b,Se=V.userData?.keyLight,ve=Se?.w?Se.w*Math.max(0,(Se.x*nt+Se.y*Ie+Se.z*Ze)/Math.max(1e-4,Math.hypot(nt,Ie,Ze))):0,De=Se?.w?.026*Se.w*(1-pn((re+oe+le)*.88)):0;E(b,Sd(re*D+.01+ve*(.084+re*.53)+De,oe*D+.012+ve*(.058+oe*.37)+De*.695,le*D+.026+ve*(.026+le*.16)+De*.31),ce?2:0,de)}}function T(I,O,V,W){let Q=W.color.getHex(),be=pn(W.opacity*.72),me=1-(Q>>16)/255,$=1-(Q>>8&255)/255,ie=1-(Q&255)/255,ce=Math.max(0,Math.floor(I-V)),de=Math.min(r,Math.ceil(I+V)),Y=V*.54,ee=Math.min(i,Math.ceil(O+Y));for(let ae=Math.max(0,Math.floor(O-Y));ae<ee;ae++){let N=(ae+.5-O)/Y;for(let se=ce,pe=ae*r+se;se<de;se++,pe++){if(o[pe]!==1)continue;let Te=(se+.5-I)/V,fe=Math.sqrt(Te*Te+N*N);if(fe>=1)continue;let Ge=be*(fe<.34?1-2*fe/(3*.34):(1-fe)/(3*.66)),we=a[pe];a[pe]=4278190080|Math.round((we&255)*(1-me*Ge))|Math.round((we>>8&255)*(1-$*Ge))<<8|Math.round((we>>16&255)*(1-ie*Ge))<<16}}}function C(I,O){if(!I.isSprite&&!I.material?.map||(I.getWorldPosition(u),g.copy(u).project(O),Math.abs(g.x)>1.05||Math.abs(g.y)>1.05||g.z>1||g.z<-1))return;let V=(g.x+1)*r/2,W=(1-g.y)*i/2,Q=I.material.opacity;if(Q<.016||I.isSprite&&g.z>n[Math.floor(W)*r+Math.floor(V)]+.009)return;let be=u.clone().add(m).project(O),$=Math.hypot(be.x-g.x,(be.y-g.y)*i/r)*r*.5*I.scale.x*.5;if($<.3||$>r)return;if(I.userData.waterShadow)return T(V,W,$,I.material);let ie=I.material.blending===Di,ce="#"+I.material.color.getHexString();t.save(),t.translate(V,W);let de=I.userData.deckClip;if(de){let ee=g.set(1,0,0).applyMatrix4(I.matrixWorld).project(O),ae=(ee.x+1)*r/2-V,N=(1-ee.y)*i/2-W,se=g.set(0,1,0).applyMatrix4(I.matrixWorld).project(O),pe=(se.x+1)*r/2-V,Te=(1-se.y)*i/2-W;if(Math.abs(ae*Te-N*pe)<.1){t.restore();return}t.transform(ae/(2*$),N/(2*$),pe/(2*$),Te/(2*$),0,0),t.beginPath(),t.rect(de.left*2*$,de.low*2*$,(de.right-de.left)*2*$,(de.high-de.low)*2*$),t.clip()}else t.scale(1,I.isSprite?1:.54);t.globalCompositeOperation=ie?"lighter":"multiply",t.globalAlpha=pn(Q*(ie?.38:.72));let Y=t.createRadialGradient(0,0,0,0,0,$);Y.addColorStop(0,ce),Y.addColorStop(.34,ce+"55"),Y.addColorStop(1,ce+"00"),t.fillStyle=Y,t.fillRect(-$,-$,$*2,$*2),t.restore()}function R(I,O,V=!1){let W=(ae,N)=>{let se=g.set(ae,-.54,N).applyMatrix4(d);return{x:(se.x+1)*r/2,y:(1-se.y)*i/2}};if(!O||O.w<.03)return;let Q=W(O.x,O.y),be=W(O.x+O.z,O.y),me=W(O.x,O.y+O.z/.81),$=be.x-Q.x,ie=be.y-Q.y,ce=me.x-Q.x,de=me.y-Q.y,Y=$*de-ie*ce;if(Math.abs(Y)<1)return;let ee=Math.ceil(Math.max(Math.hypot($,ie),Math.hypot(ce,de))*1.5);for(let ae=Math.max(0,Math.floor(Q.y-ee));ae<Math.min(i,Q.y+ee);ae++){let N=.093*Math.sin(ae*.65+1.65*I);for(let se=Math.max(0,Math.floor(Q.x-ee));se<Math.min(r,Q.x+ee);se++){let pe=ae*r+se;if(o[pe]!==1)continue;let Te=se-Q.x,fe=ae-Q.y,Ge=(Te*de-fe*ce)/Y+N,we=(fe*$-Te*ie)/Y;if(Ge*Ge+we*we<1){let Ae=(.59+.32*Math.sin(ae*1.75+I))*O.w;a[pe]=V?Sd(Ae,Ae*.92,Ae*.72):Sd(Ae*(.37+N-we*.092),Ae*(.62+.81*N),Ae*(.57+.53*N))}}}}function A(I){if(!I.isLineSegments||!I.material.opacity)return;let O=I.geometry.attributes.position,V=f.multiplyMatrices(d,I.matrixWorld).elements,W=O.count<200;t.save(),t.globalAlpha=I.material.opacity*(W?.86:.41),t.strokeStyle=W?"#deebff":"#85aadb",t.lineWidth=W?1.42:.84,t.beginPath();for(let Q=0;Q<O.count;Q+=W?2:4){let be=me=>{let $=O.getX(me),ie=O.getY(me),ce=O.getZ(me),de=$*V[3]+ie*V[7]+ce*V[11]+V[15];if(de<=0)return!1;let Y=(1+(V[0]*$+V[4]*ie+V[8]*ce+V[12])/de)*r*.5,ee=(1-(V[1]*$+V[5]*ie+V[9]*ce+V[13])/de)*i*.5;if(me===Q){if(Y<0||ee<0||Y>=r||ee>=i||($*V[2]+ie*V[6]+ce*V[10]+V[14])/de>n[Math.floor(ee)*r+Math.floor(Y)])return!1;t.moveTo(Y,ee)}else t.lineTo(Y,ee);return!0};be(Q)&&be(Q+1)}t.stroke(),t.restore()}function L(I){if(!I.userData.harbour)return;let{radii:O,power:V,fadeStart:W}=I.material.uniforms;if(V.value<.001)return;let Q=(pe,Te)=>{let fe=g.set(0,pe,0).applyMatrix4(I.matrixWorld),Ge=fe.clone().applyMatrix4(d),we=fe.addScaledVector(m,Te).applyMatrix4(d);return{x:(1+Ge.x)*r*.5,y:(1-Ge.y)*i*.5,r:Math.max(1,Math.abs(we.x-Ge.x)*r*.5)}},be=g.setFromMatrixColumn(I.matrixWorld,0).length(),me=Q(.5,O.value.x*be),$=Q(-.5,O.value.y*be),ie=$.x-me.x,ce=$.y-me.y,de=Math.hypot(ie,ce);if(de<2)return;let Y=-ce/de,ee=ie/de,ae=8,N=t.createLinearGradient(me.x,me.y,$.x,$.y),se=W.value;for(let pe of[0,.25,.5,.75,se,(se+1)*.5,1]){let Te=V.value*(.44+.56*(1-pe)*(1-pe))*(pe<=se?1:pe===1?0:.5);N.addColorStop(pe,"rgba(255,222,160,"+(1-Math.pow(1-pn(Te),1/ae))+")")}t.save(),t.globalAlpha=1,t.globalCompositeOperation="source-over",t.fillStyle=N;for(let pe=0;pe<ae;pe++){let Te=.5+.5*((pe+.5)/ae),fe=Y*Te,Ge=ee*Te;t.beginPath(),t.moveTo(me.x+fe*me.r,me.y+Ge*me.r),t.lineTo($.x+fe*$.r,$.y+Ge*$.r),t.lineTo($.x-fe*$.r,$.y-Ge*$.r),t.lineTo(me.x-fe*me.r,me.y-Ge*me.r),t.closePath(),t.fill()}t.restore()}function U(){let I=o.indexOf(2);if(!(I<0)){for(t.beginPath(),t.rect(0,0,r,i);I>=0;){let O=Math.floor(I/r),V=I+1;for(;V<(O+1)*r&&o[V]===2;)V++;t.rect(V-O*r,O,I-V,1),I=o.indexOf(2,V)}t.clip()}}function P(I,O,V,W,Q,be,me=0){if(!p||_!==V){let $=t.createLinearGradient(0,0,0,i);qM[V].forEach((ie,ce)=>$.addColorStop(ce*.445,ie)),t.fillStyle=$,t.fillRect(0,0,r,i),s=t.getImageData(0,0,r,i),a=new Uint32Array(s.data.buffer),p=a.slice(),_=V}a.set(p),n.fill(2),o.fill(0),I.updateMatrixWorld(!0),c=l=null,h=I.getObjectByProperty("isDirectionalLight",!0)?.position.clone().normalize(),d.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),x.setFromProjectionMatrix(d),m.setFromMatrixColumn(O.matrixWorld,0).normalize(),S.length=0,I.traverseVisible($=>{$.userData.waterShadow?S.push($):$.isMesh&&w($,V)});for(let $=1;$<i;$+=2){let ie=1.7*W+$*.411;for(let ce=Math.abs(Math.floor(Math.sin(ie)*34));ce<r;ce+=61){let de=$*r+ce;o[de]===1&&(a[de]=4287788368),o[de+1]===1&&(a[de+1]=4287788368)}}V===1&&R(W,l),c&&R(W,c,!0);for(let $ of S)C($,O);t.putImageData(s,0,0),t.save(),U(),I.traverseVisible($=>{($.isMesh||$.isSprite)&&!$.userData.waterShadow&&C($,O)}),V===2&&(I.traverseVisible(A),me>0&&(t.fillStyle="rgba(115,167,245,"+me*.29+")",t.fillRect(0,0,r,i))),t.restore(),(V===2||c)&&I.traverseVisible(L),_0(t,O,Q,r,i,U)}function z(...I){t.save();try{t.setTransform(1,0,0,1,0,0),P(...I)}finally{t.restore()}}return[M,z]}function da(e,t=""){if(!e?.seats||e.phase==="settlement")return[];let r=e.seats,i=e.duel,n=[];for(let a=0;a<r.length;a++){let s=r[a];if(s.out||!s.id)continue;let o=i?.from===s.id,l=o?i.to:s.markId;if(!l||l===s.id)continue;let c=r.findIndex(x=>x.id===l&&!x.out);if(c<0)continue;let h=t===s.id,d=t===l,f=o?tc(a+1,c+1):a+1+" 号指向 "+(c+1)+" 号";n.push({from:a+1,to:c+1,live:o,mine:h,incoming:d,label:f,priority:o?0:h?1:d?2:s.id===e.actorId?3:4})}return n.sort((a,s)=>a.priority-s.priority||a.from-s.from)}var bo=e=>"向 "+e+" 号开枪",tc=(e,t)=>e+" 号"+bo(t);function M0(e,t,r,i){if(!["take","aim","fire"].includes(r)||!e?.seats)return null;let n=e.seats.findIndex(h=>h.id===t&&!h.out)+1,a=e.seats.findIndex(h=>h.id===i&&!h.out)+1;if(!n||!a||n===a)return null;let s=da(e,t).find(h=>h.mine)?.to||0,o=s===a,l=r==="fire",c=l?"开枪":r==="take"?"拿牌并指向":o?"保持指向":"改指";return{from:n,to:a,before:s,verb:c,caption:l?"开枪目标":r==="take"?"即将指向":o?"保持原指向":"即将改指",confirm:l?bo(a):c+" "+a+" 号",text:n+" 号 → "+a+" 号"}}function rc(e){return!Array.isArray(e)||e.length!==3||!e.every(t=>["loyal","crooked","chief","boss"].includes(t))?"":e.includes("boss")?e.includes("chief")?"":"blocked":e.includes("chief")||e.filter(t=>t==="loyal").length>=2?"clear":"blocked"}var S0=["avalon","undercover","cipher"];function XM(e,t){let r=t?3.78:5.25,i=t?3.38:5.84,n=t?2.34:3.46,a=[{x:-r,z:-2.39},{x:r,z:-2.42}],s=(h,d)=>[{x:-h,z:d+.05},{x:h,z:d+.17}],o=(h,d,f=.4)=>[{x:-h,z:d+.08},{x:0,z:d+f},{x:h,z:d+.05}],l=t?8.13:7.39;return{5:[...o(i*.83,1.86,1.26),...s(n,l-.45)],6:[...a,...s(i*.81,2.39),...s(n,l-.48)],7:[...a,...o(i,2.52,-1.21),...s(n,l-.34)],8:[...a,...o(i,1.44,.49),...o(i*.82,l-.42,.58)],9:[...a,...s(n,1.02),...o(i,4.15,.13),...s(n,l)],10:[...a,...o(i,1.25,.39),...s(t?1.78:2.93,4.39),...o(i,l,.33)]}[e]}function ZM(e,t,r){let i=Math.ceil(e/2),n=e-i;return Array.from({length:e},(a,s)=>{let o=s<i?-1:1,l=s<i?s:e-1-s,c=o<0?i:n,h=c===1?3:c===2?[-.04,5.22][l]:c===3?[-.87,2.94,6.63][l]:[-1.66,1.29,4.35,7.28][l];return{x:o*((t?r===1?2.36:2.85:r===1?3.64:4.63)+(r===1?l%2?.28:-.25:-.24*Math.sin(l*2.12))),z:h*(t?1.128:1.037),side:o}})}function w0(e,t,r){return e===0?XM(t,r):ZM(t,r,e)}function T0(e,t){let r=e>=4?t?1.24:1.57:t?1.5:1.65;return Array.from({length:e},(i,n)=>{let a=n-(e-1)*.5;return{x:a*r,z:-2.55+Math.abs(a)*(e>=4?.21:.12)}})}var E0=(e,t)=>(e.z<0?2:1)*e.x-(t.z<0?2:1)*t.x,wd=e=>e<0?.165+Math.min(3.4,-e)*.074:.154,A0=(e,t,r)=>r?t>8?.89:.965:e===0?1.12:1.019;function C0(e,t){let r=t<670,i=e/t<.815;return e/t>=.815&&e/t<1.22?Math.min(e/18,t/19.85):Math.min(e/(i?10.15:19.8),t/(i?r?25.3:23.35:r?21.3:20.1))}function ic(e,t=""){let r=e.game,i=e.settings.gameType,n=S0.indexOf(i),a=r?e.players.length:e.capacity,s=b=>b?e.players.findIndex(S=>S.id===b):-1,o=r?.phase||"waiting",l=b=>r?.seats?.[b],c=o==="speech"||o==="speaking"||o==="discussion",h=c?(r.spokenNumbers||r.speechNumbers||[]).map(b=>b-1):[],d=n===0&&["speech","vote","vote_result","mission","mission_result"].includes(o)?(r.selectedIds||[]).map(s).filter(b=>b>=0):[],f=o==="round_result"||o==="settlement",v=(n===1&&r?r.eliminated||[]:[]).filter(b=>b.alignment==="undercover").map(b=>s(b.playerId)),m=r?c?s(r.currentSpeakerId):n===2&&o!=="brief"?s(r.keeperId||r.actorId):n===0&&o==="select"?s(r.captainId):-1:-1,g=!r&&e.players.some(b=>b.id===t&&b.isHost),u=h.slice(),y=Array.from({length:a},(b,S)=>{let E=e.players[S],w=l(S);if(!E)return{name:"空位",avatar:-1,tag:"",out:!1};let T=!!w?.out||!!r?.aliveIds&&!r.aliveIds.includes(E.id);(r?o==="brief"&&w?.locked:E.ready)&&u.push(S);let R=E.disconnected?"离线":r?T?"出局":E.id===r.captainId&&o!=="assassination"?"队长":w?.wounded?"受伤":r.nextId===E.id?"下位":o==="vote"&&r.ballot>1&&r.eligibleVoteIds?.includes(E.id)?"候选":"":E.isHost?"房主":E.bot?"桌友":E.ready?"就绪":"",A=w&&o!=="settlement"?w.face.map(L=>({chief:"探",boss:"主",loyal:"忠",crooked:"变"})[L]||""):[];return{name:E.nickname,avatar:xo(E.avatar)?E.avatar:0,tag:R,out:T,me:E.id===t,remove:!!(g&&E.bot),face:A.some(Boolean)?A:[],confirmed:A.length?rc(w.face):""}}),p=da(r).map(b=>({from:b.from-1,to:b.to-1})).sort((b,S)=>b.from-S.from),_=n===2&&r?.events?.[r.events.length-1],M=n===1&&f&&!r.lastVote?.tied?s(r.lastVote?.eliminatedId):-1;return{id:n,n:a,phase:o,round:r?.round||0,seq:r?.phaseSeq||0,ordered:e.settings.speechMode==="ordered"||!e.settings.speechMode&&n===1,seats:y,team:d,done:u,caught:v,focus:m,route:p,result:M,verdict:M>=0?v.includes(M)?"caught":"miss":o==="mission_result"?r.lastMission?.success?"win":"lose":"",departure:n===0&&(o==="mission"||o==="mission_result"||o==="vote_result"&&r.lastVote?.approved===!0),action:_?{no:_.number,kind:_.code,by:s(_.by)}:null,duel:o==="duel"?[s(r.duel.from),s(r.duel.to)]:null,total:r?.missionSubmittedCount&&o==="mission"?r.missionSubmittedCount:o==="vote"&&r.voteSubmittedCount||0}}function R0(e,t,r=0){let i=Array.from({length:t},(n,a)=>({id:String(a+1),nickname:a?"桌友":"本人",avatar:a?(r+a)%10:r}));return ic({capacity:t,settings:{gameType:e},players:i})}function L0(e,t,r){return["team","vote","target"].includes(r)?(t?.players||[]).map(i=>e.players.findIndex(n=>n.id===i)).filter(i=>i>=0):[]}function nc(e){return e.verdict?e.verdict:e.departure?"ready":["speech","speaking","discussion"].includes(e.phase)?"speak":e.phase==="vote"?"ballot":e.duel?"armed":e.phase}var YM=["#ffd579","#91f0d9","#ffb180"],gs=(e,t,r)=>Math.max(t,Math.min(r,e));function P0(e,t,r){let i=null,n=1/0;for(let a of e){if(!a||!a.visible)continue;if(t>=a.left-2&&t<=a.right+2&&r>=a.top-3&&r<=a.bottom+3)return{index:a.i,label:!0};if(t<a.x||r<a.y||t>a.x+a.w||r>a.y+a.h)continue;let s=Math.abs((t-a.cx)/(a.w/2))+Math.abs((r-a.cy)/(a.h/2));s<n&&(n=s,i={index:a.i,label:!1})}return i}function I0(e,t,r,i,n,a){e.beginPath(),e.moveTo(t+a,r),e.lineTo(t+i-a,r),e.quadraticCurveTo(t+i,r,t+i,r+a),e.lineTo(t+i,r+n-a),e.quadraticCurveTo(t+i,r+n,t+i-a,r+n),e.lineTo(t+a,r+n),e.quadraticCurveTo(t,r+n,t,r+n-a),e.lineTo(t,r+a),e.quadraticCurveTo(t,r,t+a,r),e.closePath()}function D0(){let e=new Map;function t(n,a,s){let o=s+"-"+a;return e.has(o)||(e.size>280&&e.clear(),e.set(o,Math.ceil(n.measureText(a).width))),e.get(o)}function r(n,a,s,o,l,c){let{w:h,h:d,bottom:f,head:x,scale:v,zoom:m,narrow:g,id:u}=c,{foot:y,tip:p,down:_,alpha:M,close:b,hidden:S,compact:E,walk:w}=l,T=s.seats[a],C=T.avatar<0,R=gs(y.y-p.y,20,d*.6),A=f-x<315||g&&(d<700&&s.n>=7||h<368),L=b?14:A?10.5:g?11.6:h<700?11.5:13,U=Math.round(L*1.81),P=u?Math.sign(y.x-h/2):0,z=C?"":T.out?"出局":T.tag,I=!!T.face?.length,O=z==="桌友"?"":z,V=E&&!b?Math.max(25,v*1.15):A?Math.min(h*.27,84):g?Math.min(h*.27,104):Math.min(h*.16,120),W=E&&v<44&&!b,Q=W?"":Array.from(T.name||"").slice(0,g?3:5).join(""),be=String(a+1),me=o.done||o.picked,$=W?"":T.remove?"×":[T.me?"我":"",O].filter(Boolean).join("·"),ie=W||T.remove?"":me?"✓":o.eligible?"○":"",ce=ie?Math.ceil(L+3):0;n.font="bold "+L+"px sans-serif";let de=Math.max(42,Math.min(R*.83,106)),Y=t(n,be,L)+t(n,$,L)+14+($?4:0)+ce;for(;Q&&t(n,Q,L)+Y>V;)Q=Array.from(Q).slice(0,-1).join("");T.me&&O&&Q.length===1&&T.name.length>1&&(Q="");let ee=Math.max(25,Y+t(n,Q,L)-(Q?0:4)),ae=gs(R*.48,15,h*.3)+4,N=y.x+P*(ae+ee*.5),se=N>ee/2+3&&N+ee/2<h-3,pe=P&&!b&&m<.28&&se&&(A||!g||_||s.route.length||I||s.n>=7),Te=I?10:0,fe=ee/2,Ge=C?y.y-R*.43:y.y+3;pe?Ge=y.y-R*.41-U/2:_&&p.y>x+U+Te+8&&(Ge=p.y-U-Te-5);let we=(pe?N:y.x)-fe,Ae=Math.round(gs(Ge,x+1,f-U-Te-2)),nt=Math.round(gs(we,2,h-ee-2)),Ie=M>.04&&!S&&!w&&p.y>x-9&&y.y<f+1&&y.x>8&&y.x<h-8&&(!b||Math.abs(we-nt)<4);return{i:a,visible:Ie,left:nt,right:nt+ee,top:Ae,bottom:Ae+U+Te,width:ee,height:U,x:y.x-de*.5,y:p.y-4,w:de,h:R+8,cx:y.x,cy:y.y-R*.5,size:L,number:be,nick:Q,suffix:$,symbol:ie,actionWidth:ce,minWidth:Math.max(25,Y-4),seat:T,mark:o,alpha:M,empty:C,files:I,accent:YM[u]}}function i(n,a,s){if(!a.visible)return;let{left:o,top:l,width:c,height:h,mark:d,seat:f,size:x,accent:v}=a;n.save(),n.globalAlpha=a.alpha*(d.dim?.78:1)*(d.focus?1:1-.64*s),n.font="bold "+x+"px sans-serif",n.textBaseline="middle",n.textAlign="left";let m=(d.picked||d.focus||d.team)&&!f.out,g=d.eligible||!d.dim&&(f.me||d.done||d.candidate||d.team);I0(n,o+.5,l+.5,c-1,h-1,Math.min(7,h*.32)),n.fillStyle=m?v:f.out?"rgba(13,21,36,.82)":"rgba(8,16,32,.93)",n.fill(),n.lineWidth=d.eligible?1.55:g?1.3:.83,n.strokeStyle=m?"#ffeac5":g?v:"rgba(229,211,184,.56)",a.empty&&n.setLineDash([3,2]),n.stroke(),n.setLineDash([]);let u=l+h*.53,y=Math.round(u),p=m?"#171927":f.out?"#bac7d2":"#fffbef",_=m?"#292132":d.done?"#96f1d5":v;if(n.fillStyle=_,n.fillText(a.number,o+5,y),a.nick&&(n.fillStyle=p,n.fillText(a.nick,o+9+t(n,a.number,x),y)),a.suffix&&(n.textAlign="right",n.fillStyle=f.remove||!m&&f.confirmed==="blocked"?"#ffb29b":_,n.fillText(a.suffix,o+c-5-a.actionWidth,y)),a.symbol){let M=o+c-5-x*.5;a.symbol==="✓"?(n.textAlign="center",n.fillStyle=_,n.fillText("✓",M,y)):(n.strokeStyle=v,n.lineWidth=1.3,n.beginPath(),n.arc(M,y,x*.32,0,Math.PI*2),n.stroke())}if(a.files){n.textAlign="center",n.font="bold 9px sans-serif";let M=o+c/2,b=l+h+4;for(let S=0;S<3;S++){let E=f.face[S];n.fillStyle=E==="主"||E==="变"?"#fba88e":E?"#94edd9":"#243345",I0(n,M+(S-1)*14-6,b-5,12,11,2),n.fill(),n.fillStyle=E?"#0b1826":"#a0b6c7",n.fillText(E||"·",M+(S-1)*14,b+.5)}}n.restore()}return{block:r,draw:i}}function U0(e,t,r,i){let n=e.filter(l=>l&&!l.empty),a=[],s=(l,c)=>Math.max(0,Math.min(l.right,c.right)-Math.max(l.left,c.left))*Math.max(0,Math.min(l.bottom,c.bottom)-Math.max(l.top,c.top)),o=n.map(l=>{let c=(l.h-8)*.29+1;return{left:l.cx-c,right:l.cx+c,top:l.y+2,bottom:l.y+l.h-2}});for(let l of e){if(!l||!l.visible)continue;let c=l.bottom-l.top,h=l.cx>t/2?1:-1,d=l.y+l.h-4,f=l.y+4,x=(l.h-8)*.32+3,v,m=1/0,g=Math.max(26,Math.ceil(l.size*(l.symbol?3.2:2.25)));for(let u of[l.width,l.minWidth,Math.min(l.width,g)]){let y=x+u/2,p=[[l.left+l.width/2,l.top],[l.cx,d+3],[l.cx+h*y,l.cy-c/2],[l.cx-h*y,l.cy-c/2],[l.cx,f-c-3],[l.cx+h*y,d-c],[l.cx-h*y,d-c],[l.cx+h*y,f],[l.cx-h*y,f],[l.cx+u*.28,d+3],[l.cx-u*.28,d+3]];for(let[_,M]of p){let b=gs(Math.round(_-u*.5),2,t-u-2),S=gs(Math.round(M),Math.ceil(r+1),Math.floor(i-c-2)),E={left:b,top:S,right:b+u,bottom:S+c,width:u},w=0;for(let T of o)w+=s(E,T)*3;for(let T of a)w+=s(E,T)*2;if(w<m&&(v=E,m=w),!m)break}if(!m)break}v.width<l.width&&(l.nick="",v.width<l.minWidth&&(l.suffix="")),Object.assign(l,v),a.push({left:l.left-2,right:l.right+2,top:l.top-2,bottom:l.bottom+2})}}function Td(e,t=!1){if(t&&(e*=1.45),e<0||e>=1.39)return null;let r=$e(e/.296)*(1-$e((e-.924)/.466)),i=$e((e-.101)/.307)*(1-$e((e-.804)/.391)),n=$e((e-.301)/.59)*Math.PI*(t?2:2.8);return{look:r,arm:i,bend:i*((t?2.1:2.261)+.238*Math.sin(n-.66)),nod:r*(.049*Math.sin((e-.095)*6.4)),turn:i*(.29+.113*Math.cos(n))}}function Ed(e,t,r,i=1){let n=r.arm*i;e.rotation.z=e.rotation.z*(1-n)+t*r.bend*i,e.rotation.y=-t*r.turn*i,e.rotation.x=Mt(e.rotation.x,.073,n)}function k0(e,t,r,i){let n=Td(r-e.hello);if(!n)return;let a=e.root.position,s=t.tx-a.x+t.depth*Math.cos(t.pitch)*Math.sin(t.angle),o=t.ty-a.y-1.13+t.depth*Math.sin(t.pitch),l=t.tz-a.z+t.depth*Math.cos(t.pitch)*Math.cos(t.angle),c=Mt(t.angle,Math.atan2(s,l),t.blend),h=Mt(t.pitch,Math.atan2(o,Math.hypot(s,l)),t.blend),d=c-e.facing,x=Kt(Math.atan2(Math.sin(d),Math.cos(d)),-1.07,1.07)*n.look;if(e.body.rotation.y=x*.31,e.head.rotation.y=e.head.rotation.y*(1-n.look)+x*.69,e.head.rotation.x=Mt(e.head.rotation.x,-Kt(h*.72,.04,.51),n.look)+n.nod,e.head.rotation.z=.052*n.look,i)return;let v=e.gun||a.x>0?-1:1;Ed(v===1?e.right:e.left,v,n)}function N0(e,t,r,i){let n=!!i&&i[0]===e&&i[1]===t,a=!!i&&i[0]===t&&i[1]===e;return r&&(a||!n&&e>t)?null:{both:r&&!n,weight:i&&!n?.56:1}}function F0(e,t,r,i=!1){let n=t.x-e.x,a=t.y-e.y,s=Math.hypot(n,a);if(s<.25)return null;let o=n/s,l=a/s,c=i?Math.min(3.25,s*.08):Math.min(.95,s*.06),h=i?c:Math.min(r,s*.56),d=f=>({x:e.x+f*o,y:e.y+f*l});return{start:d(c),end:d(s-h),ux:o,uy:l,length:s-c-h,angle:Math.atan2(a,n),mutual:i}}function KM(e,t){let{start:r,ux:i,uy:n,length:a}=e,s=[];for(let{left:c,right:h,top:d,bottom:f}of t){let x=0,v=a;if(Math.abs(i)<1e-6){if(r.x<c||r.x>h)continue}else{let m=(c-r.x)/i,g=(h-r.x)/i;x=Math.max(x,Math.min(m,g)),v=Math.min(v,Math.max(m,g))}if(Math.abs(n)<1e-6){if(r.y<d||r.y>f)continue}else{let m=(d-r.y)/n,g=(f-r.y)/n;x=Math.max(x,Math.min(m,g)),v=Math.min(v,Math.max(m,g))}v>x&&s.push([x,v])}let o=[],l=0;for(let[c,h]of s.sort((d,f)=>d[0]-f[0]))c>l+.25&&o.push([l,c]),l=Math.max(l,h);return l<a-.25&&o.push([l,a]),o}function z0(e,t,r,i,n){if(!t||i<.015)return;let{start:a,length:s,angle:o,mutual:l}=t,c=KM(t,r);if(!c.length)return;e.save(),e.globalAlpha=i,e.translate(a.x,a.y),e.rotate(o),e.lineCap="round",e.lineJoin="round";let h=Math.min(n?4.6:5.85,s*(l?.231:.47)),d=s<38?[2.5,3.3]:n?[4,5]:[6,7];function f(x,v){e.strokeStyle=v,e.lineWidth=x,e.setLineDash(d);for(let[y,p]of c)e.lineDashOffset=y,e.beginPath(),e.moveTo(y,0),e.lineTo(p,0),e.stroke();e.setLineDash([]),e.lineDashOffset=0;let m=(y,p,_)=>{let M=Math.min(h,_*.69);M<.65||(e.beginPath(),e.moveTo(y-p*M*1.2,M*.83),e.lineTo(y,0),e.lineTo(y-p*M*1.2,-M*.83),e.stroke())},[g,u]=c[c.length-1];u===s&&m(s,1,u-g),l&&c[0][0]===0&&m(0,-1,c[0][1])}f(n?3.6:4.2,"rgba(9,17,30,.85)"),f(n?1.8:2.04,"#cdd1d6"),e.restore()}function ac(e=new Date){let t=e.getHours()+(e.getMinutes()+e.getSeconds()/60)/60,r=(t-12.5)*Math.PI/12,i=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),n=i((t-4.9)/1.95)*i((20-t)/1.85),a=Math.max(0,Math.cos(r*.825)),s=n*i((a-.53)/.39);return{x:Math.sin(r-.565),altitude:a,day:n,warmth:(1-s)*n,white:s}}var Kr=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Bi=(e,t,r)=>wt(e.x+(t.x-e.x)*r,0,e.z+(t.z-e.z)*r);function H0(e,t,r){let i=Math.abs(e);return t<-2.97||t>(r?9.68:8.72)?!1:t<-1.83?i<(r?4.42:6.12):t<.55?i<=2.1:i<(r?4.17:7.29)}function O0(e,t,r,i){let n=Kr(e,t),a=t.x-e.x,s=t.z-e.z;if(n<1e-4)return!1;for(let l of i){let c=Bi(e,t,Kt(((l.x-e.x)*a+(l.z-e.z)*s)/(n*n)));if(Kr(l,c)<1.075)return!1}let o=Math.ceil(n/.068);for(let l=1;l<o;l++){let c=Bi(e,t,l/o);if(!H0(c.x,c.z,r)||c.z<.64&&c.z>-1.95&&Math.abs(c.x)>1.94)return!1}return!0}function JM(e,t,r,i){if(O0(e,t,r,i))return[e,t];let n=[],a=h=>{H0(h.x,h.z,r)&&i.every(d=>Kr(d,h)>1.08)&&n.push(h)};for(let h of[-1.84,-1.22,0,1.22,1.84])for(let d of[-2.03,-1.23,.71,1.7])a(wt(h,0,d));for(let h of i)if(!(h.z<0))for(let d=0;d<12;d++){let f=2*Math.PI*d/12;a(wt(h.x+1.25*Math.cos(f),0,h.z+1.25*Math.sin(f)))}let s=[e,t,...n],o=new Map([[0,0]]),l=new Map,c=new Set;for(;o.size;){let h=-1,d=1/0;for(let[x,v]of o){let m=v+Kr(s[x],t);m<d&&(d=m,h=x)}if(h===1){let x=[t];for(;h!==0;)h=l.get(h),x.unshift(s[h]);return x}let f=o.get(h);o.delete(h),c.add(h);for(let x=1;x<s.length;x++){if(c.has(x))continue;let v=f+Kr(s[h],s[x])+.018;v>=(o.get(x)??1/0)||!O0(s[h],s[x],r,i)||(l.set(x,h),o.set(x,v))}}throw Error("No safe crossing")}function QM(e){let t=[e[0]];for(let a=1;a<e.length-1;a++){let s=e[a],o=Bi(s,e[a-1],.088),l=Bi(s,e[a+1],.088),c=.166;Kr(o,s)>c&&o.copy(Bi(s,o,c/Kr(s,o))),Kr(l,s)>c&&l.copy(Bi(s,l,c/Kr(s,l)));for(let h=0;h<=4;h++){let d=h/4;t.push(Bi(Bi(o,s,d),Bi(s,l,d),d))}}t.push(e[e.length-1]);let r=0,i=[0];for(let a=1;a<t.length;a++)r+=Kr(t[a-1],t[a]),i.push(r);function n(a){let s=r*Kt(a),o=1;for(;o<i.length-1&&i[o]<s;)o++;return Bi(t[o-1],t[o],(s-i[o-1])/(i[o]-i[o-1]||1))}return{sample:n,length:r}}function Ad(e,t){return $e((t-e.delay)/e.duration)}function Mo(e,t){return e.sample(Ad(e,t))}function Cd(e,t,r,i){if(r.some(o=>o.z>-.33)&&t.every(o=>e[o].z<-.33)){let o=e.map((h,d)=>t.includes(d)?r[t.indexOf(d)]:h),l=Cd(o,t,t.map(h=>e[h]),i),c=Math.max(...[...l.values()].map(h=>h.duration+h.delay));return new Map([...l].map(([h,d])=>[h,{...d,delay:c-d.duration-d.delay,sample:f=>d.sample(1-f)}]))}let n=t.map((o,l)=>({i:o,start:e[o],end:r[l]}));n.sort((o,l)=>(t.length>3?Math.abs(l.end.x)-Math.abs(o.end.x):0)||Kr(o.start,o.end)-Kr(l.start,l.end));let a=new Map,s=(o,l)=>{for(let c=0;c<Math.max(o.delay+o.duration,l.delay+l.duration);c+=1/27)if(Kr(Mo(o,c),Mo(l,c))<1.02)return!0;return!1};for(let{i:o,start:l,end:c}of n){let h=e.map((f,x)=>a.has(x)?a.get(x).end:f).filter((f,x)=>x!==o),d=QM(JM(l,c,i,h));d.end=c,d.delay=.105*a.size,d.duration=.53+d.length*.149;for(let f of a.values()){let x=0;for(;s(d,f)&&x++<54;)d.delay+=.095}a.set(o,d)}return a}var e4=e=>Math.max(0,Math.min(1,e)),_r=(e,t,r)=>e+(t-e)*r,sc=e=>{let t=e4(e);return t*t*(3-2*t)*.35+.325*(1-Math.cos(Math.PI*t))};function B0(e,t,r,i,n,a,s,o){let l=e/t,c=t/r,h=i?.716:l>1.6?.69:.705,d=i?n?.505:.525:t<=490?.481:a===0?.536:.549,f=Math.min(.28,(i?132:85)/t),x=1-Math.min(.305,(i?n?150:168:t<=490?84:n?114:139)/t),v=Math.max(1.73,...s.map(S=>S.height)),m=Math.max(2,...s.map(S=>2*(Math.abs(S.x)+S.radius))),g=Math.max(m/(i?.804:.737),s.length===2?4.71:5.69),u=Math.max(g/l,(v+.14)/Math.min(.41,(x-f)*.69)),y=.365+v*.5,p=(f+x)*.5+(i?.084:.039),_=u*l,M=s.length===2?.085:.06,b=Math.max(6.38,_*.89,u*.62);return{w:e,h:t,ratio:l,scale:r,overhead:c,pitch:h,horizon:d,yaw:o,focusY:y,targetH:u,distance:b,screenFocus:p,shotAngle:M,top:f,bottom:x}}function Ld(e,t,r=0,i=0,n=0){let a=e,s=a.overhead*Math.pow(a.targetH/a.overhead,t)/(1+n),o=1-(1-t)**1.44,l=a.distance+(45-a.distance)*(1-t)**1.7,c=_r(a.yaw,a.shotAngle,t),h=_r(a.pitch,.086,t)+.036*Math.sin(Math.PI*t),d=-2.49*o+i;return{pitch:h,angle:c,depth:l,ratio:a.ratio,height:s,blend:t*.92,tx:r,ty:a.focusY*o,tz:d,offset:_r(a.horizon,a.screenFocus,t)}}function V0(e,t,r){return{yaw:(r?.134:.172)*Math.tanh(3.15*e),tilt:.079*Math.tanh(3.45*t)}}function G0(e,t,r=!1,i=0,n=!0){let a=e.angle,s=(n?3.02:2.36)*Math.sin(t);e.tx-=s*Math.cos(a),e.tz+=s*Math.sin(a),e.height*=1+(n?r?2.25:1.22:.32)*t*t+.88*i*i;let o=e.pitch;return e.pitch+=i,e.offset-=3.45*(Math.sin(e.pitch)-Math.sin(o))/e.height,e}function Rd(e,t,r,i){let n=t-e.tx,a=r-e.ty,s=i-e.tz,o=Math.cos(e.angle),l=Math.sin(e.angle),c=Math.cos(e.pitch),h=Math.sin(e.pitch),d=n*l+s*o,f=a*h+d*c,x=1-e.blend*f/e.depth,v=x*e.height;return{x:.5+(n*o-s*l)/(v*e.ratio),y:e.offset-(a*c-d*h)/v,scale:x}}function $0(e,t){let{tx:r,ty:i,tz:n,angle:a,pitch:s,offset:o,depth:l,ratio:c,height:h,blend:d}=t;e.position.set(r+Math.sin(a)*l*Math.cos(s),i+Math.sin(s)*l,n+Math.cos(a)*l*Math.cos(s)),e.lookAt(r,i,n),e.updateMatrixWorld(),e.left=-c*h*.5,e.right=-e.left,e.top=h*.5,e.bottom=-e.top;let f=.135,x=l+79,v=-d/l,m=1-d,g=1-2*o,u=m-v*f,y=m-v*x,p=-(u+y)/(x-f),_=p*f-u;e.projectionMatrix.set(2/(c*h),0,0,0,0,2/h,g*v,g*m,0,0,p,_,0,0,v,m),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function W0(e,t,r,i,n){let a=Math.max(1.5,Math.min(2.25,1.18+r*.37)),s=.17,o=()=>{for(let l=1;l<=48;l++){let c=l/48,h=s+a*c,d=Ld(e,sc(c));for(let f of t){let x=i(f,h),v=n(x.z,x.x),m=Rd(d,x.x,v,x.z),g=Rd(d,x.x,v+f.height+.065,x.z),u=f.radius/(d.height*d.ratio*g.scale);if(m.y>e.bottom-.009||g.y<e.top+.02||Math.min(g.x,m.x)<.045+u||Math.max(g.x,m.x)>.955-u)return!1}}return!0};for(;s<r&&!o();)s+=.0825;return{delay:s,span:a}}function j0(e,t,r){let i=r[0],n=r[r.length-1],a=r.length===1,s=t===1,o=e.ratio<.815,l=Math.sign(i.x),c=(i.x+n.x)*.5,h=(i.z+n.z)*.5,d=-l*[.235,.619,.37][t],f=n.x-i.x,x=n.z-i.z,v=!a&&Math.abs(x)>5.39;if(!a)if(Math.abs(f)<1.35)d=-l*(o?v?.484:1.14:1.115);else{let w=Math.atan2(x*Math.sign(f),Math.abs(f));if(o&&v){let T=Math.acos(Math.min(.89,4.22/Math.hypot(f,x)));d=Math.sign(w)*T-w}else d=-Math.max(-.94,Math.min(.94,w))*(o?.51:.84)}let m=a?[.279,.206,.289][t]:o?v?.708:.4:v?.369:.283,g=s?c+l*.09:c,u=s?h-.09:h,y=Math.max(...r.map(w=>w.height)),p=s?1.126:t===0?1.21:1.177,_=(e.top+e.bottom)/2+(o?v?.013:.046:.04),M=Math.hypot(n.x-i.x,n.z-i.z),b=a?5.33:Math.max(6.35,(o&&v?2.34:1.47)*M),S={pitch:m,angle:d,depth:b,ratio:e.ratio,height:1,blend:o&&v?.44:.76,tx:g,ty:p,tz:u,offset:_},E=a?Math.max(3.62/e.ratio,4.72):Math.max(y/.419,4.65);for(let w of r)for(let T of[.09,w.height+.27])for(let C of[-1,1]){let R=Math.max(w.radius,.51),A=Rd(S,w.x+R*C*Math.cos(d),T,w.z-R*C*Math.sin(d));E=Math.max(E,Math.abs(A.x-.5)/(o?.405:.383),(A.y-_)/Math.max(.128,e.bottom-_-.022),(_-A.y)/Math.max(.128,_-e.top-.018))}return S.height=E,S.ids=r.map(w=>w.i),S}function q0(e,t){let r=Math.hypot(t.tx-e.tx,t.tz-e.tz);return Math.min(.89,.39+.028*r+.145*Math.abs(e.angle-t.angle)+.16*Math.abs(Math.log(t.height/e.height)))}function Id(e,t,r){let i=Math.max(0,Math.min(1,r)),n=Math.hypot(t.tx-e.tx,t.tz-e.tz),a=4*i*(1-i)*Math.min(1,n/7.7);return{pitch:_r(e.pitch,t.pitch,i)+.115*a,angle:_r(e.angle,t.angle,i),depth:_r(e.depth,t.depth,i)+1.45*a,ratio:t.ratio,height:e.height*Math.pow(t.height/e.height,i)*(1+.169*a),blend:_r(e.blend,t.blend,i)-.13*a,tx:_r(e.tx,t.tx,i),ty:_r(e.ty,t.ty,i),tz:_r(e.tz,t.tz,i),offset:_r(e.offset,t.offset,i)}}function X0(e,t,r){let i=1-(1-r)**2.03;return{pitch:_r(e.pitch,t.pitch,r),angle:_r(e.angle,t.angle,r),depth:t.depth+(e.depth-t.depth)*(1-r)**1.53,ratio:e.ratio,height:e.height*Math.pow(t.height/e.height,r),blend:_r(e.blend,t.blend,r),tx:_r(e.tx,t.tx,i),ty:_r(e.ty,t.ty,i),tz:_r(e.tz,t.tz,i),offset:_r(e.offset,t.offset,r)}}var t4=[[1185838,7891332,16427688],[332072,479339,4700339],[133148,729414,3691380]];function r4(e,t){let r=t4[t],i={top:{value:new Ve(r[0])},middle:{value:new Ve(r[1])},rim:{value:new Ve(r[2])},time:{value:0},storm:{value:0},slope:{value:.68},power:{value:t===0?1:t===1?0:2}},n=new xr({side:vr,depthWrite:!1,uniforms:i,vertexShader:`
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
      }`}),a=new Ft(new zl(61,40,22),n);return a.renderOrder=-100,e.add(a),(s,o,l=0)=>{n.uniforms.time.value=s,n.uniforms.slope.value=o,n.uniforms.storm.value=l}}function i4(e,t){let r=et(e),i=vt(r),n=tr(183),{block:a,roof:s,drum:o}=i,l=t===2;for(let c=0;c<3;c++){let h=(l?[-10.43,-17.95,-28.52]:[-20.53,-25.92,-35.71])[c],d=l?[1.47,4.05,7.76]:[.75,2.72,4.65],f=c===2?1449275:c?1580599:l?1451580:1388868;a(0,-4.6,h,65,4.02,3.04,1513521);for(let x=-27;x<27;){let v=.82+n()*(.745+c*.39),m=h-n()*1.24,g=(.7+n()*.82)*d[c],u=Dt(f,.73+n()*.61),y=l&&c>0&&n()>.53,p=1/(1+c*.2);if(a(x,-.69,m,v,g+.63,v*.78,u),l){a(x,g-.17,m,v*1.03,.127,v*.83,3752025);let M=y?g*.29:.24+n()*.42;if(a(x,g-.05,m,v*.71,M,v*.62,u),y){a(x,g+M-.08,m,v*.45,.47,v*.36,u),o(x,g+M+.35,m,.068,.86,5067623,5,.019),o(x,g+M+1.2,m,.052,.067,16738871,6,.03,!0);for(let b of[-1,1])a(x+b*v*.296,g-.01,m+v*.316,.04,M*.91,.036,16749906,0,!0)}}else s(x,g-.09,m,v+.11,.47,v*.85,v*.53,.091,2183786),c&&n()>.51&&o(x,g+.23,m,.19,.8,2314857,6,0);let _=Math.max(1,Math.floor(g/.39));for(let M of[0,1,-1]){if(!c&&M)continue;let b=(S,E,w,T,C,R,A=!1)=>{let L=M?x+M*(v*.501+w):x+S,U=M?m+S*.78:m+v*.391+w;a(L,E,U,M?.035:T,C,M?T*.74:.038,R,0,A)};for(let S=-1;S<=1;S++){let E=S*v*.255;b(E,.03,.015,v*.18,g-.18,989486);for(let w=0;w<_;w++)n()<(l?.62:.4)||b(E,.076+w*(g-.15)/_,.045,l?.099:.133,l?.088:.172,l&&n()>.23?7978205:n()>.33?16492650:16767620,!0);y&&S&&b(E+.126*v,.06,.032,.033,g-.2,7360595)}}x+=v+.12+n()*.42}}i.flush(!1),r.traverse(c=>{c.isMesh&&(c.material=c.material.clone(),c.material.fog=!1,c.material.isMeshBasicMaterial&&c.material.color.set(l?7508924:13411211))})}function Z0(e,t,r){let i=et(e),n=r4(i,t);return t>0&&i4(i,t),n}function Y0(e){let t=et(e.body,0,.736,.52);e.body.userData.seat=e.i,t.name="quest-map";let r=vt(t);r.block(0,-.203,0,.856,.418,.035,16764803);for(let l of[-.348,-.18,.064,.2]){let c=l<0?.073:-.15;r.tri([[l,c,.02],[l+.07,c+.103,.023],[l+.156,c,.026]],l>0?5011022:10384462)}r.block(.327,.089,.056,.052,.035,.023,11351600);for(let l of[-1,1])r.drum(l*.429,-.247,0,.041,.506,16767889,9),r.drum(l*.429,-.192,0,.046,.034,9517097,9),r.drum(l*.429,.168,0,.046,.034,9517097,9),r.block(0,.172*l,.024,.8,.012,.013,11430972);for(let l=0;l<11;l++){let c=-.35+l*.067,h=.074*Math.sin(l*.91);r.block(c,h,.034,.042,.024,.014,8861995)}r.block(.31,.012,.03,.075,.081,.025,6505536);for(let l of[-1,1])r.block(.31+.039*l,.07,.03,.034,.074,.034,6898232);r.flush(!1);let i=et(e.body);i.name="quest-torch";let n=vt(i);n.drum(0,-.165,0,.034,.63,6897706,8),n.drum(0,.22,0,.05,.041,14921045,8),n.drum(0,.34,0,.096,.116,11036990,8,.133),n.drum(0,.431,0,.124,.03,16764519,8,.166),n.flush(!1);let a=et(i,0,.46,0),s=vt(a);s.drum(0,0,0,.113,.122,16751650,6,.142,!0),s.drum(0,.122,0,.14,.233,16760115,6,.024,!0),s.drum(.014,.04,.074,.078,.217,16774576,6,.009,!0),s.flush(!1);let o=Vt(a,0,.17,0,1.64,16753717,.66);for(let l of[t,i])for(let c of l.children)c.isMesh&&(c.userData.beamBlocker=!0);return t.visible=i.visible=!1,(l,c,h,d,f,x)=>{let v=h===Math.floor((d-1)*.5);if(t.visible=c>.01&&v,i.visible=c>.01&&!v&&(h===0||h===d-1),!i.visible&&!t.visible)return;let m=h<d/2?-1:1,g=v?[e.left,e.right]:[m<0?e.left:e.right];for(let u of g)u.rotation.z=Mt(u.rotation.z,v?0:m*(.65+x*.1),c),u.rotation.x=Mt(u.rotation.x,-1.32-x*.18+f*.69,c);e.head.rotation.x+=c*(.14+f*.17-x*.17),v?(t.scale.setScalar(c),t.rotation.x=-.22+.018*Math.cos(l*1.4)-f*.23,t.position.y=.64+.077*x-.194*f):(i.position.set(m*(.61+.038*x),.749+x*.06-.206*f,.34-.101*f),i.rotation.z=-m*(.195+.263*f),i.scale.setScalar(c),a.scale.y=(.91+.107*Math.cos(l*11.25+h))*(1-f),a.visible=f<.985,a.rotation.z=.109*Math.sin(l*5.53+h),o.material.opacity=(.73+.067*Math.cos(l*8.8))*(1-f))}}function n4(e,{period:t,offset:r,on:i,dusk:n,idle:a}){let s=(e+r)%t;return a+(1-a)*$e(s/n)*(1-$e((s-i)/n))}function Pd(e,t){let r=et(e),i=vt(r),n=[],a=tr(t);function s(l,c,h,d,f,x,v,m=0,g=!1){let u=10.7+a()*12.5,y={period:u,offset:a()*u,on:u*(.57+a()*.25),dusk:.78+a()*.85,idle:g?1:.009+a()*.016,last:-1};n.push(y),i.block(l,c,h,d,f,x,v,m,!0)}function o(){i.flush(!1);let l=r.children[0].geometry.getAttribute("color"),c=l.array.slice(),h=c.length/n.length;return d=>{let f=!1;for(let x=0;x<n.length;x++){let v=n[x],m=n4(d,v);if(Math.abs(v.last-m)<.0016)continue;let g=h*x;for(let u=g;u<g+h;u+=3)l.array[u]=.0028+c[u]*m,l.array[u+1]=.0051+c[u+1]*m,l.array[u+2]=.016+c[u+2]*m;f=!0,v.last=m}f&&(l.needsUpdate=!0)}}return{add:s,finish:o}}var e1=11098935,wr=15181137,a4=1658214,s4=2329479,o4=16755782,Si=14333829,vs=1581369,K0=[12876883,13471837,10506832,12230789,9987429,13204575,13282705];function J0(e,t,r,i,n,a,s,o,l=0){let{block:c,roof:h,drum:d}=e;c(r,i,n,a,s,a*.69,o);let f=n+a*.345;c(r,i+s-.28,n,a+.13,.11,a*.69+.1,Si),c(r,i+s-.15,n,a+.21,.18,a*.69+.23,vs),h(r,i+s,n,a+.32,.64,a*.69+.29,a*.61,.13,l%3===0?s4:8404786),c(r,i+s+.59,n,a*.65,.11,.16,wr);let x=Math.max(2,Math.floor(a/.62)),v=a/x,m=Math.max(1,Math.floor((s-.16)/1.03));for(let g=0;g<m;g++){let u=i+.31+(s-.15)*g/m;for(let y=0;y<x;y++){let p=r-a*.5+(y+.5)*v;c(p,u,f+.018,v*.57,.62,.056,vs),(g+2*y+l)%5!==0&&(t.add(p,u+.045,f+.052,v*.4,.51,.034,(y+g)%2===0?16758619:16765828,0,g===0&&y===1),c(p,u,f+.082,.032,.61,.025,5451561)),c(p,u-.093,f+.084,v*.72,.12,.14,Si),y%2&&g===m-1&&ps(e,p,u+.46,f+.06,v*.235,.06,.1,Si,7)}}l%2&&c(r+a*.32,i+s+.12,n,.33,.73,.42,10376249)}function l4(e,t,r,i){let{block:n,drum:a,beam:s}=t,o=1.2,l=-7.78,c=(v,m,g,u)=>{a(v,m,g,u*.92,.93*u,14396787,16),a(v,m+u*.91,g,u*1.03,.13,wr,16);let y=[[0,1],[.23,.98],[.54,.81],[.73,.55],[.89,.18]];for(let p=0;p<y.length-1;p++){let[_,M]=y[p],[b,S]=y[p+1];a(v,m+u+.06+_*u,g,M*u,(b-_)*u,2128773,16,S*u);for(let E=0;E<16;E+=2){let w=(T,C)=>[v+Math.cos(Tt*E/16)*u*C,m+u+.065+T*u,g+Math.sin(Tt*E/16)*u*C];s(w(_,M),w(b,S),.023,14987367)}}a(v,m+1.88*u,g,.175*u,.21,wr,8,.1*u),a(v,m+1.96*u,g,.061,.39,wr,6,.02);for(let p=0;p<12;p++){let _=p*Tt/12,M=u*.92*Math.sin(_),b=u*.92*Math.cos(_);n(v+M,m+.16,g+b,u*.16,u*.46,.042,16761449,_,!0)}};n(o,.24,l,5.2,2.63,3.25,14855538),n(o,2.79,l,5.38,.21,3.47,wr);for(let v=-3;v<=3;v++){let m=o+v*.712;n(m,.36,l+1.65,.53,1.94,.11,2701132),r.add(m,.56,l+1.72,.287,1.38,.08,v%2?16758886:16765580,0,v===0),n(m,1.41,l+1.772,.295,.04,.02,7817290),n(m+.32,.32,l+1.87,.112,2.24,.25,16179106),ps(t,m,2.08,l+1.79,.268,.074,.28,Si,9)}c(o,2.96,l,1.6),c(o-1.99,2.91,l-.06,.777),c(o+1.92,2.91,l-.09,.769);let h=-2.66,d=-7.65;n(h,.21,d,1.51,5.42,1.59,11298129);for(let v of[-1,1])n(h+v*.69,.32,d+.79,.17,4.43,.16,Si);for(let v=0;v<4;v++)n(h,.98+v*.78,d+.8,.24,.49,.063,vs),r.add(h,.99+v*.78,d+.84,.108,.43,.024,o4,0,v===3);n(h,4.33,d,1.7,.21,1.73,Si),n(h,4.54,d,1.51,1.17,1.69,a4);for(let v of[-1,1])for(let m=-1;m<2;m++)n(h+m*.61,4.58,d+v*.79,.116,1.17,.162,Si);n(h,5.61,d,1.66,.16,1.85,Si),t.roof(h,5.77,d,2.04,1.52,2.15,.087,.087,1143413),a(h,7.26,d,.035,.44,wr,6);let f=et(e,h,5.5,d+.7),x=vt(f);x.drum(0,-.58,0,.298,.115,wr,12,.28),x.drum(0,-.48,0,.267,.39,16760152,12,.135),x.drum(0,-.65,0,.075,.12,16764261,6),x.flush(),i.push((v,m)=>f.rotation.z=Math.sin(v*9)*m*.46)}function Q0(e,t,r=!1){let{block:i}=e,n=r?11569775:14199160,a=r?.42:.13,s=r?10:7;for(let o=-s;o<=s;o++){let l=o*.215,c=a+Math.cos(o*Pt/(s*2+1))*(r?.522:.33);i(l,c-.34,t,.226,.34,1.32,Dt(n,o%2?.96:.89));for(let h of[-1,1])i(l,c-.09,t+h*.6,.223,.146,.225,Si),!(!r&&Math.abs(o)>5)&&(o%2||i(l,c+.053,t+h*.6,.112,.33,.097,12290907),i(l,c+.367,t+h*.6,.217,.093,.155,wr))}}function c4(e,t){let r=et(e,-.15,-.47,4.71),i=vt(r);for(let n=-8;n<=8;n++){let a=Math.abs(n)/8,s=Math.sin(n*.31)*.09;i.block(s,.11*a,0+n*.201,.87-.61*a*a,.19+.18*a**4,.21,vs);for(let o of[-1,1])i.block(s+o*(.397-.298*a*a),.19+.11*a+.18*a**4,n*.201,.07,.097,.205,wr)}i.block(0,.26,0,.62,.099,.6,10237760),i.beam([-.24,.28,-.5],[.33,1,-.5],.039,wr),i.beam([.34,1,-.5],[.36,-.19,1],.034,e1),i.beam([.05,.24,1.58],[.18,.83,1.71],.046,wr),i.beam([.05,.24,-1.58],[-.18,.92,-1.71],.052,wr),$n(r,i,0,.32,-.89,.53,16762218,!0),i.flush(),t.push(n=>{r.rotation.y=.143+Math.cos(n*.29)*.074,r.rotation.z=.044*Math.sin(n*.89),r.position.y=-.53+.046*Math.sin(n*1.43),r.position.z=4.81+.37*Math.cos(n*.41)})}function u4(e,t,r,i,n,a){let s=[14189366,2918301,10046557,3507828,9716298,2396297,13994056,5596067][a],o=et(e,r,.124,i-.47);o.rotation.y=-n*.87;let l=vt(o);l.block(0,.03,-.27,1.76,2.01,.56,9326903),l.block(0,.14,.04,1.54,1.71,.06,5713206),l.block(0,.49,.074,1.45,1.17,.039,16758602,0,!0);for(let f=-2;f<=2;f++)l.block(.263*f,.39,.124,.055,1.39,.079,vs);for(let f=0;f<4;f++)l.block(0,.41+.29*f,.113,1.44,.043,.07,e1);for(let f of[-1,1])l.block(f*.83,.04,.12,.117,1.97,.18,5647409);l.block(0,.18,.29,1.84,.54,.59,7026480),l.block(0,.67,.36,1.96,.11,.72,Si);for(let f=-3;f<=3;f++){let x=f%2?s:16764816;l.block(f*.296,1.91,.28,.296,.086,1.33,x,[.34,0,0]),l.block(f*.296,1.54,.89,.298,.25,.093,x),l.stone(f*.22,.87,.42,.125,.128,.13,15897385,f)}for(let f of[-1,0,1]){let x=f*.426;a%4===1?(l.block(x,.75,.51,.379,.118,.34,9521220),l.block(x,.875,.52,.334,.129,.31,15978644),l.block(x,.998,.5,.355,.09,.355,3552333)):a%4===2?(l.drum(x,.789,.417,.14,.209,10044458,6,.172),l.stone(x,.971,.4,.153,.21,.141,4626798,f),l.stone(x+.055,1.087,.415,.075,.111,.091,15716699,f)):a%4===3&&(l.block(x,.792,.411,.272,.31,.25,11826492),l.block(x,.8,.54,.055,.31,.019,16765044))}l.flush();let c=et(o,0,1.81,.178),h=vt(c);for(let f=0;f<9;f++)h.block(0,-.121*(f+1),0,1.51,.108,.053,f%2?9064505:5779770);for(let f of[-1,1])h.block(f*.54,-1.04,.067,.09,.97,.08,wr);h.block(0,-.68,.08,1.54,.113,.08,15381094),h.block(0,-.69,.159,.221,.266,.06,15313987),h.block(0,-.685,.194,.071,.115,.023,4993076),h.flush(!1);let d=Vt(o,0,1.22,.39,2.6,16757592,.46);return f=>{c.scale.y=Math.max(.011,f),d.material.opacity=.44*(1-f)}}function t1(e,t,r){let i=vt(e),n=tr(293),a=[],s=fs(e,405575,1277569,16759371,-.54,-14,!1,!0),o=t?4.77:6.74,{block:l,beam:c}=i,h=et(e,0,.135,-1.03);h.scale.set(1,.61,.766);let d=vt(h),f=Pd(h,248),x=Pd(e,895);l4(h,d,f,a);for(let m of[-1,1]){for(let y=0;y<7;y++){let p=m*(4.56+y*2.31),_=-7.44-n()*1.27;J0(d,f,p,.21,_,2.26,1.94+n()*2.82,K0[(y+(m>0?1:3))%7],y+3)}d.block(m*9,-1,-7.38,18,1.22,3.8,5388106);for(let y=0;y<23;y++)d.block(m*(.4+y*.81),-.49,-5.45,.79,.75,.31,y%2?7889240:9990753),y%3===0&&$n(h,d,m*(.4+y*.81),.24,-5.45,.72,16757581);for(let y=0;y<10;y++){let p=m*(o+1.55+.23*Math.sin(y)),_=-4.58+y*2.19,M=2+n()*.54;J0(i,x,p,.09,_,M,1.88+n()*2.06,K0[(y+(m>0?5:2))%7],y+2)}let g=1.135,u=o+1.55;l(m*(g+u)*.5,-1.3,4.33,u-g,1.38,17.6,7689050);for(let y=0;y<36;y++){let p=-4.17+y*.495,_=m*1.23;l(_,-.36,p,.23,.54,.495,y%2?Si:12423788);for(let M=0;M<9;M++){let b=1.67+.6*M;if(b>u-.25)continue;let S=b<o-.32;l(b*m,.074,p,.598,.052,.49,Dt(S?4351095:6569289,.75+.39*n())),M===0&&l(b*m,.129,p,.058,.01,.49,12682825),M===4&&y%2===0&&l(b*m,.13,p,.12,.01,.12,13474402,.78)}y%6===1&&(i.drum(_,-.81,p,.086,1.21,vs,8),i.drum(_,.31,p,.1,.083,wr,8))}}a.push(f.finish(),x.finish()),d.flush(),Q0(i,-3.82,!0),Q0(i,r.length<7?2.24:1.42),c4(e,a);for(let m of[-1,1]){for(let g=0;g<4;g++){let u=m*(4.78+g*2.26);Vt(e,u,1.08,-5.52,2.9,16756810,.45)}for(let g=0;g<13;g++){let u=m*(o+.2),y=-3.2+g*1.13;i.drum(u,.12,y,.24,.34,11362120,7,.29);for(let p=0;p<5;p++)i.stone(u+(n()-.5)*.54,.54+n()*.29,y+(n()-.5)*.52,.22,.24,.18,p%2?5150310:3636572,p)}}let v=r.map(({x:m,z:g,side:u},y)=>{let p=u*(t?4.42:5.98),_=u4(e,i,p,g,u,y);rr(e,p-u*.95,.161,g,3.1,2.71,16750142,.55);let M=m-u*(t?.79:1.18),b=g-.51,S=et(e,M,.11,b),E=vt(S);E.drum(0,0,0,.055,1.51,4271153,6),E.beam([0,1.51,0],[-u*.41,1.51,0],.041,wr),E.flush(!1);let w=et(S,-u*.31,1.5,0),T=vt(w);T.drum(0,-.623,0,.165,.082,8474928,8),T.drum(0,-.546,0,.194,.331,y%2?16760153:16750918,8,.2,!0),T.drum(0,-.212,0,.16,.055,wr,8),T.drum(0,-.16,0,.026,.16,wr);for(let U=0;U<3;U++)T.drum(0,-.51+U*.124,0,.202,.018,13327134,8);T.drum(0,-.695,0,.032,.098,9317422,6),T.flush();let C=Vt(w,0,-.36,.15,1.99,16756808,.42),R=rr(e,m,.155,g,3.28,3.82,16695139,.11),A=Vt(e,m,.78,g,2.72,7798753,0),L=0;return(U,P)=>{let z=P.focus===y&&P.state==="speak",I=P.gone.has(y),O=I&&P.history.includes(y),V=P.active===y&&["caught","miss"].includes(P.state),W=z?.68+.26*(1-$e(P.age/1.3)):0;L=P.still||P.snapLights?W:Mt(L,W,1-Math.exp(-(z?32:12)*P.dt));let Q=L,be=P.subjects.length&&!P.subjects.includes(y)?$e((P.shot-.17)/.55):0;S.position.y=.11-be*1.89,w.rotation.z=.112*Math.sin(U*1.8+1.1*y),C.material.opacity=I?.05:Math.min(1,(P.spoken.has(y)?.42:.24)+Q+.07*Math.sin(U*2+y)),C.scale.setScalar(1.5+Q*1.9),R.material.opacity=I?.09:.12+Q,A.material.opacity=z?Q*.44:0,_(O?V?$e((P.age-(P.fixed?.23:1.51))/.42):1:0)}});for(let m=0;m<19;m++){let g=m/18,u=(m+1)/18,y=E=>[(E-.5)*14,2.26+5.34*(E-.5)**2,-4.72-.2*Math.cos(E*Tt)];if(i.beam(y(g),y(u),.017,3680056),m%2!==1)continue;let[p,_,M]=y(g),b=et(e,p,_,M),S=vt(b);$n(b,S,0,-.49,0,.76,16757590,!1),S.flush(!1),a.push(E=>b.rotation.z=.133*Math.sin(E*1.59+m))}return i.flush(),{floor:()=>.149,step(m,g){s(m,0,g),a.forEach(u=>u(m,g.state==="speak"?1-$e(g.age):0)),v.forEach(u=>u(m,g))}}}var oc=[6.08,26.76,52.55,75.22,96.15];function h4(e,t=!1){if(t)return{power:0,rumble:-1};let r=Math.floor(e/119),i=e-r*119,n=oc.length-1;for(;n>=0&&oc[n]>i;)n--;if(n<0)return{power:0,rumble:-1};let a=i-oc[n],s=r*oc.length+n;return{power:a>=1.37?0:$e(a/.17)*(1-$e((a-.17)/1.2))**2,age:a,event:s,rumble:a>.83&&a<1.58?s:-1}}function d4(e){let t=tr(1204),r=[0,1,2].map(i=>{let n=[],a=(h,d,f,x,v)=>{let m=[[h,d,f]];for(let g=0;g<x;g++){let u=m[m.length-1];m.push([u[0]+(t()-.5)*v+.097,u[1]-.27-.36*t(),u[2]+t()*.072]),n.push(...u,...m[m.length-1])}return m},s=a(0,8,0,16,1.22);for(let h of[4,8,11])a(...s[h],4,1.54);let o=new er;o.setAttribute("position",new Ht(n,3));let l=new Nl({color:12970751,transparent:!0,opacity:0,depthWrite:!1,blending:Di,fog:!1}),c=new rd(o,l);return c.position.set([1.73,-3.76,.06][i],.05,-9.07),e.add(c),c});return i=>{r.forEach((n,a)=>{n.visible=i.power>.01&&i.event%3===a,n.visible&&(n.material.opacity=i.power*.84*(1-$e((i.age-.23)/.35)))})}}function f4(e,t,r,i,n,a){let l=[],c=[],h=[],d=et(e,t,i,r),f=new Ve(15058069),x=new Ve(n),v=new er;for(let u=0;u<=5;u++)for(let y=0;y<=11;y++){let p=y/11,_=u/5;l.push(0,0,0);let M=y<1||y===3||y===4&&u===2?f:x;if(c.push(M.r,M.g,M.b),y&&u){let b=u*12+y,S=b-1,E=S-11-1,w=E+1;h.push(b,S,E,b,E,w)}}v.setIndex(h);let m=new Ht(l,3);m.setUsage(hn),v.setAttribute("position",m),v.setAttribute("color",new Ht(c,3));let g=new Ft(v,new fo({side:lr,vertexColors:!0,flatShading:!0}));return g.frustumCulled=!1,d.add(g),u=>{let y=.54+.22*Math.sin(.93*u+a)+.19*Math.sin(1.85*u-.4*a);for(let p=0;p<=5;p++)for(let _=0;_<=11;_++){let M=_/11,b=p/5,S=1.47-.32*Math.sin(Math.PI*b),E=6.9*M-4.9*u+.33*b+a+.86*Math.sin(1.1*u);m.setXYZ(p*12+_,-M*(S-.079*Math.sin(E)-.04*b),-.633*b-.23*M*(.98-y)+M*.066*Math.cos(E),M*(.07+Math.sin(E)*.23+y*Math.cos(E*1.42)*.049))}m.needsUpdate=!0,v.computeVertexNormals()}}function r1(e,t,r){let i=[];for(let n of[-1,1]){let a=n*(r+1.04),s=-4.16+(n>0?.26:.05),o=n>0?2.72:2.51;t.drum(a,.14,s,.101,.29,1057075,8),t.drum(a,.41,s,.032,o-.29,11637090,7,.023),t.drum(a,o+.08,s,.063,.096,16767866,7,.039,!0),i.push(f4(e,a,s,o,n>0?14242109:13519422,n*3.66))}return n=>i.forEach(a=>a(n))}function p4(e,t){let r=tr(1326),i=t?910:1420,n=t?19:33,a=Array.from({length:i},()=>[(r()-.5)*n,r()*26-12.26,r()*13.4,8.1+3.7*r(),.082+r()*.257,r()]),s=new er,o=new Qt(new Float32Array(i*6),3).setUsage(hn);s.setAttribute("position",o);let l=[];for(let d of a){let f=.11+.69*d[5];l.push(f*.31,f*.49,f*.7,f*.07,f*.11,f*.19)}s.setAttribute("color",new Ht(l,3));let c=new Nl({vertexColors:!0,transparent:!0,opacity:.54,blending:Di,fog:!1,depthWrite:!1}),h=new rd(s,c);return h.frustumCulled=!1,h.renderOrder=5,e.add(h),(d,f,x)=>{if(h.visible=!f.still,!h.visible)return;let v=.24+.063*Math.sin(d*.91)+.031*Math.cos(d*.43);for(let m=0;m<i;m++){let[g,u,y,p,_]=a[m],M=(y+d*p)%13.4,b=12.64-M,S=g-v*(M-7),E=u+M*.047;o.setXYZ(m*2,S,b,E),o.setXYZ(m*2+1,S+v*_,b+_,E-.047*_)}o.needsUpdate=!0,c.opacity=(.53+x.power*.14)*(1-.34*f.shot)}}function i1(e,t){let r=p4(e,t),i=d4(e),n=null,a=-1;return(s,o)=>{n===null&&(n=s);let l=h4(s-n,o.still);return r(s,o,l),i(l),l.rumble>=0&&l.rumble!==a&&(a=l.rumble,o.onThunder?.()),l.power}}var Ir=1515573,fa=3359573,cc=9978426,mn=13469516;var xs=16762216,n1=12749918,s1=.001,o1=.156,uc=s1+o1,Ud=1.27,kd=-4.65,l1=.36,c1=47,Nd=.177;function m4(e,t,r,i,n){let a=r*i,s=a+r*1.09,o=$n(e,t,s,uc,n,.87,xs,!0,!0),l=rr(e,o.position.x,uc+.006,o.position.z,3.18,3.18,16756050,.43),c={left:Math.max(-.5,(a-Ud-s)/l.scale.x),right:Math.min(.5,(a+Ud-s)/l.scale.x),low:Math.max(-.5,(n-kd-(c1-1)*l1-Nd)/l.scale.y),high:Math.min(.5,(n-kd+Nd)/l.scale.y)},h=l.geometry=l.geometry.clone(),{position:d,uv:f}=h.attributes;for(let x=0;x<d.count;x++){let v=d.getX(x)<0?c.left:c.right,m=d.getY(x)<0?c.low:c.high;d.setXY(x,v,m),f.setXY(x,v+.5,m+.5)}l.userData.deckClip=c}function a1(e,t,r,i=1){let{beam:n,block:a}=e;for(let o of[-1,1]){let l=t+1.06*o;n([l,.27,r],[t+.31*o,3.05,r],.14,12278070,!1,!0),n([l,.27,r-.7],[t+.31*o,3.05,r-.7],.14,12278070,!1,!0),n([t-.9,.8,r],[t+.42,2.64,r],.055,fa)}a(t,3,r-.36,1.95,.18,1.46,Ir),a(t-.64*i,3.18,r-.41,.61,.74,1.1,10240303),a(t-.64*i,3.37,r+.17,.37,.35,.05,16758602,0,!0);let s=(o,l=0)=>[t+i*(o*5.41-.62),3.38+o*2.4+l,r];for(let o of[0,.36])n(s(0,o),s(1,o),.071,mn,!1,!0);for(let o=0;o<11;o++)n(s(o/11,o%2?.36:0),s((o+1)/11,o%2?0:.36),.046,cc);n(s(.08,.33),[t,5.6,r],.091,cc),n([t,5.6,r],s(.9,.38),.018,Ir),n(s(.98,.25),[t+i*4.68,4.1,r],.018,Ir),a(t+i*4.68,3.86,r,.19,.27,.16,mn)}function g4(e,t){let{drum:n,block:a,beam:s}=t;n(-1.18,0,-6.23,1.7,.36,fa,14),n(-1.18,.36,-6.23,1.32,.52,7693157,12,1.22);for(let v=0;v<4;v++){let m=1.13-v*.102;n(-1.18,.88+v*.86,-6.23,m,.86,v%2?11877171:13686483,14,m-.1);let g=.91+v*.86;for(let u of[.05,1.28,-1.27]){let y=-1.18+m*Math.sin(u),p=-6.23+m*Math.cos(u);a(y,g+.18,p,.18,.45,.064,Ir,u),a(y+.04*Math.sin(u),g+.23,p+.04*Math.cos(u),.095,.31,.03,xs,u,!0)}}n(-1.18,4.32,-6.23,.77,.26,Ir,14,1.27),n(-1.18,4.58,-6.23,1.27,.09,14787412,14),n(-1.18,4.67,-6.23,.768,.89,15308343,16,.768,!0);for(let v=0;v<14;v++){let m=Tt*v/14,g=Tt*(v+1)/14,u=(y,p,_)=>[-1.18+_*Math.sin(y),p,-6.23+_*Math.cos(y)];s(u(m,4.88,1.13),u(g,4.88,1.13),.018,Ir),s(u(m,4.64,1.13),u(m,4.88,1.13),.023,Ir),v%2||s(u(m,4.68,.79),u(m,5.63,.79),.063,Ir)}n(-1.18,5.55,-6.23,1.06,.16,Ir,14),n(-1.18,5.71,-6.23,1.07,.82,cc,14,.16),n(-1.18,6.48,-6.23,.091,.4,mn,7,.03);let o=et(e,-1.18,5.135,-6.23),l=et(o,0,0,.969),c=vt(l);c.block(0,-.247,-.085,.644,.49,.335,fa),c.block(0,-.216,.094,.526,.43,.047,mn),c.block(0,-.164,.13,.432,.328,.029,16775116,0,!0),c.flush(!1);let h=et(l,0,0,.15),d=Vt(h,0,0,.017,3.83,16767124,.96),f=wt(),x=wt();return{source:f,halo:d,aim(v){e.worldToLocal(x.copy(v)),o.rotation.y=Math.atan2(x.x- -1.18,x.z- -6.23);let m=Math.hypot(x.x- -1.18,x.z- -6.23)-l.position.z;return l.rotation.x=Math.atan2(o.position.y-x.y,m),h.getWorldPosition(f),f}}}function Dd(e,t,r,i,n,a){let{block:s,roof:o,beam:l}=e;s(t,0,r,i,n,2.75,a);for(let c=-2;c<=2;c++){let h=t+c*.17*i;s(h,.09,r+1.38,.058,n*.91,.096,7943983),s(h+.03,n+.03,r+.84,.039,.47,1.35,5465210,[.53,0,0])}s(t,.24,r+1.53,i+.12,.16,.17,7816515),s(t,.15,r+1.38,i+.07,.27,.14,fa),s(t,n-.2,r,i+.05,.21,2.83,Ir);for(let c=0;c<5;c++){let h=t+(c-2)*i*.19;s(h,.59,r+1.422,i*.138,n-.97,.094,Ir),c%3!==0&&(s(h,.73,r+1.478,i*.094,n-1.24,.039,xs,0,!0),s(h,n*.52,r+1.517,i*.097,.082,.037,fa))}o(t,n,r,i+.31,.85,3.19,i+.29,.21,3621979),s(t,n+.81,r,i+.43,.12,.26,mn);for(let c=0;c<8;c++){let h=t+i*(c-3.5)/8;l([h,n,r+1.59],[h,n+.83,r+.11],.026,fa)}s(t+.23*i,n+.39,r-.2,.36,.94,.41,6895928)}function v4(e,t,r){let i=et(e,t,-.61,r),n=vt(i);for(let a=-7;a<=7;a++){let s=Math.abs(a)/7,o=1.59-s**3*.89;n.block(0,0,.296*a,o,.43+.28*s,.302,Ir),n.block(0,.4+.28*s,.296*a,o,.12,.304,11817520),n.block(0,.52+.28*s,.296*a,o,.07,.304,13276506)}return n.block(0,.54,0,1.23,.76,1.46,8933444),n.block(0,.87,0,1.25,.31,1.48,xs,0,!0),n.block(0,1.19,0,1.43,.17,1.71,fa),n.block(.12,1.35,-.18,.43,.45,.47,11875636),n.beam([0,.64,1.06],[0,2.3,1.06],.039,13737570),n.beam([0,2.21,1.08],[0,.79,-1.83],.014,Ir),$n(i,n,0,1.95,1.08,.44,xs,!1),n.flush(),a=>{i.rotation.y=-.46+Math.cos(a*.32)*.046,i.rotation.z=Math.sin(a*1.42)*.043,i.position.y=-.62+.049*Math.sin(a*1.84)}}function lc(e,t,r,i,n){e.block(t,r,i,n,n,n,10048306);for(let a of[-1,1])e.block(t+a*n*.41,r,i+n*.52,.081,n,.07,13079383),e.block(t,r+n*(.5+.39*a),i+n*.52,n,.089,.07,13603412);e.beam([t-n*.34,r+.07,i+n*.54],[t+n*.34,r+n-.07,i+n*.54],.071,15510883,!1,!0);for(let a=-1;a<2;a++)e.block(t+a*n*.33,r+n,i,n*.302,.023,n*.98,11892040)}function x4(e,t){let r=Ql(.115,1.12,.44,.92),i=wt(0,1,0),n=wt();return e.add(r),(a,s,o)=>{n.subVectors(t,a),r.scale.y=n.length()+o,r.quaternion.setFromUnitVectors(i,n.normalize()),r.position.copy(t).addScaledVector(n,-r.scale.y*.5),r.material.uniforms.power.value=s,r.visible=s>.001}}function u1(e,t,r){let i=tr(901),n=vt(e),a=fs(e,464171,2711685,16756582,-.56,-13.5,!0),s=i1(e,t),o=t?2.89:4.69,{beam:l,block:c,drum:h}=n,d=et(e),f=vt(d),x=r1(d,f,o);f.flush(),d.traverse(Gn),c(0,-1,-6.8,36,1.15,4.44,1976634),c(0,.09,-6.8,36,.18,4.56,3293261);for(let S=0;S<45;S++)c(S*.8-17.6,0,-4.52,.49,.23,.18,S%2?mn:Ir);let v=et(e,0,.08,-1.91);v.scale.set(1,.798,.652);let m=vt(v),g=g4(v,m);Dd(m,1.96,-6.78,3.78,1.99,cc),Dd(m,-5.51,-6.86,4.44,2.25,6374231),Dd(m,10.08,-7.47,4.8,1.75,5325139),a1(m,6,-6.46,-1),a1(m,-9.36,-6.4,1);for(let S=-7;S<=7;S++){let E=S*1.77;S%3===0&&$n(v,m,E,(.27-v.position.y)/v.scale.y,-4.69,.81,16763494,!0,!0),Math.abs(S)>3&&(lc(m,E,.269,-5.05,.81),S%3===0&&lc(m,E,1.08,-5.05,.71))}m.flush();let u=[];for(let S of[-1,1]){c(S*o,-.254,3.62,2.47,.29,16.95,4074293);for(let E=0;E<c1;E++){let w=kd+l1*E;c(S*o,s1,w,2*Ud,o1,Nd*2,Dt(E%2?7164512:8610134,.82+i()*.24));for(let T of[-1,1]){let C=S*o+T*1.11;c(C,.156,w,.028,.011,.041,mn),E%5===1&&(h(C,-.9,w,.128,1.51,4730422,9),h(C,.44,w,.142,.097,12552791,9),h(C,.56,w,.133,.06,13146986,9))}if(E%5===1&&E<46){let T=S*(o+1.11),C=.459,R=[T,C-.26,w+.9];l([T,C,w],R,.029,n1),l(R,[T,C,w+1.8],.029,n1)}}for(let E=0;E<7;E++){let w=S*(o+1.62+i()*.45),T=1.4*E-1.45;E===3||E===4||(c(w,-.34,T,1.44,.46,1.35,7818040),lc(n,w,.13,T,.88),E===2&&lc(n,w,1.04,T,.64))}for(let E of[-3.7,3.32,9.31])m4(e,n,S,o,E);t||u.push(v4(e,8.9*S,2.25+S*1.3))}for(let S of[-2.79,9.37]){c(0,-.315,S,o*2,.36,1.48,5388354);let E=2*o-2.61,w=Math.round(E/.36);for(let T=0;T<w;T++)c((T-(w-1)/2)*E/w,.041,S,E/w-.009,.117,1.52,T%2?7492966:5588054);for(let T of[-1,1])for(let C=0;C<10;C++){let R=(C-4.5)*E/10;c(R,.167,S+T*.69,E/10,.048,.1,C%2?15643481:3880768)}}let y=r.map(S=>{let E=S.x-.89*S.side,w=S.z+.22;n.block(E,.16,w,.169,.24,.28,Ir);let T=et(e,E,.4,w),C=vt(T);return C.block(0,0,0,.14,.16,.24,xs,0,!0),C.flush(!1),Vt(T,0,.08,0,1.16,16763248,.5)});n.flush();let p=wt(0,.38,1),_=x4(e,g.source),M=Vt(e,0,0,0,1.25,16762734,.17),b=rr(e,0,uc+.007,0,2.38,2.38,16764549,0);return{floor:()=>.188,step(S,E){let w=s(S,E);x(S),a(S,w,E),u.forEach(O=>O(S));let T=r[E.focus],C=!T&&!E.still&&E.state==="waiting",R=C?Math.sin(S*.42):0,A=T||{x:R*(o+1.04)-.7*R*R,z:1-5.04*R*R+.13*R},L=E.height||1.94,U=wt(A.x,T?.188+L*.58:.38+1.9*R*R,A.z);p.lerp(U,E.still||E.snapLights?1:1-Math.exp(-6.6*E.dt));let P=1-$e(E.age/1.27);g.aim(p);let z=Math.hypot(p.x-A.x,p.z-A.z),I=T?.45+P*.105:C?.36:.21;if(_(p,I*(1-E.shot*.31),T?L*.54:1),E.cast)for(let O of E.cast){let V=O.head.material.userData.keyLight;if(V.w=0,O.i!==E.focus||O.vacant)continue;let W=g.source.clone().sub(U).normalize();V.set(W.x,W.y,W.z,(1-$e(z/1.45))*(.82+.29*P))}return M.position.copy(p),M.material.opacity=T?(.1+P*.06)*(1-$e(z/1.5)):0,g.halo.material.opacity=(.63+.066*Math.sin(S*1.22)+P*.12)*(1-E.shot*.54),b.position.set(p.x,uc+.007,p.z),b.material.opacity=E.focus<0?0:(.48+P*.24)*(1-$e(z/.67)),y.forEach((O,V)=>{O.material.opacity=V===E.focus?.65:.05}),w}}}function h1(e){let t=et(e.right,0,-.427,.028),r=et(t),i=vt(r);i.block(0,-.087,.12,.148,.151,.52,3158335),i.block(0,.044,.166,.164,.125,.69,14082787),i.block(0,.072,.49,.142,.084,.134,5595770),i.block(0,.079,.57,.087,.072,.025,2303546),i.block(0,-.241,-.02,.118,.25,.151,6895149),i.block(0,-.153,.177,.063,.082,.11,mn),i.block(0,.17,.426,.053,.036,.035,Ir),i.block(0,-.011,.055,.17,.061,.381,mn),i.flush();for(let a of r.children)a.material=e.right.material;r.scale.setScalar(1.23),t.visible=!1;let n=et(r,0,.084,.61);return{wrist:t,hand:r,tip:n}}function d1(e,t){let r=[];function s(p){t.block(p,.464+1.02,-3.13,.195,.55,.076,3351347);for(let w of[.464+1.071,.464+1.49])t.block(p,w,-3.13+.046,.091,.046,.027,12880970);t.beam([p,.464+1.16,-3.13],[p,.464+1.35,-3.13+.3],.046,3351347),t.beam([p,.464+1.31,-3.13],[p,.464+1.35,-3.13+.3],.037,3351347),t.beam([p,.464+.94,-3.13+.19],[p,.464+1.73,-3.13+.378],.058,7880755,!1,!0),t.drum(p,.464+1.285,-3.13+.272,.096,.106,3351347,8),t.drum(p,.464+1.58,-3.13+.353,.085,.197,3351347,8,.161),t.drum(p,.464+1.636,-3.13+.354,.126,.046,12880970,8,.142),t.drum(p,.464+1.764,-3.13+.365,.162,.069,3351347,8,.176);for(let w=0;w<5;w++){let T=w*Tt/5,C=.133*Math.cos(T),R=.133*Math.sin(T);t.drum(p+C,.464+1.791,-3.13+.36+R,.026,.109,12880970,5,.011)}let b=1.809+.464,S=Vt(e,p,b+.239,-3.13+.418,2.52,16747301,.68),E=Vt(e,p,b+.03,-3.13+.246,2.94,16349212,.31);r.push({x:p,y:b,z:-3.13+.356,halo:S,light:E,seed:r.length*2.37,power:1})}let o=new er,l=new Qt(new Float32Array(1080),3).setUsage(hn),c=new Qt(new Float32Array(l.array.length),3).setUsage(hn);o.setAttribute("position",l),o.setAttribute("color",c),o.setAttribute("normal",new Qt(new Float32Array(l.array.length),3));let h=new Ft(o,new dn({vertexColors:!0,side:lr}));h.frustumCulled=!1,e.add(h);let d=new Ve(16732950),f=new Ve(16755995),x=new Ve(16766023),v=new Ve(16774318),m=0,g=(p,_,M,b)=>{l.setXYZ(m,p,_,M),c.setXYZ(m,b.r,b.g,b.b),m++};function u(p,_,M,b,S,E,w,T){for(let R=0;R<5;R++){let A=Tt*R/5,L=Tt*(R+1)/5,U=p+S*Math.sin(A),P=M+S*Math.cos(A),z=p+S*Math.sin(L),I=M+S*Math.cos(L),O=_+.32*b,V=E*.23;g(U,_,P,w),g(z,_,I,w),g(U+V,O,P,w),g(U+V,O,P,w),g(z,_,I,w),g(z+V,O,I,w),g(U+V,O,P,w),g(z+V,O,I,w),g(p+E,_+b,M-.031,T)}}function y(p,_){m=0;for(let M of r){let{x:b,y:S,z:E,seed:w}=M,T=_.still?1:$e((_.age-.118)/.315);_.state==="lose"?M.power=1-T:_.still||_.dt===0?M.power=1-_.loss:M.power+=(1-M.power)*(1-Math.exp(-7*_.dt));let C=.082*Math.sin(p*9.22+w)+.064*Math.sin(p*14.7+.71*w),R=Math.sin(2.36*p+.37*E)*.071+.049*Math.sin(p*6.34+w),A=M.power*1.055,L=A*(.558+C+_.march*.081),U=A*.129;M.halo.material.opacity=M.power*(.72+C+_.march*.15),M.light.material.opacity=M.power*(.29+C*.39),!(A<.008)&&(u(b,S,E,L,U,A*(.084+R),d,f),u(b-U*.695,S,E+.018,L*(.67-.96*C),U*.56,A*(-.071+R),f,d),u(b+U*.792,S,E+.041,L*(.49+.81*C),U*.47,A*(.086+R),x,f),u(b,S+.013,E+U*.74,L*.682,U*.608,A*(.032+R*.61),v,x))}h.visible=m>0,o.setDrawRange(0,m),m&&(l.needsUpdate=!0,c.needsUpdate=!0)}return{sconce:s,update:y}}function f1(e,t,r){let i=new er,n=new Float32Array(t*56*9),a=new Float32Array(n.length),s=new Qt(n,3).setUsage(hn),o=new Qt(a,3).setUsage(hn),l=new Qt(new Float32Array(n.length),3);i.setAttribute("position",s),i.setAttribute("color",o),i.setAttribute("normal",l);let c=new Ft(i,new dn({vertexColors:!0,side:lr}));c.frustumCulled=!1,e.add(c);let h=(r?[1183266,3019819,4594486,8793155,2496565,12272208]:[3156803,16048036,16773327,12695731,6842757,16755516]).map(v=>new Ve(v)),d=0;function f(v,m,g,u){let y=h[u];for(let p of[v,m,g])s.setXYZ(d,p.x,p.y,p.z),o.setXYZ(d,y.r,y.g,y.b),d++}function x({x:v,y:m,z:g,yaw:u,bank:y,scale:p,beat:_,fold:M}){let b=Math.cos(u),S=Math.sin(u),E=Math.cos(y),w=Math.sin(y),T=(I,O,V)=>{let W=E*I-w*O;return{x:v+p*(b*W+S*V),y:m+p*(w*I+E*O),z:g+p*(b*V-S*W)}},C=T(0,.099,.241),R=T(0,-.141,.034),A=T(0,.129,-.073),L=T(0,.016,-.412),U=Math.sin(_),P=Math.cos(_-.43),z=1-M;for(let I of[-1,1]){let O=(N,se,pe)=>T(I*N,se,pe),V=O(.129,.01,.035),W=O(r?.125:.188,-.064,r?-.4:-.57);f(R,C,V,0),f(V,C,A,1),f(R,V,W,r?0:3),f(A,V,W,r?4:1),f(L,W,A,0),r?(f(O(.101,.048,.132),C,O(.119,.259,.092),0),f(O(.101,.052,.119),O(.115,.231,.106),A,2)):(f(O(.065,.066,.19),C,T(0,.046,.39),5),f(R,O(.061,-.205,0),O(.108,-.207,.065),0));let Q=(N,se,pe)=>O(Mt(.09+(N-.1)*.086,N,z),Mt(.05-N*.106,se+(.26+.71*N)*U*N*.64,z),Mt(.08-N*.546,pe+.11*N*P,z)),be=Q(.36,.204,.065),me=Q(.596,.29,.179),$=Q(1.04,r?.051:.172,-.269),ie=Q(.824,r?.033:.08,-.195),ce=Q(.72,r?-.123:.043,-.348),de=Q(.534,r?-.039:.013,-.213),Y=Q(.421,r?-.174:.014,-.357),ee=Q(.285,-.091,-.224);f(V,be,ee,1),f(ee,be,me,r?1:2),f(ee,me,Y,r?0:3),f(Y,me,de,r?1:3),f(me,de,ce,r?2:4),f(me,ce,ie,r?1:0),f(me,ie,$,r?0:4);let ae=Q(.592,.248,.126);f(V,be,ae,2),f(be,me,ae,r?3:1),f(me,$,ae,r?3:4)}}return v=>{d=0;for(let m of v)m&&m.scale>.003&&x(m);c.visible=d>0,i.setDrawRange(0,d),d&&(s.needsUpdate=!0,o.needsUpdate=!0)}}var wi=tr(143705),m1=Array.from({length:32},(e,t)=>({start:.46+t*.047+wi()*.109,life:1.14+.41*wi(),x:(wi()-.5)*.51,y:1.886+.193*wi(),z:-3.98-.14*wi(),arc:2.81+wi()*4.97,rise:.61+wi()*2.48,side:t%2?-1:1,depth:4.38+wi()*1.31,seed:wi()*Tt,speed:21+wi()*10,size:.167+wi()*.119+(t%7===4?.076:0)}));function _4(e){let t=[];for(let r of m1){let i=(e-r.start)/r.life;if(i<0||i>1)continue;let n=Math.sin(i*9+r.seed),a=$e((i-.06)/.69),s=r.size*(.68+.81*a)*$e(i/.09)*(1-$e((i-.813)/.187)),o=r.x+r.side*(r.arc*i**1.62+n*.17*a),l=r.y+1.39*i+r.rise*i**1.71+.133*a*Math.sin(14*i+r.seed),c=r.z+i*r.depth;t.push({x:o,y:l,z:c,scale:s,beat:i*r.speed+r.seed,fold:0,yaw:r.side*(.078+.47*a),bank:r.side*(.14+.29*n)})}return t}var p1=[[-1.65,3.32,-3.65],[1.65,3.32,-3.65],[-3.55,2.65,-5.61],[3.55,2.65,-5.61],[-.55,3.32,-3.65],[1.1,3.32,-3.65]];function y4(e){return[0,1,2,3].map(t=>{let r=11.6+t*.95,i=e/r+[.095,.017,.578,.857][t],n=Math.floor(i),a=(i-n)*r,s=t<2?t:4+t%2,o=t<2?3-t:2+t%2,l=p1[n%2?o:s],c=p1[n%2?s:o],h=3.11+t*.18,d=Math.min(1,a/h),f=$e(d),x=Math.sin(d*Pt),v=$e(d*8)*(1-$e((d-.81)/.19)),m=x*(1.35+t*.22)+v*.072*Math.sin(e*10.4+t),g=Math.sign(c[0]-l[0]);return{x:Mt(l[0],c[0],f),y:Mt(l[1],c[1],f)+m+.075,z:Mt(l[2],c[2],f)+x*(1.69+.22*t),yaw:g*(.72+v*.52)+.13*Math.sin(e*1.84+t),bank:v*Math.cos(Pt*d)*.246,scale:.368+t*.021,beat:e*(11.38+t*.47)+t*.531,fold:1-v}})}function g1(e){let t=f1(e,m1.length,!0),r=f1(e,4,!1);return(i,n)=>{let s=(n.still?0:1-$e(n.shot*2.2))*(1-$e(n.loss*2));r(s>0?y4(i).map(o=>({...o,scale:o.scale*s})):[]),t(!n.still&&n.state==="lose"?_4(n.age):[])}}function v1(e,t){let r=-t-8;return-.28+Math.min(4,r*.206)+.56*Math.sin(e*.39+t*.33)+.26*Math.sin(e*.82-t*.27)+.33*Math.cos(e*.24-t*.69)}function x1(e){let t=et(e),r=tr(2702),i=vt(t),{drum:n,beam:a,stone:s,tri:o}=i,l=(d,f,x,v,m)=>{n(d,f-.38*v,x,.081*v,1.19*v,3157303,5,.047*v);let g=4;for(let u=0;u<g;u++){let y=(.56-.083*u)*v,p=f+(.18+.38*u)*v,_=r()*Pt;n(d,p,x,y,v*(.81-.031*u),Dt(m,.82+u*.136),7,y*.09,!1,_),n(d,p-.07*v,x,y*.65,v*.11,Dt(m,.57),7,y*.97,!1,_)}},c=(d,f,x,v,m)=>{n(d,f-.37,x,.136*v,1.48*v,4928561,5,.073*v);for(let g=0;g<5;g++){let u=g*Tt/5,y=d+Math.cos(u)*v*.41,p=x+Math.sin(u)*v*.44;a([d,f+.36*v,x],[y,f+.87*v,p],.041*v,3681589),s(y,f+(1.06+r()*.31)*v,p,.54*v,.65*v,.61*v,Dt(m,.82+r()*.42),u)}s(d,f+1.52*v,x,.724*v,.72*v,.71*v,Dt(m,1.38),.29)};for(let d=-30;d<30;d++)for(let f=0;f<21;f++){let x=(m,g)=>[m*1.55,v1(m*1.55,-7.3-g*1.36),-7.3-g*1.36],v=Dt(f<3?4607285:1851205,.8+r()*.4);o([x(d,f),x(d+1,f),x(d+1,f+1)],v),o([x(d+1,f+1),x(d,f+1),x(d,f)],v)}let h=[{z:-22,h:2.19,t:[2504275,2570581,3230050],step:2.25},{z:-18.4,h:2.08,t:[2374222,2048075,3560298],step:1.87},{z:-15.45,h:1.85,t:[1786184,1261123,2511708],step:1.37},{z:-13.12,h:1.72,t:[2115396,3434078,1851717],step:1.14},{z:-11.28,h:1.51,t:[2318667,2314572,2643027],step:1.05},{z:-9.55,h:1.23,t:[3428161,4285255,6321990],step:1.18}];for(let[d,f]of h.entries())for(let x=-28;x<28;x+=f.step*(r()*.43+.78)){let v=f.z+r()*1.33-.5,m=v1(x,v)-.15,g=f.h*(.54+r()*.58+Math.abs(Math.sin(x*.47))*.3),u=f.t[Math.floor(r()*3)];d>2&&r()<.23&&Math.abs(x)>3.8?c(x,m,v,g*.92,r()>.5?10764330:11363113):l(x,m,v,g,u)}for(let d of[-1,1])for(let f=0;f<42;f++){let x=d*(11+r()*13),v=-7.5+r()*5.4,m=.69+r()*1.78;s(x,-.44,v,m*1.31,m*.96,m*1.34,4542794,f),f%6===0?c(x,.31,v,m*.72,12609585):l(x,.12,v,m*.78,f%2?2311236:3366226)}i.flush(!1)}var dc=11569266,_s=16768930,y1=16761699,li=14660708,b4=2574195,b1=2303044,M4=3746881,S4=7970130,So=[6247523,5785172,7953764,7692139,9663331];function pa(e,t,r,i,n,a,s,o=!1){let{drum:l,box:c,block:h,beam:d}=e,f=10,x=r+a;l(t,r,i,n*1.12,.41,8938588,f,n),l(t,r+.4,i,n,a-.38,13872518,f,n*.91),l(t,x-.32,i,n*.96,.095,14922603,f,n*1.04),l(t,x-.1,i,n*1.05,.16,_s,f,n*1.18),l(t,x+.06,i,n*1.19,.14,b1,f,n*1.26),l(t,x+.18,i,n*1.26,.09,li,f,n*1.25);for(let m=0;m<f;m++){let g=(m+.5)*Tt/f,u=Math.cos(g),y=Math.sin(g),p=t+n*.9*y,_=i+n*.9*u;h(p,x-n*1.38,_,n*.25,n*.88,n*.05,M4,g),(m%3||o)&&h(p+y*.027,x-n*1.29,_+u*.027,n*.13,n*.65,n*.052,y1,g,!0),a>2.55&&(h(p,x-n*2.5,_,n*.21,n*.47,n*.11,6047829,g),h(p+y*.065,x-n*2.5,_+u*.065,n*.08,n*.4,n*.03,16760938,g,!0))}for(let m=0;m<3;m++)l(t,r+.5+m*.27,i,n*(1.01-m*.008),.038,11831657,f);for(let m=0;m<f;m+=2){let g=Tt*m/f;h(t+n*.977*Math.sin(g),r+.06,i+n*.977*Math.cos(g),.12,a-.37,.16,14335125,g)}let v=x+.27;l(t,v,i,n*1.25,s*.26,b4,f,n*.77),l(t,v+.26*s,i,n*.79,s*.68,3101827,f,n*.11);for(let m=0;m<4;m++){let g=.29+m*.143,u=n*(.8-(g-.26)*1.016);l(t,v+g*s,i,u+.025,.057,4612487,f,u+.015)}l(t,v+.94*s,i,n*.145,.2,li,f,.01);for(let m=0;m<f;m+=2){let g=m*Tt/f,u=(y,p)=>[t+Math.sin(g)*n*p,y,i+Math.cos(g)*n*p];d(u(v,1.252),u(v+s*.26,.795),.018,li),d(u(v+s*.26,.795),u(v+s*.94,.11),.016,li)}return l(t,v+s,i,.025,o?.72:.29,16170337,6,.018),v+s}function w4(e,t,r,i,n,a){let{block:s}=e;s(t,i,a,r,n,1.44,dc),s(t,i+n-.18,a,r+.1,.15,1.54,_s),s(t,i+n-.4,a,r+.11,.12,1.58,9267029);for(let l=0;l<6;l++)for(let c=0;c<12;c++){if((l+5)*(c+11)%4===0)continue;let h=t-r/2+(c+.5+l%2*.38)*r/12;s(h,i+.12+l*.34,a+.721,.46,.31,.022,Dt(11834240,.81+(c+36)*l%13*.028))}let o=Math.max(1,Math.round(r/.64));for(let l=0;l<o;l++){let c=t-r/2+(l+.5)*r/o;s(c,i+n,a+.54,.36,.42,.46,14859405),l%2===1&&(s(c,i+.55,a+.735,.14,.68,.06,4666440),s(c,i+.68,a+.77,.066,.45,.04,16495441,0,!0),s(c-.54,i,a+.81,.18,n-.45,.29,13411451))}}function _1(e,t,r,i,n,a,s){e.block(t,r-a,i,n,a,.044,s),e.tri([[t-n*.5,r-a,i+.001],[t+n*.5,r-a,i+.001],[t,r-a-.35,i+.001]],s),e.block(t,r,i,n+.24,.08,.12,li);for(let l of[-1,1])e.block(t+l*(n*.5-.04),r-a,i+.031,.033,a,.023,li);let o=r-a*.49;e.tri([[t,o+.28,i+.034],[t-.129,o,i+.034],[t,o-.28,i+.034],[t+.129,o,i+.034]],_s,!0),e.block(t,o-.02,i+.04,.43,.04,.025,li)}function T4(e,t,r){let{block:n,drum:a,beam:s}=t;for(let b of[-1,1]){w4(t,5.8*b,6,.33,2.66,-4.65-1.5),pa(t,5.72*b,.24,-4.65-1.33,.88,3.26,1.46),pa(t,9.83*b,.09,-4.65-1.98,1.1,3.14,2),pa(t,3.5*b,.37,-4.65-2.37,.62,3.65,1.83),n(1.96*b,.31,-4.65,1.16,3.25,2.35,12884597),n(1.7*b,.33,-4.65+1.26,.32,2.14,.44,15710845),n(1.7*b,2.28,-4.65+1.25,.48,.18,.62,_s),n(1.64*b,.28,-4.65+1.3,.47,.35,.61,dc);let S=pa(t,2.58*b,.34,-4.65+.05,.72,3.12,1.67);r.push(yo(e,2.58*b,S+.32,-4.65,11872056,.76,.32,b)),_1(t,b*2.58,3.02,-4.65+.82,.65,1.17,9450308)}n(0,3.15,-4.65,3.8,.6,2.84,11831141),n(0,3.74,-4.65,4.52,.19,2.45,12292202),t.roof(0,3.92,-4.65-.1,4.19,1.21,1.85,3.51,.16,2111589),n(0,5.13,-4.65-.12,3.77,.08,.19,li);for(let b=-2;b<=2;b++){let S=b*.73;n(S,4.02,-4.65+.71,.38,.52,.21,13078627),n(S,4.14,-4.65+.84,.18,.29,.065,y1,0,!0),t.roof(S,4.54,-4.65+.68,.52,.26,.61,.12,.18,3161438)}for(let b of[-1,1])_1(t,b*1.85,3.78,-4.65+1.32,.54,1.31,10039602);t.tri([[-.25,3.55,-4.65+1.57],[0,3.81,-4.65+1.57],[.25,3.55,-4.65+1.57],[0,3.26,-4.65+1.57]],16764785,!0);for(let b=-3;b<=3;b++)n(b*.55,3.91,-4.65+1,.33,.32,.52,13014897);n(0,3.385,-4.65,3.04,.2,2.27,12028529);for(let b=0;b<21;b++){let S=Pt*b/21,E=Pt*(b+1)/21,w=(T,C)=>[C*Math.cos(T),2.02+C*Math.sin(T),-4.65+1.465];t.tri([w(S,1.36),w(S,1.6),w(E,1.6),w(E,1.36)],b%2?16305807:13931367)}ps(t,0,1.99,-4.65+1.175,1.36,.28,.5,16306331,17);let o=et(e),l=vt(o),c=-4.65-.5;l.block(0,.21,c,2.78,3.09,.12,13525293,0,!0);for(let b=0;b<8;b++)l.block(0,.293+b*.075,-4.65+.82-b*.175,2.67,.091,.191,Dt(16762485,.74+b*.045),0,!0),l.block(0,.369+b*.075,-4.65+.921-b*.175,2.5,.016,.015,16768920,0,!0);let h=[];for(let b=0;b<25;b++){let S=Pt*b/24;h.push([1.12*Math.cos(S),1.96+1.12*Math.sin(S),c+.08])}l.tri(h,16764006,!0),l.block(0,.86,c+.063,2.23,1.11,.04,16762213,0,!0);let d=[];for(let b of[-1,1]){for(let T=0;T<3;T++){let C=b*(.69+.237*T);l.block(C,.865,c+.147,.11,1.24-.053*T,.099,11818795),l.block(C,.87,c+.204,.027,1.18,.021,16771730,0,!0)}let S=et(e,b*1.332,.285,-4.65+1.112);d.push({leaf:S,sign:b});let E=vt(S),w=-b;for(let T=0;T<7;T++){let C=(T+.5)*.19,R=1.77+Math.sqrt(Math.max(.025,1.355**2-(1.332-C)**2));E.block(w*C,0,0,.19,R,.115,T%2?6896948:7685688),E.block(w*(C-.092),.002,.06,.009,R-.004,.011,4926514)}for(let T=0;T<3;T++){E.block(w*.664,.22+T*.72,.082,1.328,.103,.078,3220787);for(let C of[.185,.53,.89,1.18])E.block(w*C,.238+T*.72,.131,.064,.064,.035,li)}E.block(w*1.301,0,.08,.058,3.08,.071,li),E.drum(w*1.1,.897,.156,.086,.155,li,6),E.flush()}for(let b=0;b<8;b++){let S=b*Pt/4,E=(w,T)=>[T*Math.cos(w),1.95+T*Math.sin(w),c+.177];l.tri([E(S,0),E(S-.28,.253),E(S,b%2?.39:.606),E(S+.28,.253)],16773045,!0)}l.flush(!1);let f=o.children.map(({geometry:b,material:S})=>{let E=b.getAttribute("color"),w=E.array.slice(),T=new Float32Array(w.length);for(let C=0;C<w.length;C+=3){let R=w[C+1],A=b.getAttribute("position"),L=A.getY(C/3),U=A.getX(C/3),P=(1-.49*Math.min(1,Math.abs(U)/1.2))*(1-.21*Math.min(1,Math.abs(L-1.65))),z=R>.79,I=R>.68;T[C]=S.isMeshBasicMaterial?z?.045:I?.97:(.082+1.43*R*R)*P:.078,T[C+1]=z?.002:I?.089:.006+.016*R,T[C+2]=z?.018:I?.052:.031+.033*R}return{paint:E,gold:w,crimson:T}}),x=-1,v=new Ve(16719941),m=new Ve(16749363),g=Vt(e,0,2.52,-4.65+1.61,5.38,16713254,0),u=[-1,1].map(b=>Vt(e,b*1.17,1.77,-4.65+1.57,2.14,16714274,0));for(let b=0;b<11;b++){let S=Tt*b/11,E=Tt*(b+1)/11,w=(T,C)=>[Math.cos(T)*C,4.59+Math.sin(T)*C,-4.65+.98];t.tri([w(S,0),w(S,.42),w(E,.42)],b%2?14977848:16768124,!0),s(w(S,.43),w(E,.43),.047,li),s(w(S,.05),w(S,.4),.022,b1)}for(let b of[-1,1]){for(let S=0;S<4;S++){let E=b*(3.21+S*.62);n(E,.33,-4.65-.68,.42,1.71,.21,6768199),n(E,.58,-4.65-.56,.28,1.27,.1,3745081),n(E,.66,-4.65-.503,.17,1.07,.04,16757580,0,!0),n(E,1.15,-4.65-.473,.19,.061,.03,7422516),ps(t,E,2.05,-4.65-.67,.18,.057,.25,_s,7)}for(let S=0;S<23;S++){let E=b*(2.92+S*.19),w=1.81+.3*Math.sin(S*.73);S%4&&t.stone(E,w,-4.65-.71,.17,.42+.14*(S%3),.17,S%3?4544306:8623432,S*.41)}}let y=Vt(e,0,1.58,-4.65+1.63,5.1,16753203,.1),p=rr(e,0,.39,-4.65+2.38,5,4,16756304,.24),_=new jm(16749363,4.5,6,1.35);e.add(_),_.position.set(0,1.9,-4.65+2.35),n(-.44,.44,-4.65-2.22,4.75,3.83,2.29,dc),t.roof(-.44,4.23,-4.65-2.22,4.92,.68,2.4,4.49,.1,3425643),pa(t,1.22,.54,-4.65-2.57,.74,3.72,1.87);let M=pa(t,-.74,.32,-4.65-1.8,.96,4.98,1.96,!0);return r.push(yo(e,-.74,M+.72,-4.65-1.8,12595768,1.27,.5)),pa(t,-1.23,.31,-4.65-3.22,.52,3.8,1.24),(b,S,E,w,T)=>{if(E!==x){for(let{paint:A,gold:L,crimson:U}of f){for(let P=0;P<L.length;P++)A.array[P]=Mt(L[P],U[P],E);A.needsUpdate=!0}x=E,_.color.copy(m).lerp(v,E),y.material.color.copy(_.color),p.material.color.copy(_.color)}for(let{leaf:A,sign:L}of d)A.rotation.y=-L*S*1.448;let C=T?0:$e((w-.14)/.61)*(1-$e((w-1.13)/1.47)),R=E*S*(.63+.33*C+(T?0:.04*Math.sin(b*5.4)));y.material.opacity=(.111+.37*S)*(1-.7*E),p.material.opacity=.16+S*.68,g.material.opacity=R*.35,u.forEach(A=>A.material.opacity=R*.3),_.intensity=2+S*(8.15-3.1*E)+R*4.4}}function hc(e,t,r,i,n,a){e.drum(t,r,i,.12*n,n*.7,4664628,6);let s=a(),o=s>.72?[1453628,1593420,2650196]:s>.26?[1455672,2122583,5870940]:[2702660,3234640,5864257];for(let l=0;l<3;l++)e.drum(t,r+(.29+l*.46)*n,i,(.65-.12*l)*n,(.99-.07*l)*n,o[l],7,0,!1,a()*.82)}function E4(e,t,r,i,n,a){e.drum(t,r,i,.19*n,n*1.46,7355698,6,.12*n);for(let s=0;s<5;s++){let o=s*Tt/5,l=Math.cos(o)*.51*n,c=Math.sin(o)*.52*n;e.beam([t,r+.66*n,i],[t+l,r+1.32*n,i+c],.074*n,6108463),e.stone(t+l,r+1.45*n,i+c,.71*n,.7*n,.74*n,s%2?12143661:14709293,o)}e.stone(t,r+1.94*n,i,n*.91,.79*n,n*.9,15834425,.22);for(let s=0;s<5;s++)e.stone(t+(a()-.5)*n*1.55,r+(1.82+a()*.4)*n,i+(a()-.5)*n*1.6,n*.39,n*.31,n*.45,16760149,s)}function M1(e,t){x1(e);let r=vt(e),i=tr(181),n=[],a=d1(e,r),{block:s,drum:o,beam:l}=r,c=fs(e,869984,4230297,16562544,-.77,-9.95),h=et(e,0,.07,0),d=vt(h),f=T4(h,d,n),x=g1(e);for(let p of[-1,1])a.sconce(p*2.054);d.flush(),h.scale.set(1,.766,1),s(0,-2.3,-6.24,22,2.61,5.54,7821413),s(0,.24,-5.15,20,.09,4.2,10912103);for(let p=0;p<11;p++){let _=.34-p*.026;for(let M=-2;M<=2;M++)s(M*1.01,_-.15,-3.18+.34*p,.995,.15,.33,Dt(14923136,.83+i()*.21));s(0,_+.012,-3.18+.34*p,2.69,.012,.338,8991549);for(let M of[-1,1])s(1.178*M,_+.026,-3.18+.34*p,.053,.012,.336,14987105);for(let M of[-1,1])p===2||p===3||(s(M*2.61,_-.38,-3.18+p*.34,.32,.63,.35,9925471),s(M*2.61,_+.23,-3.18+p*.34,.39,.12,.35,15118464))}for(let p of[-1,1]){let _=t?4.82:6.52,M=.5*(_+2.45);s(M*p,-.74,-2.55,_-2.4,.95,2.13,7229522);for(let b=0;b<5;b++){let S=-3.41+b*.416;s(p*M,.143,S,_-2.45,.14+(4-b)*.02,.403,b%2?11637880:11438196)}s(p*M,.126,-1.39,_-2.45,.27,.22,14267261);for(let b=0;b<5;b++){let S=p*(2.86+b*(_-3.26)/4);s(S,.32,-1.38,.22,.26,.21,13410418)}rr(e,p*(_-.9),.357,-2.4,2.82,2.16,16760648,.22)}let v=t?4.94:8.44,m=t?11.35:9.3;s(0,-1.43,(m+.02)*.5,v*2,1.48,m+.18,7498072),s(0,.033,(m+.02)*.5,v*2,.046,m+.18,6516300);let g=Math.ceil(m/.58);for(let p=0;p<g;p++){let _=.18+p*.58;for(let M=-11;M<=11;M++){let b=(M+(p%2?.5:0))*.805;if(Math.abs(b)>v-.31)continue;let S=Math.abs(b),E=S<2.09||[.8,4.45,7.86].some(C=>Math.abs(_-C)<1.15),w=E?10649712:6709611,T=Math.abs(S-2.13)<.29;S>v-1.3&&!E&&i()<.43||s(b,.076,_,.804,.04+i()*.013,.578,Dt(T?11769461:w,.86+i()*.24))}}for(let p=0;p<18;p++)for(let _ of[-1,1]){let M=.34+p*.523;if(M>m)continue;let b=_*1.62;s(b,.132,M,.038,.008,.52,12883552),p%3===0&&s(b,.137,M,.144,.01,.144,14922852,.78539)}let u=t?4.3:3.83;for(let p=0;p<8;p++){let _=p*Pt/4,M=(S,E,w)=>[S*Math.sin(_+E),w,u+S*Math.cos(_+E)],b=p%2?1.31:1.89;r.tri([M(.09,0,.14),M(.62,-.4,.14),M(b,0,.14)],11175783),r.tri([M(.09,0,.14),M(b,0,.14),M(.62,.4,.14)],7624536)}for(let p of[-1,1]){for(let _=0;_<21;_++){let M=-6.95+_*.93,b=p*((M<-.4?10.4:v)+i()*.9),S=M<-.4?1.23:i()*.53;r.stone(b,S-1.7,M,1.6,1.82,1.9,So[_%5],i()*Pt),r.stone(b,S-.06,M,1.15,.34,1.62,Dt(S4,.77+i()*.28),_),(_+(p<0?1:0))%6===1?E4(r,b+p*.37,S,M,.89+i()*.46,i):_%4!==2&&hc(r,b+p*.31,S,M,.75+i()*.72,i)}for(let _=0;_<13;_++){let M=p*(3.3+_*.8);r.stone(M,-.58,-4.18,1.04,1.26,1.09,So[_%So.length],i()*3),_%3===1&&M*p>6&&hc(r,M,.49,-4.12,.6+i()*.48,i)}for(let _=0;_<11;_++){let M=.62+_*.89;if(M>m)continue;let b=p*(v-.19);if(s(b,.09,M,.31,.25,.83,8480340),s(b,.34,M,.36,.06,.85,13019e3),_%3===1)for(let S=0;S<8;S++){let E=i()*6.28,w=i()*.63;r.stone(b+Math.sin(E)*w,.26,M+Math.cos(E)*w,.24,.24,.2,Dt(6920536,.7+i()*.5),E)}}for(let _ of[.35,3.62,6.93,9.9]){if(_>m)continue;let M=p*(v-.38);s(M,.1,_,.47,.7,.48,dc),s(M,.8,_,.56,.11,.58,_s)}for(let _=0;_<80;_++){let M=p*(v-1.07+i()*1.35),b=i()*m,S=.12+i()*.19;r.stone(M,.126,b,.085,S,.1,i()<.25?16169030:6782542,i()*Tt)}for(let _=0;_<24;_++){let M=p*(1+i()*12);if(r.stone(M,-.99,m+.1+i()*1.8,1.4,1.06+i(),1.79,So[_%5],i()*Tt),_%6===0){let b=i()+.74,S=!t&&Math.abs(M)<v;hc(r,M,.06,m+1.22,S?.26*b:b,i)}}}for(let p=0;p<27;p++){let _=(i()>.5?1:-1)*(10.8+i()*11),M=i()*13-7;r.stone(_,-.59,M,2,1.3+i()*2,2.8,So[p%4],i()*Tt),hc(r,_,1.4,M,.77+i()*1.1,i)}r.flush();let y=[];for(let p=0;p<10;p++){let _=(p%2?1:-1)*(.68+i()*.39);rr(e,_,.27,-1.7+i()*.47,.49,.36,16764015,.14)}for(let p=0;p<8;p++){let _=-.16-p*.365,M=wd(_)+.048,b=rr(e,0,M,_,1.5,.42,16760656,0);y.push(b)}return{floor:wd,step(p,_){c(p);let M=_.gate||0;f(p,M,_.loss,_.age,_.still),x(p,_),a.update(p,_),n.forEach(b=>b(p)),y.forEach((b,S)=>b.material.opacity=$e(_.march*1.6-S*.085)*(.46+M*.42)*(1-_.loss))}}}var ma=[{sky:12111615,bounce:12940649,key:16765847,fog:12287364,accent:16761417,light:2.49,ambient:1.03},{sky:7916287,bounce:16755826,key:16766098,fog:480106,accent:6422495,light:1.91,ambient:1.27},{sky:9484525,bounce:6314640,key:10076668,fog:1585738,accent:16758113,light:1.31,ambient:1.08}];function S1(e,t){let r=new ns,i=new Hn(-12,12,8,-8,.05,120),n=new as(16770748,2.2),a=wt(),s=new Ve,o=new Ve,l=null;n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:48}),n.shadow.bias=-36e-5,n.shadow.normalBias=.022;let c=new Hl(14939391,15438952,1.9),h=new as(9364223,1.63);h.position.set(4,8,11),r.add(n,c,h);let d=0,f=0,x=0,v=0,m=1,g=!1,u=!1,y=0,p=null,_=0,M=0,b=null,S="",E,w,T,C,R=[],A=[],L=[],U="",P=0,z=-1,I=new Set,O=[],V=[],W=new Set,Q=[],be=0,me=0,$=0,ie=0,ce=!1,de=0,Y=null,ee=null,ae=!1,N=0,se=null,pe=!1,Te=0,fe=0,Ge=0,we=0,Ae,nt=[],Ie=null,Ze=-9,B=0,D=null,Z=-1,re=[],oe=null,le,Se=!1,ve=!0,De=1,ze=D0(),_e=()=>g?.012:_===0?.097:.038,ke=[M1,t1,u1];function We(k){let j=k.clone().project(i);return{x:(j.x+1)*d*.5,y:(1-j.y)*f*.5}}function je(){ce=!1,me=_e(),ie=0}function Re(){nt=L.map(ne=>({i:ne,x:R[ne].target.x,height:R[ne].height,radius:R[ne].radius})),Ae=B0(d,f,m,g,u,_,nt,be);let k=(x+7)/f,j=(v-24)/f,G=Math.max(...A.map(ne=>ne.z)),K=Math.sin(Ae.pitch)*G*m/f;Ae.horizon=Math.min(Ae.horizon+.038,j-K-.012),Ae.top=k,Ae.bottom=j,Ae.screenFocus=(k+j)*.5+.034,Ae.targetH=Math.max(Ae.targetH,2.55/Math.max(.36,(j-k)*.75)),Ie&&(Ie.eye=q(Ie.ids))}function ut(k,j,G=0){if(ae||pe){se=null,N=0;return}if(Math.abs(k-N)<1e-4){se=null,N=k;return}se={from:N,to:k,span:j,start:y+G}}function q(k){return j0(Ae,_,k.map(j=>({i:j,...A[j],height:R[j].height,radius:R[j].radius})))}function Ne(k){if(ae||pe)return;if(!k){if(!Ie)return;if(N<.001){N=0,Ie=se=null;return}(se?.to!==0||se.start>y)&&(ut(0,Math.max(.24,.48*N)),se&&(se.eye=Y));return}je();let j=q(k.ids),G=!!(Ie&&Y&&N>5e-4),K=k.action==="speech",ne=G?q0(Y,j):K?.92:Math.max(1.14,1.02+Math.abs(j.angle-Ae.yaw)*.49);Ie={...k,eye:j,span:K?1.02:ne},G?se={from:N,to:1,start:y,span:ne,eye:Y}:(N=0,ut(1,ne,K?.045:.09))}function Pe(){if(!se||y<se.start)return;let k=Kt((y-se.start)/se.span);se.progress=sc(k),N=Mt(se.from,se.to,se.progress),!(k<1)&&(se=null,N===0?Ie=null:Ie&&ut(0,Ie.span+.135,Ie.hold))}function Ke(){Ae.yaw=be;let k=Ld(Ae,_===0&&!Ie?N:0);if(G0(k,(be-_e())*(1-N),_===0&&M>=6,$*(1-N),g),_===0&&!Ie&&fe>0){let ne=fe*Te*N;k.height*=1+(g?.047:.236)*ne,k.ty+=(g?.19:.405)*ne}let j=se?.eye,G=se?.recover,K=G&&y<G.start+.44?Id(G.eye,k,sc((y-G.start)/.44)):j?Id(j,se.to===1&&Ie?Ie.eye:k,se.progress||0):Ie?X0(k,Ie.eye,N):k;Y=K,$0(i,K),r.fog&&(r.fog.color.set(_===0?7828106:ma[_].fog),r.fog.near=K.depth+(_===0?1.7:1.84),r.fog.far=K.depth+(_===0?17:20))}function Me(k,j,G=!0){let K=T.floor(j.z,j.x);k.root.position.set(j.x,K,j.z),k.home=wt(j.x,K,j.z),k.face=-Math.atan2(j.x,8)*.74,k.facing=k.root.rotation.y=k.face,k.target=k.home.clone(),k.start=k.home.clone(),k.mark.position.set(0,.015,0),k.motion=null}function ge(){w&&ms(w),w=et(r),E=bd();let k=ma[_];c.color.set(k.sky),c.groundColor.set(k.bounce),c.intensity=k.ambient,n.intensity=k.light,l=null,h.intensity=_===0?1.91:1.68,h.color.set(_===0?10220031:_===1?8899071:16765081),r.fog=new Im(k.fog,47.7,69.5),C=Z0(w,_,g),A=w0(_,M,g),T=ke[_](w,g,A),R=A.map((j,G)=>{let K=b.seats[G].avatar>=0,ne=ec(w,b.seats[G].avatar,A0(_,M,g),_===2);ne.i=G,ne.vacant=!K;let ye=new oa().setFromObject(ne.body,!0);return ne.height=ye.max.y,ne.radius=Math.max(.526,(ye.max.x-ye.min.x)*.55),_===0&&(ne.props=Y0(ne)),_===2&&(ne.gun=h1(ne),ne.body.traverse(Gn)),ne.shadow=rr(ne.root,0,.012,0,1.34,.89,1839653,.64,!0),ne.mark=rr(ne.root,0,.03,0,2.9,2.46,k.accent,0),Me(ne,j),ne}),Ye=Vt(w,0,_===0?1.18:1.37,_===0?-3.16:-3.85,5.34,k.accent,0),re=[]}let Ye;function rt(k,j,G,K,ne=!1){if(!(k>0&&j>0))return;let ye=g;d=k,f=j,x=Math.max(0,G),v=f-Math.max(0,K);let xe=ne?f+Math.min(214,d*.54):f;g=d/xe<.815||d<535&&d<xe*1.03,u=f<665,m=Math.min(C0(d,xe),(v-x-29)/12.8),m=Math.max(8,m),b&&(ye!==g?(ge(),Ci()):Re())}let jt=k=>-k.target.x*.27;function It(k,j=!1){let G=k?T0(L.length,g):L.map(xe=>R[xe].home),K=R.map(xe=>xe.root.position.clone()),ne=G.map(xe=>wt(xe.x,T.floor(xe.z,xe.x),xe.z)),ye=j||ae?null:Cd(K,L,ne,g);de=0,L.forEach((xe,Ee)=>{let Ue=R[xe];if(Ue.start.copy(K[xe]),Ue.target.copy(ne[Ee]),Ue.motion=null,Ue.hello=null,!ye)Ue.root.position.copy(Ue.target),Ue.facing=Ue.root.rotation.y=k?jt(Ue):Ue.face;else{let Oe=ye.get(xe);Ue.motion={trip:Oe,at:y},de=Math.max(de,Oe.delay+Oe.duration)}})}function Ar(k=!1){It(!0,k)}function Ur(){je(),be=_e(),$=N=0,se=Ie=Y=null,p=null}function Ci(){Ur(),ve=!0,De=1,Se=!1,P=y-12,de=B=0,Ze=-9,D=null;for(let k of R)Me(k,A[k.i]),k.hello=k.ping=null,k.fadeLevel=0;E=bd(),U=nc(b),b.departure&&!b.verdict&&Ar(!0),b.verdict&&(Se=!0),Te=Ge=["win","lose"].includes(U)?1:0,fe=we=U==="lose"?1:0,Re()}function Qi(k){U=k,we=fe,Ge=Te,P=y}function $o(){je();let k=!!Ie&&N>.001;if(Ar(ae),Re(),Qi("march"),Ie=null,ae||pe)return;if(k){for(let G of L)R[G].motion.at+=.46;de+=.46}let j=W0(Ae,nt,de,(G,K)=>{let ne=R[G.i];return ne.motion?Mo(ne.motion.trip,Math.max(0,K+y-ne.motion.at)):ne.target},T.floor);k&&(N=0,se=null),ut(1,j.span,Math.max(k?.48:0,j.delay)),k&&(se.recover={eye:Y,start:y}),de=Math.max(de,j.span+j.delay)+.08}let Ws=1.1,Ea=1.14;function Wo(){Se=!0;let k=L;if(!k.length)return;try{It(!1,ae)}catch{for(let G of k)Me(R[G],A[G]);return}let j=Math.max(1,de/Ea);for(let G of k)if(R[G].motion){R[G].motion.at=P+Ws;let K=R[G].motion.trip;K.duration/=j,K.delay/=j}}function Cn(){(N||Ie||se)&&Ur();for(let k of R)(k.motion||k.root.position.distanceToSquared(k.home)>1e-4)&&Me(k,A[k.i]),k.fadeLevel=0}function jo(k,j={}){if(!k||k.n<1||k.id<0||k.id>2)return;let G=b,K=k.id+"|"+k.n+"|"+k.seats.map(Xe=>Xe.avatar).join("."),ne=S!==K;if(!ne&&!j.restore&&G&&k.seq<G.seq)return;let xe=ne||!G||G.phase==="waiting"&&k.phase!=="waiting"||j.restore;S=K,b=k,_=k.id,M=k.n;let Ee=Q,Ue=!!oe;Q=j.chosen||[],oe=j.interactive||null;let Oe=!!j.still,Je=!!j.lock,ft=Oe&&!ae||Je&&!pe;if(ae=Oe,pe=Je,z=k.focus,I=new Set(k.seats.map((Xe,xt)=>Xe.out?xt:-1).filter(Xe=>Xe>=0)),V=k.route,W=new Set(k.done),O=k.caught,L=k.team.slice(),ee=k.result<0?null:k.result,ne&&ge(),_===0&&L.sort((Xe,xt)=>E0(A[Xe],A[xt])||Xe-xt),xe){Ci();return}ft&&(Ur(),ae&&k.departure&&(Se?Cn():Ar(!0)));let ot=G.phase!==k.phase||k.seq!==G.seq;oe&&(!Ue||ot)&&Cn();let Rt=nc(k)==="speak",ht=k.done.filter(Xe=>!G.done.includes(Xe));for(let Xe of ht)R[Xe].ping=y,Rt&&!k.ordered&&!ae&&(R[Xe].hello=y);if(k.phase==="select")for(let Xe of Q)Ee.includes(Xe)||(R[Xe].ping=y,js(Xe));k.total>G.total&&k.phase===G.phase&&(Ze=y);let He=k.action&&k.action.no!==G.action?.no;if(!ot&&!He&&k.focus===G.focus)return;if(Re(),k.departure){if(k.verdict)Se=!1,(!G.departure||U==="march")&&Ar(!0),Ie=null,Re(),Qi(k.verdict),!ae&&!pe&&(N<.95?ut(1,.55):se=null);else if(!G.departure)try{$o()}catch{Ar(!0),Qi("ready"),Ur()}return}G.departure&&(Cn(),Se=!1);let Bt=nc(k);if(Qi(Bt),!oe)if(Rt&&k.ordered&&z>=0&&!j.aiming)Ne({ids:[z],hold:1.72,action:"speech"});else if(_===1&&k.verdict&&ee!=null)Ne({ids:[ee],hold:1.3,action:k.verdict});else if(_===2&&k.duel&&k.duel.every(Xe=>Xe>=0))(!G.duel||k.duel.join()!=G.duel.join())&&Ne({ids:k.duel,hold:1.25,action:"pair"});else if(_===2&&He){let Xe=k.action.by;Xe>=0&&(R[Xe].ping=y);let xt=V.find(ri=>ri.from===Xe);Z=Xe,D=null,B=y+1.04,xt&&["take","aim","taser"].includes(k.action.kind)?(D=xt.to,B=y+2.32,Ne({ids:[xt.from,xt.to],hold:.86,action:"pair"})):Ne(null)}else Ne(null)}function js(k){let j=R[k];j&&!j.vacant&&!ae&&!I.has(k)&&!j.motion&&(j.hello==null||y-j.hello>=1.36)&&(j.hello=y)}function uu(k,j){if(pe||ae||U==="march")return;if(N>.001||Ie){Ne(null);return}ce=!0;let G=V0(k,j,g);me=_e()+G.yaw,ie=G.tilt}function hu(){(Ie||N>0)&&Ne(null)}function du(k){if(!Ie)return!1;if(k.gun&&V.some(Ee=>Ee.from===k.i))return!0;let j=i.top-i.bottom,G=Ee=>We(Ee.root.position.clone().add(wt(0,Ee.height*.55,0))),K=G(k),ne=f/j,ye=We(k.root.position).y-We(k.root.position.clone().add(wt(0,k.height,0))).y,xe=Ie.ids.map(Ee=>G(R[Ee]));if(Ie.action==="speech"){let Ee=R[Ie.ids[0]],Ue=We(Ee.root.position),Oe=We(Ee.root.position.clone().add(wt(0,Ee.height,0)));if((K.x<ye*.33||K.x>d-ye*.33)&&ye>(Ue.y-Oe.y)*.865)return!0}if(xe.length===2){let[Ee,Ue]=xe,Oe=Ue.x-Ee.x,Je=Ue.y-Ee.y,ft=Kt(((K.x-Ee.x)*Oe+(K.y-Ee.y)*Je)/(Oe*Oe+Je*Je||1)),ot=Math.hypot(K.x-Ee.x-ft*Oe,K.y-Ee.y-ft*Je),Rt=A[Ie.ids[0]].side===A[Ie.ids[1]].side,ht=A[Ie.ids[0]].z,He=A[Ie.ids[1]].z;if(Rt&&A[k.i].side===A[Ie.ids[0]].side&&A[k.i].z>Math.min(ht,He)&&A[k.i].z<Math.max(ht,He)||ot<Math.max(ne*1.43,ye*.76+10)||ye>ne*1.98||K.y>f*.63||Math.abs(ht-He)>5.5)return!0}return K.y+ye*.45>f*.78||ye>f*.52?!0:xe.some(Ee=>Math.abs(Ee.x-K.x)<ne*1.61&&Math.abs(Ee.y-K.y)<ne*2.16)}function fu(k,j,G){let K=k.i,ne=k.root.position,ye=!oe&&L.includes(K)||_===0&&U==="select"&&Q.includes(K),xe=K===z&&!oe,Ee=_===0&&!Ie&&["march","ready","win","lose","back"].includes(U),Ue=Ee?ye:!!Ie?.ids.includes(K),Oe=Ue?0:$e((N-.18)/.46),Je=N>.055&&Ie,ft=!Ue&&Je&&du(k),ot=Ee||ft?Oe:0,ht=Ie?.action==="speech"&&N>.18&&!ae?Mt(k.fadeLevel||0,ot,1-Math.exp(-G*(Ue?27:19))):ot,He=k.fadeLevel=ht>.994?1:ht<.006?0:ht,Bt=He>=1;k.root.visible=!Bt&&!k.vacant;let Xe=Ue?0:$e((N-.024)/.164);if(k.shadow.material.opacity=.64*(1-He),k.fade&&k.fade(1-He),Bt){re[K]=null,k.cover=null;return}let xt=_===2&&V.find(jr=>jr.from===K),ri=xt&&R[xt.to].root.position,ar=0,kr=k.face;if(k.motion){let{trip:jr,at:gu}=k.motion,vu=j-gu,Aa=Ad(jr,vu);if(ne.copy(Mo(jr,vu)),vu>=jr.delay&&Aa<1){ar=Math.sin(Aa*jr.length*5.17)*Math.min(1,Math.sin(Pt*Aa)*4);let Xf=jr.sample(Aa-.018),Zf=jr.sample(Aa+.018);kr=Math.atan2(Zf.x-Xf.x,Zf.z-Xf.z)}ne.y=T.floor(ne.z,ne.x)+.069*Math.abs(ar),(Aa>=1||ae)&&(k.motion=null,ne.copy(k.target),Ee&&ye&&!Se&&(kr=jt(k)))}else Ee&&ye&&!Se&&(kr=jt(k));_===1&&(kr=k.face*1.6,Ue&&(kr=Mt(kr,-Math.sign(ne.x)*.92,N))),_!==1&&Ie?.action==="speech"&&Ue&&(kr=Mt(k.face,Ie.eye.angle,N)),xt&&(kr=Math.atan2(ri.x-ne.x,ri.z-ne.z));let Wt=kr-k.facing;k.facing+=Math.atan2(Math.sin(Wt),Math.cos(Wt))*(ae?1:1-Math.exp(-11*G)),k.root.rotation.y=k.facing;let Cr=ae?0:Math.sin(j*1.59+K*1.72),Gr=k.ping!=null&&j-k.ping<.89&&!ae?Math.pow(1-(j-k.ping)/.89,2):0,Zt=I.has(K);if(k.head.rotation.z=k.body.rotation.y=k.left.rotation.y=k.right.rotation.y=0,k.head.rotation.y=Zt?-.42:Cr*.065,k.head.rotation.x=Zt?.29:Cr*.025,k.body.position.y=Zt?-.028:Cr*.009,k.left.rotation.z=-.115-(U==="speak"&&xe?.19:0),U==="speak"&&xe&&!ae&&(k.left.rotation.z-=N*(.216+.082*Math.sin(3.8*j))),k.right.rotation.z=.13,k.left.rotation.x=ar*.62,k.right.rotation.x=-ar*.62,k.gun){let jr=xt?1:0;k.cock=ae?jr:Mt(k.cock||0,jr,1-Math.exp(-11*G)),k.right.rotation.z=.15*(1-k.cock),k.right.rotation.x=-k.cock*Pt*.492,k.gun.wrist.visible=!!xt}if(!ae&&!Zt&&k.hello!=null&&!k.motion&&(j-k.hello>=1.39?k.hello=null:k0(k,Y,j,ye&&Ee)),k.props){let jr=U==="march"&&!pe&&!ae?$e((N-.62)/.29):1,gu=Ee&&ye&&!k.motion&&!Se?jr:0;k.props(ae?0:j,gu,L.indexOf(K),L.length,fe,Te*(1-fe))}k.footA.rotation.x=-ar*.71,k.footB.rotation.x=ar*.71;let Nr=!!oe&&oe.includes(K),qs=ye||xe&&_!==2;k.mark.material.opacity=Zt?0:(qs?.71:Nr?.22:0)+Gr*.43;let $r=We(ne),mu=We(ne.clone().add(wt(0,k.height+.03,0))),nv=xt&&We(ri.clone().add(wt(0,.86,0))).y>$r.y-2,qf=Math.max(9,($r.y-mu.y)*.395)+2;k.cover=k.root.visible?{left:$r.x-qf,right:$r.x+qf,top:mu.y-3,bottom:$r.y+2}:null;let av={picked:Q.includes(K),team:!oe&&L.includes(K),focus:xe||Ue&&N>.81,candidate:b.seats[K].tag==="候选",done:W.has(K),eligible:Nr,dim:!!oe&&!Nr},sv=N>.82&&Ue;re[K]=ze.block(le,K,b,av,{foot:$r,tip:mu,down:nv,alpha:(1-Xe)*De,close:sv,hidden:Xe>=1,compact:Ee&&ye&&!Se,walk:!!k.motion},{w:d,h:f,bottom:v,head:x,scale:m,zoom:N,narrow:g,id:_})}function qo(k=!1){if(_!==2||!V.length)return;w.updateMatrixWorld(!0);let j=new Map;for(let K of V){let ne=R[K.from],ye=R[K.to],xe=ne.gun;if(!ne?.root.visible||!ye)continue;let Ee=V.some(xt=>xt.to===K.from&&xt.from===K.to),Ue=xe.wrist.getWorldPosition(wt()),Oe=Ee?ye.gun.wrist.getWorldPosition(wt()):ye.root.position.clone().add(wt(0,.873,0)),Je=Oe.clone().sub(Ue).normalize(),ft=wt(0,1,0).cross(Je).normalize(),ot=Je.clone().cross(ft),Rt=new kt().makeBasis(ft,ot,Je);if(xe.hand.quaternion.setFromRotationMatrix(Rt).premultiply(xe.wrist.getWorldQuaternion(new _i).invert()),xe.hand.updateMatrixWorld(!0),!ye.root.visible)continue;let ht=We(xe.tip.getWorldPosition(wt())),He=We(Oe),Bt=wt().setFromMatrixColumn(i.matrixWorld,0).multiplyScalar(.56),Xe=We(Oe.clone().add(Bt));j.set(K.from,{a:ht,b:He,reciprocal:Ee,inset:Math.hypot(He.x-Xe.x,He.y-Xe.y)+1.4})}if(k)return;let G=re.map(K=>K?.visible?{left:K.left-2,right:K.right+2,top:K.top-2,bottom:K.bottom+2}:null);for(let K of V){let ne=j.get(K.from);if(!ne)continue;let ye=N0(K.from,K.to,ne.reciprocal,b.duel);if(!ye)continue;let xe=Ie&&Ie.ids.includes(K.from)&&Ie.ids.includes(K.to),Ee=K.from===z||ne.reciprocal&&K.to===z,Ue=(xe?1:1-$e(N/.44))*(V.length>2&&!Ee?.75:1);if(Ue<.015)continue;let Oe=ne.reciprocal?j.get(K.to)?.a:ne.b;if(!Oe)continue;let Je=[];for(let ot of R)ot.i!==K.from&&ot.i!==K.to&&ot.root.visible&&ot.cover&&Je.push(ot.cover),G[ot.i]&&Je.push(G[ot.i]);let ft=ne.reciprocal?3:ne.inset;z0(le,F0(ne.a,Oe,ft,ye.both),Je,Ue*ye.weight,g)}}function pu(k,j){if(!b||!j||!d||!f)return[];le=j;let G=p==null?0:Kt((k-p)/1e3,0,.175),K=l==null;if(K||p==null||Math.abs(k-l)>=15e3){let Xe=ac(),xt=_===0?.62:_===1?.29:.13;l=k,a.set(12*Xe.x,12+8*Xe.altitude,4),s.set(ma[_].key).lerp(o.set(11323903),xt*(1-Xe.day)).lerp(o.set(16755817),xt*Xe.warmth).lerp(o.set(16775665),xt*Xe.white)}let ne=K||ae?1:1-Math.exp(-G*1.8);n.position.lerp(a,ne),n.color.lerp(s,ne),y+=G,p=k;let ye=y,xe=y-P;Pe(),U==="march"&&xe>=de&&(Qi("ready"),xe=0),_===0&&(U==="win"||U==="lose")&&!Se&&(xe>=.99&&N>.001&&!se&&ut(0,1.02),xe>=Ws&&Wo());let Ee=1-Math.exp(-(ce?13:8.4)*G);if(be+=Ee*(me-be),$+=Ee*(ie-$),_===0){let Xe=U==="win"||U==="lose";Te=Mt(Ge,Xe?1:0,ae?1:$e(xe/(Xe?1.06:.66))),fe=Mt(we,U==="lose"?1:0,ae?1:$e(xe/(Xe?.46:.73)))}if(_===0){let Xe=fe*Te;c.intensity=ma[0].ambient*(1-.49*Xe),n.intensity=ma[0].light*(1-.42*Xe),h.intensity=1.91*(1-.17*Xe)}Ke();let Ue=U==="march"?$e(xe/Math.max(.1,de)):["ready","win","lose"].includes(U)?1:0,Oe=!ae&&_===2&&y<B,Je=T.step(ae?0:y,{shot:N,eye:Y,w:d,h:f,header:x,gate:Te,publicAim:Oe?D:null,march:Ue,loss:fe,focus:Oe?Z:z,selected:L,gone:I,state:Oe?D==null?"noted":"armed":U,history:O,age:xe,active:ee,spoken:W,still:ae,snapLights:ve,dt:G,subjects:Ie?.ids||[],fixed:ae||pe,onThunder:t,cast:_===2?R:null,height:R[Oe?Z:z]?.height});if(ve=!1,C&&C(ae?0:y,Y.pitch,Je),_===2){let Xe=Je*(1-.33*N);c.intensity=ma[2].ambient+Xe*.87,n.intensity=ma[2].light+Xe*1.51,h.intensity=1.044+Xe*.067}Ye.material.opacity=_<2&&!ae&&y-Ze<1.04?.84*(1-$e((y-Ze)/1.04)):0;let ft=_===0&&b.departure&&!ae,ot=ft&&(U==="march"||se||b.verdict&&!Se||L.some(Xe=>{let xt=R[Xe];return xt.motion||Math.cos(xt.facing-(Se?xt.face:jt(xt)))<.996}));De=ft?ot?0:Kt(De+G*7):1;for(let Xe of R)fu(Xe,ye,G);U0(re,d,x,v);let ht=_===1&&xe<4.4&&ee!=null&&(U==="caught"||U==="miss")?R[ee]:null,He=E(ye,!!ht,ht?.root.position,ae,pe||ae,ht?.height),Bt=()=>{qo();for(let Xe of re)Xe&&ze.draw(le,Xe,He?.power||0)};return _===2&&V.length&&qo(!0),e(r,i,_,ye,He,N,Je),Bt(),re}function F(){p=null,je()}function J(){w&&ms(w),w=null,R=[],b=null,re=[],le=null,n.shadow.dispose?.()}return{accept:jo,resize:rt,frame:pu,wave:js,pan:uu,release:je,pause:F,overview:hu,dispose:J,hit:(k,j)=>P0(re,k,j),zoom:()=>N,active:()=>!ae&&(!!se||!!Ie||U==="march"||!!ce||R.some(k=>k.motion||k.hello!=null)||y-P<2.5),view:()=>({phase:U,zoom:N,focus:z,gate:Te,loss:fe,actors:R.map(k=>[k.root.position.x,k.root.position.z])})}}function fc(e,t=!1){if(t)return b0(e);let r={alpha:!0,antialias:!0,powerPreference:"high-performance"},i=e.getContext("webgl2",r);if(!i)throw Error("Use software surface");let n=new Jm({canvas:e,context:i,...r});return n.shadowMap.enabled=!0,n.shadowMap.type=jh,n.outputColorSpace=or,n.setClearColor(0,0),[n,y0(n)]}function Fd(e,{paused:t,thunder:r,preview:i=!1}={}){let n=e.parentElement,a=e.closest(".parlor"),s=document.createElement("canvas"),o=document.createElement("canvas"),l=o.getContext("2d");e.replaceChildren(s,o);let c=null,h,d,f,x=!0,v=!1,m=0,g=0,u=!0,y=null,p=null,_=[],M,b=0,S=0,E=0,w=0,T=0,C=!0,R=!1,A=1,L=[];function U(Y,ee,ae,N){Y.addEventListener(ee,ae,N),L.push(()=>Y.removeEventListener(ee,ae,N))}function P(Y){if(c){try{h.dispose?.(),c.dispose()}catch{}c=null}if(Y){let ee=document.createElement("canvas");e.replaceChildren(ee,o),[d,h]=fc(ee,!0)}else[c,h]=fc(s),d=c;e.dataset.surface=c?"gl":"cpu",S=0,E=0,u=!0}try{P(!1)}catch{P(!0)}f=S1((...Y)=>h(...Y),r);function z(){let Y=e.getBoundingClientRect(),ee=Math.round(Y.width),ae=Math.round(Y.height);if(!ae||!ee)return!1;let N=i?null:n.querySelector(".board-inner");if(!i&&!N)return!1;let se=N?.getBoundingClientRect()||Y;return w=Math.max(0,se.top-Y.top),T=Math.max(0,Y.bottom-se.bottom),A=Math.min(devicePixelRatio||1,2,1700/Math.max(ee,ae)),(S!==ee||E!==ae)&&(S=ee,E=ae,d.setPixelRatio(c?Math.min(A,1.75):A),d.setSize(ee,ae,!1),o.width=Math.round(A*ee),o.height=Math.round(A*ae)),f.resize(ee,ae,w,T),p&&(p.style.cssText="left:"+(Y.left-se.left)+"px;top:"+(Y.top-se.top)+"px;width:"+ee+"px;height:"+ae+"px"),u=!1,!0}function I(Y){for(let[ee,ae]of _.entries()){let N=Y[ee],se=!!N?.visible;if(ae.hidden===se&&(ae.hidden=!se),!se)continue;let pe=Math.floor(Math.min(N.left,N.x)),Te=Math.floor(Math.min(N.top,N.y)),fe=Math.ceil(Math.max(N.right,N.x+N.w)),Ge=Math.ceil(Math.max(N.bottom,N.y+N.h)),we="left:"+pe+"px;top:"+Te+"px;width:"+(fe-pe)+"px;height:"+(Ge-Te)+"px";ae._bounds!==we&&(ae._bounds=we,ae.style.cssText=we)}}function O(){m&&cancelAnimationFrame(m),m=0,C=!1,f.pause(),M=null}function V(){return document.hidden||t?.()||!e.isConnected}function W(){if(x){if(c)try{P(!0),Q(performance.now());return}catch{}O(),v=!0,e.hidden=!0,n.classList.remove("painted");for(let Y of _)Y.hidden=!1,Y.style.cssText=""}}function Q(Y){if(u&&!z())return;l.setTransform(A,0,0,A,0,0),l.clearRect(0,0,S,E);let ee=f.frame(Y,l);i||I(ee),n.classList.add("painted"),e.dataset.camera=f.zoom()>.06?"focus":"overview",g=Y}function be(Y){if(m=0,!x||v)return;if(V())return O();let ee=y?.options.still?6:c?f.active()?40:24:12;if(u||Y-g>=1e3/ee)try{Q(Y)}catch(ae){console.warn("Scene fallback",ae.name),W()}!v&&!y?.options.still&&me()}function me(){!x||v||!y||V()||(C||(C=!0,u=!0),m||(m=requestAnimationFrame(be)))}let $=typeof ResizeObserver<"u"?new ResizeObserver(()=>{u=!0,me()}):null;$?.observe(e);function ie(Y,ee={}){if(!x)return;let ae=n.querySelector(".scene-keys");if(p!==ae&&($?.disconnect(),$?.observe(e),p=ae,p&&$?.observe(p.parentElement),_=p?[...p.children]:[],u=!0),!v){y?.options.chosen?.length&&!ee.chosen?.length&&V()&&l.clearRect(0,0,o.width,o.height),y={view:Y,options:ee};try{if(u&&!z())return;f.accept(Y,{...ee,restore:ee.restore||R}),R=!1,V()||Q(performance.now())}catch(N){console.warn("Scene update fallback",N.name),W()}me()}}function ce(Y){let ee=e.getBoundingClientRect();return[Y.clientX-ee.left,Y.clientY-ee.top]}U(n,"pointerdown",Y=>{!Y.isPrimary||Y.button!==0||Y.target.closest(".seat")||!i&&!Y.target.closest(".board-inner")||(M={x:Y.clientX,y:Y.clientY,k:Y.pointerId})}),U(n,"pointermove",Y=>{if(!M||Y.pointerId!==M.k)return;let ee=Y.clientX-M.x,ae=Y.clientY-M.y;Math.hypot(ee,ae)<5&&!M.gesture||(M.gesture||n.setPointerCapture?.(Y.pointerId),M.gesture=!0,f.pan(ee/S,ae/E))});let de=()=>{M&&(M.gesture&&(b=performance.now()+308),M=null,f.release())};return U(n,"pointercancel",de),U(n,"pointerup",de),U(n,"lostpointercapture",de),U(n,"click",Y=>{if(v||V()||Y.detail===0||!i&&!Y.target.closest(".board-inner"))return;if(performance.now()<b){Y.stopPropagation();return}let ee=_.indexOf(Y.target.closest(".seat")),ae=f.hit(...ce(Y))||(ee<0?null:{index:ee,label:!1});if(!ae){f.zoom()>.01&&f.overview(),Y.stopPropagation();return}let N=_[ae.index];if(i||!ae.label&&!y.options.aiming&&(N?.dataset.act==="guestInfo"||N?.dataset.act==="seat"||N?.dataset.act==="removeBot"||!N?.dataset.act)){f.wave(ae.index),Y.stopPropagation(),me();return}if(!N||N.tagName!=="BUTTON"||N.disabled){Y.stopPropagation();return}Y.target.closest(".seat")!==N&&(Y.stopPropagation(),N.click())},!0),U(s,"webglcontextlost",Y=>{Y.preventDefault(),x&&c&&W()}),U(document,"visibilitychange",()=>{document.hidden?(R=!0,O()):(y&&ie(y.view,{...y.options,restore:!0}),me())}),U(window,"resize",()=>{u=!0,me()}),{update:ie,overview:f.overview,refresh(){V()?O():me()},dispose(){x&&(x=!1,O(),$?.disconnect(),L.forEach(Y=>Y()),f.dispose(),h.dispose?.(),c&&(c.dispose(),c.forceContextLoss?.()),e.replaceChildren(),n.classList.remove("painted"))}}}var mc=10380867,ci=15841890,Pr=16767627,To=1842476,Wr=16764530,ga=8384228,pc=16734012,A4={avalon:{rock:5588545,stone:15055475,base:3616836,edge:16300370,water:4032143,bright:16767866},undercover:{rock:2114635,stone:7391930,base:1125434,edge:14791533,water:1402741,bright:9764850},cipher:{rock:2434619,stone:13396818,base:2236727,edge:13533271,water:3159628,bright:16740430}},Wn={avalon:{title:"日蚀王庭",name:"阿瓦隆",yaw:-.42,pitch:.4,sky:"#ffb44b",light:"#ffdc85",dark:"#54251b"},undercover:{title:"假面之夜",name:"谁是卧底",yaw:-.35,pitch:.37,sky:"#46dfd3",light:"#b2fff5",dark:"#0a464e"},cipher:{title:"雾港警署",name:"无间风云",yaw:.38,pitch:.38,sky:"#ff5049",light:"#ffd7a2",dark:"#641525"}};function C4(e,t){let{drum:r,at:i,box:n}=e,a=A4[t];r(0,-57,0,123,13,mc,24,153,H),r(0,-44,0,156,7,a.base,24,158),r(0,-37,0,160,4,ci,32,171,H),r(0,-33,0,171,20,a.base,32,187),r(0,-16,0,185,4,a.edge,32,190,H),r(0,-12,0,189,10,To,40,189),r(0,-3,0,190,3,Pr,48,188,H),r(0,0,0,184,1,a.water,48,184,go);let s=Bn(208),o={avalon:[8436653,2910580,3571856,16109193],undercover:[3185049,1261399,1997184,16502149],cipher:[6699077,1910585,8533048,16747097]}[t];for(let l=0;l<320;l++){let c=s()*lt,h=60+s()*112,d=Math.cos(c)*h,f=Math.sin(c)*h,x=2+s()*14,v=.5+s()*1.6,m=o[l%13===0?3:l%3];e.face([[d-x,1.2,f],[d,1.2,f+v],[d+x,1.2,f],[d,1.2,f-v]],m,l%13===0?Qe:0)}for(let l=0;l<36;l++)i(0,0,0,lt*l/36,()=>{let c=l%3===0;n(0,c?-11:-9,189,c?5:2,c?7:3,2,c?a.bright:a.edge,c?Qe:H),c&&n(0,-29,180,17,8,3,a.edge,H)})}function ys(e,t,r,i,n,a=3233600){let{drum:s}=e;s(t,r,i,n*.05,n*.45,5718832,5);for(let o=0;o<3;o++)s(t,r+n*(.18+o*.2),i,n*(.23-o*.035),n*.42,o===2?a+791046:a,7,0)}function gn(e,t,r,i,n=1,a=Wr){let{drum:s,glow:o}=e;s(t,r,i,3*n,20*n,mc,6,1.4*n,H),s(t,r+18*n,i,3*n,8*n,a,6,4*n,Qe),s(t,r+26*n,i,5*n,5*n,ci,6,0,H),o(t,r+22*n,i,24*n,a,.77)}function wo(e,t,r,i,n,a,s,o,l=!1){for(let c=0;c<n;c++)e.at(0,0,0,lt*c/n,()=>{e.pane(0,t,r,a+3,s+2,To,0),e.pane(0,t+1,r+.6,a,s,o),l&&e.face([[-a/2,t+s,r+.6],[a/2,t+s,r+.6],[0,t+s+6,r+.6]],o,Qe),c%2===0&&e.glow(0,t+s*.5,i,a*2.3,o,.42)})}function R4(e,t){let{at:r,drum:i,box:n,glow:a,beam:s,flag:o,accent:l}=e,c=Bn(781),h=3360090,d=14069369,f=15648130;i(0,1,-13,127,43,6837579,14,114,0,9275991);for(let v=0;v<18;v++){let m=v*lt/18,g=112+c()*19,u=15+c()*28,y=Math.cos(m)*g,p=Math.sin(m)*g-13;p>58&&Math.abs(y)<42||(i(y,1,p,24+c()*10,u,c()>.4?10188628:7561547,6,18+c()*11,0,8881736,m),v%3!==1&&ys(e,y,u,p,27+c()*24))}i(0,42,-14,108,5,f,12,106,H),i(0,47,-14,100,4,8546379,12,99,0,13738352);function x(v,m,g,u,y,p,_=Wr,M=!1){r(v,g,m,0,()=>{let b=u>=20?10:8;i(0,0,0,u+4,7,mc,b,u+2,H),i(0,7,0,u,y-7,d,b,u*.88),i(0,y-8,0,u,4,Pr,b,u,H),i(0,y-4,0,u,5,6638404,b,u+3),i(0,y,0,u+4,4,f,b,u+3,H),wo(e,y-27,u*.93,u,b,u*.19,12,_,!0),y>80&&(i(0,y-50,0,u,3,ci,b,u,H),wo(e,y-81,u*.94,u,b,u*.17,17,16689225,!0)),i(0,y+4,0,u+6,p*.78,h,b,u*.21),i(0,y+4+p*.78,0,u*.27,p*.22,ci,b,0,H);for(let S=0;S<b;S+=2){let E=lt*S/b;s([Math.sin(E)*(u+5),y+5,Math.cos(E)*(u+5)],[0,y+p+5,0],.95,Pr,3,H)}i(0,y+p+3,0,1.3,M?24:8,Pr,5,1,H),M?o(0,y+p+26,0,36,"#c23c28"):a(0,y+p+11,0,8,Pr,.53)})}i(-7,50,-34,56,56,9855821,8,51),i(-7,106,-34,54,6,Pr,8,55,H),x(-7,-34,109,30,75,59,Wr,!0);for(let v=0;v<10;v++)r(-7,0,-34,v*lt/10,()=>{n(0,109,28,4,46,4,15122291,H),n(0,51,54,6,58,6,14724200),e.pane(7,65,54,4,25,16767857)});x(46,-48,52,16,92,44),x(-58,-31,50,19,77,48),x(12,-80,52,15,85,46),x(-87,10,42,14,53,36),x(76,16,47,20,63,54);for(let v=-3;v<=3;v++)v&&r(0,0,-11,v*.355,()=>{n(0,49,82,30,26,12,d),n(0,74,82,32,3,15,ci,H);for(let m=-1;m<=1;m++)n(m*10,77,83,5,6,11,f);e.pane(0,56,88.4,4,12,16752190)});for(let v of[-1,1])x(25*v,61,49,14,45,31);n(0,50,55,29,40,17,10972479),n(0,87,55,30,4,19,ci,H),e.pane(0,50,64,17,25,16756032),e.face([[-8.5,75,64],[8.5,75,64],[0,83,64]],Wr,Qe),a(0,65,68,47,16757572,.92),t?.gate&&t.gate(e);for(let v=0;v<11;v++)n(0,42-v*3.5,76+8.4*v,28,7,9,10519392,0,15715205);for(let v of[-17,17])if(s([v,55,75],[v,20,163],2.4,ci,5,H),!t?.gate)for(let m=0;m<4;m++)gn(e,v,48-m*11,81+25*m,.64);for(let[v,m,g]of[[-99,47,41],[85,57,42],[-58,62,50],[26,84,34],[-95,-60,45]])ys(e,v,43,m,g),ys(e,v-12,44,m+4,g*.7,4744522);for(let v=0;v<8;v++){let m=v*2.41;i(160*Math.cos(m),.8,160*Math.sin(m),9+v%3,7,6447187,5,4)}l("birds",0,0,0,{count:5})}function L4(e,t){let{at:r,drum:i,box:n,roof:a,beam:s,pane:o,flag:l,glow:c,accent:h}=e,d=15190943,f=3310983,x=9684910,v=1324617;function m(y,p,_,M,b,S){n(y,p,_,M,b,S,v),n(y,p+b,_,M+4,4,S+5,ci,H,x)}function g(y,p,_,M){let b=0;for(let S=1;S<=5;S++){let E=S*Math.PI/10,w=M*(Math.sin(E)-Math.sin(b));i(y,p+M*Math.sin(b),_,M*Math.cos(b),w,f,16,S===5?0:M*Math.cos(E),Yt);for(let T=0;T<8;T++){let C=T*lt/8,R=A=>[y+(M+1)*Math.cos(C)*Math.cos(A),p+(M+1)*Math.sin(A),_+(M+1)*Math.sin(C)*Math.cos(A)];s(R(b),R(E),1.15,Pr,4,H)}b=E}i(y,p+M,_,M*.22,4,ci,10,M*.24,H),i(y,p+M+4,_,M*.15,10,ga,8,M*.13,Qe),i(y,p+M+14,_,M*.18,13,Pr,8,0,H),c(y,p+M+10,_,22,ga,.75)}function u(y,p,_,M,b,S){for(let E=0;E<=M;E++){let w=y+b*E;i(w,p,_,3,S,d,8,2.7),n(w,p+S-6,_,8,6,8,Pr,H),E<M&&(s([w,p+S-6,_],[w+b*.5,p+S+1,_],2,d),s([w+b*.5,p+S+1,_],[w+b,p+S-6,_],2,d),o(w+b/2,p+4,_-5,7,S*.54,Wr),c(w+b/2,p+11,_,17,Wr,.64))}n(y+M*b/2,p+S,_,M*b+8,5,8,d,H)}m(0,1,-36,209,15,131),m(-74,1,11,88,9,74),m(93,1,5,58,9,61),i(8,20,-42,64,65,v,12,62),i(8,82,-42,65,6,d,16,65,H),i(8,88,-42,58,29,6068114,16,57),r(8,88,-42,0,()=>wo(e,4,58,58,16,7,17,ga,!0)),i(8,115,-42,61,6,Pr,16,61,H),g(8,121,-42,57),n(2,19,6,118,46,54,v),n(2,63,6,128,7,61,d),a(2,70,6,122,25,59,27,8,f,Yt),u(-50,20,42,6,18,38);for(let y of[-46,54])i(y,62,16,22,31,v,12,21),r(y,62,16,0,()=>wo(e,7,22,22,8,5,15,Wr)),i(y,90,16,24,5,Pr,12,24,H),g(y,95,16,22);r(-81,13,4,0,()=>{n(0,0,0,31,138,31,10450519);for(let y of[-15,15])for(let p of[-15,15])n(y,0,p,4,140,4,d);for(let y=0;y<4;y++)r(0,0,0,y*lt/4,()=>{for(let p=0;p<3;p++)o(0,35+27*p,15.7,5,12,3288120,0);o(0,109,15.7,14,14,ga)});n(0,135,0,40,7,40,Pr,H),t?.bell?t.bell(e):n(0,142,0,22,37,22,Wr,Qe);for(let y of[-13,13])for(let p of[-13,13])n(y,141,p,5,34,5,d);n(0,174,0,38,6,38,Pr,H),a(0,180,0,43,56,43,0,0,2653053,Yt),s([0,236,0],[0,254,0],1.5,Pr,5,H),l(0,253,0,27,"#50dfbc"),c(0,156,0,54,Wr,.86)}),r(83,19,-39,0,()=>{n(0,0,0,36,58,55,v),u(-14,0,33,2,14,34),g(0,58,0,27)}),r(8,0,-42,Math.PI,()=>{wo(e,33,63,64,16,7,27,Wr,!0);for(let y=0;y<16;y++)r(0,0,0,(y+.5)*lt/16,()=>{n(0,20,63,4,62,4,d),n(0,66,63,7,9,7,ci,H)})});for(let y of[-112,-124,-135])gn(e,-42,1,y,.95,ga);for(let y of[-77,-50,32,58])ys(e,y,9,-99,31+Math.abs(y)/4,1527372);for(let y=-6;y<=6;y++){let p=14+28*Math.cos(y/6*Math.PI/2),_=y*15;n(_,p-5,75,15.5,6,28,7180162,0,d),y%3===0&&n(_,1,75,11,p-5,22,4681841);for(let M of[62,88])n(_,p,M,2.7,9,2.7,ci,H),y<6&&s([_,p+9,M],[_+15,23+28*Math.cos((y+1)/6*Math.PI/2),M],1.7,ci,4,H);y%4===0&&gn(e,_,p,88,.72,ga)}for(let y=0;y<5;y++)ys(e,115+y*6,1,45-y*20,37+y%2*17,1267546),ys(e,-128+y*5,1,-45-y*13,28+y*4,2313549);for(let y of[-120,125]){let p=()=>{let _=[[-48,20,0],[-38,7,0],[-19,5,0],[19,5,0],[38,8,0],[47,19,0]];for(let M=0;M<_.length-1;M++){let[b,S]=_[M],[E,w]=_[M+1];n((b+E)/2,0,0,E-b,Math.min(S,w),10,To);for(let T of[-1,1])s([b,S,T*5],[E,w,T*5],1.4,Pr,4,H)}n(0,5,0,18,6,12,10631232),gn(e,27,8,0,.62)};y===125&&t?.gondola?t.gondola(e,p):r(y===125?10:0,1,y,.12,p)}for(let y=0;y<5;y++)gn(e,Math.cos(y*1.25)*149,2,Math.sin(y*1.25)*147,.77,y%2?Wr:ga);h("lanterns",0,0,0,{count:12})}function I4(e,t){let{at:r,drum:i,box:n,beam:a,roof:s,pane:o,face:l,glow:c,accent:h}=e,d=4666949,f=2639448,x=2368314,v=Bn(218),m=16733006;function g(u,y,p,_,M,b,S,E=0){r(u,0,y,0,()=>{if(n(0,6,0,p,M-6,_,b,0,6636372),n(0,M-5,0,p+1.6,4,_+1.6,To),n(0,M,0,p*.74,5,_*.78,4999256),E===1){for(let w=0;w<3;w++)n(0,M+w*8,0,p*(.8-.18*w),9,_*(.8-.18*w),8606036);a([0,M+20,0],[0,M+48,0],1.1,mc,5,H),i(0,M+45,0,2.3,4,m,5,1,Qe),c(0,M+47,0,19,pc,.85)}else if(E===2){n(0,M-.4,0,p+1.2,2,_+1.2,m,Qe);for(let w of[-1,1])n(w*p*.47,13,_*.501,1.5,M-12,2,m,Qe)}for(let w=0;w<4;w++)r(0,0,0,lt*w/4,()=>{let T=w%2===0?p:_,C=(w%2===0?_:p)/2+.28;for(let R=0;R<S;R++){let A=(R-(S-1)/2)*(T-6)/S;o(A,12,C-.18,(T-8)/S*.76,M-18,1515055,0);for(let L=19;L<M-9;L+=11){if(v()<.51)continue;let U=v();o(A,L,C,(T-6)/S*.59,4.5,U<.56?16757607:U<.8?m:7061217,Qe)}}if(E===3)for(let R=0;R<2;R++){let A=R*M*.41+11,L=(R+1)*M*.41+11;for(let U of[-1,1])a([-U*T*.49,A,C+1],[U*T*.49,L,C+1],1.17,16762020,4,Qe)}})})}i(0,1,-52,112,9,d,14,111),n(0,1,-9,254,12,84,f),n(0,11,-9,253,2.6,84,15114861,H);for(let u of[[-101,-42,28,33,107,f,3,1],[-68,-82,31,30,161,d,4,2],[-31,-56,37,37,210,x,4,3],[7,-95,24,28,134,f,3,0],[51,-64,46,43,221,d,5,1],[94,-42,29,32,150,x,3,2],[2,-38,33,39,103,d,4,0],[-75,-20,34,30,72,d,3,0],[61,-14,35,36,94,f,4,2],[112,-11,26,35,63,d,3,0],[-100,15,22,21,44,f,3,2],[22,1,33,28,61,To,3,1]])g(...u);for(let u=-5;u<=5;u+=2)gn(e,u*22,13,33,.69,16760691);n(0,13,28,247,3,3,m,Qe),r(t?.landscape?62:-33,13,t?.landscape?24:8,0,()=>{i(0,0,0,16,63,11301203,8,11);for(let u=0;u<3;u++)i(0,15+u*17,0,15-u,4,pc,8,14-u,Qe);i(0,61,0,15,6,x,10),i(0,67,0,9,14,16768151,10,10,Qe),i(0,81,0,15,17,8731445,8,0),c(0,74,0,50,16760696,.96),h("beacon",0,75,0),t?.lens&&t.lens(e)}),t?.landscape||r(-16,1,98,-.09,()=>{let u=[[-55,0,-9],[46,0,-9],[51,0,0],[46,0,9],[-55,0,9],[-58,0,0]],y=[[-72,15,-15],[58,15,-15],[71,15,0],[58,15,15],[-72,15,15],[-78,15,0]];e.loft(u,y,5317677,0,13398336),n(26,15,0,38,13,21,8860466),n(26,28,0,46,4,25,2367795);for(let _=0;_<6;_++)o(_*6+11,19,11,3.8,5,Wr,Qe);function p(_,M,b,S){a([_,14,0],[_,M+7,0],1.8,3941669,6);let E=6;for(let w=0;w<E;w++){let T=(U,P)=>{let z=U/E;return[_+(P?1:-.21)*b*(1-.62*z)+Math.sin(z*3.14)*6,S+z*(M-S)+(P?-10:2),5+Math.sin(z*3.14)*4]},C=T(w,!1),R=T(w,!0),A=T(w+1,!0),L=T(w+1,!1);l([C,R,A,L],w%2?15418932:16738112,$l),a(C,R,1.25,8267811,4),a(C,L,1,Pr,4,H),a(R,A,.9,Wr,4,H)}c(_,M+5,0,12,Wr,.72)}p(-45,94,24,34),p(-13,131,35,38),gn(e,-62,16,4,.72,pc),gn(e,51,16,1,.68)});for(let u=0;u<4;u++){let y=121+u*10,p=77-u*16;t?.dock?t.dock(e,y,p,u):gn(e,y,1,p,.67,pc)}h("storm",0,0,0)}var w1={avalon:R4,undercover:L4,cipher:I4},zd=new Map;function T1(e,t){if(!Object.hasOwn(w1,e))throw Error("Unknown miniature");return ls(e,r=>{t?.landscape||C4(r,e),w1[e](r,t)})}function gc(e,t=!1){return t?T1(e,{landscape:!0}):(zd.has(e)||zd.set(e,T1(e)),zd.get(e))}var Eo=["avalon","undercover","cipher"];function vc(e,t,r=0,i=0){let n=Math.max(120,t-r-i),a=e/n>1.18,s=Math.max(1,Math.min(e/(a?17.6:10),n/(a?10.2:14.9))),o=Math.min(e,s*(a?23:12.25)),l=a?o*.313:o*.266,c=Math.max(0,520-n)*.039;return{zones:Eo.map((d,f)=>{let x=e*.5+(f===1?-l:f===2?l:0),v=r+n*(a?f?.49:.346:f?.566:.253),m=r+n*(a?f?.685:.536:f?.706:.38)+c,g=r+n*(a?f?.153:0:f?.384:0)+(!a&&f?c:0),u=Math.floor(Math.min(e*(a?.303:f?.462:.654),a?l-4:f?l*2-4:e,Math.max(138,s*(a?6.33:f?5.33:6.3)))),y=Math.round(x-u/2);return{id:d,left:y,top:Math.round(g),width:u,height:Math.round(m)-Math.round(g),x,y:v}}),wide:a,unit:s,hub:r+n*(a?.857:.865),area:n,top:r,bottom:i,w:e,h:t}}var xc=[16763496,7667686,16744544],Ao=2502727,Od=11893828,A1=16768914,va=12619089,E1=[4732997,1459802,2439253],P4=[6848845,2722424,4547703],D4=new Ve;function U4(e,t,r,i,n,a){e.drum(t,r,i,n*.048,n*.47,5652552,5);for(let s=0;s<3;s++)e.drum(t,r+n*(.13+.213*s),i,n*(.266-s*.046),n*.46,Dt(a,.67+.22*s),6,0,!1,s*.42)}function C1(e,t,r,i,n,a,s=.9){return t.drum(r,.035,i,.106,n,Ao,6,.076),t.drum(r,.035+n-.06,i,.1,.046,va,6),t.drum(r,.035+n,i,.074,.165*s,a,6,.085,!0),t.drum(r,.035+n+.165*s,i,.105,.082,Od,6,.019),Vt(e,r,.035+n+.084,i,.95,a,.81)}function _c(e){let t=new Map,r=[],i=[];e.traverse(a=>{let s=a.material;if(s){if(a.userData.beamBlocker){s.userData.atlasFade=!0,i.push(s);return}if(s.transparent){r.push([s,s.opacity,s.uniforms?.power?.value]);return}if(!t.has(s)){let o=s.clone();o.userData.atlasFade=!0,o.onBeforeCompile=s.onBeforeCompile,t.set(s,o)}a.material=t.get(s)}});let n=-1;return a=>{if(n!==a){n=a,e.visible=a>0;for(let s of t.values())s.opacity=a,s.transparent!==a<1&&(s.transparent=a<1,s.needsUpdate=!0);for(let s of i)s.opacity=a,s.blending=a<1?Pi:0;for(let[s,o,l]of r)s.opacity=o*a,l!=null&&(s.uniforms.power.value=l*a)}}}function k4(e,t,r,i){let n=[],a=i.end,s=Math.hypot(i.x-a.x,i.z-a.z),o=[76,75,38][t]*r;function l(c,h,d,f,x){let v=(c+h)*r*.5,m=(c-h)*r;e.block(0,-.036,v,f*r,d*r+.036,m,x),n.push([c*r,d*r])}if(t===0){l(181,173,7,28,12293734),l(173,164.5,10.5,28,13346929);for(let c=0;c<7;c++)n.push([(164.5-c*8.4)*r,(14+c*3.5)*r]);l(109.4,104.9,38.7,28,14728577),l(104.9,100.5,41.5,28,13609584),l(100.5,94,44.3,28,14728577),l(94,87,47.4,28,13609584),l(87,70,51.4,28,14728577)}else if(t===1){for(let c=0;c<7;c++)l(138-c*7,131-c*7,10+c*4.75,28,c%2?12957586:15190943);n.push([89*r,43*r])}else for(let c=0;c<9;c++)l(132-c*11,121-c*11,Math.min(13.6,7+c*1.1),42,c%2?7951434:9069394);return c=>{let h=c*(1-o/s),d=s*(1-h),f=.065;for(let[x,v]of n){if(d>=x+.088)break;f+=(v-f)*$e((x+.088-d)/.088)}return{x:a.x+(i.x-a.x)*h,y:f,z:a.z+(i.z-a.z)*h}}}function R1(e,t,r,i,n,a,s){let o=et(e),l=et(o);l.rotation.y=a,l.userData.atlasPort=r;let c=vt(l),h=vt(l),d=[],f=t(r,!0),x=n*(i===0?.0158:.0133),v=tr(113+i);for(let y of f.faces){let[p,_,M]=y.center;if(i===1&&Math.abs(p)<12&&M>84&&M<93&&_>=42)continue;let b=i===1&&Math.abs(p)<61&&M>110&&M<136,S=y.vertices.map(R=>b?[((R[0]-10)*.67-58)*x,R[1]*.67*x,((R[2]-125)*.67+103)*x]:[R[0]*x,R[1]*x,R[2]*x]),[E,w,T]=y.rgb,C=D4.setRGB(E/255,w/255,T/255,or);y.material===2&&C.multiplyScalar(1.03),y.material===1&&C.multiplyScalar(.83),y.material===4&&C.multiplyScalar(1.15),c.tri(S,C,y.material===1)}c.flush();for(let{at:y,color:p,r:_,strength:M}of f.glows)_<19||Vt(l,y[0]*x,y[1]*x,y[2]*x,x*_*2.04,p,M*.82);for(let{at:y,color:p,length:_}of f.flags)d.push(yo(l,y[0]*x,y[1]*x,y[2]*x,p,_*x*1.45,_*x*.66)),Gn(l.children[l.children.length-1]);let m=n*(i?1.79:2.2),g=i===0?7631705:i===1?5605762:5268859;h.drum(0,-.94,0,m*.93,.89,E1[i],14,m),h.drum(0,-.13,0,m+.016,.103,g,14,m),i===1&&h.drum(0,-.07,0,m,.085,1469817,16,m);for(let y=0;y<21;y++){let p=y*Tt/21,_=Math.cos(p),M=Math.sin(p);if(M>.55&&Math.abs(_)<.58)continue;let b=.26+v()*.42,S=_*m,E=M*m;h.stone(S,-.35,E,.19+v()*.26,b,.32,Dt(E1[i],1+v()*.45),p),y%3!==2&&i!==2&&(h.stone(S,b-.41,E,.24,.17,.23,Dt(P4[i],.88+v()*.33),p+.3),M<.28&&U4(h,S,b-.31,E,.52+v()*.93,i?1532513:2382935))}if(i===2){for(let p of[-1,1]){h.block(.97*p,0,.62,1.07,.09,.19,9919822);for(let _=0;_<6;_++)h.block((.56+_*.157)*p,.089,.62,.105,.025,.09,16755815,0,!0)}let y=f.accents.find(p=>p.type==="beacon");if(y){let[p,_,M]=y.at,b=et(l,p*x,(_-1)*x,M*x),S=et(b,0,0,10*x),E=-p*x,w=Math.hypot(s.end.x-s.x,s.end.z-s.z)-M*x,T=Math.atan2(E,w),C=Ql(.022,.3,.59),R=b.position.y-(.065+.515*.36);C.rotation.x=-Math.atan2(Math.hypot(E,w)-S.position.z,R),C.scale.y=(b.position.y+.514)/Math.cos(C.rotation.x),C.position.set(0,-C.scale.y/2,0).applyQuaternion(C.quaternion),S.add(C),Vt(S,0,0,.004,.53,16772530,.81),d.push(A=>{b.rotation.y=T+(.75-T)*(.5+.5*Math.sin(A*.55))})}}let u=k4(h,i,x,s);return h.flush(),rr(o,0,-.505,0,m*3.5,m*3.25,464425,.83,!0).userData.waterShadow=!0,{root:o,radius:m,gate:u,dim:_c(o),update(y){for(let p of d)p(y)}}}function L1(e,t,r,i){let n=et(e,t,0,r),a=vt(n);n.scale.setScalar(i);let s=(o,l,c,h,d=36,f=!1)=>a.drum(0,l,0,o,c,h,d,o,f);s(1.94,-.84,.53,Ao),s(2.03,-.33,.09,Od),s(2.08,-.25,.12,2371914),s(2.075,-.134,.065,va),s(2.025,-.074,.07,3621206),s(1.8,-.003,.017,va),s(1.765,.014,.009,2175048),s(1.48,.023,.008,9856063),s(1.45,.031,.008,2306894);for(let o=0;o<24;o++){let l=o*Tt/24,c=Math.sin(l),h=Math.cos(l);if(a.block(c*1.912,.002,h*1.912,o%3?.036:.09,.018,o%3?.095:.135,o%3?va:A1,l,o%3===0),o%3)continue;let d=(x,v)=>[h*x+c*v,.045,-c*x+h*v],f=d(0,o%2?1.04:1.42);a.tri([d(-.31,.43),f,d(0,.256)],9922111),a.tri([d(0,.256),f,d(.31,.43)],14921065)}s(.6,.046,.016,va,16),s(.536,.062,.01,Ao,16);for(let o of[-1,1]){C1(n,a,o*1.76,.79,.34,16761434);for(let l=0;l<4;l++){let c=.72+l*.161;a.block(Math.sin(c)*o*1.97,0,Math.cos(c)*1.97,.27,.18,.105,5325137,o*c),a.block(Math.sin(c)*o*1.97,.18,Math.cos(c)*1.97,.28,.038,.118,va,o*c)}}return a.flush(),rr(n,0,-.51,0,6,5.82,398374,.9,!0).userData.waterShadow=!0,n.dim=_c(n),n}var I1=[6180945,7100243,7494740,6312022];function N4(e,t,r,i){let n=et(e),a=vt(n),s=34,o=t-s*.5,l=(r-.1)*.5;a.block(0,-.233,o,r,.233,s,2629943);for(let h of[-1,1])a.block(h*r*.5,-.07,o,.096,.081,s,8542264);for(let h=0,d=0;d<s;h++){let f=Math.min(s,d+i*(1+1.5*$e(d/20))),x=t-d,v=t-f+Math.min(.012,(f-d)*.5),m=Dt(I1[3-h%4],1-.76*$e(d/14));a.tri([[-l,.009,x],[l,.009,x],[l,.009,v],[-l,.009,v]],m),d=f}a.flush(!1);let c=_c(n);return c(0),c}function P1(e,t,r,i,n,a){let s=r.x-t.x,o=r.z-t.z,l=Math.hypot(s,o),c=et(e,t.x,0,t.z),h=vt(c);c.userData.atlasRoad=Eo[a],c.rotation.y=Math.atan2(s,o);let d=Math.min(l*.36,i*.96),f=Math.max(d+.42,l-n),x=f-d,v=a?.919:1.04,m=(f+d)/2,g=Math.ceil(x/.312),u=x/g;h.block(0,-.233,m,v,.235,x+.11,2629943),h.block(0,-.182,m,v+.026,.05,x+.08,11301185);for(let S=0;S<g;S++){let E=d+(S+.5)*u;h.block(0,.005,E,v-.1,.037,u*.956,I1[S%4]),S%3===1&&h.block(0,.043,E,.068,.012,.068,16764281,Pt/4,!0)}let y=f-.87,p=Math.min(y,a?Math.max(2.43,1.32*l/Math.abs(s)):4.1),_=Math.round((y-p)/2.8);for(let S of[-1,1]){let E=S*v*.5;h.block(E,.008,m,.096,.069,x+.039,Od),h.block(E,.078,m,.025,.012,x,16764281,0,!0);for(let w=0;w<=_;w++){let T=_?p+w*(y-p)/_:(p+y)/2;h.block(E,-.92,T,.18,.997,.192,Ao),C1(c,h,E,T,.22,xc[a],.9)}}h.drum(0,-.55,f,.67,.56,Ao,12,.715),h.drum(0,.009,f,.733,.036,va,12),h.drum(0,.046,f,.664,.019,7493446,12);for(let S of[-1,1])h.drum(S*.523,.065,f,.068,.014,A1,8,.068,!0);h.flush(),rr(c,0,-.506,m,v*2.36,x+1.1,331294,.68,!0).userData.waterShadow=!0;let M=_c(c),b=rr(c,0,.068,0,1.38,1.87,xc[a],0);return{dim:M,extend:N4(c,d,v,u),focus(S,E){b.position.z=Math.min(f,Math.max(d,S*(l-n+.047)+.16)),b.material.opacity=E*.74}}}var Hd={dawn:[2434643,16757654,1586523,5277088,6444413,16767428],day:[1059157,10216427,735590,2394513,3235449,16773071],dusk:[2366280,16749146,2105418,5455475,6437203,16761991],night:[527910,4282763,464942,737618,1518920,16768416]};function U1(e,t){return(t===1?[268842,5622713,333609,942439,1065554,16771001]:t===2?[658724,14576216,725032,2701136,2369340,16764598]:t===0?Hd.dusk:Hd[e]||Hd.night).map(i=>new Ve(i))}var D1=`
 varying vec3 pt;varying vec2 clip;
 void main(){
    pt=(modelMatrix*vec4(position,1.)).xyz;
    vec4 p=projectionMatrix*viewMatrix*vec4(pt,1.);
    clip=p.xy/p.w*.5+.5;
    gl_Position=p;
 }`,k1=`
 varying vec3 pt;varying vec2 clip;
 uniform vec3 zenith,rim,deep,lagoon;
 uniform float time,night;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float noise2(vec2 p){
    vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y);
 }`,F4=k1+`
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
 }`,z4=k1+`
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
 }`;function N1(e,t,r,i,n,a,s){let[o,l,c,h,d]=i,f=et(e),x={time:{value:0},night:{value:+n},zenith:{value:o},rim:{value:l},deep:{value:c},lagoon:{value:h},ports:{value:r.map(R=>new X(R.x,R.z,R.radius))},neon:{value:xc.map(R=>new Ve(R))}},v={value:new Et},m={value:new Ve},g=new Ft(new zl(102,24,12),new xr({vertexShader:D1,fragmentShader:F4,depthWrite:!1,side:vr,uniforms:{...x,slope:{value:0}}}));g.renderOrder=-4,f.add(g);let u=(a>=0?r[a].z:r[0].z)-(t.wide?4.25:5.55),y=new Ft(new bi(112,88,6,4),new xr({vertexShader:D1,fragmentShader:z4,uniforms:{...x,solar:v,shine:m,foam:{value:1}}}));y.rotation.x=-Math.PI/2,y.position.set(0,-.514,u+43.6),y.renderOrder=-2,f.add(y);let p=vt(f),_=tr(1240);for(let R=0;R<3;R++)for(let A=-33;A<34;){let L=u-R*1.72-(.6+_()*1.67),U=1+_()*2.33,P=(.32+R*.417+_()*1.51)*(.44+.56*Math.min(1,Math.abs(A)/6)),z=Dt(d,.52+R*.14+_()*.28).lerp(l,.045+.054*R*R);if(p.stone(A,-1.31,L,U,P+1.08,2.08,z,_()*Tt),R===0&&a!==2)for(let I=0;I<6;I++){let O=P*.54+.35+_()*1.1,V=A+_()*2.52-1.27,W=L+1.58+_()*.65;for(let Q=0;Q<3;Q++)p.drum(V,-.62+Q*O*.24,W,O*(.315-Q*.06),O*.614,Dt(d,.42+Q*.22).lerp(l,.025),6,0)}R===0&&a===2&&p.block(A,-1,L,1,.62+_()*3.5,2,z),A+=U*.73}let M=Math.min(19,t.w/t.unit),b=t.h/t.unit,S=a<0?.72+Math.abs(r[1].x)/(s-r[1].z):0;for(let R of[-1,1])for(let A=0;A<28;A++){let L=u+A*(b*1.62+7)/28,U=.4+.6*Math.cos(A*1.11),P=.5*M+.91+.61*U+Math.max(0,L-s-1)*S,z=R*(P+_()*.52),I=.52+_()*1.35,O=Dt(d,.3+_()*.44);if(p.stone(z,-.54,L,1.55,I,1.81,O,L),A%3){let V=I-.6,W=.64+_(),Q=R*(P-.39);for(let be=0;be<3;be++)p.drum(Q,V+be*.31*W,L,W*(.54-.102*be),W*.95,Dt(O,.87+be*.32),6,0)}}p.flush(!1);let E=Array.from({length:17},(R,A)=>{let L=(1+A%2*.36)*(.39*M)*(A%2?-1:1),U=u+_()*b*1.5,P=_()*2;return{point:Vt(f,L,P,U,.11+_()*.16,16765842),y:P,x:L}}),w=r[a<0?0:a],T=new Ve(16750386),C=new Ve(16776171);return(R,A)=>{x.time.value=R;let L=w.x+.358*M*A.x,U=w.z-1.6-1.42*A.altitude;v.value.set(L,U,.427+.13*(1-A.altitude),A.day*(a===2?.38:1)),m.value.copy(T).lerp(C,A.white);for(let[P,{point:z,x:I,y:O}]of E.entries())z.position.x=I+.72*Math.sin(R*.27+P),z.position.y=O+.255*Math.cos(R*.53+P*.8),z.material.opacity=.48+.39*Math.sin(R*.92+P*4)}}var Bd=.667,Vd=e=>Math.atan2(Math.sin(e),Math.cos(e)),F1=(e,t)=>(e-t.h*.5)/t.unit/Math.sin(Bd);function O4(e,t,r){let i=new as(t[5],r?2.13:2.42);i.position.set(-11,18,6),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),Object.assign(i.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:58}),i.shadow.bias=-38e-5,i.shadow.normalBias=.014;let n=new Hl(r?12046847:16186367,12681829,r?1.46:1.76),a=new as(9953279,1.46);return a.position.set(7,6,-9),e.add(i,n,a),i}function H4(e,t,r){let i=ec(e,t,r,!0),{root:n,body:a,left:s,right:o,head:l,footA:c,footB:h}=i;n.userData.traveller=!0,a.children[0].material.color.setScalar(.83);let d=a.children[0].material.userData.keyLight;a.traverse(Gn);let f=c.position.y,x=h.position.y;a.position.z=-6*.00558;let v=rr(n,0,.004,0,1.48,1.08,593187,.91,!0),m=-.22;function g(u,y,p,_,M,b,S,E,w,T,C){m+=Vd(y-m)*(S?1:1-Math.exp(-b*17)),n.scale.setScalar(r*(1-.5*E));let R=1-$e((w-.76)/.21);n.visible=R>0,i.fade(R),n.position.set(u.x,u.y,u.z),n.rotation.y=m,d.set(-Math.sin(m)*.84,.54,-Math.cos(m)*.84,.47*E);let A=Math.sin(p)*_,L=Math.cos(p)*_;a.position.y=82*.00558-.432+.043*Math.abs(L),a.rotation.x=_*.084,a.rotation.z=A*.032,l.rotation.y=.53*Kt(Vd(y-m),-.62,.62)+Math.sin(M*.63)*.126*(1-_)*(1-T*.84),l.rotation.x=-.067+.032*L-.13*T,c.rotation.x=A*.7,h.rotation.x=-A*.7;let U=.042*A*A;if(c.position.y=f+U+.158*Math.max(0,L),h.position.y=x+U+.158*Math.max(0,-L),s.rotation.x=-A*.82,o.rotation.x=A*.82,s.rotation.z=-.078,o.rotation.z=.078,o.rotation.y=0,C?.pose){let P=1-$e(C.release);Ed(o,1,C.pose,P),l.rotation.x+=C.pose.nod*.55*P}v.material.opacity=(.81-.19*Math.abs(L))*R}return{walk:g,root:n}}function z1(e,t,r){let i=new Hn(-1,1,1,-1,.1,195),n=new ns,a=new Ve(16776693),s=new Ve(16310723),o,l,c,h,d,f,x,v,m=-1,g=!0,u="night",y=0,p=!1,_=!1,M=0,b,S=-1/0,E=!1,w=null,T=1.67,C=-1,R=-1,A=0,L=0,U=!0,P=0,z=0,I=!1,O,V=!1,W=null;function Q(){O?.resolve(),O=null}function be(){return!l||R<0||p||_?Promise.resolve():I?O?.ready||Promise.resolve():(N()||(V=!0),I=!0,O={},O.ready=new Promise(se=>{O.resolve=se}),O.ready)}function me(){I&&P&&(V=!0),I=!1,Q()}function $(){me(),W=null,P=0,A===1&&(z=1)}function ie(se,pe,Te=0,fe=0){!se||!pe||o&&o.w===se&&o.h===pe&&o.top===Te&&o.bottom===fe||(o=vc(se,pe,Te,fe),g=!0)}function ce(se){let pe=Eo.indexOf(se.focus),Te=se.result&&pe>=0;(Te||se.still||pe!==R)&&me();let fe=se.sky||"night",Ge=Number(se.avatar)||0;(u!==fe||_!==!!Te||Te&&pe!==R)&&(g=!0),d&&y!==Ge&&(ms(d.root),d=null),R!==pe&&(V=!0,E=!!l&&pe>=0&&!Te&&!se.still),u=fe,y=Ge,_=!!Te,R=pe,p=!!se.still,(pe>=0||C<0||!A||p||M>=o?.w)&&(M=se.aside||0),(p||_||!l)&&(W=null,P=0,C=R,A=C===-1?0:1,z=A,L=0,U=!0),C===-1&&R>=0&&(C=R)}function de(){l&&(ms(l),f.shadow.dispose?.(),l=d=x=null)}function Y(){de(),m=_?R:-1,l=et(n);let se=U1(u,m),pe=u==="night"||m===2;f=O4(l,se,pe);let Te=o.wide;c={x:0,y:.072,z:F1(o.hub,o)};let fe=Te?1.06:1;x=o.zones.map(({id:Ge,x:we,y:Ae},nt)=>{let Ie=(nt?1.77:2.16)*fe,Ze={x:(we-o.w/2)/o.unit,z:F1(Ae,o),radius:Ie};if(_&&nt!==R)return Ze;let B=[3.03,2,1.97][nt]*fe,D=Ze.z-c.z,Z=Math.hypot(Ze.x,D);Ze.yaw=Math.atan2(-Ze.x,-D);let re=_?nt===1?.33:nt===2?-.36:0:Ze.yaw,oe=Kt(1-B/Z);return Ze.end={x:Ze.x*oe,z:c.z+D*oe},Ze.length=Z*oe,Ze.bearing=Math.atan2(Ze.x,D),Ze.city=R1(l,t,Ge,nt,fe,re,Ze),Ze.city.root.position.set(Ze.x,0,Ze.z),_||(Ze.road=P1(l,c,Ze,1.97,B,nt)),Ze}),h=_?null:L1(l,0,c.z,1),v=N1(l,o,x,se,pe,m,c.z),g=!1}function ee(se){if(L=0,C<0||p||_)return;let pe=R===C;if(W&&(I||!pe||W.release>0?(W.release+=se/.16,(!W.pose||W.release>=1)&&(W=null)):z===1&&(W.age+=se,W.pose=Td(W.age,!0),W.pose||(W=null))),P&&(!I||!pe)){P=Kt(P-se/.48);return}if(pe&&A===1){I?z>0?z=Kt(z-se/.26):P=Kt(P+se/.89):z=Kt(z+se/.31);return}z=0;let Te=pe?C===0?.93:.8:R>=0?.18:.51,fe=Kt(A+(pe?1:-1)*se/Te);pe&&fe===1&&!I&&(W={age:0,release:0,pose:null}),L=Math.sign(fe-A),E&&pe&&A<.84&&fe>=.84&&(E=!1,r?.()),A=fe,!A&&!pe&&(C=R,L=0)}function ae(se){if(!o)return;let pe=w==null?0:Kt((se-w)/1e3,0,V?.033:.144);V=!1,w=se,g&&Y(),p||(T+=pe,ee(pe));let Te=p?2:T,fe=$e(A),Ge=$e(P),we=$e((A-.09)/.87),Ae=$e((A-.37)/.25),nt={x:0,z:0},Ie=0,Ze=Bd,B=o.unit,D=.5,Z=.5,re={...c};if(C>=0){let ve=x[C],De=M>0&&!_,_e=Math.min((o.w-M)*.75/(C===0?5.28:4.74),o.h*(_?.046:De?.103:C===0?.052:.059))/o.unit;B=o.unit*Math.pow(_e,fe),re.x=ve.end.x*we,re.z=Mt(c.z,ve.end.z,we),re.y=.042+.03*(1-$e((we*ve.length-.46)/.27))+.023*$e((.8-(1-we)*ve.length)/.25),nt={x:ve.x*fe,z:ve.z*fe},Ze=Mt(Bd,_?.412:C===0?.5:.41,fe),Ie=(_?[0,-.23,.23][C]:ve.yaw)*fe,D=Mt(.5,.5-M*.5/o.w,fe),Z=Mt(.5,_?.262:De?.553:.294,fe)-(!_&&!De?.054*Math.sin(Pt*fe):0),_||ve.road.focus(we,Math.sin(we*Pt)),P&&(Object.assign(re,ve.city.gate(Ge)),nt.x=Mt(ve.x,re.x,Ge),nt.z=Mt(ve.z,re.z,Ge),Ze=Mt(Ze,.285,Ge),D=Mt(D,.5,Ge),Z=Mt(Z,.59,Ge),B*=1+(De?.82:1.26)*Ge)}if(!_){d||(d=H4(l,y,1.03),U=!0);let ve=x[C],De=ve?ve.bearing:-.22,ze=$e(z),_e=Math.sin(Pt*ze),ke=P?Kt(Math.min(P,1-P)*6):_e>.001?.34*_e:L?Kt(Math.min(A,1-A)*8):0,We=-.22;if(ve){let Re=L<0?De+Pt:De+(C===1?Pt:-Pt)*ze;We+=Vd(Re-We)*$e(A/.21)}let je=we*(C===0?3.5:2.5)*Tt+ze*Tt;d.walk(re,We,je+Ge*(C===0?3:2)*Tt,ke,Te,pe,U||A===1,fe,P,ze,W),h.dim(1-$e((A-.62)/.33))}U=!1;for(let[ve,De]of x.entries()){if(!De.city||(De.city.update(Te),_))continue;let ze=ve===C||C<0?1:1-$e((A-.32)/.57);De.city.dim(ze),ve!==C&&De.road.focus(0,0),De.road.dim(ze),De.road.extend(ve===C?Ae:0)}(!b||se-S>=15e3)&&(b=ac(),S=se),f.position.set(14*b.x,12+10*b.altitude,6),f.color.set(16753764).lerp(a,b.white).lerp(s,1-b.day),f.intensity=1.81+.28*b.day,v(Te,b);let oe=o.w/B,le=o.h/B;i.left=-D*oe,i.right=oe*(1-D),i.top=Z*le,i.bottom=-(1-Z)*le;let Se=wt(nt.x,0,nt.z);i.position.set(Se.x+42*Math.sin(Ie)*Math.cos(Ze),42*Math.sin(Ze),Se.z+42*Math.cos(Ie)*Math.cos(Ze)),i.lookAt(Se),i.updateProjectionMatrix(),i.updateMatrixWorld(!0),e(n,i,m<0?u==="dusk"?0:1:m,Te,null,0,0),I&&P===1&&Q()}function N(){return p||_?!1:W||R!==C||P!==(I?1:0)?!0:C>=0&&(A<1||z!==(I?0:1))}return{resize:ie,accept:ce,frame:ae,active:N,enter:be,cancelEntry:me,progress:()=>A,pause(){$(),E=!1,w=null,S=-1/0},dispose(){$(),de()}}}function O1(e,t){let r=e.parentElement,i=r.querySelector(".lobby-foot"),n=r.querySelector(".welcome"),a=Array.from(r.querySelectorAll('.gateways [data-act="choose"]')),s=z1((...P)=>c(...P),gc,t),o,l,c,h,d=0,f=0,x="",v=!1,m=!1,g=!1,u,y=()=>g||m||document.hidden||!e.isConnected;function p(P){if(u)return u.ready;if(y()||!l||o.still||o.result||o.focus!==P)return null;let z=u={};z.ready=new Promise(I=>{z.finish=()=>{u===z&&(u=null,clearTimeout(z.timer),I())}}),z.timer=setTimeout(z.finish,2500);try{Promise.resolve(s.enter()).then(z.finish,z.finish),d||(d=requestAnimationFrame(C))}catch{z.finish()}return z.ready}function _(){u?.finish(),g||s.cancelEntry()}function M(){u?.finish(),d&&cancelAnimationFrame(d),d=0,s.pause()}function b(){h?.removeEventListener("webglcontextlost",S),c?.dispose?.(),l?.dispose?.(),l?.forceContextLoss?.(),l=c=null,x=""}function S(P){P.preventDefault(),g||(b(),v=!0,R(o))}function E(){let P=e.getBoundingClientRect(),z=Math.round(P.width),I=Math.round(P.height);if(!z||!I)return!1;let O=n?Math.round(n.getBoundingClientRect().bottom-P.top)+7:0,V=i?Math.round(P.bottom-i.getBoundingClientRect().top)+8:0,W=vc(z,I,O,V);a.forEach(($,ie)=>{let{left:ce,top:de,width:Y,height:ee}=W.zones[ie],ae="left:"+ce+"px;top:"+de+"px;width:"+Y+"px;height:"+ee+"px";$.getAttribute("style")!==ae&&$.setAttribute("style",ae)});let Q=0;if(o.result){let $=r.querySelector(".play-surface")?.getBoundingClientRect();$&&(Q=Math.max(0,z-$.width-2*($.left-P.left)))}else if(o.focus&&(z>=850||z>I&&I<=470)){let $=document.querySelector("dialog[open][data-kind=config]");$&&(Q=$.offsetWidth+Math.min(z*.062,84))}s.resize(z,I,O,V),s.accept({...o,aside:Q}),l||(h=document.createElement("canvas"),[l,c]=fc(h,v),v||h.addEventListener("webglcontextlost",S),e.dataset.surface=v?"cpu":"gl");let be=Math.min(devicePixelRatio||1,1.75,1640/Math.max(z,I)),me=[z,I,be].join("/");return me!==x&&(l.setPixelRatio(be),l.setSize(z,I,!1),x=me),!0}function w(P){s.frame(P),h.parentElement!==e&&e.replaceChildren(h);let z=s.active()?"walking":"rest";e.dataset.motion!==z&&(e.dataset.motion=z);let I=!o.focus&&s.progress()>.18;e.classList.contains("returning")!==I&&e.classList.toggle("returning",I),f=P}function T(){if(M(),b(),!v)return v=!0,R(o);e.dataset.surface="unavailable"}function C(P){if(d=0,y())return M();let z=s.active()?v?16:45:v?6:20;if(P-f>1e3/z-1)try{w(P)}catch{return T()}o.still||(d=requestAnimationFrame(C))}function R(P,z=m){if(o=P,m=z,!P||y())return M();(o.still||o.result)&&u?.finish();try{if(!E())return;w(performance.now())}catch{return T()}!d&&!o.still&&(d=requestAnimationFrame(C))}let A=()=>R(o),L=typeof ResizeObserver<"u"?new ResizeObserver(A):null;for(let P of[e,n,i])P&&L?.observe(P);document.addEventListener("visibilitychange",A),window.addEventListener("resize",A),window.addEventListener("pagehide",M),window.addEventListener("pageshow",A);function U(){g=!0,M(),L?.disconnect(),document.removeEventListener("visibilitychange",A),window.removeEventListener("resize",A),window.removeEventListener("pagehide",M),window.removeEventListener("pageshow",A),s.dispose(),b(),e.replaceChildren(),e.removeAttribute("data-motion")}return{host:e,update:R,enter:p,cancelEntry:_,dispose:U}}var yc=[[0,"night","今夜玩哪一局？"],[5,"dawn","早安，开一局？"],[10,"day","今天玩哪一局？"],[17,"dusk","傍晚，来一局？"],[20,"night","今晚玩哪一局？"]];function Co(e=new Date){let t=e.getHours(),r=yc.length-1;for(;r&&t<yc[r][0];)r--;let[,i,n]=yc[r];return{id:i,title:n,file:(i==="night"?"wintergarden":i)+".webp"}}function H1(e,t=()=>new Date){let r=null;function i(){r!==null&&clearTimeout(r),r=null}function n(){i();let a=t(),s=new Date(a.getTime()),o=yc.find(([l])=>l>a.getHours());s.setHours(o?o[0]:24,0,0,0),r=setTimeout(n,Math.max(50,s.getTime()-a.getTime()+25)),typeof r?.unref=="function"&&r.unref(),e(Co(a))}return{start:n,stop:i}}var B1={pawn:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zM8 4h4v4H8zM4 8h4v4H4zm4 4h4v4H8zm-4 4h4v4H4zM16 4h4v4h-4zm-4 4h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4z"/>',cube:'<path d="M14 4h4v2h-4zm-4-2h4v2h-4zM6 8h4v2H6zm0 10h4v2H6zm4-8h4v2h-4zm0 10h4v2h-4zm4-12h4v2h-4zm0 10h4v2h-4zM6 4h4v2H6zM2 6h4v2H2zm0 10h4v2H2zM18 6h4v2h-4zm0 10h4v2h-4z"/>  <path d="M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2z"/>',photo:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-4 8h2v2h-2zm-2 2h2v2h-2zm4 0h2v2h-2zm-8 0h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z"/>  <path d="M20 16h2v2h-2zM8 16h2v2H8zm-2 2h2v2H6zM8 6h2v2H8zM6 8h2v2H6zm2 2h2v2H8zm2-2h2v2h-2z"/>',expand:'<path d="M4 13h16v-2H4zm7-8h2V3h-2zM9 7h4V5H9zm4 0h2V5h-2zm2 2h2V7h-2zM7 9h8V7H7zm4 10h2v2h-2zm-2-2h4v2H9zm4 0h2v2h-2zm2-2h2v2h-2zm-8 0h8v2H7z"/>',pivot:'<path d="M17 5h2v2h-2zM5 17h2v2H5zm6-14h2v6h-2zM9 1h2v8H9zm0 8h2v2H9zm10 8H9v2h10zM5 7H3v10h2z"/>  <path d="M13 15h-2v6h2zm2-2h-2v8h2zm0 8h-2v2h2zM5 5h10v2H5zm14 12h2V7h-2z"/>',people:'<path d="M5 2h6v2H5zm10 0h4v2h-4zM5 10h6v2H5zm10 0h4v2h-4zm4-6h2v6h-2zm-8 0h2v6h-2zM3 4h2v6H3zM0 18h2v4H0zm14 0h2v4h-2zm8 0h2v4h-2zM4 14h8v2H4zm12 0h4v2h-4zM2 16h2v2H2zm10 0h2v2h-2zm8 0h2v2h-2z"/>',clock:'<path d="M6 2h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zm-2-2h2v2h-2zM4 4h2v2H4zm2 18h12v-2H6zm12-2h2v-2h-2zM4 20h2v-2H4zm7-14h2v7h-2zm2 7h2v2h-2zm2 2h2v2h-2z"/>',history:'<path d="M6 2h14v2H6zm0 18h14v2H6zM20 4h2v16h-2zM4 4h2v16H4z"/>  <path d="M2 7h6v2H2zm0 4h6v2H2zm0 4h6v2H2zM16 4h2v16h-2z"/>',speaker:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm10 0h-4v-2h4v2ZM7 10H5v4h2v2H3V8h4v2Zm14 6h-2V8h2v8Zm-4-2h-2v-4h2v4ZM9 8H7V6h2v2Zm10 0h-4V6h4v2Z"/>',mute:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm-2-8H5v4h2v2H3V8h4v2Zm10.001 5.224h-2v-2H17v-2h-1.999v-2h2v2H19v2h-1.999v2Zm3.999 0h-2v-2h2v2Zm0-4h-2v-2h2v2ZM9 8H7V6h2v2Z"/>',book:'<path d="M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z"/>',arrow:'<path d="M4 11v2h16v-2zm12 2v2h2v-2zm-2 2v2h2v-2zm-2 2v2h2v-2zm4-6V9h2v2z"/>  <path d="M14 15V7h2v8zm-2 2V5h2v12z"/>',right:'<path d="M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z"/>',down:'<path d="M13 16h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 10H5V8h2v2Zm12 0h-2V8h2v2Z"/>',back:'<path d="M20 11v2H4v-2zM8 13v2H6v-2zm2 2v2H8v-2zm2 2v2h-2v-2zm-4-6V9H6v2z"/>  <path d="M10 15V7H8v8zm2 2V5h-2v12z"/>',close:'<path d="M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z"/>',key:'<path d="M11 18H3V16H11V18ZM23 15H21V18H17V16H19V13H21V11H11V8H13V9H23V15ZM3 16H1V8H3V16ZM17 16H15V15H13V16H11V13H17V16ZM9 14H5V10H9V14ZM11 8H3V6H11V8Z"/>',ticket:'<path d="M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM4 8h16v4H4zm2 6h6v2H6z"/>',check:'<path d="M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z"/>',plus:'<path d="M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z"/>',copy:'<path d="M8 6h12v2H8zM4 2h12v2H4zm2 6h2v12H6zM2 4h2v12H2zm6 16h12v2H8zM20 8h2v12h-2zm-4-4h2v2h-2zM4 16h2v2H4z"/>',chat:'<path d="M20 2H4v2h16zm0 14H6v2h14zm2-12h-2v12h2zM4 4H2v18h2zm2 14H4v2h2zm0-6h4v2H6zm0-4h8v2H6z"/>',send:'<path d="M4 19h4v2H2v-8h2v6Zm8 0H8v-2h4v2Zm4-2h-4v-2h4v2Zm4-2h-4v-2h4v2Zm-10-2H4v-2h6v2Zm12 0h-2v-2h2v2ZM8 5H4v6H2V3h6v2Zm12 6h-4V9h4v2Zm-4-2h-4V7h4v2Zm-4-2H8V5h4v2Z"/>',star:'<path d="M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4z"/>',cards:'<path d="M6 8h12v2H6zm0 4h8v2H6zM4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2z"/>',eye:'<path d="M16 20H8v-2h8v2Zm-8-2H4v-2h4v2Zm12 0h-4v-2h4v2ZM4 16H2v-2h2v2Zm10-6h-2v2h2v-2h2v4h-2v2h-4v-2H8v-4h2V8h4v2Zm8 6h-2v-2h2v2ZM2 14H0v-4h2v4Zm22 0h-2v-4h2v4ZM4 10H2V8h2v2Zm18 0h-2V8h2v2ZM8 8H4V6h4v2Zm12 0h-4V6h4v2Zm-4-2H8V4h8v2Z"/>',lock:'<path d="M5 8h14v2H5zm0 12h14v2H5zM3 10h2v10H3zm16 0h2v10h-2zM7 4h2v4H7zm2-2h6v2H9zm6 2h2v4h-2z"/>',replay:'<path d="M13 20H9V18H13V20ZM19 16H21V18H19V20H17V18H15V16H17V8H19V16ZM9 18H7V16H9V18ZM7 6H9V8H7V16H5V8H3V6H5V4H7V6ZM15 16H13V14H15V16ZM23 16H21V14H23V16ZM3 10H1V8H3V10ZM11 10H9V8H11V10ZM17 8H15V6H17V8ZM15 6H11V4H15V6Z"/>',flag:'<path d="M4 2h2v20H4z"/>  <path d="M4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z"/>',play:'<path d="M15 11h-2V9h2zm0 4h-2v-2h2zm-2 2h-2v-2h2zm0-8h-2V7h2zm-2-2H9V5h2zM9 21H7V3h2zm6-8h2v-2h-2zm-6 4h2v2H9z"/>',crown:'<path d="M3 3h2v12H3zm16 0h2v12h-2zm-8 0h2v2h-2zM9 5h2v2H9zM5 5h2v2H5z"/>  <path d="M3 3h2v2H3zm4 4h2v2H7zm6-2h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2zM5 15h14v2H5zm-2 4h18v2H3z"/>',shuffle:'<path d="M10 19H2v-2h8v2Zm12 0h-8v-2h8v2Zm-10-2h-2v-6h2v6Zm6-10h2v2h2v2h-2v2h-2v2h-2v-4h-4V9h4V5h2v2ZM8 11H2V9h6v2Z"/>',spy:'<path d="M15 10h5v2h-5zM4 10h5v2H4zm16 2h2v5h-2zM9 12h2v5H9zm4 0h2v5h-2zM2 12h2v5H2zm13 5h5v2h-5zM4 17h5v2H4zm7-5h2v2h-2zM2 6h2v6H2zm18 0h2v6h-2zM4 4h2v2H4zm14 0h2v2h-2zM6 12h3v2H6zm11 0h3v2h-3zM4 14h2v3H4zm11 0h2v3h-2zm-9 2h3v1H6zm11 0h3v1h-3zm-9-2h1v2H8zm11 0h1v2h-1z"/>',shield:'<path d="M4 2h16v2H4zM2 4h2v10H2zm18 0h2v10h-2zM4 14h2v2H4zm2 2h2v2H6zm4 4h4v2h-4zm10-6h-2v2h2zm-2 2h-2v2h2zm-2 2h-2v2h2zm-6 0H8v2h2z"/>',mask:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',dossier:'<path d="M4 4h6v2H4zm0 14h16v2H4zM20 8h2v10h-2zM2 6h2v12H2zm8 0h10v2H10z"/>',case:'<path d="M2 8h2v12H2zm18 0h2v12h-2zM4 6h16v2H4zm0 14h16v2H4zM8 4h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2z"/>',focus:'<path d="M5 1h14v2H5zM3 3h2v2H3zm0 16h2v2H3zm16 0h2v2h-2zm0-16h2v2h-2zm2 2h2v14h-2zM5 21h14v2H5zM1 5h2v14H1zm8 0h6v2H9zM5 9h2v6H5zm4 8h6v2H9zm8-8h2v6h-2zm-6 0h2v2h-2zM7 7h2v2H7zm0 8h2v2H7zm8 0h2v2h-2zm0-8h2v2h-2zm-6 4h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2z"/>',menu:'<path d="M20 18H4v-2h16v2Zm0-5H4v-2h16v2Zm0-5H4V6h16v2Z"/>',pair:'<path d="M7 2h14v2H7zm0 14h14v2H7zm-4 4h14v2H3zM5 4h2v12H5zM1 8h2v12H1zm20-4h2v12h-2zm-4 6h2v2h-2zm2 2h2v2h-2zm-4 0h2v2h-2zm-2 2h2v2h-2zm-2-8h2v2h-2zM9 8h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2zM3 6h2v2H3zm14 12h2v2h-2z"/>',moon:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',undo:'<path d="M18 20h-6v-2h6v2Zm2-2h-2v-8h2v8Zm-10-4H8v-2H6v-2H4V8h2V6h2V4h2v4h8v2h-8v4Z"/>',trophy:'<path d="M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z"/>'};var At={avalon:{name:"阿瓦隆",type:"阵营推理",time:"30–60",min:5,max:10,intro:"三次远征成功，守住梅林。",steps:[["秘密身份","好人要完成三次任务，邪恶阵营要破坏三次。梅林认得大部分坏人，却不能暴露自己。"],["组队与投票","队长点棋子选人，讨论后分别点「发言完毕」，再投票。同意过半才出发。连续三次否决后，下一支队伍讨论完直接出发。"],["执行任务","队员秘密出牌。好人只能出成功，坏人可选失败。通常有一张失败牌就失败，7 人及以上的第四轮需要两张。"],["最后的机会","好人完成三次任务后，刺客还有一次机会指出梅林。命中则邪恶阵营翻盘，猜错则好人获胜。"]],hint:"第一次玩？当好人就观察投票，当坏人也可以先帮忙完成任务。"},undercover:{name:"谁是卧底",type:"语言推理",time:"10–20",min:3,max:8,intro:"说出线索，找出拿到不同词的人。",steps:[["看自己的暗号","多数人拿到同一个词，卧底拿到另一个相近的词。只有暗号是确定的，谁都可能是卧底。"],["描述暗号","每人说一个特征，不要直接说出暗号。说完请点「发言完毕」。线上依次发言，线下自行决定先后。"],["投出怀疑对象","点一位玩家，再确认投票。最高票出局，平票时只在并列玩家中重投。出局后可以旁观。"],["揭晓胜负","找出所有卧底，平民获胜。场上卧底人数达到平民人数，卧底获胜。"]],hint:"第一句可以从使用场景说起，给自己留一点余地。"},cipher:{name:"无间风云",type:"警匪推理",time:"15–30",min:4,max:8,intro:"查清身份，保住己方首领。",steps:[["确认阵营","每人三张底牌。探长带领忠警，主谋带领黑警，首领牌优先。没有首领牌，就看忠诚与变节哪种更多。"],["每回合选一项行动","调查一张暗牌、领装备、拿枪牌或开枪。领装备和拿枪牌都要亮一张自己的暗牌，全部已亮则免。"],["瞄准与开枪","拿枪时先选目标，下次轮到你才能开枪。持枪时若调查或领装备，行动后可以改指。开枪后 24 秒自动结算，全员表态可提前结算。开枪者可在结算前撤回。"],["保护首领","没有人阻止时，目标亮出全部底牌。普通成员出局，首领第一次受伤并补装备，第二次出局。对方首领出局即胜。一人集齐两张首领牌则独赢。"],["使用装备","共 16 种装备，每人只留一件。有人开枪时，「证人保护」能阻止开枪，旁观者可用「替身通行证」代替目标。选「不干预」后就不能再用装备。"],["咖啡接手","在别人的回合打出咖啡，等对方结束后轮到你，再从你的位置继续。"]],hint:"初次试玩先查一张牌。只看到一张忠诚，还不能确定对方是忠警。"}},yr={good:"好人",evil:"邪恶",civilian:"平民",undercover:"卧底",honest:"忠警",crooked:"黑警",solo:"双面人"},he=(e,t=20)=>`<svg class="glyph" aria-hidden="true" width="${t}" height="${t}" fill="currentColor" viewBox="0 0 24 24">${B1[e]||""}</svg>`,Le=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function br(e,t=""){let r=cr(e);return`<span aria-hidden="true" class="portrait ${t}" data-animal="${r.name}"><img class="portrait-strip${r.duo?" duo-strip":r.masked?" masked-strip":""}" alt="" draggable="false" src="./art/${r.photo}" style="left:-${r.x}%;top:-${r.y}%"></span>`}var bs=e=>`<span aria-hidden="true" class="illustration ${e}"></span>`,Gd=e=>`<span class="metadata">${he("people",17)} ${e.min}–${e.max} 人<i></i>${he("clock",16)} ${e.time} 分钟</span>`,$d=()=>'<span class="trim" aria-hidden="true"></span>';function V1(e){let t=At[e];return`<div class="guide ${e}"><div class="guide-banner"><div class="minor-heading">${he("book")} 游戏规则</div>
    <h2 id="dialog-title">${t.name}${e==="cipher"?" · 雾港对峙":""}</h2>${Gd(t)}
    <p>${t.intro}</p></div>
    <ol>${t.steps.map(([r,i])=>`<li><div><strong>${r}</strong><p>${i}</p></div></li>`).join("")}</ol>
    <aside>${he("star",16)}${t.hint}</aside></div>`}var te=(e,t,r="plain",i=!1,n="")=>`<button type="button" class="${r}" data-act="${e}" ${i?"disabled":""} ${n}>${t}</button>`,xa=(e,t,r,i="")=>te(e,he(t),"tool",!1,`aria-label="${r}" title="${r}" ${i}`);function G1(e){return`<canvas width="640" height="548" data-realm="${e}" class="miniature" aria-hidden="true"></canvas>`}var B4=(e,t)=>typeof e=="string"&&e.startsWith(t)&&/^[A-Za-z0-9_-]{32}$/.test(e.slice(t.length));function V4(e){let t=crypto.getRandomValues(new Uint8Array(24));return e+btoa(String.fromCharCode(...t)).replace(/\+/g,"-").replace(/\//g,"_")}function Wd(e,t,r){let i=["avalon","undercover","cipher"].includes(r)?"invite-"+r+".html":"",n=new URL("./"+i,e);return n.searchParams.set("room",String(t)),n.href}async function bc(e,t,r=""){let i=new AbortController,n=setTimeout(()=>i.abort(),r?15e3:8500);try{let a={"Content-Type":"application/json"};r&&(a["X-Roundtable-Book"]=r);let s=await fetch(e,{method:"POST",headers:a,body:JSON.stringify(r?{...t,avatar20:!0}:t),signal:i.signal,credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer"}),o=await s.json();if(s.status>=500)throw Error("暂时无法连接房间服务。");if(!s.ok||!o.ok)throw Object.assign(new Error(o.error||"操作没有完成，请重试"),{code:o.errorCode||"REQUEST",active:o.active});return o}finally{clearTimeout(n)}}function Ms(e){return Object.assign(new Error(e),{code:"STORAGE"})}function $1(e,t){if(!e)return null;let r=new URL(e),i=["127.0.0.1","localhost"].includes(r.hostname);if(r.protocol!=="https:"&&!i)throw Error("请使用安全的连接。");let n="WX1.",a=g=>B4(g,n),s=r.href,o="roundtable.wechat.v1";function l(){try{let g=t().getItem(o);return a(g)?g:null}catch{return null}}function c(g){if(!a(g))throw Ms("存档码格式不正确。");try{if(t().setItem(o,g),l()===g)return}catch{}throw Ms("请允许当前浏览器保存网站数据，再使用云存档。")}let h=l();function d(){if(!h){let g=l()||V4(n);c(g),h=g}if(l()!==h)throw Ms("此设备已切换存档，请刷新页面。");return h}async function f(g){let u=d(),y=await bc(s,g,u);if(h!==u||l()!==u)throw Ms("此设备已切换存档，请刷新页面。");return y}async function x(g){let u=g.trim();if(!a(u))throw Ms("请输入以 "+n+" 开头的完整个人存档码。");let y=await bc(s,{op:"book"},u);if(!y.profile)throw Ms("找不到这份存档，请核对后重试。");return{key:u,profile:y.profile,active:y.active}}function v(g){c(g),h=g}function m(){h&&h===l()&&t().removeItem(o),h=null}return{call:f,preview:x,use:v,forget:m,storageName:o,exists:()=>!!h,key:()=>h&&l()===h?h:null}}function Mc(){let e=crypto.getRandomValues(new Uint8Array(1))[0]%Mi.length;return{avatar:e,nickname:Mi[e]}}function W1(){return'<span class="edition" title="微信和网页共用同一张桌">微信同桌</span>'}function jd(e){return!e||!At[e.id]?"":te("resume",he("replay",16)+"继续"+At[e.id].name+" · "+Le(e.code),"resume-room")}function j1(e){return`<div class="archive-bar"><div class="archive-note">${he(e?"check":"key",17)}
    <span>${e?"已连接云存档":"保存名片或开局时建立云存档"}</span></div>
    ${te("archive",e?"备份与恢复":"找回存档","inline")}</div>`}function q1(e,t){return`<div class="sheet archive">
    <div class="minor-heading">${he("lock",17)} 仅自己可见</div><h2 id="dialog-title">个人云存档</h2>
    <p class="note">微信与网页共用同一份 WX1 存档。</p>
    ${t?`<div class="archive-person">${br(e.avatar)}
      <div><b>${Le(e.nickname)}</b><small>个人资料和已结束的对局自动保存</small></div></div>
      <p>换设备前请备份个人存档码。凭它就能找回名片和战绩，这也是唯一的恢复凭证。</p>
      <div class="archive-warning">${he("lock",18)}<span>请保存在安全的地方。邀请朋友只需要房间号，别把存档码发给任何人。</span></div>
      ${te("copyBook",he("copy",18)+"复制个人存档码","primary")}
      ${te("revealBook",he("eye",16)+"显示存档码","secondary",!1,'aria-pressed="false"')}
      <div class="secret-output" hidden><input id="backup-value" aria-label="我的个人存档码" readonly autocomplete="off" spellcheck="false"></div>`:"<p>已经玩过？输入之前备份的个人存档码，在这里继续使用自己的头像、昵称和对局记录。</p>"}
    ${te("restoreBook",he("key",17)+(t?"使用其他存档":"输入个人存档码"),t?"secondary":"primary")}
    <p class="privacy-note">无需注册。昵称和头像会显示给同桌玩家。个人记录保存游戏、时间、人数、自己的身份和赛果，不保存聊天内容与他人身份。房间闲置约四小时后失效。</p>
    <div class="archive-actions">
       ${te("editCard","返回名片","inline")}
       ${t?te("bookOptions","存档管理","inline"):""}
    </div></div>`}function X1(e){return`<form class="sheet archive" id="restore-book">
    <div class="minor-heading">${he("key",17)} 跨设备恢复</div><h2 id="dialog-title">找回个人存档</h2>
    <p>请在原设备上点右上角头像，打开「备份与恢复」并复制存档码。</p>
    <label for="restore-value">个人存档码</label>
    <input id="restore-value" type="password" class="field" name="pass" maxlength="90" placeholder="WX1. …" autocomplete="off" autocapitalize="none" spellcheck="false" required>
    ${e?"<small>这会切换本机的存档。请先备份当前存档码，原记录会保留在云端。</small>":""}
    <button class="primary">核对存档</button>${te("archive","返回","secondary")}</form>`}function Z1(e){return`<div class="sheet archive"><h2 id="dialog-title">使用这份存档？</h2>
    <div class="archive-person">${br(e.avatar)}<strong>${Le(e.nickname)}</strong></div>
    <p>确认后，本设备将同步这份名片和对局记录。</p>
    ${te("useBook","确认使用","primary")}${te("archive","取消","secondary")}</div>`}function Y1(){return`<div class="sheet archive"><h2 id="dialog-title">存档管理</h2>
    <p>退出后本机将不再关联这份云存档。请先备份存档码，否则无法找回。</p>
    ${te("archive","返回备份","primary")}
    ${te("forgetBook","仅在本机退出","secondary")}
    ${te("erasePrompt","删除我的云存档","danger")}</div>`}function K1(){return`<form class="sheet archive" id="erase-book">
    <h2 id="dialog-title">删除云存档？</h2>
    <p>删除后，所有设备上的这份名片、战绩和存档码都将失效。此操作无法撤销。</p>
    <label for="confirm-erase">请输入「删除」以确认</label>
    <input id="confirm-erase" name="confirm" class="field" required autocomplete="off" pattern="删除" maxlength="2">
    <button class="danger" disabled>永久删除</button>
    ${te("archive","取消","secondary")}</form>`}function J1(e){return`<div class="sheet archive"><h2 id="dialog-title">已在另一张桌边</h2>
    <p>${Le(At[e.id]?.name)} · ${Le(e.code)}。一份存档只能占一个座位，回到原桌后可以继续或离开。</p>
    ${te("resume","回到原桌","primary")}${te("close","返回大厅","secondary")}</div>`}var G4=e=>new Date(e).toLocaleString("zh-CN",{year:"numeric",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1});function qd(e,t,r=1){let{wins:i,total:n,entries:a,before:s}=t,o=a.map(l=>{let c=At[l.id],h=l.role||yr[l.side];if(!c)return"";let d=Le(l.count)+" 人",f=l.seconds<60?"不到 1 分钟":Math.max(1,Math.round(l.seconds/60))+" 分钟",x=l.id==="avalon"?"任务 "+l.trace.filter(v=>v==="win").length+" 成 "+l.trace.filter(v=>v==="loss").length+" 败":"共 "+l.rounds+(l.id==="cipher"?" 回合":" 轮");return`<details class="past-game ${l.id}">
      <summary>
        <span class="mini-art">${bs(l.id)}</span>
        <span class="past-name"><b>${c.name}</b><small>${G4(l.at)} · ${d}</small></span>
        <span class="past-label ${l.won?"victory":""}">${l.won?"胜利":"落败"}<small>${Le(h)}</small></span>
        ${he("down",15)}
      </summary>
      <div class="past-result">${Le(yr[l.winner])}胜利 · ${x}<small>${f}${l.practice?" · 单人试玩":""}${l.reason?" · "+Le(l.reason):""}</small></div>
    </details>`}).join("");return`<div class="sheet archive results">
    <h2 id="dialog-title">对局记录</h2>
    <div class="stats">
      ${br(e.avatar)}
      <div><b>${Le(e.nickname)}</b><small>${n?"云端记录":"个人名片"}</small></div>
      <span><strong>${n}</strong>总局数</span><span><strong>${i}</strong>获胜</span>
    </div>
    ${n?`<div class="past-list">${o}</div>`:`<div class="empty">${he("history",37)}<p>还没有完成的对局</p><small>每次结算都会自动记录你的身份和赛果。</small>${te("close","去选一局","secondary")}</div>`}
    ${r>1||s?`<div class="book-pages">${te("newer","上一页","inline",r===1)}<span>${r}</span>${te("older","下一页","inline",!s)}</div>`:""}
    ${te("archive",he("key",16)+"存档备份与恢复","inline archive-link")}</div>`}function Sc(e=0){let t=null,r=e;return{advance(i){return t!==null&&(r+=Math.max(0,Math.min(160,i-t))),t=i,r},read(){return r},pause(){t=null}}}function Ti(e,t){let r=Math.min(1,Math.max(0,e/t));return r*r*(3-2*r)}function wc(e=0){let t=Sc(e),r=Sc(e),i=t;return{focus(n){let a=n?r:t;return a===i?!1:(i.pause(),i=a,i.pause(),!0)},read:()=>i.read(),pause:()=>i.pause(),advance:n=>i.advance(n)}}function Q1(e,t,r="",i=!1){if(e&&e.posture===t&&e.mark===r)return e;let n={posture:t,mark:r,pose:null,lighting:[0,0,0,0],move:null};if(!e?.pose||i||r==="private"||e.mark==="private"||e.mark==="nominated"&&r!=="voting"||e.mark==="voting"&&!r)return n;let a=r==="joining"||r==="nominated",s=r==="runoff"&&e.mark!=="runoff";return!a&&!s&&e.posture===t&&!e.move||(n.move={from:e.pose.slice(),glow:e.lighting[3],raised:a,candidate:s,start:null}),n}function eg(e,t,r,i){let n=e.move;n&&n.start==null&&(n.start=r);let a=n?Math.max(0,r-n.start):0;if(!n||i||a>=(n.raised||n.candidate?660:230))return e.pose=t,e.move=null,e.lighting[3]=0,t;let s=Ti(a,220),o=t.map((h,d)=>n.from[d]+(h-n.from[d])*s),l=n.raised?.92:n.candidate?.48:0,c=a<85?n.glow+(l-n.glow)*Ti(a,85):l*(1-Ti(a-85,575));return e.lighting[3]=c,n.raised&&(o[2]+=.32*Math.sin(Math.PI*Ti(a,395))),e.pose=o,o}var Ss=[{id:"lens",title:"显影镜",effect:"查验另一人的一张暗牌，不消耗本轮行动。",when:"任意行动阶段"},{id:"press",title:"记者证",effect:"选一张你亲自查过、仍然有效的暗牌，向全桌公开。",when:"任意行动阶段"},{id:"veil",title:"化名册",effect:"收回你的一张普通明牌，重新混排自己的暗牌。已受伤时不可用。",when:"任意行动阶段"},{id:"swap",title:"调包信",effect:"交换自己与另一人各一张暗牌。可能更换阵营，集齐两张首领牌可独赢。",when:"任意行动阶段"},{id:"seal",title:"封存令",effect:"让另一位持牌者交回枪牌，解除其指向。",when:"任意行动阶段"},{id:"witness",title:"证人保护",effect:"阻止本次开枪，开枪者交回枪牌。已表态后不能再用。",when:"开枪后、结算前"},{id:"shift",title:"换班表",effect:"改变轮转方向，此后按新方向行动。",when:"任意行动阶段"},{id:"aid",title:"急救箱",effect:"移除一名在场首领的受伤标记。已经亮出的牌仍然公开。",when:"任意行动阶段"},{id:"return",title:"接应车",effect:"令一名出局的普通成员以公开身份回到桌边。",when:"任意行动阶段"},{id:"mirror",title:"替身通行证",effect:"仅旁观者可在表态前替代目标。每次开枪限改一次，倒计时继续。",when:"开枪后、结算前"},{id:"split",title:"密令改签",effect:"把自己的一张普通暗牌在忠诚与变节间翻转，可能换队。首领牌不能改签。",when:"任意行动阶段"},{id:"coffee",title:"咖啡",effect:"当前回合结束后由你行动，再从你的位置按当前方向轮转。已有接手人时不能用。",when:"其他玩家的回合"},{id:"bag",title:"证物袋",effect:"把一位桌友的装备交给另一位桌友，不能交给自己。收到第二件时由接收者选留一件。",when:"任意行动阶段"},{id:"polygraph",title:"测谎仪",effect:"与另一人互查全部暗牌。双方只在各自的私人笔记里看到结果。",when:"任意行动阶段"},{id:"serum",title:"吐真剂",effect:"指定一位还有暗牌的玩家，由对方自己选一张公开。可以指定自己。",when:"任意行动阶段"},{id:"taser",title:"电击器",effect:"自己行动且没有枪牌时，从另一人接手枪牌并立即选定指向。本回合不能开枪。",when:"自己的行动阶段"}];var Lo=Ss.map(e=>e.id),Io=["quest","sunstone","bloodstone","approve","reject","mark","chest","crown","ballot","lantern"],$4=new Set(Lo.concat(Io)),Xd=new Map,it=14723153,qt=11366206,ir=16771258,Xt=1974580,Ro=4605272,Tc=7484711,Ts=1209198,Zd=7662559,Es=16742739,_a=9644353,ws=2181233,W4=5517387;function ig(e){return $4.has(e)?(Xd.has(e)||Xd.set(e,ls(e,t=>j4(t,e))),Xd.get(e)):null}function j4(e,t){let{drum:r,box:i,beam:n,face:a,joint:s,at:o}=e,l=(v,m,g,u,y,p,_,M=0)=>i(v,m-y*.5,g,u,y,p,_,M),c=(v,m,g,u,y=0)=>n(v,m,g,u,8,y),h=(v,m,g,u,y,p,_=0,M=24)=>n([v,m,g],[v,m,g+y],u,p,M,_),d=(v,m,g,u,y,p)=>{let _=[[v-u,m,g],[v,m+y,g],[v+u,m,g],[v,m-y,g]];for(let M=0;M<4;M++)a([_[M],_[(M+1)%4],[v,m,g+u*.6]],p,M===0?Qe:Yt)};function f(v,m,g,u){for(let y of[-1,1])for(let p of[-1,1])l(y*(v-12),m+p*(u-6),g,25,9,9,it,H),l(y*(v-6),m+p*(u-13),g,9,25,9,it,H)}function x(v,m,g,u=it){l(v,m,g,26,35,10,u,H),l(v,m,g+6,13,16,4,Xt),l(v,m+5,g+10,7,17,4,it)}if(t==="lens"){c([-134,-80,0],[-15,68,0],21,qt,H),c([-133,-81,0],[-64,6,0],23,Tc),c([-144,-95,0],[-133,-81,0],26,it,H),c([-71,-3,0],[-61,10,0],28,it,H),h(41,119,-19,107,37,it,H),h(41,119,18,95,5,Xt),h(41,119,23,85,6,2777963,Yt),h(41,119,29,77,4,4697780,Yt),h(41,119,-23,89,6,3843763,Yt);for(let v=0;v<3;v++)c([8+v*18,171-v*6,36],[-11+v*16,143-v*11,36],5-v,12386292,Qe);d(93,69,32,7,11,ir)}else if(t==="press"){l(0,56,0,254,166,97,Xt),l(0,129,1,258,36,100,9603207,H),l(0,-24,0,256,16,100,qt,H),l(-61,169,4,78,63,58,Ro),l(-61,173,34,54,26,7,ir,Qe),l(61,129,52,42,26,12,ws,Yt),r(87,146,2,19,18,_a,12,19,H);for(let v=0;v<4;v++)h(10,49,40+v*21,76-v*5,22,[qt,Ro,it,Xt][v],H);h(10,49,126,44,7,ws,Yt),h(10,49,135,32,4,2700627,Yt),h(-2,66,139,10,2,9556450,Qe);for(let v=0;v<3;v++)l(-97+v*9,36,52,4,91,6,5327186);for(let v=0;v<4;v++)l(-68+v*39,44,-51,25,37,9,Ro)}else if(t==="veil"){l(0,67,0,191,254,51,Xt),l(4,70,0,192,243,44,ir);for(let v of[-27,27])l(0,70,v,208,262,13,ws);l(-89,70,0,31,260,74,4470098);for(let v of[-40,-18,155,176])l(-89,v,0,34,8,77,it,H);f(98,70,36,125);for(let v of[-1,1]){c([8,44,38],[v*67,112,38],11,it,H);for(let m=0;m<3;m++)l(7+v*(35+12*m),83-m*17,39,28,7,9,it,H)}d(8,66,48,19,40,ir),l(27,-56,1,19,49,6,_a)}else if(t==="swap"){l(0,60,0,299,187,28,14067058),l(0,61,10,288,180,20,ir),a([[-146,149,25],[146,149,25],[0,34,32]],16500621);for(let v of[-1,1])c([v*143,151,26],[0,34,34],3,qt),c([v*141,-24,26],[v*36,57,25],2,qt);h(0,43,27,39,12,_a,0,13),h(0,43,40,30,8,12399928,H,12),d(0,43,50,13,21,ir),l(0,60,-18,266,159,4,13469532),l(0,61,-22,255,149,4,ir)}else if(t==="seal")l(0,-42,0,211,55,138,qt,H),l(0,-60,0,218,15,146,5317420),l(0,-12,0,196,17,129,it,H),r(0,-5,0,60,27,it,12,39,H),r(0,22,0,43,42,Tc,12,27),r(0,64,0,27,64,9650476,12,60),r(0,127,0,60,45,10570036,12,48),r(0,172,0,48,15,it,12,33,H),r(0,59,0,34,8,it,12,33,H),d(0,-37,71,16,22,ir);else if(t==="witness"){for(let v=0;v<3;v++){let m=126-14*v,g=v*13;l(0,120,g,2*m,129-v*15,19,[qt,ir,ws][v],v<2?H:0),a([[-m,66+v*2,g+10],[m,66+v*2,g+10],[0,-86+14*v,g+10]],[qt,ir,ws][v])}h(0,82,37,54,13,1583428);for(let v=0;v<5;v++){let m=lt*v/5,g=u=>[Math.sin(u)*77,82+Math.cos(u)*77,54];a([[0,82,64],g(m),g(m+2*lt/5)],v%2?it:ir,H)}d(0,82,63,25,30,it);for(let v of[-1,1])for(let m=0;m<3;m++)l(v*(84-m*12),96-m*26,41,8,21,6,it,H)}else if(t==="shift"){h(0,207,-10,28,17,it,H),h(0,207,8,15,4,Xt),l(0,176,1,36,26,41,qt,H),h(0,55,-22,124,48,qt,H),h(0,55,27,121,9,it,H),h(0,55,37,107,8,1452089);for(let v=0;v<12;v++){let m=Math.sin(v*lt/12),g=Math.cos(v*lt/12);c([m*80,55+g*80,49],[m*97,55+g*97,49],4,ir,H)}s(4,0,55,57,()=>c([0,55,57],[4,120,57],4,16412756,Qe)),c([4,55,54],[-42,78,54],5,it,H),h(0,55,58,13,8,it,H)}else if(t==="bag"){l(0,43,0,218,204,64,7553066),l(0,54,5,228,173,69,13210712),l(0,85,40,222,116,9,9786423),a([[-111,134,47],[111,134,47],[94,87,47],[0,31,48],[-94,87,47]],15910797);for(let v of[-1,1])c([0,33,50],[v*96,90,50],3,qt,H),l(v*79,39,1,15,198,79,6173994),x(v*79,12,45),l(v*50,161,0,14,52,20,Xt),l(v*50,144,0,24,18,24,it,H);l(0,188,0,110,18,22,Tc),l(0,192,0,74,18,26,6765610),h(0,43,48,36,9,8659254,0,12),h(0,43,58,29,5,13579584,0,12),d(0,43,64,12,16,it)}else if(t==="polygraph"){l(0,56,-5,262,220,94,Xt),l(0,56,42,245,200,12,qt,H),l(0,56,50,237,192,11,4281957),l(0,86,55,211,111,13,Xt),l(0,86,63,194,96,5,931899);for(let m=-3;m<=3;m++)l(m*24,86,67,1.6,93,2,2909027);for(let m=-1;m<=1;m++)l(0,86+m*25,67,192,1.6,2,2909027);let v=[[-95,80],[-64,80],[-47,103],[-31,80],[-15,80],[2,125],[20,49],[36,94],[52,80],[93,80]];v.slice(1).forEach(([m,g],u)=>c([...v[u],71],[m,g,71],3.4,8323019,Qe));for(let m of[-80,80])h(m,-4,56,21,16,Xt,H),h(m,-4,72,16,3,it,H),l(m,-4,77,4,16,3,Xt);for(let m of[-1,0,1])l(m*23,-5,60,14,11,6,m?Ts:Es,Qe);for(let m of[-89,89])l(m,-61,0,41,14,71,qt,H)}else if(t==="serum"){r(0,-74,0,66,17,qt,12,77,H),r(0,-57,0,76,127,3771804,12,83,Yt),r(0,70,0,83,49,9629413,12,35,Yt),r(0,119,0,34,48,3771804,12,34,Yt),r(0,160,0,43,17,it,12,43,H),r(0,177,0,27,31,11890492,10,33),r(0,207,0,34,5,15316860,10),r(0,-19,0,81,61,16768949,12,84),d(0,10,86,18,25,1794662);for(let g of[-36,-22])c([g,58,74],[g,72,74],3,ir,Qe);for(let g of[-.4,2.9])o(0,0,0,g,()=>l(-52,-39,58,6,17,6,9629413,Qe))}else if(t==="taser"){l(0,53,0,168,268,67,Xt),l(0,60,0,184,220,79,13991465),l(0,69,41,152,172,13,3419448);for(let v of[-1,1])l(84*v,70,45,9,180,6,it,H),l(53*v,188,0,33,25,45,qt,H),l(53*v,205,0,22,12,33,9761773,Qe);for(let v=-2;v<=2;v++)l(v*22,-50,37,10,28,7,Ro);a([[6,144,50],[-51,55,50],[-6,55,50],[41,144,50]],16764214,Qe),a([[-8,83,51],[50,83,51],[-26,-5,51]],16771695,Qe),l(0,72,-43,111,120,8,Ro);for(let v=-2;v<=2;v++)l(0,72+v*18,-49,90,6,6,Xt)}else if(t==="coffee"){for(let[u,y,p,_,M]of[[-92,119,10,2311766,139],[-82,139,9,it,141],[-73,141,5,16770490,134]])r(-13,u,0,y,p,_,24,M,_===it?H:0);r(-19,-68,0,58,13,qt,16,63,H),r(-19,-55,0,63,107,16770490,16,91),r(-19,-29,0,71,51,2311766,16,84);for(let[u,y]of[[-31,71],[22,85]])r(-19,u,0,y,5,it,16,y+1,H);r(-19,52,0,93,10,qt,16,93,H),r(-19,62,0,93,4,ir,16,91),r(-19,66,0,79,1,4858905,20),r(-19,67,0,71,1,9585442,20),r(-21,68,-3,61,1,4857877,20);let g=[[61,42,0],[111,44,0],[127,24,0],[126,-6,0],[105,-25,0],[45,-38,0]];g.slice(1).forEach((u,y)=>c(g[y],u,12,16770490,H)),e.at(-19,-2,80,0,()=>d(0,0,0,17,20,it));for(let[u,y]of[[-46,118],[10,159]]){let p=[[u,82,2],[u-10,99,2],[u+10,116,1],[u+11,y+6,1],[u-8,y+23,0]];p.slice(1).forEach((_,M)=>c(p[M],_,5-M*.65,16768949,Qe))}}else if(t==="aid"||t==="chest"){let v=t==="aid";l(0,46,0,242,177,125,v?Ts:Tc),l(0,93,0,245,8,127,Xt),l(0,-42,0,242,12,125,qt,H);for(let g of[-1,1])l(g*46,147,0,13,36,26,it,H),l(g*95,49,0,13,185,132,v?8830130:q4),x(g*79,87,68);l(0,169,0,103,23,28,Xt),v?(l(0,25,68,115,32,9,tg),l(0,25,68,32,115,9,tg)):(l(0,30,66,90,73,12,qt,H),l(0,30,73,71,53,6,Xt),d(0,30,77,16,22,it))}else if(t==="return"){l(0,24,0,320,88,146,15635526,H),l(0,1,0,326,25,156,Xt),l(-8,96,0,185,71,118,3560040,Yt),l(-8,135,0,201,13,127,it,H),l(-8,152,0,51,21,27,ng,Qe);for(let v of[-1,1]){for(let m of[-1,1])h(m*99,0,v===1?72:-93,45,21,Xt),h(m*99,0,v===1?94:-101,28,9,qt,H),h(m*99,0,v===1?103:-106,12,4,9082531,H),l(v*160,39,m*49,7,21,28,v>0?ir:Es,Qe);l(-6,103,v*60,11,62,8,it,H);for(let m=0;m<9;m++)l(m*17-74,51+m%2*10,v*73,16,10,5,Xt)}}else if(t==="mirror"){h(0,62,-18,121,36,qt,H,12),h(0,62,20,114,7,ws,Yt,12);for(let v of[-1,1])l(v*53,86,36,90,87,20,ir),l(v*48,81,49,48,26,9,Xt),l(v*72,136,43,63,17,14,it,H),l(v*40,37,42,47,23,15,rg),l(v*83,158,40,14,51,13,it,H);l(0,60,45,36,112,33,rg),d(0,118,55,18,31,Zd),l(0,-64,-8,26,56,26,it,H)}else if(t==="split")for(let v of[-1,1])o(v*53,v*18,v*29,v*.32,()=>{l(0,67,0,156,232,18,it,H),l(0,67,0,140,216,21,v===1?_a:Ts),d(0,67,14,37,57,v===1?Es:Zd),f(65,67,14,97)});else X4(e,t,l,h,d,c)}var q4=5385522,tg=15988970,ng=16768642,rg=14259532;function X4(e,t,r,i,n,a){let{drum:s,at:o,beam:l}=e;if(t==="quest"){r(0,60,0,191,210,12,15911303);for(let c of[-1,1]){a([-114,63+c*110,0],[114,63+c*110,0],22,15314284);for(let h of[-1,1])a([h*108,63+c*110,0],[h*129,63+c*110,0],27,it,H)}for(let c=0;c<3;c++)r(-11,139-c*17,8,122-c*31,6,7,11627078);i(10,28,9,40,13,_a),n(10,28,24,18,26,it)}else if(t==="sunstone"||t==="bloodstone"){let c=t==="sunstone",h=c?4514765:16734277;s(0,-74,0,110,22,Xt,10,113),s(0,-52,0,115,14,it,10,103,H),s(0,-38,0,95,17,c?Ts:_a,10,80,H),s(0,-26,0,36,104,c?2139034:13186881,6,83,Yt),s(0,78,0,83,148,h,6,0,Yt);for(let d=0;d<5;d++)o(0,0,0,d*lt/5,()=>{s(0,-26,86,26,69,it,4,0,H),n(0,-40,108,10,13,h)})}else if(["approve","reject","mark"].includes(t)){let c=t==="approve"?Ts:t==="reject"?_a:W4;if(i(0,62,-22,131,47,qt,H),i(0,62,25,132,8,it,H),i(0,62,34,115,6,c),t==="approve")a([-64,63,52],[-15,12,52],15,ir,H),a([-15,12,52],[71,112,52],15,ir,H);else if(t==="reject")for(let h of[-1,1])a([-59*h,124,51],[59*h,1,51],15,ir,H);else{i(0,62,41,76,6,Es,Qe),i(0,62,47,61,6,c),n(0,62,55,18,22,Es);for(let h=0;h<4;h++){let d=lt*h/4;a([Math.cos(d)*49,62+Math.sin(d)*49,57],[Math.cos(d)*95,62+Math.sin(d)*95,57],6,it,H)}}}else if(t==="crown"){s(0,-33,0,112,61,qt,12,121,H),s(0,-20,0,121,33,it,12,121,H);for(let c=0;c<8;c++)o(0,0,0,lt*c/8,()=>{e.roof(0,20,107,96,c%2?100:146,39,9,13,it,H),s(0,c%2?115:160,107,13,18,ir,6,9,H),n(0,56,127,16,22,c%2?Zd:Es)})}else if(t==="ballot")r(0,23,0,211,133,146,Ts),r(0,82,0,227,23,159,qt,H),r(0,94,0,139,7,22,Xt),r(0,129,0,109,111,9,ir),r(0,171,0,114,9,10,it),n(0,18,75,20,27,it);else if(t==="lantern"){s(0,-64,0,91,33,Xt,8,79),s(0,-33,0,84,14,it,8,85,H),s(0,-17,0,62,146,ng,8,61,Qe);for(let c=0;c<8;c++)o(0,0,0,c*lt/8,()=>r(0,48,67,10,171,10,qt,H));s(0,122,0,95,52,it,8,41,H),s(0,174,0,42,16,Xt,8,38),i(0,209,-6,26,13,it,H),i(0,209,7,16,4,Xt)}}function Po(e){let t=e[0],r=e[1],i=e[2];return Math.sqrt(t*t+r*r+i*i)}function ef(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function Z4(e,t,r,i){return e[0]=t,e[1]=r,e[2]=i,e}function ag(e,t,r){return e[0]=t[0]+r[0],e[1]=t[1]+r[1],e[2]=t[2]+r[2],e}function sg(e,t,r){return e[0]=t[0]-r[0],e[1]=t[1]-r[1],e[2]=t[2]-r[2],e}function Y4(e,t,r){return e[0]=t[0]*r[0],e[1]=t[1]*r[1],e[2]=t[2]*r[2],e}function K4(e,t,r){return e[0]=t[0]/r[0],e[1]=t[1]/r[1],e[2]=t[2]/r[2],e}function Yd(e,t,r){return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e}function J4(e,t){let r=t[0]-e[0],i=t[1]-e[1],n=t[2]-e[2];return Math.sqrt(r*r+i*i+n*n)}function Q4(e,t){let r=t[0]-e[0],i=t[1]-e[1],n=t[2]-e[2];return r*r+i*i+n*n}function og(e){let t=e[0],r=e[1],i=e[2];return t*t+r*r+i*i}function e5(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}function t5(e,t){return e[0]=1/t[0],e[1]=1/t[1],e[2]=1/t[2],e}function tf(e,t){let r=t[0],i=t[1],n=t[2],a=r*r+i*i+n*n;return a>0&&(a=1/Math.sqrt(a)),e[0]=t[0]*a,e[1]=t[1]*a,e[2]=t[2]*a,e}function yg(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function lg(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[0],o=r[1],l=r[2];return e[0]=n*l-a*o,e[1]=a*s-i*l,e[2]=i*o-n*s,e}function r5(e,t,r,i){let n=t[0],a=t[1],s=t[2];return e[0]=n+i*(r[0]-n),e[1]=a+i*(r[1]-a),e[2]=s+i*(r[2]-s),e}function i5(e,t,r,i,n){let a=Math.exp(-i*n),s=t[0],o=t[1],l=t[2];return e[0]=r[0]+(s-r[0])*a,e[1]=r[1]+(o-r[1])*a,e[2]=r[2]+(l-r[2])*a,e}function n5(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[3]*i+r[7]*n+r[11]*a+r[15];return s=s||1,e[0]=(r[0]*i+r[4]*n+r[8]*a+r[12])/s,e[1]=(r[1]*i+r[5]*n+r[9]*a+r[13])/s,e[2]=(r[2]*i+r[6]*n+r[10]*a+r[14])/s,e}function a5(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[3]*i+r[7]*n+r[11]*a+r[15];return s=s||1,e[0]=(r[0]*i+r[4]*n+r[8]*a)/s,e[1]=(r[1]*i+r[5]*n+r[9]*a)/s,e[2]=(r[2]*i+r[6]*n+r[10]*a)/s,e}function s5(e,t,r){let i=t[0],n=t[1],a=t[2];return e[0]=i*r[0]+n*r[3]+a*r[6],e[1]=i*r[1]+n*r[4]+a*r[7],e[2]=i*r[2]+n*r[5]+a*r[8],e}function o5(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[0],o=r[1],l=r[2],c=r[3],h=o*a-l*n,d=l*i-s*a,f=s*n-o*i,x=o*f-l*d,v=l*h-s*f,m=s*d-o*h,g=c*2;return h*=g,d*=g,f*=g,x*=2,v*=2,m*=2,e[0]=i+h+x,e[1]=n+d+v,e[2]=a+f+m,e}var l5=(function(){let e=[0,0,0],t=[0,0,0];return function(r,i){ef(e,r),ef(t,i),tf(e,e),tf(t,t);let n=yg(e,t);return n>1?0:n<-1?Math.PI:Math.acos(n)}})();function c5(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}var vn=class bg extends Array{constructor(t=0,r=t,i=t){return super(t,r,i),this}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(t){this[0]=t}set y(t){this[1]=t}set z(t){this[2]=t}set(t,r=t,i=t){return t.length?this.copy(t):(Z4(this,t,r,i),this)}copy(t){return ef(this,t),this}add(t,r){return r?ag(this,t,r):ag(this,this,t),this}sub(t,r){return r?sg(this,t,r):sg(this,this,t),this}multiply(t){return t.length?Y4(this,this,t):Yd(this,this,t),this}divide(t){return t.length?K4(this,this,t):Yd(this,this,1/t),this}inverse(t=this){return t5(this,t),this}len(){return Po(this)}distance(t){return t?J4(this,t):Po(this)}squaredLen(){return og(this)}squaredDistance(t){return t?Q4(this,t):og(this)}negate(t=this){return e5(this,t),this}cross(t,r){return r?lg(this,t,r):lg(this,this,t),this}scale(t){return Yd(this,this,t),this}normalize(){return tf(this,this),this}dot(t){return yg(this,t)}equals(t){return c5(this,t)}applyMatrix3(t){return s5(this,this,t),this}applyMatrix4(t){return n5(this,this,t),this}scaleRotateMatrix4(t){return a5(this,this,t),this}applyQuaternion(t){return o5(this,this,t),this}angle(t){return l5(this,t)}lerp(t,r){return r5(this,this,t,r),this}smoothLerp(t,r,i){return i5(this,this,t,r,i),this}clone(){return new bg(this[0],this[1],this[2])}fromArray(t,r=0){return this[0]=t[r],this[1]=t[r+1],this[2]=t[r+2],this}toArray(t=[],r=0){return t[r]=this[0],t[r+1]=this[1],t[r+2]=this[2],t}transformDirection(t){let r=this[0],i=this[1],n=this[2];return this[0]=t[0]*r+t[4]*i+t[8]*n,this[1]=t[1]*r+t[5]*i+t[9]*n,this[2]=t[2]*r+t[6]*i+t[10]*n,this.normalize()}},cg=new vn,u5=1,h5=1,ug=!1,Mg=class{constructor(e,t={}){e.canvas||console.error("gl not passed as first argument to Geometry"),this.gl=e,this.attributes=t,this.id=u5++,this.VAOs={},this.drawRange={start:0,count:0},this.instancedCount=0,this.gl.renderer.bindVertexArray(null),this.gl.renderer.currentGeometry=null,this.glState=this.gl.renderer.state;for(let r in t)this.addAttribute(r,t[r])}addAttribute(e,t){if(this.attributes[e]=t,t.id=h5++,t.size=t.size||1,t.type=t.type||(t.data.constructor===Float32Array?this.gl.FLOAT:t.data.constructor===Uint16Array?this.gl.UNSIGNED_SHORT:this.gl.UNSIGNED_INT),t.target=e==="index"?this.gl.ELEMENT_ARRAY_BUFFER:this.gl.ARRAY_BUFFER,t.normalized=t.normalized||!1,t.stride=t.stride||0,t.offset=t.offset||0,t.count=t.count||(t.stride?t.data.byteLength/t.stride:t.data.length/t.size),t.divisor=t.instanced||0,t.needsUpdate=!1,t.usage=t.usage||this.gl.STATIC_DRAW,t.buffer||this.updateAttribute(t),t.divisor){if(this.isInstanced=!0,this.instancedCount&&this.instancedCount!==t.count*t.divisor)return console.warn("geometry has multiple instanced buffers of different length"),this.instancedCount=Math.min(this.instancedCount,t.count*t.divisor);this.instancedCount=t.count*t.divisor}else e==="index"?this.drawRange.count=t.count:this.attributes.index||(this.drawRange.count=Math.max(this.drawRange.count,t.count))}updateAttribute(e){let t=!e.buffer;t&&(e.buffer=this.gl.createBuffer()),this.glState.boundBuffer!==e.buffer&&(this.gl.bindBuffer(e.target,e.buffer),this.glState.boundBuffer=e.buffer),t?this.gl.bufferData(e.target,e.data,e.usage):this.gl.bufferSubData(e.target,0,e.data),e.needsUpdate=!1}setIndex(e){this.addAttribute("index",e)}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}setInstancedCount(e){this.instancedCount=e}createVAO(e){this.VAOs[e.attributeOrder]=this.gl.renderer.createVertexArray(),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.bindAttributes(e)}bindAttributes(e){e.attributeLocations.forEach((t,{name:r,type:i})=>{if(!this.attributes[r]){console.warn(`active attribute ${r} not being supplied`);return}let n=this.attributes[r];this.gl.bindBuffer(n.target,n.buffer),this.glState.boundBuffer=n.buffer;let a=1;i===35674&&(a=2),i===35675&&(a=3),i===35676&&(a=4);let s=n.size/a,o=a===1?0:a*a*4,l=a===1?0:a*4;for(let c=0;c<a;c++)this.gl.vertexAttribPointer(t+c,s,n.type,n.normalized,n.stride+o,n.offset+c*l),this.gl.enableVertexAttribArray(t+c),this.gl.renderer.vertexAttribDivisor(t+c,n.divisor)}),this.attributes.index&&this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.attributes.index.buffer)}draw({program:e,mode:t=this.gl.TRIANGLES}){this.gl.renderer.currentGeometry!==`${this.id}_${e.attributeOrder}`&&(this.VAOs[e.attributeOrder]||this.createVAO(e),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.gl.renderer.currentGeometry=`${this.id}_${e.attributeOrder}`),e.attributeLocations.forEach((i,{name:n})=>{let a=this.attributes[n];a.needsUpdate&&this.updateAttribute(a)});let r=2;this.attributes.index?.type===this.gl.UNSIGNED_INT&&(r=4),this.isInstanced?this.attributes.index?this.gl.renderer.drawElementsInstanced(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*r,this.instancedCount):this.gl.renderer.drawArraysInstanced(t,this.drawRange.start,this.drawRange.count,this.instancedCount):this.attributes.index?this.gl.drawElements(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*r):this.gl.drawArrays(t,this.drawRange.start,this.drawRange.count)}getPosition(){let e=this.attributes.position;if(e.data)return e;if(!ug)return console.warn("No position buffer data found to compute bounds"),ug=!0}computeBoundingBox(e){e||(e=this.getPosition());let t=e.data,r=e.size;this.bounds||(this.bounds={min:new vn,max:new vn,center:new vn,scale:new vn,radius:1/0});let i=this.bounds.min,n=this.bounds.max,a=this.bounds.center,s=this.bounds.scale;i.set(1/0),n.set(-1/0);for(let o=0,l=t.length;o<l;o+=r){let c=t[o],h=t[o+1],d=t[o+2];i.x=Math.min(c,i.x),i.y=Math.min(h,i.y),i.z=Math.min(d,i.z),n.x=Math.max(c,n.x),n.y=Math.max(h,n.y),n.z=Math.max(d,n.z)}s.sub(n,i),a.add(i,n).divide(2)}computeBoundingSphere(e){e||(e=this.getPosition());let t=e.data,r=e.size;this.bounds||this.computeBoundingBox(e);let i=0;for(let n=0,a=t.length;n<a;n+=r)cg.fromArray(t,n),i=Math.max(i,this.bounds.center.squaredDistance(cg));this.bounds.radius=Math.sqrt(i)}remove(){for(let e in this.VAOs)this.gl.renderer.deleteVertexArray(this.VAOs[e]),delete this.VAOs[e];for(let e in this.attributes)this.gl.deleteBuffer(this.attributes[e].buffer),delete this.attributes[e]}},d5=1,hg={},Sg=class{constructor(e,{vertex:t,fragment:r,uniforms:i={},transparent:n=!1,cullFace:a=e.BACK,frontFace:s=e.CCW,depthTest:o=!0,depthWrite:l=!0,depthFunc:c=e.LEQUAL}={}){e.canvas||console.error("gl not passed as first argument to Program"),this.gl=e,this.uniforms=i,this.id=d5++,t||console.warn("vertex shader not supplied"),r||console.warn("fragment shader not supplied"),this.transparent=n,this.cullFace=a,this.frontFace=s,this.depthTest=o,this.depthWrite=l,this.depthFunc=c,this.blendFunc={},this.blendEquation={},this.stencilFunc={},this.stencilOp={},this.transparent&&!this.blendFunc.src&&(this.gl.renderer.premultipliedAlpha?this.setBlendFunc(this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA):this.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA)),this.vertexShader=e.createShader(e.VERTEX_SHADER),this.fragmentShader=e.createShader(e.FRAGMENT_SHADER),this.program=e.createProgram(),e.attachShader(this.program,this.vertexShader),e.attachShader(this.program,this.fragmentShader),this.setShaders({vertex:t,fragment:r})}setShaders({vertex:e,fragment:t}){if(e&&(this.gl.shaderSource(this.vertexShader,e),this.gl.compileShader(this.vertexShader),this.gl.getShaderInfoLog(this.vertexShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${dg(e)}`)),t&&(this.gl.shaderSource(this.fragmentShader,t),this.gl.compileShader(this.fragmentShader),this.gl.getShaderInfoLog(this.fragmentShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${dg(t)}`)),this.gl.linkProgram(this.program),!this.gl.getProgramParameter(this.program,this.gl.LINK_STATUS))return console.warn(this.gl.getProgramInfoLog(this.program));this.uniformLocations=new Map;let r=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_UNIFORMS);for(let a=0;a<r;a++){let s=this.gl.getActiveUniform(this.program,a);this.uniformLocations.set(s,this.gl.getUniformLocation(this.program,s.name));let o=s.name.match(/(\w+)/g);s.uniformName=o[0],s.nameComponents=o.slice(1)}this.attributeLocations=new Map;let i=[],n=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let s=this.gl.getActiveAttrib(this.program,a),o=this.gl.getAttribLocation(this.program,s.name);o!==-1&&(i[o]=s.name,this.attributeLocations.set(s,o))}this.attributeOrder=i.join("")}setBlendFunc(e,t,r,i){this.blendFunc.src=e,this.blendFunc.dst=t,this.blendFunc.srcAlpha=r,this.blendFunc.dstAlpha=i,e&&(this.transparent=!0)}setBlendEquation(e,t){this.blendEquation.modeRGB=e,this.blendEquation.modeAlpha=t}setStencilFunc(e,t,r){this.stencilRef=t,this.stencilFunc.func=e,this.stencilFunc.ref=t,this.stencilFunc.mask=r}setStencilOp(e,t,r){this.stencilOp.stencilFail=e,this.stencilOp.depthFail=t,this.stencilOp.depthPass=r}applyState(){this.depthTest?this.gl.renderer.enable(this.gl.DEPTH_TEST):this.gl.renderer.disable(this.gl.DEPTH_TEST),this.cullFace?this.gl.renderer.enable(this.gl.CULL_FACE):this.gl.renderer.disable(this.gl.CULL_FACE),this.blendFunc.src?this.gl.renderer.enable(this.gl.BLEND):this.gl.renderer.disable(this.gl.BLEND),this.cullFace&&this.gl.renderer.setCullFace(this.cullFace),this.gl.renderer.setFrontFace(this.frontFace),this.gl.renderer.setDepthMask(this.depthWrite),this.gl.renderer.setDepthFunc(this.depthFunc),this.blendFunc.src&&this.gl.renderer.setBlendFunc(this.blendFunc.src,this.blendFunc.dst,this.blendFunc.srcAlpha,this.blendFunc.dstAlpha),this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB,this.blendEquation.modeAlpha),this.stencilFunc.func||this.stencilOp.stencilFail?this.gl.renderer.enable(this.gl.STENCIL_TEST):this.gl.renderer.disable(this.gl.STENCIL_TEST),this.gl.renderer.setStencilFunc(this.stencilFunc.func,this.stencilFunc.ref,this.stencilFunc.mask),this.gl.renderer.setStencilOp(this.stencilOp.stencilFail,this.stencilOp.depthFail,this.stencilOp.depthPass)}use({flipFaces:e=!1}={}){let t=-1;this.gl.renderer.state.currentProgram===this.id||(this.gl.useProgram(this.program),this.gl.renderer.state.currentProgram=this.id),this.uniformLocations.forEach((r,i)=>{let n=this.uniforms[i.uniformName];for(let a of i.nameComponents){if(!n)break;if(a in n)n=n[a];else{if(Array.isArray(n.value))break;n=void 0;break}}if(!n)return fg(`Active uniform ${i.name} has not been supplied`);if(n&&n.value===void 0)return fg(`${i.name} uniform is missing a value parameter`);if(n.value.texture)return t=t+1,n.value.update(t),Kd(this.gl,i.type,r,t);if(n.value.length&&n.value[0].texture){let a=[];return n.value.forEach(s=>{t=t+1,s.update(t),a.push(t)}),Kd(this.gl,i.type,r,a)}Kd(this.gl,i.type,r,n.value)}),this.applyState(),e&&this.gl.renderer.setFrontFace(this.frontFace===this.gl.CCW?this.gl.CW:this.gl.CCW)}remove(){this.gl.deleteProgram(this.program)}};function Kd(e,t,r,i){i=i.length?f5(i):i;let n=e.renderer.state.uniformLocations.get(r);if(i.length)if(n===void 0||n.length!==i.length)e.renderer.state.uniformLocations.set(r,i.slice(0));else{if(p5(n,i))return;n.set?n.set(i):m5(n,i),e.renderer.state.uniformLocations.set(r,n)}else{if(n===i)return;e.renderer.state.uniformLocations.set(r,i)}switch(t){case 5126:return i.length?e.uniform1fv(r,i):e.uniform1f(r,i);case 35664:return e.uniform2fv(r,i);case 35665:return e.uniform3fv(r,i);case 35666:return e.uniform4fv(r,i);case 35670:case 5124:case 35678:case 36306:case 35680:case 36289:return i.length?e.uniform1iv(r,i):e.uniform1i(r,i);case 35671:case 35667:return e.uniform2iv(r,i);case 35672:case 35668:return e.uniform3iv(r,i);case 35673:case 35669:return e.uniform4iv(r,i);case 35674:return e.uniformMatrix2fv(r,!1,i);case 35675:return e.uniformMatrix3fv(r,!1,i);case 35676:return e.uniformMatrix4fv(r,!1,i)}}function dg(e){let t=e.split(`
`);for(let r=0;r<t.length;r++)t[r]=r+1+": "+t[r];return t.join(`
`)}function f5(e){let t=e.length,r=e[0].length;if(r===void 0)return e;let i=t*r,n=hg[i];n||(hg[i]=n=new Float32Array(i));for(let a=0;a<t;a++)n.set(e[a],a*r);return n}function p5(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function m5(e,t){for(let r=0,i=e.length;r<i;r++)e[r]=t[r]}var Jd=0;function fg(e){Jd>100||(console.warn(e),Jd++,Jd>100&&console.warn("More than 100 program warnings - stopping logs."))}var Qd=new vn,g5=1,wg=class{constructor({canvas:e=document.createElement("canvas"),width:t=300,height:r=150,dpr:i=1,alpha:n=!1,depth:a=!0,stencil:s=!1,antialias:o=!1,premultipliedAlpha:l=!1,preserveDrawingBuffer:c=!1,powerPreference:h="default",autoClear:d=!0,webgl:f=2}={}){let x={alpha:n,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h};this.dpr=i,this.alpha=n,this.color=!0,this.depth=a,this.stencil=s,this.premultipliedAlpha=l,this.autoClear=d,this.id=g5++,f===2&&(this.gl=e.getContext("webgl2",x)),this.isWebgl2=!!this.gl,this.gl||(this.gl=e.getContext("webgl",x)),this.gl||console.error("unable to create webgl context"),this.gl.renderer=this,this.setSize(t,r),this.state={},this.state.blendFunc={src:this.gl.ONE,dst:this.gl.ZERO},this.state.blendEquation={modeRGB:this.gl.FUNC_ADD},this.state.cullFace=!1,this.state.frontFace=this.gl.CCW,this.state.depthMask=!0,this.state.depthFunc=this.gl.LEQUAL,this.state.premultiplyAlpha=!1,this.state.flipY=!1,this.state.unpackAlignment=4,this.state.framebuffer=null,this.state.viewport={x:0,y:0,width:null,height:null},this.state.textureUnits=[],this.state.activeTextureUnit=0,this.state.boundBuffer=null,this.state.uniformLocations=new Map,this.state.currentProgram=null,this.extensions={},this.isWebgl2?(this.getExtension("EXT_color_buffer_float"),this.getExtension("OES_texture_float_linear")):(this.getExtension("OES_texture_float"),this.getExtension("OES_texture_float_linear"),this.getExtension("OES_texture_half_float"),this.getExtension("OES_texture_half_float_linear"),this.getExtension("OES_element_index_uint"),this.getExtension("OES_standard_derivatives"),this.getExtension("EXT_sRGB"),this.getExtension("WEBGL_depth_texture"),this.getExtension("WEBGL_draw_buffers")),this.getExtension("WEBGL_compressed_texture_astc"),this.getExtension("EXT_texture_compression_bptc"),this.getExtension("WEBGL_compressed_texture_s3tc"),this.getExtension("WEBGL_compressed_texture_etc1"),this.getExtension("WEBGL_compressed_texture_pvrtc"),this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),this.vertexAttribDivisor=this.getExtension("ANGLE_instanced_arrays","vertexAttribDivisor","vertexAttribDivisorANGLE"),this.drawArraysInstanced=this.getExtension("ANGLE_instanced_arrays","drawArraysInstanced","drawArraysInstancedANGLE"),this.drawElementsInstanced=this.getExtension("ANGLE_instanced_arrays","drawElementsInstanced","drawElementsInstancedANGLE"),this.createVertexArray=this.getExtension("OES_vertex_array_object","createVertexArray","createVertexArrayOES"),this.bindVertexArray=this.getExtension("OES_vertex_array_object","bindVertexArray","bindVertexArrayOES"),this.deleteVertexArray=this.getExtension("OES_vertex_array_object","deleteVertexArray","deleteVertexArrayOES"),this.drawBuffers=this.getExtension("WEBGL_draw_buffers","drawBuffers","drawBuffersWEBGL"),this.parameters={},this.parameters.maxTextureUnits=this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),this.parameters.maxAnisotropy=this.getExtension("EXT_texture_filter_anisotropic")?this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0}setSize(e,t){this.width=e,this.height=t,this.gl.canvas.width=e*this.dpr,this.gl.canvas.height=t*this.dpr,this.gl.canvas.style&&Object.assign(this.gl.canvas.style,{width:e+"px",height:t+"px"})}setViewport(e,t,r=0,i=0){this.state.viewport.width===e&&this.state.viewport.height===t||(this.state.viewport.width=e,this.state.viewport.height=t,this.state.viewport.x=r,this.state.viewport.y=i,this.gl.viewport(r,i,e,t))}setScissor(e,t,r=0,i=0){this.gl.scissor(r,i,e,t)}enable(e){this.state[e]!==!0&&(this.gl.enable(e),this.state[e]=!0)}disable(e){this.state[e]!==!1&&(this.gl.disable(e),this.state[e]=!1)}setBlendFunc(e,t,r,i){this.state.blendFunc.src===e&&this.state.blendFunc.dst===t&&this.state.blendFunc.srcAlpha===r&&this.state.blendFunc.dstAlpha===i||(this.state.blendFunc.src=e,this.state.blendFunc.dst=t,this.state.blendFunc.srcAlpha=r,this.state.blendFunc.dstAlpha=i,r!==void 0?this.gl.blendFuncSeparate(e,t,r,i):this.gl.blendFunc(e,t))}setBlendEquation(e,t){e=e||this.gl.FUNC_ADD,!(this.state.blendEquation.modeRGB===e&&this.state.blendEquation.modeAlpha===t)&&(this.state.blendEquation.modeRGB=e,this.state.blendEquation.modeAlpha=t,t!==void 0?this.gl.blendEquationSeparate(e,t):this.gl.blendEquation(e))}setCullFace(e){this.state.cullFace!==e&&(this.state.cullFace=e,this.gl.cullFace(e))}setFrontFace(e){this.state.frontFace!==e&&(this.state.frontFace=e,this.gl.frontFace(e))}setDepthMask(e){this.state.depthMask!==e&&(this.state.depthMask=e,this.gl.depthMask(e))}setDepthFunc(e){this.state.depthFunc!==e&&(this.state.depthFunc=e,this.gl.depthFunc(e))}setStencilMask(e){this.state.stencilMask!==e&&(this.state.stencilMask=e,this.gl.stencilMask(e))}setStencilFunc(e,t,r){this.state.stencilFunc===e&&this.state.stencilRef===t&&this.state.stencilFuncMask===r||(this.state.stencilFunc=e||this.gl.ALWAYS,this.state.stencilRef=t||0,this.state.stencilFuncMask=r||0,this.gl.stencilFunc(e||this.gl.ALWAYS,t||0,r||0))}setStencilOp(e,t,r){this.state.stencilFail===e&&this.state.stencilDepthFail===t&&this.state.stencilDepthPass===r||(this.state.stencilFail=e,this.state.stencilDepthFail=t,this.state.stencilDepthPass=r,this.gl.stencilOp(e,t,r))}activeTexture(e){this.state.activeTextureUnit!==e&&(this.state.activeTextureUnit=e,this.gl.activeTexture(this.gl.TEXTURE0+e))}bindFramebuffer({target:e=this.gl.FRAMEBUFFER,buffer:t=null}={}){this.state.framebuffer!==t&&(this.state.framebuffer=t,this.gl.bindFramebuffer(e,t))}getExtension(e,t,r){return t&&this.gl[t]?this.gl[t].bind(this.gl):(this.extensions[e]||(this.extensions[e]=this.gl.getExtension(e)),t?this.extensions[e]?this.extensions[e][r].bind(this.extensions[e]):null:this.extensions[e])}sortOpaque(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:e.zDepth!==t.zDepth?e.zDepth-t.zDepth:t.id-e.id}sortTransparent(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.zDepth!==t.zDepth?t.zDepth-e.zDepth:t.id-e.id}sortUI(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:t.id-e.id}getRenderList({scene:e,camera:t,frustumCull:r,sort:i}){let n=[];if(t&&r&&t.updateFrustum(),e.traverse(a=>{if(!a.visible)return!0;a.draw&&(r&&a.frustumCulled&&t&&!t.frustumIntersectsMesh(a)||n.push(a))}),i){let a=[],s=[],o=[];n.forEach(l=>{l.program.transparent?l.program.depthTest?s.push(l):o.push(l):a.push(l),l.zDepth=0,!(l.renderOrder!==0||!l.program.depthTest||!t)&&(l.worldMatrix.getTranslation(Qd),Qd.applyMatrix4(t.projectionViewMatrix),l.zDepth=Qd.z)}),a.sort(this.sortOpaque),s.sort(this.sortTransparent),o.sort(this.sortUI),n=a.concat(s,o)}return n}render({scene:e,camera:t,target:r=null,update:i=!0,sort:n=!0,frustumCull:a=!0,clear:s}){r===null?(this.bindFramebuffer(),this.setViewport(this.width*this.dpr,this.height*this.dpr)):(this.bindFramebuffer(r),this.setViewport(r.width,r.height)),(s||this.autoClear&&s!==!1)&&(this.depth&&(!r||r.depth)&&(this.enable(this.gl.DEPTH_TEST),this.setDepthMask(!0)),(this.stencil||!r||r.stencil)&&(this.enable(this.gl.STENCIL_TEST),this.setStencilMask(255)),this.gl.clear((this.color?this.gl.COLOR_BUFFER_BIT:0)|(this.depth?this.gl.DEPTH_BUFFER_BIT:0)|(this.stencil?this.gl.STENCIL_BUFFER_BIT:0))),i&&e.updateMatrixWorld(),t&&t.updateMatrixWorld(),this.getRenderList({scene:e,camera:t,frustumCull:a,sort:n}).forEach(o=>{o.draw({camera:t})})}};function v5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}function x5(e,t,r,i,n){return e[0]=t,e[1]=r,e[2]=i,e[3]=n,e}function _5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r*r+i*i+n*n+a*a;return s>0&&(s=1/Math.sqrt(s)),e[0]=r*s,e[1]=i*s,e[2]=n*s,e[3]=a*s,e}function y5(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function b5(e){return e[0]=0,e[1]=0,e[2]=0,e[3]=1,e}function M5(e,t,r){r=r*.5;let i=Math.sin(r);return e[0]=i*t[0],e[1]=i*t[1],e[2]=i*t[2],e[3]=Math.cos(r),e}function pg(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=r[0],l=r[1],c=r[2],h=r[3];return e[0]=i*h+s*o+n*c-a*l,e[1]=n*h+s*l+a*o-i*c,e[2]=a*h+s*c+i*l-n*o,e[3]=s*h-i*o-n*l-a*c,e}function S5(e,t,r){r*=.5;let i=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(r),l=Math.cos(r);return e[0]=i*l+s*o,e[1]=n*l+a*o,e[2]=a*l-n*o,e[3]=s*l-i*o,e}function w5(e,t,r){r*=.5;let i=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(r),l=Math.cos(r);return e[0]=i*l-a*o,e[1]=n*l+s*o,e[2]=a*l+i*o,e[3]=s*l-n*o,e}function T5(e,t,r){r*=.5;let i=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(r),l=Math.cos(r);return e[0]=i*l+n*o,e[1]=n*l-i*o,e[2]=a*l+s*o,e[3]=s*l-a*o,e}function E5(e,t,r,i){let n=t[0],a=t[1],s=t[2],o=t[3],l=r[0],c=r[1],h=r[2],d=r[3],f,x,v,m,g;return x=n*l+a*c+s*h+o*d,x<0&&(x=-x,l=-l,c=-c,h=-h,d=-d),1-x>1e-6?(f=Math.acos(x),v=Math.sin(f),m=Math.sin((1-i)*f)/v,g=Math.sin(i*f)/v):(m=1-i,g=i),e[0]=m*n+g*l,e[1]=m*a+g*c,e[2]=m*s+g*h,e[3]=m*o+g*d,e}function A5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r*r+i*i+n*n+a*a,o=s?1/s:0;return e[0]=-r*o,e[1]=-i*o,e[2]=-n*o,e[3]=a*o,e}function C5(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e[3]=t[3],e}function R5(e,t){let r=t[0]+t[4]+t[8],i;if(r>0)i=Math.sqrt(r+1),e[3]=.5*i,i=.5/i,e[0]=(t[5]-t[7])*i,e[1]=(t[6]-t[2])*i,e[2]=(t[1]-t[3])*i;else{let n=0;t[4]>t[0]&&(n=1),t[8]>t[n*3+n]&&(n=2);let a=(n+1)%3,s=(n+2)%3;i=Math.sqrt(t[n*3+n]-t[a*3+a]-t[s*3+s]+1),e[n]=.5*i,i=.5/i,e[3]=(t[a*3+s]-t[s*3+a])*i,e[a]=(t[a*3+n]+t[n*3+a])*i,e[s]=(t[s*3+n]+t[n*3+s])*i}return e}function L5(e,t,r="YXZ"){let i=Math.sin(t[0]*.5),n=Math.cos(t[0]*.5),a=Math.sin(t[1]*.5),s=Math.cos(t[1]*.5),o=Math.sin(t[2]*.5),l=Math.cos(t[2]*.5);return r==="XYZ"?(e[0]=i*s*l+n*a*o,e[1]=n*a*l-i*s*o,e[2]=n*s*o+i*a*l,e[3]=n*s*l-i*a*o):r==="YXZ"?(e[0]=i*s*l+n*a*o,e[1]=n*a*l-i*s*o,e[2]=n*s*o-i*a*l,e[3]=n*s*l+i*a*o):r==="ZXY"?(e[0]=i*s*l-n*a*o,e[1]=n*a*l+i*s*o,e[2]=n*s*o+i*a*l,e[3]=n*s*l-i*a*o):r==="ZYX"?(e[0]=i*s*l-n*a*o,e[1]=n*a*l+i*s*o,e[2]=n*s*o-i*a*l,e[3]=n*s*l+i*a*o):r==="YZX"?(e[0]=i*s*l+n*a*o,e[1]=n*a*l+i*s*o,e[2]=n*s*o-i*a*l,e[3]=n*s*l-i*a*o):r==="XZY"&&(e[0]=i*s*l-n*a*o,e[1]=n*a*l-i*s*o,e[2]=n*s*o+i*a*l,e[3]=n*s*l+i*a*o),e}var I5=v5,P5=x5,D5=y5,U5=_5,k5=class extends Array{constructor(e=0,t=0,r=0,i=1){super(e,t,r,i),this.onChange=()=>{},this._target=this;let n=["0","1","2","3"];return new Proxy(this,{set(a,s){let o=Reflect.set(...arguments);return o&&n.includes(s)&&a.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}get w(){return this[3]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set w(e){this._target[3]=e,this.onChange()}identity(){return b5(this._target),this.onChange(),this}set(e,t,r,i){return e.length?this.copy(e):(P5(this._target,e,t,r,i),this.onChange(),this)}rotateX(e){return S5(this._target,this._target,e),this.onChange(),this}rotateY(e){return w5(this._target,this._target,e),this.onChange(),this}rotateZ(e){return T5(this._target,this._target,e),this.onChange(),this}inverse(e=this._target){return A5(this._target,e),this.onChange(),this}conjugate(e=this._target){return C5(this._target,e),this.onChange(),this}copy(e){return I5(this._target,e),this.onChange(),this}normalize(e=this._target){return U5(this._target,e),this.onChange(),this}multiply(e,t){return t?pg(this._target,e,t):pg(this._target,this._target,e),this.onChange(),this}dot(e){return D5(this._target,e)}fromMatrix3(e){return R5(this._target,e),this.onChange(),this}fromEuler(e,t){return L5(this._target,e,e.order),t||this.onChange(),this}fromAxisAngle(e,t){return M5(this._target,e,t),this.onChange(),this}slerp(e,t){return E5(this._target,this._target,e,t),this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this._target[3]=e[t+3],this.onChange(),this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e}},N5=1e-6;function F5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function z5(e,t,r,i,n,a,s,o,l,c,h,d,f,x,v,m,g){return e[0]=t,e[1]=r,e[2]=i,e[3]=n,e[4]=a,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e[9]=h,e[10]=d,e[11]=f,e[12]=x,e[13]=v,e[14]=m,e[15]=g,e}function O5(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function H5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],x=t[11],v=t[12],m=t[13],g=t[14],u=t[15],y=r*o-i*s,p=r*l-n*s,_=r*c-a*s,M=i*l-n*o,b=i*c-a*o,S=n*c-a*l,E=h*m-d*v,w=h*g-f*v,T=h*u-x*v,C=d*g-f*m,R=d*u-x*m,A=f*u-x*g,L=y*A-p*R+_*C+M*T-b*w+S*E;return L?(L=1/L,e[0]=(o*A-l*R+c*C)*L,e[1]=(n*R-i*A-a*C)*L,e[2]=(m*S-g*b+u*M)*L,e[3]=(f*b-d*S-x*M)*L,e[4]=(l*T-s*A-c*w)*L,e[5]=(r*A-n*T+a*w)*L,e[6]=(g*_-v*S-u*p)*L,e[7]=(h*S-f*_+x*p)*L,e[8]=(s*R-o*T+c*E)*L,e[9]=(i*T-r*R-a*E)*L,e[10]=(v*b-m*_+u*y)*L,e[11]=(d*_-h*b-x*y)*L,e[12]=(o*w-s*C-l*E)*L,e[13]=(r*C-i*w+n*E)*L,e[14]=(m*p-v*M-g*y)*L,e[15]=(h*M-d*p+f*y)*L,e):null}function Tg(e){let t=e[0],r=e[1],i=e[2],n=e[3],a=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],f=e[11],x=e[12],v=e[13],m=e[14],g=e[15],u=t*s-r*a,y=t*o-i*a,p=t*l-n*a,_=r*o-i*s,M=r*l-n*s,b=i*l-n*o,S=c*v-h*x,E=c*m-d*x,w=c*g-f*x,T=h*m-d*v,C=h*g-f*v,R=d*g-f*m;return u*R-y*C+p*T+_*w-M*E+b*S}function mg(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],f=t[9],x=t[10],v=t[11],m=t[12],g=t[13],u=t[14],y=t[15],p=r[0],_=r[1],M=r[2],b=r[3];return e[0]=p*i+_*o+M*d+b*m,e[1]=p*n+_*l+M*f+b*g,e[2]=p*a+_*c+M*x+b*u,e[3]=p*s+_*h+M*v+b*y,p=r[4],_=r[5],M=r[6],b=r[7],e[4]=p*i+_*o+M*d+b*m,e[5]=p*n+_*l+M*f+b*g,e[6]=p*a+_*c+M*x+b*u,e[7]=p*s+_*h+M*v+b*y,p=r[8],_=r[9],M=r[10],b=r[11],e[8]=p*i+_*o+M*d+b*m,e[9]=p*n+_*l+M*f+b*g,e[10]=p*a+_*c+M*x+b*u,e[11]=p*s+_*h+M*v+b*y,p=r[12],_=r[13],M=r[14],b=r[15],e[12]=p*i+_*o+M*d+b*m,e[13]=p*n+_*l+M*f+b*g,e[14]=p*a+_*c+M*x+b*u,e[15]=p*s+_*h+M*v+b*y,e}function B5(e,t,r){let i=r[0],n=r[1],a=r[2],s,o,l,c,h,d,f,x,v,m,g,u;return t===e?(e[12]=t[0]*i+t[4]*n+t[8]*a+t[12],e[13]=t[1]*i+t[5]*n+t[9]*a+t[13],e[14]=t[2]*i+t[6]*n+t[10]*a+t[14],e[15]=t[3]*i+t[7]*n+t[11]*a+t[15]):(s=t[0],o=t[1],l=t[2],c=t[3],h=t[4],d=t[5],f=t[6],x=t[7],v=t[8],m=t[9],g=t[10],u=t[11],e[0]=s,e[1]=o,e[2]=l,e[3]=c,e[4]=h,e[5]=d,e[6]=f,e[7]=x,e[8]=v,e[9]=m,e[10]=g,e[11]=u,e[12]=s*i+h*n+v*a+t[12],e[13]=o*i+d*n+m*a+t[13],e[14]=l*i+f*n+g*a+t[14],e[15]=c*i+x*n+u*a+t[15]),e}function V5(e,t,r){let i=r[0],n=r[1],a=r[2];return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=t[3]*i,e[4]=t[4]*n,e[5]=t[5]*n,e[6]=t[6]*n,e[7]=t[7]*n,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function G5(e,t,r,i){let n=i[0],a=i[1],s=i[2],o=Math.hypot(n,a,s),l,c,h,d,f,x,v,m,g,u,y,p,_,M,b,S,E,w,T,C,R,A,L,U;return Math.abs(o)<N5?null:(o=1/o,n*=o,a*=o,s*=o,l=Math.sin(r),c=Math.cos(r),h=1-c,d=t[0],f=t[1],x=t[2],v=t[3],m=t[4],g=t[5],u=t[6],y=t[7],p=t[8],_=t[9],M=t[10],b=t[11],S=n*n*h+c,E=a*n*h+s*l,w=s*n*h-a*l,T=n*a*h-s*l,C=a*a*h+c,R=s*a*h+n*l,A=n*s*h+a*l,L=a*s*h-n*l,U=s*s*h+c,e[0]=d*S+m*E+p*w,e[1]=f*S+g*E+_*w,e[2]=x*S+u*E+M*w,e[3]=v*S+y*E+b*w,e[4]=d*T+m*C+p*R,e[5]=f*T+g*C+_*R,e[6]=x*T+u*C+M*R,e[7]=v*T+y*C+b*R,e[8]=d*A+m*L+p*U,e[9]=f*A+g*L+_*U,e[10]=x*A+u*L+M*U,e[11]=v*A+y*L+b*U,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}function $5(e,t){return e[0]=t[12],e[1]=t[13],e[2]=t[14],e}function Eg(e,t){let r=t[0],i=t[1],n=t[2],a=t[4],s=t[5],o=t[6],l=t[8],c=t[9],h=t[10];return e[0]=Math.hypot(r,i,n),e[1]=Math.hypot(a,s,o),e[2]=Math.hypot(l,c,h),e}function W5(e){let t=e[0],r=e[1],i=e[2],n=e[4],a=e[5],s=e[6],o=e[8],l=e[9],c=e[10],h=t*t+r*r+i*i,d=n*n+a*a+s*s,f=o*o+l*l+c*c;return Math.sqrt(Math.max(h,d,f))}var Ag=(function(){let e=[1,1,1];return function(t,r){let i=e;Eg(i,r);let n=1/i[0],a=1/i[1],s=1/i[2],o=r[0]*n,l=r[1]*a,c=r[2]*s,h=r[4]*n,d=r[5]*a,f=r[6]*s,x=r[8]*n,v=r[9]*a,m=r[10]*s,g=o+d+m,u=0;return g>0?(u=Math.sqrt(g+1)*2,t[3]=.25*u,t[0]=(f-v)/u,t[1]=(x-c)/u,t[2]=(l-h)/u):o>d&&o>m?(u=Math.sqrt(1+o-d-m)*2,t[3]=(f-v)/u,t[0]=.25*u,t[1]=(l+h)/u,t[2]=(x+c)/u):d>m?(u=Math.sqrt(1+d-o-m)*2,t[3]=(x-c)/u,t[0]=(l+h)/u,t[1]=.25*u,t[2]=(f+v)/u):(u=Math.sqrt(1+m-o-d)*2,t[3]=(l-h)/u,t[0]=(x+c)/u,t[1]=(f+v)/u,t[2]=.25*u),t}})();function j5(e,t,r,i){let n=Po([e[0],e[1],e[2]]),a=Po([e[4],e[5],e[6]]),s=Po([e[8],e[9],e[10]]);Tg(e)<0&&(n=-n),r[0]=e[12],r[1]=e[13],r[2]=e[14];let o=e.slice(),l=1/n,c=1/a,h=1/s;o[0]*=l,o[1]*=l,o[2]*=l,o[4]*=c,o[5]*=c,o[6]*=c,o[8]*=h,o[9]*=h,o[10]*=h,Ag(t,o),i[0]=n,i[1]=a,i[2]=s}function q5(e,t,r,i){let n=e,a=t[0],s=t[1],o=t[2],l=t[3],c=a+a,h=s+s,d=o+o,f=a*c,x=a*h,v=a*d,m=s*h,g=s*d,u=o*d,y=l*c,p=l*h,_=l*d,M=i[0],b=i[1],S=i[2];return n[0]=(1-(m+u))*M,n[1]=(x+_)*M,n[2]=(v-p)*M,n[3]=0,n[4]=(x-_)*b,n[5]=(1-(f+u))*b,n[6]=(g+y)*b,n[7]=0,n[8]=(v+p)*S,n[9]=(g-y)*S,n[10]=(1-(f+m))*S,n[11]=0,n[12]=r[0],n[13]=r[1],n[14]=r[2],n[15]=1,n}function X5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r+r,o=i+i,l=n+n,c=r*s,h=i*s,d=i*o,f=n*s,x=n*o,v=n*l,m=a*s,g=a*o,u=a*l;return e[0]=1-d-v,e[1]=h+u,e[2]=f-g,e[3]=0,e[4]=h-u,e[5]=1-c-v,e[6]=x+m,e[7]=0,e[8]=f+g,e[9]=x-m,e[10]=1-c-d,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function Z5(e,t,r,i,n){let a=1/Math.tan(t/2),s=1/(i-n);return e[0]=a/r,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=(n+i)*s,e[11]=-1,e[12]=0,e[13]=0,e[14]=2*n*i*s,e[15]=0,e}function Y5(e,t,r,i,n,a,s){let o=1/(t-r),l=1/(i-n),c=1/(a-s);return e[0]=-2*o,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*l,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*c,e[11]=0,e[12]=(t+r)*o,e[13]=(n+i)*l,e[14]=(s+a)*c,e[15]=1,e}function K5(e,t,r,i){let n=t[0],a=t[1],s=t[2],o=i[0],l=i[1],c=i[2],h=n-r[0],d=a-r[1],f=s-r[2],x=h*h+d*d+f*f;x===0?f=1:(x=1/Math.sqrt(x),h*=x,d*=x,f*=x);let v=l*f-c*d,m=c*h-o*f,g=o*d-l*h;return x=v*v+m*m+g*g,x===0&&(c?o+=1e-6:l?c+=1e-6:l+=1e-6,v=l*f-c*d,m=c*h-o*f,g=o*d-l*h,x=v*v+m*m+g*g),x=1/Math.sqrt(x),v*=x,m*=x,g*=x,e[0]=v,e[1]=m,e[2]=g,e[3]=0,e[4]=d*g-f*m,e[5]=f*v-h*g,e[6]=h*m-d*v,e[7]=0,e[8]=h,e[9]=d,e[10]=f,e[11]=0,e[12]=n,e[13]=a,e[14]=s,e[15]=1,e}function gg(e,t,r){return e[0]=t[0]+r[0],e[1]=t[1]+r[1],e[2]=t[2]+r[2],e[3]=t[3]+r[3],e[4]=t[4]+r[4],e[5]=t[5]+r[5],e[6]=t[6]+r[6],e[7]=t[7]+r[7],e[8]=t[8]+r[8],e[9]=t[9]+r[9],e[10]=t[10]+r[10],e[11]=t[11]+r[11],e[12]=t[12]+r[12],e[13]=t[13]+r[13],e[14]=t[14]+r[14],e[15]=t[15]+r[15],e}function vg(e,t,r){return e[0]=t[0]-r[0],e[1]=t[1]-r[1],e[2]=t[2]-r[2],e[3]=t[3]-r[3],e[4]=t[4]-r[4],e[5]=t[5]-r[5],e[6]=t[6]-r[6],e[7]=t[7]-r[7],e[8]=t[8]-r[8],e[9]=t[9]-r[9],e[10]=t[10]-r[10],e[11]=t[11]-r[11],e[12]=t[12]-r[12],e[13]=t[13]-r[13],e[14]=t[14]-r[14],e[15]=t[15]-r[15],e}function J5(e,t,r){return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*r,e[5]=t[5]*r,e[6]=t[6]*r,e[7]=t[7]*r,e[8]=t[8]*r,e[9]=t[9]*r,e[10]=t[10]*r,e[11]=t[11]*r,e[12]=t[12]*r,e[13]=t[13]*r,e[14]=t[14]*r,e[15]=t[15]*r,e}var Ec=class extends Array{constructor(e=1,t=0,r=0,i=0,n=0,a=1,s=0,o=0,l=0,c=0,h=1,d=0,f=0,x=0,v=0,m=1){return super(e,t,r,i,n,a,s,o,l,c,h,d,f,x,v,m),this}get x(){return this[12]}get y(){return this[13]}get z(){return this[14]}get w(){return this[15]}set x(e){this[12]=e}set y(e){this[13]=e}set z(e){this[14]=e}set w(e){this[15]=e}set(e,t,r,i,n,a,s,o,l,c,h,d,f,x,v,m){return e.length?this.copy(e):(z5(this,e,t,r,i,n,a,s,o,l,c,h,d,f,x,v,m),this)}translate(e,t=this){return B5(this,t,e),this}rotate(e,t,r=this){return G5(this,r,e,t),this}scale(e,t=this){return V5(this,t,typeof e=="number"?[e,e,e]:e),this}add(e,t){return t?gg(this,e,t):gg(this,this,e),this}sub(e,t){return t?vg(this,e,t):vg(this,this,e),this}multiply(e,t){return e.length?t?mg(this,e,t):mg(this,this,e):J5(this,this,e),this}identity(){return O5(this),this}copy(e){return F5(this,e),this}fromPerspective({fov:e,aspect:t,near:r,far:i}={}){return Z5(this,e,t,r,i),this}fromOrthogonal({left:e,right:t,bottom:r,top:i,near:n,far:a}){return Y5(this,e,t,r,i,n,a),this}fromQuaternion(e){return X5(this,e),this}setPosition(e){return this.x=e[0],this.y=e[1],this.z=e[2],this}inverse(e=this){return H5(this,e),this}compose(e,t,r){return q5(this,e,t,r),this}decompose(e,t,r){return j5(this,e,t,r),this}getRotation(e){return Ag(e,this),this}getTranslation(e){return $5(e,this),this}getScaling(e){return Eg(e,this),this}getMaxScaleOnAxis(){return W5(this)}lookAt(e,t,r){return K5(this,e,t,r),this}determinant(){return Tg(this)}fromArray(e,t=0){return this[0]=e[t],this[1]=e[t+1],this[2]=e[t+2],this[3]=e[t+3],this[4]=e[t+4],this[5]=e[t+5],this[6]=e[t+6],this[7]=e[t+7],this[8]=e[t+8],this[9]=e[t+9],this[10]=e[t+10],this[11]=e[t+11],this[12]=e[t+12],this[13]=e[t+13],this[14]=e[t+14],this[15]=e[t+15],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e[t+4]=this[4],e[t+5]=this[5],e[t+6]=this[6],e[t+7]=this[7],e[t+8]=this[8],e[t+9]=this[9],e[t+10]=this[10],e[t+11]=this[11],e[t+12]=this[12],e[t+13]=this[13],e[t+14]=this[14],e[t+15]=this[15],e}};function Q5(e,t,r="YXZ"){return r==="XYZ"?(e[1]=Math.asin(Math.min(Math.max(t[8],-1),1)),Math.abs(t[8])<.99999?(e[0]=Math.atan2(-t[9],t[10]),e[2]=Math.atan2(-t[4],t[0])):(e[0]=Math.atan2(t[6],t[5]),e[2]=0)):r==="YXZ"?(e[0]=Math.asin(-Math.min(Math.max(t[9],-1),1)),Math.abs(t[9])<.99999?(e[1]=Math.atan2(t[8],t[10]),e[2]=Math.atan2(t[1],t[5])):(e[1]=Math.atan2(-t[2],t[0]),e[2]=0)):r==="ZXY"?(e[0]=Math.asin(Math.min(Math.max(t[6],-1),1)),Math.abs(t[6])<.99999?(e[1]=Math.atan2(-t[2],t[10]),e[2]=Math.atan2(-t[4],t[5])):(e[1]=0,e[2]=Math.atan2(t[1],t[0]))):r==="ZYX"?(e[1]=Math.asin(-Math.min(Math.max(t[2],-1),1)),Math.abs(t[2])<.99999?(e[0]=Math.atan2(t[6],t[10]),e[2]=Math.atan2(t[1],t[0])):(e[0]=0,e[2]=Math.atan2(-t[4],t[5]))):r==="YZX"?(e[2]=Math.asin(Math.min(Math.max(t[1],-1),1)),Math.abs(t[1])<.99999?(e[0]=Math.atan2(-t[9],t[5]),e[1]=Math.atan2(-t[2],t[0])):(e[0]=0,e[1]=Math.atan2(t[8],t[10]))):r==="XZY"&&(e[2]=Math.asin(-Math.min(Math.max(t[4],-1),1)),Math.abs(t[4])<.99999?(e[0]=Math.atan2(t[6],t[5]),e[1]=Math.atan2(t[8],t[0])):(e[0]=Math.atan2(-t[9],t[10]),e[1]=0)),e}var xg=new Ec,eS=class extends Array{constructor(e=0,t=e,r=e,i="YXZ"){super(e,t,r),this.order=i,this.onChange=()=>{},this._target=this;let n=["0","1","2"];return new Proxy(this,{set(a,s){let o=Reflect.set(...arguments);return o&&n.includes(s)&&a.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set(e,t=e,r=e){return e.length?this.copy(e):(this._target[0]=e,this._target[1]=t,this._target[2]=r,this.onChange(),this)}copy(e){return this._target[0]=e[0],this._target[1]=e[1],this._target[2]=e[2],this.onChange(),this}reorder(e){return this._target.order=e,this.onChange(),this}fromRotationMatrix(e,t=this.order){return Q5(this._target,e,t),this.onChange(),this}fromQuaternion(e,t=this.order,r){return xg.fromQuaternion(e),this._target.fromRotationMatrix(xg,t),r||this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e}},tS=class{constructor(){this.parent=null,this.children=[],this.visible=!0,this.matrix=new Ec,this.worldMatrix=new Ec,this.matrixAutoUpdate=!0,this.worldMatrixNeedsUpdate=!1,this.position=new vn,this.quaternion=new k5,this.scale=new vn(1),this.rotation=new eS,this.up=new vn(0,1,0),this.rotation._target.onChange=()=>this.quaternion.fromEuler(this.rotation,!0),this.quaternion._target.onChange=()=>this.rotation.fromQuaternion(this.quaternion,void 0,!0)}setParent(e,t=!0){this.parent&&e!==this.parent&&this.parent.removeChild(this,!1),this.parent=e,t&&e&&e.addChild(this,!1)}addChild(e,t=!0){~this.children.indexOf(e)||this.children.push(e),t&&e.setParent(this,!1)}removeChild(e,t=!0){~this.children.indexOf(e)&&this.children.splice(this.children.indexOf(e),1),t&&e.setParent(null,!1)}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.worldMatrixNeedsUpdate||e)&&(this.parent===null?this.worldMatrix.copy(this.matrix):this.worldMatrix.multiply(this.parent.worldMatrix,this.matrix),this.worldMatrixNeedsUpdate=!1,e=!0);for(let t=0,r=this.children.length;t<r;t++)this.children[t].updateMatrixWorld(e)}updateMatrix(){this.matrix.compose(this.quaternion,this.position,this.scale),this.worldMatrixNeedsUpdate=!0}traverse(e){if(!e(this))for(let t=0,r=this.children.length;t<r;t++)this.children[t].traverse(e)}decompose(){this.matrix.decompose(this.quaternion._target,this.position,this.scale),this.rotation.fromQuaternion(this.quaternion)}lookAt(e,t=!1){t?this.matrix.lookAt(this.position,e,this.up):this.matrix.lookAt(e,this.position,this.up),this.matrix.getRotation(this.quaternion._target),this.rotation.fromQuaternion(this.quaternion)}};function rS(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[4],e[4]=t[5],e[5]=t[6],e[6]=t[8],e[7]=t[9],e[8]=t[10],e}function iS(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r+r,o=i+i,l=n+n,c=r*s,h=i*s,d=i*o,f=n*s,x=n*o,v=n*l,m=a*s,g=a*o,u=a*l;return e[0]=1-d-v,e[3]=h-u,e[6]=f+g,e[1]=h+u,e[4]=1-c-v,e[7]=x-m,e[2]=f-g,e[5]=x+m,e[8]=1-c-d,e}function nS(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function aS(e,t,r,i,n,a,s,o,l,c){return e[0]=t,e[1]=r,e[2]=i,e[3]=n,e[4]=a,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e}function sS(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1,e}function oS(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,f=-h*a+o*l,x=c*a-s*l,v=r*d+i*f+n*x;return v?(v=1/v,e[0]=d*v,e[1]=(-h*i+n*c)*v,e[2]=(o*i-n*s)*v,e[3]=f*v,e[4]=(h*r-n*l)*v,e[5]=(-o*r+n*a)*v,e[6]=x*v,e[7]=(-c*r+i*l)*v,e[8]=(s*r-i*a)*v,e):null}function _g(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],f=r[0],x=r[1],v=r[2],m=r[3],g=r[4],u=r[5],y=r[6],p=r[7],_=r[8];return e[0]=f*i+x*s+v*c,e[1]=f*n+x*o+v*h,e[2]=f*a+x*l+v*d,e[3]=m*i+g*s+u*c,e[4]=m*n+g*o+u*h,e[5]=m*a+g*l+u*d,e[6]=y*i+p*s+_*c,e[7]=y*n+p*o+_*h,e[8]=y*a+p*l+_*d,e}function lS(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],f=r[0],x=r[1];return e[0]=i,e[1]=n,e[2]=a,e[3]=s,e[4]=o,e[5]=l,e[6]=f*i+x*s+c,e[7]=f*n+x*o+h,e[8]=f*a+x*l+d,e}function cS(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],f=Math.sin(r),x=Math.cos(r);return e[0]=x*i+f*s,e[1]=x*n+f*o,e[2]=x*a+f*l,e[3]=x*s-f*i,e[4]=x*o-f*n,e[5]=x*l-f*a,e[6]=c,e[7]=h,e[8]=d,e}function uS(e,t,r){let i=r[0],n=r[1];return e[0]=i*t[0],e[1]=i*t[1],e[2]=i*t[2],e[3]=n*t[3],e[4]=n*t[4],e[5]=n*t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function hS(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],x=t[11],v=t[12],m=t[13],g=t[14],u=t[15],y=r*o-i*s,p=r*l-n*s,_=r*c-a*s,M=i*l-n*o,b=i*c-a*o,S=n*c-a*l,E=h*m-d*v,w=h*g-f*v,T=h*u-x*v,C=d*g-f*m,R=d*u-x*m,A=f*u-x*g,L=y*A-p*R+_*C+M*T-b*w+S*E;return L?(L=1/L,e[0]=(o*A-l*R+c*C)*L,e[1]=(l*T-s*A-c*w)*L,e[2]=(s*R-o*T+c*E)*L,e[3]=(n*R-i*A-a*C)*L,e[4]=(r*A-n*T+a*w)*L,e[5]=(i*T-r*R-a*E)*L,e[6]=(m*S-g*b+u*M)*L,e[7]=(g*_-v*S-u*p)*L,e[8]=(v*b-m*_+u*y)*L,e):null}var dS=class extends Array{constructor(e=1,t=0,r=0,i=0,n=1,a=0,s=0,o=0,l=1){return super(e,t,r,i,n,a,s,o,l),this}set(e,t,r,i,n,a,s,o,l){return e.length?this.copy(e):(aS(this,e,t,r,i,n,a,s,o,l),this)}translate(e,t=this){return lS(this,t,e),this}rotate(e,t=this){return cS(this,t,e),this}scale(e,t=this){return uS(this,t,e),this}multiply(e,t){return t?_g(this,e,t):_g(this,this,e),this}identity(){return sS(this),this}copy(e){return nS(this,e),this}fromMatrix4(e){return rS(this,e),this}fromQuaternion(e){return iS(this,e),this}fromBasis(e,t,r){return this.set(e[0],e[1],e[2],t[0],t[1],t[2],r[0],r[1],r[2]),this}inverse(e=this){return oS(this,e),this}getNormalMatrix(e){return hS(this,e),this}},fS=0,Cg=class extends tS{constructor(e,{geometry:t,program:r,mode:i=e.TRIANGLES,frustumCulled:n=!0,renderOrder:a=0}={}){super(),e.canvas||console.error("gl not passed as first argument to Mesh"),this.gl=e,this.id=fS++,this.geometry=t,this.program=r,this.mode=i,this.frustumCulled=n,this.renderOrder=a,this.modelViewMatrix=new Ec,this.normalMatrix=new dS,this.beforeRenderCallbacks=[],this.afterRenderCallbacks=[]}onBeforeRender(e){return this.beforeRenderCallbacks.push(e),this}onAfterRender(e){return this.afterRenderCallbacks.push(e),this}draw({camera:e}={}){e&&(this.program.uniforms.modelMatrix||Object.assign(this.program.uniforms,{modelMatrix:{value:null},viewMatrix:{value:null},modelViewMatrix:{value:null},normalMatrix:{value:null},projectionMatrix:{value:null},cameraPosition:{value:null}}),this.program.uniforms.projectionMatrix.value=e.projectionMatrix,this.program.uniforms.cameraPosition.value=e.worldPosition,this.program.uniforms.viewMatrix.value=e.viewMatrix,this.modelViewMatrix.multiply(e.viewMatrix,this.worldMatrix),this.normalMatrix.getNormalMatrix(this.modelViewMatrix),this.program.uniforms.modelMatrix.value=this.worldMatrix,this.program.uniforms.modelViewMatrix.value=this.modelViewMatrix,this.program.uniforms.normalMatrix.value=this.normalMatrix),this.beforeRenderCallbacks.forEach(r=>r&&r({mesh:this,camera:e}));let t=this.program.cullFace&&this.worldMatrix.determinant()<0;this.program.use({flipFaces:t}),this.geometry.draw({mode:this.mode,program:this.program}),this.afterRenderCallbacks.forEach(r=>r&&r({mesh:this,camera:e}))}};var nr=640,Hr=548,Cc=360,Ac=1.21;function Rc(e,t){return[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t)]}function Cs([e,t,r],[i,n,a,s]){let o=e*n+r*i;return[nr/2+(e*i-r*n)*Ac,Cc-(t*a-o*s)*Ac,t*s+o*a]}var pS=`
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
}`,mS=`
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
}`;function Lg(e,t){let r={alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"low-power"},i=e.getContext("webgl2",r)||e.getContext("webgl",r);if(!i)return null;let n=new wg({...r,canvas:e,width:nr,height:Hr}),a=new Sg(i,{vertex:pS,fragment:mS,cullFace:null,uniforms:{orbit:{value:[1,0,1,0]},pose:{value:ca},lighting:{value:ca}}});if(!i.getProgramParameter(a.program,i.LINK_STATUS))return null;let s=new Map;function o(l){s.get(l).geometry.remove(),s.delete(l)}return e.addEventListener("webglcontextlost",l=>{l.preventDefault(),t()},{once:!0}),(l,c,h=ca,d=ca)=>{if(i.isContextLost())return null;if(!s.has(l)){if(l.transient)for(let x of s.keys())x.transient&&o(x);s.size>=24&&o(s.keys().next().value);let f=new Mg(i,i0(l));s.set(l,new Cg(i,{geometry:f,program:a,frustumCulled:!1}))}return a.uniforms.orbit.value=c,a.uniforms.pose.value=h,a.uniforms.lighting.value=d,n.render({scene:s.get(l),sort:!1,frustumCull:!1,update:!1}),e}}var As=e=>Math.max(0,Math.min(255,e+.5))|0,gS=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;function Rg(e,t,r){return gS?4278190080|As(r)<<16|As(t)<<8|As(e):As(e)<<24|As(t)<<16|As(r)<<8|255}function vS(e,t,r,i){let[n,a,s]=r,[o,l,c,h]=t,d=n*l+s*o,f=n*o-s*l,x=a*c-d*h,v=a*h+d*c,m=Math.max(0,-f*.56+x*.74+v*.36),g=.53+.45*m+.16*Math.max(a,0),u=9*(1-m),y=u,p=u*1.48,[_,M,b]=e.rgb,S=e.material;if(i&&(!e.bone||e.bone[3]<3)){let[E,w,T,C]=i,R=S===Qe;_+=E*(R?255-_:.1*_+22)+w*(R?255-_:12-.4*_)+T*(R?147-_:-.34*_),M+=E*(R?244-M:17)+w*(R?87-M:3-.52*M)+T*(R?221-M:-.19*M),b+=E*(R?162-b:-.1*b)+w*(R?53-b:26-.28*b)+T*(R?242-b:37);let A=C*(R?.64:S===go?.2:.36);_+=A*(_+66),M+=A*(M+48),b+=A*(b+24)}if(S===Qe||S===go)return Rg(_,M,b);if(S===$l&&(g=.87+.2*m,u=y=p=0),S===H||S===Yt){let E=Math.pow(Math.max(0,-f*.29+x*.39+v*.875),14);if(S===H)g*=1.12,u+=173*E,y+=117*E,p+=79*E;else{let w=E+.12*Math.max(0,1-v);u+=76*w,y+=161*w,p+=178*w}}if(e.bone){let E=Math.max(0,f*.83+x*.55+v*.03)*(1-Math.max(_,M,b)/255);u+=18*E,y+=23.5*E,p+=35*E}return Rg(_*g+u,M*g+y,b*g+p)}function Ig(e,t=.8){let r=e.width=Math.round(nr*t),i=e.height=Math.round(Hr*t),n=e.getContext("2d"),a=n.createImageData(r,i),s=new Uint32Array(a.data.buffer),o=new Float32Array(r*i);function l(h,d,f,x){let v=h[0],m=d[0],g=f[0],u=h[1],y=d[1],p=f[1],_=Math.max(0,Math.ceil(Math.min(v,m,g))),M=Math.min(r-1,Math.floor(Math.max(v,m,g))),b=Math.max(0,Math.ceil(Math.min(u,y,p))),S=Math.min(i-1,Math.floor(Math.max(u,y,p)));if(_>M||b>S)return;let E=(m-v)*(p-u)-(y-u)*(g-v);if(Math.abs(E)<.001)return;let w=(p-u)/E,T=(v-g)/E,C=(u-y)/E,R=(m-v)/E,A=d[2]-h[2],L=f[2]-h[2];for(let U=b;U<=S;U++){let P=(_-v)*w+(U-u)*T,z=(_-v)*C+(U-u)*R,I=U*r+_;for(let O=_;O<=M;O++,P+=w,z+=C,I++){if(P<-1e-5||z<-1e-5||P+z>1.00001)continue;let V=h[2]+P*A+z*L;V>=o[I]&&(o[I]=V,s[I]=x)}}}let c=[];return(h,d,f=ca,x=null)=>{let[v,m,g,u]=d;s.fill(0),o.fill(-1e5);for(let y of h.faces){let p=os(y.normal,y.bone,f,!0);if(!y.double&&p[1]*u+(p[0]*m+p[2]*v)*g<-1e-4)continue;let _=vS(y,d,p,x);for(let M=0;M<y.vertices.length;M++){let[b,S,E]=os(y.vertices[M],y.bone,f),w=b*m+E*v,T=c[M]||(c[M]=[0,0,0]);T[0]=(nr/2+(b*v-E*m)*Ac)*t,T[1]=(Cc-(S*g-w*u)*Ac)*t,T[2]=S*u+w*g}for(let M=1;M<y.vertices.length-1;M++)l(c[0],c[M],c[M+1],_)}return n.putImageData(a,0,0),e}}var xS=new Set([...Yl,...Lo,...Io]);function Mr(e,t="still",r=0,i="idle",n=""){return xS.has(e)?`<span class="piece-body ${t==="spin"?"portable":""}" aria-hidden="true" style="--still:url('./art/pieces/${e}.webp')">
    <canvas width="256" height="219" class="piece-mesh" data-piece="${e}" data-mode="${t}" data-side="${r}" data-pose="${i}"${n?' data-mark="'+n+'"':""}></canvas>
  </span>`:""}var Lc=(e,t,r)=>Math.max(t,Math.min(e,r)),_S=e=>e==="sunstone"||e==="bloodstone",yS=new Set(Yl);function bS(e,t,r){let i=Math.sin(t);return e==="cheer"?[i*.19,-1.95+i*.18,2.1+i*.3,0]:e==="signal"?[i*.2,-.17,2.21+i*.27,0]:e==="ready"?[i*.14,-.18,1.36+i*.15,0]:e==="quiet"?[-.42,0,0,0]:[r?.18*i:0,-.12,.14+(r?.036*i:0),0]}function Pg(e,t){let r=wc(),i=[],n=0,a=null,s=0,o=!1,l=new Map,c=new WeakMap;function h(p){let{canvas:_,mode:M}=p,S=M==="spin"?640:M==="moment"?410:M==="token"?244:M==="seat"?190:138;return _.width!==S&&(_.width=S,_.height=Math.round(S*Hr/nr)),p}function d(p){let _=p.dataset.piece,M=p.dataset.mode,b=Number(p.dataset.side),S=yS.has(_),E=M==="spin",w=M==="seat",[T,C]=S?h0(_):[0,_S(_)?.22:.13],R=w?b*.44:S?T:b||(["lens","press","return"].includes(_)?-.37:.29),A={canvas:p,ctx:p.getContext("2d"),id:_,mode:M,key:"",free:E,human:S,isSeat:w,posture:p.dataset.pose,begin:r.read(),home:R,restPitch:C,yaw:R,goal:R,pitch:C,tilt:C,hover:0,over:!1,velocity:0,model:S?Kl(_):ig(_)};return c.set(p,A),h(A)}function f(p,_,M){let{canvas:b,id:S,human:E,mode:w,posture:T,free:C,model:R,ctx:A}=p,L=p===a?.slot;if(!R||!b.isConnected)return!1;let U=!t.matches;C&&o&&!L&&U&&(p.goal-=M*.53),!L&&Math.abs(p.velocity)>.01&&(p.goal+=p.velocity*M,p.velocity*=Math.exp(-5*M));let P=L||!U?1:1-Math.exp(-15*M);p.yaw+=(p.goal+p.hover-p.yaw)*P,p.pitch+=(p.tilt-p.pitch)*P;let z=Math.abs(p.goal+p.hover-p.yaw)>.002||Math.abs(p.tilt-p.pitch)>.002||Math.abs(p.velocity)>.01||L,I=w==="moment"&&U,O=U&&(I||p.over||C||T==="signal"||T==="cheer"),V=O?_*.0033:0,W=Lc((_-p.begin)/1480,0,1),Q=p.yaw+(I?Math.PI*2*(1-Math.pow(1-W,3)):0),be=Rc(Q,p.pitch),me=E?bS(p.over&&p.isSeat?"signal":T,V,C):[0,0,0,S==="shift"?-V*.62:0];p.hand&&(me=eg(p.hand,me,_,!U)),si[S]&&(me[0]*=.55,me[1]*=.27,me[2]*=.27);let $=[S,w,Q.toFixed(3),p.pitch.toFixed(3),...me.map(Y=>Y.toFixed(2)),p.hand?.lighting[3].toFixed(3)].join("|");if($===p.key)return z||!!p.hand?.move;p.key=$;let ie=!O&&!z&&!C&&!p.hand?.move,ce=ie&&l.get($),de=ce||e(R,be,me,p.hand?.lighting);if(A.clearRect(0,0,b.width,b.height),A.drawImage(de,0,0,b.width,b.height),!ce&&si[S]&&be[0]>.45)for(let Y of R.glows){let[ee,ae]=Cs(Y.at,be),N=b.width/nr,se=A.createRadialGradient(ee*N,ae*N,0,ee*N,ae*N,Y.r*N*1.6),pe="#"+Y.color.toString(16).padStart(6,"0");se.addColorStop(0,pe+"a6"),se.addColorStop(1,pe+"00"),A.save(),A.globalCompositeOperation="screen",A.fillStyle=se,A.fillRect(ee*N-Y.r*2*N,ae*N-Y.r*2*N,4*Y.r*N,4*Y.r*N),A.restore()}if(ie&&!ce){let Y=document.createElement("canvas");Y.width=b.width,Y.height=b.height,Y.getContext("2d").drawImage(b,0,0),l.size>=52&&l.delete(l.keys().next().value),l.set($,Y)}return b.classList.remove("unavailable"),b.classList.add("sculpted"),z||!!p.hand?.move}function x(p){if(n=0,document.hidden||!i.length)return;let _=a||o?17:33;if(s&&p-s<_-1){n=requestAnimationFrame(x);return}let M=Lc(s?(p-s)/1e3:.016,.001,.12),b=t.matches?r.read():r.advance(p),S=!1;s=p;for(let w of i)try{f(w,b,M)&&(S=!0)}catch{w.key="",w.canvas.classList.remove("sculpted"),w.canvas.classList.add("unavailable")}let E=i.some(w=>w.canvas.isConnected&&(w.human&&(w.free||w.over||w.posture==="signal"||w.posture==="cheer")||w.id==="shift"&&(w.free||w.over)||w.mode==="moment"&&b-w.begin<1520));!t.matches&&(S||o||a||E)?n=requestAnimationFrame(x):r.pause()}function v(){!n&&i.length&&!document.hidden&&(n=requestAnimationFrame(x))}function m(p,_=!1){r.focus(_),n&&cancelAnimationFrame(n),n=0;let M=Array.from(p.querySelectorAll("canvas[data-piece]")).filter(b=>b.getClientRects().length);i=M.map(b=>{let S=c.get(b)||d(b);return S.isSeat&&(S.posture=b.dataset.pose,S.hand=Q1(S.hand,S.posture,b.dataset.mark,t.matches||document.hidden)),S}),a&&!M.includes(a.canvas)&&(a=null),(t.matches||!i.some(b=>b.free))&&(o=!1),s=0,i.length?x(performance.now()):r.pause()}function g(p=0){for(let _ of i.filter(M=>M.free))_.velocity=0,p?_.goal+=p:(_.goal=_.home+Math.round((_.yaw-_.home)/(Math.PI*2))*Math.PI*2,_.tilt=_.restPitch);v()}function u(p){return o=p&&!t.matches&&i.some(_=>_.free),v(),o}document.addEventListener("pointerdown",p=>{if(!p.isPrimary||p.button!==0||a)return;let _=p.target.closest("canvas[data-piece]"),M=c.get(_);if(!M?.free)return;let b=Math.max(100,_.getBoundingClientRect().width);a={slot:M,canvas:_,pointer:p.pointerId,x:p.clientX,y:p.clientY,angle:M.yaw,pitch:M.pitch,width:b,time:performance.now(),last:p.clientX,moved:!1,speed:0},M.velocity=0,M.goal=M.yaw}),document.addEventListener("pointermove",p=>{let _=a;if(!_||p.pointerId!==_.pointer){if(t.matches||p.pointerType!=="mouse")return;let S=p.target.closest(".seat,.cast-seat,.avatar-option,.actions button");for(let E of i){if(E.free)continue;let w=S&&S.contains(E.canvas);!!w!==E.over&&(E.over=!!w,E.hover=w?.37:0,v())}return}let M=p.clientX-_.x;if(Math.abs(M)<4&&!_.moved)return;if(!_.moved){try{_.canvas.setPointerCapture(_.pointer)}catch{a=null;return}_.canvas.classList.add("held"),_.moved=!0}let b=performance.now();_.speed=(p.clientX-_.last)*5500/(_.width*Math.max(8,b-_.time)),_.last=p.clientX,_.time=b,_.slot.goal=_.angle-M*5.5/_.width,_.slot.tilt=Lc(_.pitch+(p.clientY-_.y)*.8/_.width,-.14,.52),t.matches&&(s=0),v()},{passive:!0});function y(p){if(!a||p.pointerId!==a.pointer)return;let{slot:_,canvas:M,speed:b,moved:S}=a;a=null,M.classList.remove("held"),M.hasPointerCapture(p.pointerId)&&M.releasePointerCapture(p.pointerId),S&&p.type==="pointerup"&&!t.matches&&(_.velocity=Lc(-b,-5,5)),v()}for(let p of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(p,y);return document.addEventListener("visibilitychange",()=>{document.hidden&&(n&&cancelAnimationFrame(n),n=s=0,r.pause(),a?.canvas.classList.remove("held"),a=null)}),{sync:m,auto:u,turn:g}}var MS='<span class="brand"><img alt="" width="43" height="43" src="./art/mark.svg">圆桌密令</span>',Pc=e=>xa("sound",e?"speaker":"mute",e?"关闭音效":"开启音效",`aria-pressed="${e}"`);function Dg(e,t){let r=t?"<small>"+(t.linked?"云存档":"我的名片")+"</small>":"";return br(e.avatar)+"<span>"+Le(e.nickname)+r+"</span>"+he("down",16)}function Ug(e,t,r){let i=e.querySelector("main.lobby.theatre");if(!i||!i.classList.contains("miniatures"))return!1;let n=e.querySelector(".masthead .profile"),a=i.querySelector(".lobby-foot");if(!n||!a)return!1;let s=Dg(t,r);n.dataset.identity!==s&&(n.innerHTML=s,n.dataset.identity=s);let o=a.querySelector(".resume-room"),l=r?.active;return l?(!o||!o.textContent.includes(l.code)||!o.textContent.includes(At[l.id]?.name))&&(o?.remove(),a.insertAdjacentHTML("afterbegin",jd(l))):o?.remove(),!0}function rf(e){return`<section class="sheet hall-options"><h2 id="dialog-title">更多</h2>
    ${te("history",he("history",20)+"对局记录","secondary")}
    ${te("models",he("pawn",20)+"模型馆","secondary")}
    ${te("sound",he(e?"speaker":"mute",19)+(e?"关闭音效":"开启音效"),"secondary")}</section>`}function kg(e,t=null,r=Co()){return`<div class="atlas-host" aria-hidden="true" data-sky="${r.id}"></div><header class="masthead${t?" is-online":""}"><div class="bar"><div class="logo-line">${MS}${t?W1():""}</div>
    <nav aria-label="桌游工具">
      ${te("toolbox",he("menu",20)+"更多","hall-more",!1,'aria-label="更多" title="对局记录、模型馆与音效" aria-haspopup="dialog"')}
      ${te("profile",Dg(e,t),"profile",!1,'aria-label="编辑头像和昵称" title="编辑头像和昵称"')}
    </nav></div></header>
    <main class="lobby theatre miniatures">
      <div class="welcome"><span class="flourish"></span><h1>${r.title}</h1><span class="flourish"></span></div>
      <div class="gateways">${Object.entries(At).map(([i,n])=>`
        <button type="button" class="destination ${i}" data-act="choose" data-id="${i}" aria-label="选择${n.name}" aria-describedby="details-${i}">
          <span class="gate-title">
            <strong>${n.name}${he("right",15)}</strong>
            <span id="details-${i}">${n.min}–${n.max} 人 <i>·</i> ${n.time} 分钟</span>
          </span>
        </button>`).join("")}
      </div>
      <div class="lobby-foot">${t?.active?jd(t.active):""}${te("join",he("ticket",21)+"输入房间号加入"+he("arrow",18),"join-entry")}</div>
    </main>`}function Ic(e,t,r,i){return`<label class="choice-row"><span><strong>${t}</strong><small>${r}</small></span>
    <input data-opt="${e}" type="checkbox" role="switch" ${i?"checked":""}></label>`}function nf({id:e,count:t,options:r}){if(e==="avalon"){let i=t===10?4:t>=7?3:2,n=r.advanced&&i>2?i===4?"含莫德雷德和奥伯伦":"含莫德雷德":"经典阵容";return`好人 ${t-i} 人　邪恶 ${i} 人 <span>${n}</span>`}if(e==="undercover"){let i=t>=7&&r.double?2:1;return`平民 ${t-i} 人　卧底 ${i} 人 <span>${t>=7?"可选双卧底":"7 人起可选双卧底"}</span>`}return"每人 3 张底牌 <span>探长与主谋各 1 人</span>"}function Dc(e,t=5){return{id:e,count:t,options:{free:!0},expanded:!1}}function af({count:e,options:t}){return{speechMode:t.free===!1?"ordered":"free",rolePreset:e>=7&&t.advanced?"advanced":"classic",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,undercoverCount:e>=7&&t.double?2:1}}function sf(e){let t=e?.gameType,r=e?.playerCount;if(!Object.hasOwn(At,t)||!Number.isInteger(r)||r<At[t].min||r>At[t].max)return null;let i=e.speechMode==="free"||e.speechMode==="ordered"?{speechMode:e.speechMode}:{};return t==="avalon"?{...i,gameType:t,playerCount:r,rolePreset:r>=7&&e.rolePreset==="advanced"?"advanced":"classic",hiddenVote:e.hiddenVote===!0,earlyAssassin:e.earlyAssassin===!0}:t==="undercover"?{...i,gameType:t,playerCount:r,undercoverCount:r>=7&&e.undercoverCount===2?2:1}:{...i,gameType:t,playerCount:r}}function Ng(e){let t=sf(e);if(!t)return null;let{gameType:r,playerCount:i}=t;return{id:r,count:i,options:{free:t.speechMode!=="ordered",advanced:t.rolePreset==="advanced",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,double:t.undercoverCount===2},expanded:!1}}function Fg(e){let t=e?At[e.id].name+" · "+e.count+" 人":"";return`<div class="sheet expired ${e?.id||""}">
    <div class="minor-heading">${he("clock",16)} ${t||"重新入座"}</div>
    <h2 id="dialog-title">座位已失效</h2>
    <p>房间已关闭或座位已被替换。若朋友还在桌边，可以向房主确认最新房间号。</p>
    ${e?te("restoreTable",he("cards",19)+"沿用设置开新桌","primary"):""}
    ${te("join",he("ticket",19)+"输入房间号加入",e?"secondary":"primary")}
    ${te("close","返回大厅","inline")}
  </div>`}function xn(e,t){let{id:r,count:i,options:n}=e,a=At[r],s=af(e).speechMode==="free",o=Array.from({length:a.max-a.min+1},(d,f)=>f+a.min),l={avalon:1,cipher:4}[r],c={avalon:"角色图鉴",cipher:"雾港装备 · 16"}[r],h=l==null?"":te("browse",he(l===4?"case":"pair",17)+c,"inline",!1,'data-i="'+l+'"');return`<div class="configuration ${r}">
    <div class="setup-scroll">
    <div class="gateway-head">
      <div class="setting"><h2 id="dialog-title">${a.name}</h2>${Gd(a)}</div>
      ${te("world",he("expand",16)+"看棋盘","inline",!1,'aria-label="放大场景" data-id="'+r+'"')}
      ${te("rules",he("book",16)+"玩法","inline")}
    </div>
    <div class="config-main">
      <h3>${a.intro}</h3>
      <div class="roster">
        <div class="between"><strong>本桌人数 <small>含自己</small></strong>${h}</div>
        <div class="count-chooser" role="group" aria-label="选择人数">
          ${o.map(d=>te("setCount",String(d),"",!1,`data-i="${d}" aria-label="${d} 人" aria-pressed="${d===i}"`)).join("")}
        </div>
        <small class="lineup" aria-live="polite">${nf(e)}</small>
      </div>
      ${r==="cipher"?"":`<div class="speech-options" role="group" aria-label="发言方式">
        ${te("speechMode","线下·自由发言","",!1,'data-id="free" aria-pressed="'+s+'"')}
        ${te("speechMode","线上·依次发言","",!1,'data-id="ordered" aria-pressed="'+!s+'"')}
      </div>`}
      ${r==="avalon"?`<details ${e.expanded?"open":""}><summary>进阶设置 ${he("down",17)}</summary>
        ${i>=7?Ic("advanced","进阶角色","7 人起加入莫德雷德，10 人再加入奥伯伦",n.advanced):""}
        ${Ic("hiddenVote","隐藏投票","只显示票数，不公布个人选择",n.hiddenVote)}
        ${Ic("earlyAssassin","提前刺杀","猜错梅林则好人立即获胜",n.earlyAssassin)}
        </details>`:r==="undercover"&&i>=7?Ic("double","两名卧底","平民需找出两名卧底",n.double):""}

        ${r==="cipher"?`<div class="guide-entry"><span>Good Cop Bad Cop 实体版</span>
          <div>${te("manual",he("people",16)+"实体桌助手","inline")}${te("library",he("book",15)+"16 张装备","inline")}</div></div>`:""}
    </div></div>
      <div class="config-buttons">
        ${te("create",he("people",19)+"和朋友开桌","primary")}
        ${te("quick",he("play",18)+"单人试玩","secondary")}
        <p class="note">试玩将自动加入 ${i-1} 位虚拟桌友</p>
      </div>
    </div>`}function of(e){return`<div class="pawn-preview">${Mr(cr(e).model,"spin",-.28)}</div>
    <span class="pawn-name">${oi[e]} · 左右拖动可旋转</span>`}function lf(e,t){return oi.map((r,i)=>cr(i).masked===t?te("avatar",br(i),"avatar-option",!1,`title="${r}" aria-label="${r}" aria-pressed="${i===e}" data-i="${i}"`):"").join("")}function zg(e,t=null){return`<form id="profile" class="sheet">
    <h2 id="dialog-title">你的桌边名片</h2>
    <div id="pawn-choice">${of(e.avatar)}</div>
    <div class="look-tabs" role="group" aria-label="头像系列">
      ${["动物","面具"].map((r,i)=>te("avatarGroup",r,"look-tab",!1,'data-i="'+i+'" aria-pressed="'+(Number(cr(e.avatar).masked)===i)+'"')).join("")}
    </div>
    <div class="avatars" id="looks">${lf(e.avatar,cr(e.avatar).masked)}</div>
    <label for="nickname">昵称</label>
    <input class="field" id="nickname" name="nickname" maxlength="10" autocomplete="nickname" placeholder="输入昵称" value="${Le(e.nickname)}" required>
    <button class="primary">保存名片</button>${t?j1(t.linked):""}</form>`}function Uc(e,t,r=!1){return`<form id="join" class="sheet"><div class="minor-heading">${he("ticket")} 好友邀请</div>
    <h2 id="dialog-title">加入房间</h2>

    <p class="note">${r?t?"收到好友邀请。确认昵称后就能入座。":"输入朋友分享的六位房间号。微信和网页都能加入。":"请向房主索取这个网页版的 6 位房间号。"}</p>
    <input id="room-number" name="code" required pattern="[0-9]{6}" maxlength="6" inputmode="numeric" class="field code" placeholder="000000" aria-label="6 位房间号" autocomplete="off" value="${Le(t)}">
    <label for="nickname">我的昵称</label>
    <div class="identity-edit">${br(e.avatar)}<input class="field" name="nickname" id="nickname" value="${Le(e.nickname)}" required maxlength="10"></div>
    <button class="primary" ${t.length===6?"":"disabled"}>加入房间 ${he("arrow",18)}</button>
  </form>`}function Og(e){return`<div class="sheet"><h2 id="dialog-title">对局记录</h2><p class="note">仅保留本机最近 30 局的公开结果。</p>
    ${e.length?`<div class="history-list">${e.map(({id:t,at:r,score:i,count:n,winner:a,trace:s})=>`<div class="history-card ${t}">
       <span class="mini-art">${bs(t)}</span>
       <div><strong>${At[t].name}</strong><small>${Le(r)}　${Le(n)} 人</small></div>
       <div><strong>${Le(a)}</strong><small>${Le(i)}</small>
         ${Array.isArray(s)&&s.length?'<div class="history-trace" aria-label="历轮任务">'+s.slice(0,5).map(o=>o==="win"?'<i title="成功">'+he("check",12)+"</i>":'<i class="lost" title="失败">'+he("close",12)+"</i>").join("")+"</div>":""}
       </div></div>`).join("")}</div>`:`<div class="empty">${he("history",39)}<p>还没有完成的对局</p>${te("close","去选一局","secondary")}</div>`}
  </div>`}var Tr=Object.freeze({done:"发言完毕",end:"结束讨论",undo:"撤销确认",again:"再次点击可撤销选择",vote:"确认投票",revote:"重新投票",voted:"你已投票",free:"自由发言",ordered:"依次发言",turn:"轮到你发言",out:"你已出局"}),cf="说完请点「"+Tr.done+"」",kc=Object.freeze({sending:"正在提交选票",checking:"正在核对投票状态",retry:"未收到选票，请重新选择"});function Nc(e){return!!e&&(typeof e.approved=="boolean"||!!e.players?.length||!!e.mode||!!e.early)}function Fc(e,t){let r=e?.room.game;return!!r&&r.phase==="vote"&&r.phaseId===t&&e.room.status==="playing"&&!!e.privateView&&e.privateView.alive!==!1&&!e.privateView.voted}var SS=e=>e==="speech"||e==="speaking"||e==="discussion";function Hg(e,t){let r=e?.room,i=t?.room,n=i?.game,a=n?.lastVote;if(r?.status!=="playing"||i?.status!=="settled"||n?.gameType!=="undercover"||r.game?.gameId!==n.gameId||!a?.eliminatedId||a.tied)return null;let s=i.players.findIndex(l=>l.id===a.eliminatedId);if(s<0||!["undercover","civilian"].includes(a.eliminatedAlignment))return null;let o=a.eliminatedAlignment==="undercover";return{title:o?"抓到卧底":"未抓到卧底",detail:s+1+" 号 "+i.players[s].nickname+" 出局",type:"result",finding:o?"caught":"miss",label:"查看结果"}}function Rs(e){let{room:t,privateView:r,me:i}=e,n=t.game;if(!n||!SS(n.phase)||!r)return null;let a=r.alive!==!1&&(!n.aliveIds||n.aliveIds.includes(i)),s=!!r.speechDone,o=t.settings.speechMode==="free"||!t.settings.speechMode&&n.phase==="speech",c=(n.aliveIds?.length??n.seats?.filter(f=>!f.out).length??t.players.length)-(n.spokenCount??n.speechDoneCount??0),h=a&&!s&&(o||n.currentSpeakerId===i),d="还差 "+c+" 人发言";return{can:h,free:o,progress:d,undo:a&&s&&t.settings.speechMode==="free",finish:a&&n.phase==="discussion"&&!!r.actions?.endTalk,detail:a?h?cf+" · "+d:s&&n.phase==="discussion"&&r.actions?.endTalk?"已确认 · "+d+"，结束将跳过其余发言":s?"已确认 · "+d:d:Tr.out+" · "+d}}var Bg={select:"正在组队",speech:"队伍讨论",vote:"投票中",mission:"执行中",vote_result:"投票结束"};function Vg(e,t=0,r=""){let i=e.game;if(i?.gameType!=="avalon"||!Number.isInteger(t)||t<0||t>5)return null;let n=e.players.length,a=e.status==="playing"&&!i.winner,s=d=>e.players.findIndex(f=>f.id===d)+1,o=d=>(d||[]).map(s).filter(Boolean).map(f=>({n:f,name:e.players[f-1].nickname})),l=i.missionResults||[],c=l.filter(d=>d.success).length,h=[];for(let d=5;d>0;d--){if(t?t!==d:d>i.round)continue;let f=l.find(T=>T.round===d),x=a&&d===i.round&&!!Bg[i.phase]&&!f,v=(i.voteResults||[]).filter(T=>T.round===d),m=v.find(T=>T.approved),g=x&&["speech","vote","mission"].includes(i.phase),u=o(f?.teamIds||m?.teamIds||(g?i.selectedIds:[])),y=s(f?.captainId||m?.captainId||(x?i.captainId:null)),p=f?!!f.direct:!!(g&&i.forceNext),_=i.missionSizes[d-1],M=f?.threshold||(d===4&&n>=7?2:1),b=f?f.success?"won":"lost":x?"live":"future",S=f?f.success?"任务成功":"任务失败":x?Bg[i.phase]:a&&i.phase!=="assassination"?"尚未开始":"未执行",E="";x&&(i.phase==="select"&&(E=i.forceNext?"本次直接出发":"已否决 "+(i.rejectCount||0)+" / 3"),i.phase==="speech"&&(E="已发言 "+i.speechDoneCount+" / "+n),i.phase==="vote"&&(E="已投票 "+i.voteSubmittedCount+" / "+n),i.phase==="mission"&&(E="已出牌 "+i.missionSubmittedCount+" / "+_),i.phase==="vote_result"&&v.length&&(S=m?"提名通过":"提名未通过"));let w=v.map((T,C)=>{let R=d+"-"+(C+1),A=!e.settings.hiddenVote&&Array.isArray(T.choices)&&T.choices.length>0,L=P=>A?o(T.choices.filter(z=>z.approved===P).map(z=>z.playerId)):[],U=T.approve+T.reject;return{key:R,number:C+1,approved:T.approved,approve:T.approve,reject:T.reject,captain:s(T.captainId),width:U?Math.round(100*T.approve/U):0,team:T.approved&&u.length?[]:o(T.teamIds),visible:A,yes:L(!0),no:L(!1),open:A&&r===R}}).reverse();h.push({k:d,round:d,title:S,state:b,current:x,progress:E,team:u,captain:y,direct:p,required:_,threshold:M,rule:M===2?"两张失败牌才会失败":"一张失败牌即失败",teamLabel:g&&!m&&!p?"提名队员":"出发队员",missing:!!f&&!u.length,completed:!!f,failCards:f?.failCards??0,reports:w})}return{expedition:!0,round:t,items:h,won:c,lost:l.length-c,opened:r,heading:i.winner?"本局结束":i.phase==="assassination"?"终局 · 寻找梅林":""}}var hf={select:"组队",speech:"讨论",discussion:"讨论",vote:"投票",vote_result:"投票结果",mission:"任务",mission_result:"任务结果",assassination:"终局",speaking:"描述",round_result:"揭晓",brief:"确认底牌",turn:"行动",aim:"调整指向",keep:"选择装备",disclose:"公开底牌",duel:"开枪",settlement:"终局"},$g=(e,t)=>e.players.findIndex(r=>r.id===t)+1;function Er(e,t){let r=$g(e,t);return r?r+" 号 "+Le(e.players[r-1].nickname):"桌友"}var wS=(e,t)=>t.map(r=>Er(e,r)).join("、");function Wg(e,t=null){let r=e.game;if(!r||r.gameType!=="avalon")return"";let i=r.phase==="select"&&Array.isArray(t);if(r.phase==="select"&&!i)return`<div class="crew" aria-hidden="true" data-slots="${r.required}">${'<span class="crew-open">—</span>'.repeat(r.required)}</div>`;if(!i&&!["speech","vote","vote_result","mission","mission_result"].includes(r.phase))return"";let n=i?t:r.selectedIds;if(!n.length&&!i)return"";let a=Array.from({length:r.required},(s,o)=>{let l=n[o],c=$g(e,l);return c?`<span class="crew-seat" title="${Er(e,l)}"><i>${c}</i><b>${Le(e.players[c-1].nickname)}</b></span>`:'<span class="slot-empty" aria-label="待选">'+he("plus",14)+"</span>"});return`<div class="crew" aria-label="${i?"正在选择":"本轮队伍"}" data-slots="${r.required}">
    ${a.join("")}${i&&n.length?te("clearTeam",he("undo",15)+"重选","redo-pick",!1,'aria-label="重新选择队员"'):""}</div>`}function Gg(e){let t=e.game;if(!t)return"已有 "+e.players.length+" 人入座";let r=(i,n,a)=>i+" "+n+" / "+a;switch(t.phase){case"select":return Er(e,t.captainId)+" 选择 "+t.required+" 名队员";case"speech":case"discussion":return r("已发言",t.speechDoneCount,t.seats?.filter(i=>!i.out).length??e.players.length);case"vote":return r("已投票",t.voteSubmittedCount,t.aliveIds?.length||e.players.length);case"mission":return r("已出牌",t.missionSubmittedCount,t.required);case"speaking":return t.currentSpeakerId?Er(e,t.currentSpeakerId)+" 发言中":r("已发言",t.spokenCount,t.aliveIds.length);case"assassination":return"等待刺客指出梅林";case"vote_result":return t.lastVote.approved?"提名通过":"提名未通过";case"mission_result":return t.lastMission.success?"远征成功":"远征失败";case"round_result":return t.lastVote.tied?"最高票并列":Er(e,t.lastVote.eliminatedId)+" 出局";case"settlement":return yr[t.winner]+"胜利";case"duel":return Er(e,t.duel.from)+" 向 "+Er(e,t.duel.to)+" 开枪";case"disclose":return"等待"+Er(e,t.keeperId)+"选择公开牌";case"keep":return"等待"+Er(e,t.keeperId)+"保留装备";case"turn":case"aim":return"轮到 "+Er(e,t.actorId);default:return hf[t.phase]||"正在进行"}}function Oc(e,t=0){return e?.gameType!=="avalon"?"":`<div class="rounds" role="group" aria-label="远征记录">${e.missionSizes.map((r,i)=>{let n=e.missionResults[i],a=n?n.success?"sunstone":"bloodstone":"quest",s=!e.winner&&e.phase!=="assassination"&&e.round===i+1,o=n?n.success?"good":"bad":s?"current":"",l="第 "+(i+1)+" 轮 · "+r+" 人"+(n?n.success?" · 成功":" · 失败":s?" · 本轮":"");return te("round",Mr(a,"icon")+"<b>"+(n?he(n.success?"check":"close",14):r)+"</b>","stamp "+o,!1,`data-i="${i+1}" title="${l}" aria-label="查看${l}"${t?' aria-pressed="'+(t===i+1)+'"':s?' aria-current="step"':""}`)}).join("")}</div>`}function df(e){if(!e)return"";let t=e.gameType==="cipher",r=`<span class="progress-title">第<b>${t?e.turn:e.round}</b>${t?"回合":"轮"}<em>${hf[e.phase]||"揭晓"}</em></span>`,i=e.gameType==="avalon"?Oc(e):`<div class="score">${t&&e.phase!=="brief"&&!e.duel?`<span>${e.direction===1?"顺":"逆"}时针 · 公池 ${e.supply} / ${e.capacity}</span>`:he("people",16)+" 在场 "+(t?e.seats.filter(n=>!n.out).length:e.aliveIds.length)+" 人"}</div>`;return`<div class="timeline">${r}${i}</div>`}var zc=(e,t,r="")=>`<div class="record ${r}"><b>${e}</b><p>${t}</p></div>`;function uf(e,t){let r=e.map(i=>i.n+" 号 "+Le(i.name)).join("、");return`<div class="quest-people" aria-label="${t}　${r}">${e.map(i=>`<span title="${i.n} 号 ${Le(i.name)}"><i>${i.n}</i><b>${Le(i.name)}</b></span>`).join("")}</div>`}function TS(e){let t=`<span class="vote-count" aria-label="同意 ${e.approve}　反对 ${e.reject}"><span class="agree">同意 <b>${e.approve}</b></span><span class="oppose">反对 <b>${e.reject}</b></span></span>`,i=`<span class="totals">${`<span class="balance" aria-hidden="true"><i style="width:${e.width}%"></i></span>`}${t}</span>`,n=(a,s)=>s.length?`<div class="ballot-side"><small>${a}</small>${uf(s,a)}</div>`:"";return`<section class="vote-line">
    <div class="report-heading"><strong>提名 ${e.number}</strong>${e.captain?`<small>${e.captain} 号队长</small>`:""}<span class="verdict ${e.approved?"agree":"oppose"}">${e.approved?"通过":"否决"}</span></div>
    ${e.team.length?uf(e.team,"提名"):""}
    ${e.visible?`<details data-report="${e.key}"><summary>${i}<span class="fold-votes">票型 ${he("down",13)}</span></summary>
    ${n("同意",e.yes)}${n("反对",e.no)}</details>`:`<div class="hidden-tally">${i}<small>隐藏投票</small></div>`}
  </section>`}function jg(e,t){let r=Vg(e,t);if(!r)return"";let i=n=>n.team.length?`<div class="quest-team"><small>${n.teamLabel}</small>${uf(n.team,"队员")}</div>`:n.missing?'<small class="roster-gap">这轮未留存出发名单</small>':"";return`<div class="sheet journal avalon quest-log">
    <div class="minor-heading">${he("flag",16)} 阿瓦隆 · ${e.players.length} 人</div>
    <div class="quest-heading"><h2 id="dialog-title">远征记录</h2><div class="quest-score"><span class="agree">成功 <b>${r.won}</b></span><span class="oppose">失败 <b>${r.lost}</b></span></div></div>
    <div class="quest-nav">${te("log","全部","all-rounds",!1,'aria-pressed="'+!t+'"')}${Oc(e.game,t)}</div>
    ${!t&&r.heading?`<p class="end-caption">${r.heading}</p>`:""}
    ${r.items.map(n=>`<article class="quest-block ${n.state}">
      <div class="quest-title"><small>第 ${n.round} 轮</small><strong>${n.title}</strong>
        ${n.completed?`<span class="quest-fails">失败牌 <b>${n.failCards}</b> 张</span>`:`<small class="quest-live">${n.progress}</small>`}</div>
      <div class="quest-rule">${n.captain?n.captain+" 号队长 · ":""}${n.required} 人 · ${n.rule}${n.direct?" · 直接出发":""}</div>
      ${i(n)}${n.reports.map(TS).join("")}
    </article>`).join("")}
    ${te("close",e.game.winner?"回到结算":"回到桌面","secondary")}
  </div>`}function ES(e){let t=e.game;if(!t)return zc("等待开桌",Gg(e),"live");let r=t.gameType,i=e.status==="settled"?"本局结束":(r==="cipher"?"第 "+t.turn+" 回合":"第 "+t.round+" 轮")+" · "+hf[t.phase],n=r==="avalon"&&t.selectedIds.length&&["speech","vote","vote_result","mission","mission_result"].includes(t.phase)?"<br>队员　"+wS(e,t.selectedIds):"";return zc(i,Gg(e)+n,"live")}function Hc({room:e},t){return t?jg(e,t):""}function Bc({room:e}){let t=e.game,r=e.settings.gameType,i=[];return t?.gameType==="avalon"?jg(e,0):(t?.gameType==="cipher"?t.events.forEach(n=>i.push(zc("第 "+n.turn+" 回合",Le(n.text)))):t&&t.voteResults.forEach(n=>i.push(zc(`第 ${n.round} 轮${n.ballot>1?" · 重投":""} · ${n.tied?"平票重投":Er(e,n.eliminatedId)+" 出局"+(n.eliminatedAlignment?" · "+yr[n.eliminatedAlignment]:"")}`,n.tally.map(a=>Er(e,a.playerId)+"　"+a.count+" 票").join("<br>")))),`<div class="sheet journal ${r}"><h2 id="dialog-title">本局记录</h2><p>${At[r].name} · ${e.players.length} 人在座</p>
    ${ES(e)}${i.reverse().join("")}${te("close",t?.winner?"回到结算":"回到桌面","secondary")}</div>`)}var AS={9:[[50,13.5],[71,18],[90.5,40],[84,70],[62,86],[38,86],[16,70],[9.5,40],[29,18]],10:[[50,13.5],[71,18],[90.5,35],[90.5,65],[71,82],[50,86.5],[29,82],[9.5,65],[9.5,35],[29,18]]},CS={7:[[50,14],[75,18],[90,51],[67,84],[33,84],[10,51],[25,18]],8:[[50,14],[72,17],[90.5,50],[72,83],[50,86],[28,83],[9.5,50],[28,17]]};function ff(e,t,r=!1){let i=r?CS[t]:AS[t];if(i)return i[e];let n=2*Math.PI*e/t;return[50+41*Math.sin(n),50-(r?37:38)*Math.cos(n)]}var ya={chief:"探长",boss:"主谋",loyal:"忠诚",crooked:"变节"},Vi="ABC",RS={chief:"你是忠警首领。让同伴信任你，一起找出主谋。",boss:"你是黑警首领。隐藏身份，找出对面的探长。",officer:"保护探长。查出主谋，让主谋出局。",insider:"保护主谋。找出探长，让探长出局。"};function Vc(e,t="spin"){return Lo.indexOf(e)<0?"":`<span aria-hidden="true" class="prop-art">${Mr(e,t)}</span>`}function pf(e,t=""){return`<span class="actor actor-avalon" data-art="${e.key}"><img class="figure" draggable="false" alt="${Le(t)}" src="${e.painting}"></span>`}function mf(e){return`<span class="court-seal" aria-hidden="true">
    <img class="personal-seal" draggable="false" alt="" src="${e.seal}">
    <svg viewBox="-60 -60 120 120" fill="none" stroke="currentColor" focusable="false">
      <path d="M-7-48a48.5 48.5 0 0 0-41 41m0 14a48.5 48.5 0 0 0 41 41m14 0a48.5 48.5 0 0 0 41-41m0-14a48.5 48.5 0 0 0-41-41"/>
      <path fill="currentColor" stroke="none" d="M0-59l3 10-3 6-3-6zM0 59l3-10-3-6-3 6zM-55 0l6-2 4 2-4 2zM55 0l-6-2-4 2 4 2z"/>
    </svg>
  </span>`}function Ls(e,t,r=0){if(e==="avalon"){let n=jl[t.role];return n?`<span class="print" aria-hidden="true">${pf(n)}</span>
      <span class="crest-light" aria-hidden="true">${mf(n)}</span>`:""}if(e==="cipher"&&t.roleKey==="double")return'<span class="actor two-faces" aria-hidden="true">'+Ls("cipher",{roleKey:"chief"})+Ls("cipher",{roleKey:"boss"})+"</span>";if(e!=="cipher")return"";let i=Hi[t.roleKey]?.[0]??0;return`<span class="actor actor-${e}" aria-hidden="true" style="--x:${i%4*100/3}%;--y:${Math.floor(i/4)*100}%"></span>`}function qg(e){let t=cr(us(2,e));return t.masked?'<span class="actor mask-art'+(t.duo?" duo-art":"")+'" aria-hidden="true" style="--x:'+t.x/(t.duo?1:3)+"%;--y:"+(t.y?100:0)+'%"></span>':""}function ba(e,t,r=!1){return`<span class="file-chip ${e||"unknown"}"><b>${Vi[t]}</b><span>${ya[e]||"未公开"}</span>${e?"<small>"+(r?"明牌":"暗牌")+"</small>":""}</span>`}function Gc(e){return e==="avalon"?"我的身份":e==="undercover"?"我的暗号":"我的档案"}var LS={avalon:["日蚀王庭","圆桌已经集结，你的誓言只属于自己。"],undercover:["假面之夜","记住你的暗号，别让其他人看到。"],cipher:["雾港警署","翻开档案，确认你真正效忠的一方。"]};function IS(e,t,r="reveal"){return`<div class="sheet secret ${t}">
    <div class="minor-heading">${he("lock",15)} 仅你可见</div>
    <button type="button" data-act="${r}" class="sealed card-back" aria-label="轻触卡背翻开">
      <span class="foil"></span>${$d()}<span class="token">${he({avalon:"shield",undercover:"mask",cipher:"spy"}[t],44)}</span>
      <span class="back-setting">${LS[t][0]}</span>
      <strong id="dialog-title">${e}</strong>
      <small>请避开他人视线</small>
      <span class="back-crown" aria-hidden="true">${he("star",14)}${he("star",22)}${he("star",14)}</span>
    </button>
    ${te(r,he("eye",18)+"翻开查看","primary")}
    <small class="peek-hint">回桌后长按「${e}」速览，松手即藏。</small>
  </div>`}function PS(e,t,r){let i=e.room.game.seats.find(s=>s.id===e.me),n=!!e.privateView.actions.lock;return`<div class="file-row">${[...t].map((s,o)=>{let l=e.privateView.files[Number(s)],c=i.face[Number(s)],h=ba(l,o,c);return n?te("sortFile",h,r===o?"lifting":"",!1,`aria-label="交换 ${Vi[o]} ${ya[l]}" data-i="${o}" aria-pressed="${r===o}"`):h}).join("")}</div>
    ${n?"<small>"+(r==null?"可点两张牌互换位置，确认后锁定。":"再点一张牌，与 "+Vi[r]+" 交换。")+"</small>":""}`}function Jr(e,t,r="012",i=null){let{room:n,privateView:a}=e,s=n.settings.gameType,o=n.game;if(!t)return IS(Gc(s),s);let l=n.players.findIndex(u=>u.id===e.me);if(s==="undercover")return`<div class="sheet secret faceup undercover word-card">
    <div class="code-window">
      <span class="confidential">${he("lock",14)}仅你可见</span>
      <span class="code-label">你的暗号</span>
      <h2 id="dialog-title" class="code-word">${Le(a.word)}</h2>
      <span class="code-rule" aria-hidden="true"></span>
    </div>
    <div class="role-copy"><p>描述一个特征，别直接说出暗号。</p><small>你也可能是卧底。</small></div>
    ${te("close",he("lock",18)+"收起，回到桌面","primary")}
  </div>`;let c=s==="avalon",h=s==="cipher",d=a.role,f=c?a.alignment+"阵营":yr[a.alignment]+"阵营",x="";c?x=`<p class="calling">${Le(a.summary)}</p><div class="knowledge">
      <b>${Le(a.knowledgeTitle)}</b>
      ${a.knowledgePlayers.length?`<div class="knows">${a.knowledgePlayers.map(u=>`<span><em>${u.seatNumber}</em> ${Le(u.nickname)}</span>`).join("")}</div>`:""}
      <small>${Le(a.caveat)}</small></div>`:x=`<p>${RS[a.roleKey]||""}</p>${PS(e,r,i)}
      ${a.hand.length?`<div class="gear-line">${Vc(a.hand[0].id,"icon")}<span><b>${Le(a.hand[0].title)}</b> · ${Le(a.hand[0].effect)}</span></div>`:""}`;let v=a.canAssassinate&&n.settings.earlyAssassin&&["select","speech","vote"].includes(o.phase),m=h&&a.actions.lock,g=c?a.alignment==="邪恶":h&&a.alignment==="crooked";return`<div class="sheet secret faceup ${s} ${g?"enemy":""}">
    <div class="role-window">
      ${gf(s,a,l)}
      <div class="role-overlay" aria-hidden="true"></div><span class="foil"></span>${$d()}
      <span class="confidential" title="离开窗口或 30 秒无操作时自动收起">${he("lock",14)}仅你可见</span>
      <div class="role-live"><span class="affiliation">${f}</span><h2 id="dialog-title">${Le(d)}</h2></div>
    </div>
    <div class="role-copy">${x}</div>
    ${te(m?"lock":"close",he("lock",18)+(m?"确认底牌，入场":"收起，回到桌面"),"primary")}
    ${v?te("early","提前刺杀","danger"):""}
  </div>`}function gf(e,t,r){let i=md(e,t,r),n=Ls(e,t,r);return i?`${e==="avalon"?n:`<div class="print">${n}</div>`}
    <div class="figure-display">${Mr(i,"spin",-.32)}</div>
    <div class="face-controls">
      ${te("togglePrint",he("photo",15)+"<span>原画</span>","print-toggle",!1,'aria-label="查看原画" aria-pressed="false"')}</div>`:n}function Xg(e,t,r,i){let n=e==="undercover"?cr(i).model:md(e,t,r);return`<span class="final-portrait ${e}">${n?Mr(n,"token",-.19):Ls(e,t,r)}</span>`}var $c={inspect:"调查",draw:"领装备",take:"拿枪牌",aim:"确认指向",fire:"开枪",showFile:"公开底牌",gear:"使用装备",withdraw:"撤回开枪",pass:"不干预",vouch:"替人担保",keep:"保留装备"},Wc=(e,t)=>Le(e.room.players.find(r=>r.id===t)?.nickname||"桌友"),Gi=(e,t)=>e.room.players.findIndex(r=>r.id===t)+1,jn=(e,t)=>Gi(e,t)+" 号 · "+Wc(e,t),_n=(e,t,r="secondary",i="")=>{let n={inspect:"lens",draw:"chest",take:"mark",fire:"mark",vouch:"witness"}[e];return te("move",(n?Mr(n,"icon"):i?he(i,17):"")+(t||$c[e]),r,!1,'data-command="'+e+'"')},Br=(e,t,r="",i="")=>({title:e,detail:t,buttons:r,type:i}),Zg=e=>`<div class="ack">${he("check",16)}${e}</div>`,DS=e=>Math.max(0,Math.ceil((e.until-Date.now())/1e3)),OA=Object.fromEntries(Ss.map(e=>[e.id,e.title]));function US(e,t,r){if(r.actions.gear)return"使用装备";let i=r.hand[0]?.id;if(i==="coffee"){if(e.nextId)return"已有下一位行动者";if(t===e.actorId)return"等其他人行动时使用"}return i==="taser"?e.actorId!==t?"限自己的行动阶段":e.seats.find(n=>n.id===t)?.markId?"已有枪牌，不能接手":"暂无可接手的枪牌":i==="bag"&&e.phase==="turn"?"需要两位其他在场玩家和一件装备":"暂无合适时机或目标"}function Yg(e,t){let r=t?.actions||{};return{notes:!!t?.notes?.length,gear:!!t?.hand?.length&&!r.keep&&!(e?.duel&&r.gear)&&!r.lock,file:!r.lock}}function Kg(e,t){let{room:r,privateView:i,me:n}=e,a=r.game,s=i.actions,o=t.mode&&s[t.mode];if(!i.alive)return Br("你已出局","留在桌边旁观，阵营获胜时你也能赢。");if(t.mode!=="fire"&&o&&o.some(f=>f.targetId)){let f={bag:"先点装备持有人，再选接收人。",taser:"先选一位持枪牌的玩家，再选新指向。",serum:"点选一人，由该玩家自行选牌公开。",polygraph:"选一位互查对象。结果只记入双方的私人笔记。"},x={inspect:"点选一名玩家，再私下查看一张暗牌。",take:o.some(v=>v.own!=null)?"点选一名玩家，再选自己的底牌公开。":"底牌已全部公开，点选一名玩家。",aim:"点选新目标，确认前保持原指向。",gear:f[i.hand[0]?.id]||i.hand[0]?.effect};return Br(t.mode==="gear"?i.hand[0].title:t.mode==="take"?"枪牌要指向谁？":t.mode==="aim"?"改指哪一位？":$c[t.mode]+" · 点选玩家",x[t.mode],te("cancelMove","取消选择","secondary"),"select-agent")}if(a.phase==="brief")return s.lock?Br("确认你的秘密身份","每人三张底牌，只有你能看到自己的完整档案。",te("private","查看档案","primary")):Br("等待其他人入场","你的档案已收起。",Zg("已就绪"));let l=a.seats.find(f=>f.id===n);if(a.phase==="duel"){let f=a.duel,x=Gi(e,f.from),v=Gi(e,f.to),m=f.to===n?x+" 号向你开枪":f.from===n?"你"+bo(v):tc(x,v);if(s.withdraw)return Br(m,"结算前可撤回，枪牌会归还公池。",_n("withdraw",null,"secondary"));if(!s.pass)return Br(m,"等待其他人表态或倒计时结束。",Zg("已表态"));let g=s.gear?te("equipment","用装备","primary"):"",u=s.vouch?"亮一张暗牌可以救下对方。每人仅能担保一次。":s.gear?"可先用「"+i.hand[0].title+"」，表态后不能再用。":"倒计时结束自动结算。全员表态可提前结算。";return Br(m,u,_n("pass",null,"secondary")+g+(s.vouch?_n("vouch",null,"primary"):""))}if(a.phase==="disclose")return s.showFile?Br("吐真剂 · 轮到你亮牌","自行选择一张暗牌，确认后全桌可见。",_n("showFile","选择公开的牌","primary","eye")):Br("等待"+jn(e,a.keeperId)+"亮牌","选牌公开后，继续当前回合。");if(a.phase==="keep")return s.keep?Br("两件装备只留一件","选好之前，其他行动暂时暂停。",te("equipment","选择保留","primary")):Br("等待"+Wc(e,a.keeperId)+"挑选装备","每人只能保留一件。");if(a.phase==="aim")return s.aim?Br("要更换指向吗？","当前指向 "+jn(e,l.markId),_n("aim","更换目标")+te("sameAim","保持指向","primary")):Br("等待"+Wc(e,a.actorId)+"确认指向","确认后轮到下一位。");if(a.actorId!==n)return Br(jn(e,a.actorId)+" 行动中",l.markId?"你正指向 "+Gi(e,l.markId)+" 号。":s.gear?"现在可以使用「"+i.hand[0].title+"」。":"");let c=(s.inspect?_n("inspect",null,"primary"):"")+(s.draw?_n("draw"):"")+(s.take?_n("take"):"")+(s.fire?_n("fire",bo(Gi(e,l.markId)),"danger"):""),h=da(a,n).filter(f=>f.incoming),d=a.borrowed?"已用电击器，本回合不能开枪。":h.length?h.map(f=>f.from).join("、")+" 号正指向你。":l.markId?"你正指向 "+Gi(e,l.markId)+" 号，调查或领装备后可以改指。":a.supply?s.inspect?"调查结果仅你可见。":"":"枪牌已领完。";return Br("轮到你行动",d,c)}function Jg(e,t){if(e.phase==="duel"){let r=e.duel;return`<span>${r.passed.length} / ${e.seats.filter(i=>!i.out).length-1} 已表态</span><strong class="versus">${tc(Gi(t,r.from),Gi(t,r.to))}</strong>
      <span class="timer" data-until="${r.until}">${t.privateView?.remainingMs==null?DS(r):Math.ceil(t.privateView.remainingMs/1e3)} 秒</span>`}return e.phase==="brief"?`<span>档案确认</span><strong>${e.seats.filter(r=>r.locked).length} / ${e.seats.length}</strong><span>等待入场</span>`:`<span>${e.direction===1?"顺时针":"逆时针"} · 枪牌</span>
    <div class="pool">${Array.from({length:e.capacity},(r,i)=>`<i class="${i<e.supply?"available":""}">${he("focus",17)}</i>`).join("")}</div>
    <span aria-label="公池剩余 ${e.supply} 枚，共 ${e.capacity} 枚">${e.supply} / ${e.capacity}</span>`}function Qg(e,t,r){let i=t.seats.find(c=>c.id===e.id);if(i.out)return{out:!0,tag:"出局"};let n=(t.keeperId||t.actorId)===e.id,a=t.phase==="brief"?i.locked?"已就绪":"":t.duel?.to===e.id?"开枪目标":n?t.phase==="keep"?"选装备":t.phase==="disclose"?"选明牌":"行动中":t.nextId===e.id?"下一位":i.wounded?"受伤":"",s=da(t,r.me),o=s.find(c=>c.from===Gi(r,e.id)),l=s.filter(c=>c.to===Gi(r,e.id));return{active:n,tag:a,mark:o?.to||0,incoming:l.map(c=>c.from),wounded:i.wounded,threatened:t.duel?.to===e.id}}function e2(e,t){let r=e.seats.find(n=>n.id===t),i={chief:"探",boss:"主",loyal:"忠",crooked:"变"};return`<span class="strips" aria-label="公开底牌">${r.face.map((n,a)=>`<i class="${n||""}" title="${Vi[a]} ${ya[n]||"未公开"}">${i[n]||Vi[a]}</i>`).join("")}</span>`}function t2(e,t){let r=da(e,t);if(!r.length)return"";let i=r.map((n,a)=>`<span class="route-pair${a===0?" focus-route":""}${n.live?" showdown":e.duel?"":n.mine?" own":n.incoming?" incoming":""}" aria-label="${n.label}">${n.live?"<strong>开枪</strong>":""}<b>${n.from}</b><i>→</i><b>${n.to}</b></span>`).join("");return`<div class="marker-ledger" role="group" aria-label="枪牌指向">${e.duel?"":"<strong>枪牌指向</strong>"}${i}</div>`}var kS=(e,t)=>e.privateView.actions[t]||[],vf=(e,t,r,i,n,a=!1)=>te(e,i,"slot-option"+(n?" chosen":""),a,`data-key="${t}" data-i="${r}" aria-pressed="${n}"`),NS=(e,t,r)=>`<p class="pick-title">${t[0]?.item==="veil"?"选一张自己的普通明牌":"选一张自己的暗牌"}</p><div class="file-row">${e.privateView.files.map((i,n)=>vf("pickFile","own",n,ba(i,n,!!e.room.game.seats.find(a=>a.id===e.me).face[n]),r===n,!t.some(a=>a.own===n))).join("")}</div>`,FS={showFile:"吐真剂生效，请选择一张自己的暗牌公开。",inspect:"查验结果仅你可见，自动存进私人笔记。",draw:"如手中已有装备，抽完后必须二选一。",take:"拿枪牌后先瞄准，下次轮到你才能开枪。",fire:"其他人最多有 24 秒用装备或表态。结算前可以撤回。",vouch:"消耗本局唯一的担保机会，阻止本次开枪。",aim:"确认后本回合结束。",withdraw:"撤回后交回枪牌，本回合结束。"};function jc(e,t){let{mode:r,player:i,slot:n,own:a}=t,s=r==="gear",o=kS(e,r).filter(E=>!E.targetId||E.targetId===i),l=e.room.players[t.recipient]?.id,c=o.find(E=>(E.slot==null||E.slot===n)&&(E.own==null||E.own===a)&&(!E.recipientId||E.recipientId===l)),h=e.room.players.flatMap((E,w)=>o.some(T=>T.recipientId===E.id)?[{i:w,n:w+1,name:E.nickname}]:[]),d=o[0]?.item==="taser"?"接手后指向谁？":"转交给谁？",f=h.length?`<p class="pick-title">${d}</p>
    <div class="recipient-row">${h.map(E=>vf("pickFile","recipient",E.i,"<b>"+E.n+"</b> <span>"+Le(E.name)+"</span>",t.recipient===E.i)).join("")}</div>`:"",x=i&&e.room.game.seats.find(E=>E.id===i),v=o.some(E=>E.own!=null),m=o.some(E=>E.slot!=null),g=v&&["vouch","draw","take","showFile"].includes(r),u=M0(e.room.game,e.me,r,i),y=u?`<div class="proposed-target"><small>${u.caption} · 确认后生效</small><strong>${u.from} 号　→　${u.to} 号</strong><span>${Wc(e,i)}</span></div>`:x?`<div class="suspect-line">${br(e.room.players.find(E=>E.id===i).avatar)}<span>${jn(e,i)}</span></div>`:"",p=s?e.privateView.hand[0].effect:FS[r]||"",_=s?e.privateView.hand[0].title:$c[r],M=m?`<p class="pick-title">点选对方一张暗牌</p>
    <div class="file-row">${x.face.map((E,w)=>{let T=e.privateView.notes.find(A=>A.targetId===i&&A.slot===w),C=T?T.value:E,R=`<span class="file-chip ${C||"unknown"}"><b>${Vi[w]}</b><span>${ya[C]||"未查验"}</span>
        <small>${E?"公开":T?"你查过":"暗牌"}</small></span>`;return vf("pickFile","slot",w,R,w===n,!o.some(A=>A.slot===w))}).join("")}</div>`:"",b=g?"确认后全桌将看见"+(a==null?"你选的底牌":" "+Vi[a]+"「"+ya[e.privateView.files[a]]+"」")+"。":"";return{html:`<div class="sheet action-sheet cipher">
    <div class="minor-heading">${he("lock",15)} 仅你可见</div>
    <h2 id="dialog-title">${_}</h2>${s&&!m&&!v&&!h.length?'<div class="confirm-gear">'+Vc(e.privateView.hand[0].id)+"</div>":""}<p>${p}</p>${y}${f}${M}
    ${v?NS(e,o,a):""}
    ${b?`<p class="alert-cost">${he("eye",17)} <span data-cost>${b}</span></p>`:""}
    ${te("commit",u?u.confirm:"确认"+(s?"使用":$c[r]),r==="fire"?"danger":"primary",!c)}
    ${te("cancelMove","取消","secondary")}</div>`,ready:c,plan:u,message:b,recipients:h,routeTitle:d}}function Do(e,t=!1){let r=e.privateView,i=!!r.actions.keep,n=i?"二选一，未保留的装备放回牌库底。":"装备不占一次常规行动。用完即交回牌库。";return`<div class="sheet gear-sheet cipher">
    <div class="minor-heading">${he("case",16)} 仅你可见</div>
    <h2 id="dialog-title">${i?"选择保留一件":"我的装备"}</h2>
    <p>${r.hand.length?n:"手中没有装备。轮到你时，可以选择领装备。"}</p>
    <div class="kit-list ${i?"two":""}">${r.hand.map((a,s)=>`<div class="${t&&s===r.hand.length-1?"just-drawn":""}">
      ${i?`<span class="kit-label">${s?e.room.game.received?"新收到":"新抽到":"原有"}</span>`:""}
      ${Vc(a.id)}<h3>${Le(a.title)}</h3><small>${Le(a.when)}</small><p>${Le(a.effect)}</p>
      ${i?te("keep","保留"+a.title,"primary",!1,`data-id="${a.id}"`):te("move",US(e.room.game,e.me,r),"primary",!r.actions.gear,'data-command="gear"')}
    </div>`).join("")}</div></div>`}function r2(e,t){let i=(e.room.game.seats.find(a=>a.id===t)?.face||[]).map((a,s)=>a||e.privateView.notes.find(o=>o.targetId===t&&o.slot===s)?.value),n=rc(i);return n==="blocked"?"三张已核对 · 确认黑警阵营":n==="clear"?"三张已核对 · 未发现黑警":"线索不足，暂不能确认阵营"}function qc(e){return`<div class="sheet cipher"><div class="minor-heading">${he("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">查验笔记</h2>
    <p>只保留仍有效的线索。换牌、改签、重排或公开后，旧线索会移除。</p>
    ${e.privateView.notes.map((t,r,i)=>`<div class="record note-row"><div><b>${jn(e,t.targetId)}</b>
      ${i.findIndex(n=>n.targetId===t.targetId)===r?"<small>"+r2(e,t.targetId)+"</small>":""}
      <small>第 ${t.turn} 回合 · ${Vi[t.slot]} 位</small></div>
      <strong class="label-${t.value}">${ya[t.value]}</strong></div>`).join("")||"<p>还没有线索。选「调查」后，点一位玩家。</p>"}
    ${te("close","收好笔记","secondary")}</div>`}function i2(e,t){return`<div class="sheet cipher find"><div class="minor-heading">${he("lock",16)} 已记入私人笔记</div>
    <h2 id="dialog-title">查验结果</h2><p>${jn(e,t.targetId)} 的 ${Vi[t.slot]} 位</p>
    <div class="evidence-card slot-${t.slot}">${ba(t.value,t.slot)}<i class="scan-line" aria-hidden="true"></i></div>
    <p>${r2(e,t.targetId)}。请勿展示屏幕。</p>
    ${te("close","收起情报","primary")}</div>`}function n2(e,t){let r=e.room.game,i=r.seats.find(a=>a.id===t),n=e.privateView.actions.inspect?.some(a=>a.targetId===t);return`<div class="sheet cipher">
    <div class="guest-object suspect">${Mr(cr(e.room.players.find(a=>a.id===t).avatar).model,"spin",-.29)}</div>
    <h2 id="dialog-title">${jn(e,t)}</h2>
    <p>${i.out?"已出局":i.wounded?"首领受伤":"在场"}　·　${i.markId?"枪牌指向 "+jn(e,r.duel?.from===i.id?r.duel.to:i.markId):"没有枪牌"}</p>
    <div class="file-row">${i.face.map((a,s)=>ba(a,s,!!a)).join("")}</div>
    ${i.vouched==null?"":"<p>"+(i.vouched?"已替人担保":"尚未担保")+" · "+(i.protected?"已被担保过":"未被担保")+"</p>"}
    ${n?te("checkSeat","调查该玩家","primary",!1,'data-id="'+t+'"'):te("close","回到桌边","secondary")}</div>`}function a2(){return`<div class="sheet cipher">
    <div class="minor-heading">${he("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">继续选择装备</h2>
    <p>你有两件装备待取舍。避开他人视线，再打开装备箱。</p>
    ${te("equipment",he("case",18)+"挑选装备","primary")}
  </div>`}var zS=(e,t)=>Le(e.players.find(r=>r.id===t)?.nickname||"桌友"),OS=(e,t)=>t.map(r=>Er(e,r)).join("、"),Qr=(e,t,r="primary",i=!1)=>{let n={success:"sunstone",sabotage:"bloodstone",approve:"approve",reject:"reject",team:"quest",vote:"ballot"}[e];return te(e,(n?Mr(n,"icon"):"")+t,r,i)},ur=(e,t,r="",i="")=>({title:e,detail:t,buttons:r,type:i}),xf=e=>`<div class="ack">${he("check",17)} ${e}</div>`;function HS(e,t){let{room:r}=e,i=r.game,n=t.free?Tr.free:t.can?Tr.turn:Er(r,i.currentSpeakerId)+" 发言",a=(t.finish?te("endTalk",he("people",16)+Tr.end,"secondary end-talk",!1,'title="结束全桌讨论，回到你的行动"'):"")+(t.can?Qr("speak",Tr.done):t.undo?Qr("undoSpeech",Tr.undo,"secondary"):"");return ur(n,t.detail,a,"discussion")}var BS=e=>Qr("target","确认刺杀","danger",!e),yn=e=>e.room.players.find(t=>t.id===e.me);function VS({room:e,privateView:t,me:r},i){let n=e.game,a=o=>Er(e,o),s=i.players;if(i.early||n.phase==="assassination")return t.canAssassinate?ur("谁是梅林？",s[0]?"已选 "+a(s[0])+" · "+Tr.again:"点选一位玩家。猜错则好人立即获胜。",(i.early?Qr("cancelEarly","取消","secondary"):"")+BS(s.length),"target"):ur("刺客正在寻找梅林","等待刺杀结果，猜错则好人获胜。");switch(n.phase){case"select":return r===n.captainId?ur("选出 "+n.required+" 名远征队员",s.length?Tr.again:n.forceNext?"本次无需投票，发言后直接出发":"你是队长，也可以选自己。",Qr("team","确认队伍","primary",s.length!==n.required),"team"):ur("队长正在选人",a(n.captainId)+" 要选出 "+n.required+" 名队员");case"vote":{if(t.voted)return ur("等待其他人投票","已投票 "+n.voteSubmittedCount+" / "+e.players.length,xf(Tr.voted));let o=typeof i.approved=="boolean",l=(c,h)=>te(c?"approve":"reject",(i.approved===c?he("check",15):"")+h,"secondary ballot-option"+(i.approved===c?" marked":""),!1,'aria-pressed="'+(i.approved===c)+'"');return ur("同意这支队伍吗？",o?Tr.again:i.ballot==="retry"?kc.retry:(e.settings.hiddenVote?"匿名投票":"结束后公开票型")+"，"+(Math.floor(e.players.length/2)+1)+" 票同意即通过。",l(!1,"反对")+l(!0,"同意")+te("submitVote",Tr.vote,"primary",!o),"team-ballot")}case"vote_result":return ur(n.lastVote.approved?"提名通过":"提名未通过",`${n.lastVote.approve} 票同意 · ${n.lastVote.reject} 票反对`,"","result");case"mission":{let o=n.threshold===2?"本轮需要两张失败牌才失败。":"一张失败牌即可使任务失败。";return n.selectedIds.includes(r)?ur(t.missionSubmitted?"任务执行中":"秘密选择任务牌",o+"不公开出牌人。",t.missionSubmitted?xf("已提交任务牌"):(t.canFailMission?Qr("sabotage","失败","danger"):"")+Qr("success","成功")):ur("等待任务队员","你不在队伍中。"+o)}case"mission_result":return ur(n.lastMission.success?"任务成功":"任务失败",`失败牌 ${n.lastMission.failCards} 张 · 已成功 ${n.successCount} 次`,"","result")}return ur("正在入席","等待开局")}function GS({room:e,privateView:t,me:r},i){let n=e.game;if(n.phase==="vote"){if(!t.alive)return ur("等待在场玩家投票","你已出局，本轮仅可旁观。");if(t.voted)return ur("等待其他人投票","已投票 "+n.voteSubmittedCount+" / "+n.aliveIds.length,xf(Tr.voted));let s=i.players[0];return ur(n.ballot>1?"平票重投":"投给谁？",s?"已选 "+Er(e,s)+" · "+Tr.again:i.ballot==="retry"?kc.retry:n.ballot>1?"只能投给 "+n.eligibleVoteIds.filter(o=>o!==r).map(o=>e.players.findIndex(l=>l.id===o)+1).sort((o,l)=>o-l).join("、")+" 号":"点选一名在场玩家，不能投给自己。",Qr("vote",n.ballot>1?Tr.revote:Tr.vote,"primary",!s),"vote")}let a=n.lastVote;return a.tied?ur("最高票并列",OS(e,a.tiedIds)+" 进入重投","","result"):{...ur(a.eliminatedAlignment==="undercover"?"抓到卧底":"未抓到卧底",zS(e,a.eliminatedId)+" 出局，继续下一轮。","","result"),finding:a.eliminatedAlignment==="undercover"?"caught":"miss"}}function $S(e,t,r){let{room:i,me:n}=e,a=i.game,s=!a,o=s?i.capacity:i.players.length,l=a&&i.settings.gameType==="cipher",c=Array.from({length:o},(h,d)=>{let[f,x]=ff(d,o,l),v=`style="left:${f}%;top:${x}%"`,m=i.players[d];if(!m)return te("invite",'<span class="seat-face">'+(d+1)+"</span>空位","seat vacant",!1,v+' aria-label="'+(d+1)+' 号空位，邀请朋友"');let g=l?Qg(m,a,e):null,u=m.id===n,y=g?.out||a?.aliveIds&&!a.aliveIds.includes(m.id),p=y&&!l?yr[a?.eliminated?.find(W=>W.playerId===m.id)?.alignment]:"",_=m.id===a?.currentSpeakerId,M=m.id===a?.captainId&&a.phase!=="assassination",b=["vote","team","target"].includes(r.type),S=b&&t.players.includes(m.id),E=l&&t.mode&&e.privateView.actions[t.mode]?.some(W=>W.targetId===m.id),w=a?.selectedIds?.includes(m.id)&&a.phase!=="select"&&!t.early&&a.phase!=="assassination",T=a?.phase==="vote"&&a.ballot>1&&a.eligibleVoteIds?.includes(m.id),C=r.type==="team"&&!S&&t.players.length>=a.required,R=l?!t.mode||E:r.type==="team"||r.type==="vote"&&!u&&a.eligibleVoteIds.includes(m.id)||r.type==="target"&&!u,A=l?g.tag:s?m.isHost?"房主":m.ready?"已准备":"未准备":y?p||"已出局":M?"队长":_?"发言中":T?"候选":"",L=!s&&!l&&!b&&!R,U=l?(g.mark?" · 指向"+g.mark+"号":"")+(g.incoming?.length?" · 被"+g.incoming.join("、")+"号指向":""):"",P=d+1+"号 "+Le(m.nickname)+U+(u?"（我）":"")+(A?" · "+A:"")+(p?" · 已出局":"")+(w?" · 队员":""),z=s&&yn(e).isHost&&m.bot,I='<i data-piece="'+cr(m.avatar).model+'"></i>',O=`<span class="seat-status">
        ${A?`<span class="seat-tag">${A}</span>`:""}
        ${S||w?'<span class="seat-mark" aria-hidden="true">'+he(S?"check":"people",14)+"</span>":""}
        ${g?.wounded&&A!=="受伤"?'<span class="wound" aria-label="受伤">伤</span>':""}
        ${z?'<span class="remove-mark">'+he("close",14)+"</span>":""}
      </span>
      <span class="seat-face">${I}</span>
      ${l?e2(a,m.id):""}
      <span class="seat-caption"><span class="seat-number" aria-hidden="true">${d+1}</span><b>${Le(m.nickname)}</b>${u?"<em>我</em>":""}</span>`,V=`seat ${g?.mark?"holder":""} ${R&&b?"selectable":""} ${g?.active?"acting":""} ${g?.incoming?.length?"has-incoming":""} ${g?.threatened?"threatened":""} ${E?"eligible":""} ${S||w?"picked":""} ${y?"out":""} ${_?"speaking":""} ${u?"mine":""} ${T?"candidate":""}`;return R||z||L?te(z?"removeBot":L?"guestInfo":"seat",O,V,C,v+` data-id="${m.id}"${b?' aria-pressed="'+S+'"':""} aria-label="${z?"移除":L?"查看棋子 ":l&&!t.mode?"查看":S?"取消选择":C?"队员已选满，":"选择"}${P}"`):`<div class="${V}" ${v} title="${P}${m.bot?" · 虚拟桌友":""}">${O}</div>`});return`<div class="scene-keys" data-board="${i.settings.gameType}" aria-label="玩家座位">${c.join("")}</div>`}function WS(e){let{room:t}=e,r=yn(e),n=(t.settings.undercoverCount===2?7:At[t.settings.gameType].min)-t.players.length,a=t.players.filter(s=>!s.ready).length;return r.isHost?ur(n>0?"还差 "+n+" 人可以开局":a?"还差 "+a+" 人准备":"全员就绪",t.settings.undercoverCount===2&&n>0?"双卧底至少需要 7 人。可以添加虚拟桌友。":t.players.some(s=>s.bot)?"点带 × 的名牌移除虚拟桌友。":t.players.length<t.capacity?"分享房间号，或添加虚拟桌友。":"",(t.players.length<t.capacity?Qr("addBot",he("plus",17)+"虚拟桌友","secondary"):"")+Qr("start","开始对局","primary",n>0||!!a)):ur("等待房主开局",r.ready?"已准备。":"准备好后请点「准备」。",Qr("ready",r.ready?"取消准备":"准备",r.ready?"secondary":"primary"))}function Uo(e,t){if(e.room.status==="waiting")return WS(e);if(e.room.game?.phase==="vote"&&!e.privateView?.voted&&["sending","checking"].includes(t.ballot)){let i=e.room.game;return ur(kc[t.ballot],"已投票 "+i.voteSubmittedCount+" / "+(i.aliveIds?.length||e.room.players.length),"","submitting")}let r=Rs(e);return r?HS(e,r):{avalon:VS,undercover:GS,cipher:Kg}[e.room.settings.gameType](e,t)}function s2(e,t,r=null){if(r)return`<section class="stage final-moment">
    ${df(e.room.game)}<div class="board-inner"></div>
    <div class="directive reveal"><div class="instruction" aria-live="polite"><h2 class="finding ${r.finding}">${r.title}</h2>
    <p>${Le(r.detail)} · ${Xc(e).winner}</p></div>
    <div class="actions">${te("results",r.label,"primary")}</div></div>
  </section>`;if(e.room.status==="settled")return ZS(e);let{room:i}=e,n=i.game,a=i.settings.gameType,s=!n,o=Uo(e,t),l=`<div class="invite"><small>${a==="cipher"?"房间号":i.settings.speechMode==="free"?"自由发言":i.settings.speechMode==="ordered"?"依次发言":"房间号"}</small>${te("copy",e.code+he("copy",18),"room-code",!1,'aria-label="复制房间号 '+e.code+'"')}${i.players.length<i.capacity?te("invite","邀请","invite-friends"):""}</div>`,c=i.players.find(x=>x.disconnected&&!x.bot&&x.id!==e.me&&(yn(e).isHost||x.isHost)),h=c?te("replacePrompt",Le(c.nickname)+" 已离线 · "+(s?"移出座位":"交给虚拟桌友")+he("right",14),"absent",!1,'data-id="'+c.id+'"'):"",d=a==="cipher"&&n?.events?.at(-1),f=a==="cipher"&&n?t2(n,e.me):"";return`<section class="stage ${n?"":"waiting"} ${n?.phase==="duel"?"showdown":""} ${o.buttons&&!o.buttons.startsWith("<div")?"new-turn":""}">
    ${h}
    ${n?df(n):l}${n?.duel?'<div class="scene-clock">'+Jg(n,e)+"</div>":""}${n?.duel?'<div class="deadline-line" aria-hidden="true"></div>':""}
    <div class="board-inner">${$S(e,t,o)}</div>
    ${f||(d?`<button class="radio-log" data-act="log">${he("history",15)} <span>${Le(d.text)}</span> ${he("right",14)}</button>`:"")}
    <div class="directive ${o.type==="result"?"reveal":""}">
      <div class="instruction" aria-live="polite"><h2${o.finding?' class="finding '+o.finding+'"':""}>${o.title}</h2>${t.early?"":Wg(i,o.type==="team"?t.players:null)}<p>${o.detail}</p></div>
      <div class="actions">${o.buttons||'<div class="pending"><i></i><i></i><i></i></div>'}</div>
    </div>
  </section>`}function o2(e,t){let r=e.room.settings.gameType,i=At[r],n=(a,s,o)=>te(a,he(s,18)+"<span>"+o+"</span>","tool labeled",!1,'aria-label="'+o+'" title="'+o+'"');return`<div class="parlor scene-room ${r}">
    <div class="world-stage" aria-hidden="true"></div>
    <header class="table-bar"><div>${xa("exit","back","离开房间")}<h1>${i.name}</h1>
      <span class="table-id">${te("copy",he("ticket",17)+e.code,"inline",!1,'title="复制房间号"')}</span></div>
      <nav>${te("camera",he("cube",18),"tool scene-camera",!1,'aria-label="固定视角" title="固定视角" aria-pressed="false"')}${Pc(t)}${r==="cipher"&&e.room.status==="playing"?n("notes","dossier","查验笔记"):""}${n("rules","book","玩法说明")}${n("log","history","本局记录")}${te("discussion",he("chat"),"tool mobile-chat",!1,'aria-label="查看聊天"')}</nav>
    </header>
    <main class="table-layout">
      <div class="play-surface"><div class="scenery" aria-hidden="true"></div><div id="game-area"></div></div>
      <aside class="sidebar">
        <div id="personal"></div>
        <button class="chat-shade" data-act="dismiss-chat" tabindex="-1" aria-label="回到牌桌"></button>
        <section class="conversation" aria-label="同桌聊天" tabindex="-1"><header><strong>${he("chat",18)} 同桌聊天</strong><small id="roster"></small>${xa("dismiss-chat","close","收起聊天")}</header>
          <button class="chat-context" type="button" data-act="dismiss-chat" hidden></button>
          <div id="messages" tabindex="0" role="log" aria-label="桌友消息"></div>
          <form id="talk"><input name="message" maxlength="100" placeholder="说点什么…" autocomplete="off" aria-label="聊天消息">
          <button aria-label="发送消息">${he("send",18)}</button></form>
        </section>
        <button class="chat-preview" data-act="discussion"></button>
      </aside>
    </main>
  </div>`}function jS(e,t){let r=e.room.players.find(i=>i.id===t.playerId);return r?`<div class="message">${br(r.avatar)}<div><small><em>${e.room.players.indexOf(r)+1}</em> ${Le(r.nickname)}${r.id===e.me?" · 我":r.bot?" · 虚拟桌友":""}</small><p>${Le(t.text)}</p></div></div>`:""}function l2(e,t,r,i){let{messages:n,room:{players:a}}=e,s=n.at(-1),o=s?.id||0,l=s?a.map(x=>x.id+(x.bot?"*":"")).join("/"):"";if(t.lastMessage===o&&t.roster===l)return;let c=o>(t.lastMessage||0),h=t.scrollHeight-t.scrollTop-t.clientHeight<65,d=t.scrollTop;t.innerHTML=s?n.map(x=>jS(e,x)).join(""):'<div class="silence">'+he("chat",30)+"<p>这里还很安静</p><small>消息仅本桌可见。</small></div>",t.scrollTop=h||c&&s.playerId===e.me?t.scrollHeight:d;let f=a.find(x=>x.id===s?.playerId);r.innerHTML=he("chat",17)+"<span>"+(f?a.indexOf(f)+1+" 号 "+Le(f.nickname)+"　"+Le(s.text):"同桌聊天")+"</span>"+he("right",16),t.lastMessage!==o&&r.classList.toggle("unread",c&&s.playerId!==e.me&&!i),t.lastMessage=o,t.roster=l}function Xc(e){let t=e.room.game,r=t.gameType==="avalon"?t.missionResults.map(i=>i.success?"win":"loss"):[];return{winner:yr[t.winner]+"胜利",trace:r,score:t.gameType==="avalon"?`任务 ${t.successCount} 成 ${t.failCount} 败`:t.gameType==="cipher"?`共 ${t.turn} 回合`:`共 ${t.round} 轮`}}function qS(e){return e.wordReveal?(e.lastVote?.eliminatedAlignment==="undercover"?"抓到卧底 · ":e.lastVote?.eliminatedAlignment==="civilian"?"未抓到卧底 · ":"")+"平民词「"+e.wordReveal.civilianWord+"」　卧底词「"+e.wordReveal.undercoverWord+"」":e.gameType!=="avalon"?e.winReason:e.failCount>=3?"三次远征失败，邪恶阵营获胜。":e.assassinationEarly?e.winner==="evil"?"刺客提前认出梅林，邪恶阵营获胜。":"刺客提前出手猜错了人，好人阵营获胜。":e.successCount>=3?e.winner==="evil"?"三次远征成功，刺客最终认出梅林，邪恶阵营翻盘。":"三次远征成功，刺客没能认出梅林。":e.winReason}function XS(e){if(!yn(e).isHost)return"<small>等待房主开始下一局</small>";let t=e.room.players.length,r=e.room.settings.gameType,i=Object.entries(At).filter(([s])=>s!==r).map(([,s])=>s);if(i.some(s=>t>=s.min&&t<=s.max))return te("switch",he("shuffle",16)+"换个游戏","inline");let n=Math.min(...i.map(s=>s.min)),a=Math.max(...i.map(s=>s.max));return'<small class="switch-limit">'+(t<n?"其他游戏至少需要 "+n+" 人。":"其他游戏最多支持 "+a+" 人。")+"可返回大厅调整人数。</small>"}function ZS(e){let t=e.room.game,{winner:r,score:i}=Xc(e),n=t.roleReveals.find(o=>o.playerId===e.me),a=n?(n.alignment===t.winner?"你赢了":"本局落败")+" · "+(n.role||yr[n.alignment]):"",s=qS(t);return`<section class="finish">
    <div class="laurels">
      <div class="verdict"><span class="genre">${i}</span><h2>${r}</h2><span class="personal">${Le(a)}</span></div>
    </div>
    <div class="epilogue"><p>${Le(s)}</p></div>
    ${Oc(t)}
    <small class="cast-tip">${t.gameType==="undercover"?"点玩家":"点角色"}查看回顾 ${he("right",14)}</small>
    <div class="cast" data-total="${t.roleReveals.length}">${t.roleReveals.map((o,l)=>{let c=e.room.players.find(f=>f.id===o.playerId),h=o.alignment===t.winner?'<i class="medal" aria-label="获胜">'+he("crown",14)+"</i>":"",d=c.id===e.me?"我":Le(c.nickname);return te("curtain",Xg(t.gameType,o,l,c.avatar)+h+"<b>"+d+"</b><small>"+Le(o.role||yr[o.alignment])+"</small>","cast-seat "+(o.alignment===t.winner?"won":"")+(c.id===e.me?" human":""),!1,`data-i="${l}" style="--rank:${l}" aria-label="查看${l+1}号 ${Le(c.nickname)} ${Le(o.role||yr[o.alignment])} ${h?"获胜 ":""}的个人回顾"`)}).join("")}</div>
    <div class="actions">${Qr("home","返回大厅","secondary")}${yn(e).isHost?Qr("rematch",he("replay",17)+"再来一局"):""}</div>
    ${XS(e)}
  </section>`}function c2(e,t){let r=e.room.game,i=e.room.players.findIndex(o=>o.id===t);if(i<0||!r||e.room.status!=="playing")return"";let n=e.room.players[i],a=[];if(e.room.settings.gameType==="avalon")r.captainId===t&&a.push("本轮队长"),r.selectedIds?.includes(t)&&a.push("本轮队员");else if(r.currentSpeakerId===t&&a.push("发言中"),r.aliveIds&&!r.aliveIds.includes(t)){let o=r.eliminated?.find(l=>l.playerId===t);a.push(o?"第 "+o.round+" 轮出局 · "+yr[o.alignment]:"已出局")}a.length||a.push("在场");let s=e.messages.filter(o=>o.playerId===t).at(-1);return`<div class="sheet public-guest ${e.room.settings.gameType}">
    <div class="minor-heading">${he("people",15)} 公开棋子 · ${i+1} 号</div>
    <div class="guest-object">${Mr(cr(n.avatar).model,"spin",-.33)}</div>
    <h2 id="dialog-title">${Le(n.nickname)}</h2>
    <p>${a.join(" · ")}${n.bot?" · 虚拟桌友":""}</p>
    ${s?`<blockquote>“${Le(s.text)}”</blockquote>`:""}
    ${te("close","回到桌面","secondary")}</div>`}var dt,Is=!0,bn="lobby",Ma,u2=!1,d2={lobby:[293.66,440,587.33],avalon:[196,293.66,392,493.88,587.33],undercover:[220,329.63,440,523.25,659.26],cipher:[164.81,246.94,329.63,392,493.88]},h2={select:[1,2],open:[0,1,2],phase:[1,3],duel:[2,0,2,0],done:[0,1,2,3,4],send:[3],cancel:[2,0],crest:[1,3,4],dim:[1,0],rescue:[4,2,3]};function Mn(e,t,r,i,n,a="sine",s=.009){let o=dt.createOscillator(),l=dt.createGain();o.type=a,o.frequency.setValueAtTime(e,t),l.gain.setValueAtTime(1e-5,t),l.gain.exponentialRampToValueAtTime(i,t+s),l.gain.exponentialRampToValueAtTime(1e-5,t+r),o.connect(l).connect(n),o.start(t),o.stop(t+r+.05)}var Zc;function YS(e){if(!dt||!["open","select","duel","done","rescue","crest","dim"].includes(e))return;if(!Zc){Zc=dt.createBuffer(1,Math.ceil(dt.sampleRate*.32),dt.sampleRate);let o=Zc.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1}let t=e==="open",r=dt.createBufferSource(),i=dt.createBiquadFilter(),n=dt.createGain(),a=dt.currentTime;r.buffer=Zc,i.type="bandpass",i.Q.value=.84,i.frequency.setValueAtTime(t?730:1680,a),i.frequency.exponentialRampToValueAtTime(t?4200:320,a+(t?.14:.06)),n.gain.setValueAtTime(1e-4,a),n.gain.exponentialRampToValueAtTime(t?.035:.018,a+(t?.055:.006)),n.gain.exponentialRampToValueAtTime(1e-4,a+(t?.25:.115)),r.connect(i).connect(n).connect(dt.destination),r.start(a),r.stop(a+.31);let s=e==="dim"?.79:e==="duel"?.65:1;Mn(340*s,a+.025,.12,.014,dt.destination,"triangle",.002),Mn(207*s,a+.05,.16,.019,dt.destination,"sine",.002)}function _f(){if(!Ma)return;let{bus:e,room:t,loop:r,clock:i}=Ma;Ma=null,clearInterval(i);let n=dt.currentTime;e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(1e-5,n,.055),t.stop(n+.24),r.stop(n+.24),setTimeout(()=>e.disconnect(),500)}function KS(){if(!dt||Is||document.hidden||Ma||bn==="lobby")return;let e=dt.createGain(),t=dt.currentTime;e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(.6,t+1),e.connect(dt.destination);let r=d2[bn],i=dt.createBuffer(1,2*dt.sampleRate,dt.sampleRate),n=i.getChannelData(0),a=0;for(let d=0;d<n.length;d++)a=.985*a+.015*(Math.random()*2-1),n[d]=(bn==="cipher"?a+.13*(Math.random()-.5):a)*.085;let s=dt.createBufferSource();s.buffer=i,s.loop=!0,s.connect(e),s.start();let o=dt.createOscillator(),l=dt.createGain();o.frequency.value=r[0]/2,l.gain.value=.011,o.connect(l).connect(e),o.start();let c=0;function h(){let d=dt.currentTime,f=r[[0,1,3,1,2,4][c++%6]];Mn(f,d,5,.013,e,"sine",1),Mn(f*1.5,d+.18,4,.008,e,"sine",.6),bn==="undercover"&&Mn(f*2,d+1.1,2.8,.009,e,"sine",.18)}h(),Ma={room:s,loop:o,bus:e,clock:setInterval(h,4800)}}function Yc(){if(!(Is||document.hidden))try{if(!dt&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;dt||=new AudioContext,dt.state==="suspended"&&dt.resume().catch(()=>{}),KS()}catch{}}function yf(e){Is=!e,u2||(u2=!0,document.addEventListener("visibilitychange",()=>{document.hidden?(_f(),dt?.suspend().catch(()=>{})):dt&&Yc()}),document.addEventListener("pointerdown",()=>{(!dt||dt.state==="suspended")&&Yc()},{passive:!0})),Is&&(_f(),dt?.suspend().catch(()=>{}))}function ko(e){bn!==e&&_f(),bn=e,document.body.dataset.world=e,dt&&Yc()}function f2(){if(!dt||Is||document.hidden||bn!=="cipher"||!Ma)return;let e=dt.currentTime;for(let t of[48,63,81,104])Mn(t,e+Math.random()*.09,1.46,.043,Ma.bus,"sine",.09)}function Nt(e="select"){if(Is||document.hidden||(Yc(),!dt))return;let t=d2[bn],r=dt.currentTime;if(e==="step"||e==="land"){let i=e==="step";Mn(t[i?0:2]*1.2,r,i?.18:.32,i?.03:.015,dt.destination,"sine");return}YS(e);for(let[i,n]of(h2[e]||h2.select).entries()){let a=t[n%t.length]*(e==="duel"?.5:1.4),s=r+i*(e==="done"?.105:.063);Mn(a,s,.58,.035,dt.destination,bn==="avalon"?"triangle":"sine"),Mn(a*2,s,.23,.006,dt.destination)}}function p2(e){let t=e.getContext("2d"),r=matchMedia("(prefers-reduced-motion: reduce)"),i=Sc(),n,a=[],s=0,o=0;function l(){e.width=innerWidth,e.height=innerHeight,n=Array.from({length:Math.min(80,Math.ceil(innerWidth/17))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,t:Math.random()*8,v:Math.random()+.3})),d()}function c(f){if(s=0,document.hidden||r.matches||(s=requestAnimationFrame(c),o&&f-o<(a.length?24:40)))return;let x=Math.min(o?(f-o)/1e3:.016,.12),v=i.advance(f);o=f,t.clearRect(0,0,innerWidth,innerHeight);let m=document.body.dataset.world,g=m==="cipher";t.fillStyle=m==="undercover"?"#93ffef":m==="avalon"?"#ffbb55":"#ffda87";for(let u of n){if(g){if(u.y+=x*200*u.v,u.y>innerHeight&&(u.y-=innerHeight),u.y>=.54*innerHeight)continue;t.globalAlpha=(.07+.05*u.v)*Ti(Math.min(u.y,.54*innerHeight-u.y),30),t.fillRect(u.x,u.y,.8,8*u.v);continue}u.y-=x*u.v*(m==="avalon"?15:8),u.x+=x*Math.sin(v*6e-4+u.t)*7,u.y<0&&(u.y+=innerHeight),t.globalAlpha=(.21+.18*Math.sin(u.t+v*.001*u.v))*Ti(Math.min(u.y,innerHeight-u.y),27),t.fillRect(u.x,u.y,1.3*u.v,(m==="avalon"?2.2:1.3)*u.v)}a=a.filter(u=>u.life>0);for(let u of a)u.x+=u.vx*x,u.y+=u.vy*x,u.vy+=250*x,u.life-=x,t.globalAlpha=Math.max(0,u.life),t.fillStyle=u.color,t.fillRect(u.x,u.y,u.r,u.r)}function h(){document.hidden||r.matches||s||(s=requestAnimationFrame(c))}function d(){cancelAnimationFrame(s),s=o=0,i.pause(),a=[],t.clearRect(0,0,innerWidth,innerHeight),h()}return document.addEventListener("pointerdown",h,{passive:!0}),document.addEventListener("keydown",h),window.addEventListener("focus",h),window.addEventListener("resize",l),document.addEventListener("visibilitychange",d),r.addEventListener?.("change",d),l(),(f,x,v=16)=>{if(!(document.hidden||r.matches)){h(),a.length>144&&(a=a.slice(-144));for(let m=0;m<v;m++){let g=Math.random()*2*Math.PI,u=(30+Math.random()*110)*(v>30?2:1);a.push({x:f,y:x,vx:Math.cos(g)*u,vy:Math.sin(g)*u-80,life:.5+Math.random()*.45,r:1+Math.random()*2.5,color:["#ffe7a6","#d7f4dc","#eba759"][m%3]})}}}}var bf=[["勒索信","Blackmail","换牌","选自己以外的两名在场玩家，各取一张底牌对调，保留原有的明暗状态。重新判断阵营，集齐两张首领牌者立即独赢。"],["咖啡","Coffee","顺序","在别人的回合使用。该回合结束后由你接手，再从你这里按当前方向继续。"],["除颤器","Defibrillator","救援","让已经出局的普通角色重返桌面。首领出局时对局已结束。"],["证物袋","Evidence Bag","转交","选一张别人手中的装备，交给另一位桌友，不能交给自己。超出上限时由接收人先弃到上限，不能先用一张来免弃。"],["闪光弹","Flashbang","洗牌","选一位玩家，由这位玩家混排自己的三张底牌并重新摆放。旧位置的查验笔记不再可靠。"],["警犬组","K-9 Unit","枪牌","让一个持有枪牌的席位交回该标记。"],["金属探测器","Metal Detector","调查","按顺序分别调查每个持有枪牌的席位，各查一张暗牌。"],["栽赃证据","Planted Evidence","变节","指定一人，也可以选自己。此人所有普通底牌的阵营反向解读，持续至终局，首领牌不变。"],["测谎仪","Polygraph","调查","你先逐张私查对方的全部暗牌，然后对方同样查看你的全部暗牌。"],["审查报告","Report Audit","公开","每个还有暗牌的玩家各自选一张公开。此牌见于第一、二版。"],["禁制令","Restraining Order","开枪","有人开枪时使用。持枪者必须改指另一名合法目标，并继续执行开枪行动。只剩两人时无法改指。"],["烟雾弹","Smoke Grenade","顺序","反转之后的轮转方向。"],["监控摄像机","Surveillance Camera","调查","有人完成调查时立即使用，公开刚被查过的那张底牌。"],["电击器","Taser","枪牌","限自己回合且没有枪牌时。把别人的枪牌移到自己面前，本回合不能开枪。"],["吐真剂","Truth Serum","公开","指定一位玩家，由那位玩家自己选一张暗牌公开。"],["窃听器","Wiretap","调查","选两名不同玩家，各自查验一张暗牌，结果只有你知道。"]],g2=[["逸马 · 2016 中文玩法","https://gameurlife.pixnet.net/blog/posts/10326772276"],["2Plus · 中文版配件","https://2plus.com.tw/product/q096-good-cop-bad-cop/"],["发行方 · 逐牌检索","https://pullthepingames.com/CardSearch?Game=GoodCopBadCop"],["设计者 · 版本差异","https://forum.boardgamearena.com/viewtopic.php?p=145544"]];function v2(e){return"https://pullthepingames.com/CardSearch/ComponentDetails?id=GoodCopBadCop_"+e.replace(/[^A-Za-z0-9]/g,"")}var Mf={"Report Audit":"第三、四版基础套牌没有这张装备。","Surveillance Camera":"第四版变为持续回查。这里按早期版本，只公开这一次调查的牌。","Truth Serum":"第四版改为由出牌者挑选具体牌位。早期版由被指定的玩家选牌。"},JS=["勒索 交換 換牌","咖啡 順序 插隊","心臟除顫器 心脏除颤器 復活 复活","證物袋 移交 轉交","閃光彈 混洗","警犬 警犬隊 警犬組 收槍","金屬探測器 調查","栽贓證據 倒戈 變節","測謊儀 調查","審查報告 審核報告 公開","禁制令 轉向","煙霧彈 反轉 換方向","監視器 監控攝像機 监视器 監控鏡頭 攝影機 监控摄像头 調查 公開","電擊器 電擊槍 轉移","吐真劑 自白劑 自白剂 公開","竊聽器 調查"],m2=e=>e.normalize("NFKC").toLowerCase().replace(/[\s·-]/g,"");function x2(e){let t=m2(e);return bf.filter((r,i)=>m2([...r,JS[i]].join(" ")).includes(t))}function Sf(e){return{turn:1,actor:0,direction:1,coffee:null,count:e,players:Array.from({length:e},(t,r)=>({name:r+1+" 号",status:"active",to:null,up:[!1,!1,!1]}))}}var Kc=e=>Math.ceil(e.count/2)-e.players.filter(t=>t.to!==null).length,ei=e=>e?.status!=="out";function y2(e,t,r,i){let n=JSON.parse(JSON.stringify(e)),a=n.players[r];if(!a)return e;let s=Number(i);switch(t){case"name":if(!String(i).trim())return e;a.name=Array.from(String(i).trim()).slice(0,10).join("");break;case"face":if(![0,1,2].includes(s))return e;a.up[s]=!a.up[s];break;case"to":if(s===-1)a.to=null;else if(ei(a)&&n.players[s]&&ei(n.players[s])&&s!==r&&(Kc(n)>0||a.to!==null))a.to=s;else return e;break;case"state":if(!["out","hurt","active"].includes(i))return e;a.status=i,ei(a)&&!ei(n.players[n.actor])&&(n.actor=r),ei(a)||(n.coffee===r&&(n.coffee=null),a.to=null,n.players.forEach(o=>{o.to===r&&(o.to=null)}),n.actor===r&&(n.actor=_2(n),n.coffee=null));break;case"reverse":n.direction*=-1;break;case"coffee":if(!ei(a)||r===n.actor)return e;n.coffee=n.coffee===r?null:r;break;case"give":if(!ei(a))return e;n.actor=r,n.coffee=null;break;case"next":n.actor=_2(n),n.coffee=null,n.turn++;break;default:return e}return n}function _2(e){if(e.coffee!=null&&ei(e.players[e.coffee]))return e.coffee;for(let t=1;t<=e.count;t++){let r=(e.actor+e.direction*t+e.count)%e.count;if(ei(e.players[r]))return r}return e.actor}function wf(e,t){let r=e.players[e.actor];return`<div class="parlor cipher manual">
    <header class="table-bar"><div>${xa("exitManual","back","返回开桌")}<h1>无间风云</h1><span class="physical-tag">实体桌</span></div>
      <nav>${te("library",he("book",17)+"装备速查","inline")}</nav></header>
    <main class="surface-cloth">
      <div class="manual-info"><strong>第 ${e.turn} 回合</strong><span>枪牌余 ${Kc(e)} / ${Math.ceil(e.count/2)}</span>
        ${te("pf-reverse",he("replay",16)+(e.direction===1?"顺时针":"逆时针"),"inline")}</div>
      <h2>${ei(r)?"轮到 "+Le(r.name):"等待调整座位"}</h2>
      <p>${e.coffee!=null?"咖啡 · 下一位 "+Le(e.players[e.coffee].name):"用实体牌发牌，点座位记录公开信息。"}</p>
      <div class="manual-cast">${e.players.map((i,n)=>te("pf-edit",`
        <span class="manual-avatar">${Mr("guest"+n,"seat",-.15,i.status==="out"?"quiet":e.actor===n?"signal":"idle")}${i.name===n+1+" 号"?"":"<i>"+(n+1)+"</i>"}</span><b>${Le(i.name)}</b><span class="strips">${i.up.map((a,s)=>`<i class="${a?"open":""}">${a?"明":"ABC"[s]}</i>`).join("")}</span>
        <small>${i.status==="out"?"出局":i.status==="hurt"?"受伤":"在场"}${i.to!==null?" · → "+(i.to+1)+" 号":""}</small>`,"manual-seat "+(n===e.actor?"current ":"")+(i.status==="out"?"out":""),!1,`data-i="${n}"`)).join("")}
      </div>
      <div class="actions">${te("pf-undo",he("back",16)+"撤销","secondary",!t)}
        ${te("pf-next","下一位"+he("arrow",17),"primary",!e.players.some(ei))}</div>
      ${te("pf-reset","重新摆桌","inline")}
    </main></div>`}function Tf(e,t){let r=e.players[t];return`<div class="sheet cipher">
    <div class="minor-heading">实体桌 · ${t+1} 号位</div><h2 id="dialog-title">公开标记</h2>
    <form id="seat-name"><input class="field" name="nickname" value="${Le(r.name)}" maxlength="10" aria-label="席位称呼" required><button type="submit" class="secondary">改名</button></form>
    <p class="row-title">状态</p><div class="manual-row">${["在场","受伤","出局"].map((i,n)=>{let a=["active","hurt","out"][n];return te("pf-state",i,r.status===a?"chosen":"",!1,`data-value="${a}" aria-pressed="${r.status===a}"`)}).join("")}</div>
    <p class="row-title">已公开的底牌</p><div class="manual-row">${r.up.map((i,n)=>te("pf-face","ABC"[n]+(i?" · 明":" · 暗"),i?"chosen":"",!1,`data-value="${n}" aria-pressed="${i}"`)).join("")}</div>
    ${ei(r)?`<p class="row-title">枪牌指向 · 剩余 ${Kc(e)}</p><div class="manual-row">${e.players.map((i,n)=>n===t||!ei(i)?"":te("pf-to",Le(i.name),r.to===n?"chosen":"",r.to===null&&!Kc(e),`data-value="${n}" aria-pressed="${r.to===n}"`)).join("")}${r.to!=null?te("pf-to","归还","",!1,'data-value="-1"'):""}</div>
    ${e.actor!==t?te("pf-coffee",e.coffee===t?"取消咖啡标记":"咖啡 · 下回合接手","secondary"):""}
    ${te("pf-give","设为当前行动者","secondary",e.actor===t)}`:""}
    ${te("close","完成","primary")}</div>`}function b2(){return`<div class="sheet library cipher">
    <div class="minor-heading">Good Cop Bad Cop · 实体桌参考</div>
    <h2 id="dialog-title">装备速查</h2>
    <p>早期基础版 16 张，按手中卡面和人数标识使用。雾港联机也有 16 种，牌表和时机不同。</p>
    <div class="catalog-filter"><input id="find-item" class="field" type="search" placeholder="搜牌名、用途或效果" autocomplete="off" aria-label="搜索实体装备">
    <div class="lookup-meta"><span>点牌名看用法</span><output id="match-count" for="find-item">16 / 16</output></div></div>
    <div class="equipment-index">${bf.map(([e,t,r,i])=>`
      <details data-item="${Le(t)}"><summary><strong>${e}</strong><small>${t}</small><span>${r}</span>${he("down",15)}</summary>
        <p>${i}</p>
        ${Mf[t]?'<p class="edition-note">'+Mf[t]+"</p>":""}
        <a class="issuer" href="${v2(t)}" target="_blank" rel="noreferrer noopener">查阅发行方说明 ${he("right",14)}</a></details>`).join("")}
      <p class="no-hits" hidden>基础清单未找到匹配项，请核对版本或尝试英文名。</p>
    </div>
    <footer>资料来源 ${g2.map(([e,t])=>`<a href="${t}" target="_blank" rel="noreferrer noopener">${e}</a>`).join("")}</footer></div>`}function M2({canOpen:e,reveal:t,conceal:r,target:i=document,windowTarget:n=window}){let a=null,s=null,o=l=>{if(!a||l?.pointerId!=null&&a.pointer!==l.pointerId)return;let c=a;a=null,clearTimeout(c.delay),c.button.classList.remove("peeking"),c.open&&(s=c.button,r())};i.addEventListener("pointerdown",l=>{if(s=null,a){o();return}let c=l.target.closest("button.private-action");if(!c||!l.isPrimary||l.button!==0||c.disabled)return;let h=e();if(!h)return;let d={button:c,deal:h,pointer:l.pointerId,x:l.clientX,y:l.clientY,open:!1};a=d,c.classList.add("peeking"),d.delay=setTimeout(()=>{if(a!==d||!c.isConnected||e()!==h)return o();d.open=!0,t()},420)},!0),i.addEventListener("pointermove",l=>{a?.pointer===l.pointerId&&!a.open&&Math.hypot(l.clientX-a.x,l.clientY-a.y)>9&&o()},{capture:!0,passive:!0});for(let l of["pointerup","pointercancel"])i.addEventListener(l,o,!0);return i.addEventListener("visibilitychange",()=>{i.hidden&&o()}),n.addEventListener("pagehide",()=>o()),n.addEventListener("blur",()=>o()),i.documentElement.addEventListener("pointerleave",o),i.addEventListener("contextmenu",l=>{(a||l.target.closest("button.private-action"))&&l.preventDefault()}),i.addEventListener("click",l=>{s&&l.detail!==0&&(l.preventDefault(),l.stopImmediatePropagation()),s=null},!0),o}function S2({hide:e,hasDraft:t=()=>!1,timeout:r=3e4,target:i=document,win:n=window,channelFactory:a=s=>new BroadcastChannel(s)}){let s,o=!1,l=0,c=0,h=()=>{!o&&!t()||(d(),e())};function d(){o=!1,clearTimeout(l),l=0}function f(){clearTimeout(l),o&&(l=setTimeout(h,r))}function x(){if(i.hidden)return;let m=Date.now();if(!(m-c<280)){c=m;try{s?.postMessage("focus")}catch{}}}function v(){if(!s){try{s=a("roundtable-cover"),s.onmessage=m=>{m.data==="focus"&&h()}}catch{}x()}}return i.addEventListener("visibilitychange",()=>{i.hidden?h():x()}),i.addEventListener("pointerdown",()=>{f(),x()},{capture:!0,passive:!0}),i.addEventListener("keydown",()=>{f(),x()},!0),i.addEventListener("scroll",f,{capture:!0,passive:!0}),n.addEventListener("blur",h),n.addEventListener("focus",x),n.addEventListener("pagehide",()=>{h(),s?.close(),s=null}),n.addEventListener("pageshow",v),v(),{arm(){o||(o=!0,i.hidden?h():f())},disarm:d}}var QS=["任务卷轴","成功水晶","失败水晶","同意票","反对票","指向标记","装备箱","王冠","票箱","发言灯"],ew=["卷轴上的数字是这一轮需要的远征人数。","远征成功，桌上留下一枚青色水晶。","远征失败，桌上留下一枚红色水晶。","支持队长提出的队伍。同意票过半才通过。","不同意队伍时投出。票数平分也不会通过。","只记录公开指向。还没有提交的目标不会被别人看见。","雾港中每人保留一件装备。","终局揭晓胜负，点击任何角色可看个人回顾。","在卧底局中选出怀疑的对象，最高票并列则重投。","轮到你时，给出一句不直接说出词语的描述。"],Ps=[{label:"棋子",theme:"avalon",items:Mi.map((e,t)=>["guest"+t,e,"棋子跟随头像，不透露你的身份。"])},{label:"王庭",theme:"avalon",items:Object.values(si).map(e=>[e.key,e.name,e.goal])},{label:"面具",theme:"undercover",items:ha.map(([e],t)=>["mask"+t,e+"面具","三款游戏通用的玩家外观，与身份无关。"])},{label:"雾港",theme:"cipher",items:[["chief","探长","忠警首领。找出主谋，争取同伴信任。"],["boss","主谋","黑警首领。隐藏身份，找出探长。"],["officer","忠警","查出主谋，保护探长。"],["insider","黑警","保护主谋，让探长出局。"],["double","双面人","同时持有两张首领牌的玩家独自获胜。"]]},{label:"装备",theme:"cipher",items:Ss.map(({id:e,title:t,when:r,effect:i})=>[e,t,r+" · "+i])},{label:"任务",theme:"avalon",items:Io.map((e,t)=>[e,QS[t],ew[t]])}];function tw(e,t,r,i){let n=si[r];if(n)return{caption:n.signature,art:`<div class="folio-painting">${pf(n,i+"原画")}</div>
      <div class="binding">${mf(n)}</div>`};if(e===0||e===2||e===3){let a=e===0?br(t):e===2?qg(t):Ls("cipher",{roleKey:r});return{caption:e===0?s0[t]:e===2?ha[t][1]:Hi[r][1],art:`<div class="folio-plate" role="img" aria-label="${i}原画">${a}</div>
        <div class="binding">${he("star",21)}</div>`}}return null}function w2(e,t,r,i,n=!0){let a=Ps[e],s=a.items,[o,l,c]=s[t],h=us(e,t),d=si[o],f=tw(e,t,o,l),x=!!f&&n,v=(m,g,u,y)=>te("pickModel",u,y,!1,'data-i="'+m+'" aria-label="'+g+'"');return`<div class="collection chapter-${e} ${a.theme} ${f?"royal-archive":""} ${x?"compare":""}" data-token="${o}">
    <div class="cab-title">${he("pawn",20)}模型馆 <small>${Ps.reduce((m,g)=>m+g.items.length,0)} 件</small></div>
    <div class="cab-sections">${Ps.map(({label:m},g)=>te("section",m,"",!1,'data-i="'+g+'" aria-pressed="'+(g===e)+'"')).join("")}</div>
    ${f?`<div class="pair-mode">
      ${te("compare","立体与原画","",!1,'data-i="1" aria-pressed="'+x+'"')}
      ${te("compare","只看棋子","",!1,'data-i="0" aria-pressed="'+!x+'"')}</div>`:""}
    <div class="turntable">
      ${v((t+s.length-1)%s.length,"上一件",he("back",18),"tool prev")}
      <div class="orb"></div>
      ${x?f.art:""}
      <div class="folio-figure">${Mr(o,"spin")}</div>
      ${v((t+1)%s.length,"下一件",he("arrow",18),"tool next")}
    </div>
    <div class="cab-heading" aria-live="polite" aria-atomic="true">${d?`<span class="royal-team ${d.side}">${d.side==="good"?"好人":"邪恶"}</span>`:""}<h2 id="dialog-title">${l}</h2><small>${t+1} / ${s.length}</small></div>
    <p>${f?`<strong>${f.caption}</strong> <span>${c}</span>`:c}</p>
    <div class="cab-controls">
      ${i?"":te("spinPiece",he("pivot",18)+"<span>自动旋转</span>","inline",!1,'aria-pressed="false"')}
      ${te("homePiece",he("replay",17)+"回正","inline")}
      ${h>=0?te("adopt",h===r?"已选用":"选作头像和棋子","inline adopt",h===r,'data-i="'+h+'"'):""}
    </div>
    <div class="drawers" aria-label="选择模型">${s.map(([m,g],u)=>te("pickModel",'<img src="./art/pieces/'+m+'.webp" alt="">'+(f?"<span>"+(e===2?ha[u][0]:g)+"</span>":""),"model-chip",!1,'aria-label="'+g+'" title="'+g+'" data-i="'+u+'" aria-pressed="'+(u===t)+'"')).join("")}</div>
    <small class="cab-help">${x?"左侧原画 · 右侧可拖动旋转":"拖动模型旋转 · 左右切换"}</small>
  </div>`}function T2(e,t,r){let i=e?.game,n=i?.roleReveals?.[r];if(e?.status!=="settled"||!n)return"";let a=n.playerId,s=e.players.find(_=>_.id===a),o=e.settings.gameType,l=n.role||yr[n.alignment],c=i.winner===n.alignment,h=[],d="";if(o==="avalon"){let _=i.voteResults.filter(S=>S.teamIds.includes(a)),M=_.filter(S=>S.approved).length;i.voteResults.length&&h.push(_.length?"曾在 "+_.length+" 次提名中入选，其中 "+M+" 次通过。":"这局没有入选过参与投票的队伍。");let b=i.voteResults.flatMap(S=>S.choices||[]).filter(S=>S.playerId===a);b.length?h.push("公开投票中，同意 "+b.filter(S=>S.approved).length+" 次，反对 "+b.filter(S=>!S.approved).length+" 次。"):i.voteResults.length&&h.push("本局采用隐藏投票，只公布总票数。"),i.voteResults.length||h.push("本局在首次投票前结束。")}else if(o==="undercover"){let _=n.alignment==="undercover"?i.wordReveal.undercoverWord:i.wordReveal.civilianWord,M=i.eliminated.find(S=>S.playerId===a),b=i.voteResults.reduce((S,E)=>S+(E.tally.find(w=>w.playerId===a)?.count||0),0);h.push("暗号「"+_+"」 · "+(M?"第 "+M.round+" 轮出局":"留在了最后")+"。"),h.push("全局收到 "+b+" 票，含平票后的重投。")}else{d='<div class="file-row">'+i.seats.find(b=>b.id===a).face.map((b,S)=>ba(b,S,!0)).join("")+"</div>";let M=i.events.filter(b=>b.by===a||b.target===a).slice(-3);for(let b of M)h.push("第 "+b.turn+" 回合 · "+b.text);M.length||h.push("本局没有相关的公开行动记录。")}let f=t.filter(_=>_.playerId===a).at(-1),x=i.roleReveals.length,v=(_,M,b)=>te("curtain",he(b,19),"tool",!1,'aria-label="'+M+'" data-i="'+(r+_+x)%x+'"'),m=o==="avalon",g=m&&n.alignment==="evil",u=o==="undercover"?"":yr[n.alignment]+"阵营",y=m?u:`${r+1} 号 · ${Le(s.nickname)}${u?" · "+u:""}`,p=`<div class="turn-page">${v(-1,"上一位","back")}
    ${m?`<b>${Le(s.nickname)}</b>`:""}<span>${r+1} / ${x}</span>
    ${v(1,"下一位","arrow")}</div>`;return o==="undercover"?`<div class="sheet recap undercover word-recap">
      <div class="recap-person">${br(s.avatar)}<div><small>${y}</small><h2 id="dialog-title">${Le(l)} · ${c?"获胜":"落败"}</h2></div></div>
      <div class="role-copy">${h.map(_=>"<p>"+Le(_)+"</p>").join("")}${f?"<blockquote>“"+Le(f.text)+"”</blockquote>":""}</div>
      ${p}${te("close","回到结算","secondary")}
    </div>`:`<div class="sheet secret faceup recap ${o} ${c?"winner":""}${g?" enemy":""}" data-seat="${r}">
    <div class="role-window">
      ${gf(o,n,r)}<div class="role-overlay"></div><span class="foil"></span>
      <span class="confidential">${he(c?"crown":"book",15)}${c?"获胜":"个人回顾"}</span>
      <div class="role-live"><span class="affiliation">${y}</span>
        <h2 id="dialog-title">${Le(l)}</h2></div>
    </div>
    ${m?p:""}
    <div class="role-copy">${d}${h.map(_=>"<p>"+Le(_)+"</p>").join("")}
      ${f?"<blockquote>“"+Le(f.text)+"”</blockquote>":""}</div>
    ${m?"":p}
    ${te("close","回到结算","secondary")}
  </div>`}function Ds(e){let t=e?.game;if(!t||e.status!=="playing")return null;let r=e.settings.gameType;if(r==="avalon"){let n=Array.from({length:5},(a,s)=>{let o=t.missionResults[s];return o?o.success?"win":"loss":t.round===s+1?"active":"dark"});return{id:r,beads:n,caption:"远征记录 · 青灯成功，红灯失败，金灯是本轮。"}}if(r==="undercover"){let n=e.players.map(a=>t.aliveIds.includes(a.id)?t.phase==="speaking"&&t.currentSpeakerId===a.id?"active":"win":"dark");return{id:r,beads:n,caption:"每盏灯代表一个座位。金灯正在发言，暗灯已出局。"}}let i=Array.from({length:t.capacity},(n,a)=>a<t.supply?"active":"dark");return{id:r,beads:i,caption:"亮灯表示公池里剩余的枪牌。"}}function E2(e,t,r){let i=t.length,n=Math.min(.335,1.38/Math.max(i-1,1));e.save();for(let a=0;a<i;a++){let s=(a-(i-1)/2)*n,o=320+199*Math.sin(s),l=346+77*Math.cos(s),c=t[a],h={active:"#ffe19a",dark:"#2f2735",win:"#77ffdc",loss:"#ff5e54"}[c],d=c==="active";if(c!=="dark"){let x=d?31+5*Math.sin(r*2.1):22,v=e.createRadialGradient(o,l,0,o,l,x);v.addColorStop(0,h+"ee"),v.addColorStop(1,h+"00"),e.fillStyle=v,e.fillRect(o-x,l-x,x*2,x*2)}e.save(),e.translate(o,l),e.rotate(Math.PI*.25),e.fillStyle="#160e17",e.fillRect(-12,-12,24,24),e.lineWidth=1.5,e.strokeStyle=c==="dark"?"#998478":"#ffebbd",e.strokeRect(-12,-12,24,24),e.fillStyle=h;let f=d?9:7;e.fillRect(-f,-f,f*2,f*2),e.restore()}e.restore()}function Ef(e,t,r,i){e.beginPath(),e.arc(t,r,i,0,lt)}function Sn(e,t,r,i,n,a=.7){let s=e.createRadialGradient(t,r,0,t,r,i);s.addColorStop(0,n),s.addColorStop(.38,n+"80"),s.addColorStop(1,n+"00"),e.globalAlpha=a,e.fillStyle=s,e.fillRect(t-i,r-i,i*2,i*2),e.globalAlpha=1}function Af(e,t,r,i,n){e.fillStyle=n,e.beginPath(),e.moveTo(t,r-i),e.lineTo(t+i*.19,r-i*.17),e.lineTo(t+i*.83,r),e.lineTo(t+i*.18,r+i*.17),e.lineTo(t,r+i),e.lineTo(t-i*.17,r+i*.18),e.lineTo(t-i*.87,r),e.lineTo(t-i*.17,r-i*.15),e.closePath(),e.fill()}function C2(e,t){let r=Wn[t],{light:i,sky:n}=r,a=t==="avalon",s=t==="undercover",o=a?244:s?383:276,l=a?147:s?145:168,c=a?90:s?96:121;e.save(),Sn(e,nr/2,255,292,n,.38),Sn(e,o,l,183,n,.68),e.globalAlpha=1;let h=e.createLinearGradient(0,l-c,0,l+c);if(h.addColorStop(0,s?"#fff7dd":a?"#ffe690":"#ffb585"),h.addColorStop(.42,i),h.addColorStop(1,n),Ef(e,o,l,c),e.fillStyle=h,e.fill(),e.save(),e.clip(),a){Ef(e,o+14,l-11,c*.92);let f=e.createRadialGradient(o+14,l-16,0,o+10,l-8,c);f.addColorStop(0,"#2a2333"),f.addColorStop(.8,"#603326"),f.addColorStop(1,"#ba6d32"),e.fillStyle=f,e.fill()}else if(s){let f=Bn(385);for(let x=0;x<19;x++)e.fillStyle=x%2===0?"#1e9fa31a":"#fdf5c143",Ef(e,o+(f()-.5)*182,l+(f()-.5)*180,2+f()*27),e.fill()}else{e.fillStyle="#9d233568";for(let f=0;f<17;f++)e.fillRect(o-c,l-42+f*10,2*c,1+f*.38)}e.restore();for(let f=0;f<3;f++){e.beginPath();let x=c+9+f*(f===1?7:19);e.arc(o,l,x,-Math.PI*.99,-Math.PI*.08),e.strokeStyle=i+(f===0?"ca":"80"),e.setLineDash(f===2?[2,7]:[]),e.lineWidth=f===2?2:1,e.stroke()}e.setLineDash([]);let d=Bn(781);for(let f=0;f<68;f++){let x=d()*lt,v=136+d()*127,m=320+v*Math.cos(x),g=246+v*Math.sin(x)*.83;e.globalAlpha=.37+d()*.6,Af(e,m,g,f%9===0?6:d()*2.4,i)}e.globalAlpha=1,e.strokeStyle=i+"61",e.beginPath(),e.ellipse(320,373,260,95,0,0,lt),e.stroke(),e.setLineDash([4,9]),e.beginPath(),e.ellipse(320,373,269,100,0,0,lt),e.stroke(),e.restore()}function R2(e,t,r,i){if(!i)return;let n=t.id,a=Wn[n];e.save(),e.clearRect(0,0,nr,Hr),e.drawImage(i,0,0,nr,Hr),e.globalCompositeOperation="source-atop";let s=e.createLinearGradient(0,95,0,485);s.addColorStop(0,a.light+"18"),s.addColorStop(.47,a.dark+"18"),s.addColorStop(.82,"#14172530"),s.addColorStop(1,"#090b2155"),e.fillStyle=s,e.fillRect(0,0,nr,Hr);let o=e.createLinearGradient(60,280,570,280);o.addColorStop(0,a.sky+"1d"),o.addColorStop(.48,"#1d183000"),o.addColorStop(.85,"#05091b36"),o.addColorStop(1,a.light+"1e"),e.fillStyle=o,e.fillRect(0,0,nr,Hr),e.globalCompositeOperation="screen";for(let l of t.glows){let[c,h,d]=Cs(l.at,r);if(d<-10&&l.at[1]<145)continue;let f="#"+l.color.toString(16).padStart(6,"0");Sn(e,c,h,l.r*1.46,f,l.strength*.78)}Sn(e,178,235,146,a.sky,.14),Sn(e,336,440,90,a.light,.16),e.restore()}function rw(e,t,r,i){let[n,a]=Cs(t.at,r),s=t.length*1.17;e.save(),e.translate(n,a),e.beginPath();let o=l=>3.7*Math.sin(l*.73-i*4)*l/14+l*.43;for(let l=0;l<2;l++)for(let c=0;c<=14;c++){let h=l?14-c:c;e.lineTo(s*h/14,o(h)+(l?(1-h/17)*14:0))}e.closePath(),e.fillStyle=t.color,e.fill(),e.lineWidth=1,e.strokeStyle="#ffdc8f",e.stroke(),e.restore()}function iw(e,t,r,i){let[n,a,s]=Cs(t.at,r);if(s<-22||r[0]<.06)return;let o=-.46+Math.sin(i*.61)*.42;e.save(),e.translate(n,a),e.rotate(o),e.globalCompositeOperation="screen";let l=e.createLinearGradient(0,0,235,0);l.addColorStop(0,"#ffe2aadd"),l.addColorStop(.27,"#ffb38d59"),l.addColorStop(1,"#ff876900"),e.fillStyle=l,e.beginPath(),e.moveTo(0,-4),e.lineTo(232,-44),e.lineTo(232,46),e.lineTo(0,4),e.fill(),Sn(e,0,0,19,"#fff7d8",1),e.restore()}function nw(e,t,r,i,n){e.beginPath(),e.moveTo(t-i,r+n),e.quadraticCurveTo(t-i*.6,r-3,t,r),e.quadraticCurveTo(t+i*.45,r-3,t+i,r+n*.83),e.lineWidth=2,e.strokeStyle="#34242a",e.stroke()}var A2=(()=>{let e=Bn(5917);return Array.from({length:64},()=>[e(),e(),e()])})();function L2(e,t,r,i,n=0){let{light:a,sky:s}=Wn[t.id];e.save();for(let x of t.flags)rw(e,x,r,i);for(let x of t.accents)if(x.type==="beacon"&&iw(e,x,r,i),x.type==="birds")for(let v=0;v<x.count;v++){let m=(v*13+i*23)%390;e.globalAlpha=Ti(Math.min(m,390-m),45),nw(e,119+m,131-v*8+20*Math.sin(m*.025+v*.22),5+v*.7,Math.sin(v+i*6)*4),e.globalAlpha=1}let o=t.id==="cipher",l=t.id==="undercover";for(let x=0;x<A2.length;x++){let[v,m,g]=A2[x],u=(m*414+(o?i*210*(.7+g):-i*(13+12*g))%414+414)%414,y=76+v*484+(o?-u*.093:Math.sin(m*29+i*.86)*18),p=Math.sin(u/414*Math.PI);e.globalAlpha=p*(.3+.55*g),o?(e.fillStyle="#ffcbb951",e.beginPath(),e.moveTo(y,u),e.lineTo(y+1.35,u-15*g),e.lineTo(y+1.5,u-10*g),e.fill()):l&&x%9===0?(Sn(e,y,u,18,"#ffb84c",p*.7),e.globalAlpha=p,e.fillStyle="#ffca73",e.fillRect(y-2.7,u-4,5.4,8)):Af(e,y,u,1.6+g*2.3,a)}e.globalAlpha=1;let c=i*.65,h=nr/2+227*Math.cos(c),d=Cc+227*r[3]*Math.sin(c),f=Ti(Math.sin(c),.32);f>0&&(e.globalCompositeOperation="screen",Sn(e,h,d,31,s,.7*f),e.globalAlpha=f,Af(e,h,d,11,"#fffad9"),e.globalAlpha=1),n&&(e.globalCompositeOperation="screen",e.strokeStyle=a,e.globalAlpha=n*.79,e.lineWidth=2,e.beginPath(),e.ellipse(320,375,214+83*(1-n),86+36*(1-n),0,0,lt),e.stroke(),Sn(e,320,273,220,s,n*.38)),e.restore()}var Jc=(e,t,r)=>Math.min(r,Math.max(t,e)),Qc=(e=nr,t=Hr)=>{let r=document.createElement("canvas");return r.width=e,r.height=t,r};function I2(){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=new Map,r=new WeakMap,i=wc(2250),n=[],a=1,s=0,o=0,l=!0,c,h,d,f,x=!1,v=!1,m=null,g=Pg(p,e),u=()=>document.hidden||!n.length;function y(){c=null;for(let I of t.values())I.key="";w()}function p(I,O,V,W){let Q;if(c===void 0){c=null;try{c=Lg(Qc(),y)}catch{c=null}}try{Q=c?.(I,O,V,W)}catch{c=null}return Q||(h||=Ig(Qc(),.86),Q=h(I,O,V,W)),Q}function _(I){let O=Rc(I.yaw,I.pitch),V=p(I.model,O);R2(I.island.getContext("2d"),I.model,O,V),I.camera=O,I.key=I.yaw+"_"+I.pitch}function M(I,O=!1){let V=O?"cover-"+I:I;if(t.has(V))return t.get(V);let W=Wn[I],Q={id:I,theme:W,model:gc(I),key:"",sky:Qc(),island:Qc(),yaw:W.yaw,pitch:W.pitch,goal:W.yaw,target:W.pitch,rate:0,pulse:-2e3};return C2(Q.sky.getContext("2d"),I),t.set(V,Q),Q}function b(I,O){let V=I.getBoundingClientRect(),W=Math.min(2,Math.max(devicePixelRatio||1,1.33)),Q=Jc(Math.ceil(Math.min(I.clientWidth||V.width,(I.clientHeight||V.height)*nr/Hr)*W),156,nr);I.width!==Q&&(I.width=Q,I.height=Math.round(Hr*Q/nr)),O.ctx.setTransform(I.width/nr,0,0,I.height/Hr,0,0)}function S(I,O,V){let{state:W,canvas:Q,ctx:be}=I,me=i.read()/1e3,$=d?.s!==W;v&&I.zoom&&$&&!e.matches&&(W.goal+=V*.28),$&&Math.abs(W.rate)>.008&&(W.goal+=W.rate*V,W.rate*=Math.exp(-5*V));let ie=W.goal-W.yaw,ce=W.target-W.pitch,de=e.matches||!$?1:1-Math.exp(-13*V);W.yaw+=Math.abs(ie)<5e-4?ie:ie*de,W.pitch+=Math.abs(ce)<5e-4?ce:ce*de,W.key!==W.yaw+"_"+W.pitch&&_(W),be.clearRect(0,0,nr,Hr),be.drawImage(W.sky,0,0),be.drawImage(W.island,0,0);let ee=Math.max(0,1-(O-W.pulse)/1e3);L2(be,W.model,W.camera,e.matches?2.25:me,e.matches?0:ee),m?.id===W.id&&E2(be,m.beads,e.matches?0:me),Q.classList.add("painted")}function E(I){if(s=0,u()){i.pause();return}let V=!!d||v||n.some(({state:$})=>Math.abs($.goal-$.yaw)>.002)?x?38:17:1e3/(x?16:30);if(!l&&I-o<V-2){s=requestAnimationFrame(E);return}let W=performance.now(),Q=Jc(o?(I-o)/1e3:.016,.001,.12);o=I,e.matches||i.advance(I);let be=!1;for(let $ of n)if($.canvas.isConnected)try{S($,I,Q),be=!0}catch{$.canvas.classList.remove("painted")}l=!1;let me=performance.now()-W;a=.87*a+.13*me,a>15&&(x=!0),a<5&&(x=!1),!e.matches&&be?s=requestAnimationFrame(E):i.pause()}function w(){!u()&&!s&&(s=requestAnimationFrame(E))}function T(){let I=document.querySelector("dialog[open]"),O=I||document;if(i.focus(!!I)&&(o=0,I))for(let{state:W,canvas:Q}of n)W.goal=W.yaw,W.target=W.pitch,W.rate=0,Q.classList.remove("held");g.sync(O,!!I);let V=Array.from(O.querySelectorAll("canvas[data-realm]")).filter(W=>W.getClientRects().length);V.some(W=>W.closest(".observatory"))||(v=!1),d&&!V.includes(d.canvas)&&(d=null),n=V.map(W=>{let Q=r.get(W);return Q||(Q={canvas:W,state:M(W.dataset.realm,!!W.closest(".exhibit")),ctx:W.getContext("2d"),zoom:!!W.closest(".observatory")},r.set(W,Q)),b(W,Q),Q}),l=!0,n.length?n.some(W=>!W.state.camera||!W.canvas.classList.contains("painted"))&&!document.hidden?(s&&cancelAnimationFrame(s),E(performance.now())):w():(cancelAnimationFrame(s),s=0,o=0,i.pause())}let C=I=>n.find(O=>O.zoom&&O.state.id===I)?.state||M(I);function R(I,O){let V=C(I);V.goal+=O,V.rate=0,V.pulse=performance.now(),l=!0,w()}function A(I){let O=C(I),V=Math.round((O.goal-O.theme.yaw)/(2*Math.PI));O.goal=O.theme.yaw+V*2*Math.PI,O.target=O.theme.pitch,O.rate=0,l=!0,w()}function L(I){return v=I&&!e.matches,w(),v}function U(I){let O=t.get(I);!O||e.matches||(O.pulse=performance.now(),w())}function P(I){if(!d||I.pointerId!==d.pointer)return;let{s:O,canvas:V,drag:W,velocity:Q}=d;d=null,W&&I.type==="pointerup"&&(f={button:V.closest("button")||V,time:performance.now()},O.rate=e.matches?0:Jc(Q,-3.8,3.8)),V.classList.remove("held"),V.hasPointerCapture(I.pointerId)&&V.releasePointerCapture(I.pointerId),l=!0,w()}document.addEventListener("pointerdown",I=>{if(f=null,I.button!==0||!I.isPrimary||d)return;let O=I.target.closest("canvas[data-realm]"),V=r.get(O);if(!V)return;let W=V.state,Q=O.getBoundingClientRect();d={canvas:O,s:W,pointer:I.pointerId,x:I.clientX,y:I.clientY,yaw:W.yaw,pitch:W.pitch,last:I.clientX,at:performance.now(),drag:!1,velocity:0,width:Math.max(100,Q.width)},W.rate=0,W.goal=W.yaw,W.pulse=performance.now(),w()}),document.addEventListener("pointermove",I=>{let O=d;if(O&&I.pointerId===O.pointer){let V=I.clientX-O.x,W=I.clientY-O.y;if(!O.drag&&Math.abs(V)<6)return;if(!O.canvas.isConnected||!O.canvas.getClientRects().length){d=null;return}if(!O.drag){O.drag=!0;try{O.canvas.setPointerCapture(I.pointerId)}catch{d=null;return}O.canvas.classList.add("held")}let Q=performance.now();O.velocity=(I.clientX-O.last)*4200/(O.width*Math.max(8,Q-O.at)),O.last=I.clientX,O.at=Q,O.s.goal=O.yaw+V*4.2/O.width,O.s.target=Jc(O.pitch+W*.55/O.width,.18,.56),l=!0,w();return}},{passive:!0}),document.addEventListener("pointerup",P),document.addEventListener("pointercancel",P),document.addEventListener("lostpointercapture",P),document.addEventListener("click",I=>{f&&performance.now()-f.time<550&&f.button.contains(I.target)&&I.detail!==0&&(I.preventDefault(),I.stopImmediatePropagation()),f=null},!0),document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(s),s=o=0,i.pause(),d?.canvas.classList.remove("held"),d=null):T()}),e.addEventListener?.("change",()=>{e.matches&&(v=!1),T()}),window.addEventListener("resize",T,{passive:!0});function z(I){m=Ds(I)}return{sync:T,spin:R,reset:A,auto:L,pulse:U,score:z,pieces:g}}function P2(e,t){let r=e?.room.game,i=t?.room.game;if(!r||!i||r.gameId!==i.gameId||t.room.status!=="playing")return{};if(i.gameType==="avalon"&&i.missionResults.length>r.missionResults.length)return{seal:i.missionResults.length};if(i.gameType==="undercover"&&i.phase==="vote"&&i.ballot>1&&r.phase!=="vote")return{runoff:!0};if(r.phaseId!==i.phaseId||r.phase!==i.phase)return{};let n={vote:"voted",mission:"missionSubmitted",speech:"speechDone",speaking:"speechDone",discussion:"speechDone"}[i.phase];return n&&!e.privateView?.[n]&&t.privateView?.[n]?{received:!0}:{}}function D2(e,t,r){if(!e||!t||e.gameId!==t.gameId||t.phaseId===e.phaseId||t.seats?.find(a=>a.id===r)?.out)return"";let i=t.duel,n=e.duel;if(i)return!n||n.to!==i.to?"duel":"";if(t.phase==="keep"||t.phase==="disclose")return t.keeperId===r?"phase":"";if(t.phase==="discussion")return t.actorId===r?"send":"phase";if(t.phase==="turn"&&t.actorId===r&&(t.actorId!==e.actorId||e.phase==="brief"||n))return"phase";if(n){let a=t.events||[],s=a[a.length-1]?.code;return["vouch","witness","withdraw"].includes(s)?"rescue":"dim"}return t.phase==="aim"?t.actorId===r?"send":"":t.phase==="turn"&&(e.actorId!==t.actorId||e.phase==="discussion")&&e.actorId===r?"send":""}function Cf(e,t){return e==="inspect"||e==="gear"&&t?.item==="lens"?"find":e==="gear"&&t?.item==="polygraph"?"notes":e==="draw"?"equipment":e==="keep"?"kept":""}function U2(e,t,r){if(!t||!r||t.gameId!==r.gameId||t.phase===r.phase)return"";let i={selectTeam:"组队已确认",finishSpeech:"发言完毕",speechDone:"发言完毕",vote:"你已投票",mission:"任务牌已提交",showFile:"已公开底牌",lock:"档案已确认",keep:"装备已保留"}[e],n={speech:"开始讨论",vote:"开始投票",speaking:"下一位发言",vote_result:"查看投票结果",round_result:"查看揭晓",mission:"执行任务",mission_result:"查看任务结果",turn:"继续行动",aim:"确认指向",settlement:"查看结果"}[r.phase];return i&&n?i+" · "+n:""}function k2(e,t){return e.privateView.notes.find(r=>r.targetId===t.targetId&&r.slot===t.slot)}function N2(e,t){return!e?.hand||!t?.hand?!1:!!e.actions?.keep==!!t.actions?.keep&&!!e.actions?.gear==!!t.actions?.gear&&e.hand.length===t.hand.length&&e.hand.every((r,i)=>r.id===t.hand[i].id)}var aw={avalon:"王庭已点亮烽火，谁值得托付下一次远征？",undercover:"月色隐去面孔，只有言语会留下痕迹。",cipher:"灯塔扫过雾港。今晚，谁会替你作证？"};function No(e,t,r,i="",n=t,a=0){if(n)return`<div class="observatory scene-look ${e}" data-id="${e}">
    <h2 id="dialog-title">${At[e].name}${a?" · "+a+" 人":""}</h2>
    <div class="preview-port"><div class="scene-preview complete-board" data-ensemble="${e}"></div></div>
    <div class="preview-bar"><small>拖动空地调整视角</small>${te("close",t?"回到桌面":"返回开桌设置","secondary")}</div>
  </div>`;let s=(o,l,c)=>te("rotate",he(l,19),"tool rotate-world",!1,'aria-label="'+o+'" data-dir="'+c+'"');return`<div class="observatory ${e}" data-id="${e}">
    ${t||a?`<div class="exhibit-tabs">${te("showTable","对局场景","inline",!1,'aria-pressed="'+n+'"')}${te("showIsland","场景模型","inline",!1,'aria-pressed="'+!n+'"')}</div>`:`<div class="small-type">${At[e].name}</div>`}
    <h2 id="dialog-title">${Wn[e].title}${n&&a?" · "+a+" 人桌":""}</h2>
    <div class="globe"><div class="plinth-shadow"></div>${G1(e)}</div>
    <div class="orbit-controls">
    ${s("向左转动场景","back","-1")}
    ${r?"":te("autoOrbit",he("pivot",18)+"<span>自动旋转</span>","inline auto-orbit",!1,'aria-pressed="false"')}
    ${s("向右转动场景","arrow","1")}
    ${s("恢复默认视角","replay","0")}
    </div>
    <small>左右拖动或用方向键转动</small>
    <p class="${i?"legend":""}">${i||aw[e]}</p>
    ${te("close",t?"回到桌面":"返回开桌设置","secondary")}
  </div>`}var F2=e=>Math.max(-1,Math.min(1,e));function z2(e){let t,r,i=0,n=0,a=0,s=0,o=0,l=0,c=0,h=!1;function d(){if(t)for(let g of["--rx","--ry","--mx","--my","--gloss"])t.style.removeProperty(g);cancelAnimationFrame(r),r=0,s=o=l=c=n=a=0,t=null}function f(g){if(r=0,!t?.isConnected||document.hidden||e.matches)return d();let u=Math.max(.002,Math.min(.032,(g-i)/1e3));i=g;for(let y=0;y<2;y++){let p=u*.5;l+=(290*(n-s)-27*l)*p,c+=(290*(a-o)-27*c)*p,s+=l*p,o+=c*p}t.style.setProperty("--mx",50+50*s+"%"),t.style.setProperty("--my",50+50*o+"%"),t.style.setProperty("--rx",-o*4.2+"deg"),t.style.setProperty("--ry",s*6.4+"deg"),t.style.setProperty("--gloss",h?".9":"0"),Math.abs(s-n)+Math.abs(o-a)+Math.abs(l)+Math.abs(c)>.005?r=requestAnimationFrame(f):h||d()}function x(g,u,y){g&&g!==t&&(d(),t=g),t&&(h=!!g,n=u,a=y,r||(i=performance.now()-16,r=requestAnimationFrame(f)))}function v(g){if(e.matches||document.hidden||!g.isPrimary)return;let u=g.target.closest(".poster,.role-window,.card-back,.kit-list>div");if(u&&!u.querySelector(".miniature.held,.piece-mesh.held")){let y=u.getBoundingClientRect();x(u,F2(2*(g.clientX-y.left)/y.width-1),F2(2*(g.clientY-y.top)/y.height-1))}else h&&x(null,0,0)}function m(){h&&x(null,0,0)}return document.addEventListener("pointermove",v,{passive:!0}),document.addEventListener("pointerdown",v,{passive:!0}),document.addEventListener("pointerup",g=>{g.pointerType!=="mouse"&&m()}),document.documentElement.addEventListener("pointerleave",m),document.addEventListener("pointercancel",m),document.addEventListener("visibilitychange",d),e.addEventListener?.("change",d),d}var st=e=>document.querySelector(e),Ce=st("#panel"),Vr=st("#shell");function sw({target:e}){e?.classList?.contains("portrait-strip")&&e.naturalWidth>0&&(e.classList.add("ready"),e.parentElement?.classList.add("has-art"))}document.addEventListener("load",sw,!0);window.addEventListener("online",()=>{for(let e of document.querySelectorAll(".portrait-strip:not(.ready)"))e.complete&&!e.naturalWidth&&(e.src=e.src)});var V2=location.pathname.replace(/invite-(avalon|undercover|cipher)\.html$/,""),ct=$1(st('meta[name="roundtable-service"]')?.content,()=>localStorage),If=ct?"rt.wechat.":"rt.",ti=0,Ai=null,Os=null,zs=0,zo=!1,ks=[null],Oo=null,ow=p2(st("#dust")),Sr=matchMedia("(prefers-reduced-motion: reduce)"),di=I2(),G2=matchMedia("(max-width:860px)"),Of=z2(Sr),O2=0,wn=null,eu=null,Pf=null,Ns=pi("fixedView",!1),Yi=null,au=0;function $2(){clearTimeout(au),Yi&&(Yi=null,ue?.room.status==="settled"&&Dr())}function Hf(){wn?.dispose(),wn=null}function lw(){let e=Ce.open&&Ce.querySelector(".scene-preview")||null;if(e!==Pf&&(eu?.dispose(),eu=null,Pf=e,e&&(eu=Fd(e,{preview:!0}))),e&&bt){let t=ue?ic(ue.room,ue.me):R0(bt.id,bt.count,Ct.avatar);eu.update(t,{still:Sr.matches})}}function cw(){return Ce.open||document.body.classList.contains("chat-open")}function su(e){let t=st(".play-surface");if(!t)return;let r=ue.room.status==="settled"&&!Yi;t.classList.toggle("result-page",r);let i=st(".scene-camera");if(i){i.hidden=r;let o=Ns||Sr.matches,l=Sr.matches?"已减少动态效果":o?"开启自动运镜":"固定视角";i.disabled=Sr.matches,i.title=l,i.setAttribute("aria-label",l),i.setAttribute("aria-pressed",String(o))}if(r){Hf(),(!hi||!hi.host.isConnected)&&Ji();return}let n=Yi?"result":Uo(ue,tt).type,a=!!tt.mode||["team","vote","target"].includes(n),s=[...t.querySelectorAll(".scene-keys .seat")];wn||(wn=Fd(t.querySelector(".scenery"),{paused:cw,thunder:f2})),wn.update(ic(ue.room,ue.me),{restore:e,still:Sr.matches,lock:Ns,aiming:a,chosen:L0(ue.room,tt,n),interactive:a?s.map((o,l)=>o.tagName==="BUTTON"&&!o.disabled?l:-1).filter(o=>o>=0):null}),(tt.mode||tt.early)&&wn.overview?.()}var hi=null;function Bf(){let e=st(".result-page")&&ue?.room.status==="settled",t=e?st(".parlor .world-stage"):Vr.querySelector(".atlas-host");if(hi&&hi.host!==t&&(hi.dispose(),hi=null),!t)return;hi||(hi=O1(t,()=>Nt("land")));let r=e?ue.room.settings.gameType:Fe==="config"?bt?.id:"",i=Ce.open&&(Fe!=="config"||!!e);e||t.classList.toggle("in-world",Fe==="config"),hi.update({sky:t.dataset.sky,focus:r,result:!!e,avatar:Ct.avatar,still:Sr.matches},i)}function Ji(){cancelAnimationFrame(O2),O2=requestAnimationFrame(()=>{Bf(),wn?.refresh();try{lw()}catch{Pf?.classList.add("unavailable")}try{di.sync()}catch{document.body.classList.add("static-worlds")}})}function pi(e,t,r="localStorage"){try{return JSON.parse(window[r].getItem(If+e))??t}catch{return t}}function dr(e,t,r="localStorage"){try{t===null?window[r].removeItem(If+e):window[r].setItem(If+e,JSON.stringify(t))}catch{}}function uw(){return[...crypto.getRandomValues(new Uint8Array(20))].map(e=>e.toString(16).padStart(2,"0")).join("")}function hw(){if(!ct)return{nickname:"赤狐",avatar:0};try{for(let e of["seat","preset","paper-open"])sessionStorage.removeItem("rt.night."+e);if(!ct.exists()){let e=JSON.parse(localStorage.getItem("rt.night.profile")||"null");if(typeof e?.nickname=="string"&&e.nickname.trim()&&Number.isInteger(e.avatar)&&oi[e.avatar])return{nickname:Array.from(e.nickname.trim()).slice(0,10).join(""),avatar:e.avatar}}}catch{}return Mc()}var Ct=pi("profile",hw());ct&&ct.exists()&&(ti=pi("revision",0));var $i=pi("sound",!1),ue=null,bt=null,Fs=null,Fe="",Vo="",ou="",Ki=null,H2,Df,Fo,hr=pi("seat",null,"sessionStorage"),tt={},Uf,Rf=!1,Ho=0,Ei=0,qn="012",Wi=null,Gt=null,ji=[],tu=0,iu,Sa,wa,W2=0,ru=null,nu="",Us=0,Zi=0,Ta=0,j2=!0,lu="";yf($i);var Hs=S2({hide:dw,hasDraft:()=>ue?.room.status==="playing"&&Nc(tt)});function dw(){if(Nc(tt)&&st("#game-area")?.contains(document.activeElement)&&document.activeElement.blur(),["archive","restoreBook","confirmBook","eraseBook"].includes(Fe)){Os=null,Ut();return}let e=Fe==="revealed";Nf(),Fe&&["move","notes","find","equipment","assassinate","peek"].includes(Fe)&&Ut(),qn="012",Wi=null,e&&ue?.room.status==="playing"&&qe("private",Jr(ue,!1)),ue?.room.status==="playing"&&Nc(tt)&&(An(),Dr())}function $t(e){clearTimeout(H2);let t=st("#alerts");t.replaceChildren(),Ce.querySelector(".local-alert")?.remove();let r=Ce.open?document.createElement("div"):t;Ce.open&&(r.className="local-alert",r.role="status",Ce.append(r)),r.textContent=e,H2=setTimeout(()=>{r===t?r.replaceChildren():r.remove()},ue&&e.includes(" · ")?1500:3100)}function Ut(){wa=null,Os=null,Hs.disarm(),Fe==="move"&&ue&&(An(),Dr()),Fe="",Sa=null,Ce.close(),Ce.replaceChildren(),Of(),Ji(),Df?.isConnected&&Df.focus({preventScroll:!0})}function qi(e=0,t=0){if(!Ps[e]?.items[t]||ue||Gt)return;Zi=e,Ta=t,di.pieces.auto(!1),qe("models",w2(Zi,Ta,Ct.avatar,Sr.matches,j2));let r=Ce.querySelector(".model-chip[aria-pressed=true]");if(r){let i=r.parentElement;i.scrollLeft=r.offsetLeft-i.offsetLeft-(i.clientWidth-r.clientWidth)/2}}function qe(e,t,r=!1){wa=null,document.body.classList.contains("chat-open")&&Tn(!1),Ce.open||(Df=document.activeElement);let i=(Ce.querySelector(".setup-scroll")||Ce).scrollTop,n=e==="config"&&!Ce.open&&!!Vr.querySelector(".atlas-host"),a=Fe===e,s=a?document.activeElement:null,o=s?.dataset?.act,l=a&&e==="revealed"&&Ce.querySelector(".role-window"),c=a&&(e==="revealed"||e==="curtain")&&!!Ce.querySelector(".role-window.original");Fe==="config"&&e!=="config"&&bt&&(bt.expanded=!!Ce.querySelector("details")?.open),e!=="confirmBook"&&(Os=null),Fe=e,Ce.className=r?"wide":"",n&&Ce.classList.add("departing"),Ce.dataset.kind=e;let h=ue?.room.game?.duel&&e!=="leave",d=h?'<div class="duel-watch">'+he("clock",15)+'开枪结算还剩 <strong data-side-clock role="timer"></strong></div>':"";Ce.innerHTML=te("close",he("close",20),"tool dismiss",!1,'aria-label="关闭"')+d+t;let f=l&&Ce.querySelector(".role-window");if(f&&l.querySelector("[data-piece]")?.dataset.piece===f.querySelector("[data-piece]")?.dataset.piece&&l.querySelector(".role-live")?.textContent===f.querySelector(".role-live")?.textContent)f.replaceWith(l),l.parentElement.classList.add("updated");else if(c){let v=Ce.querySelector(".print-toggle");v&&q2(v,!0)}h&&K2(),Ce.open||Ce.showModal();let x=Ce.querySelector(".setup-scroll")||Ce;if(x.scrollTop=a?i:0,Of(),Ji(),a){if(o){let m=[...Ce.querySelectorAll("button[data-act]:not(:disabled)")].find(u=>u.dataset.act===o&&u.dataset.i===s.dataset.i&&u.dataset.id===s.dataset.id&&u.dataset.dir===s.dataset.dir&&u.dataset.key===s.dataset.key&&u.dataset.value===s.dataset.value),g=m;if(e==="models"&&o==="pickModel"){let u=s.classList.contains("model-chip")?".model-chip[aria-pressed=true]":s.classList.contains("next")?".tool.next":".tool.prev";g=Ce.querySelector(u)||m}g?.focus({preventScroll:!0})}}else{let v=e==="join"&&Ce.querySelector("input:not([type=checkbox])")||Ce.querySelector("#dialog-title")||Ce.querySelector(".dismiss");v?.matches("h2,strong")&&(v.tabIndex=-1),v?.focus({preventScroll:!0})}["revealed","move","notes","find","equipment","assassinate","peek","restoreBook","confirmBook","eraseBook"].includes(e)?Hs.arm():Hs.disarm()}function q2(e,t){e.closest(".role-window").classList.toggle("original",t),e.setAttribute("aria-pressed",String(t)),e.setAttribute("aria-label",t?"查看立体棋子":"查看原画"),e.innerHTML=he(t?"cube":"photo",15)+"<span>"+(t?"立体":"原画")+"</span>"}function Vf(){if(!(Fe==="config"&&Ki?.op==="create")){if(Fe==="resumePrompt"){Ut(),Vs();return}if(["restoreBook","confirmBook","bookOptions","eraseBook"].includes(Fe))return Z2();if(Fe==="models"&&lu==="config"&&bt&&!ue){lu="",qe("config",xn(bt,Ct),!0),Ce.querySelector("[data-act=browse]")?.focus({preventScroll:!0});return}if(Fe==="world"&&!ue)return qe("config",xn(bt,Ct),!0);if(Fe==="library"&&ou==="guide")return kf("cipher",Vo);if(Fe==="library"&&ou==="config"||Fe==="guide"&&Vo==="config")return qe("config",xn(bt,Ct),!0);Ut()}}Ce.addEventListener("cancel",e=>{e.preventDefault(),Vf()});Ce.addEventListener("click",e=>{if(e.target!==Ce)return;let t=Ce.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&Vf()});function En(){fi=!1,Yi=null,clearTimeout(au),Hf(),Ei++,clearTimeout(Uf),ue=null,hr=null,tt={},Ho=0,Ai=null,clearInterval(iu),nu="",ko("lobby"),di.score(null),dr("seat",null,"sessionStorage"),dr("preset",null,"sessionStorage"),Ut(),document.title="圆桌密令 · 游戏大厅",document.body.classList.remove("chat-open"),st("#connection").textContent="",Vs()}var Bs=H1(e=>{let t=Vr.querySelector(".atlas-host");if(!t||ue||Gt){Bs.stop();return}let r=Vr.querySelector(".welcome h1");r&&r.textContent!==e.title&&(r.textContent=e.title),t.dataset.sky!==e.id&&(t.dataset.sky=e.id),Ji()});function Go(){!document.hidden&&Vr.querySelector(".atlas-host")?Bs.start():Bs.stop()}window.addEventListener("pageshow",Go);window.addEventListener("pagehide",Bs.stop);window.addEventListener("online",Go);document.addEventListener("visibilitychange",Go);function Vs(){let e=ct?{active:Ai,linked:ti>0}:null;if(Ug(Vr,Ct,e))return Go();Of(),Vr.innerHTML=kg(Ct,e,Co()),Go(),Ji()}function Gs(e){Ct={nickname:e.nickname,avatar:e.avatar},ti=e.revision||0,dr("profile",Ct),ct&&dr("revision",ti)}async function cu(){if(!ct?.exists())return;let e=++zs;try{let t=await $s({op:"book"});if(e!==zs||ue||Gt||hr)return;t.profile?Gs(t.profile):ti&&(ct.forget(),Gs(Mc()),$t("原存档已失效，请重新保存名片。")),Ai=t.active,(!Ce.open||Ai)&&Vs()}catch{e===zs&&$t("云存档暂时无法连接，网络恢复后会重试。")}}async function Gf(e){if(!ct){Gs(e);return}if(ti&&Ct.nickname===e.nickname&&Ct.avatar===e.avatar)return;++zs;let t=await $s({op:"save",nickname:e.nickname,avatar:e.avatar,revision:ti});Gs(t.profile)}function X2(){Fs={...Ct},qe("profile",zg(Ct,ct?{linked:!!ti}:null))}function Z2(){!ct||ue||Gt||qe("archive",q1(Ct,ti>0))}function Y2(){++zs,ct.forget(),dr("profile",null),dr("revision",null),Ct=Mc(),ti=0,Ai=null,ks=[null],Oo=null,En()}async function Bo(e){if(zo||Ki)return;let t=document.activeElement;zo=!0,document.body.classList.add("busy"),t?.setAttribute("aria-busy","true");try{await e()}catch(r){r.code==="PROFILE_CHANGED"&&(await cu(),Fe==="profile"&&X2()),$t(typeof r.code=="string"?r.message:"暂时连接不上云存档，请重试。")}finally{t?.removeAttribute("aria-busy"),document.body.classList.remove("busy"),zo=!1}}async function Lf(e){if(!ct)return qe("history",Og(pi("history",[]).filter(r=>Object.hasOwn(At,r.id))));let t={ok:!0,total:0,wins:0,before:null,entries:[]};return ct.exists()?Bo(async()=>{let r=await $s({op:"history",before:e.at(-1)});ue||Gt||(ks=e,Oo=r.before,qe("history",qd(Ct,r,e.length)),Ce.scrollTop=0)}):qe("history",qd(Ct,t))}function fw(){!ct||!Ai?.token||ue||Gt||(++Ei,Ut(),hr=Ai.token,dr("seat",hr,"sessionStorage"),Ai=null,history.replaceState(null,"",V2),Vr.innerHTML='<main class="lobby">'+jf()+"</main>",Wf())}function B2(e){bt=Dc(e),qe("config",xn(bt,Ct),!0)}function kf(e,t){Vo=t;let r=e==="cipher"?te("library",he("book",16)+"实体版装备索引","inline physical-help"):"";qe("guide",V1(e)+r+`<div class="guide-bottom">${te("rulesBack",t==="game"?"回到桌面":t==="config"?"返回开桌设置":"开始游戏","primary",!1,'data-id="'+e+'"')}</div>`)}function pw(e){if(ct)return;let{room:t}=e,r=t.game,i=pi("history",[]);i.some(n=>n.key===r.gameId)||(i.unshift({key:r.gameId,id:t.settings.gameType,at:new Date().toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),count:t.players.length,...Xc(e)}),dr("history",i.slice(0,30)))}function Tn(e){let t=st(".conversation");if(!t)return;e=!!e&&G2.matches;let r=document.body.classList.contains("chat-open");document.body.classList.toggle("chat-open",e),wn?.refresh();for(let i of Vr.querySelectorAll(".table-bar, #game-area, #personal, .chat-preview"))i.inert=e;e?(r||(ru=document.activeElement),t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),st("#messages").scrollTop=st("#messages").scrollHeight,st(".chat-preview")?.classList.remove("unread"),t.focus({preventScroll:!0})):r&&(t.removeAttribute("role"),t.removeAttribute("aria-modal"),ru?.isConnected&&ru.focus({preventScroll:!0}),ru=null)}G2.addEventListener?.("change",()=>Tn(!1));document.addEventListener("keydown",e=>{if(e.key!=="Tab"||!document.body.classList.contains("chat-open"))return;let t=st(".conversation"),r=Array.from(t.querySelectorAll('button:enabled,input:enabled,[tabindex="0"],#messages')).filter(a=>a.getClientRects().length),i=r[0],n=r.at(-1);(document.activeElement===t||document.activeElement===(e.shiftKey?i:n))&&(e.preventDefault(),(e.shiftKey?n:i)?.focus())});function mw(e){let t=st(".chat-context"),r=e.room.game;if(!t)return;let i=r?.phase,n=e.room.status==="playing"&&(Rs(e)?.can||i==="vote"&&e.privateView.alive!==!1&&!e.privateView.voted||i==="select"&&r.captainId===e.me||i==="mission"&&r.selectedIds.includes(e.me)&&!e.privateView.missionSubmitted||i==="turn"&&r.actorId===e.me||i==="aim"&&r.actorId===e.me||(i==="keep"||i==="disclose")&&r.keeperId===e.me||i==="duel");if(t.hidden=!n,!n)return;let a={vote:"轮到你投票",select:"你是队长，请选队",mission:"轮到你出牌",turn:"轮到你行动",aim:"请确认指向",keep:"请选择保留的装备",disclose:"请选择要公开的底牌",duel:"开枪后等待表态"},s=Rs(e)?.can?cf:a[i];t.dataset.phase!==i&&(t.dataset.phase=i,t.innerHTML=he("flag",16)+"<span>"+s+"</span>回桌"+he("right",15))}function An(){tt={mode:"",player:"",slot:null,own:null,players:[],early:!1}}function K2(){let e=Ce.querySelector("[data-side-clock]");if(!e)return;let t=Math.max(0,Math.ceil((Us-performance.now())/1e3)),r=t?t+" 秒":"结算中";e.textContent!==r&&(e.textContent=r),e.parentElement.classList.toggle("urgent",t<6)}function $f(){clearInterval(iu);let e=st("[data-until]");if(!e){nu="";return}let t=Math.max(0,ue.privateView?.remainingMs??Number(e.dataset.until)-Date.now()),r=ue.room.game.gameId+":"+e.dataset.until,i=performance.now()+t;Us=r===nu?Math.min(Us,i):i,nu=r;let n=st(".deadline-line"),a=e.closest(".center-mark");function s(){let o=Math.max(0,Math.ceil((Us-performance.now())/1e3)),l=o?o+" 秒":"结算中";if(e.textContent!==l&&(e.textContent=l),Ce.open&&K2(),n){let c=Math.min(1,Math.max(0,(Us-performance.now())/24e3));n.style.setProperty("--left",c),a?.style.setProperty("--life",c),a?.classList.toggle("urgent",o<6),n.classList.toggle("last",o<6)}(!o||!e.isConnected)&&clearInterval(iu)}s(),Us>performance.now()&&(iu=setInterval(s,200))}var fi=!1;function gw(e,t){let r=new Map;for(let i of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let n=i.dataset.piece;r.has(n)||r.set(n,[]),r.get(n).push(i)}if(e.innerHTML=t,!!r.size)for(let i of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let n=r.get(i.dataset.piece)?.shift();n&&n.dataset.side===i.dataset.side&&n.dataset.pose===i.dataset.pose&&i.replaceWith(n)}}function Dr(e=!1,t={}){let r=st("#game-area"),{room:i,me:n}=ue,a=i.game,s=fi;di.score(i),fi=!1;let o=r.contains(document.activeElement)?document.activeElement.dataset:null,l=s2(ue,tt,Yi);if(r.source===l){su(s);return}let c=new Set([...r.querySelectorAll(".crew-seat i")].map(d=>d.textContent));r.source=l,gw(r,l),su(s);let h=r.querySelector(".actions .ack");if(!Sr.matches&&!document.hidden&&!Ce.open&&(t.received&&h?.classList.add("received"),t.seal&&r.querySelector('.stamp[data-i="'+t.seal+'"]')?.classList.add("sealed-now"),t.runoff&&r.querySelector(".scene-keys")?.classList.add("runoff"),a?.phase==="select"&&a.captainId===n&&tt.players.length))for(let d of r.querySelectorAll(".crew-seat"))c.has(d.querySelector("i").textContent)||d.classList.add("joined");Ji(),$f(),e&&!wn&&i.status!=="settled"&&r.firstElementChild.classList.add("arrive"),o?.act&&[...r.querySelectorAll("button")].find(f=>f.dataset.act===o.act&&f.dataset.id===o.id&&f.dataset.i===o.i)?.focus({preventScroll:!0})}function J2(e){try{return xw(e),!0}catch(t){return console.error("Table view could not be rendered:",t.name),Ce.close(),Ce.replaceChildren(),Fe="",ue=null,hr=e.token,dr("seat",hr,"sessionStorage"),Vr.innerHTML='<main class="lobby"><h2>桌面暂时无法显示</h2>'+te("retry","重新载入本桌","primary")+te("home","返回大厅","secondary")+"</main>",!1}}function vw(e,t){let r=e.room.game;return r?r.phase==="duel"||r.currentSpeakerId===e.me&&t?.currentSpeakerId!==e.me||r.phaseId!==t?.phaseId&&(["vote","mission","speech","assassination"].includes(r.phase)||r.actorId===e.me||r.keeperId===e.me||r.captainId===e.me):!1}function xw(e){if(ue&&(e.token!==ue.token||e.version<ue.version))return;if(ue&&e.version===ue.version){e.room.game?.duel&&(ue=e,$f());return}let t=ue,r=e.room.game,i=t?.room.game,n=e.room.settings.gameType;if(n==="cipher"&&r&&r.variant!=="harbour-1"){En(),$t(ct?"规则版本已更新，请刷新后再试。":"本机服务仍在使用旧规则，请从新版启动器进入。");return}let a=!ue||i?.gameId!==r?.gameId,s=a&&!fi,o=a||r?.phaseId!==i?.phaseId,l=n==="cipher"&&r,c=e.room.status==="settled";(a||!c)&&(Yi=null,clearTimeout(au)),c&&!a&&!fi&&!Sr.matches&&!document.hidden&&t.room.status==="playing"&&(Yi=Hg(t,e),Yi&&(au=setTimeout($2,2500))),ue=e,(!hr||hr!==e.token)&&(hr=e.token,dr("seat",hr,"sessionStorage")),a&&(dr("preset",sf(e.room.settings),"sessionStorage"),Ut(),ou="",Tn(!1),document.title=At[n].name+" · 圆桌密令",ko(n),qn="012",Wi=null,Bs.stop(),Hf(),Vr.innerHTML=o2(e,$i));let h=l&&r.phase==="duel"&&(!i?.duel||i.duel.to!==r.duel.to||a);if((h||c&&(a||t?.room.status!=="settled"))&&(Tn(!1),Fe&&Fe!=="leave"&&Ut(),h&&st("#alerts").replaceChildren()),l&&!e.privateView?.actions?.lock&&(qn="012",Wi=null),r?.phase==="vote"&&e.privateView?.voted&&!tt.early&&(tt.players=[],tt.approved=null,delete tt.ballot),i?.duel&&r&&!r.duel&&!c&&Ce.open&&Ce.querySelector("[data-side-clock]")){let _=!Ki&&["move","equipment"].includes(Fe);Ut(),_&&$t("开枪已结算，未提交的操作已收起")}if(Fe==="peek"&&o&&Nf(),(Fe==="world"||Fe==="seat")&&vw(e,i)&&Ut(),o){An();let _=wa&&l&&wa.gameId===r.gameId&&!h&&!r.duel&&e.privateView.alive&&!c;if((["assassinate","replace","seat","equipment-cover"].includes(Fe)||Fe==="move"&&!_||c)&&Ut(),l&&!_&&["equipment","notes"].includes(Fe)&&(e.privateView.alive!==t?.privateView.alive||i?.duel||h?Ut():Fe==="equipment"?N2(t.privateView,e.privateView)||qe("equipment",Do(e)):e.privateView.actions.keep?qe("equipment",Do(e,!0)):JSON.stringify(e.privateView.notes)!==JSON.stringify(t.privateView.notes)&&qe("notes",qc(e))),c)pw(e),fi||Nt("done"),!Yi&&!Sr.matches&&ow(innerWidth*.42,innerHeight*.36,24);else if(l&&!a){let M=!fi&&D2(i,r,e.me);M&&Nt(M)}else if(!fi&&(a||r?.phase!==i?.phase||r?.actorId!==i?.actorId)){let M=a?"open":"phase";!a&&r?.phase==="mission_result"?M=r.lastMission.success?"crest":"dim":!a&&r?.phase==="vote_result"?M=r.lastVote.approved?"crest":"dim":!a&&r?.phase==="round_result"&&(M=r.lastVote.tied?"phase":"dim"),Nt(M)}}else!fi&&r?.phase==="speaking"&&r.currentSpeakerId===e.me&&i?.currentSpeakerId!==e.me&&Nt("phase");let d=yn(e),f=e.room.status==="playing",x=l?Yg(r,e.privateView):null,v=f&&(!l||x.file)?te("private",he("lock",16)+Gc(n),"private-action",!1,'title="点按打开，长按快速查看，松开收起"'):"",m=f&&x?.gear?te("equipment",he("case",16)+"装备","gear-action"):"",g=`<div class="my-seat">${br(d.avatar)}<span>${Le(d.nickname)}<small>${d.isHost?"房主":"玩家"} · ${e.room.players.indexOf(d)+1} 号位</small></span>${v}${m}</div>`,u=st("#personal");u.source!==g&&(u.innerHTML=g,u.source=g);let y=e.room.players.filter(_=>_.bot).length;st("#roster").textContent=e.room.players.length+" 人"+(y?" · "+y+" 位虚拟桌友":"");let p=f&&e.privateView?.alive===!1;st("#talk input").disabled=st("#talk button").disabled=p,st("#talk input").placeholder=p?"出局后仅可旁观":"说点什么…",st('.table-bar [data-act="notes"]')?.toggleAttribute("hidden",!f||!x?.notes),Dr(a||i?.phase!==r?.phase,P2(t,e)),l2(e,st("#messages"),st(".chat-preview"),document.body.classList.contains("chat-open")),mw(e),f&&s&&!h&&l&&e.privateView.actions.keep?qe("equipment-cover",a2()):f&&s&&!h?(Tn(!1),qe("private",Jr(e,!1))):f&&l&&["revealed","peek"].includes(Fe)&&JSON.stringify(t?.privateView?.files)!==JSON.stringify(e.privateView.files)?(Nf(),qe("private",Jr(e,!1))):f&&Fe==="revealed"&&o?l?qe("revealed",Jr(e,!0)):!l&&i?.phase!==r?.phase&&qe("revealed",Jr(e,!0)):(Fe==="log"||Fe==="round")&&yw(),f&&l&&!a&&e.privateView.roleKey!==t.privateView.roleKey&&!h&&Fe!=="leave"&&(Tn(!1),qe("private",Jr(e,!1)),$t("你的档案发生变化，请重新确认身份")),f&&l&&Fe==="find"&&Sa&&!e.privateView.notes.some(_=>_.targetId===Sa.targetId&&_.slot===Sa.slot&&_.value===Sa.value&&_.turn===Sa.turn)&&(Ut(),$t("底牌已变化，这条线索已移除"))}async function $s(e){return ct?ct.call(e):bc("/api/table",e)}function Q2(){Ho=0,st("#connection").textContent=""}function Xn(e=ct?1050:700){clearTimeout(Uf),hr&&(Uf=setTimeout(Wf,document.hidden?15e3:e))}function ev(){let e=Ng(ue?.room.settings||pi("preset",null,"sessionStorage"));En(),bt=e,qe("expired",Fg(e))}async function Wf(){if(!hr)return;if(Rf){Xn();return}Rf=!0;let e=hr,t=Ei,r=tt.ballot==="checking"?ue?.room.game?.phaseId:null;try{let i=ct?ue?.version:void 0,n=await $s({op:"sync",token:e,version:i});if(t!==Ei||e!==hr)return;(Ho||!ue)&&(fi=!0),Q2(),document.hidden||(n.unchanged?(fi=!1,ue?.version===n.version&&ue?.room.game?.duel&&Number.isFinite(n.remainingMs)&&(ue.privateView.remainingMs=n.remainingMs,$f())):J2(n),r&&tt.ballot==="checking"&&n.version===ue?.version&&Fc(ue,r)&&(tt.ballot="retry",Dr()))}catch(i){if(t!==Ei||e!==hr)return;["NO_ROOM","NO_SESSION"].includes(i.code)?ev():(Ho++,st("#connection").textContent="连接中断，正在重新连接…",!ue&&!st("#reconnect")&&(Vr.innerHTML='<main class="lobby" id="reconnect">'+jf()+te("home","返回大厅","secondary")+"</main>"))}finally{Rf=!1;let i=ct?ue?.room.game?.duel?600:ue?.room.status==="settled"?2600:ue?.room.status==="waiting"?1350:1100:650;Xn(Math.min(7500,i*2**Ho))}}function jf(){return"<h2>正在回到房间…</h2>"}function _w(e){hi&&!hi.host.classList.contains("in-world")&&Bf();let t=hi,r=t?.enter(e),i=Array.from(Ce.children);for(let l of i)l.inert=!0;r&&Ce.classList.add("entering");let n=st("#connection"),a="正在开桌…",s=setTimeout(()=>{!n.textContent&&Fe==="config"&&(n.textContent=a)},1100);function o(){clearTimeout(s),n.textContent===a&&(n.textContent="")}return{ready:r,received:o,finish(l){o(),Ce.classList.remove("entering");for(let c of i)c.inert=!1;!l&&r&&t.cancelEntry()}}}async function Xi(e,t={}){if(Ki)return!1;let r=e==="create"||e==="join",i={op:e,...t};r||(i.token=hr);let n=r?JSON.stringify(i):null;i.requestId=r&&Fo?.signature===n&&Date.now()-Fo.time<115e3?Fo.id:uw();let a=Ei;Ki=i,document.body.classList.add("busy");let s=document.activeElement;s?.setAttribute("aria-busy","true");let o;try{if(e==="create"&&Fe==="config"&&(o=_w(t.gameType)),r&&ct&&await Gf({nickname:t.nickname,avatar:t.avatar}),o&&a!==Ei)return!1;let l=await $s(i);if(o?.received(),o?.ready&&a===Ei&&await o.ready,a!==Ei)return!1;if(Fo=null,e==="leave")return En(),!0;Q2();let c=J2(l);return Xn(),c}catch(l){if(o?.finish(!1),o=null,a!==Ei)return!1;if(Fe==="config"&&s?.isConnected&&s.focus({preventScroll:!0}),r&&l.code==="ACTIVE_ROOM"&&l.active)return Ai=l.active,qe("resumePrompt",J1(Ai)),!1;l.code==="PROFILE_CHANGED"&&await cu();let c=typeof l.code=="string";return r&&!c&&(Fo={signature:n,id:i.requestId,time:Date.now()}),!r&&["NO_SESSION","NO_ROOM"].includes(l.code)?(e==="leave"?En():ev(),!1):e==="leave"&&!c?($t("连接中断，请稍后再试"),!1):(r||Xn(0),(e!=="play"||t.action!=="vote"||c&&!["TEMPORARY","NETWORK"].includes(l.code))&&$t(c?l.message:"网络连接失败，请重试"),!1)}finally{o?.finish(a===Ei),Ki=null,s?.removeAttribute("aria-busy"),document.body.classList.remove("busy")}}function ui(e,t={}){let r=ue.room.game,{phaseId:i,gameId:n}=r;if(e==="vote"){if(Ki||!Fc(ue,i)||["sending","checking"].includes(tt.ballot))return Promise.resolve(!1);An(),tt.ballot="sending",Dr()}return Xi("play",{action:e,payload:t,phaseId:i,gameId:n}).then(a=>{!a&&e==="vote"&&Fc(ue,i)&&(tt.ballot="checking",Dr(),Xn(0)),a&&ue?.room.game?.phaseId===i&&Nt("send");let s=a&&U2(e,r,ue?.room.game);return s&&!Fe&&$t(s),a})}function yw(){let e=Fe==="round"?Hc(ue,W2):Bc(ue);if(!e||Ce.source===e)return;let t=[...Ce.querySelectorAll("details[open]")].map(n=>n.dataset.report),r=document.activeElement?.closest("details")?.dataset.report,i=Ce.scrollTop;qe(Fe,e),Ce.source=e;for(let n of Ce.querySelectorAll("[data-report]"))t.includes(n.dataset.report)&&(n.open=!0),n.dataset.report===r&&n.querySelector("summary")?.focus({preventScroll:!0});Ce.scrollTop=i}function bw(){if($i=!$i,yf($i),ko(Gt?"cipher":ue?.room.settings.gameType||"lobby"),dr("sound",$i),Nt(),Fe==="tools"){qe("tools",rf($i));return}let e=st('[data-act="sound"]'),t=document.activeElement===e;e.outerHTML=Pc($i),t&&st('[data-act="sound"]')?.focus({preventScroll:!0}),$t($i?"音效已开启":"音效已关闭")}function Mw(){let{players:e,settings:t}=ue.room,r=Object.entries(At).filter(([i])=>i!==t.gameType).map(([i,n])=>{let a=e.length<n.min||e.length>n.max;return te("other",`<span class="mini-art">${bs(i)}</span><span>${n.name}<small>${n.min}–${n.max} 人${a?" · 当前人数不符":""}</small></span>${he("right")}`,"game-row",a,'data-id="'+i+'"')}).join("");qe("switch",`<div class="sheet"><h2 id="dialog-title">换个游戏</h2><p>保留本桌 ${e.length} 人，选好后直接开始下一局。</p>${r}</div>`)}function Sw(e){let{room:t}=ue,r=Uo(ue,tt);if(t.settings.gameType==="cipher")return tt.mode?zf(tt.mode,e):qe("seat",n2(ue,e));if(["team","vote","target"].includes(r.type)){if(tt.players.includes(e))tt.players=tt.players.filter(i=>i!==e);else if(r.type==="team"){if(tt.players.length===t.game.required){$t("队员已选满");return}tt.players.push(e)}else tt.players=[e];Nt("select"),Dr()}}async function ww(){if(!ue){En();return}if(ue.room.status==="settled"){await Xi("leave");return}qe("leave",`<div class="sheet"><h2 id="dialog-title">离开房间？</h2><p>${ue.room.status==="playing"?"离开后无法重返本局。有其他真人在场时，虚拟桌友会接替你。":"你的座位会被释放。"}${yn(ue).isHost?"房主将自动交给下一位真人，最后一位离开后房间关闭。":""}</p>${te("close","留在桌边","primary")}${te("leave","确认离开","secondary")}</div>`)}function Tw(){let e=st("#talk input"),t=e.value.trim();t&&Xi("chat",{text:t}).then(r=>{r&&(e.value.trim()===t&&(e.value=""),Nt("send"))})}var Nf=M2({canOpen(){return Ki||document.hidden||Ce.open||ue?.room.status!=="playing"||ue.privateView?.actions?.lock||ue.room.game?.duel?null:ue.room.game.gameId},reveal(){qe("peek",Jr(ue,!0))},conceal(){Fe==="peek"&&Ut()}});document.addEventListener("click",async e=>{let t=e.target.closest("button[data-act]");if(!t||t.disabled)return;let{act:r,id:i,i:n}=t.dataset;if(r.startsWith("pf-"))return rv(r.slice(3),t.dataset);if((Ki||zo)&&!["close","sound","dismiss-chat"].includes(r))return;let a=ue?.room.settings.gameType;switch(r){case"retry":return location.reload();case"results":return $2();case"toolbox":return qe("tools",rf($i));case"camera":Ns=!Ns,dr("fixedView",Ns),su(!1),$t(Ns?"已固定视角":"已开启自动运镜");return;case"sound":return bw();case"models":return lu="lobby",Nt("open"),qi(1,0);case"browse":return Fe!=="config"?void 0:(lu="config",Nt("open"),qi(Number(n),0));case"compare":return Fe!=="models"||Zi>3?void 0:(j2=n==="1",Nt("select"),qi(Zi,Ta));case"section":return Nt("select"),qi(Number(n),0);case"pickModel":return Nt("select"),qi(Zi,Number(n));case"adopt":{let s=us(Zi,Ta);if(Fe!=="models"||s<0||Number(n)!==s)return;let o=Ct.nickname===oi[Ct.avatar]?oi[s]:Ct.nickname;return Bo(async()=>{await Gf({nickname:o,avatar:s}),Vs(),Nt("open"),Fe==="models"&&qi(Zi,Ta)})}case"homePiece":{let s=Ce.querySelector("[data-act=spinPiece]");return di.pieces.auto(!1),s&&(s.setAttribute("aria-pressed","false"),s.querySelector("span").textContent="自动旋转"),di.pieces.turn()}case"spinPiece":{let s=di.pieces.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"togglePrint":{q2(t,!t.closest(".role-window").classList.contains("original")),Ji();return}case"curtain":{let s=T2(ue?.room,ue?.messages||[],Number(n));if(!s)return;Nt("select"),qe("curtain",s),Ce.scrollTop=0;return}case"world":return Fe==="config"&&(bt.expanded=!!Ce.querySelector("details")?.open),Object.hasOwn(At,i)?(Nt("open"),qe("world",No(i,!!ue,Sr.matches,Ds(ue?.room)?.caption,!0,ue?0:bt.count))):void 0;case"showIsland":case"showTable":return Fe!=="world"?void 0:(Ff(),qe("world",No(a||bt.id,!!ue,Sr.matches,Ds(ue?.room)?.caption,r==="showTable",ue?0:bt.count)));case"rotate":{let s=Ce.querySelector(".observatory")?.dataset.id;if(!s)return;let o=Number(t.dataset.dir);return o?di.spin(s,o*Math.PI/4):(Ff(),di.reset(s)),Nt("select")}case"autoOrbit":{let s=di.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"close":return Vf();case"manual":return tv();case"exitManual":return dr("paper-open",null,"sessionStorage"),Gt=null,ji=[],En(),qe("config",xn(bt,Ct),!0);case"library":return ou=Fe,qe("library",b2());case"move":return zf(t.dataset.command);case"equipment":return qe("equipment",Do(ue));case"notes":return qe("notes",qc(ue));case"checkSeat":return zf("inspect",i);case"sameAim":return ui("aim",{targetId:ue.room.game.seats.find(s=>s.id===ue.me).markId});case"sortFile":{let s=Number(n);if(Wi==null)Wi=s;else{let o=[...qn];[o[s],o[Wi]]=[o[Wi],o[s]],qn=o.join(""),Wi=null}return qe("revealed",Jr(ue,!0,qn,Wi))}case"lock":return Ut(),ui("lock",{order:qn});case"keep":return Fe==="equipment"&&ue.privateView.actions.keep?.some(s=>s.item===i)?iv("keep",{item:i},t):void 0;case"pickFile":return Ew(t);case"cancelMove":return Ut(),An(),Dr();case"commit":return Aw();case"choose":return Nt("step"),B2(i);case"instructions":return kf(i,"lobby");case"history":return Lf([null]);case"older":return Oo?Lf([...ks,Oo]):void 0;case"newer":return ks.length>1?Lf(ks.slice(0,-1)):void 0;case"profile":case"editCard":return X2();case"archive":return Z2();case"resume":return fw();case"restoreBook":return qe("restoreBook",X1(!!ti));case"useBook":{if(Fe!=="confirmBook"||!Os||!ct)return;++zs;let s=Os;try{ct.use(s.key)}catch(o){return $t(o.message)}Gs(s.profile),ks=[null],Oo=null,En(),Ai=s.active,Vs(),$t("已恢复名片和对局记录");return}case"copyBook":{if(Fe!=="archive"||!ti||!ct?.key())return;try{await navigator.clipboard.writeText(ct.key()),$t("存档码已复制。请妥善保存，不要转发。")}catch{$t("请点「显示存档码」后手动复制。")}return}case"revealBook":{if(Fe!=="archive"||!ti||!ct?.key())return;let s=st("#backup-value"),o=s.parentElement.hidden;s.parentElement.hidden=!o,t.setAttribute("aria-pressed",String(o)),t.innerHTML=he("eye",16)+(o?"隐藏存档码":"显示存档码"),s.value=o?ct.key():"",o?(s.select(),Hs.arm()):Hs.disarm();return}case"bookOptions":return qe("bookOptions",Y1());case"erasePrompt":return qe("eraseBook",K1());case"forgetBook":ct&&Fe==="bookOptions"&&(Y2(),$t("已在本机退出，原云存档仍保留。"));return;case"avatarGroup":return Fe!=="profile"||t.getAttribute("aria-pressed")==="true"?void 0:(Ce.querySelectorAll(".look-tab").forEach(s=>s.setAttribute("aria-pressed",s===t)),st("#looks").innerHTML=lf(Fs.avatar,n==="1"),Nt("select"));case"avatar":{if(Fe!=="profile"||!xo(Number(n)))return;let s=st("#nickname");return s.value===oi[Fs.avatar]&&(s.value=oi[n]),Fs.avatar=Number(n),st("#pawn-choice").innerHTML=of(Fs.avatar),Ji(),Ce.querySelectorAll(".avatar-option").forEach(o=>o.setAttribute("aria-pressed",o===t)),Nt()}case"restoreTable":return Fe==="expired"&&bt?qe("config",xn(bt,Ct),!0):void 0;case"join":return qe("join",Uc(Ct,"",!!ct));case"rules":return kf(a||bt.id,a?"game":"config");case"rulesBack":return Vo==="game"?Ut():Vo==="config"?qe("config",xn(bt,Ct),!0):B2(i);case"speechMode":{if(Fe!=="config"||bt.id==="cipher")return;bt.options.free=i==="free";for(let s of Ce.querySelectorAll(".speech-options button"))s.setAttribute("aria-pressed",String(s===t));return Nt("select")}case"setCount":{if(Fe!=="config")return;let{min:s,max:o}=At[bt.id],l=Number(n);return!Number.isInteger(l)||l<s||l>o||l===bt.count?void 0:(bt.count=l,bt.expanded=!!Ce.querySelector("details")?.open,qe("config",xn(bt,Ct),!0),Nt("select"))}case"quick":case"create":{if(Fe!=="config"||!Ce.open||!bt||ue||Gt||!Ce.contains(t))return;let{id:s,count:o}=bt,l=af(bt);await Xi("create",{gameType:s,count:o,settings:l,...Ct,quick:r==="quick"});return}case"invite":{let s=["127.0.0.1","localhost","[::1]"].includes(location.hostname),o=Wd(location.href,ue.code,ct?a:null);return qe("invite",`<div class="sheet"><h2 id="dialog-title">邀请同桌</h2>
        <p>${ct?"朋友可在微信输入房间号，也可以通过链接在网页入座。":s?"当前是本机试玩。可在新标签页打开链接，模拟另一位玩家。若要用多部手机，请用局域网入口开桌。":"把链接分享给同一网络的朋友。打开后只需确认昵称，就能入座。"}</p>
        <label for="invite-link">房间号　${ue.code}</label>
        <input class="field" id="invite-link" value="${Le(o)}" readonly>
        ${te("copy-link",he("copy")+"复制邀请链接","primary")}
        ${ct&&navigator.share?te("sendInvite","系统分享","secondary"):""}</div>`)}case"sendInvite":{if(!ct||Fe!=="invite"||!navigator.share||!ue)return;try{await navigator.share({title:At[a].name+" · 圆桌密令",text:"一起玩"+At[a].name+" · 房间号 "+ue.code,url:Wd(location.href,ue.code,a)})}catch(s){s.name!=="AbortError"&&$t("可改用复制邀请链接")}return}case"copy-link":{let s=st("#invite-link");s.focus(),s.select();try{await navigator.clipboard.writeText(s.value),$t("已复制邀请链接")}catch{$t("链接已选中，可长按或用快捷键复制")}return}case"copy":try{await navigator.clipboard.writeText(ue.code),$t("已复制房间号 "+ue.code)}catch{$t("在相同网页输入房间号 "+ue.code)}return;case"exit":case"home":return ww();case"addBot":case"start":case"leave":case"rematch":return Xi(r);case"ready":return Xi("ready",{ready:!yn(ue).ready});case"replacePrompt":{let s=ue.room.players.find(l=>l.id===i&&l.disconnected);if(!s)return;let o=ue.room.status==="waiting";return qe("replace",`<div class="sheet"><h2 id="dialog-title">${o?"移出":"替换"}离线玩家？</h2>
        <p>${Le(s.nickname)} 已超过 90 秒未连接。${o?"移出后座位将空出。":"将由虚拟桌友接手，原玩家无法再回到本局。"}${s.isHost?"你将成为新房主。":""}此操作无法撤销。</p>
        ${te("replace",o?"确认移出":"确认替换","danger",!1,'data-id="'+i+'"')}${te("close","再等等","secondary")}</div>`)}case"replace":return Ut(),Xi("replace",{targetId:i,gameId:ue.room.game?.gameId||""});case"removeBot":return Xi("removeBot",{targetId:i});case"switch":return Mw();case"other":return Xi("rematch",{gameType:i});case"log":return Ce.source=Bc(ue),qe("log",Ce.source);case"round":{let s=Hc(ue,Number(n));if(!s)return;W2=Number(n),Ce.source=s,Nt("select"),qe("round",s),Ce.scrollTop=0;return}case"discussion":return Tn(!0);case"dismiss-chat":return Tn(!1);case"private":return qe("private",Jr(ue,!1));case"reveal":return Wi=null,Nt("open"),qe("revealed",Jr(ue,!0,qn));case"early":return Ut(),tt.early=!0,tt.players=[],Dr();case"cancelEarly":return An(),Dr();case"guestInfo":{let s=c2(ue,i);s&&qe("seat",s);return}case"seat":return Sw(i);case"vote":return ui("vote",{targetId:tt.players[0]});case"clearTeam":return Uo(ue,tt).type!=="team"?void 0:(tt.players=[],Nt("select"),Dr(),st(".seat.selectable")?.focus({preventScroll:!0}));case"team":return ui("selectTeam",{selectedIds:tt.players});case"approve":case"reject":{let s=r==="approve";return tt.approved=tt.approved===s?null:s,Nt("select"),Dr()}case"submitVote":return typeof tt.approved=="boolean"&&ui("vote",{approved:tt.approved});case"undoSpeech":case"endTalk":return ui(r,{});case"success":case"sabotage":return ui("mission",{success:r==="success"});case"target":{let s=ue.room.players.find(o=>o.id===tt.players[0]);return s?qe("assassinate",`<div class="sheet"><h2 id="dialog-title">确认刺杀${Le(s.nickname)}？</h2><p>猜错则好人获胜。确认后本局立即结束，无法撤销。</p>
        ${te("assassinate","确认刺杀","danger")}${te("close","重新选择","secondary")}</div>`):void 0}case"assassinate":return Ut(),ui("assassinate",{targetId:tt.players[0],early:tt.early});case"speak":return Rs(ue)?.can&&ui(a==="undercover"?"finishSpeech":"speechDone",{})}});document.addEventListener("input",e=>{if(e.target.id==="confirm-erase"&&(st("#erase-book .danger").disabled=e.target.value!=="删除"),e.target.id==="find-item"){let t=new Set(x2(e.target.value).map(i=>i[1])),r=Array.from(Ce.querySelectorAll("details"));r.forEach(i=>{i.hidden=!t.has(i.dataset.item)}),st("#match-count").textContent=t.size+" / "+r.length,Ce.querySelector(".no-hits").hidden=t.size>0}e.target.id==="room-number"&&(e.target.value=e.target.value.replace(/\D/g,"").slice(0,6),st("#join .primary").disabled=e.target.value.length!==6)});document.addEventListener("change",e=>{Fe==="config"&&e.target.dataset.opt&&(bt.options[e.target.dataset.opt]=e.target.checked,Ce.querySelector(".lineup").innerHTML=nf(bt),Nt("select"))});document.addEventListener("submit",async e=>{if(e.preventDefault(),Ki||zo)return;let t=e.target;if(t.id==="restore-book"&&ct&&Fe==="restoreBook")return Bo(async()=>{let n=await ct.preview(t.elements.pass.value);Fe!=="restoreBook"||!t.isConnected||document.hidden||(Os=n,qe("confirmBook",Z1(n.profile)))});if(t.id==="erase-book"&&ct&&Fe==="eraseBook"&&t.elements.confirm.value==="删除")return Bo(async()=>{await $s({op:"erase",confirm:"erase-my-archive"}),Y2(),$t("你的云存档已删除")});if(t.id==="talk")return Tw();if(t.id==="seat-name")return rv("name",{value:t.elements.nickname.value});let r=t.elements.nickname?.value.trim();if(!r||!r.replace(/[<>]/g,"").trim())return $t("请输入昵称");let i={nickname:r.replace(/[<>]/g,"").trim(),avatar:t.id==="join"?Ct.avatar:Fs.avatar};if(t.id==="join"){if(!await Xi("join",{...i,code:t.elements.code.value}))return;history.replaceState(null,"",V2)}if(t.id==="join"&&!ct&&Gs(i),t.id==="profile")return Bo(async()=>{await Gf(i),t.isConnected&&Ut(),Vs(),$t(ct?"名片已保存到云端":"名片已更新")})});function Ff(){di.auto(!1);let e=Ce.querySelector(".auto-orbit");e&&(e.setAttribute("aria-pressed","false"),e.querySelector("span").textContent="自动旋转")}Sr.addEventListener?.("change",()=>{if(Sr.matches&&Ff(),Fe==="config"&&Bf(),ue&&su(!0),Fe==="models"&&qi(Zi,Ta),Fe==="world"){let e=ue?.room.settings.gameType||bt.id,t=!!Ce.querySelector(".complete-board");qe("world",No(e,!!ue,Sr.matches,Ds(ue?.room)?.caption,t,ue?0:bt.count))}});document.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){if(Fe==="models"){e.preventDefault();let t=Ps[Zi].items.length;qi(Zi,(Ta+t+(e.key==="ArrowLeft"?-1:1))%t);return}if(Fe==="curtain"){e.preventDefault(),Ce.querySelectorAll("[data-act=curtain]")[e.key==="ArrowLeft"?0:1]?.click();return}Fe==="world"&&(e.preventDefault(),di.spin(Ce.querySelector(".observatory").dataset.id,(e.key==="ArrowLeft"?-1:1)*Math.PI/5))}});document.addEventListener("visibilitychange",()=>{document.hidden?(fi=!!hr,Fe==="seat"&&Ut(),Xn()):hr&&Xn(0)});window.addEventListener("online",()=>{hr?Xn(0):Gt||cu()});window.addEventListener("storage",e=>{ct&&(e.key===ct.storageName||e.key===null)&&(dr("seat",null,"sessionStorage"),dr("profile",null),dr("revision",null),location.reload())});document.addEventListener("keydown",e=>{e.key==="Escape"&&!Ce.open&&Tn(!1)});if(hr)Vr.innerHTML='<main class="lobby">'+jf()+"</main>",Wf();else{En();let e=new URL(location.href).searchParams,t=e.get("room"),r=pi("paper-open",null,"sessionStorage");if(/^\d{6}$/.test(t||""))qe("join",Uc(Ct,t,!!ct));else if(e.get("view")==="join")qe("join",Uc(Ct,"",!!ct));else if(e.get("view")==="court")qi(1,0);else if(e.get("view")==="models")qi(cr(Ct.avatar).chapter,cr(Ct.avatar).index);else if(Object.hasOwn(At,e.get("table")||"")){let i=e.get("table"),n=At[i],a=Number(e.get("count")),s=Number.isInteger(a)&&a>=n.min&&a<=n.max?a:5;bt=Dc(i,s),qe("world",No(i,!1,Sr.matches,"",!0,s))}else Number.isInteger(r)&&r>=4&&r<=8&&(bt=Dc("cipher",r),tv());Gt||cu()}function tv(e=!1){Ut();let t=bt.count,r=pi("assistant."+t,pi("assistant",null,"sessionStorage"),"sessionStorage");Gt=!e&&r?.count===t&&r.players?.length===t?r:Sf(t),dr("paper-open",t,"sessionStorage");let i=pi("undo."+t,[],"sessionStorage");ji=Array.isArray(i)&&!e?i.filter(n=>n?.count===t&&n.players?.length===t).slice(-50):[],Bs.stop(),ko("cipher"),document.title="实体桌助手 · 无间风云",Vr.innerHTML=wf(Gt,ji.length>0),Ji()}function rv(e,{i:t,value:r}){if(Gt){if(e==="edit")return tu=Number(t),qe("manualSeat",Tf(Gt,tu));if(e==="reset")return qe("reset",`<div class="sheet"><h2 id="dialog-title">重新摆桌？</h2><p>将重置本桌公开标记，保留称呼。可撤销上一步。</p>
      ${te("pf-new","确认重置","primary")}${te("close","取消","secondary")}</div>`);if(e==="undo"){if(!ji.length)return;Gt=ji.pop()}else{let i=e==="new"?Sf(Gt.count):y2(Gt,e,tu,r);if(i===Gt)return;e==="new"&&(i.players.forEach((n,a)=>{n.name=Gt.players[a].name}),Ut()),ji.push(Gt),ji.length>50&&ji.shift(),Gt=i}dr("assistant."+Gt.count,Gt,"sessionStorage"),dr("undo."+Gt.count,ji,"sessionStorage"),Vr.innerHTML=wf(Gt,!!ji.length),Ji(),(e==="give"||e==="name"||e==="coffee")&&Ut(),Fe==="manualSeat"&&qe("manualSeat",Tf(Gt,tu)),Nt(e==="next"?"phase":"select")}}function zf(e,t=""){let r=ue?.privateView?.actions?.[e];if(!r?.length)return Ut(),$t("当前行动已更新，请重新选择");if(e==="pass")return ui("pass");if(e==="fire"&&(t=r[0].targetId),!(t&&!r.some(i=>i.targetId===t))){if(Ut(),An(),tt.mode=e,tt.player=t,!t&&r.some(i=>i.targetId)){Dr();return}qe("move",jc(ue,tt).html)}}function Ew(e){if(Fe!=="move"||e.disabled)return;let{key:t,i:r}=e.dataset,i=Number(r);if(!["own","slot","recipient"].includes(t)||tt[t]===i)return;Hs.arm(),tt[t]=i;let{ready:n,message:a}=jc(ue,tt);for(let o of Ce.querySelectorAll('[data-act="pickFile"]')){let l=tt[o.dataset.key]===Number(o.dataset.i);o.setAttribute("aria-pressed",String(l)),o.classList.toggle("chosen",l)}let s=Ce.querySelector("[data-cost]");s&&(s.textContent=a),Ce.querySelector('[data-act="commit"]').disabled=!n}async function iv(e,t,r){let i=Cf(e,t),n=ue.room.game,a=wa={gameId:n.gameId},s=r?.closest(".kit-list>div"),o=r||Ce.querySelector('[data-act="commit"]'),l=o.textContent;o.textContent=i==="kept"?"正在收好…":i==="equipment"?"正在领取…":"正在查验…",s?.classList.add("keeping"),Ce.classList.add("submitting");let c=await ui(e,t);if(a!==wa)return;wa=null,o.textContent=l,Ce.classList.remove("submitting"),s?.classList.remove("keeping");let h=ue?.room.game;if(document.hidden||h?.gameId!==n.gameId||h.duel||ue.room.status!=="playing"||!ue.privateView.alive){Ut();return}if(!c){n.phaseId!==h.phaseId&&Ut();return}if(An(),Dr(),i==="notes")return qe("notes",qc(ue));if(i==="find"){let d=k2(ue,t);if(d)return Sa=d,qe("find",i2(ue,d))}else if(i==="equipment")return qe("equipment",Do(ue,!0));if(Ut(),i==="kept"&&ue.privateView.hand[0]?.id===t.item&&!Sr.matches){let d=st(".my-seat .gear-action");d?.classList.add("stowed"),d?.addEventListener("animationend",()=>d.classList.remove("stowed"),{once:!0})}}async function Aw(){if(Fe!=="move")return;let{ready:e}=jc(ue,tt);if(!e)return;let t=tt.mode,r=ue.room.game.gameId;if(Cf(t,e))return iv(t,e);Ut(),An(),Dr(),!(!await ui(t,e)||ue?.room.game?.gameId!==r||ue.room.status!=="playing"||ue.room.game.duel||document.hidden)&&(e.item==="split"||e.item==="swap")&&qe("private",Jr(ue,!1))}
