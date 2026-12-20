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
*/var cv=0,Kf=1,uv=2,im=1,Xh=2,sn=3,On=0,vr=1,lr=2,Nn=0,Pi=1,Di=2,Jf=3,Qf=4,hv=5,ia=100,dv=101,fv=102,pv=103,mv=104,gv=200,vv=201,xv=202,_v=203,rh=204,ih=205,yv=206,bv=207,Mv=208,Sv=209,wv=210,Tv=211,Ev=212,Av=213,Cv=214,nh=0,ah=1,sh=2,Ja=3,oh=4,lh=5,ch=6,uh=7,Zh=0,Rv=1,Lv=2,Fn=0,Iv=1,Pv=2,Dv=3,Uv=4,kv=5,Nv=6,Fv=7,nm=300,Qa=301,es=302,hh=303,dh=304,Nl=306,fh=1e3,aa=1001,ph=1002,Zr=1003,zv=1004,Yo=1005,ai=1006,yu=1007,sa=1008,Ui=1009,am=1010,sm=1011,no=1012,Yh=1013,cn=1014,on=1015,co=1016,Kh=1017,Jh=1018,ao=1020,om=35902,lm=35899,cm=1021,um=1022,xi=1023,so=1026,oo=1027,hm=1028,Qh=1029,dm=1030,ed=1031,td=1033,Sl=33776,wl=33777,Tl=33778,El=33779,mh=35840,gh=35841,vh=35842,xh=35843,_h=36196,yh=37492,bh=37496,Mh=37808,Sh=37809,wh=37810,Th=37811,Eh=37812,Ah=37813,Ch=37814,Rh=37815,Lh=37816,Ih=37817,Ph=37818,Dh=37819,Uh=37820,kh=37821,Nh=36492,Fh=36494,zh=36495,Oh=36283,Hh=36284,Bh=36285,Vh=36286,Ll=2300,Gh=2301,bu=2302,ep=2400,tp=2401,rp=2402,Ov=3200,Hv=3201,fm=0,Bv=1,kn="",or="srgb",ts="srgb-linear",Il="linear",zt="srgb",Ca=7680,ip=519,Vv=512,Gv=513,$v=514,pm=515,Wv=516,jv=517,qv=518,Xv=519,$h=35044,hn=35048,np="300 es",Ii=2e3,Pl=2001,is=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){let r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){let r=this._listeners;if(r===void 0)return;let i=r[e];if(i!==void 0){let n=i.indexOf(t);n!==-1&&i.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let r=t[e.type];if(r!==void 0){e.target=this;let i=r.slice(0);for(let n=0,a=i.length;n<a;n++)i[n].call(this,e);e.target=null}}},Rr=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Mu=Math.PI/180,Wh=180/Math.PI;function zn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rr[e&255]+Rr[e>>8&255]+Rr[e>>16&255]+Rr[e>>24&255]+"-"+Rr[t&255]+Rr[t>>8&255]+"-"+Rr[t>>16&15|64]+Rr[t>>24&255]+"-"+Rr[r&63|128]+Rr[r>>8&255]+"-"+Rr[r>>16&255]+Rr[r>>24&255]+Rr[i&255]+Rr[i>>8&255]+Rr[i>>16&255]+Rr[i>>24&255]).toLowerCase()}function St(e,t,r){return Math.max(t,Math.min(r,e))}function Zv(e,t){return(e%t+t)%t}function Su(e,t,r){return(1-r)*e+r*t}function Li(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Ot(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var st=class mm{constructor(t=0,r=0){mm.prototype.isVector2=!0,this.x=t,this.y=r}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,r){return this.x=t,this.y=r,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let r=this.x,i=this.y,n=t.elements;return this.x=n[0]*r+n[3]*i+n[6],this.y=n[1]*r+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,r){return this.x=St(this.x,t.x,r.x),this.y=St(this.y,t.y,r.y),this}clampScalar(t,r){return this.x=St(this.x,t,r),this.y=St(this.y,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(St(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y;return r*r+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this}rotateAround(t,r){let i=Math.cos(r),n=Math.sin(r),a=this.x-t.x,s=this.y-t.y;return this.x=a*i-s*n+t.x,this.y=a*n+s*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_i=class{constructor(e=0,t=0,r=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=i}static slerpFlat(e,t,r,i,n,a,s){let o=r[i+0],l=r[i+1],c=r[i+2],h=r[i+3],d=n[a+0],p=n[a+1],x=n[a+2],v=n[a+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(s===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=v;return}if(h!==v||o!==d||l!==p||c!==x){let m=1-s,g=o*d+l*p+c*x+h*v,u=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let _=Math.sqrt(y),M=Math.atan2(_,g*u);m=Math.sin(m*M)/_,s=Math.sin(s*M)/_}let f=s*u;if(o=o*m+d*f,l=l*m+p*f,c=c*m+x*f,h=h*m+v*f,m===1-s){let _=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=_,l*=_,c*=_,h*=_}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,r,i,n,a){let s=r[i],o=r[i+1],l=r[i+2],c=r[i+3],h=n[a],d=n[a+1],p=n[a+2],x=n[a+3];return e[t]=s*x+c*h+o*p-l*d,e[t+1]=o*x+c*d+l*h-s*p,e[t+2]=l*x+c*p+s*d-o*h,e[t+3]=c*x-s*h-o*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,i){return this._x=e,this._y=t,this._z=r,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let r=e._x,i=e._y,n=e._z,a=e._order,s=Math.cos,o=Math.sin,l=s(r/2),c=s(i/2),h=s(n/2),d=o(r/2),p=o(i/2),x=o(n/2);switch(a){case"XYZ":this._x=d*c*h+l*p*x,this._y=l*p*h-d*c*x,this._z=l*c*x+d*p*h,this._w=l*c*h-d*p*x;break;case"YXZ":this._x=d*c*h+l*p*x,this._y=l*p*h-d*c*x,this._z=l*c*x-d*p*h,this._w=l*c*h+d*p*x;break;case"ZXY":this._x=d*c*h-l*p*x,this._y=l*p*h+d*c*x,this._z=l*c*x+d*p*h,this._w=l*c*h-d*p*x;break;case"ZYX":this._x=d*c*h-l*p*x,this._y=l*p*h+d*c*x,this._z=l*c*x-d*p*h,this._w=l*c*h+d*p*x;break;case"YZX":this._x=d*c*h+l*p*x,this._y=l*p*h+d*c*x,this._z=l*c*x-d*p*h,this._w=l*c*h-d*p*x;break;case"XZY":this._x=d*c*h-l*p*x,this._y=l*p*h-d*c*x,this._z=l*c*x+d*p*h,this._w=l*c*h+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let r=t/2,i=Math.sin(r);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,r=t[0],i=t[4],n=t[8],a=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=r+s+h;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(c-o)*p,this._y=(n-l)*p,this._z=(a-i)*p}else if(r>s&&r>h){let p=2*Math.sqrt(1+r-s-h);this._w=(c-o)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(n+l)/p}else if(s>h){let p=2*Math.sqrt(1+s-r-h);this._w=(n-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(o+c)/p}else{let p=2*Math.sqrt(1+h-r-s);this._w=(a-i)/p,this._x=(n+l)/p,this._y=(o+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let r=this.angleTo(e);if(r===0)return this;let i=Math.min(1,t/r);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let r=e._x,i=e._y,n=e._z,a=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=r*c+a*s+i*l-n*o,this._y=i*c+a*o+n*s-r*l,this._z=n*c+a*l+r*o-i*s,this._w=a*c-r*s-i*o-n*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let r=this._x,i=this._y,n=this._z,a=this._w,s=a*e._w+r*e._x+i*e._y+n*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=r,this._y=i,this._z=n,this;let o=1-s*s;if(o<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*r+t*this._x,this._y=p*i+t*this._y,this._z=p*n+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,s),h=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=a*h+this._w*d,this._x=r*h+this._x*d,this._y=i*h+this._y*d,this._z=n*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),i=Math.sqrt(1-r),n=Math.sqrt(r);return this.set(i*Math.sin(e),i*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class gm{constructor(t=0,r=0,i=0){gm.prototype.isVector3=!0,this.x=t,this.y=r,this.z=i}set(t,r,i){return i===void 0&&(i=this.z),this.x=t,this.y=r,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,r){return this.x=t.x*r.x,this.y=t.y*r.y,this.z=t.z*r.z,this}applyEuler(t){return this.applyQuaternion(ap.setFromEuler(t))}applyAxisAngle(t,r){return this.applyQuaternion(ap.setFromAxisAngle(t,r))}applyMatrix3(t){let r=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*r+a[3]*i+a[6]*n,this.y=a[1]*r+a[4]*i+a[7]*n,this.z=a[2]*r+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let r=this.x,i=this.y,n=this.z,a=t.elements,s=1/(a[3]*r+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*r+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*r+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*r+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(t){let r=this.x,i=this.y,n=this.z,a=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*n-o*i),h=2*(o*r-a*n),d=2*(a*i-s*r);return this.x=r+l*c+s*d-o*h,this.y=i+l*h+o*c-a*d,this.z=n+l*d+a*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let r=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*r+a[4]*i+a[8]*n,this.y=a[1]*r+a[5]*i+a[9]*n,this.z=a[2]*r+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,r){return this.x=St(this.x,t.x,r.x),this.y=St(this.y,t.y,r.y),this.z=St(this.z,t.z,r.z),this}clampScalar(t,r){return this.x=St(this.x,t,r),this.y=St(this.y,t,r),this.z=St(this.z,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,r){let i=t.x,n=t.y,a=t.z,s=r.x,o=r.y,l=r.z;return this.x=n*l-a*o,this.y=a*s-i*l,this.z=i*o-n*s,this}projectOnVector(t){let r=t.lengthSq();if(r===0)return this.set(0,0,0);let i=t.dot(this)/r;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wu.copy(this).projectOnVector(t),this.sub(wu)}reflect(t){return this.sub(wu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let r=Math.sqrt(this.lengthSq()*t.lengthSq());if(r===0)return Math.PI/2;let i=this.dot(t)/r;return Math.acos(St(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let r=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return r*r+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,r,i){let n=Math.sin(r)*t;return this.x=n*Math.sin(i),this.y=Math.cos(r)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,r,i){return this.x=t*Math.sin(r),this.y=i,this.z=t*Math.cos(r),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this}setFromMatrixScale(t){let r=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=r,this.y=i,this.z=n,this}setFromMatrixColumn(t,r){return this.fromArray(t.elements,r*4)}setFromMatrix3Column(t,r){return this.fromArray(t.elements,r*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,r=Math.random()*2-1,i=Math.sqrt(1-r*r);return this.x=i*Math.cos(t),this.y=r,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},wu=new X,ap=new _i,mt=class vm{constructor(t,r,i,n,a,s,o,l,c){vm.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,r,i,n,a,s,o,l,c)}set(t,r,i,n,a,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=r,h[4]=a,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],this}extractBasis(t,r,i){return t.setFromMatrix3Column(this,0),r.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let r=t.elements;return this.set(r[0],r[4],r[8],r[1],r[5],r[9],r[2],r[6],r[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,n=r.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],p=i[2],x=i[5],v=i[8],m=n[0],g=n[3],u=n[6],y=n[1],f=n[4],_=n[7],M=n[2],b=n[5],S=n[8];return a[0]=s*m+o*y+l*M,a[3]=s*g+o*f+l*b,a[6]=s*u+o*_+l*S,a[1]=c*m+h*y+d*M,a[4]=c*g+h*f+d*b,a[7]=c*u+h*_+d*S,a[2]=p*m+x*y+v*M,a[5]=p*g+x*f+v*b,a[8]=p*u+x*_+v*S,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[3]*=t,r[6]*=t,r[1]*=t,r[4]*=t,r[7]*=t,r[2]*=t,r[5]*=t,r[8]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return r*s*h-r*o*c-i*a*h+i*o*l+n*a*c-n*s*l}invert(){let t=this.elements,r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,p=o*l-h*a,x=c*a-s*l,v=r*d+i*p+n*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/v;return t[0]=d*m,t[1]=(n*c-h*i)*m,t[2]=(o*i-n*s)*m,t[3]=p*m,t[4]=(h*r-n*l)*m,t[5]=(n*a-o*r)*m,t[6]=x*m,t[7]=(i*l-c*r)*m,t[8]=(s*r-i*a)*m,this}transpose(){let t,r=this.elements;return t=r[1],r[1]=r[3],r[3]=t,t=r[2],r[2]=r[6],r[6]=t,t=r[5],r[5]=r[7],r[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let r=this.elements;return t[0]=r[0],t[1]=r[3],t[2]=r[6],t[3]=r[1],t[4]=r[4],t[5]=r[7],t[6]=r[2],t[7]=r[5],t[8]=r[8],this}setUvTransform(t,r,i,n,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+t,-n*c,n*l,-n*(-c*s+l*o)+o+r,0,0,1),this}scale(t,r){return this.premultiply(Tu.makeScale(t,r)),this}rotate(t){return this.premultiply(Tu.makeRotation(-t)),this}translate(t,r){return this.premultiply(Tu.makeTranslation(t,r)),this}makeTranslation(t,r){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,r,0,0,1),this}makeRotation(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,i,r,0,0,0,1),this}makeScale(t,r){return this.set(t,0,0,0,r,0,0,0,1),this}equals(t){let r=this.elements,i=t.elements;for(let n=0;n<9;n++)if(r[n]!==i[n])return!1;return!0}fromArray(t,r=0){for(let i=0;i<9;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tu=new mt;function xm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Dl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Yv(){let e=Dl("canvas");return e.style.display="block",e}var sp={};function lo(e){e in sp||(sp[e]=!0,console.warn(e))}function Kv(e,t,r){return new Promise(function(i,n){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:n();break;case e.TIMEOUT_EXPIRED:setTimeout(a,r);break;default:i()}}setTimeout(a,r)})}var op=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lp=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jv(){let e={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===zt&&(n.r=ln(n.r),n.g=ln(n.g),n.b=ln(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===zt&&(n.r=Ka(n.r),n.g=Ka(n.g),n.b=Ka(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===kn?Il:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return lo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return lo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(n,a)}},t=[.64,.33,.3,.6,.15,.06],r=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[ts]:{primaries:t,whitePoint:i,transfer:Il,toXYZ:op,fromXYZ:lp,luminanceCoefficients:r,workingColorSpaceConfig:{unpackColorSpace:or},outputColorSpaceConfig:{drawingBufferColorSpace:or}},[or]:{primaries:t,whitePoint:i,transfer:zt,toXYZ:op,fromXYZ:lp,luminanceCoefficients:r,outputColorSpaceConfig:{drawingBufferColorSpace:or}}}),e}var It=Jv();function ln(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ka(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ra,Qv=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Ra===void 0&&(Ra=Dl("canvas")),Ra.width=e.width,Ra.height=e.height;let i=Ra.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),r=Ra}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Dl("canvas");t.width=e.width,t.height=e.height;let r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);let i=r.getImageData(0,0,e.width,e.height),n=i.data;for(let a=0;a<n.length;a++)n[a]=ln(n[a]/255)*255;return r.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(ln(t[r]/255)*255):t[r]=ln(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ex=0,rd=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=zn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let r={uuid:this.uuid,url:""},i=this.data;if(i!==null){let n;if(Array.isArray(i)){n=[];for(let a=0,s=i.length;a<s;a++)i[a].isDataTexture?n.push(Eu(i[a].image)):n.push(Eu(i[a]))}else n=Eu(i);r.url=n}return t||(e.images[this.uuid]=r),r}};function Eu(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Qv.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var tx=0,Au=new X,yi=class Al extends is{constructor(t=Al.DEFAULT_IMAGE,r=Al.DEFAULT_MAPPING,i=aa,n=aa,a=ai,s=sa,o=xi,l=Ui,c=Al.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=zn(),this.name="",this.source=new rd(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Au).x}get height(){return this.source.getSize(Au).y}get depth(){return this.source.getSize(Au).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,r){this.updateRanges.push({start:t,count:r})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let r in t){let i=t[r];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${r}' has value of undefined.`);continue}let n=this[r];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${r}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[r]=i}}toJSON(t){let r=t===void 0||typeof t=="string";if(!r&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),r||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fh:t.x=t.x-Math.floor(t.x);break;case aa:t.x=t.x<0?0:1;break;case ph:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fh:t.y=t.y-Math.floor(t.y);break;case aa:t.y=t.y<0?0:1;break;case ph:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yi.DEFAULT_IMAGE=null;yi.DEFAULT_MAPPING=nm;yi.DEFAULT_ANISOTROPY=1;var Tt=class _m{constructor(t=0,r=0,i=0,n=1){_m.prototype.isVector4=!0,this.x=t,this.y=r,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,r,i,n){return this.x=t,this.y=r,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,r){switch(t){case 0:this.x=r;break;case 1:this.y=r;break;case 2:this.z=r;break;case 3:this.w=r;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,r){return this.x=t.x+r.x,this.y=t.y+r.y,this.z=t.z+r.z,this.w=t.w+r.w,this}addScaledVector(t,r){return this.x+=t.x*r,this.y+=t.y*r,this.z+=t.z*r,this.w+=t.w*r,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,r){return this.x=t.x-r.x,this.y=t.y-r.y,this.z=t.z-r.z,this.w=t.w-r.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let r=this.x,i=this.y,n=this.z,a=this.w,s=t.elements;return this.x=s[0]*r+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*r+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*r+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*r+s[7]*i+s[11]*n+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let r=Math.sqrt(1-t.w*t.w);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/r,this.y=t.y/r,this.z=t.z/r),this}setAxisAngleFromRotationMatrix(t){let r,i,n,a,s=t.elements,o=s[0],l=s[4],c=s[8],h=s[1],d=s[5],p=s[9],x=s[2],v=s[6],m=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-x)<.01&&Math.abs(p-v)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+x)<.1&&Math.abs(p+v)<.1&&Math.abs(o+d+m-3)<.1)return this.set(1,0,0,0),this;r=Math.PI;let u=(o+1)/2,y=(d+1)/2,f=(m+1)/2,_=(l+h)/4,M=(c+x)/4,b=(p+v)/4;return u>y&&u>f?u<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(u),n=_/i,a=M/i):y>f?y<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(y),i=_/n,a=b/n):f<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(f),i=M/a,n=b/a),this.set(i,n,a,r),this}let g=Math.sqrt((v-p)*(v-p)+(c-x)*(c-x)+(h-l)*(h-l));return Math.abs(g)<.001&&(g=1),this.x=(v-p)/g,this.y=(c-x)/g,this.z=(h-l)/g,this.w=Math.acos((o+d+m-1)/2),this}setFromMatrixPosition(t){let r=t.elements;return this.x=r[12],this.y=r[13],this.z=r[14],this.w=r[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,r){return this.x=St(this.x,t.x,r.x),this.y=St(this.y,t.y,r.y),this.z=St(this.z,t.z,r.z),this.w=St(this.w,t.w,r.w),this}clampScalar(t,r){return this.x=St(this.x,t,r),this.y=St(this.y,t,r),this.z=St(this.z,t,r),this.w=St(this.w,t,r),this}clampLength(t,r){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,t,r))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,r){return this.x+=(t.x-this.x)*r,this.y+=(t.y-this.y)*r,this.z+=(t.z-this.z)*r,this.w+=(t.w-this.w)*r,this}lerpVectors(t,r,i){return this.x=t.x+(r.x-t.x)*i,this.y=t.y+(r.y-t.y)*i,this.z=t.z+(r.z-t.z)*i,this.w=t.w+(r.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,r=0){return this.x=t[r],this.y=t[r+1],this.z=t[r+2],this.w=t[r+3],this}toArray(t=[],r=0){return t[r]=this.x,t[r+1]=this.y,t[r+2]=this.z,t[r+3]=this.w,t}fromBufferAttribute(t,r){return this.x=t.getX(r),this.y=t.getY(r),this.z=t.getZ(r),this.w=t.getW(r),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rx=class extends is{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let i={width:e,height:t,depth:r.depth},n=new yi(i);this.textures=[];let a=r.count;for(let s=0;s<a;s++)this.textures[s]=n.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview}_setTextureOptions(e={}){let t={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let i=0,n=this.textures.length;i<n;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=r,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new rd(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},un=class extends rx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}},ym=class extends yi{constructor(e=null,t=1,r=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Zr,this.minFilter=Zr,this.wrapR=aa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ix=class extends yi{constructor(e=null,t=1,r=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:i},this.magFilter=Zr,this.minFilter=Zr,this.wrapR=aa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},oa=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let r=mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let r=e.geometry;if(r!==void 0){let n=r.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=n.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,mi):mi.fromBufferAttribute(n,a),mi.applyMatrix4(e.matrixWorld),this.expandByPoint(mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ko.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Ko.copy(r.boundingBox)),Ko.applyMatrix4(e.matrixWorld),this.union(Ko)}let i=e.children;for(let n=0,a=i.length;n<a;n++)this.expandByObject(i[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mi),mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Jo.subVectors(this.max,Xs),La.subVectors(e.a,Xs),Ia.subVectors(e.b,Xs),Pa.subVectors(e.c,Xs),Rn.subVectors(Ia,La),Ln.subVectors(Pa,Ia),Zn.subVectors(La,Pa);let t=[0,-Rn.z,Rn.y,0,-Ln.z,Ln.y,0,-Zn.z,Zn.y,Rn.z,0,-Rn.x,Ln.z,0,-Ln.x,Zn.z,0,-Zn.x,-Rn.y,Rn.x,0,-Ln.y,Ln.x,0,-Zn.y,Zn.x,0];return!Cu(t,La,Ia,Pa,Jo)||(t=[1,0,0,0,1,0,0,0,1],!Cu(t,La,Ia,Pa,Jo))?!1:(Qo.crossVectors(Rn,Ln),t=[Qo.x,Qo.y,Qo.z],Cu(t,La,Ia,Pa,Jo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(en[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),en[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),en[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),en[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),en[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),en[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),en[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),en[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(en),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},en=[new X,new X,new X,new X,new X,new X,new X,new X],mi=new X,Ko=new oa,La=new X,Ia=new X,Pa=new X,Rn=new X,Ln=new X,Zn=new X,Xs=new X,Jo=new X,Qo=new X,Yn=new X;function Cu(e,t,r,i,n){for(let a=0,s=e.length-3;a<=s;a+=3){Yn.fromArray(e,a);let o=n.x*Math.abs(Yn.x)+n.y*Math.abs(Yn.y)+n.z*Math.abs(Yn.z),l=t.dot(Yn),c=r.dot(Yn),h=i.dot(Yn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nx=new oa,Zs=new X,Ru=new X,Fl=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let r=this.center;t!==void 0?r.copy(t):nx.setFromPoints(e).getCenter(r);let i=0;for(let n=0,a=e.length;n<a;n++)i=Math.max(i,r.distanceToSquared(e[n]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Zs.subVectors(e,this.center);let t=Zs.lengthSq();if(t>this.radius*this.radius){let r=Math.sqrt(t),i=(r-this.radius)*.5;this.center.addScaledVector(Zs,i/r),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ru.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Zs.copy(e.center).add(Ru)),this.expandByPoint(Zs.copy(e.center).sub(Ru))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},tn=new X,Lu=new X,el=new X,In=new X,Iu=new X,tl=new X,Pu=new X,bm=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,tn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=tn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(tn.copy(this.origin).addScaledVector(this.direction,t),tn.distanceToSquared(e))}distanceSqToSegment(e,t,r,i){Lu.copy(e).add(t).multiplyScalar(.5),el.copy(t).sub(e).normalize(),In.copy(this.origin).sub(Lu);let n=e.distanceTo(t)*.5,a=-this.direction.dot(el),s=In.dot(this.direction),o=-In.dot(el),l=In.lengthSq(),c=Math.abs(1-a*a),h,d,p,x;if(c>0)if(h=a*o-s,d=a*s-o,x=n*c,h>=0)if(d>=-x)if(d<=x){let v=1/c;h*=v,d*=v,p=h*(h+a*d+2*s)+d*(a*h+d+2*o)+l}else d=n,h=Math.max(0,-(a*d+s)),p=-h*h+d*(d+2*o)+l;else d=-n,h=Math.max(0,-(a*d+s)),p=-h*h+d*(d+2*o)+l;else d<=-x?(h=Math.max(0,-(-a*n+s)),d=h>0?-n:Math.min(Math.max(-n,-o),n),p=-h*h+d*(d+2*o)+l):d<=x?(h=0,d=Math.min(Math.max(-n,-o),n),p=d*(d+2*o)+l):(h=Math.max(0,-(a*n+s)),d=h>0?n:Math.min(Math.max(-n,-o),n),p=-h*h+d*(d+2*o)+l);else d=a>0?-n:n,h=Math.max(0,-(a*d+s)),p=-h*h+d*(d+2*o)+l;return r&&r.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Lu).addScaledVector(el,d),p}intersectSphere(e,t){tn.subVectors(e.center,this.origin);let r=tn.dot(this.direction),i=tn.dot(tn)-r*r,n=e.radius*e.radius;if(i>n)return null;let a=Math.sqrt(n-i),s=r-a,o=r+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){let r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,i,n,a,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(r=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(r=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),c>=0?(n=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(n=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),r>a||n>i||((n>r||isNaN(r))&&(r=n),(a<i||isNaN(i))&&(i=a),h>=0?(s=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(s=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),r>o||s>i)||((s>r||r!==r)&&(r=s),(o<i||i!==i)&&(i=o),i<0)?null:this.at(r>=0?r:i,t)}intersectsBox(e){return this.intersectBox(e,tn)!==null}intersectTriangle(e,t,r,i,n){Iu.subVectors(t,e),tl.subVectors(r,e),Pu.crossVectors(Iu,tl);let a=this.direction.dot(Pu),s;if(a>0){if(i)return null;s=1}else if(a<0)s=-1,a=-a;else return null;In.subVectors(this.origin,e);let o=s*this.direction.dot(tl.crossVectors(In,tl));if(o<0)return null;let l=s*this.direction.dot(Iu.cross(In));if(l<0||o+l>a)return null;let c=-s*In.dot(Pu);return c<0?null:this.at(c/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class jh{constructor(t,r,i,n,a,s,o,l,c,h,d,p,x,v,m,g){jh.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,r,i,n,a,s,o,l,c,h,d,p,x,v,m,g)}set(t,r,i,n,a,s,o,l,c,h,d,p,x,v,m,g){let u=this.elements;return u[0]=t,u[4]=r,u[8]=i,u[12]=n,u[1]=a,u[5]=s,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=p,u[3]=x,u[7]=v,u[11]=m,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jh().fromArray(this.elements)}copy(t){let r=this.elements,i=t.elements;return r[0]=i[0],r[1]=i[1],r[2]=i[2],r[3]=i[3],r[4]=i[4],r[5]=i[5],r[6]=i[6],r[7]=i[7],r[8]=i[8],r[9]=i[9],r[10]=i[10],r[11]=i[11],r[12]=i[12],r[13]=i[13],r[14]=i[14],r[15]=i[15],this}copyPosition(t){let r=this.elements,i=t.elements;return r[12]=i[12],r[13]=i[13],r[14]=i[14],this}setFromMatrix3(t){let r=t.elements;return this.set(r[0],r[3],r[6],0,r[1],r[4],r[7],0,r[2],r[5],r[8],0,0,0,0,1),this}extractBasis(t,r,i){return t.setFromMatrixColumn(this,0),r.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,r,i){return this.set(t.x,r.x,i.x,0,t.y,r.y,i.y,0,t.z,r.z,i.z,0,0,0,0,1),this}extractRotation(t){let r=this.elements,i=t.elements,n=1/Da.setFromMatrixColumn(t,0).length(),a=1/Da.setFromMatrixColumn(t,1).length(),s=1/Da.setFromMatrixColumn(t,2).length();return r[0]=i[0]*n,r[1]=i[1]*n,r[2]=i[2]*n,r[3]=0,r[4]=i[4]*a,r[5]=i[5]*a,r[6]=i[6]*a,r[7]=0,r[8]=i[8]*s,r[9]=i[9]*s,r[10]=i[10]*s,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromEuler(t){let r=this.elements,i=t.x,n=t.y,a=t.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let p=s*h,x=s*d,v=o*h,m=o*d;r[0]=l*h,r[4]=-l*d,r[8]=c,r[1]=x+v*c,r[5]=p-m*c,r[9]=-o*l,r[2]=m-p*c,r[6]=v+x*c,r[10]=s*l}else if(t.order==="YXZ"){let p=l*h,x=l*d,v=c*h,m=c*d;r[0]=p+m*o,r[4]=v*o-x,r[8]=s*c,r[1]=s*d,r[5]=s*h,r[9]=-o,r[2]=x*o-v,r[6]=m+p*o,r[10]=s*l}else if(t.order==="ZXY"){let p=l*h,x=l*d,v=c*h,m=c*d;r[0]=p-m*o,r[4]=-s*d,r[8]=v+x*o,r[1]=x+v*o,r[5]=s*h,r[9]=m-p*o,r[2]=-s*c,r[6]=o,r[10]=s*l}else if(t.order==="ZYX"){let p=s*h,x=s*d,v=o*h,m=o*d;r[0]=l*h,r[4]=v*c-x,r[8]=p*c+m,r[1]=l*d,r[5]=m*c+p,r[9]=x*c-v,r[2]=-c,r[6]=o*l,r[10]=s*l}else if(t.order==="YZX"){let p=s*l,x=s*c,v=o*l,m=o*c;r[0]=l*h,r[4]=m-p*d,r[8]=v*d+x,r[1]=d,r[5]=s*h,r[9]=-o*h,r[2]=-c*h,r[6]=x*d+v,r[10]=p-m*d}else if(t.order==="XZY"){let p=s*l,x=s*c,v=o*l,m=o*c;r[0]=l*h,r[4]=-d,r[8]=c*h,r[1]=p*d+m,r[5]=s*h,r[9]=x*d-v,r[2]=v*d-x,r[6]=o*h,r[10]=m*d+p}return r[3]=0,r[7]=0,r[11]=0,r[12]=0,r[13]=0,r[14]=0,r[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ax,t,sx)}lookAt(t,r,i){let n=this.elements;return qr.subVectors(t,r),qr.lengthSq()===0&&(qr.z=1),qr.normalize(),Pn.crossVectors(i,qr),Pn.lengthSq()===0&&(Math.abs(i.z)===1?qr.x+=1e-4:qr.z+=1e-4,qr.normalize(),Pn.crossVectors(i,qr)),Pn.normalize(),rl.crossVectors(qr,Pn),n[0]=Pn.x,n[4]=rl.x,n[8]=qr.x,n[1]=Pn.y,n[5]=rl.y,n[9]=qr.y,n[2]=Pn.z,n[6]=rl.z,n[10]=qr.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,r){let i=t.elements,n=r.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],p=i[9],x=i[13],v=i[2],m=i[6],g=i[10],u=i[14],y=i[3],f=i[7],_=i[11],M=i[15],b=n[0],S=n[4],E=n[8],w=n[12],T=n[1],C=n[5],R=n[9],A=n[13],L=n[2],U=n[6],P=n[10],z=n[14],I=n[3],O=n[7],V=n[11],j=n[15];return a[0]=s*b+o*T+l*L+c*I,a[4]=s*S+o*C+l*U+c*O,a[8]=s*E+o*R+l*P+c*V,a[12]=s*w+o*A+l*z+c*j,a[1]=h*b+d*T+p*L+x*I,a[5]=h*S+d*C+p*U+x*O,a[9]=h*E+d*R+p*P+x*V,a[13]=h*w+d*A+p*z+x*j,a[2]=v*b+m*T+g*L+u*I,a[6]=v*S+m*C+g*U+u*O,a[10]=v*E+m*R+g*P+u*V,a[14]=v*w+m*A+g*z+u*j,a[3]=y*b+f*T+_*L+M*I,a[7]=y*S+f*C+_*U+M*O,a[11]=y*E+f*R+_*P+M*V,a[15]=y*w+f*A+_*z+M*j,this}multiplyScalar(t){let r=this.elements;return r[0]*=t,r[4]*=t,r[8]*=t,r[12]*=t,r[1]*=t,r[5]*=t,r[9]*=t,r[13]*=t,r[2]*=t,r[6]*=t,r[10]*=t,r[14]*=t,r[3]*=t,r[7]*=t,r[11]*=t,r[15]*=t,this}determinant(){let t=this.elements,r=t[0],i=t[4],n=t[8],a=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],x=t[14],v=t[3],m=t[7],g=t[11],u=t[15];return v*(+a*l*d-n*c*d-a*o*p+i*c*p+n*o*x-i*l*x)+m*(+r*l*x-r*c*p+a*s*p-n*s*x+n*c*h-a*l*h)+g*(+r*c*d-r*o*x-a*s*d+i*s*x+a*o*h-i*c*h)+u*(-n*o*h-r*l*d+r*o*p+n*s*d-i*s*p+i*l*h)}transpose(){let t=this.elements,r;return r=t[1],t[1]=t[4],t[4]=r,r=t[2],t[2]=t[8],t[8]=r,r=t[6],t[6]=t[9],t[9]=r,r=t[3],t[3]=t[12],t[12]=r,r=t[7],t[7]=t[13],t[13]=r,r=t[11],t[11]=t[14],t[14]=r,this}setPosition(t,r,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=r,n[14]=i),this}invert(){let t=this.elements,r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],x=t[11],v=t[12],m=t[13],g=t[14],u=t[15],y=d*g*c-m*p*c+m*l*x-o*g*x-d*l*u+o*p*u,f=v*p*c-h*g*c-v*l*x+s*g*x+h*l*u-s*p*u,_=h*m*c-v*d*c+v*o*x-s*m*x-h*o*u+s*d*u,M=v*d*l-h*m*l-v*o*p+s*m*p+h*o*g-s*d*g,b=r*y+i*f+n*_+a*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return t[0]=y*S,t[1]=(m*p*a-d*g*a-m*n*x+i*g*x+d*n*u-i*p*u)*S,t[2]=(o*g*a-m*l*a+m*n*c-i*g*c-o*n*u+i*l*u)*S,t[3]=(d*l*a-o*p*a-d*n*c+i*p*c+o*n*x-i*l*x)*S,t[4]=f*S,t[5]=(h*g*a-v*p*a+v*n*x-r*g*x-h*n*u+r*p*u)*S,t[6]=(v*l*a-s*g*a-v*n*c+r*g*c+s*n*u-r*l*u)*S,t[7]=(s*p*a-h*l*a+h*n*c-r*p*c-s*n*x+r*l*x)*S,t[8]=_*S,t[9]=(v*d*a-h*m*a-v*i*x+r*m*x+h*i*u-r*d*u)*S,t[10]=(s*m*a-v*o*a+v*i*c-r*m*c-s*i*u+r*o*u)*S,t[11]=(h*o*a-s*d*a-h*i*c+r*d*c+s*i*x-r*o*x)*S,t[12]=M*S,t[13]=(h*m*n-v*d*n+v*i*p-r*m*p-h*i*g+r*d*g)*S,t[14]=(v*o*n-s*m*n-v*i*l+r*m*l+s*i*g-r*o*g)*S,t[15]=(s*d*n-h*o*n+h*i*l-r*d*l-s*i*p+r*o*p)*S,this}scale(t){let r=this.elements,i=t.x,n=t.y,a=t.z;return r[0]*=i,r[4]*=n,r[8]*=a,r[1]*=i,r[5]*=n,r[9]*=a,r[2]*=i,r[6]*=n,r[10]*=a,r[3]*=i,r[7]*=n,r[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,r=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(r,i,n))}makeTranslation(t,r,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,r,0,0,1,i,0,0,0,1),this}makeRotationX(t){let r=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,r,-i,0,0,i,r,0,0,0,0,1),this}makeRotationY(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,0,i,0,0,1,0,0,-i,0,r,0,0,0,0,1),this}makeRotationZ(t){let r=Math.cos(t),i=Math.sin(t);return this.set(r,-i,0,0,i,r,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,r){let i=Math.cos(r),n=Math.sin(r),a=1-i,s=t.x,o=t.y,l=t.z,c=a*s,h=a*o;return this.set(c*s+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*s,0,c*l-n*o,h*l+n*s,a*l*l+i,0,0,0,0,1),this}makeScale(t,r,i){return this.set(t,0,0,0,0,r,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,r,i,n,a,s){return this.set(1,i,a,0,t,1,s,0,r,n,1,0,0,0,0,1),this}compose(t,r,i){let n=this.elements,a=r._x,s=r._y,o=r._z,l=r._w,c=a+a,h=s+s,d=o+o,p=a*c,x=a*h,v=a*d,m=s*h,g=s*d,u=o*d,y=l*c,f=l*h,_=l*d,M=i.x,b=i.y,S=i.z;return n[0]=(1-(m+u))*M,n[1]=(x+_)*M,n[2]=(v-f)*M,n[3]=0,n[4]=(x-_)*b,n[5]=(1-(p+u))*b,n[6]=(g+y)*b,n[7]=0,n[8]=(v+f)*S,n[9]=(g-y)*S,n[10]=(1-(p+m))*S,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,r,i){let n=this.elements,a=Da.set(n[0],n[1],n[2]).length(),s=Da.set(n[4],n[5],n[6]).length(),o=Da.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],gi.copy(this);let l=1/a,c=1/s,h=1/o;return gi.elements[0]*=l,gi.elements[1]*=l,gi.elements[2]*=l,gi.elements[4]*=c,gi.elements[5]*=c,gi.elements[6]*=c,gi.elements[8]*=h,gi.elements[9]*=h,gi.elements[10]*=h,r.setFromRotationMatrix(gi),i.x=a,i.y=s,i.z=o,this}makePerspective(t,r,i,n,a,s,o=Ii,l=!1){let c=this.elements,h=2*a/(r-t),d=2*a/(i-n),p=(r+t)/(r-t),x=(i+n)/(i-n),v,m;if(l)v=a/(s-a),m=s*a/(s-a);else if(o===Ii)v=-(s+a)/(s-a),m=-2*s*a/(s-a);else if(o===Pl)v=-s/(s-a),m=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,r,i,n,a,s,o=Ii,l=!1){let c=this.elements,h=2/(r-t),d=2/(i-n),p=-(r+t)/(r-t),x=-(i+n)/(i-n),v,m;if(l)v=1/(s-a),m=s/(s-a);else if(o===Ii)v=-2/(s-a),m=-(s+a)/(s-a);else if(o===Pl)v=-1/(s-a),m=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let r=this.elements,i=t.elements;for(let n=0;n<16;n++)if(r[n]!==i[n])return!1;return!0}fromArray(t,r=0){for(let i=0;i<16;i++)this.elements[i]=t[i+r];return this}toArray(t=[],r=0){let i=this.elements;return t[r]=i[0],t[r+1]=i[1],t[r+2]=i[2],t[r+3]=i[3],t[r+4]=i[4],t[r+5]=i[5],t[r+6]=i[6],t[r+7]=i[7],t[r+8]=i[8],t[r+9]=i[9],t[r+10]=i[10],t[r+11]=i[11],t[r+12]=i[12],t[r+13]=i[13],t[r+14]=i[14],t[r+15]=i[15],t}},Da=new X,gi=new kt,ax=new X(0,0,0),sx=new X(1,1,1),Pn=new X,rl=new X,qr=new X,cp=new kt,up=new _i,ki=class Mm{constructor(t=0,r=0,i=0,n=Mm.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=r,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,r,i,n=this._order){return this._x=t,this._y=r,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,r=this._order,i=!0){let n=t.elements,a=n[0],s=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],p=n[6],x=n[10];switch(r){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(St(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,x),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-St(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+r)}return this._order=r,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,r,i){return cp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cp,r,i)}setFromVector3(t,r=this._order){return this.set(t.x,t.y,t.z,r)}reorder(t){return up.setFromEuler(this),this.setFromQuaternion(up,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],r=0){return t[r]=this._x,t[r+1]=this._y,t[r+2]=this._z,t[r+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ki.DEFAULT_ORDER="XYZ";var Sm=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ox=0,hp=new X,Ua=new _i,rn=new kt,il=new X,Ys=new X,lx=new X,cx=new _i,dp=new X(1,0,0),fp=new X(0,1,0),pp=new X(0,0,1),mp={type:"added"},ux={type:"removed"},ka={type:"childadded",child:null},Du={type:"childremoved",child:null},Or=class Cl extends is{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ox++}),this.uuid=zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Cl.DEFAULT_UP.clone();let t=new X,r=new ki,i=new _i,n=new X(1,1,1);function a(){i.setFromEuler(r,!1)}function s(){r.setFromQuaternion(i,void 0,!1)}r._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:r},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new kt},normalMatrix:{value:new mt}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=Cl.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Cl.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,r){this.quaternion.setFromAxisAngle(t,r)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,r){return Ua.setFromAxisAngle(t,r),this.quaternion.multiply(Ua),this}rotateOnWorldAxis(t,r){return Ua.setFromAxisAngle(t,r),this.quaternion.premultiply(Ua),this}rotateX(t){return this.rotateOnAxis(dp,t)}rotateY(t){return this.rotateOnAxis(fp,t)}rotateZ(t){return this.rotateOnAxis(pp,t)}translateOnAxis(t,r){return hp.copy(t).applyQuaternion(this.quaternion),this.position.add(hp.multiplyScalar(r)),this}translateX(t){return this.translateOnAxis(dp,t)}translateY(t){return this.translateOnAxis(fp,t)}translateZ(t){return this.translateOnAxis(pp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(rn.copy(this.matrixWorld).invert())}lookAt(t,r,i){t.isVector3?il.copy(t):il.set(t,r,i);let n=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rn.lookAt(Ys,il,this.up):rn.lookAt(il,Ys,this.up),this.quaternion.setFromRotationMatrix(rn),n&&(rn.extractRotation(n.matrixWorld),Ua.setFromRotationMatrix(rn),this.quaternion.premultiply(Ua.invert()))}add(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.add(arguments[r]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(mp),ka.child=t,this.dispatchEvent(ka),ka.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let r=this.children.indexOf(t);return r!==-1&&(t.parent=null,this.children.splice(r,1),t.dispatchEvent(ux),Du.child=t,this.dispatchEvent(Du),Du.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(mp),ka.child=t,this.dispatchEvent(ka),ka.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,r){if(this[t]===r)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,r);if(a!==void 0)return a}}getObjectsByProperty(t,r,i=[]){this[t]===r&&i.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(t,r,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,lx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,cx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let r=this.matrixWorld.elements;return t.set(r[8],r[9],r[10]).normalize()}raycast(){}traverse(t){t(this);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].traverseVisible(t)}traverseAncestors(t){let r=this.parent;r!==null&&(t(r),r.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let r=this.children;for(let i=0,n=r.length;i<n;i++)r[i].updateMatrixWorld(t)}updateWorldMatrix(t,r){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),r===!0){let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){let r=t===void 0||typeof t=="string",i={};r&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(t.animations,l))}}if(r){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),d=s(t.shapes),p=s(t.skeletons),x=s(t.animations),v=s(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),x.length>0&&(i.animations=x),v.length>0&&(i.nodes=v)}return i.object=n,i;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,r=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),r===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};Or.DEFAULT_UP=new X(0,1,0);Or.DEFAULT_MATRIX_AUTO_UPDATE=!0;Or.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vi=new X,nn=new X,Uu=new X,an=new X,Na=new X,Fa=new X,gp=new X,ku=new X,Nu=new X,Fu=new X,zu=new Tt,Ou=new Tt,Hu=new Tt,ja=class qa{constructor(t=new X,r=new X,i=new X){this.a=t,this.b=r,this.c=i}static getNormal(t,r,i,n){n.subVectors(i,r),vi.subVectors(t,r),n.cross(vi);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,r,i,n,a){vi.subVectors(n,r),nn.subVectors(i,r),Uu.subVectors(t,r);let s=vi.dot(vi),o=vi.dot(nn),l=vi.dot(Uu),c=nn.dot(nn),h=nn.dot(Uu),d=s*c-o*o;if(d===0)return a.set(0,0,0),null;let p=1/d,x=(c*l-o*h)*p,v=(s*h-o*l)*p;return a.set(1-x-v,v,x)}static containsPoint(t,r,i,n){return this.getBarycoord(t,r,i,n,an)===null?!1:an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(t,r,i,n,a,s,o,l){return this.getBarycoord(t,r,i,n,an)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,an.x),l.addScaledVector(s,an.y),l.addScaledVector(o,an.z),l)}static getInterpolatedAttribute(t,r,i,n,a,s){return zu.setScalar(0),Ou.setScalar(0),Hu.setScalar(0),zu.fromBufferAttribute(t,r),Ou.fromBufferAttribute(t,i),Hu.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(zu,a.x),s.addScaledVector(Ou,a.y),s.addScaledVector(Hu,a.z),s}static isFrontFacing(t,r,i,n){return vi.subVectors(i,r),nn.subVectors(t,r),vi.cross(nn).dot(n)<0}set(t,r,i){return this.a.copy(t),this.b.copy(r),this.c.copy(i),this}setFromPointsAndIndices(t,r,i,n){return this.a.copy(t[r]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,r,i,n){return this.a.fromBufferAttribute(t,r),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vi.subVectors(this.c,this.b),nn.subVectors(this.a,this.b),vi.cross(nn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,r){return qa.getBarycoord(t,this.a,this.b,this.c,r)}getInterpolation(t,r,i,n,a){return qa.getInterpolation(t,this.a,this.b,this.c,r,i,n,a)}containsPoint(t){return qa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,r){let i=this.a,n=this.b,a=this.c,s,o;Na.subVectors(n,i),Fa.subVectors(a,i),ku.subVectors(t,i);let l=Na.dot(ku),c=Fa.dot(ku);if(l<=0&&c<=0)return r.copy(i);Nu.subVectors(t,n);let h=Na.dot(Nu),d=Fa.dot(Nu);if(h>=0&&d<=h)return r.copy(n);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0)return s=l/(l-h),r.copy(i).addScaledVector(Na,s);Fu.subVectors(t,a);let x=Na.dot(Fu),v=Fa.dot(Fu);if(v>=0&&x<=v)return r.copy(a);let m=x*c-l*v;if(m<=0&&c>=0&&v<=0)return o=c/(c-v),r.copy(i).addScaledVector(Fa,o);let g=h*v-x*d;if(g<=0&&d-h>=0&&x-v>=0)return gp.subVectors(a,n),o=(d-h)/(d-h+(x-v)),r.copy(n).addScaledVector(gp,o);let u=1/(g+m+p);return s=m*u,o=p*u,r.copy(i).addScaledVector(Na,s).addScaledVector(Fa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},nl={h:0,s:0,l:0};function Bu(e,t,r){return r<0&&(r+=1),r>1&&(r-=1),r<1/6?e+(t-e)*6*r:r<1/2?t:r<2/3?e+(t-e)*6*(2/3-r):e}var We=class{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=or){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,r,i=It.workingColorSpace){return this.r=e,this.g=t,this.b=r,It.colorSpaceToWorking(this,i),this}setHSL(e,t,r,i=It.workingColorSpace){if(e=Zv(e,1),t=St(t,0,1),r=St(r,0,1),t===0)this.r=this.g=this.b=r;else{let n=r<=.5?r*(1+t):r+t-r*t,a=2*r-n;this.r=Bu(a,n,e+1/3),this.g=Bu(a,n,e),this.b=Bu(a,n,e-1/3)}return It.colorSpaceToWorking(this,i),this}setStyle(e,t=or){function r(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=i[1],s=i[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return r(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=i[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=or){let r=wm[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ln(e.r),this.g=ln(e.g),this.b=ln(e.b),this}copyLinearToSRGB(e){return this.r=Ka(e.r),this.g=Ka(e.g),this.b=Ka(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=or){return It.workingToColorSpace(Lr.copy(this),e),Math.round(St(Lr.r*255,0,255))*65536+Math.round(St(Lr.g*255,0,255))*256+Math.round(St(Lr.b*255,0,255))}getHexString(e=or){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(Lr.copy(this),t);let r=Lr.r,i=Lr.g,n=Lr.b,a=Math.max(r,i,n),s=Math.min(r,i,n),o,l,c=(s+a)/2;if(s===a)o=0,l=0;else{let h=a-s;switch(l=c<=.5?h/(a+s):h/(2-a-s),a){case r:o=(i-n)/h+(i<n?6:0);break;case i:o=(n-r)/h+2;break;case n:o=(r-i)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(Lr.copy(this),t),e.r=Lr.r,e.g=Lr.g,e.b=Lr.b,e}getStyle(e=or){It.workingToColorSpace(Lr.copy(this),e);let t=Lr.r,r=Lr.g,i=Lr.b;return e!==or?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(i*255)})`}offsetHSL(e,t,r){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(nl);let r=Su(Dn.h,nl.h,t),i=Su(Dn.s,nl.s,t),n=Su(Dn.l,nl.l,t);return this.setHSL(r,i,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,r=this.g,i=this.b,n=e.elements;return this.r=n[0]*t+n[3]*r+n[6]*i,this.g=n[1]*t+n[4]*r+n[7]*i,this.b=n[2]*t+n[5]*r+n[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Lr=new We;We.NAMES=wm;var hx=0,la=class extends is{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=zn(),this.name="",this.type="Material",this.blending=Pi,this.side=On,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rh,this.blendDst=ih,this.blendEquation=ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ip,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ca,this.stencilZFail=Ca,this.stencilZPass=Ca,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(r):i&&i.isVector3&&r&&r.isVector3?i.copy(r):this[t]=r}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==Pi&&(r.blending=this.blending),this.side!==On&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==rh&&(r.blendSrc=this.blendSrc),this.blendDst!==ih&&(r.blendDst=this.blendDst),this.blendEquation!==ia&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ja&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ip&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ca&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Ca&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Ca&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function i(n){let a=[];for(let s in n){let o=n[s];delete o.metadata,a.push(o)}return a}if(t){let n=i(e.textures),a=i(e.images);n.length>0&&(r.textures=n),a.length>0&&(r.images=a)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,r=null;if(t!==null){let i=t.length;r=new Array(i);for(let n=0;n!==i;++n)r[n]=t[n].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},dn=class extends la{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},sr=new X,al=new st,dx=0,Qt=class{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=$h,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let i=0,n=this.itemSize;i<n;i++)this.array[e+i]=t.array[r+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)al.fromBufferAttribute(this,t),al.applyMatrix3(e),this.setXY(t,al.x,al.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix3(e),this.setXYZ(t,sr.x,sr.y,sr.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix4(e),this.setXYZ(t,sr.x,sr.y,sr.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)sr.fromBufferAttribute(this,t),sr.applyNormalMatrix(e),this.setXYZ(t,sr.x,sr.y,sr.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)sr.fromBufferAttribute(this,t),sr.transformDirection(e),this.setXYZ(t,sr.x,sr.y,sr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=Li(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Ot(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Li(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Li(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Li(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Li(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this}setXYZW(e,t,r,i,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),r=Ot(r,this.array),i=Ot(i,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=i,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$h&&(e.usage=this.usage),e}},Tm=class extends Qt{constructor(e,t,r){super(new Uint16Array(e),t,r)}},Em=class extends Qt{constructor(e,t,r){super(new Uint32Array(e),t,r)}},Ht=class extends Qt{constructor(e,t,r){super(new Float32Array(e),t,r)}},fx=0,ii=new kt,Vu=new Or,za=new X,Xr=new oa,Ks=new oa,gr=new X,er=class Am extends is{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xm(t)?Em:Tm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,r){return this.attributes[t]=r,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,r,i=0){this.groups.push({start:t,count:r,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,r){this.drawRange.start=t,this.drawRange.count=r}applyMatrix4(t){let r=this.attributes.position;r!==void 0&&(r.applyMatrix4(t),r.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new mt().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,r,i){return ii.makeTranslation(t,r,i),this.applyMatrix4(ii),this}scale(t,r,i){return ii.makeScale(t,r,i),this.applyMatrix4(ii),this}lookAt(t){return Vu.lookAt(t),Vu.updateMatrix(),this.applyMatrix4(Vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(za).negate(),this.translate(za.x,za.y,za.z),this}setFromPoints(t){let r=this.getAttribute("position");if(r===void 0){let i=[];for(let n=0,a=t.length;n<a;n++){let s=t[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ht(i,3))}else{let i=Math.min(t.length,r.count);for(let n=0;n<i;n++){let a=t[n];r.setXYZ(n,a.x,a.y,a.z||0)}t.length>r.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),r.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oa);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),r)for(let i=0,n=r.length;i<n;i++){let a=r[i];Xr.setFromBufferAttribute(a),this.morphTargetsRelative?(gr.addVectors(this.boundingBox.min,Xr.min),this.boundingBox.expandByPoint(gr),gr.addVectors(this.boundingBox.max,Xr.max),this.boundingBox.expandByPoint(gr)):(this.boundingBox.expandByPoint(Xr.min),this.boundingBox.expandByPoint(Xr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fl);let t=this.attributes.position,r=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Xr.setFromBufferAttribute(t),r)for(let a=0,s=r.length;a<s;a++){let o=r[a];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(gr.addVectors(Xr.min,Ks.min),Xr.expandByPoint(gr),gr.addVectors(Xr.max,Ks.max),Xr.expandByPoint(gr)):(Xr.expandByPoint(Ks.min),Xr.expandByPoint(Ks.max))}Xr.getCenter(i);let n=0;for(let a=0,s=t.count;a<s;a++)gr.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(gr));if(r)for(let a=0,s=r.length;a<s;a++){let o=r[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)gr.fromBufferAttribute(o,c),l&&(za.fromBufferAttribute(t,c),gr.add(za)),n=Math.max(n,i.distanceToSquared(gr))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,r=this.attributes;if(t===null||r.position===void 0||r.normal===void 0||r.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=r.position,n=r.normal,a=r.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new X,l[E]=new X;let c=new X,h=new X,d=new X,p=new st,x=new st,v=new st,m=new X,g=new X;function u(E,w,T){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,w),d.fromBufferAttribute(i,T),p.fromBufferAttribute(a,E),x.fromBufferAttribute(a,w),v.fromBufferAttribute(a,T),h.sub(c),d.sub(c),x.sub(p),v.sub(p);let C=1/(x.x*v.y-v.x*x.y);isFinite(C)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(C),g.copy(d).multiplyScalar(x.x).addScaledVector(h,-v.x).multiplyScalar(C),o[E].add(m),o[w].add(m),o[T].add(m),l[E].add(g),l[w].add(g),l[T].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,w=y.length;E<w;++E){let T=y[E],C=T.start,R=T.count;for(let A=C,L=C+R;A<L;A+=3)u(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let f=new X,_=new X,M=new X,b=new X;function S(E){M.fromBufferAttribute(n,E),b.copy(M);let w=o[E];f.copy(w),f.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(b,w);let T=_.dot(l[E])<0?-1:1;s.setXYZW(E,f.x,f.y,f.z,T)}for(let E=0,w=y.length;E<w;++E){let T=y[E],C=T.start,R=T.count;for(let A=C,L=C+R;A<L;A+=3)S(t.getX(A+0)),S(t.getX(A+1)),S(t.getX(A+2))}}computeVertexNormals(){let t=this.index,r=this.getAttribute("position");if(r!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(r.count*3),3),this.setAttribute("normal",i);else for(let p=0,x=i.count;p<x;p++)i.setXYZ(p,0,0,0);let n=new X,a=new X,s=new X,o=new X,l=new X,c=new X,h=new X,d=new X;if(t)for(let p=0,x=t.count;p<x;p+=3){let v=t.getX(p+0),m=t.getX(p+1),g=t.getX(p+2);n.fromBufferAttribute(r,v),a.fromBufferAttribute(r,m),s.fromBufferAttribute(r,g),h.subVectors(s,a),d.subVectors(n,a),h.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,x=r.count;p<x;p+=3)n.fromBufferAttribute(r,p+0),a.fromBufferAttribute(r,p+1),s.fromBufferAttribute(r,p+2),h.subVectors(s,a),d.subVectors(n,a),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let r=0,i=t.count;r<i;r++)gr.fromBufferAttribute(t,r),gr.normalize(),t.setXYZ(r,gr.x,gr.y,gr.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,p=new c.constructor(l.length*h),x=0,v=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?x=l[m]*o.data.stride+o.offset:x=l[m]*h;for(let u=0;u<h;u++)p[v++]=c[x++]}return new Qt(p,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let r=new Am,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);r.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let p=c[h],x=t(p,i);l.push(x)}r.morphAttributes[o]=l}r.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];r.addGroup(c.start,c.count,c.materialIndex)}return r}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let r=this.index;r!==null&&(t.data.index={type:r.array.constructor.name,array:Array.prototype.slice.call(r.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let x=c[d];h.push(x.toJSON(t.data))}h.length>0&&(n[l]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let r={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(r))}let a=t.morphAttributes;for(let c in a){let h=[],d=a[c];for(let p=0,x=d.length;p<x;p++)h.push(d[p].clone(r));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vp=new kt,Kn=new bm,sl=new Fl,xp=new X,ol=new X,ll=new X,cl=new X,Gu=new X,ul=new X,_p=new X,hl=new X,Ft=class extends Or{constructor(e=new er,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,n=r.length;i<n;i++){let a=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let r=this.geometry,i=r.attributes.position,n=r.morphAttributes.position,a=r.morphTargetsRelative;t.fromBufferAttribute(i,e);let s=this.morphTargetInfluences;if(n&&s){ul.set(0,0,0);for(let o=0,l=n.length;o<l;o++){let c=s[o],h=n[o];c!==0&&(Gu.fromBufferAttribute(h,e),a?ul.addScaledVector(Gu,c):ul.addScaledVector(Gu.sub(t),c))}t.add(ul)}return t}raycast(e,t){let r=this.geometry,i=this.material,n=this.matrixWorld;i!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),sl.copy(r.boundingSphere),sl.applyMatrix4(n),Kn.copy(e.ray).recast(e.near),!(sl.containsPoint(Kn.origin)===!1&&(Kn.intersectSphere(sl,xp)===null||Kn.origin.distanceToSquared(xp)>(e.far-e.near)**2))&&(vp.copy(n).invert(),Kn.copy(e.ray).applyMatrix4(vp),!(r.boundingBox!==null&&Kn.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Kn)))}_computeIntersections(e,t,r){let i,n=this.geometry,a=this.material,s=n.index,o=n.attributes.position,l=n.attributes.uv,c=n.attributes.uv1,h=n.attributes.normal,d=n.groups,p=n.drawRange;if(s!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let m=d[x],g=a[m.materialIndex],u=Math.max(m.start,p.start),y=Math.min(s.count,Math.min(m.start+m.count,p.start+p.count));for(let f=u,_=y;f<_;f+=3){let M=s.getX(f),b=s.getX(f+1),S=s.getX(f+2);i=dl(this,g,e,r,l,c,h,M,b,S),i&&(i.faceIndex=Math.floor(f/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,p.start),v=Math.min(s.count,p.start+p.count);for(let m=x,g=v;m<g;m+=3){let u=s.getX(m),y=s.getX(m+1),f=s.getX(m+2);i=dl(this,a,e,r,l,c,h,u,y,f),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let m=d[x],g=a[m.materialIndex],u=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let f=u,_=y;f<_;f+=3){let M=f,b=f+1,S=f+2;i=dl(this,g,e,r,l,c,h,M,b,S),i&&(i.faceIndex=Math.floor(f/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let x=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=x,g=v;m<g;m+=3){let u=m,y=m+1,f=m+2;i=dl(this,a,e,r,l,c,h,u,y,f),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function px(e,t,r,i,n,a,s,o){let l;if(t.side===vr?l=i.intersectTriangle(s,a,n,!0,o):l=i.intersectTriangle(n,a,s,t.side===On,o),l===null)return null;hl.copy(o),hl.applyMatrix4(e.matrixWorld);let c=r.ray.origin.distanceTo(hl);return c<r.near||c>r.far?null:{distance:c,point:hl.clone(),object:e}}function dl(e,t,r,i,n,a,s,o,l,c){e.getVertexPosition(o,ol),e.getVertexPosition(l,ll),e.getVertexPosition(c,cl);let h=px(e,t,r,i,ol,ll,cl,_p);if(h){let d=new X;ja.getBarycoord(_p,ol,ll,cl,d),n&&(h.uv=ja.getInterpolatedAttribute(n,o,l,c,d,new st)),a&&(h.uv1=ja.getInterpolatedAttribute(a,o,l,c,d,new st)),s&&(h.normal=ja.getInterpolatedAttribute(s,o,l,c,d,new X),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new X,materialIndex:0};ja.getNormal(ol,ll,cl,p.normal),h.face=p,h.barycoord=d}return h}var uo=class Cm extends er{constructor(t=1,r=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:r,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],d=[],p=0,x=0;v("z","y","x",-1,-1,i,r,t,s,a,0),v("z","y","x",1,-1,i,r,-t,s,a,1),v("x","z","y",1,1,t,i,r,n,s,2),v("x","z","y",1,-1,t,i,-r,n,s,3),v("x","y","z",1,-1,t,r,i,n,a,4),v("x","y","z",-1,-1,t,r,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(d,2));function v(m,g,u,y,f,_,M,b,S,E,w){let T=_/S,C=M/E,R=_/2,A=M/2,L=b/2,U=S+1,P=E+1,z=0,I=0,O=new X;for(let V=0;V<P;V++){let j=V*C-A;for(let Z=0;Z<U;Z++){let ve=Z*T-R;O[m]=ve*y,O[g]=j*f,O[u]=L,c.push(O.x,O.y,O.z),O[m]=0,O[g]=0,O[u]=b>0?1:-1,h.push(O.x,O.y,O.z),d.push(Z/S),d.push(1-V/E),z+=1}}for(let V=0;V<E;V++)for(let j=0;j<S;j++){let Z=p+j+U*V,ve=p+j+U*(V+1),de=p+(j+1)+U*(V+1),G=p+(j+1)+U*V;l.push(Z,ve,G),l.push(ve,de,G),I+=6}o.addGroup(x,I,w),x+=I,p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cm(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(e){let t={};for(let r in e){t[r]={};for(let i in e[r]){let n=e[r][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[r][i]=null):t[r][i]=n.clone():Array.isArray(n)?t[r][i]=n.slice():t[r][i]=n}}return t}function zr(e){let t={};for(let r=0;r<e.length;r++){let i=rs(e[r]);for(let n in i)t[n]=i[n]}return t}function mx(e){let t=[];for(let r=0;r<e.length;r++)t.push(e[r].clone());return t}function Rm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:It.workingColorSpace}var gx={clone:rs,merge:zr},vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xr=class extends la{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vx,this.fragmentShader=xx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=mx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let n=this.uniforms[i].value;n&&n.isTexture?t.uniforms[i]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[i]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[i]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[i]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[i]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[i]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[i]={type:"m4",value:n.toArray()}:t.uniforms[i]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let r={};for(let i in this.extensions)this.extensions[i]===!0&&(r[i]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}},Lm=class extends Or{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Un=new X,yp=new st,bp=new st,ni=class extends Lm{constructor(e=50,t=1,r=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Mu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wh*2*Math.atan(Math.tan(Mu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){Un.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Un.x,Un.y).multiplyScalar(-e/Un.z),Un.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(Un.x,Un.y).multiplyScalar(-e/Un.z)}getViewSize(e,t){return this.getViewBounds(e,yp,bp),t.subVectors(bp,yp)}setViewOffset(e,t,r,i,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Mu*.5*this.fov)/this.zoom,r=2*t,i=this.aspect*r,n=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;n+=a.offsetX*i/o,t-=a.offsetY*r/l,i*=a.width/o,r*=a.height/l}let s=this.filmOffset;s!==0&&(n+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+i,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Oa=-90,Ha=1,_x=class extends Or{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ni(Oa,Ha,e,t);i.layers=this.layers,this.add(i);let n=new ni(Oa,Ha,e,t);n.layers=this.layers,this.add(n);let a=new ni(Oa,Ha,e,t);a.layers=this.layers,this.add(a);let s=new ni(Oa,Ha,e,t);s.layers=this.layers,this.add(s);let o=new ni(Oa,Ha,e,t);o.layers=this.layers,this.add(o);let l=new ni(Oa,Ha,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[r,i,n,a,s,o]=t;for(let l of t)this.remove(l);if(e===Ii)r.up.set(0,1,0),r.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Pl)r.up.set(0,-1,0),r.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:r,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,s,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,i),e.render(t,n),e.setRenderTarget(r,1,i),e.render(t,a),e.setRenderTarget(r,2,i),e.render(t,s),e.setRenderTarget(r,3,i),e.render(t,o),e.setRenderTarget(r,4,i),e.render(t,l),r.texture.generateMipmaps=v,e.setRenderTarget(r,5,i),e.render(t,c),e.setRenderTarget(h,d,p),e.xr.enabled=x,r.texture.needsPMREMUpdate=!0}},Im=class extends yi{constructor(e=[],t=Qa,r,i,n,a,s,o,l,c){super(e,t,r,i,n,a,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yx=class extends un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let r={width:e,height:e,depth:1},i=[r,r,r,r,r,r];this.texture=new Im(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new uo(5,5,5),n=new xr({name:"CubemapFromEquirect",uniforms:rs(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:vr,blending:Nn});n.uniforms.tEquirect.value=t;let a=new Ft(i,n),s=t.minFilter;return t.minFilter===sa&&(t.minFilter=ai),new _x(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,r=!0,i=!0){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,r,i);e.setRenderTarget(n)}},Za=class extends Or{constructor(){super(),this.isGroup=!0,this.type="Group"}},bx={type:"move"},$u=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Za,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Za,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Za,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let i=null,n=null,a=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,r),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),p=.02,x=.005;l.inputState.pinching&&d>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(i=t.getPose(e.targetRaySpace,r),i===null&&n!==null&&(i=n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(bx)))}return s!==null&&(s.visible=i!==null),o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let r=new Za;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}},Pm=class Dm{constructor(t,r=1,i=1e3){this.isFog=!0,this.name="",this.color=new We(t),this.near=r,this.far=i}clone(){return new Dm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ns=class extends Or{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ki,this.environmentIntensity=1,this.environmentRotation=new ki,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mx=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=$h,this.updateRanges=[],this.version=0,this.uuid=zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let i=0,n=this.stride;i<n;i++)this.array[e+i]=t.array[r+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fr=new X,Mp=class Um{constructor(t,r,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=r,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let r=0,i=this.data.count;r<i;r++)Fr.fromBufferAttribute(this,r),Fr.applyMatrix4(t),this.setXYZ(r,Fr.x,Fr.y,Fr.z);return this}applyNormalMatrix(t){for(let r=0,i=this.count;r<i;r++)Fr.fromBufferAttribute(this,r),Fr.applyNormalMatrix(t),this.setXYZ(r,Fr.x,Fr.y,Fr.z);return this}transformDirection(t){for(let r=0,i=this.count;r<i;r++)Fr.fromBufferAttribute(this,r),Fr.transformDirection(t),this.setXYZ(r,Fr.x,Fr.y,Fr.z);return this}getComponent(t,r){let i=this.array[t*this.data.stride+this.offset+r];return this.normalized&&(i=Li(i,this.array)),i}setComponent(t,r,i){return this.normalized&&(i=Ot(i,this.array)),this.data.array[t*this.data.stride+this.offset+r]=i,this}setX(t,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[t*this.data.stride+this.offset]=r,this}setY(t,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[t*this.data.stride+this.offset+1]=r,this}setZ(t,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[t*this.data.stride+this.offset+2]=r,this}setW(t,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[t*this.data.stride+this.offset+3]=r,this}getX(t){let r=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(r=Li(r,this.array)),r}getY(t){let r=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(r=Li(r,this.array)),r}getZ(t){let r=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(r=Li(r,this.array)),r}getW(t){let r=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(r=Li(r,this.array)),r}setXY(t,r,i){return t=t*this.data.stride+this.offset,this.normalized&&(r=Ot(r,this.array),i=Ot(i,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this}setXYZ(t,r,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(r=Ot(r,this.array),i=Ot(i,this.array),n=Ot(n,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,r,i,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(r=Ot(r,this.array),i=Ot(i,this.array),n=Ot(n,this.array),a=Ot(a,this.array)),this.data.array[t+0]=r,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)r.push(this.data.array[n+a])}return new Qt(new this.array.constructor(r),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Um(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let r=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)r.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:r,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},id=class extends la{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ba,Js=new X,Va=new X,Ga=new X,$a=new st,Qs=new st,km=new kt,fl=new X,eo=new X,pl=new X,Sp=new st,Wu=new st,wp=new st,Nm=class extends Or{constructor(e=new id){if(super(),this.isSprite=!0,this.type="Sprite",Ba===void 0){Ba=new er;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new Mx(t,5);Ba.setIndex([0,1,2,0,2,3]),Ba.setAttribute("position",new Mp(r,3,0,!1)),Ba.setAttribute("uv",new Mp(r,2,3,!1))}this.geometry=Ba,this.material=e,this.center=new st(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Va.setFromMatrixScale(this.matrixWorld),km.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ga.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Va.multiplyScalar(-Ga.z);let r=this.material.rotation,i,n;r!==0&&(n=Math.cos(r),i=Math.sin(r));let a=this.center;ml(fl.set(-.5,-.5,0),Ga,a,Va,i,n),ml(eo.set(.5,-.5,0),Ga,a,Va,i,n),ml(pl.set(.5,.5,0),Ga,a,Va,i,n),Sp.set(0,0),Wu.set(1,0),wp.set(1,1);let s=e.ray.intersectTriangle(fl,eo,pl,!1,Js);if(s===null&&(ml(eo.set(-.5,.5,0),Ga,a,Va,i,n),Wu.set(0,1),s=e.ray.intersectTriangle(fl,pl,eo,!1,Js),s===null))return;let o=e.ray.origin.distanceTo(Js);o<e.near||o>e.far||t.push({distance:o,point:Js.clone(),uv:ja.getInterpolation(Js,fl,eo,pl,Sp,Wu,wp,new st),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function ml(e,t,r,i,n,a){$a.subVectors(e,r).addScalar(.5).multiply(i),n!==void 0?(Qs.x=a*$a.x-n*$a.y,Qs.y=n*$a.x+a*$a.y):Qs.copy($a),e.copy(t),e.x+=Qs.x,e.y+=Qs.y,e.applyMatrix4(km)}var Fm=class extends yi{constructor(e=null,t=1,r=1,i,n,a,s,o,l=Zr,c=Zr,h,d){super(null,a,s,o,l,c,i,n,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ju=new X,Sx=new X,wx=new mt,ta=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,i){return this.normal.set(e,t,r),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){let i=ju.subVectors(r,t).cross(Sx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let r=e.delta(ju),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/i;return n<0||n>1?null:t.copy(e.start).addScaledVector(r,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let r=t||wx.getNormalMatrix(e),i=this.coplanarPoint(ju).applyMatrix4(e),n=this.normal.applyMatrix3(r).normalize();return this.constant=-i.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Jn=new Fl,Tx=new st(.5,.5),gl=new X,ho=class{constructor(e=new ta,t=new ta,r=new ta,i=new ta,n=new ta,a=new ta){this.planes=[e,t,r,i,n,a]}set(e,t,r,i,n,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(r),s[3].copy(i),s[4].copy(n),s[5].copy(a),this}copy(e){let t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Ii,r=!1){let i=this.planes,n=e.elements,a=n[0],s=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],p=n[7],x=n[8],v=n[9],m=n[10],g=n[11],u=n[12],y=n[13],f=n[14],_=n[15];if(i[0].setComponents(l-a,p-c,g-x,_-u).normalize(),i[1].setComponents(l+a,p+c,g+x,_+u).normalize(),i[2].setComponents(l+s,p+h,g+v,_+y).normalize(),i[3].setComponents(l-s,p-h,g-v,_-y).normalize(),r)i[4].setComponents(o,d,m,f).normalize(),i[5].setComponents(l-o,p-d,g-m,_-f).normalize();else if(i[4].setComponents(l-o,p-d,g-m,_-f).normalize(),t===Ii)i[5].setComponents(l+o,p+d,g+m,_+f).normalize();else if(t===Pl)i[5].setComponents(o,d,m,f).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(e){Jn.center.set(0,0,0);let t=Tx.distanceTo(e.center);return Jn.radius=.7071067811865476+t,Jn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(e){let t=this.planes,r=e.center,i=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(r)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let r=0;r<6;r++){let i=t[r];if(gl.x=i.normal.x>0?e.max.x:e.min.x,gl.y=i.normal.y>0?e.max.y:e.min.y,gl.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(gl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zl=class extends la{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ul=new X,kl=new X,Tp=new kt,to=new bm,vl=new Fl,qu=new X,Ep=new X,Ex=class extends Or{constructor(e=new er,t=new zl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[0];for(let i=1,n=t.count;i<n;i++)Ul.fromBufferAttribute(t,i-1),kl.fromBufferAttribute(t,i),r[i]=r[i-1],r[i]+=Ul.distanceTo(kl);e.setAttribute("lineDistance",new Ht(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let r=this.geometry,i=this.matrixWorld,n=e.params.Line.threshold,a=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),vl.copy(r.boundingSphere),vl.applyMatrix4(i),vl.radius+=n,e.ray.intersectsSphere(vl)===!1)return;Tp.copy(i).invert(),to.copy(e.ray).applyMatrix4(Tp);let s=n/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,c=r.index,h=r.attributes.position;if(c!==null){let d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let x=d,v=p-1;x<v;x+=l){let m=c.getX(x),g=c.getX(x+1),u=xl(this,e,to,o,m,g,x);u&&t.push(u)}if(this.isLineLoop){let x=c.getX(p-1),v=c.getX(d),m=xl(this,e,to,o,x,v,p-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let x=d,v=p-1;x<v;x+=l){let m=xl(this,e,to,o,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=xl(this,e,to,o,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let r=e[t[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,n=r.length;i<n;i++){let a=r[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}};function xl(e,t,r,i,n,a,s){let o=e.geometry.attributes.position;if(Ul.fromBufferAttribute(o,n),kl.fromBufferAttribute(o,a),r.distanceSqToSegment(Ul,kl,qu,Ep)>i)return;qu.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(qu);if(!(l<t.near||l>t.far))return{distance:l,point:Ep.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var Ap=new X,Cp=new X,nd=class extends Ex{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,r=[];for(let i=0,n=t.count;i<n;i+=2)Ap.fromBufferAttribute(t,i),Cp.fromBufferAttribute(t,i+1),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+Ap.distanceTo(Cp);e.setAttribute("lineDistance",new Ht(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ol=class extends yi{constructor(e,t,r=cn,i,n,a,s=Zr,o=Zr,l,c=so,h=1){if(c!==so&&c!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,i,n,a,s,o,c,r,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},zm=class extends yi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ad=class Om extends er{constructor(t=1,r=1,i=1,n=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:r,height:i,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),a=Math.floor(a);let h=[],d=[],p=[],x=[],v=0,m=[],g=i/2,u=0;y(),s===!1&&(t>0&&f(!0),r>0&&f(!1)),this.setIndex(h),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(p,3)),this.setAttribute("uv",new Ht(x,2));function y(){let _=new X,M=new X,b=0,S=(r-t)/i;for(let E=0;E<=a;E++){let w=[],T=E/a,C=T*(r-t)+t;for(let R=0;R<=n;R++){let A=R/n,L=A*l+o,U=Math.sin(L),P=Math.cos(L);M.x=C*U,M.y=-T*i+g,M.z=C*P,d.push(M.x,M.y,M.z),_.set(U,S,P).normalize(),p.push(_.x,_.y,_.z),x.push(A,1-T),w.push(v++)}m.push(w)}for(let E=0;E<n;E++)for(let w=0;w<a;w++){let T=m[w][E],C=m[w+1][E],R=m[w+1][E+1],A=m[w][E+1];(t>0||w!==0)&&(h.push(T,C,A),b+=3),(r>0||w!==a-1)&&(h.push(C,R,A),b+=3)}c.addGroup(u,b,0),u+=b}function f(_){let M=v,b=new st,S=new X,E=0,w=_===!0?t:r,T=_===!0?1:-1;for(let R=1;R<=n;R++)d.push(0,g*T,0),p.push(0,T,0),x.push(.5,.5),v++;let C=v;for(let R=0;R<=n;R++){let A=R/n*l+o,L=Math.cos(A),U=Math.sin(A);S.x=w*U,S.y=g*T,S.z=w*L,d.push(S.x,S.y,S.z),p.push(0,T,0),b.x=L*.5+.5,b.y=U*.5*T+.5,x.push(b.x,b.y),v++}for(let R=0;R<n;R++){let A=M+R,L=C+R;_===!0?h.push(L,L+1,A):h.push(L+1,L,A),E+=3}c.addGroup(u,E,_===!0?1:2),u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Om(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ax=class Hm extends er{constructor(t=[],r=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:r,radius:i,detail:n};let a=[],s=[];o(n),c(i),h(),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(a.slice(),3)),this.setAttribute("uv",new Ht(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let f=new X,_=new X,M=new X;for(let b=0;b<r.length;b+=3)x(r[b+0],f),x(r[b+1],_),x(r[b+2],M),l(f,_,M,y)}function l(y,f,_,M){let b=M+1,S=[];for(let E=0;E<=b;E++){S[E]=[];let w=y.clone().lerp(_,E/b),T=f.clone().lerp(_,E/b),C=b-E;for(let R=0;R<=C;R++)R===0&&E===b?S[E][R]=w:S[E][R]=w.clone().lerp(T,R/C)}for(let E=0;E<b;E++)for(let w=0;w<2*(b-E)-1;w++){let T=Math.floor(w/2);w%2===0?(p(S[E][T+1]),p(S[E+1][T]),p(S[E][T])):(p(S[E][T+1]),p(S[E+1][T+1]),p(S[E+1][T]))}}function c(y){let f=new X;for(let _=0;_<a.length;_+=3)f.x=a[_+0],f.y=a[_+1],f.z=a[_+2],f.normalize().multiplyScalar(y),a[_+0]=f.x,a[_+1]=f.y,a[_+2]=f.z}function h(){let y=new X;for(let f=0;f<a.length;f+=3){y.x=a[f+0],y.y=a[f+1],y.z=a[f+2];let _=g(y)/2/Math.PI+.5,M=u(y)/Math.PI+.5;s.push(_,1-M)}v(),d()}function d(){for(let y=0;y<s.length;y+=6){let f=s[y+0],_=s[y+2],M=s[y+4],b=Math.max(f,_,M),S=Math.min(f,_,M);b>.9&&S<.1&&(f<.2&&(s[y+0]+=1),_<.2&&(s[y+2]+=1),M<.2&&(s[y+4]+=1))}}function p(y){a.push(y.x,y.y,y.z)}function x(y,f){let _=y*3;f.x=t[_+0],f.y=t[_+1],f.z=t[_+2]}function v(){let y=new X,f=new X,_=new X,M=new X,b=new st,S=new st,E=new st;for(let w=0,T=0;w<a.length;w+=9,T+=6){y.set(a[w+0],a[w+1],a[w+2]),f.set(a[w+3],a[w+4],a[w+5]),_.set(a[w+6],a[w+7],a[w+8]),b.set(s[T+0],s[T+1]),S.set(s[T+2],s[T+3]),E.set(s[T+4],s[T+5]),M.copy(y).add(f).add(_).divideScalar(3);let C=g(M);m(b,T+0,y,C),m(S,T+2,f,C),m(E,T+4,_,C)}}function m(y,f,_,M){M<0&&y.x===1&&(s[f]=y.x-1),_.x===0&&_.z===0&&(s[f]=M/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hm(t.vertices,t.indices,t.radius,t.details)}},Bm=class Vm extends Ax{constructor(t=1,r=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,r),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:r}}static fromJSON(t){return new Vm(t.radius,t.detail)}},bi=class Gm extends er{constructor(t=1,r=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:r,widthSegments:i,heightSegments:n};let a=t/2,s=r/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,p=r/l,x=[],v=[],m=[],g=[];for(let u=0;u<h;u++){let y=u*p-s;for(let f=0;f<c;f++){let _=f*d-a;v.push(_,-y,0),m.push(0,0,1),g.push(f/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<o;y++){let f=y+c*u,_=y+c*(u+1),M=y+1+c*(u+1),b=y+1+c*u;x.push(f,_,b),x.push(_,M,b)}this.setIndex(x),this.setAttribute("position",new Ht(v,3)),this.setAttribute("normal",new Ht(m,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gm(t.width,t.height,t.widthSegments,t.heightSegments)}},Hl=class $m extends er{constructor(t=1,r=32,i=16,n=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:r,heightSegments:i,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},r=Math.max(3,Math.floor(r)),i=Math.max(2,Math.floor(i));let l=Math.min(s+o,Math.PI),c=0,h=[],d=new X,p=new X,x=[],v=[],m=[],g=[];for(let u=0;u<=i;u++){let y=[],f=u/i,_=0;u===0&&s===0?_=.5/r:u===i&&l===Math.PI&&(_=-.5/r);for(let M=0;M<=r;M++){let b=M/r;d.x=-t*Math.cos(n+b*a)*Math.sin(s+f*o),d.y=t*Math.cos(s+f*o),d.z=t*Math.sin(n+b*a)*Math.sin(s+f*o),v.push(d.x,d.y,d.z),p.copy(d).normalize(),m.push(p.x,p.y,p.z),g.push(b+_,1-f),y.push(c++)}h.push(y)}for(let u=0;u<i;u++)for(let y=0;y<r;y++){let f=h[u][y+1],_=h[u][y],M=h[u+1][y],b=h[u+1][y+1];(u!==0||s>0)&&x.push(f,_,b),(u!==i-1||l<Math.PI)&&x.push(_,M,b)}this.setIndex(x),this.setAttribute("position",new Ht(v,3)),this.setAttribute("normal",new Ht(m,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $m(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},fo=class extends la{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fm,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ki,this.combine=Zh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cx=class extends la{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ov,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rx=class extends la{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _l(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Lx(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Bl=class{constructor(e,t,r,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(r),this.sampleValues=t,this.valueSize=r,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,r=this._cachedIndex,i=t[r],n=t[r-1];r:{e:{let a;t:{i:if(!(e<i)){for(let s=r+2;;){if(i===void 0){if(e<n)break i;return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}if(r===s)break;if(n=i,i=t[++r],e<i)break e}a=t.length;break t}if(!(e>=n)){let s=t[1];e<s&&(r=2,n=s);for(let o=r-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===o)break;if(i=n,n=t[--r-1],e>=n)break e}a=r,r=0;break t}break r}for(;r<a;){let s=r+a>>>1;e<t[s]?a=s:r=s+1}if(i=t[r],n=t[r-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return r=t.length,this._cachedIndex=r,this.copySampleValue_(r-1)}this._cachedIndex=r,this.intervalChanged_(r,n,i)}return this.interpolate_(r,n,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,r=this.sampleValues,i=this.valueSize,n=e*i;for(let a=0;a!==i;++a)t[a]=r[n+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ix=class extends Bl{constructor(e,t,r,i){super(e,t,r,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ep,endingEnd:ep}}intervalChanged_(e,t,r){let i=this.parameterPositions,n=e-2,a=e+1,s=i[n],o=i[a];if(s===void 0)switch(this.getSettings_().endingStart){case tp:n=e,s=2*t-r;break;case rp:n=i.length-2,s=t+i[n]-i[n+1];break;default:n=e,s=r}if(o===void 0)switch(this.getSettings_().endingEnd){case tp:a=e,o=2*r-t;break;case rp:a=1,o=r+i[1]-i[0];break;default:a=e-1,o=t}let l=(r-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-r),this._offsetPrev=n*c,this._offsetNext=a*c}interpolate_(e,t,r,i){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(r-t)/(i-t),v=x*x,m=v*x,g=-d*m+2*d*v-d*x,u=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,y=(-1-p)*m+(1.5+p)*v+.5*x,f=p*m-p*v;for(let _=0;_!==s;++_)n[_]=g*a[c+_]+u*a[l+_]+y*a[o+_]+f*a[h+_];return n}},Px=class extends Bl{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(r-t)/(i-t),h=1-c;for(let d=0;d!==s;++d)n[d]=a[l+d]*h+a[o+d]*c;return n}},Dx=class extends Bl{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ni=class{constructor(e,t,r,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=_l(t,this.TimeBufferType),this.values=_l(r,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,r;if(t.toJSON!==this.toJSON)r=t.toJSON(e);else{r={name:e.name,times:_l(e.times,Array),values:_l(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(r.interpolation=i)}return r.type=e.ValueTypeName,r}InterpolantFactoryMethodDiscrete(e){return new Dx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Px(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ix(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ll:t=this.InterpolantFactoryMethodDiscrete;break;case Gh:t=this.InterpolantFactoryMethodLinear;break;case bu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let r="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(r);return console.warn("THREE.KeyframeTrack:",r),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ll;case this.InterpolantFactoryMethodLinear:return Gh;case this.InterpolantFactoryMethodSmooth:return bu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let r=0,i=t.length;r!==i;++r)t[r]*=e}return this}trim(e,t){let r=this.times,i=r.length,n=0,a=i-1;for(;n!==i&&r[n]<e;)++n;for(;a!==-1&&r[a]>t;)--a;if(++a,n!==0||a!==i){n>=a&&(a=Math.max(a,1),n=a-1);let s=this.getValueSize();this.times=r.slice(n,a),this.values=this.values.slice(n*s,a*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let r=this.times,i=this.values,n=r.length;n===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==n;s++){let o=r[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,a),e=!1;break}a=o}if(i!==void 0&&Lx(i))for(let s=0,o=i.length;s!==o;++s){let l=i[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),r=this.getValueSize(),i=this.getInterpolation()===bu,n=e.length-1,a=1;for(let s=1;s<n;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(i)o=!0;else{let h=s*r,d=h-r,p=h+r;for(let x=0;x!==r;++x){let v=t[h+x];if(v!==t[d+x]||v!==t[p+x]){o=!0;break}}}if(o){if(s!==a){e[a]=e[s];let h=s*r,d=a*r;for(let p=0;p!==r;++p)t[d+p]=t[h+p]}++a}}if(n>0){e[a]=e[n];for(let s=n*r,o=a*r,l=0;l!==r;++l)t[o+l]=t[s+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*r)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),r=this.constructor,i=new r(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ni.prototype.ValueTypeName="";Ni.prototype.TimeBufferType=Float32Array;Ni.prototype.ValueBufferType=Float32Array;Ni.prototype.DefaultInterpolation=Gh;var po=class extends Ni{constructor(e,t,r){super(e,t,r)}};po.prototype.ValueTypeName="bool";po.prototype.ValueBufferType=Array;po.prototype.DefaultInterpolation=Ll;po.prototype.InterpolantFactoryMethodLinear=void 0;po.prototype.InterpolantFactoryMethodSmooth=void 0;var Ux=class extends Ni{constructor(e,t,r,i){super(e,t,r,i)}};Ux.prototype.ValueTypeName="color";var kx=class extends Ni{constructor(e,t,r,i){super(e,t,r,i)}};kx.prototype.ValueTypeName="number";var Nx=class extends Bl{constructor(e,t,r,i){super(e,t,r,i)}interpolate_(e,t,r,i){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=(r-t)/(i-t),l=e*s;for(let c=l+s;l!==c;l+=4)_i.slerpFlat(n,0,a,l-s,a,l,o);return n}},Wm=class extends Ni{constructor(e,t,r,i){super(e,t,r,i)}InterpolantFactoryMethodLinear(e){return new Nx(this.times,this.values,this.getValueSize(),e)}};Wm.prototype.ValueTypeName="quaternion";Wm.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends Ni{constructor(e,t,r){super(e,t,r)}};mo.prototype.ValueTypeName="string";mo.prototype.ValueBufferType=Array;mo.prototype.DefaultInterpolation=Ll;mo.prototype.InterpolantFactoryMethodLinear=void 0;mo.prototype.InterpolantFactoryMethodSmooth=void 0;var Fx=class extends Ni{constructor(e,t,r,i){super(e,t,r,i)}};Fx.prototype.ValueTypeName="vector";var zx=class{constructor(e,t,r){let i=this,n=!1,a=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.abortController=new AbortController,this.itemStart=function(c){s++,n===!1&&i.onStart!==void 0&&i.onStart(c,a,s),n=!0},this.itemEnd=function(c){a++,i.onProgress!==void 0&&i.onProgress(c,a,s),a===s&&(n=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(c){i.onError!==void 0&&i.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let p=l[h],x=l[h+1];if(p.global&&(p.lastIndex=0),p.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ox=new zx,Hx=class{constructor(e){this.manager=e!==void 0?e:Ox,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let r=this;return new Promise(function(i,n){r.load(e,i,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Hx.DEFAULT_MATERIAL_NAME="__DEFAULT";var sd=class extends Or{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vl=class extends sd{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Or.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xu=new kt,Rp=new X,Lp=new X,jm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ho,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,r=this.matrix;Rp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rp),Lp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lp),t.updateMatrixWorld(),Xu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?r.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ip=new kt,ro=new X,Zu=new X,Bx=class extends jm{constructor(){super(new ni(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new st(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){let r=this.camera,i=this.matrix,n=e.distance||r.far;n!==r.far&&(r.far=n,r.updateProjectionMatrix()),ro.setFromMatrixPosition(e.matrixWorld),r.position.copy(ro),Zu.copy(r.position),Zu.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(Zu),r.updateMatrixWorld(),i.makeTranslation(-ro.x,-ro.y,-ro.z),Ip.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ip,r.coordinateSystem,r.reversedDepth)}},qm=class extends sd{constructor(e,t,r=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=i,this.shadow=new Bx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Hn=class extends Lm{constructor(e=-1,t=1,r=1,i=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=i,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,i,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=i,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,i=(this.top+this.bottom)/2,n=r-e,a=r+e,s=i+t,o=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=l*this.view.offsetX,a=n+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(n,a,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vx=class extends jm{constructor(){super(new Hn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},as=class extends sd{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Or.DEFAULT_UP),this.updateMatrix(),this.target=new Or,this.shadow=new Vx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Gx=class extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},od="\\[\\]\\.:\\/",$x=new RegExp("["+od+"]","g"),ld="[^"+od+"]",Wx="[^"+od.replace("\\.","")+"]",jx=/((?:WC+[\/:])*)/.source.replace("WC",ld),qx=/(WCOD+)?/.source.replace("WCOD",Wx),Xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ld),Zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ld),Yx=new RegExp("^"+jx+qx+Xx+Zx+"$"),Kx=["material","materials","bones","map"],Jx=class{constructor(e,t,r){let i=r||Jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let r=this._targetGroup.nCachedObjects_,i=this._bindings[r];i!==void 0&&i.getValue(e,t)}setValue(e,t){let r=this._bindings;for(let i=this._targetGroup.nCachedObjects_,n=r.length;i!==n;++i)r[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,r=e.length;t!==r;++t)e[t].unbind()}},Jt=class Xa{constructor(t,r,i){this.path=r,this.parsedPath=i||Xa.parseTrackName(r),this.node=Xa.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,r,i){return t&&t.isAnimationObjectGroup?new Xa.Composite(t,r,i):new Xa(t,r,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($x,"")}static parseTrackName(t){let r=Yx.exec(t);if(r===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:r[2],objectName:r[3],objectIndex:r[4],propertyName:r[5],propertyIndex:r[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=i.nodeName.substring(n+1);Kx.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,r){if(r===void 0||r===""||r==="."||r===-1||r===t.name||r===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(r);if(i!==void 0)return i}if(t.children){let i=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===r||o.uuid===r)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,r){t[r]=this.targetObject[this.propertyName]}_getValue_array(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)t[r++]=i[n]}_getValue_arrayElement(t,r){t[r]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,r){this.resolvedProperty.toArray(t,r)}_setValue_direct(t,r){this.targetObject[this.propertyName]=t[r]}_setValue_direct_setNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,r){this.targetObject[this.propertyName]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[r++]}_setValue_array_setNeedsUpdate(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[r++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,r){let i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[r++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,r){this.resolvedProperty[this.propertyIndex]=t[r]}_setValue_arrayElement_setNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty[this.propertyIndex]=t[r],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,r){this.resolvedProperty.fromArray(t,r)}_setValue_fromArray_setNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,r){this.resolvedProperty.fromArray(t,r),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,r){this.bind(),this.getValue(t,r)}_setValue_unbound(t,r){this.bind(),this.setValue(t,r)}bind(){let t=this.node,r=this.parsedPath,i=r.objectName,n=r.propertyName,a=r.propertyIndex;if(t||(t=Xa.findNode(this.rootNode,r.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=r.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[n];if(s===void 0){let c=r.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Jt.Composite=Jx;Jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Jt.prototype.GetterByBindingType=[Jt.prototype._getValue_direct,Jt.prototype._getValue_array,Jt.prototype._getValue_arrayElement,Jt.prototype._getValue_toArray];Jt.prototype.SetterByBindingTypeAndVersioning=[[Jt.prototype._setValue_direct,Jt.prototype._setValue_direct_setNeedsUpdate,Jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_array,Jt.prototype._setValue_array_setNeedsUpdate,Jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_arrayElement,Jt.prototype._setValue_arrayElement_setNeedsUpdate,Jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Jt.prototype._setValue_fromArray,Jt.prototype._setValue_fromArray_setNeedsUpdate,Jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Iw=new Float32Array(1);function Pp(e,t,r,i){let n=Qx(i);switch(r){case cm:return e*t;case hm:return e*t/n.components*n.byteLength;case Qh:return e*t/n.components*n.byteLength;case dm:return e*t*2/n.components*n.byteLength;case ed:return e*t*2/n.components*n.byteLength;case um:return e*t*3/n.components*n.byteLength;case xi:return e*t*4/n.components*n.byteLength;case td:return e*t*4/n.components*n.byteLength;case Sl:case wl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Tl:case El:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case gh:case xh:return Math.max(e,16)*Math.max(t,8)/4;case mh:case vh:return Math.max(e,8)*Math.max(t,8)/2;case _h:case yh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case bh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Mh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case wh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Th:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Ah:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Lh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Dh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Uh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case kh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Nh:case Fh:case zh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Oh:case Hh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Bh:case Vh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${r} format.`)}function Qx(e){switch(e){case Ui:case am:return{byteLength:1,components:1};case no:case sm:case co:return{byteLength:2,components:1};case Kh:case Jh:return{byteLength:2,components:4};case cn:case Yh:case on:return{byteLength:4,components:1};case om:case lm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Xm(){let e=null,t=!1,r=null,i=null;function n(a,s){r(a,s),i=e.requestAnimationFrame(n)}return{start:function(){t!==!0&&r!==null&&(i=e.requestAnimationFrame(n),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){r=a},setContext:function(a){e=a}}}function e_(e){let t=new WeakMap;function r(o,l){let c=o.array,h=o.usage,d=c.byteLength,p=e.createBuffer();e.bindBuffer(l,p),e.bufferData(l,c,h),o.onUploadCallback();let x;if(c instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=e.HALF_FLOAT:x=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=e.SHORT;else if(c instanceof Uint32Array)x=e.UNSIGNED_INT;else if(c instanceof Int32Array)x=e.INT;else if(c instanceof Int8Array)x=e.BYTE;else if(c instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let h=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((x,v)=>x.start-v.start);let p=0;for(let x=1;x<d.length;x++){let v=d[p],m=d[x];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,d[p]=m)}d.length=p+1;for(let x=0,v=d.length;x<v;x++){let m=d[x];e.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,r(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:s}}var t_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,r_=`#ifdef USE_ALPHAHASH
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
#endif`,i_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o_=`#ifdef USE_AOMAP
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
#endif`,l_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,c_=`#ifdef USE_BATCHING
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
#endif`,u_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p_=`#ifdef USE_IRIDESCENCE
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
#endif`,m_=`#ifdef USE_BUMPMAP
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
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,S_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,w_=`#define PI 3.141592653589793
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
} // validated`,T_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E_=`vec3 transformedNormal = objectNormal;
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
#endif`,A_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I_="gl_FragColor = linearToOutputTexel( gl_FragColor );",P_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,k_=`#ifdef USE_ENVMAP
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
#endif`,N_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F_=`#ifdef USE_ENVMAP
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
#endif`,z_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V_=`#ifdef USE_GRADIENTMAP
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
}`,G_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$_=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,j_=`uniform bool receiveShadow;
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
#endif`,q_=`#ifdef USE_ENVMAP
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
#endif`,X_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,K_=`varying vec3 vViewPosition;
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
#endif`,Q_=`struct PhysicalMaterial {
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
}`,e3=`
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
#endif`,t3=`#if defined( RE_IndirectDiffuse )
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
#endif`,r3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,o3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u3=`#if defined( USE_POINTS_UV )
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
#endif`,h3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,d3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,f3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,m3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g3=`#ifdef USE_MORPHTARGETS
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
#endif`,v3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,y3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,S3=`#ifdef USE_NORMALMAP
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
#endif`,w3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,E3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,A3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,D3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,k3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,N3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O3=`float getShadowMask() {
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
}`,H3=`#ifdef USE_SKINNING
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
#endif`,V3=`#ifdef USE_SKINNING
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
#endif`,$3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,q3=`#ifndef saturate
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Z3=`#ifdef USE_TRANSMISSION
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
#endif`,Y3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ty=`uniform sampler2D t2D;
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ny=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sy=`#include <common>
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
}`,oy=`#if DEPTH_PACKING == 3200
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
}`,ly=`#define DISTANCE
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
}`,cy=`#define DISTANCE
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
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dy=`uniform float scale;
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
}`,fy=`uniform vec3 diffuse;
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
}`,py=`#include <common>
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#define LAMBERT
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
}`,vy=`#define LAMBERT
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
}`,xy=`#define MATCAP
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
}`,_y=`#define MATCAP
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
}`,yy=`#define NORMAL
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
}`,by=`#define NORMAL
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
}`,My=`#define PHONG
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
}`,Sy=`#define PHONG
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
}`,wy=`#define STANDARD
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
}`,Ty=`#define STANDARD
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
}`,Ey=`#define TOON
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
}`,Ay=`#define TOON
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
}`,Cy=`uniform float size;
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
}`,Ry=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Iy=`uniform vec3 color;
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
}`,Py=`uniform float rotation;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:t_,alphahash_pars_fragment:r_,alphamap_fragment:i_,alphamap_pars_fragment:n_,alphatest_fragment:a_,alphatest_pars_fragment:s_,aomap_fragment:o_,aomap_pars_fragment:l_,batching_pars_vertex:c_,batching_vertex:u_,begin_vertex:h_,beginnormal_vertex:d_,bsdfs:f_,iridescence_fragment:p_,bumpmap_pars_fragment:m_,clipping_planes_fragment:g_,clipping_planes_pars_fragment:v_,clipping_planes_pars_vertex:x_,clipping_planes_vertex:__,color_fragment:y_,color_pars_fragment:b_,color_pars_vertex:M_,color_vertex:S_,common:w_,cube_uv_reflection_fragment:T_,defaultnormal_vertex:E_,displacementmap_pars_vertex:A_,displacementmap_vertex:C_,emissivemap_fragment:R_,emissivemap_pars_fragment:L_,colorspace_fragment:I_,colorspace_pars_fragment:P_,envmap_fragment:D_,envmap_common_pars_fragment:U_,envmap_pars_fragment:k_,envmap_pars_vertex:N_,envmap_physical_pars_fragment:q_,envmap_vertex:F_,fog_vertex:z_,fog_pars_vertex:O_,fog_fragment:H_,fog_pars_fragment:B_,gradientmap_pars_fragment:V_,lightmap_pars_fragment:G_,lights_lambert_fragment:$_,lights_lambert_pars_fragment:W_,lights_pars_begin:j_,lights_toon_fragment:X_,lights_toon_pars_fragment:Z_,lights_phong_fragment:Y_,lights_phong_pars_fragment:K_,lights_physical_fragment:J_,lights_physical_pars_fragment:Q_,lights_fragment_begin:e3,lights_fragment_maps:t3,lights_fragment_end:r3,logdepthbuf_fragment:i3,logdepthbuf_pars_fragment:n3,logdepthbuf_pars_vertex:a3,logdepthbuf_vertex:s3,map_fragment:o3,map_pars_fragment:l3,map_particle_fragment:c3,map_particle_pars_fragment:u3,metalnessmap_fragment:h3,metalnessmap_pars_fragment:d3,morphinstance_vertex:f3,morphcolor_vertex:p3,morphnormal_vertex:m3,morphtarget_pars_vertex:g3,morphtarget_vertex:v3,normal_fragment_begin:x3,normal_fragment_maps:_3,normal_pars_fragment:y3,normal_pars_vertex:b3,normal_vertex:M3,normalmap_pars_fragment:S3,clearcoat_normal_fragment_begin:w3,clearcoat_normal_fragment_maps:T3,clearcoat_pars_fragment:E3,iridescence_pars_fragment:A3,opaque_fragment:C3,packing:R3,premultiplied_alpha_fragment:L3,project_vertex:I3,dithering_fragment:P3,dithering_pars_fragment:D3,roughnessmap_fragment:U3,roughnessmap_pars_fragment:k3,shadowmap_pars_fragment:N3,shadowmap_pars_vertex:F3,shadowmap_vertex:z3,shadowmask_pars_fragment:O3,skinbase_vertex:H3,skinning_pars_vertex:B3,skinning_vertex:V3,skinnormal_vertex:G3,specularmap_fragment:$3,specularmap_pars_fragment:W3,tonemapping_fragment:j3,tonemapping_pars_fragment:q3,transmission_fragment:X3,transmission_pars_fragment:Z3,uv_pars_fragment:Y3,uv_pars_vertex:K3,uv_vertex:J3,worldpos_vertex:Q3,background_vert:ey,background_frag:ty,backgroundCube_vert:ry,backgroundCube_frag:iy,cube_vert:ny,cube_frag:ay,depth_vert:sy,depth_frag:oy,distanceRGBA_vert:ly,distanceRGBA_frag:cy,equirect_vert:uy,equirect_frag:hy,linedashed_vert:dy,linedashed_frag:fy,meshbasic_vert:py,meshbasic_frag:my,meshlambert_vert:gy,meshlambert_frag:vy,meshmatcap_vert:xy,meshmatcap_frag:_y,meshnormal_vert:yy,meshnormal_frag:by,meshphong_vert:My,meshphong_frag:Sy,meshphysical_vert:wy,meshphysical_frag:Ty,meshtoon_vert:Ey,meshtoon_frag:Ay,points_vert:Cy,points_frag:Ry,shadow_vert:Ly,shadow_frag:Iy,sprite_vert:Py,sprite_frag:Dy},Be={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Ri={basic:{uniforms:zr([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:zr([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new We(0)}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:zr([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:zr([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:zr([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new We(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:zr([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:zr([Be.points,Be.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:zr([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:zr([Be.common,Be.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:zr([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:zr([Be.sprite,Be.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distanceRGBA:{uniforms:zr([Be.common,Be.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distanceRGBA_vert,fragmentShader:_t.distanceRGBA_frag},shadow:{uniforms:zr([Be.lights,Be.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ri.physical={uniforms:zr([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var yl={r:0,b:0,g:0},Qn=new ki,Uy=new kt;function ky(e,t,r,i,n,a,s){let o=new We(0),l=a===!0?0:1,c,h,d=null,p=0,x=null;function v(f){let _=f.isScene===!0?f.background:null;return _&&_.isTexture&&(_=(f.backgroundBlurriness>0?r:t).get(_)),_}function m(f){let _=!1,M=v(f);M===null?u(o,l):M&&M.isColor&&(u(M,1),_=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(f,_){let M=v(_);M&&(M.isCubeTexture||M.mapping===Nl)?(h===void 0&&(h=new Ft(new uo(1,1,1),new xr({name:"BackgroundCubeMaterial",uniforms:rs(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Qn.copy(_.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(Qn)),h.material.toneMapped=It.getTransfer(M.colorSpace)!==zt,(d!==M||p!==M.version||x!==e.toneMapping)&&(h.material.needsUpdate=!0,d=M,p=M.version,x=e.toneMapping),h.layers.enableAll(),f.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ft(new bi(2,2),new xr({name:"BackgroundMaterial",uniforms:rs(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=It.getTransfer(M.colorSpace)!==zt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||p!==M.version||x!==e.toneMapping)&&(c.material.needsUpdate=!0,d=M,p=M.version,x=e.toneMapping),c.layers.enableAll(),f.unshift(c,c.geometry,c.material,0,0,null))}function u(f,_){f.getRGB(yl,Rm(e)),i.buffers.color.setClear(yl.r,yl.g,yl.b,_,s)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(f,_=1){o.set(f),l=_,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(f){l=f,u(o,l)},render:m,addToRenderList:g,dispose:y}}function Ny(e,t){let r=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},n=p(null),a=n,s=!1;function o(T,C,R,A,L){let U=!1,P=d(A,R,C);a!==P&&(a=P,c(a.object)),U=x(T,A,R,L),U&&v(T,A,R,L),L!==null&&t.update(L,e.ELEMENT_ARRAY_BUFFER),(U||s)&&(s=!1,_(T,C,R,A),L!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return e.createVertexArray()}function c(T){return e.bindVertexArray(T)}function h(T){return e.deleteVertexArray(T)}function d(T,C,R){let A=R.wireframe===!0,L=i[T.id];L===void 0&&(L={},i[T.id]=L);let U=L[C.id];U===void 0&&(U={},L[C.id]=U);let P=U[A];return P===void 0&&(P=p(l()),U[A]=P),P}function p(T){let C=[],R=[],A=[];for(let L=0;L<r;L++)C[L]=0,R[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:A,object:T,attributes:{},index:null}}function x(T,C,R,A){let L=a.attributes,U=C.attributes,P=0,z=R.getAttributes();for(let I in z)if(z[I].location>=0){let O=L[I],V=U[I];if(V===void 0&&(I==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),I==="instanceColor"&&T.instanceColor&&(V=T.instanceColor)),O===void 0||O.attribute!==V||V&&O.data!==V.data)return!0;P++}return a.attributesNum!==P||a.index!==A}function v(T,C,R,A){let L={},U=C.attributes,P=0,z=R.getAttributes();for(let I in z)if(z[I].location>=0){let O=U[I];O===void 0&&(I==="instanceMatrix"&&T.instanceMatrix&&(O=T.instanceMatrix),I==="instanceColor"&&T.instanceColor&&(O=T.instanceColor));let V={};V.attribute=O,O&&O.data&&(V.data=O.data),L[I]=V,P++}a.attributes=L,a.attributesNum=P,a.index=A}function m(){let T=a.newAttributes;for(let C=0,R=T.length;C<R;C++)T[C]=0}function g(T){u(T,0)}function u(T,C){let R=a.newAttributes,A=a.enabledAttributes,L=a.attributeDivisors;R[T]=1,A[T]===0&&(e.enableVertexAttribArray(T),A[T]=1),L[T]!==C&&(e.vertexAttribDivisor(T,C),L[T]=C)}function y(){let T=a.newAttributes,C=a.enabledAttributes;for(let R=0,A=C.length;R<A;R++)C[R]!==T[R]&&(e.disableVertexAttribArray(R),C[R]=0)}function f(T,C,R,A,L,U,P){P===!0?e.vertexAttribIPointer(T,C,R,L,U):e.vertexAttribPointer(T,C,R,A,L,U)}function _(T,C,R,A){m();let L=A.attributes,U=R.getAttributes(),P=C.defaultAttributeValues;for(let z in U){let I=U[z];if(I.location>=0){let O=L[z];if(O===void 0&&(z==="instanceMatrix"&&T.instanceMatrix&&(O=T.instanceMatrix),z==="instanceColor"&&T.instanceColor&&(O=T.instanceColor)),O!==void 0){let V=O.normalized,j=O.itemSize,Z=t.get(O);if(Z===void 0)continue;let ve=Z.buffer,de=Z.type,G=Z.bytesPerElement,ie=de===e.INT||de===e.UNSIGNED_INT||O.gpuType===Yh;if(O.isInterleavedBufferAttribute){let le=O.data,ue=le.stride,K=O.offset;if(le.isInstancedInterleavedBuffer){for(let te=0;te<I.locationSize;te++)u(I.location+te,le.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let te=0;te<I.locationSize;te++)g(I.location+te);e.bindBuffer(e.ARRAY_BUFFER,ve);for(let te=0;te<I.locationSize;te++)f(I.location+te,j/I.locationSize,de,V,ue*G,(K+j/I.locationSize*te)*G,ie)}else{if(O.isInstancedBufferAttribute){for(let le=0;le<I.locationSize;le++)u(I.location+le,O.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let le=0;le<I.locationSize;le++)g(I.location+le);e.bindBuffer(e.ARRAY_BUFFER,ve);for(let le=0;le<I.locationSize;le++)f(I.location+le,j/I.locationSize,de,V,j*G,j/I.locationSize*le*G,ie)}}else if(P!==void 0){let V=P[z];if(V!==void 0)switch(V.length){case 2:e.vertexAttrib2fv(I.location,V);break;case 3:e.vertexAttrib3fv(I.location,V);break;case 4:e.vertexAttrib4fv(I.location,V);break;default:e.vertexAttrib1fv(I.location,V)}}}}y()}function M(){E();for(let T in i){let C=i[T];for(let R in C){let A=C[R];for(let L in A)h(A[L].object),delete A[L];delete C[R]}delete i[T]}}function b(T){if(i[T.id]===void 0)return;let C=i[T.id];for(let R in C){let A=C[R];for(let L in A)h(A[L].object),delete A[L];delete C[R]}delete i[T.id]}function S(T){for(let C in i){let R=i[C];if(R[T.id]===void 0)continue;let A=R[T.id];for(let L in A)h(A[L].object),delete A[L];delete R[T.id]}}function E(){w(),s=!0,a!==n&&(a=n,c(a.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:E,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:m,enableAttribute:g,disableUnusedAttributes:y}}function Fy(e,t,r){let i;function n(c){i=c}function a(c,h){e.drawArrays(i,c,h),r.update(h,i,1)}function s(c,h,d){d!==0&&(e.drawArraysInstanced(i,c,h,d),r.update(h,i,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,d);let p=0;for(let x=0;x<d;x++)p+=h[x];r.update(p,i,1)}function l(c,h,d,p){if(d===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<c.length;v++)s(c[v],h[v],p[v]);else{x.multiDrawArraysInstancedWEBGL(i,c,0,h,0,p,0,d);let v=0;for(let m=0;m<d;m++)v+=h[m]*p[m];r.update(v,i,1)}}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zy(e,t,r,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=e.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(S){return!(S!==xi&&i.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let E=S===co&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Ui&&i.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==on&&!E)}function l(S){if(S==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=r.precision!==void 0?r.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=r.logarithmicDepthBuffer===!0,p=r.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),f=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:p,maxTextures:x,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:y,maxVaryings:f,maxFragmentUniforms:_,vertexTextures:M,maxSamples:b}}function Oy(e){let t=this,r=null,i=0,n=!1,a=!1,s=new ta,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let x=d.length!==0||p||i!==0||n;return n=p,i=d.length,x},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,p){r=h(d,p,0)},this.setState=function(d,p,x){let v=d.clippingPlanes,m=d.clipIntersection,g=d.clipShadows,u=e.get(d);if(!n||v===null||v.length===0||a&&!g)a?h(null):c();else{let y=a?0:i,f=y*4,_=u.clippingState||null;l.value=_,_=h(v,p,f,x);for(let M=0;M!==f;++M)_[M]=r[M];u.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==r&&(l.value=r,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,p,x,v){let m=d!==null?d.length:0,g=null;if(m!==0){if(g=l.value,v!==!0||g===null){let u=x+m*4,y=p.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<u)&&(g=new Float32Array(u));for(let f=0,_=x;f!==m;++f,_+=4)s.copy(d[f]).applyMatrix4(y,o),s.normal.toArray(g,_),g[_+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function Hy(e){let t=new WeakMap;function r(s,o){return o===hh?s.mapping=Qa:o===dh&&(s.mapping=es),s}function i(s){if(s&&s.isTexture){let o=s.mapping;if(o===hh||o===dh)if(t.has(s)){let l=t.get(s).texture;return r(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new yx(l.height);return c.fromEquirectangularTexture(e,s),t.set(s,c),s.addEventListener("dispose",n),r(c.texture,s.mapping)}else return null}}return s}function n(s){let o=s.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}var Ya=4,Dp=[.125,.215,.35,.446,.526,.582],na=20,Yu=new Hn,Up=new We,Ku=null,Ju=0,Qu=0,eh=!1,ra=(1+Math.sqrt(5))/2,Wa=1/ra,kp=[new X(-ra,Wa,0),new X(ra,Wa,0),new X(-Wa,0,ra),new X(Wa,0,ra),new X(0,ra,-Wa),new X(0,ra,Wa),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],By=new X,Np=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,i=100,n={}){let{size:a=256,position:s=By}=n;Ku=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,r,i,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Op(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ku,Ju,Qu),this._renderer.xr.enabled=eh,e.scissorTest=!1,bl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qa||e.mapping===es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ku=this._renderer.getRenderTarget(),Ju=this._renderer.getActiveCubeFace(),Qu=this._renderer.getActiveMipmapLevel(),eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:ai,minFilter:ai,generateMipmaps:!1,type:co,format:xi,colorSpace:ts,depthBuffer:!1},i=Fp(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fp(e,t,r);let{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vy(n)),this._blurMaterial=Gy(n,e,t)}return i}_compileMaterial(e){let t=new Ft(this._lodPlanes[0],e);this._renderer.compile(t,Yu)}_sceneToCubeUV(e,t,r,i,n){let a=new ni(90,1,t,r),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Up),l.toneMapping=Fn,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(i),l.clearDepth(),l.setRenderTarget(null));let d=new dn({name:"PMREM.Background",side:vr,depthWrite:!1,depthTest:!1}),p=new Ft(new uo,d),x=!1,v=e.background;v?v.isColor&&(d.color.copy(v),e.background=null,x=!0):(d.color.copy(Up),x=!0);for(let m=0;m<6;m++){let g=m%3;g===0?(a.up.set(0,s[m],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x+o[m],n.y,n.z)):g===1?(a.up.set(0,0,s[m]),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y+o[m],n.z)):(a.up.set(0,s[m],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y,n.z+o[m]));let u=this._cubeSize;bl(i,g*u,m>2?u:0,u,u),l.setRenderTarget(i),x&&l.render(p,a),l.render(e,a)}p.geometry.dispose(),p.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=v}_textureToCubeUV(e,t){let r=this._renderer,i=e.mapping===Qa||e.mapping===es;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Op()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zp());let n=i?this._cubemapMaterial:this._equirectMaterial,a=new Ft(this._lodPlanes[0],n),s=n.uniforms;s.envMap.value=e;let o=this._cubeSize;bl(t,0,0,3*o,2*o),r.setRenderTarget(t),r.render(a,Yu)}_applyPMREM(e){let t=this._renderer,r=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let n=1;n<i;n++){let a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),s=kp[(i-n-1)%kp.length];this._blur(e,n-1,n,a,s)}t.autoClear=r}_blur(e,t,r,i,n){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,r,i,"latitudinal",n),this._halfBlur(a,e,r,r,i,"longitudinal",n)}_halfBlur(e,t,r,i,n,a,s){let o=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Ft(this._lodPlanes[i],l),d=l.uniforms,p=this._sizeLods[r]-1,x=isFinite(n)?Math.PI/(2*p):2*Math.PI/(2*na-1),v=n/x,m=isFinite(n)?1+Math.floor(c*v):na;m>na&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${na}`);let g=[],u=0;for(let b=0;b<na;++b){let S=b/v,E=Math.exp(-S*S/2);g.push(E),b===0?u+=E:b<m&&(u+=2*E)}for(let b=0;b<g.length;b++)g[b]=g[b]/u;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=a==="latitudinal",s&&(d.poleAxis.value=s);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-r;let f=this._sizeLods[i],_=3*f*(i>y-Ya?i-y+Ya:0),M=4*(this._cubeSize-f);bl(t,_,M,3*f,2*f),o.setRenderTarget(t),o.render(h,Yu)}};function Vy(e){let t=[],r=[],i=[],n=e,a=e-Ya+1+Dp.length;for(let s=0;s<a;s++){let o=Math.pow(2,n);r.push(o);let l=1/o;s>e-Ya?l=Dp[s-e+Ya-1]:s===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,p=[h,h,d,h,d,d,h,h,d,d,h,d],x=6,v=6,m=3,g=2,u=1,y=new Float32Array(m*v*x),f=new Float32Array(g*v*x),_=new Float32Array(u*v*x);for(let b=0;b<x;b++){let S=b%3*2/3-1,E=b>2?0:-1,w=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];y.set(w,m*v*b),f.set(p,g*v*b);let T=[b,b,b,b,b,b];_.set(T,u*v*b)}let M=new er;M.setAttribute("position",new Qt(y,m)),M.setAttribute("uv",new Qt(f,g)),M.setAttribute("faceIndex",new Qt(_,u)),t.push(M),n>Ya&&n--}return{lodPlanes:t,sizeLods:r,sigmas:i}}function Fp(e,t,r){let i=new un(e,t,r);return i.texture.mapping=Nl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function bl(e,t,r,i,n){e.viewport.set(t,r,i,n),e.scissor.set(t,r,i,n)}function Gy(e,t,r){let i=new Float32Array(na),n=new X(0,1,0);return new xr({name:"SphericalGaussianBlur",defines:{n:na,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/r,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:cd(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function zp(){return new xr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cd(),fragmentShader:`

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
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function Op(){return new xr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nn,depthTest:!1,depthWrite:!1})}function cd(){return`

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
	`}function $y(e){let t=new WeakMap,r=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===hh||l===dh,h=l===Qa||l===es;if(c||h){let d=t.get(o),p=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return r===null&&(r=new Np(e)),d=c?r.fromEquirectangular(o,d):r.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let x=o.image;return c&&x&&x.height>0||h&&x&&n(x)?(r===null&&(r=new Np(e)),d=c?r.fromEquirectangular(o):r.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function s(){t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:s}}function Wy(e){let t={};function r(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=e.getExtension(i)}return t[i]=n,n}return{has:function(i){return r(i)!==null},init:function(){r("EXT_color_buffer_float"),r("WEBGL_clip_cull_distance"),r("OES_texture_float_linear"),r("EXT_color_buffer_half_float"),r("WEBGL_multisampled_render_to_texture"),r("WEBGL_render_shared_exponent")},get:function(i){let n=r(i);return n===null&&lo("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function jy(e,t,r,i){let n={},a=new WeakMap;function s(d){let p=d.target;p.index!==null&&t.remove(p.index);for(let v in p.attributes)t.remove(p.attributes[v]);p.removeEventListener("dispose",s),delete n[p.id];let x=a.get(p);x&&(t.remove(x),a.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,r.memory.geometries--}function o(d,p){return n[p.id]===!0||(p.addEventListener("dispose",s),n[p.id]=!0,r.memory.geometries++),p}function l(d){let p=d.attributes;for(let x in p)t.update(p[x],e.ARRAY_BUFFER)}function c(d){let p=[],x=d.index,v=d.attributes.position,m=0;if(x!==null){let y=x.array;m=x.version;for(let f=0,_=y.length;f<_;f+=3){let M=y[f+0],b=y[f+1],S=y[f+2];p.push(M,b,b,S,S,M)}}else if(v!==void 0){let y=v.array;m=v.version;for(let f=0,_=y.length/3-1;f<_;f+=3){let M=f+0,b=f+1,S=f+2;p.push(M,b,b,S,S,M)}}else return;let g=new(xm(p)?Em:Tm)(p,1);g.version=m;let u=a.get(d);u&&t.remove(u),a.set(d,g)}function h(d){let p=a.get(d);if(p){let x=d.index;x!==null&&p.version<x.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function qy(e,t,r){let i;function n(p){i=p}let a,s;function o(p){a=p.type,s=p.bytesPerElement}function l(p,x){e.drawElements(i,x,a,p*s),r.update(x,i,1)}function c(p,x,v){v!==0&&(e.drawElementsInstanced(i,x,a,p*s,v),r.update(x,i,v))}function h(p,x,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,x,0,a,p,0,v);let m=0;for(let g=0;g<v;g++)m+=x[g];r.update(m,i,1)}function d(p,x,v,m){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<p.length;u++)c(p[u]/s,x[u],m[u]);else{g.multiDrawElementsInstancedWEBGL(i,x,0,a,p,0,m,0,v);let u=0;for(let y=0;y<v;y++)u+=x[y]*m[y];r.update(u,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Xy(e){let t={geometries:0,textures:0},r={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(r.calls++,s){case e.TRIANGLES:r.triangles+=o*(a/3);break;case e.LINES:r.lines+=o*(a/2);break;case e.LINE_STRIP:r.lines+=o*(a-1);break;case e.LINE_LOOP:r.lines+=o*a;break;case e.POINTS:r.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){r.calls=0,r.triangles=0,r.points=0,r.lines=0}return{memory:t,render:r,programs:null,autoReset:!0,reset:n,update:i}}function Zy(e,t,r){let i=new WeakMap,n=new Tt;function a(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,p=i.get(o);if(p===void 0||p.count!==d){let x=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",x)};p!==void 0&&p.texture.dispose();let v=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],f=o.morphAttributes.color||[],_=0;v===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let M=o.attributes.position.count*_,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*d),E=new ym(S,M,b,d);E.type=on,E.needsUpdate=!0;let w=_*4;for(let T=0;T<d;T++){let C=u[T],R=y[T],A=f[T],L=M*b*4*T;for(let U=0;U<C.count;U++){let P=U*w;v===!0&&(n.fromBufferAttribute(C,U),S[L+P+0]=n.x,S[L+P+1]=n.y,S[L+P+2]=n.z,S[L+P+3]=0),m===!0&&(n.fromBufferAttribute(R,U),S[L+P+4]=n.x,S[L+P+5]=n.y,S[L+P+6]=n.z,S[L+P+7]=0),g===!0&&(n.fromBufferAttribute(A,U),S[L+P+8]=n.x,S[L+P+9]=n.y,S[L+P+10]=n.z,S[L+P+11]=A.itemSize===4?n.w:1)}}p={count:d,texture:E,size:new st(M,b)},i.set(o,p),o.addEventListener("dispose",x)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,r);else{let x=0;for(let m=0;m<c.length;m++)x+=c[m];let v=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",p.texture,r),l.getUniforms().setValue(e,"morphTargetsTextureSize",p.size)}return{update:a}}function Yy(e,t,r,i){let n=new WeakMap;function a(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(r.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&r.update(l.instanceColor,e.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;n.get(p)!==c&&(p.update(),n.set(p,c))}return d}function s(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),r.remove(c.instanceMatrix),c.instanceColor!==null&&r.remove(c.instanceColor)}return{update:a,dispose:s}}var Zm=new yi,Hp=new Ol(1,1),Ym=new ym,Km=new ix,Jm=new Im,Bp=[],Vp=[],Gp=new Float32Array(16),$p=new Float32Array(9),Wp=new Float32Array(4);function ss(e,t,r){let i=e[0];if(i<=0||i>0)return e;let n=t*r,a=Bp[n];if(a===void 0&&(a=new Float32Array(n),Bp[n]=a),t!==0){i.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=r,e[s].toArray(a,o)}return a}function fr(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function pr(e,t){for(let r=0,i=t.length;r<i;r++)e[r]=t[r]}function Gl(e,t){let r=Vp[t];r===void 0&&(r=new Int32Array(t),Vp[t]=r);for(let i=0;i!==t;++i)r[i]=e.allocateTextureUnit();return r}function Ky(e,t){let r=this.cache;r[0]!==t&&(e.uniform1f(this.addr,t),r[0]=t)}function Jy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(fr(r,t))return;e.uniform2fv(this.addr,t),pr(r,t)}}function Qy(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else if(t.r!==void 0)(r[0]!==t.r||r[1]!==t.g||r[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),r[0]=t.r,r[1]=t.g,r[2]=t.b);else{if(fr(r,t))return;e.uniform3fv(this.addr,t),pr(r,t)}}function eb(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(fr(r,t))return;e.uniform4fv(this.addr,t),pr(r,t)}}function tb(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(fr(r,t))return;e.uniformMatrix2fv(this.addr,!1,t),pr(r,t)}else{if(fr(r,i))return;Wp.set(i),e.uniformMatrix2fv(this.addr,!1,Wp),pr(r,i)}}function rb(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(fr(r,t))return;e.uniformMatrix3fv(this.addr,!1,t),pr(r,t)}else{if(fr(r,i))return;$p.set(i),e.uniformMatrix3fv(this.addr,!1,$p),pr(r,i)}}function ib(e,t){let r=this.cache,i=t.elements;if(i===void 0){if(fr(r,t))return;e.uniformMatrix4fv(this.addr,!1,t),pr(r,t)}else{if(fr(r,i))return;Gp.set(i),e.uniformMatrix4fv(this.addr,!1,Gp),pr(r,i)}}function nb(e,t){let r=this.cache;r[0]!==t&&(e.uniform1i(this.addr,t),r[0]=t)}function ab(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(fr(r,t))return;e.uniform2iv(this.addr,t),pr(r,t)}}function sb(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(fr(r,t))return;e.uniform3iv(this.addr,t),pr(r,t)}}function ob(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(fr(r,t))return;e.uniform4iv(this.addr,t),pr(r,t)}}function lb(e,t){let r=this.cache;r[0]!==t&&(e.uniform1ui(this.addr,t),r[0]=t)}function cb(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),r[0]=t.x,r[1]=t.y);else{if(fr(r,t))return;e.uniform2uiv(this.addr,t),pr(r,t)}}function ub(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),r[0]=t.x,r[1]=t.y,r[2]=t.z);else{if(fr(r,t))return;e.uniform3uiv(this.addr,t),pr(r,t)}}function hb(e,t){let r=this.cache;if(t.x!==void 0)(r[0]!==t.x||r[1]!==t.y||r[2]!==t.z||r[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=t.w);else{if(fr(r,t))return;e.uniform4uiv(this.addr,t),pr(r,t)}}function db(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n);let a;this.type===e.SAMPLER_2D_SHADOW?(Hp.compareFunction=pm,a=Hp):a=Zm,r.setTexture2D(t||a,n)}function fb(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTexture3D(t||Km,n)}function pb(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTextureCube(t||Jm,n)}function mb(e,t,r){let i=this.cache,n=r.allocateTextureUnit();i[0]!==n&&(e.uniform1i(this.addr,n),i[0]=n),r.setTexture2DArray(t||Ym,n)}function gb(e){switch(e){case 5126:return Ky;case 35664:return Jy;case 35665:return Qy;case 35666:return eb;case 35674:return tb;case 35675:return rb;case 35676:return ib;case 5124:case 35670:return nb;case 35667:case 35671:return ab;case 35668:case 35672:return sb;case 35669:case 35673:return ob;case 5125:return lb;case 36294:return cb;case 36295:return ub;case 36296:return hb;case 35678:case 36198:case 36298:case 36306:case 35682:return db;case 35679:case 36299:case 36307:return fb;case 35680:case 36300:case 36308:case 36293:return pb;case 36289:case 36303:case 36311:case 36292:return mb}}function vb(e,t){e.uniform1fv(this.addr,t)}function xb(e,t){let r=ss(t,this.size,2);e.uniform2fv(this.addr,r)}function _b(e,t){let r=ss(t,this.size,3);e.uniform3fv(this.addr,r)}function yb(e,t){let r=ss(t,this.size,4);e.uniform4fv(this.addr,r)}function bb(e,t){let r=ss(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,r)}function Mb(e,t){let r=ss(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,r)}function Sb(e,t){let r=ss(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,r)}function wb(e,t){e.uniform1iv(this.addr,t)}function Tb(e,t){e.uniform2iv(this.addr,t)}function Eb(e,t){e.uniform3iv(this.addr,t)}function Ab(e,t){e.uniform4iv(this.addr,t)}function Cb(e,t){e.uniform1uiv(this.addr,t)}function Rb(e,t){e.uniform2uiv(this.addr,t)}function Lb(e,t){e.uniform3uiv(this.addr,t)}function Ib(e,t){e.uniform4uiv(this.addr,t)}function Pb(e,t,r){let i=this.cache,n=t.length,a=Gl(r,n);fr(i,a)||(e.uniform1iv(this.addr,a),pr(i,a));for(let s=0;s!==n;++s)r.setTexture2D(t[s]||Zm,a[s])}function Db(e,t,r){let i=this.cache,n=t.length,a=Gl(r,n);fr(i,a)||(e.uniform1iv(this.addr,a),pr(i,a));for(let s=0;s!==n;++s)r.setTexture3D(t[s]||Km,a[s])}function Ub(e,t,r){let i=this.cache,n=t.length,a=Gl(r,n);fr(i,a)||(e.uniform1iv(this.addr,a),pr(i,a));for(let s=0;s!==n;++s)r.setTextureCube(t[s]||Jm,a[s])}function kb(e,t,r){let i=this.cache,n=t.length,a=Gl(r,n);fr(i,a)||(e.uniform1iv(this.addr,a),pr(i,a));for(let s=0;s!==n;++s)r.setTexture2DArray(t[s]||Ym,a[s])}function Nb(e){switch(e){case 5126:return vb;case 35664:return xb;case 35665:return _b;case 35666:return yb;case 35674:return bb;case 35675:return Mb;case 35676:return Sb;case 5124:case 35670:return wb;case 35667:case 35671:return Tb;case 35668:case 35672:return Eb;case 35669:case 35673:return Ab;case 5125:return Cb;case 36294:return Rb;case 36295:return Lb;case 36296:return Ib;case 35678:case 36198:case 36298:case 36306:case 35682:return Pb;case 35679:case 36299:case 36307:return Db;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return kb}}var Fb=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=gb(t.type)}},zb=class{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nb(t.type)}},Ob=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){let i=this.seq;for(let n=0,a=i.length;n!==a;++n){let s=i[n];s.setValue(e,t[s.id],r)}}},th=/(\w+)(\])?(\[|\.)?/g;function jp(e,t){e.seq.push(t),e.map[t.id]=t}function Hb(e,t,r){let i=e.name,n=i.length;for(th.lastIndex=0;;){let a=th.exec(i),s=th.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===n){jp(r,c===void 0?new Fb(o,e,t):new zb(o,e,t));break}else{let h=r.map[o];h===void 0&&(h=new Ob(o),jp(r,h)),r=h}}}var Rl=class{constructor(e,t){this.seq=[],this.map={};let r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<r;++i){let n=e.getActiveUniform(t,i),a=e.getUniformLocation(t,n.name);Hb(n,a,this)}}setValue(e,t,r,i){let n=this.map[t];n!==void 0&&n.setValue(e,r,i)}setOptional(e,t,r){let i=t[r];i!==void 0&&this.setValue(e,r,i)}static upload(e,t,r,i){for(let n=0,a=t.length;n!==a;++n){let s=t[n],o=r[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,i)}}static seqWithValue(e,t){let r=[];for(let i=0,n=e.length;i!==n;++i){let a=e[i];a.id in t&&r.push(a)}return r}};function qp(e,t,r){let i=e.createShader(t);return e.shaderSource(i,r),e.compileShader(i),i}var Bb=37297,Vb=0;function Gb(e,t){let r=e.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,r.length);for(let s=n;s<a;s++){let o=s+1;i.push(`${o===t?">":" "} ${o}: ${r[s]}`)}return i.join(`
`)}var Xp=new mt;function $b(e){It._getMatrix(Xp,It.workingColorSpace,e);let t=`mat3( ${Xp.elements.map(r=>r.toFixed(4))} )`;switch(It.getTransfer(e)){case Il:return[t,"LinearTransferOETF"];case zt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Zp(e,t,r){let i=e.getShaderParameter(t,e.COMPILE_STATUS),n=(e.getShaderInfoLog(t)||"").trim();if(i&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return r.toUpperCase()+`

`+n+`

`+Gb(e.getShaderSource(t),s)}else return n}function Wb(e,t){let r=$b(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${r[1]}( vec4( value.rgb * ${r[0]}, value.a ) );`,"}"].join(`
`)}function jb(e,t){let r;switch(t){case Iv:r="Linear";break;case Pv:r="Reinhard";break;case Dv:r="Cineon";break;case Uv:r="ACESFilmic";break;case Nv:r="AgX";break;case Fv:r="Neutral";break;case kv:r="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),r="Linear"}return"vec3 "+e+"( vec3 color ) { return "+r+"ToneMapping( color ); }"}var Ml=new X;function qb(){It.getLuminanceCoefficients(Ml);let e=Ml.x.toFixed(4),t=Ml.y.toFixed(4),r=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${r} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xb(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function Zb(e){let t=[];for(let r in e){let i=e[r];i!==!1&&t.push("#define "+r+" "+i)}return t.join(`
`)}function Yb(e,t){let r={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let a=e.getActiveAttrib(t,n),s=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),r[s]={type:a.type,location:e.getAttribLocation(t,s),locationSize:o}}return r}function io(e){return e!==""}function Yp(e,t){let r=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,r).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Kp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Kb=/^[ \t]*#include +<([\w\d./]+)>/gm;function qh(e){return e.replace(Kb,Qb)}var Jb=new Map;function Qb(e,t){let r=_t[t];if(r===void 0){let i=Jb.get(t);if(i!==void 0)r=_t[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return qh(r)}var eM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jp(e){return e.replace(eM,tM)}function tM(e,t,r,i){let n="";for(let a=parseInt(t);a<parseInt(r);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Qp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function rM(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===im?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Xh?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===sn&&(t="SHADOWMAP_TYPE_VSM"),t}function iM(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case Qa:case es:t="ENVMAP_TYPE_CUBE";break;case Nl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function nM(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===es&&(t="ENVMAP_MODE_REFRACTION"),t}function aM(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Zh:t="ENVMAP_BLENDING_MULTIPLY";break;case Rv:t="ENVMAP_BLENDING_MIX";break;case Lv:t="ENVMAP_BLENDING_ADD";break}return t}function sM(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let r=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,r),112)),texelHeight:i,maxMip:r}}function oM(e,t,r,i){let n=e.getContext(),a=r.defines,s=r.vertexShader,o=r.fragmentShader,l=rM(r),c=iM(r),h=nM(r),d=aM(r),p=sM(r),x=Xb(r),v=Zb(a),m=n.createProgram(),g,u,y=r.glslVersion?"#version "+r.glslVersion+`
`:"";r.isRawShaderMaterial?(g=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v].filter(io).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v].filter(io).join(`
`),u.length>0&&(u+=`
`)):(g=[Qp(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v,r.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",r.batching?"#define USE_BATCHING":"",r.batchingColor?"#define USE_BATCHING_COLOR":"",r.instancing?"#define USE_INSTANCING":"",r.instancingColor?"#define USE_INSTANCING_COLOR":"",r.instancingMorph?"#define USE_INSTANCING_MORPH":"",r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.map?"#define USE_MAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+h:"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.displacementMap?"#define USE_DISPLACEMENTMAP":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.mapUv?"#define MAP_UV "+r.mapUv:"",r.alphaMapUv?"#define ALPHAMAP_UV "+r.alphaMapUv:"",r.lightMapUv?"#define LIGHTMAP_UV "+r.lightMapUv:"",r.aoMapUv?"#define AOMAP_UV "+r.aoMapUv:"",r.emissiveMapUv?"#define EMISSIVEMAP_UV "+r.emissiveMapUv:"",r.bumpMapUv?"#define BUMPMAP_UV "+r.bumpMapUv:"",r.normalMapUv?"#define NORMALMAP_UV "+r.normalMapUv:"",r.displacementMapUv?"#define DISPLACEMENTMAP_UV "+r.displacementMapUv:"",r.metalnessMapUv?"#define METALNESSMAP_UV "+r.metalnessMapUv:"",r.roughnessMapUv?"#define ROUGHNESSMAP_UV "+r.roughnessMapUv:"",r.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+r.anisotropyMapUv:"",r.clearcoatMapUv?"#define CLEARCOATMAP_UV "+r.clearcoatMapUv:"",r.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+r.clearcoatNormalMapUv:"",r.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+r.clearcoatRoughnessMapUv:"",r.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+r.iridescenceMapUv:"",r.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+r.iridescenceThicknessMapUv:"",r.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+r.sheenColorMapUv:"",r.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+r.sheenRoughnessMapUv:"",r.specularMapUv?"#define SPECULARMAP_UV "+r.specularMapUv:"",r.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+r.specularColorMapUv:"",r.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+r.specularIntensityMapUv:"",r.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+r.transmissionMapUv:"",r.thicknessMapUv?"#define THICKNESSMAP_UV "+r.thicknessMapUv:"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.flatShading?"#define FLAT_SHADED":"",r.skinning?"#define USE_SKINNING":"",r.morphTargets?"#define USE_MORPHTARGETS":"",r.morphNormals&&r.flatShading===!1?"#define USE_MORPHNORMALS":"",r.morphColors?"#define USE_MORPHCOLORS":"",r.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+r.morphTextureStride:"",r.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+r.morphTargetsCount:"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.sizeAttenuation?"#define USE_SIZEATTENUATION":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),u=[Qp(r),"#define SHADER_TYPE "+r.shaderType,"#define SHADER_NAME "+r.shaderName,v,r.useFog&&r.fog?"#define USE_FOG":"",r.useFog&&r.fogExp2?"#define FOG_EXP2":"",r.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",r.map?"#define USE_MAP":"",r.matcap?"#define USE_MATCAP":"",r.envMap?"#define USE_ENVMAP":"",r.envMap?"#define "+c:"",r.envMap?"#define "+h:"",r.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",r.lightMap?"#define USE_LIGHTMAP":"",r.aoMap?"#define USE_AOMAP":"",r.bumpMap?"#define USE_BUMPMAP":"",r.normalMap?"#define USE_NORMALMAP":"",r.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",r.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",r.emissiveMap?"#define USE_EMISSIVEMAP":"",r.anisotropy?"#define USE_ANISOTROPY":"",r.anisotropyMap?"#define USE_ANISOTROPYMAP":"",r.clearcoat?"#define USE_CLEARCOAT":"",r.clearcoatMap?"#define USE_CLEARCOATMAP":"",r.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",r.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",r.dispersion?"#define USE_DISPERSION":"",r.iridescence?"#define USE_IRIDESCENCE":"",r.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",r.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",r.specularMap?"#define USE_SPECULARMAP":"",r.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",r.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",r.roughnessMap?"#define USE_ROUGHNESSMAP":"",r.metalnessMap?"#define USE_METALNESSMAP":"",r.alphaMap?"#define USE_ALPHAMAP":"",r.alphaTest?"#define USE_ALPHATEST":"",r.alphaHash?"#define USE_ALPHAHASH":"",r.sheen?"#define USE_SHEEN":"",r.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",r.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",r.transmission?"#define USE_TRANSMISSION":"",r.transmissionMap?"#define USE_TRANSMISSIONMAP":"",r.thicknessMap?"#define USE_THICKNESSMAP":"",r.vertexTangents&&r.flatShading===!1?"#define USE_TANGENT":"",r.vertexColors||r.instancingColor||r.batchingColor?"#define USE_COLOR":"",r.vertexAlphas?"#define USE_COLOR_ALPHA":"",r.vertexUv1s?"#define USE_UV1":"",r.vertexUv2s?"#define USE_UV2":"",r.vertexUv3s?"#define USE_UV3":"",r.pointsUvs?"#define USE_POINTS_UV":"",r.gradientMap?"#define USE_GRADIENTMAP":"",r.flatShading?"#define FLAT_SHADED":"",r.doubleSided?"#define DOUBLE_SIDED":"",r.flipSided?"#define FLIP_SIDED":"",r.shadowMapEnabled?"#define USE_SHADOWMAP":"",r.shadowMapEnabled?"#define "+l:"",r.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",r.numLightProbes>0?"#define USE_LIGHT_PROBES":"",r.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",r.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",r.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",r.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",r.toneMapping!==Fn?"#define TONE_MAPPING":"",r.toneMapping!==Fn?_t.tonemapping_pars_fragment:"",r.toneMapping!==Fn?jb("toneMapping",r.toneMapping):"",r.dithering?"#define DITHERING":"",r.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,Wb("linearToOutputTexel",r.outputColorSpace),qb(),r.useDepthPacking?"#define DEPTH_PACKING "+r.depthPacking:"",`
`].filter(io).join(`
`)),s=qh(s),s=Yp(s,r),s=Kp(s,r),o=qh(o),o=Yp(o,r),o=Kp(o,r),s=Jp(s),o=Jp(o),r.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",r.glslVersion===np?"":"layout(location = 0) out highp vec4 pc_fragColor;",r.glslVersion===np?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let f=y+g+s,_=y+u+o,M=qp(n,n.VERTEX_SHADER,f),b=qp(n,n.FRAGMENT_SHADER,_);n.attachShader(m,M),n.attachShader(m,b),r.index0AttributeName!==void 0?n.bindAttribLocation(m,0,r.index0AttributeName):r.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function S(C){if(e.debug.checkShaderErrors){let R=n.getProgramInfoLog(m)||"",A=n.getShaderInfoLog(M)||"",L=n.getShaderInfoLog(b)||"",U=R.trim(),P=A.trim(),z=L.trim(),I=!0,O=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(I=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(n,m,M,b);else{let V=Zp(n,M,"vertex"),j=Zp(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+V+`
`+j)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(P===""||z==="")&&(O=!1);O&&(C.diagnostics={runnable:I,programLog:U,vertexShader:{log:P,prefix:g},fragmentShader:{log:z,prefix:u}})}n.deleteShader(M),n.deleteShader(b),E=new Rl(n,m),w=Yb(n,m)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=r.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=n.getProgramParameter(m,Bb)),T},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=r.shaderType,this.name=r.shaderName,this.id=Vb++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}var lM=0,cM=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,r=e.fragmentShader,i=this._getShaderStage(t),n=this._getShaderStage(r),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){let t=this.shaderCache,r=t.get(e);return r===void 0&&(r=new uM(e),t.set(e,r)),r}},uM=class{constructor(e){this.id=lM++,this.code=e,this.usedTimes=0}};function hM(e,t,r,i,n,a,s){let o=new Sm,l=new cM,c=new Set,h=[],d=n.logarithmicDepthBuffer,p=n.vertexTextures,x=n.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,T,C,R,A){let L=R.fog,U=A.geometry,P=w.isMeshStandardMaterial?R.environment:null,z=(w.isMeshStandardMaterial?r:t).get(w.envMap||P),I=z&&z.mapping===Nl?z.image.height:null,O=v[w.type];w.precision!==null&&(x=n.getMaxPrecision(w.precision),x!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",x,"instead."));let V=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,j=V!==void 0?V.length:0,Z=0;U.morphAttributes.position!==void 0&&(Z=1),U.morphAttributes.normal!==void 0&&(Z=2),U.morphAttributes.color!==void 0&&(Z=3);let ve,de,G,ie;if(O){let Pt=Ri[O];ve=Pt.vertexShader,de=Pt.fragmentShader}else ve=w.vertexShader,de=w.fragmentShader,l.update(w),G=l.getVertexShaderID(w),ie=l.getFragmentShaderID(w);let le=e.getRenderTarget(),ue=e.state.buffers.depth.getReversed(),K=A.isInstancedMesh===!0,te=A.isBatchedMesh===!0,se=!!w.map,N=!!w.matcap,me=!!z,Ae=!!w.aoMap,Ve=!!w.lightMap,Te=!!w.bumpMap,Ce=!!w.normalMap,pe=!!w.displacementMap,ye=!!w.emissiveMap,Ke=!!w.metalnessMap,Ee=!!w.roughnessMap,nt=w.anisotropy>0,B=w.clearcoat>0,D=w.dispersion>0,Y=w.iridescence>0,ee=w.sheen>0,oe=w.transmission>0,ae=nt&&!!w.anisotropyMap,be=B&&!!w.clearcoatMap,Me=B&&!!w.clearcoatNormalMap,Ge=B&&!!w.clearcoatRoughnessMap,je=Y&&!!w.iridescenceMap,xe=Y&&!!w.iridescenceThicknessMap,Se=ee&&!!w.sheenColorMap,Ue=ee&&!!w.sheenRoughnessMap,$e=!!w.specularMap,Re=!!w.specularColorMap,at=!!w.specularIntensityMap,q=oe&&!!w.transmissionMap,Pe=oe&&!!w.thicknessMap,Ie=!!w.gradientMap,Ze=!!w.alphaMap,we=w.alphaTest>0,fe=!!w.alphaHash,Ye=!!w.extensions,rt=Fn;w.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(rt=e.toneMapping);let jt={shaderID:O,shaderType:w.type,shaderName:w.name,vertexShader:ve,fragmentShader:de,defines:w.defines,customVertexShaderID:G,customFragmentShaderID:ie,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:x,batching:te,batchingColor:te&&A._colorsTexture!==null,instancing:K,instancingColor:K&&A.instanceColor!==null,instancingMorph:K&&A.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:le===null?e.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:ts,alphaToCoverage:!!w.alphaToCoverage,map:se,matcap:N,envMap:me,envMapMode:me&&z.mapping,envMapCubeUVHeight:I,aoMap:Ae,lightMap:Ve,bumpMap:Te,normalMap:Ce,displacementMap:p&&pe,emissiveMap:ye,normalMapObjectSpace:Ce&&w.normalMapType===Bv,normalMapTangentSpace:Ce&&w.normalMapType===fm,metalnessMap:Ke,roughnessMap:Ee,anisotropy:nt,anisotropyMap:ae,clearcoat:B,clearcoatMap:be,clearcoatNormalMap:Me,clearcoatRoughnessMap:Ge,dispersion:D,iridescence:Y,iridescenceMap:je,iridescenceThicknessMap:xe,sheen:ee,sheenColorMap:Se,sheenRoughnessMap:Ue,specularMap:$e,specularColorMap:Re,specularIntensityMap:at,transmission:oe,transmissionMap:q,thicknessMap:Pe,gradientMap:Ie,opaque:w.transparent===!1&&w.blending===Pi&&w.alphaToCoverage===!1,alphaMap:Ze,alphaTest:we,alphaHash:fe,combine:w.combine,mapUv:se&&m(w.map.channel),aoMapUv:Ae&&m(w.aoMap.channel),lightMapUv:Ve&&m(w.lightMap.channel),bumpMapUv:Te&&m(w.bumpMap.channel),normalMapUv:Ce&&m(w.normalMap.channel),displacementMapUv:pe&&m(w.displacementMap.channel),emissiveMapUv:ye&&m(w.emissiveMap.channel),metalnessMapUv:Ke&&m(w.metalnessMap.channel),roughnessMapUv:Ee&&m(w.roughnessMap.channel),anisotropyMapUv:ae&&m(w.anisotropyMap.channel),clearcoatMapUv:be&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:Me&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ge&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:Ue&&m(w.sheenRoughnessMap.channel),specularMapUv:$e&&m(w.specularMap.channel),specularColorMapUv:Re&&m(w.specularColorMap.channel),specularIntensityMapUv:at&&m(w.specularIntensityMap.channel),transmissionMapUv:q&&m(w.transmissionMap.channel),thicknessMapUv:Pe&&m(w.thicknessMap.channel),alphaMapUv:Ze&&m(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Ce||nt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!U.attributes.uv&&(se||Ze),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ue,skinning:A.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:Z,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:w.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:se&&w.map.isVideoTexture===!0&&It.getTransfer(w.map.colorSpace)===zt,decodeVideoTextureEmissive:ye&&w.emissiveMap.isVideoTexture===!0&&It.getTransfer(w.emissiveMap.colorSpace)===zt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===lr,flipSided:w.side===vr,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ye&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&w.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function u(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)T.push(C),T.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(y(T,w),f(T,w),T.push(e.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function y(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function f(w,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){let T=v[w.type],C;if(T){let R=Ri[T];C=gx.clone(R.uniforms)}else C=w.uniforms;return C}function M(w,T){let C;for(let R=0,A=h.length;R<A;R++){let L=h[R];if(L.cacheKey===T){C=L,++C.usedTimes;break}}return C===void 0&&(C=new oM(e,T,w,a),h.push(C)),C}function b(w){if(--w.usedTimes===0){let T=h.indexOf(w);h[T]=h[h.length-1],h.pop(),w.destroy()}}function S(w){l.remove(w)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:E}}function dM(){let e=new WeakMap;function t(s){return e.has(s)}function r(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function i(s){e.delete(s)}function n(s,o,l){e.get(s)[o]=l}function a(){e=new WeakMap}return{has:t,get:r,remove:i,update:n,dispose:a}}function fM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function em(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function tm(){let e=[],t=0,r=[],i=[],n=[];function a(){t=0,r.length=0,i.length=0,n.length=0}function s(d,p,x,v,m,g){let u=e[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:x,groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},e[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=x,u.groupOrder=v,u.renderOrder=d.renderOrder,u.z=m,u.group=g),t++,u}function o(d,p,x,v,m,g){let u=s(d,p,x,v,m,g);x.transmission>0?i.push(u):x.transparent===!0?n.push(u):r.push(u)}function l(d,p,x,v,m,g){let u=s(d,p,x,v,m,g);x.transmission>0?i.unshift(u):x.transparent===!0?n.unshift(u):r.unshift(u)}function c(d,p){r.length>1&&r.sort(d||fM),i.length>1&&i.sort(p||em),n.length>1&&n.sort(p||em)}function h(){for(let d=t,p=e.length;d<p;d++){let x=e[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:r,transmissive:i,transparent:n,init:a,push:o,unshift:l,finish:h,sort:c}}function pM(){let e=new WeakMap;function t(i,n){let a=e.get(i),s;return a===void 0?(s=new tm,e.set(i,[s])):n>=a.length?(s=new tm,a.push(s)):s=a[n],s}function r(){e=new WeakMap}return{get:t,dispose:r}}function mM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={direction:new X,color:new We};break;case"SpotLight":r={position:new X,direction:new X,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":r={position:new X,color:new We,distance:0,decay:0};break;case"HemisphereLight":r={direction:new X,skyColor:new We,groundColor:new We};break;case"RectAreaLight":r={color:new We,position:new X,halfWidth:new X,halfHeight:new X};break}return e[t.id]=r,r}}}function gM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let r;switch(t.type){case"DirectionalLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":r={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=r,r}}}var vM=0;function xM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function _M(e){let t=new mM,r=gM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new X);let n=new X,a=new kt,s=new kt;function o(c){let h=0,d=0,p=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let x=0,v=0,m=0,g=0,u=0,y=0,f=0,_=0,M=0,b=0,S=0;c.sort(xM);for(let w=0,T=c.length;w<T;w++){let C=c[w],R=C.color,A=C.intensity,L=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=R.r*A,d+=R.g*A,p+=R.b*A;else if(C.isLightProbe){for(let P=0;P<9;P++)i.probe[P].addScaledVector(C.sh.coefficients[P],A);S++}else if(C.isDirectionalLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let z=C.shadow,I=r.get(C);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,i.directionalShadow[x]=I,i.directionalShadowMap[x]=U,i.directionalShadowMatrix[x]=C.shadow.matrix,y++}i.directional[x]=P,x++}else if(C.isSpotLight){let P=t.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(R).multiplyScalar(A),P.distance=L,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,i.spot[m]=P;let z=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,z.updateMatrices(C),C.castShadow&&b++),i.spotLightMatrix[m]=z.matrix,C.castShadow){let I=r.get(C);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,i.spotShadow[m]=I,i.spotShadowMap[m]=U,_++}m++}else if(C.isRectAreaLight){let P=t.get(C);P.color.copy(R).multiplyScalar(A),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=P,g++}else if(C.isPointLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){let z=C.shadow,I=r.get(C);I.shadowIntensity=z.intensity,I.shadowBias=z.bias,I.shadowNormalBias=z.normalBias,I.shadowRadius=z.radius,I.shadowMapSize=z.mapSize,I.shadowCameraNear=z.camera.near,I.shadowCameraFar=z.camera.far,i.pointShadow[v]=I,i.pointShadowMap[v]=U,i.pointShadowMatrix[v]=C.shadow.matrix,f++}i.point[v]=P,v++}else if(C.isHemisphereLight){let P=t.get(C);P.skyColor.copy(C.color).multiplyScalar(A),P.groundColor.copy(C.groundColor).multiplyScalar(A),i.hemi[u]=P,u++}}g>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Be.LTC_FLOAT_1,i.rectAreaLTC2=Be.LTC_FLOAT_2):(i.rectAreaLTC1=Be.LTC_HALF_1,i.rectAreaLTC2=Be.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;let E=i.hash;(E.directionalLength!==x||E.pointLength!==v||E.spotLength!==m||E.rectAreaLength!==g||E.hemiLength!==u||E.numDirectionalShadows!==y||E.numPointShadows!==f||E.numSpotShadows!==_||E.numSpotMaps!==M||E.numLightProbes!==S)&&(i.directional.length=x,i.spot.length=m,i.rectArea.length=g,i.point.length=v,i.hemi.length=u,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=f,i.pointShadowMap.length=f,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=f,i.spotLightMatrix.length=_+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=S,E.directionalLength=x,E.pointLength=v,E.spotLength=m,E.rectAreaLength=g,E.hemiLength=u,E.numDirectionalShadows=y,E.numPointShadows=f,E.numSpotShadows=_,E.numSpotMaps=M,E.numLightProbes=S,i.version=vM++)}function l(c,h){let d=0,p=0,x=0,v=0,m=0,g=h.matrixWorldInverse;for(let u=0,y=c.length;u<y;u++){let f=c[u];if(f.isDirectionalLight){let _=i.directional[d];_.direction.setFromMatrixPosition(f.matrixWorld),n.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),d++}else if(f.isSpotLight){let _=i.spot[x];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(f.matrixWorld),n.setFromMatrixPosition(f.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),x++}else if(f.isRectAreaLight){let _=i.rectArea[v];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),s.identity(),a.copy(f.matrixWorld),a.premultiply(g),s.extractRotation(a),_.halfWidth.set(f.width*.5,0,0),_.halfHeight.set(0,f.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),v++}else if(f.isPointLight){let _=i.point[p];_.position.setFromMatrixPosition(f.matrixWorld),_.position.applyMatrix4(g),p++}else if(f.isHemisphereLight){let _=i.hemi[m];_.direction.setFromMatrixPosition(f.matrixWorld),_.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function rm(e){let t=new _M(e),r=[],i=[];function n(h){c.camera=h,r.length=0,i.length=0}function a(h){r.push(h)}function s(h){i.push(h)}function o(){t.setup(r)}function l(h){t.setupView(r,h)}let c={lightsArray:r,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function yM(e){let t=new WeakMap;function r(n,a=0){let s=t.get(n),o;return s===void 0?(o=new rm(e),t.set(n,[o])):a>=s.length?(o=new rm(e),s.push(o)):o=s[a],o}function i(){t=new WeakMap}return{get:r,dispose:i}}var bM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MM=`uniform sampler2D shadow_pass;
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
}`;function SM(e,t,r){let i=new ho,n=new st,a=new st,s=new Tt,o=new Cx({depthPacking:Hv}),l=new Rx,c={},h=r.maxTextureSize,d={[On]:vr,[vr]:On,[lr]:lr},p=new xr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:bM,fragmentShader:MM}),x=p.clone();x.defines.HORIZONTAL_PASS=1;let v=new er;v.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Ft(v,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=im;let u=this.type;this.render=function(b,S,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let w=e.getRenderTarget(),T=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),R=e.state;R.setBlending(Nn),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let A=u!==sn&&this.type===sn,L=u===sn&&this.type!==sn;for(let U=0,P=b.length;U<P;U++){let z=b[U],I=z.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;n.copy(I.mapSize);let O=I.getFrameExtents();if(n.multiply(O),a.copy(I.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/O.x),n.x=a.x*O.x,I.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/O.y),n.y=a.y*O.y,I.mapSize.y=a.y)),I.map===null||A===!0||L===!0){let j=this.type!==sn?{minFilter:Zr,magFilter:Zr}:{};I.map!==null&&I.map.dispose(),I.map=new un(n.x,n.y,j),I.map.texture.name=z.name+".shadowMap",I.camera.updateProjectionMatrix()}e.setRenderTarget(I.map),e.clear();let V=I.getViewportCount();for(let j=0;j<V;j++){let Z=I.getViewport(j);s.set(a.x*Z.x,a.y*Z.y,a.x*Z.z,a.y*Z.w),R.viewport(s),I.updateMatrices(z,j),i=I.getFrustum(),_(S,E,I.camera,z,this.type)}I.isPointLightShadow!==!0&&this.type===sn&&y(I,E),I.needsUpdate=!1}u=this.type,g.needsUpdate=!1,e.setRenderTarget(w,T,C)};function y(b,S){let E=t.update(m);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,x.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,x.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new un(n.x,n.y)),p.uniforms.shadow_pass.value=b.map.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(S,null,E,p,m,null),x.uniforms.shadow_pass.value=b.mapPass.texture,x.uniforms.resolution.value=b.mapSize,x.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(S,null,E,x,m,null)}function f(b,S,E,w){let T=null,C=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)T=C;else if(T=E.isPointLight===!0?l:o,e.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let R=T.uuid,A=S.uuid,L=c[R];L===void 0&&(L={},c[R]=L);let U=L[A];U===void 0&&(U=T.clone(),L[A]=U,S.addEventListener("dispose",M)),T=U}if(T.visible=S.visible,T.wireframe=S.wireframe,w===sn?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:d[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=e.properties.get(T);R.light=E}return T}function _(b,S,E,w,T){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===sn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let R=t.update(b),A=b.material;if(Array.isArray(A)){let L=R.groups;for(let U=0,P=L.length;U<P;U++){let z=L[U],I=A[z.materialIndex];if(I&&I.visible){let O=f(b,I,w,T);b.onBeforeShadow(e,b,S,E,R,O,z),e.renderBufferDirect(E,null,R,O,b,z),b.onAfterShadow(e,b,S,E,R,O,z)}}}else if(A.visible){let L=f(b,A,w,T);b.onBeforeShadow(e,b,S,E,R,L,null),e.renderBufferDirect(E,null,R,L,b,null),b.onAfterShadow(e,b,S,E,R,L,null)}}let C=b.children;for(let R=0,A=C.length;R<A;R++)_(C[R],S,E,w,T)}function M(b){b.target.removeEventListener("dispose",M);for(let S in c){let E=c[S],w=b.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}var wM={[nh]:ah,[sh]:ch,[oh]:uh,[Ja]:lh,[ah]:nh,[ch]:sh,[uh]:oh,[lh]:Ja};function TM(e,t){function r(){let q=!1,Pe=new Tt,Ie=null,Ze=new Tt(0,0,0,0);return{setMask:function(we){Ie!==we&&!q&&(e.colorMask(we,we,we,we),Ie=we)},setLocked:function(we){q=we},setClear:function(we,fe,Ye,rt,jt){jt===!0&&(we*=rt,fe*=rt,Ye*=rt),Pe.set(we,fe,Ye,rt),Ze.equals(Pe)===!1&&(e.clearColor(we,fe,Ye,rt),Ze.copy(Pe))},reset:function(){q=!1,Ie=null,Ze.set(-1,0,0,0)}}}function i(){let q=!1,Pe=!1,Ie=null,Ze=null,we=null;return{setReversed:function(fe){if(Pe!==fe){let Ye=t.get("EXT_clip_control");fe?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT),Pe=fe;let rt=we;we=null,this.setClear(rt)}},getReversed:function(){return Pe},setTest:function(fe){fe?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(fe){Ie!==fe&&!q&&(e.depthMask(fe),Ie=fe)},setFunc:function(fe){if(Pe&&(fe=wM[fe]),Ze!==fe){switch(fe){case nh:e.depthFunc(e.NEVER);break;case ah:e.depthFunc(e.ALWAYS);break;case sh:e.depthFunc(e.LESS);break;case Ja:e.depthFunc(e.LEQUAL);break;case oh:e.depthFunc(e.EQUAL);break;case lh:e.depthFunc(e.GEQUAL);break;case ch:e.depthFunc(e.GREATER);break;case uh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ze=fe}},setLocked:function(fe){q=fe},setClear:function(fe){we!==fe&&(Pe&&(fe=1-fe),e.clearDepth(fe),we=fe)},reset:function(){q=!1,Ie=null,Ze=null,we=null,Pe=!1}}}function n(){let q=!1,Pe=null,Ie=null,Ze=null,we=null,fe=null,Ye=null,rt=null,jt=null;return{setTest:function(Pt){q||(Pt?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(Pt){Pe!==Pt&&!q&&(e.stencilMask(Pt),Pe=Pt)},setFunc:function(Pt,Ar,Ur){(Ie!==Pt||Ze!==Ar||we!==Ur)&&(e.stencilFunc(Pt,Ar,Ur),Ie=Pt,Ze=Ar,we=Ur)},setOp:function(Pt,Ar,Ur){(fe!==Pt||Ye!==Ar||rt!==Ur)&&(e.stencilOp(Pt,Ar,Ur),fe=Pt,Ye=Ar,rt=Ur)},setLocked:function(Pt){q=Pt},setClear:function(Pt){jt!==Pt&&(e.clearStencil(Pt),jt=Pt)},reset:function(){q=!1,Pe=null,Ie=null,Ze=null,we=null,fe=null,Ye=null,rt=null,jt=null}}}let a=new r,s=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},d={},p=new WeakMap,x=[],v=null,m=!1,g=null,u=null,y=null,f=null,_=null,M=null,b=null,S=new We(0,0,0),E=0,w=!1,T=null,C=null,R=null,A=null,L=null,U=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,z=0,I=e.getParameter(e.VERSION);I.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(I)[1]),P=z>=1):I.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),P=z>=2);let O=null,V={},j=e.getParameter(e.SCISSOR_BOX),Z=e.getParameter(e.VIEWPORT),ve=new Tt().fromArray(j),de=new Tt().fromArray(Z);function G(q,Pe,Ie,Ze){let we=new Uint8Array(4),fe=e.createTexture();e.bindTexture(q,fe),e.texParameteri(q,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(q,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Ye=0;Ye<Ie;Ye++)q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?e.texImage3D(Pe,0,e.RGBA,1,1,Ze,0,e.RGBA,e.UNSIGNED_BYTE,we):e.texImage2D(Pe+Ye,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,we);return fe}let ie={};ie[e.TEXTURE_2D]=G(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=G(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=G(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=G(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),le(e.DEPTH_TEST),s.setFunc(Ja),Te(!1),Ce(Kf),le(e.CULL_FACE),Ae(Nn);function le(q){h[q]!==!0&&(e.enable(q),h[q]=!0)}function ue(q){h[q]!==!1&&(e.disable(q),h[q]=!1)}function K(q,Pe){return d[q]!==Pe?(e.bindFramebuffer(q,Pe),d[q]=Pe,q===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=Pe),q===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=Pe),!0):!1}function te(q,Pe){let Ie=x,Ze=!1;if(q){Ie=p.get(Pe),Ie===void 0&&(Ie=[],p.set(Pe,Ie));let we=q.textures;if(Ie.length!==we.length||Ie[0]!==e.COLOR_ATTACHMENT0){for(let fe=0,Ye=we.length;fe<Ye;fe++)Ie[fe]=e.COLOR_ATTACHMENT0+fe;Ie.length=we.length,Ze=!0}}else Ie[0]!==e.BACK&&(Ie[0]=e.BACK,Ze=!0);Ze&&e.drawBuffers(Ie)}function se(q){return v!==q?(e.useProgram(q),v=q,!0):!1}let N={[ia]:e.FUNC_ADD,[dv]:e.FUNC_SUBTRACT,[fv]:e.FUNC_REVERSE_SUBTRACT};N[pv]=e.MIN,N[mv]=e.MAX;let me={[gv]:e.ZERO,[vv]:e.ONE,[xv]:e.SRC_COLOR,[rh]:e.SRC_ALPHA,[wv]:e.SRC_ALPHA_SATURATE,[Mv]:e.DST_COLOR,[yv]:e.DST_ALPHA,[_v]:e.ONE_MINUS_SRC_COLOR,[ih]:e.ONE_MINUS_SRC_ALPHA,[Sv]:e.ONE_MINUS_DST_COLOR,[bv]:e.ONE_MINUS_DST_ALPHA,[Tv]:e.CONSTANT_COLOR,[Ev]:e.ONE_MINUS_CONSTANT_COLOR,[Av]:e.CONSTANT_ALPHA,[Cv]:e.ONE_MINUS_CONSTANT_ALPHA};function Ae(q,Pe,Ie,Ze,we,fe,Ye,rt,jt,Pt){if(q===Nn){m===!0&&(ue(e.BLEND),m=!1);return}if(m===!1&&(le(e.BLEND),m=!0),q!==hv){if(q!==g||Pt!==w){if((u!==ia||_!==ia)&&(e.blendEquation(e.FUNC_ADD),u=ia,_=ia),Pt)switch(q){case Pi:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Di:e.blendFunc(e.ONE,e.ONE);break;case Jf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Qf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Pi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Di:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Jf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}y=null,f=null,M=null,b=null,S.set(0,0,0),E=0,g=q,w=Pt}return}we=we||Pe,fe=fe||Ie,Ye=Ye||Ze,(Pe!==u||we!==_)&&(e.blendEquationSeparate(N[Pe],N[we]),u=Pe,_=we),(Ie!==y||Ze!==f||fe!==M||Ye!==b)&&(e.blendFuncSeparate(me[Ie],me[Ze],me[fe],me[Ye]),y=Ie,f=Ze,M=fe,b=Ye),(rt.equals(S)===!1||jt!==E)&&(e.blendColor(rt.r,rt.g,rt.b,jt),S.copy(rt),E=jt),g=q,w=!1}function Ve(q,Pe){q.side===lr?ue(e.CULL_FACE):le(e.CULL_FACE);let Ie=q.side===vr;Pe&&(Ie=!Ie),Te(Ie),q.blending===Pi&&q.transparent===!1?Ae(Nn):Ae(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),s.setFunc(q.depthFunc),s.setTest(q.depthTest),s.setMask(q.depthWrite),a.setMask(q.colorWrite);let Ze=q.stencilWrite;o.setTest(Ze),Ze&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),ye(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function Te(q){T!==q&&(q?e.frontFace(e.CW):e.frontFace(e.CCW),T=q)}function Ce(q){q!==cv?(le(e.CULL_FACE),q!==C&&(q===Kf?e.cullFace(e.BACK):q===uv?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):ue(e.CULL_FACE),C=q}function pe(q){q!==R&&(P&&e.lineWidth(q),R=q)}function ye(q,Pe,Ie){q?(le(e.POLYGON_OFFSET_FILL),(A!==Pe||L!==Ie)&&(e.polygonOffset(Pe,Ie),A=Pe,L=Ie)):ue(e.POLYGON_OFFSET_FILL)}function Ke(q){q?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ee(q){q===void 0&&(q=e.TEXTURE0+U-1),O!==q&&(e.activeTexture(q),O=q)}function nt(q,Pe,Ie){Ie===void 0&&(O===null?Ie=e.TEXTURE0+U-1:Ie=O);let Ze=V[Ie];Ze===void 0&&(Ze={type:void 0,texture:void 0},V[Ie]=Ze),(Ze.type!==q||Ze.texture!==Pe)&&(O!==Ie&&(e.activeTexture(Ie),O=Ie),e.bindTexture(q,Pe||ie[q]),Ze.type=q,Ze.texture=Pe)}function B(){let q=V[O];q!==void 0&&q.type!==void 0&&(e.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function D(){try{e.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Y(){try{e.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ee(){try{e.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function oe(){try{e.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ae(){try{e.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function be(){try{e.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Me(){try{e.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Ge(){try{e.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function je(){try{e.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function xe(){try{e.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Se(q){ve.equals(q)===!1&&(e.scissor(q.x,q.y,q.z,q.w),ve.copy(q))}function Ue(q){de.equals(q)===!1&&(e.viewport(q.x,q.y,q.z,q.w),de.copy(q))}function $e(q,Pe){let Ie=c.get(Pe);Ie===void 0&&(Ie=new WeakMap,c.set(Pe,Ie));let Ze=Ie.get(q);Ze===void 0&&(Ze=e.getUniformBlockIndex(Pe,q.name),Ie.set(q,Ze))}function Re(q,Pe){let Ie=c.get(Pe).get(q);l.get(Pe)!==Ie&&(e.uniformBlockBinding(Pe,Ie,q.__bindingPointIndex),l.set(Pe,Ie))}function at(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},O=null,V={},d={},p=new WeakMap,x=[],v=null,m=!1,g=null,u=null,y=null,f=null,_=null,M=null,b=null,S=new We(0,0,0),E=0,w=!1,T=null,C=null,R=null,A=null,L=null,ve.set(0,0,e.canvas.width,e.canvas.height),de.set(0,0,e.canvas.width,e.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:le,disable:ue,bindFramebuffer:K,drawBuffers:te,useProgram:se,setBlending:Ae,setMaterial:Ve,setFlipSided:Te,setCullFace:Ce,setLineWidth:pe,setPolygonOffset:ye,setScissorTest:Ke,activeTexture:Ee,bindTexture:nt,unbindTexture:B,compressedTexImage2D:D,compressedTexImage3D:Y,texImage2D:je,texImage3D:xe,updateUBOMapping:$e,uniformBlockBinding:Re,texStorage2D:Me,texStorage3D:Ge,texSubImage2D:ee,texSubImage3D:oe,compressedTexSubImage2D:ae,compressedTexSubImage3D:be,scissor:Se,viewport:Ue,reset:at}}function EM(e,t,r,i,n,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,d,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(B,D){return x?new OffscreenCanvas(B,D):Dl("canvas")}function m(B,D,Y){let ee=1,oe=nt(B);if((oe.width>Y||oe.height>Y)&&(ee=Y/Math.max(oe.width,oe.height)),ee<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ae=Math.floor(ee*oe.width),be=Math.floor(ee*oe.height);d===void 0&&(d=v(ae,be));let Me=D?v(ae,be):d;return Me.width=ae,Me.height=be,Me.getContext("2d").drawImage(B,0,0,ae,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+ae+"x"+be+")."),Me}else return"data"in B&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),B;return B}function g(B){return B.generateMipmaps}function u(B){e.generateMipmap(B)}function y(B){return B.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?e.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function f(B,D,Y,ee,oe=!1){if(B!==null){if(e[B]!==void 0)return e[B];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ae=D;if(D===e.RED&&(Y===e.FLOAT&&(ae=e.R32F),Y===e.HALF_FLOAT&&(ae=e.R16F),Y===e.UNSIGNED_BYTE&&(ae=e.R8)),D===e.RED_INTEGER&&(Y===e.UNSIGNED_BYTE&&(ae=e.R8UI),Y===e.UNSIGNED_SHORT&&(ae=e.R16UI),Y===e.UNSIGNED_INT&&(ae=e.R32UI),Y===e.BYTE&&(ae=e.R8I),Y===e.SHORT&&(ae=e.R16I),Y===e.INT&&(ae=e.R32I)),D===e.RG&&(Y===e.FLOAT&&(ae=e.RG32F),Y===e.HALF_FLOAT&&(ae=e.RG16F),Y===e.UNSIGNED_BYTE&&(ae=e.RG8)),D===e.RG_INTEGER&&(Y===e.UNSIGNED_BYTE&&(ae=e.RG8UI),Y===e.UNSIGNED_SHORT&&(ae=e.RG16UI),Y===e.UNSIGNED_INT&&(ae=e.RG32UI),Y===e.BYTE&&(ae=e.RG8I),Y===e.SHORT&&(ae=e.RG16I),Y===e.INT&&(ae=e.RG32I)),D===e.RGB_INTEGER&&(Y===e.UNSIGNED_BYTE&&(ae=e.RGB8UI),Y===e.UNSIGNED_SHORT&&(ae=e.RGB16UI),Y===e.UNSIGNED_INT&&(ae=e.RGB32UI),Y===e.BYTE&&(ae=e.RGB8I),Y===e.SHORT&&(ae=e.RGB16I),Y===e.INT&&(ae=e.RGB32I)),D===e.RGBA_INTEGER&&(Y===e.UNSIGNED_BYTE&&(ae=e.RGBA8UI),Y===e.UNSIGNED_SHORT&&(ae=e.RGBA16UI),Y===e.UNSIGNED_INT&&(ae=e.RGBA32UI),Y===e.BYTE&&(ae=e.RGBA8I),Y===e.SHORT&&(ae=e.RGBA16I),Y===e.INT&&(ae=e.RGBA32I)),D===e.RGB&&(Y===e.UNSIGNED_INT_5_9_9_9_REV&&(ae=e.RGB9_E5),Y===e.UNSIGNED_INT_10F_11F_11F_REV&&(ae=e.R11F_G11F_B10F)),D===e.RGBA){let be=oe?Il:It.getTransfer(ee);Y===e.FLOAT&&(ae=e.RGBA32F),Y===e.HALF_FLOAT&&(ae=e.RGBA16F),Y===e.UNSIGNED_BYTE&&(ae=be===zt?e.SRGB8_ALPHA8:e.RGBA8),Y===e.UNSIGNED_SHORT_4_4_4_4&&(ae=e.RGBA4),Y===e.UNSIGNED_SHORT_5_5_5_1&&(ae=e.RGB5_A1)}return(ae===e.R16F||ae===e.R32F||ae===e.RG16F||ae===e.RG32F||ae===e.RGBA16F||ae===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ae}function _(B,D){let Y;return B?D===null||D===cn||D===ao?Y=e.DEPTH24_STENCIL8:D===on?Y=e.DEPTH32F_STENCIL8:D===no&&(Y=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===cn||D===ao?Y=e.DEPTH_COMPONENT24:D===on?Y=e.DEPTH_COMPONENT32F:D===no&&(Y=e.DEPTH_COMPONENT16),Y}function M(B,D){return g(B)===!0||B.isFramebufferTexture&&B.minFilter!==Zr&&B.minFilter!==ai?Math.log2(Math.max(D.width,D.height))+1:B.mipmaps!==void 0&&B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?D.mipmaps.length:1}function b(B){let D=B.target;D.removeEventListener("dispose",b),E(D),D.isVideoTexture&&h.delete(D)}function S(B){let D=B.target;D.removeEventListener("dispose",S),T(D)}function E(B){let D=i.get(B);if(D.__webglInit===void 0)return;let Y=B.source,ee=p.get(Y);if(ee){let oe=ee[D.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&w(B),Object.keys(ee).length===0&&p.delete(Y)}i.remove(B)}function w(B){let D=i.get(B);e.deleteTexture(D.__webglTexture);let Y=B.source,ee=p.get(Y);delete ee[D.__cacheKey],s.memory.textures--}function T(B){let D=i.get(B);if(B.depthTexture&&(B.depthTexture.dispose(),i.remove(B.depthTexture)),B.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(D.__webglFramebuffer[ee]))for(let oe=0;oe<D.__webglFramebuffer[ee].length;oe++)e.deleteFramebuffer(D.__webglFramebuffer[ee][oe]);else e.deleteFramebuffer(D.__webglFramebuffer[ee]);D.__webglDepthbuffer&&e.deleteRenderbuffer(D.__webglDepthbuffer[ee])}else{if(Array.isArray(D.__webglFramebuffer))for(let ee=0;ee<D.__webglFramebuffer.length;ee++)e.deleteFramebuffer(D.__webglFramebuffer[ee]);else e.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&e.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&e.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ee=0;ee<D.__webglColorRenderbuffer.length;ee++)D.__webglColorRenderbuffer[ee]&&e.deleteRenderbuffer(D.__webglColorRenderbuffer[ee]);D.__webglDepthRenderbuffer&&e.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let Y=B.textures;for(let ee=0,oe=Y.length;ee<oe;ee++){let ae=i.get(Y[ee]);ae.__webglTexture&&(e.deleteTexture(ae.__webglTexture),s.memory.textures--),i.remove(Y[ee])}i.remove(B)}let C=0;function R(){C=0}function A(){let B=C;return B>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+B+" texture units while this GPU supports only "+n.maxTextures),C+=1,B}function L(B){let D=[];return D.push(B.wrapS),D.push(B.wrapT),D.push(B.wrapR||0),D.push(B.magFilter),D.push(B.minFilter),D.push(B.anisotropy),D.push(B.internalFormat),D.push(B.format),D.push(B.type),D.push(B.generateMipmaps),D.push(B.premultiplyAlpha),D.push(B.flipY),D.push(B.unpackAlignment),D.push(B.colorSpace),D.join()}function U(B,D){let Y=i.get(B);if(B.isVideoTexture&&Ke(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&Y.__version!==B.version){let ee=B.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(Y,B,D);return}}else B.isExternalTexture&&(Y.__webglTexture=B.sourceTexture?B.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,Y.__webglTexture,e.TEXTURE0+D)}function P(B,D){let Y=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){ie(Y,B,D);return}r.bindTexture(e.TEXTURE_2D_ARRAY,Y.__webglTexture,e.TEXTURE0+D)}function z(B,D){let Y=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&Y.__version!==B.version){ie(Y,B,D);return}r.bindTexture(e.TEXTURE_3D,Y.__webglTexture,e.TEXTURE0+D)}function I(B,D){let Y=i.get(B);if(B.version>0&&Y.__version!==B.version){le(Y,B,D);return}r.bindTexture(e.TEXTURE_CUBE_MAP,Y.__webglTexture,e.TEXTURE0+D)}let O={[fh]:e.REPEAT,[aa]:e.CLAMP_TO_EDGE,[ph]:e.MIRRORED_REPEAT},V={[Zr]:e.NEAREST,[zv]:e.NEAREST_MIPMAP_NEAREST,[Yo]:e.NEAREST_MIPMAP_LINEAR,[ai]:e.LINEAR,[yu]:e.LINEAR_MIPMAP_NEAREST,[sa]:e.LINEAR_MIPMAP_LINEAR},j={[Vv]:e.NEVER,[Xv]:e.ALWAYS,[Gv]:e.LESS,[pm]:e.LEQUAL,[$v]:e.EQUAL,[qv]:e.GEQUAL,[Wv]:e.GREATER,[jv]:e.NOTEQUAL};function Z(B,D){if(D.type===on&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===ai||D.magFilter===yu||D.magFilter===Yo||D.magFilter===sa||D.minFilter===ai||D.minFilter===yu||D.minFilter===Yo||D.minFilter===sa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(B,e.TEXTURE_WRAP_S,O[D.wrapS]),e.texParameteri(B,e.TEXTURE_WRAP_T,O[D.wrapT]),(B===e.TEXTURE_3D||B===e.TEXTURE_2D_ARRAY)&&e.texParameteri(B,e.TEXTURE_WRAP_R,O[D.wrapR]),e.texParameteri(B,e.TEXTURE_MAG_FILTER,V[D.magFilter]),e.texParameteri(B,e.TEXTURE_MIN_FILTER,V[D.minFilter]),D.compareFunction&&(e.texParameteri(B,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(B,e.TEXTURE_COMPARE_FUNC,j[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Zr||D.minFilter!==Yo&&D.minFilter!==sa||D.type===on&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");e.texParameterf(B,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,n.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function ve(B,D){let Y=!1;B.__webglInit===void 0&&(B.__webglInit=!0,D.addEventListener("dispose",b));let ee=D.source,oe=p.get(ee);oe===void 0&&(oe={},p.set(ee,oe));let ae=L(D);if(ae!==B.__cacheKey){oe[ae]===void 0&&(oe[ae]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,Y=!0),oe[ae].usedTimes++;let be=oe[B.__cacheKey];be!==void 0&&(oe[B.__cacheKey].usedTimes--,be.usedTimes===0&&w(D)),B.__cacheKey=ae,B.__webglTexture=oe[ae].texture}return Y}function de(B,D,Y){return Math.floor(Math.floor(B/Y)/D)}function G(B,D,Y,ee){let oe=B.updateRanges;if(oe.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,D.width,D.height,Y,ee,D.data);else{oe.sort((je,xe)=>je.start-xe.start);let ae=0;for(let je=1;je<oe.length;je++){let xe=oe[ae],Se=oe[je],Ue=xe.start+xe.count,$e=de(Se.start,D.width,4),Re=de(xe.start,D.width,4);Se.start<=Ue+1&&$e===Re&&de(Se.start+Se.count-1,D.width,4)===$e?xe.count=Math.max(xe.count,Se.start+Se.count-xe.start):(++ae,oe[ae]=Se)}oe.length=ae+1;let be=e.getParameter(e.UNPACK_ROW_LENGTH),Me=e.getParameter(e.UNPACK_SKIP_PIXELS),Ge=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,D.width);for(let je=0,xe=oe.length;je<xe;je++){let Se=oe[je],Ue=Math.floor(Se.start/4),$e=Math.ceil(Se.count/4),Re=Ue%D.width,at=Math.floor(Ue/D.width),q=$e;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Re),e.pixelStorei(e.UNPACK_SKIP_ROWS,at),r.texSubImage2D(e.TEXTURE_2D,0,Re,at,q,1,Y,ee,D.data)}B.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,be),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),e.pixelStorei(e.UNPACK_SKIP_ROWS,Ge)}}function ie(B,D,Y){let ee=e.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ee=e.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ee=e.TEXTURE_3D);let oe=ve(B,D),ae=D.source;r.bindTexture(ee,B.__webglTexture,e.TEXTURE0+Y);let be=i.get(ae);if(ae.version!==be.__version||oe===!0){r.activeTexture(e.TEXTURE0+Y);let Me=It.getPrimaries(It.workingColorSpace),Ge=D.colorSpace===kn?null:It.getPrimaries(D.colorSpace),je=D.colorSpace===kn||Me===Ge?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let xe=m(D.image,!1,n.maxTextureSize);xe=Ee(D,xe);let Se=a.convert(D.format,D.colorSpace),Ue=a.convert(D.type),$e=f(D.internalFormat,Se,Ue,D.colorSpace,D.isVideoTexture);Z(ee,D);let Re,at=D.mipmaps,q=D.isVideoTexture!==!0,Pe=be.__version===void 0||oe===!0,Ie=ae.dataReady,Ze=M(D,xe);if(D.isDepthTexture)$e=_(D.format===oo,D.type),Pe&&(q?r.texStorage2D(e.TEXTURE_2D,1,$e,xe.width,xe.height):r.texImage2D(e.TEXTURE_2D,0,$e,xe.width,xe.height,0,Se,Ue,null));else if(D.isDataTexture)if(at.length>0){q&&Pe&&r.texStorage2D(e.TEXTURE_2D,Ze,$e,at[0].width,at[0].height);for(let we=0,fe=at.length;we<fe;we++)Re=at[we],q?Ie&&r.texSubImage2D(e.TEXTURE_2D,we,0,0,Re.width,Re.height,Se,Ue,Re.data):r.texImage2D(e.TEXTURE_2D,we,$e,Re.width,Re.height,0,Se,Ue,Re.data);D.generateMipmaps=!1}else q?(Pe&&r.texStorage2D(e.TEXTURE_2D,Ze,$e,xe.width,xe.height),Ie&&G(D,xe,Se,Ue)):r.texImage2D(e.TEXTURE_2D,0,$e,xe.width,xe.height,0,Se,Ue,xe.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){q&&Pe&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Ze,$e,at[0].width,at[0].height,xe.depth);for(let we=0,fe=at.length;we<fe;we++)if(Re=at[we],D.format!==xi)if(Se!==null)if(q){if(Ie)if(D.layerUpdates.size>0){let Ye=Pp(Re.width,Re.height,D.format,D.type);for(let rt of D.layerUpdates){let jt=Re.data.subarray(rt*Ye/Re.data.BYTES_PER_ELEMENT,(rt+1)*Ye/Re.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,we,0,0,rt,Re.width,Re.height,1,Se,jt)}D.clearLayerUpdates()}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,we,0,0,0,Re.width,Re.height,xe.depth,Se,Re.data)}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,we,$e,Re.width,Re.height,xe.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Ie&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,we,0,0,0,Re.width,Re.height,xe.depth,Se,Ue,Re.data):r.texImage3D(e.TEXTURE_2D_ARRAY,we,$e,Re.width,Re.height,xe.depth,0,Se,Ue,Re.data)}else{q&&Pe&&r.texStorage2D(e.TEXTURE_2D,Ze,$e,at[0].width,at[0].height);for(let we=0,fe=at.length;we<fe;we++)Re=at[we],D.format!==xi?Se!==null?q?Ie&&r.compressedTexSubImage2D(e.TEXTURE_2D,we,0,0,Re.width,Re.height,Se,Re.data):r.compressedTexImage2D(e.TEXTURE_2D,we,$e,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Ie&&r.texSubImage2D(e.TEXTURE_2D,we,0,0,Re.width,Re.height,Se,Ue,Re.data):r.texImage2D(e.TEXTURE_2D,we,$e,Re.width,Re.height,0,Se,Ue,Re.data)}else if(D.isDataArrayTexture)if(q){if(Pe&&r.texStorage3D(e.TEXTURE_2D_ARRAY,Ze,$e,xe.width,xe.height,xe.depth),Ie)if(D.layerUpdates.size>0){let we=Pp(xe.width,xe.height,D.format,D.type);for(let fe of D.layerUpdates){let Ye=xe.data.subarray(fe*we/xe.data.BYTES_PER_ELEMENT,(fe+1)*we/xe.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,fe,xe.width,xe.height,1,Se,Ue,Ye)}D.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,xe.width,xe.height,xe.depth,Se,Ue,xe.data)}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,$e,xe.width,xe.height,xe.depth,0,Se,Ue,xe.data);else if(D.isData3DTexture)q?(Pe&&r.texStorage3D(e.TEXTURE_3D,Ze,$e,xe.width,xe.height,xe.depth),Ie&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,xe.width,xe.height,xe.depth,Se,Ue,xe.data)):r.texImage3D(e.TEXTURE_3D,0,$e,xe.width,xe.height,xe.depth,0,Se,Ue,xe.data);else if(D.isFramebufferTexture){if(Pe)if(q)r.texStorage2D(e.TEXTURE_2D,Ze,$e,xe.width,xe.height);else{let we=xe.width,fe=xe.height;for(let Ye=0;Ye<Ze;Ye++)r.texImage2D(e.TEXTURE_2D,Ye,$e,we,fe,0,Se,Ue,null),we>>=1,fe>>=1}}else if(at.length>0){if(q&&Pe){let we=nt(at[0]);r.texStorage2D(e.TEXTURE_2D,Ze,$e,we.width,we.height)}for(let we=0,fe=at.length;we<fe;we++)Re=at[we],q?Ie&&r.texSubImage2D(e.TEXTURE_2D,we,0,0,Se,Ue,Re):r.texImage2D(e.TEXTURE_2D,we,$e,Se,Ue,Re);D.generateMipmaps=!1}else if(q){if(Pe){let we=nt(xe);r.texStorage2D(e.TEXTURE_2D,Ze,$e,we.width,we.height)}Ie&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,Se,Ue,xe)}else r.texImage2D(e.TEXTURE_2D,0,$e,Se,Ue,xe);g(D)&&u(ee),be.__version=ae.version,D.onUpdate&&D.onUpdate(D)}B.__version=D.version}function le(B,D,Y){if(D.image.length!==6)return;let ee=ve(B,D),oe=D.source;r.bindTexture(e.TEXTURE_CUBE_MAP,B.__webglTexture,e.TEXTURE0+Y);let ae=i.get(oe);if(oe.version!==ae.__version||ee===!0){r.activeTexture(e.TEXTURE0+Y);let be=It.getPrimaries(It.workingColorSpace),Me=D.colorSpace===kn?null:It.getPrimaries(D.colorSpace),Ge=D.colorSpace===kn||be===Me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let je=D.isCompressedTexture||D.image[0].isCompressedTexture,xe=D.image[0]&&D.image[0].isDataTexture,Se=[];for(let fe=0;fe<6;fe++)!je&&!xe?Se[fe]=m(D.image[fe],!0,n.maxCubemapSize):Se[fe]=xe?D.image[fe].image:D.image[fe],Se[fe]=Ee(D,Se[fe]);let Ue=Se[0],$e=a.convert(D.format,D.colorSpace),Re=a.convert(D.type),at=f(D.internalFormat,$e,Re,D.colorSpace),q=D.isVideoTexture!==!0,Pe=ae.__version===void 0||ee===!0,Ie=oe.dataReady,Ze=M(D,Ue);Z(e.TEXTURE_CUBE_MAP,D);let we;if(je){q&&Pe&&r.texStorage2D(e.TEXTURE_CUBE_MAP,Ze,at,Ue.width,Ue.height);for(let fe=0;fe<6;fe++){we=Se[fe].mipmaps;for(let Ye=0;Ye<we.length;Ye++){let rt=we[Ye];D.format!==xi?$e!==null?q?Ie&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye,0,0,rt.width,rt.height,$e,rt.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye,at,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Ie&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye,0,0,rt.width,rt.height,$e,Re,rt.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye,at,rt.width,rt.height,0,$e,Re,rt.data)}}}else{if(we=D.mipmaps,q&&Pe){we.length>0&&Ze++;let fe=nt(Se[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,Ze,at,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(xe){q?Ie&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Se[fe].width,Se[fe].height,$e,Re,Se[fe].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,at,Se[fe].width,Se[fe].height,0,$e,Re,Se[fe].data);for(let Ye=0;Ye<we.length;Ye++){let rt=we[Ye].image[fe].image;q?Ie&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye+1,0,0,rt.width,rt.height,$e,Re,rt.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye+1,at,rt.width,rt.height,0,$e,Re,rt.data)}}else{q?Ie&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,$e,Re,Se[fe]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,at,$e,Re,Se[fe]);for(let Ye=0;Ye<we.length;Ye++){let rt=we[Ye];q?Ie&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye+1,0,0,$e,Re,rt.image[fe]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ye+1,at,$e,Re,rt.image[fe])}}}g(D)&&u(e.TEXTURE_CUBE_MAP),ae.__version=oe.version,D.onUpdate&&D.onUpdate(D)}B.__version=D.version}function ue(B,D,Y,ee,oe,ae){let be=a.convert(Y.format,Y.colorSpace),Me=a.convert(Y.type),Ge=f(Y.internalFormat,be,Me,Y.colorSpace),je=i.get(D),xe=i.get(Y);if(xe.__renderTarget=D,!je.__hasExternalTextures){let Se=Math.max(1,D.width>>ae),Ue=Math.max(1,D.height>>ae);oe===e.TEXTURE_3D||oe===e.TEXTURE_2D_ARRAY?r.texImage3D(oe,ae,Ge,Se,Ue,D.depth,0,be,Me,null):r.texImage2D(oe,ae,Ge,Se,Ue,0,be,Me,null)}r.bindFramebuffer(e.FRAMEBUFFER,B),ye(D)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ee,oe,xe.__webglTexture,0,pe(D)):(oe===e.TEXTURE_2D||oe>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ee,oe,xe.__webglTexture,ae),r.bindFramebuffer(e.FRAMEBUFFER,null)}function K(B,D,Y){if(e.bindRenderbuffer(e.RENDERBUFFER,B),D.depthBuffer){let ee=D.depthTexture,oe=ee&&ee.isDepthTexture?ee.type:null,ae=_(D.stencilBuffer,oe),be=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Me=pe(D);ye(D)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me,ae,D.width,D.height):Y?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me,ae,D.width,D.height):e.renderbufferStorage(e.RENDERBUFFER,ae,D.width,D.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,be,e.RENDERBUFFER,B)}else{let ee=D.textures;for(let oe=0;oe<ee.length;oe++){let ae=ee[oe],be=a.convert(ae.format,ae.colorSpace),Me=a.convert(ae.type),Ge=f(ae.internalFormat,be,Me,ae.colorSpace),je=pe(D);Y&&ye(D)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,je,Ge,D.width,D.height):ye(D)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je,Ge,D.width,D.height):e.renderbufferStorage(e.RENDERBUFFER,Ge,D.width,D.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function te(B,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(r.bindFramebuffer(e.FRAMEBUFFER,B),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(D.depthTexture);Y.__renderTarget=D,(!Y.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),U(D.depthTexture,0);let ee=Y.__webglTexture,oe=pe(D);if(D.depthTexture.format===so)ye(D)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ee,0,oe):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ee,0);else if(D.depthTexture.format===oo)ye(D)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ee,0,oe):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function se(B){let D=i.get(B),Y=B.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==B.depthTexture){let ee=B.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ee){let oe=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ee.removeEventListener("dispose",oe)};ee.addEventListener("dispose",oe),D.__depthDisposeCallback=oe}D.__boundDepthTexture=ee}if(B.depthTexture&&!D.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");let ee=B.texture.mipmaps;ee&&ee.length>0?te(D.__webglFramebuffer[0],B):te(D.__webglFramebuffer,B)}else if(Y){D.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(r.bindFramebuffer(e.FRAMEBUFFER,D.__webglFramebuffer[ee]),D.__webglDepthbuffer[ee]===void 0)D.__webglDepthbuffer[ee]=e.createRenderbuffer(),K(D.__webglDepthbuffer[ee],B,!1);else{let oe=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=D.__webglDepthbuffer[ee];e.bindRenderbuffer(e.RENDERBUFFER,ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,ae)}}else{let ee=B.texture.mipmaps;if(ee&&ee.length>0?r.bindFramebuffer(e.FRAMEBUFFER,D.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=e.createRenderbuffer(),K(D.__webglDepthbuffer,B,!1);else{let oe=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ae=D.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ae),e.framebufferRenderbuffer(e.FRAMEBUFFER,oe,e.RENDERBUFFER,ae)}}r.bindFramebuffer(e.FRAMEBUFFER,null)}function N(B,D,Y){let ee=i.get(B);D!==void 0&&ue(ee.__webglFramebuffer,B,B.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Y!==void 0&&se(B)}function me(B){let D=B.texture,Y=i.get(B),ee=i.get(D);B.addEventListener("dispose",S);let oe=B.textures,ae=B.isWebGLCubeRenderTarget===!0,be=oe.length>1;if(be||(ee.__webglTexture===void 0&&(ee.__webglTexture=e.createTexture()),ee.__version=D.version,s.memory.textures++),ae){Y.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(D.mipmaps&&D.mipmaps.length>0){Y.__webglFramebuffer[Me]=[];for(let Ge=0;Ge<D.mipmaps.length;Ge++)Y.__webglFramebuffer[Me][Ge]=e.createFramebuffer()}else Y.__webglFramebuffer[Me]=e.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Me=0;Me<D.mipmaps.length;Me++)Y.__webglFramebuffer[Me]=e.createFramebuffer()}else Y.__webglFramebuffer=e.createFramebuffer();if(be)for(let Me=0,Ge=oe.length;Me<Ge;Me++){let je=i.get(oe[Me]);je.__webglTexture===void 0&&(je.__webglTexture=e.createTexture(),s.memory.textures++)}if(B.samples>0&&ye(B)===!1){Y.__webglMultisampledFramebuffer=e.createFramebuffer(),Y.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Me=0;Me<oe.length;Me++){let Ge=oe[Me];Y.__webglColorRenderbuffer[Me]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Y.__webglColorRenderbuffer[Me]);let je=a.convert(Ge.format,Ge.colorSpace),xe=a.convert(Ge.type),Se=f(Ge.internalFormat,je,xe,Ge.colorSpace,B.isXRRenderTarget===!0),Ue=pe(B);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ue,Se,B.width,B.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,Y.__webglColorRenderbuffer[Me])}e.bindRenderbuffer(e.RENDERBUFFER,null),B.depthBuffer&&(Y.__webglDepthRenderbuffer=e.createRenderbuffer(),K(Y.__webglDepthRenderbuffer,B,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ae){r.bindTexture(e.TEXTURE_CUBE_MAP,ee.__webglTexture),Z(e.TEXTURE_CUBE_MAP,D);for(let Me=0;Me<6;Me++)if(D.mipmaps&&D.mipmaps.length>0)for(let Ge=0;Ge<D.mipmaps.length;Ge++)ue(Y.__webglFramebuffer[Me][Ge],B,D,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ge);else ue(Y.__webglFramebuffer[Me],B,D,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);g(D)&&u(e.TEXTURE_CUBE_MAP),r.unbindTexture()}else if(be){for(let Me=0,Ge=oe.length;Me<Ge;Me++){let je=oe[Me],xe=i.get(je),Se=e.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Se=B.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(Se,xe.__webglTexture),Z(Se,je),ue(Y.__webglFramebuffer,B,je,e.COLOR_ATTACHMENT0+Me,Se,0),g(je)&&u(Se)}r.unbindTexture()}else{let Me=e.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Me=B.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(Me,ee.__webglTexture),Z(Me,D),D.mipmaps&&D.mipmaps.length>0)for(let Ge=0;Ge<D.mipmaps.length;Ge++)ue(Y.__webglFramebuffer[Ge],B,D,e.COLOR_ATTACHMENT0,Me,Ge);else ue(Y.__webglFramebuffer,B,D,e.COLOR_ATTACHMENT0,Me,0);g(D)&&u(Me),r.unbindTexture()}B.depthBuffer&&se(B)}function Ae(B){let D=B.textures;for(let Y=0,ee=D.length;Y<ee;Y++){let oe=D[Y];if(g(oe)){let ae=y(B),be=i.get(oe).__webglTexture;r.bindTexture(ae,be),u(ae),r.unbindTexture()}}}let Ve=[],Te=[];function Ce(B){if(B.samples>0){if(ye(B)===!1){let D=B.textures,Y=B.width,ee=B.height,oe=e.COLOR_BUFFER_BIT,ae=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,be=i.get(B),Me=D.length>1;if(Me)for(let je=0;je<D.length;je++)r.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+je,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+je,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer);let Ge=B.texture.mipmaps;Ge&&Ge.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let je=0;je<D.length;je++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(oe|=e.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(oe|=e.STENCIL_BUFFER_BIT)),Me){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,be.__webglColorRenderbuffer[je]);let xe=i.get(D[je]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,xe,0)}e.blitFramebuffer(0,0,Y,ee,0,0,Y,ee,oe,e.NEAREST),l===!0&&(Ve.length=0,Te.length=0,Ve.push(e.COLOR_ATTACHMENT0+je),B.depthBuffer&&B.resolveDepthBuffer===!1&&(Ve.push(ae),Te.push(ae),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Te)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ve))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Me)for(let je=0;je<D.length;je++){r.bindFramebuffer(e.FRAMEBUFFER,be.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+je,e.RENDERBUFFER,be.__webglColorRenderbuffer[je]);let xe=i.get(D[je]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,be.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+je,e.TEXTURE_2D,xe,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.resolveDepthBuffer===!1&&l){let D=B.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[D])}}}function pe(B){return Math.min(n.maxSamples,B.samples)}function ye(B){let D=i.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ke(B){let D=s.render.frame;h.get(B)!==D&&(h.set(B,D),B.update())}function Ee(B,D){let Y=B.colorSpace,ee=B.format,oe=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||Y!==ts&&Y!==kn&&(It.getTransfer(Y)===zt?(ee!==xi||oe!==Ui)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),D}function nt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=R,this.setTexture2D=U,this.setTexture2DArray=P,this.setTexture3D=z,this.setTextureCube=I,this.rebindTextures=N,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ye}function AM(e,t){function r(i,n=kn){let a,s=It.getTransfer(n);if(i===Ui)return e.UNSIGNED_BYTE;if(i===Kh)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Jh)return e.UNSIGNED_SHORT_5_5_5_1;if(i===om)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===lm)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===am)return e.BYTE;if(i===sm)return e.SHORT;if(i===no)return e.UNSIGNED_SHORT;if(i===Yh)return e.INT;if(i===cn)return e.UNSIGNED_INT;if(i===on)return e.FLOAT;if(i===co)return e.HALF_FLOAT;if(i===cm)return e.ALPHA;if(i===um)return e.RGB;if(i===xi)return e.RGBA;if(i===so)return e.DEPTH_COMPONENT;if(i===oo)return e.DEPTH_STENCIL;if(i===hm)return e.RED;if(i===Qh)return e.RED_INTEGER;if(i===dm)return e.RG;if(i===ed)return e.RG_INTEGER;if(i===td)return e.RGBA_INTEGER;if(i===Sl||i===wl||i===Tl||i===El)if(s===zt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Sl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Tl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===El)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Sl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Tl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===El)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===mh||i===gh||i===vh||i===xh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===mh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===gh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_h||i===yh||i===bh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===_h||i===yh)return s===zt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===bh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Mh||i===Sh||i===wh||i===Th||i===Eh||i===Ah||i===Ch||i===Rh||i===Lh||i===Ih||i===Ph||i===Dh||i===Uh||i===kh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Mh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Sh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Th)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ah)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ch)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ih)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ph)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Dh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===kh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nh||i===Fh||i===zh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Nh)return s===zt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Fh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oh||i===Hh||i===Bh||i===Vh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Oh)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Hh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:r}}var CM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RM=`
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

}`,LM=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let r=new zm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,r=new xr({vertexShader:CM,fragmentShader:RM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new bi(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},IM=class extends is{constructor(e,t){super();let r=this,i=null,n=1,a=null,s="local-floor",o=1,l=null,c=null,h=null,d=null,p=null,x=null,v=typeof XRWebGLBinding<"u",m=new LM,g={},u=t.getContextAttributes(),y=null,f=null,_=[],M=[],b=new st,S=null,E=new ni;E.viewport=new Tt;let w=new ni;w.viewport=new Tt;let T=[E,w],C=new Gx,R=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ie=_[G];return ie===void 0&&(ie=new $u,_[G]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(G){let ie=_[G];return ie===void 0&&(ie=new $u,_[G]=ie),ie.getGripSpace()},this.getHand=function(G){let ie=_[G];return ie===void 0&&(ie=new $u,_[G]=ie),ie.getHandSpace()};function L(G){let ie=M.indexOf(G.inputSource);if(ie===-1)return;let le=_[ie];le!==void 0&&(le.update(G.inputSource,G.frame,l||a),le.dispatchEvent({type:G.type,data:G.inputSource}))}function U(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",P);for(let G=0;G<_.length;G++){let ie=M[G];ie!==null&&(M[G]=null,_[G].disconnect(ie))}R=null,A=null,m.reset();for(let G in g)delete g[G];e.setRenderTarget(y),p=null,d=null,h=null,i=null,f=null,de.stop(),r.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){n=G,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){s=G,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(i,t)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function(G){if(i=G,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",U),i.addEventListener("inputsourceschange",P),u.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,le=null,ue=null;u.depth&&(ue=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=u.stencil?oo:so,le=u.stencil?ao:cn);let K={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:n};h=this.getBinding(),d=h.createProjectionLayer(K),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),f=new un(d.textureWidth,d.textureHeight,{format:xi,type:Ui,depthTexture:new Ol(d.textureWidth,d.textureHeight,le,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ie={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:n};p=new XRWebGLLayer(i,t,ie),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),f=new un(p.framebufferWidth,p.framebufferHeight,{format:xi,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}f.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await i.requestReferenceSpace(s),de.setContext(i),de.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function P(G){for(let ie=0;ie<G.removed.length;ie++){let le=G.removed[ie],ue=M.indexOf(le);ue>=0&&(M[ue]=null,_[ue].disconnect(le))}for(let ie=0;ie<G.added.length;ie++){let le=G.added[ie],ue=M.indexOf(le);if(ue===-1){for(let te=0;te<_.length;te++)if(te>=M.length){M.push(le),ue=te;break}else if(M[te]===null){M[te]=le,ue=te;break}if(ue===-1)break}let K=_[ue];K&&K.connect(le)}}let z=new X,I=new X;function O(G,ie,le){z.setFromMatrixPosition(ie.matrixWorld),I.setFromMatrixPosition(le.matrixWorld);let ue=z.distanceTo(I),K=ie.projectionMatrix.elements,te=le.projectionMatrix.elements,se=K[14]/(K[10]-1),N=K[14]/(K[10]+1),me=(K[9]+1)/K[5],Ae=(K[9]-1)/K[5],Ve=(K[8]-1)/K[0],Te=(te[8]+1)/te[0],Ce=se*Ve,pe=se*Te,ye=ue/(-Ve+Te),Ke=ye*-Ve;if(ie.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Ke),G.translateZ(ye),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),K[10]===-1)G.projectionMatrix.copy(ie.projectionMatrix),G.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Ee=se+ye,nt=N+ye,B=Ce-Ke,D=pe+(ue-Ke),Y=me*N/nt*Ee,ee=Ae*N/nt*Ee;G.projectionMatrix.makePerspective(B,D,Y,ee,Ee,nt),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function V(G,ie){ie===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ie.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(i===null)return;let ie=G.near,le=G.far;m.texture!==null&&(m.depthNear>0&&(ie=m.depthNear),m.depthFar>0&&(le=m.depthFar)),C.near=w.near=E.near=ie,C.far=w.far=E.far=le,(R!==C.near||A!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,A=C.far),C.layers.mask=G.layers.mask|6,E.layers.mask=C.layers.mask&3,w.layers.mask=C.layers.mask&5;let ue=G.parent,K=C.cameras;V(C,ue);for(let te=0;te<K.length;te++)V(K[te],ue);K.length===2?O(C,E,w):C.projectionMatrix.copy(E.projectionMatrix),j(G,C,ue)};function j(G,ie,le){le===null?G.matrix.copy(ie.matrixWorld):(G.matrix.copy(le.matrixWorld),G.matrix.invert(),G.matrix.multiply(ie.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(ie.projectionMatrix),G.projectionMatrixInverse.copy(ie.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=Wh*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&p===null))return o},this.setFoveation=function(G){o=G,d!==null&&(d.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(G){return g[G]};let Z=null;function ve(G,ie){if(c=ie.getViewerPose(l||a),x=ie,c!==null){let le=c.views;p!==null&&(e.setRenderTargetFramebuffer(f,p.framebuffer),e.setRenderTarget(f));let ue=!1;le.length!==C.cameras.length&&(C.cameras.length=0,ue=!0);for(let te=0;te<le.length;te++){let se=le[te],N=null;if(p!==null)N=p.getViewport(se);else{let Ae=h.getViewSubImage(d,se);N=Ae.viewport,te===0&&(e.setRenderTargetTextures(f,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(f))}let me=T[te];me===void 0&&(me=new ni,me.layers.enable(te),me.viewport=new Tt,T[te]=me),me.matrix.fromArray(se.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(se.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(N.x,N.y,N.width,N.height),te===0&&(C.matrix.copy(me.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ue===!0&&C.cameras.push(me)}let K=i.enabledFeatures;if(K&&K.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){h=r.getBinding();let te=h.getDepthInformation(le[0]);te&&te.isValid&&te.texture&&m.init(te,i.renderState)}if(K&&K.includes("camera-access")&&v){e.state.unbindTexture(),h=r.getBinding();for(let te=0;te<le.length;te++){let se=le[te].camera;if(se){let N=g[se];N||(N=new zm,g[se]=N);let me=h.getCameraImage(se);N.sourceTexture=me}}}}for(let le=0;le<_.length;le++){let ue=M[le],K=_[le];ue!==null&&K!==void 0&&K.update(ue,ie,l||a)}Z&&Z(G,ie),ie.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:ie}),x=null}let de=new Xm;de.setAnimationLoop(ve),this.setAnimationLoop=function(G){Z=G},this.dispose=function(){}}},ea=new ki,PM=new kt;function DM(e,t){function r(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function i(g,u){u.color.getRGB(g.fogColor.value,Rm(e)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function n(g,u,y,f,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(g,u):u.isMeshToonMaterial?(a(g,u),d(g,u)):u.isMeshPhongMaterial?(a(g,u),h(g,u)):u.isMeshStandardMaterial?(a(g,u),p(g,u),u.isMeshPhysicalMaterial&&x(g,u,_)):u.isMeshMatcapMaterial?(a(g,u),v(g,u)):u.isMeshDepthMaterial?a(g,u):u.isMeshDistanceMaterial?(a(g,u),m(g,u)):u.isMeshNormalMaterial?a(g,u):u.isLineBasicMaterial?(s(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,y,f):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,r(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,r(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,r(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===vr&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,r(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===vr&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,r(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,r(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,r(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let y=t.get(u),f=y.envMap,_=y.envMapRotation;f&&(g.envMap.value=f,ea.copy(_),ea.x*=-1,ea.y*=-1,ea.z*=-1,f.isCubeTexture&&f.isRenderTargetTexture===!1&&(ea.y*=-1,ea.z*=-1),g.envMapRotation.value.setFromMatrix4(PM.makeRotationFromEuler(ea)),g.flipEnvMap.value=f.isCubeTexture&&f.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,r(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,r(u.aoMap,g.aoMapTransform))}function s(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,r(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,y,f){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*y,g.scale.value=f*.5,u.map&&(g.map.value=u.map,r(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,r(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,r(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,r(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function d(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function p(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,r(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,r(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function x(g,u,y){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,r(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,r(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,r(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,r(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,r(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===vr&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,r(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,r(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,r(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,r(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,r(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,r(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,r(u.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,u){u.matcap&&(g.matcap.value=u.matcap)}function m(g,u){let y=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function UM(e,t,r,i){let n={},a={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,f){let _=f.program;i.uniformBlockBinding(y,_)}function c(y,f){let _=n[y.id];_===void 0&&(v(y),_=h(y),n[y.id]=_,y.addEventListener("dispose",g));let M=f.program;i.updateUBOMapping(y,M);let b=t.render.frame;a[y.id]!==b&&(p(y),a[y.id]=b)}function h(y){let f=d();y.__bindingPointIndex=f;let _=e.createBuffer(),M=y.__size,b=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,M,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,f,_),_}function d(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let f=n[y.id],_=y.uniforms,M=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,f);for(let b=0,S=_.length;b<S;b++){let E=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,T=E.length;w<T;w++){let C=E[w];if(x(C,b,w,M)===!0){let R=C.__offset,A=Array.isArray(C.value)?C.value:[C.value],L=0;for(let U=0;U<A.length;U++){let P=A[U],z=m(P);typeof P=="number"||typeof P=="boolean"?(C.__data[0]=P,e.bufferSubData(e.UNIFORM_BUFFER,R+L,C.__data)):P.isMatrix3?(C.__data[0]=P.elements[0],C.__data[1]=P.elements[1],C.__data[2]=P.elements[2],C.__data[3]=0,C.__data[4]=P.elements[3],C.__data[5]=P.elements[4],C.__data[6]=P.elements[5],C.__data[7]=0,C.__data[8]=P.elements[6],C.__data[9]=P.elements[7],C.__data[10]=P.elements[8],C.__data[11]=0):(P.toArray(C.__data,L),L+=z.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,R,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function x(y,f,_,M){let b=y.value,S=f+"_"+_;if(M[S]===void 0)return typeof b=="number"||typeof b=="boolean"?M[S]=b:M[S]=b.clone(),!0;{let E=M[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[S]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function v(y){let f=y.uniforms,_=0,M=16;for(let S=0,E=f.length;S<E;S++){let w=Array.isArray(f[S])?f[S]:[f[S]];for(let T=0,C=w.length;T<C;T++){let R=w[T],A=Array.isArray(R.value)?R.value:[R.value];for(let L=0,U=A.length;L<U;L++){let P=A[L],z=m(P),I=_%M,O=I%z.boundary,V=I+O;_+=O,V!==0&&M-V<z.storage&&(_+=M-V),R.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=z.storage}}}let b=_%M;return b>0&&(_+=M-b),y.__size=_,y.__cache={},this}function m(y){let f={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(f.boundary=4,f.storage=4):y.isVector2?(f.boundary=8,f.storage=8):y.isVector3||y.isColor?(f.boundary=16,f.storage=12):y.isVector4?(f.boundary=16,f.storage=16):y.isMatrix3?(f.boundary=48,f.storage=48):y.isMatrix4?(f.boundary=64,f.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),f}function g(y){let f=y.target;f.removeEventListener("dispose",g);let _=s.indexOf(f.__bindingPointIndex);s.splice(_,1),e.deleteBuffer(n[f.id]),delete n[f.id],delete a[f.id]}function u(){for(let y in n)e.deleteBuffer(n[y]);s=[],n={},a={}}return{bind:l,update:c,dispose:u}}var Qm=class{constructor(e={}){let{canvas:t=Yv(),context:r=null,depth:i=!0,stencil:n=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=r.getContextAttributes().alpha}else p=a;let x=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,u=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let f=this,_=!1;this._outputColorSpace=or;let M=0,b=0,S=null,E=-1,w=null,T=new Tt,C=new Tt,R=null,A=new We(0),L=0,U=t.width,P=t.height,z=1,I=null,O=null,V=new Tt(0,0,U,P),j=new Tt(0,0,U,P),Z=!1,ve=new ho,de=!1,G=!1,ie=new kt,le=new X,ue=new Tt,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function se(){return S===null?z:1}let N=r;function me(F,Q){return t.getContext(F,Q)}try{let F={alpha:!0,depth:i,stencil:n,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",Pe,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Ze,!1),N===null){let Q="webgl2";if(N=me(Q,F),N===null)throw me(Q)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Ae,Ve,Te,Ce,pe,ye,Ke,Ee,nt,B,D,Y,ee,oe,ae,be,Me,Ge,je,xe,Se,Ue,$e,Re;function at(){Ae=new Wy(N),Ae.init(),Ue=new AM(N,Ae),Ve=new zy(N,Ae,e,Ue),Te=new TM(N,Ae),Ve.reversedDepthBuffer&&d&&Te.buffers.depth.setReversed(!0),Ce=new Xy(N),pe=new dM,ye=new EM(N,Ae,Te,pe,Ve,Ue,Ce),Ke=new Hy(f),Ee=new $y(f),nt=new e_(N),$e=new Ny(N,nt),B=new jy(N,nt,Ce,$e),D=new Yy(N,B,nt,Ce),je=new Zy(N,Ve,ye),be=new Oy(pe),Y=new hM(f,Ke,Ee,Ae,Ve,$e,be),ee=new DM(f,pe),oe=new pM,ae=new yM(Ae),Ge=new ky(f,Ke,Ee,Te,D,p,o),Me=new SM(f,D,Ve),Re=new UM(N,Ce,Ve,Te),xe=new Fy(N,Ae,Ce),Se=new qy(N,Ae,Ce),Ce.programs=Y.programs,f.capabilities=Ve,f.extensions=Ae,f.properties=pe,f.renderLists=oe,f.shadowMap=Me,f.state=Te,f.info=Ce}at();let q=new IM(f,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let F=Ae.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Ae.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(F){F!==void 0&&(z=F,this.setSize(U,P,!1))},this.getSize=function(F){return F.set(U,P)},this.setSize=function(F,Q,k=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=F,P=Q,t.width=Math.floor(F*z),t.height=Math.floor(Q*z),k===!0&&(t.style.width=F+"px",t.style.height=Q+"px"),this.setViewport(0,0,F,Q)},this.getDrawingBufferSize=function(F){return F.set(U*z,P*z).floor()},this.setDrawingBufferSize=function(F,Q,k){U=F,P=Q,z=k,t.width=Math.floor(F*k),t.height=Math.floor(Q*k),this.setViewport(0,0,F,Q)},this.getCurrentViewport=function(F){return F.copy(T)},this.getViewport=function(F){return F.copy(V)},this.setViewport=function(F,Q,k,W){F.isVector4?V.set(F.x,F.y,F.z,F.w):V.set(F,Q,k,W),Te.viewport(T.copy(V).multiplyScalar(z).round())},this.getScissor=function(F){return F.copy(j)},this.setScissor=function(F,Q,k,W){F.isVector4?j.set(F.x,F.y,F.z,F.w):j.set(F,Q,k,W),Te.scissor(C.copy(j).multiplyScalar(z).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(F){Te.setScissorTest(Z=F)},this.setOpaqueSort=function(F){I=F},this.setTransparentSort=function(F){O=F},this.getClearColor=function(F){return F.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(F=!0,Q=!0,k=!0){let W=0;if(F){let $=!1;if(S!==null){let J=S.texture.format;$=J===td||J===ed||J===Qh}if($){let J=S.texture.type,ne=J===Ui||J===cn||J===no||J===ao||J===Kh||J===Jh,_e=Ge.getClearColor(),ge=Ge.getClearAlpha(),Le=_e.r,Ne=_e.g,Oe=_e.b;ne?(x[0]=Le,x[1]=Ne,x[2]=Oe,x[3]=ge,N.clearBufferuiv(N.COLOR,0,x)):(v[0]=Le,v[1]=Ne,v[2]=Oe,v[3]=ge,N.clearBufferiv(N.COLOR,0,v))}else W|=N.COLOR_BUFFER_BIT}Q&&(W|=N.DEPTH_BUFFER_BIT),k&&(W|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Pe,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Ze,!1),Ge.dispose(),oe.dispose(),ae.dispose(),pe.dispose(),Ke.dispose(),Ee.dispose(),D.dispose(),$e.dispose(),Re.dispose(),Y.dispose(),q.dispose(),q.removeEventListener("sessionstart",Ar),q.removeEventListener("sessionend",Ur),Ci.stop()};function Pe(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let F=Ce.autoReset,Q=Me.enabled,k=Me.autoUpdate,W=Me.needsUpdate,$=Me.type;at(),Ce.autoReset=F,Me.enabled=Q,Me.autoUpdate=k,Me.needsUpdate=W,Me.type=$}function Ze(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function we(F){let Q=F.target;Q.removeEventListener("dispose",we),fe(Q)}function fe(F){Ye(F),pe.remove(F)}function Ye(F){let Q=pe.get(F).programs;Q!==void 0&&(Q.forEach(function(k){Y.releaseProgram(k)}),F.isShaderMaterial&&Y.releaseShaderCache(F))}this.renderBufferDirect=function(F,Q,k,W,$,J){Q===null&&(Q=K);let ne=$.isMesh&&$.matrixWorld.determinant()<0,_e=du(F,Q,k,W,$);Te.setMaterial(W,ne);let ge=k.index,Le=1;if(W.wireframe===!0){if(ge=B.getWireframeAttribute(k),ge===void 0)return;Le=2}let Ne=k.drawRange,Oe=k.attributes.position,Je=Ne.start*Le,pt=(Ne.start+Ne.count)*Le;J!==null&&(Je=Math.max(Je,J.start*Le),pt=Math.min(pt,(J.start+J.count)*Le)),ge!==null?(Je=Math.max(Je,0),pt=Math.min(pt,ge.count)):Oe!=null&&(Je=Math.max(Je,0),pt=Math.min(pt,Oe.count));let lt=pt-Je;if(lt<0||lt===1/0)return;$e.setup($,W,_e,k,ge);let Lt,ht=xe;if(ge!==null&&(Lt=nt.get(ge),ht=Se,ht.setIndex(Lt)),$.isMesh)W.wireframe===!0?(Te.setLineWidth(W.wireframeLinewidth*se()),ht.setMode(N.LINES)):ht.setMode(N.TRIANGLES);else if($.isLine){let He=W.linewidth;He===void 0&&(He=1),Te.setLineWidth(He*se()),$.isLineSegments?ht.setMode(N.LINES):$.isLineLoop?ht.setMode(N.LINE_LOOP):ht.setMode(N.LINE_STRIP)}else $.isPoints?ht.setMode(N.POINTS):$.isSprite&&ht.setMode(N.TRIANGLES);if($.isBatchedMesh)if($._multiDrawInstances!==null)lo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount,$._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))ht.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let He=$._multiDrawStarts,Bt=$._multiDrawCounts,Xe=$._multiDrawCount,xt=ge?nt.get(ge).bytesPerElement:1,ri=pe.get(W).currentProgram.getUniforms();for(let ar=0;ar<Xe;ar++)ri.setValue(N,"_gl_DrawID",ar),ht.render(He[ar]/xt,Bt[ar])}else if($.isInstancedMesh)ht.renderInstances(Je,lt,$.count);else if(k.isInstancedBufferGeometry){let He=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Bt=Math.min(k.instanceCount,He);ht.renderInstances(Je,lt,Bt)}else ht.render(Je,lt)};function rt(F,Q,k){F.transparent===!0&&F.side===lr&&F.forceSinglePass===!1?(F.side=vr,F.needsUpdate=!0,Cn(F,Q,k),F.side=On,F.needsUpdate=!0,Cn(F,Q,k),F.side=lr):Cn(F,Q,k)}this.compile=function(F,Q,k=null){k===null&&(k=F),g=ae.get(k),g.init(Q),y.push(g),k.traverseVisible(function($){$.isLight&&$.layers.test(Q.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),F!==k&&F.traverseVisible(function($){$.isLight&&$.layers.test(Q.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights();let W=new Set;return F.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let J=$.material;if(J)if(Array.isArray(J))for(let ne=0;ne<J.length;ne++){let _e=J[ne];rt(_e,k,$),W.add(_e)}else rt(J,k,$),W.add(J)}),g=y.pop(),W},this.compileAsync=function(F,Q,k=null){let W=this.compile(F,Q,k);return new Promise($=>{function J(){if(W.forEach(function(ne){pe.get(ne).currentProgram.isReady()&&W.delete(ne)}),W.size===0){$(F);return}setTimeout(J,10)}Ae.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let jt=null;function Pt(F){jt&&jt(F)}function Ar(){Ci.stop()}function Ur(){Ci.start()}let Ci=new Xm;Ci.setAnimationLoop(Pt),typeof self<"u"&&Ci.setContext(self),this.setAnimationLoop=function(F){jt=F,q.setAnimationLoop(F),F===null?Ci.stop():Ci.start()},q.addEventListener("sessionstart",Ar),q.addEventListener("sessionend",Ur),this.render=function(F,Q){if(Q!==void 0&&Q.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(Q),Q=q.getCamera()),F.isScene===!0&&F.onBeforeRender(f,F,Q,S),g=ae.get(F,y.length),g.init(Q),y.push(g),ie.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),ve.setFromProjectionMatrix(ie,Ii,Q.reversedDepth),G=this.localClippingEnabled,de=be.init(this.clippingPlanes,G),m=oe.get(F,u.length),m.init(),u.push(m),q.enabled===!0&&q.isPresenting===!0){let J=f.xr.getDepthSensingMesh();J!==null&&Qi(J,Q,-1/0,f.sortObjects)}Qi(F,Q,0,f.sortObjects),m.finish(),f.sortObjects===!0&&m.sort(I,O),te=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,te&&Ge.addToRenderList(m,F),this.info.render.frame++,de===!0&&be.beginShadows();let k=g.state.shadowsArray;Me.render(k,F,Q),de===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,$=m.transmissive;if(g.setupLights(),Q.isArrayCamera){let J=Q.cameras;if($.length>0)for(let ne=0,_e=J.length;ne<_e;ne++){let ge=J[ne];Ws(W,$,F,ge)}te&&Ge.render(F);for(let ne=0,_e=J.length;ne<_e;ne++){let ge=J[ne];jo(m,F,ge,ge.viewport)}}else $.length>0&&Ws(W,$,F,Q),te&&Ge.render(F),jo(m,F,Q);S!==null&&b===0&&(ye.updateMultisampleRenderTarget(S),ye.updateRenderTargetMipmap(S)),F.isScene===!0&&F.onAfterRender(f,F,Q),$e.resetDefaultState(),E=-1,w=null,y.pop(),y.length>0?(g=y[y.length-1],de===!0&&be.setGlobalState(f.clippingPlanes,g.state.camera)):g=null,u.pop(),u.length>0?m=u[u.length-1]:m=null};function Qi(F,Q,k,W){if(F.visible===!1)return;if(F.layers.test(Q.layers)){if(F.isGroup)k=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(Q);else if(F.isLight)g.pushLight(F),F.castShadow&&g.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||ve.intersectsSprite(F)){W&&ue.setFromMatrixPosition(F.matrixWorld).applyMatrix4(ie);let J=D.update(F),ne=F.material;ne.visible&&m.push(F,J,ne,k,ue.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||ve.intersectsObject(F))){let J=D.update(F),ne=F.material;if(W&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),ue.copy(F.boundingSphere.center)):(J.boundingSphere===null&&J.computeBoundingSphere(),ue.copy(J.boundingSphere.center)),ue.applyMatrix4(F.matrixWorld).applyMatrix4(ie)),Array.isArray(ne)){let _e=J.groups;for(let ge=0,Le=_e.length;ge<Le;ge++){let Ne=_e[ge],Oe=ne[Ne.materialIndex];Oe&&Oe.visible&&m.push(F,J,Oe,k,ue.z,Ne)}}else ne.visible&&m.push(F,J,ne,k,ue.z,null)}}let $=F.children;for(let J=0,ne=$.length;J<ne;J++)Qi($[J],Q,k,W)}function jo(F,Q,k,W){let $=F.opaque,J=F.transmissive,ne=F.transparent;g.setupLightsView(k),de===!0&&be.setGlobalState(f.clippingPlanes,k),W&&Te.viewport(T.copy(W)),$.length>0&&Ea($,Q,k),J.length>0&&Ea(J,Q,k),ne.length>0&&Ea(ne,Q,k),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Ws(F,Q,k,W){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[W.id]===void 0&&(g.state.transmissionRenderTarget[W.id]=new un(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?co:Ui,minFilter:sa,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:It.workingColorSpace}));let $=g.state.transmissionRenderTarget[W.id],J=W.viewport||T;$.setSize(J.z*f.transmissionResolutionScale,J.w*f.transmissionResolutionScale);let ne=f.getRenderTarget(),_e=f.getActiveCubeFace(),ge=f.getActiveMipmapLevel();f.setRenderTarget($),f.getClearColor(A),L=f.getClearAlpha(),L<1&&f.setClearColor(16777215,.5),f.clear(),te&&Ge.render(k);let Le=f.toneMapping;f.toneMapping=Fn;let Ne=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),g.setupLightsView(W),de===!0&&be.setGlobalState(f.clippingPlanes,W),Ea(F,k,W),ye.updateMultisampleRenderTarget($),ye.updateRenderTargetMipmap($),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Je=0,pt=Q.length;Je<pt;Je++){let lt=Q[Je],Lt=lt.object,ht=lt.geometry,He=lt.material,Bt=lt.group;if(He.side===lr&&Lt.layers.test(W.layers)){let Xe=He.side;He.side=vr,He.needsUpdate=!0,qo(Lt,k,W,ht,He,Bt),He.side=Xe,He.needsUpdate=!0,Oe=!0}}Oe===!0&&(ye.updateMultisampleRenderTarget($),ye.updateRenderTargetMipmap($))}f.setRenderTarget(ne,_e,ge),f.setClearColor(A,L),Ne!==void 0&&(W.viewport=Ne),f.toneMapping=Le}function Ea(F,Q,k){let W=Q.isScene===!0?Q.overrideMaterial:null;for(let $=0,J=F.length;$<J;$++){let ne=F[$],_e=ne.object,ge=ne.geometry,Le=ne.group,Ne=ne.material;Ne.allowOverride===!0&&W!==null&&(Ne=W),_e.layers.test(k.layers)&&qo(_e,Q,k,ge,Ne,Le)}}function qo(F,Q,k,W,$,J){F.onBeforeRender(f,Q,k,W,$,J),F.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),$.onBeforeRender(f,Q,k,W,F,J),$.transparent===!0&&$.side===lr&&$.forceSinglePass===!1?($.side=vr,$.needsUpdate=!0,f.renderBufferDirect(k,Q,W,$,F,J),$.side=On,$.needsUpdate=!0,f.renderBufferDirect(k,Q,W,$,F,J),$.side=lr):f.renderBufferDirect(k,Q,W,$,F,J),F.onAfterRender(f,Q,k,W,$,J)}function Cn(F,Q,k){Q.isScene!==!0&&(Q=K);let W=pe.get(F),$=g.state.lights,J=g.state.shadowsArray,ne=$.state.version,_e=Y.getParameters(F,$.state,J,Q,k),ge=Y.getProgramCacheKey(_e),Le=W.programs;W.environment=F.isMeshStandardMaterial?Q.environment:null,W.fog=Q.fog,W.envMap=(F.isMeshStandardMaterial?Ee:Ke).get(F.envMap||W.environment),W.envMapRotation=W.environment!==null&&F.envMap===null?Q.environmentRotation:F.envMapRotation,Le===void 0&&(F.addEventListener("dispose",we),Le=new Map,W.programs=Le);let Ne=Le.get(ge);if(Ne!==void 0){if(W.currentProgram===Ne&&W.lightsStateVersion===ne)return js(F,_e),Ne}else _e.uniforms=Y.getUniforms(F),F.onBeforeCompile(_e,f),Ne=Y.acquireProgram(_e,ge),Le.set(ge,Ne),W.uniforms=_e.uniforms;let Oe=W.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Oe.clippingPlanes=be.uniform),js(F,_e),W.needsLights=pu(F),W.lightsStateVersion=ne,W.needsLights&&(Oe.ambientLightColor.value=$.state.ambient,Oe.lightProbe.value=$.state.probe,Oe.directionalLights.value=$.state.directional,Oe.directionalLightShadows.value=$.state.directionalShadow,Oe.spotLights.value=$.state.spot,Oe.spotLightShadows.value=$.state.spotShadow,Oe.rectAreaLights.value=$.state.rectArea,Oe.ltc_1.value=$.state.rectAreaLTC1,Oe.ltc_2.value=$.state.rectAreaLTC2,Oe.pointLights.value=$.state.point,Oe.pointLightShadows.value=$.state.pointShadow,Oe.hemisphereLights.value=$.state.hemi,Oe.directionalShadowMap.value=$.state.directionalShadowMap,Oe.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Oe.spotShadowMap.value=$.state.spotShadowMap,Oe.spotLightMatrix.value=$.state.spotLightMatrix,Oe.spotLightMap.value=$.state.spotLightMap,Oe.pointShadowMap.value=$.state.pointShadowMap,Oe.pointShadowMatrix.value=$.state.pointShadowMatrix),W.currentProgram=Ne,W.uniformsList=null,Ne}function Xo(F){if(F.uniformsList===null){let Q=F.currentProgram.getUniforms();F.uniformsList=Rl.seqWithValue(Q.seq,F.uniforms)}return F.uniformsList}function js(F,Q){let k=pe.get(F);k.outputColorSpace=Q.outputColorSpace,k.batching=Q.batching,k.batchingColor=Q.batchingColor,k.instancing=Q.instancing,k.instancingColor=Q.instancingColor,k.instancingMorph=Q.instancingMorph,k.skinning=Q.skinning,k.morphTargets=Q.morphTargets,k.morphNormals=Q.morphNormals,k.morphColors=Q.morphColors,k.morphTargetsCount=Q.morphTargetsCount,k.numClippingPlanes=Q.numClippingPlanes,k.numIntersection=Q.numClipIntersection,k.vertexAlphas=Q.vertexAlphas,k.vertexTangents=Q.vertexTangents,k.toneMapping=Q.toneMapping}function du(F,Q,k,W,$){Q.isScene!==!0&&(Q=K),ye.resetTextureUnits();let J=Q.fog,ne=W.isMeshStandardMaterial?Q.environment:null,_e=S===null?f.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:ts,ge=(W.isMeshStandardMaterial?Ee:Ke).get(W.envMap||ne),Le=W.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Ne=!!k.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Oe=!!k.morphAttributes.position,Je=!!k.morphAttributes.normal,pt=!!k.morphAttributes.color,lt=Fn;W.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(lt=f.toneMapping);let Lt=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ht=Lt!==void 0?Lt.length:0,He=pe.get(W),Bt=g.state.lights;if(de===!0&&(G===!0||F!==w)){let Yt=F===w&&W.id===E;be.setState(W,F,Yt)}let Xe=!1;W.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Bt.state.version||He.outputColorSpace!==_e||$.isBatchedMesh&&He.batching===!1||!$.isBatchedMesh&&He.batching===!0||$.isBatchedMesh&&He.batchingColor===!0&&$.colorTexture===null||$.isBatchedMesh&&He.batchingColor===!1&&$.colorTexture!==null||$.isInstancedMesh&&He.instancing===!1||!$.isInstancedMesh&&He.instancing===!0||$.isSkinnedMesh&&He.skinning===!1||!$.isSkinnedMesh&&He.skinning===!0||$.isInstancedMesh&&He.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&He.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&He.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&He.instancingMorph===!1&&$.morphTexture!==null||He.envMap!==ge||W.fog===!0&&He.fog!==J||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==be.numPlanes||He.numIntersection!==be.numIntersection)||He.vertexAlphas!==Le||He.vertexTangents!==Ne||He.morphTargets!==Oe||He.morphNormals!==Je||He.morphColors!==pt||He.toneMapping!==lt||He.morphTargetsCount!==ht)&&(Xe=!0):(Xe=!0,He.__version=W.version);let xt=He.currentProgram;Xe===!0&&(xt=Cn(W,Q,$));let ri=!1,ar=!1,kr=!1,Wt=xt.getUniforms(),Cr=He.uniforms;if(Te.useProgram(xt.program)&&(ri=!0,ar=!0,kr=!0),W.id!==E&&(E=W.id,ar=!0),ri||w!==F){Te.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Wt.setValue(N,"projectionMatrix",F.projectionMatrix),Wt.setValue(N,"viewMatrix",F.matrixWorldInverse);let Yt=Wt.map.cameraPosition;Yt!==void 0&&Yt.setValue(N,le.setFromMatrixPosition(F.matrixWorld)),Ve.logarithmicDepthBuffer&&Wt.setValue(N,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Wt.setValue(N,"isOrthographic",F.isOrthographicCamera===!0),w!==F&&(w=F,ar=!0,kr=!0)}if($.isSkinnedMesh){Wt.setOptional(N,$,"bindMatrix"),Wt.setOptional(N,$,"bindMatrixInverse");let Yt=$.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Wt.setValue(N,"boneTexture",Yt.boneTexture,ye))}$.isBatchedMesh&&(Wt.setOptional(N,$,"batchingTexture"),Wt.setValue(N,"batchingTexture",$._matricesTexture,ye),Wt.setOptional(N,$,"batchingIdTexture"),Wt.setValue(N,"batchingIdTexture",$._indirectTexture,ye),Wt.setOptional(N,$,"batchingColorTexture"),$._colorsTexture!==null&&Wt.setValue(N,"batchingColorTexture",$._colorsTexture,ye));let Gr=k.morphAttributes;if((Gr.position!==void 0||Gr.normal!==void 0||Gr.color!==void 0)&&je.update($,k,xt),(ar||He.receiveShadow!==$.receiveShadow)&&(He.receiveShadow=$.receiveShadow,Wt.setValue(N,"receiveShadow",$.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Cr.envMap.value=ge,Cr.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&Q.environment!==null&&(Cr.envMapIntensity.value=Q.environmentIntensity),ar&&(Wt.setValue(N,"toneMappingExposure",f.toneMappingExposure),He.needsLights&&fu(Cr,kr),J&&W.fog===!0&&ee.refreshFogUniforms(Cr,J),ee.refreshMaterialUniforms(Cr,W,z,P,g.state.transmissionRenderTarget[F.id]),Rl.upload(N,Xo(He),Cr,ye)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Rl.upload(N,Xo(He),Cr,ye),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Wt.setValue(N,"center",$.center),Wt.setValue(N,"modelViewMatrix",$.modelViewMatrix),Wt.setValue(N,"normalMatrix",$.normalMatrix),Wt.setValue(N,"modelMatrix",$.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let Yt=W.uniformsGroups;for(let Nr=0,qs=Yt.length;Nr<qs;Nr++){let $r=Yt[Nr];Re.update($r,xt),Re.bind($r,xt)}}return xt}function fu(F,Q){F.ambientLightColor.needsUpdate=Q,F.lightProbe.needsUpdate=Q,F.directionalLights.needsUpdate=Q,F.directionalLightShadows.needsUpdate=Q,F.pointLights.needsUpdate=Q,F.pointLightShadows.needsUpdate=Q,F.spotLights.needsUpdate=Q,F.spotLightShadows.needsUpdate=Q,F.rectAreaLights.needsUpdate=Q,F.hemisphereLights.needsUpdate=Q}function pu(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(F,Q,k){let W=pe.get(F);W.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),pe.get(F.texture).__webglTexture=Q,pe.get(F.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:k,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,Q){let k=pe.get(F);k.__webglFramebuffer=Q,k.__useDefaultFramebuffer=Q===void 0};let mu=N.createFramebuffer();this.setRenderTarget=function(F,Q=0,k=0){S=F,M=Q,b=k;let W=!0,$=null,J=!1,ne=!1;if(F){let _e=pe.get(F);if(_e.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(N.FRAMEBUFFER,null),W=!1;else if(_e.__webglFramebuffer===void 0)ye.setupRenderTarget(F);else if(_e.__hasExternalTextures)ye.rebindTextures(F,pe.get(F.texture).__webglTexture,pe.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Ne=F.depthTexture;if(_e.__boundDepthTexture!==Ne){if(Ne!==null&&pe.has(Ne)&&(F.width!==Ne.image.width||F.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(F)}}let ge=F.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(ne=!0);let Le=pe.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Le[Q])?$=Le[Q][k]:$=Le[Q],J=!0):F.samples>0&&ye.useMultisampledRTT(F)===!1?$=pe.get(F).__webglMultisampledFramebuffer:Array.isArray(Le)?$=Le[k]:$=Le,T.copy(F.viewport),C.copy(F.scissor),R=F.scissorTest}else T.copy(V).multiplyScalar(z).floor(),C.copy(j).multiplyScalar(z).floor(),R=Z;if(k!==0&&($=mu),Te.bindFramebuffer(N.FRAMEBUFFER,$)&&W&&Te.drawBuffers(F,$),Te.viewport(T),Te.scissor(C),Te.setScissorTest(R),J){let _e=pe.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e.__webglTexture,k)}else if(ne){let _e=Q;for(let ge=0;ge<F.textures.length;ge++){let Le=pe.get(F.textures[ge]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+ge,Le.__webglTexture,k,_e)}}else if(F!==null&&k!==0){let _e=pe.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_e.__webglTexture,k)}E=-1},this.readRenderTargetPixels=function(F,Q,k,W,$,J,ne,_e=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=pe.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&ne!==void 0&&(ge=ge[ne]),ge){Te.bindFramebuffer(N.FRAMEBUFFER,ge);try{let Le=F.textures[_e],Ne=Le.format,Oe=Le.type;if(!Ve.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=F.width-W&&k>=0&&k<=F.height-$&&(F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e),N.readPixels(Q,k,W,$,Ue.convert(Ne),Ue.convert(Oe),J))}finally{let Le=S!==null?pe.get(S).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(F,Q,k,W,$,J,ne,_e=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=pe.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&ne!==void 0&&(ge=ge[ne]),ge)if(Q>=0&&Q<=F.width-W&&k>=0&&k<=F.height-$){Te.bindFramebuffer(N.FRAMEBUFFER,ge);let Le=F.textures[_e],Ne=Le.format,Oe=Le.type;if(!Ve.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Je),N.bufferData(N.PIXEL_PACK_BUFFER,J.byteLength,N.STREAM_READ),F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+_e),N.readPixels(Q,k,W,$,Ue.convert(Ne),Ue.convert(Oe),0);let pt=S!==null?pe.get(S).__webglFramebuffer:null;Te.bindFramebuffer(N.FRAMEBUFFER,pt);let lt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Kv(N,lt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Je),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,J),N.deleteBuffer(Je),N.deleteSync(lt),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,Q=null,k=0){let W=Math.pow(2,-k),$=Math.floor(F.image.width*W),J=Math.floor(F.image.height*W),ne=Q!==null?Q.x:0,_e=Q!==null?Q.y:0;ye.setTexture2D(F,0),N.copyTexSubImage2D(N.TEXTURE_2D,k,0,0,ne,_e,$,J),Te.unbindTexture()};let Zo=N.createFramebuffer(),gu=N.createFramebuffer();this.copyTextureToTexture=function(F,Q,k=null,W=null,$=0,J=null){J===null&&($!==0?(lo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=$,$=0):J=0);let ne,_e,ge,Le,Ne,Oe,Je,pt,lt,Lt=F.isCompressedTexture?F.mipmaps[J]:F.image;if(k!==null)ne=k.max.x-k.min.x,_e=k.max.y-k.min.y,ge=k.isBox3?k.max.z-k.min.z:1,Le=k.min.x,Ne=k.min.y,Oe=k.isBox3?k.min.z:0;else{let Gr=Math.pow(2,-$);ne=Math.floor(Lt.width*Gr),_e=Math.floor(Lt.height*Gr),F.isDataArrayTexture?ge=Lt.depth:F.isData3DTexture?ge=Math.floor(Lt.depth*Gr):ge=1,Le=0,Ne=0,Oe=0}W!==null?(Je=W.x,pt=W.y,lt=W.z):(Je=0,pt=0,lt=0);let ht=Ue.convert(Q.format),He=Ue.convert(Q.type),Bt;Q.isData3DTexture?(ye.setTexture3D(Q,0),Bt=N.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(ye.setTexture2DArray(Q,0),Bt=N.TEXTURE_2D_ARRAY):(ye.setTexture2D(Q,0),Bt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Q.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Q.unpackAlignment);let Xe=N.getParameter(N.UNPACK_ROW_LENGTH),xt=N.getParameter(N.UNPACK_IMAGE_HEIGHT),ri=N.getParameter(N.UNPACK_SKIP_PIXELS),ar=N.getParameter(N.UNPACK_SKIP_ROWS),kr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Lt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Lt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Le),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ne),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Oe);let Wt=F.isDataArrayTexture||F.isData3DTexture,Cr=Q.isDataArrayTexture||Q.isData3DTexture;if(F.isDepthTexture){let Gr=pe.get(F),Yt=pe.get(Q),Nr=pe.get(Gr.__renderTarget),qs=pe.get(Yt.__renderTarget);Te.bindFramebuffer(N.READ_FRAMEBUFFER,Nr.__webglFramebuffer),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,qs.__webglFramebuffer);for(let $r=0;$r<ge;$r++)Wt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pe.get(F).__webglTexture,$,Oe+$r),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pe.get(Q).__webglTexture,J,lt+$r)),N.blitFramebuffer(Le,Ne,ne,_e,Je,pt,ne,_e,N.DEPTH_BUFFER_BIT,N.NEAREST);Te.bindFramebuffer(N.READ_FRAMEBUFFER,null),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if($!==0||F.isRenderTargetTexture||pe.has(F)){let Gr=pe.get(F),Yt=pe.get(Q);Te.bindFramebuffer(N.READ_FRAMEBUFFER,Zo),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,gu);for(let Nr=0;Nr<ge;Nr++)Wt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Gr.__webglTexture,$,Oe+Nr):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Gr.__webglTexture,$),Cr?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Yt.__webglTexture,J,lt+Nr):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Yt.__webglTexture,J),$!==0?N.blitFramebuffer(Le,Ne,ne,_e,Je,pt,ne,_e,N.COLOR_BUFFER_BIT,N.NEAREST):Cr?N.copyTexSubImage3D(Bt,J,Je,pt,lt+Nr,Le,Ne,ne,_e):N.copyTexSubImage2D(Bt,J,Je,pt,Le,Ne,ne,_e);Te.bindFramebuffer(N.READ_FRAMEBUFFER,null),Te.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Cr?F.isDataTexture||F.isData3DTexture?N.texSubImage3D(Bt,J,Je,pt,lt,ne,_e,ge,ht,He,Lt.data):Q.isCompressedArrayTexture?N.compressedTexSubImage3D(Bt,J,Je,pt,lt,ne,_e,ge,ht,Lt.data):N.texSubImage3D(Bt,J,Je,pt,lt,ne,_e,ge,ht,He,Lt):F.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,J,Je,pt,ne,_e,ht,He,Lt.data):F.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,J,Je,pt,Lt.width,Lt.height,ht,Lt.data):N.texSubImage2D(N.TEXTURE_2D,J,Je,pt,ne,_e,ht,He,Lt);N.pixelStorei(N.UNPACK_ROW_LENGTH,Xe),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xt),N.pixelStorei(N.UNPACK_SKIP_PIXELS,ri),N.pixelStorei(N.UNPACK_SKIP_ROWS,ar),N.pixelStorei(N.UNPACK_SKIP_IMAGES,kr),J===0&&Q.generateMipmaps&&N.generateMipmap(Bt),Te.unbindTexture()},this.initRenderTarget=function(F){pe.get(F).__webglFramebuffer===void 0&&ye.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?ye.setTextureCube(F,0):F.isData3DTexture?ye.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?ye.setTexture2DArray(F,0):ye.setTexture2D(F,0),Te.unbindTexture()},this.resetState=function(){M=0,b=0,S=null,Te.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};function e0(e,t,r,i,n,a=0){if(!e||a>=.52)return null;let s=r<670,o=t/r<.815,l=r/e.height,h=r*e.offset-l*(8.09*Math.sin(e.pitch)+2.38*Math.cos(e.pitch))-i,d=Math.max(.29,Math.min(o?.548:.654,(h-5)/(l*1.72))),p=i+Math.max((s?7:8)+d*l*.8,h*(o?.415:.407)),x=(o?s?3.71:2.54:4.05)+Math.sin(e.angle)*(o?1.75:3.38),v=((p/r-e.offset)*e.height+(n-e.ty)*Math.cos(e.pitch))/Math.sin(e.pitch),m=Math.cos(e.angle),g=Math.sin(e.angle),u=e.tx+x*m+v*g,y=e.tz-x*g+v*m;return{x:u,z:Math.min(-8.91,y),r:d,energy:(1-Math.min(1,a/.52))**2}}var t0=`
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
  }`;var ct=2*Math.PI,Qe=1,H=2,go=3,Kt=4,jl=5,$l=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],kM=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],ud=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],hd=e=>{let t=Math.hypot(...e);return t<1e-7?null:e.map(r=>r/t)},r0=e=>[0,1,2].map(t=>e.reduce((r,i)=>r+i[t],0)/e.length),i0=(e,t,r,i,n,a)=>Array.from({length:n},(s,o)=>{let l=o*ct/n+a;return[e+Math.cos(l)*i,t,r+Math.sin(l)*i]}),Wl=(e,t,r,i,n)=>[[e-i/2,t,r-n/2],[e+i/2,t,r-n/2],[e+i/2,t,r+n/2],[e-i/2,t,r+n/2]],NM=e=>[e>>16&255,e>>8&255,e&255];function Bn(e){let t=e>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function ls(e,t){let r=[],i=[],n=[],a=[],s=[0,0,0,0],o=null,l=([b,S,E])=>{let[w,T,C,R]=s,A=Math.cos(R),L=Math.sin(R);return[w+b*A-E*L,T+S,C+b*L+E*A]},c=(b,S,E,w,T)=>{let C=s;s=[...l([b,S,E]),w+C[3]],T(),s=C};function h(b,S,E,w,T){let C=o;o=[...l([S,E,w]),b],T(),o=C}function d(b,S,E=0,w=null){let T=b.map(l),C=r0(T),R=hd(ud($l(T[1],T[0]),$l(T[2],T[0])));R&&(w&&kM(R,$l(C,l(w)))<0&&(T.reverse(),R=R.map(A=>-A)),r.push({vertices:T,normal:R,center:C,rgb:NM(S),material:E,double:!w,bone:o}))}function p(b,S,E,w=0,T=E){let C=r0(b.concat(S)),R=b.length;R>2&&d(b,E,w,C),S.length>2&&d(S,T,w,C);for(let A=0;A<R;A++){let L=(A+1)%R,U=S.length===1?[b[A],b[L],S[0]]:[b[A],b[L],S[L],S[A]];d(U,E,w,C)}}function x(b,S,E,w,T,C,R,A=0,L=R){p(Wl(b,S,E,w,C),Wl(b,S+T,E,w,C),R,A,L)}function v(b,S,E,w,T,C,R,A,L,U=0){p(Wl(b,S,E,w,C),R&&A?Wl(b,S+T,E,R,A):[[b,S+T,E]],L,U)}function m(b,S,E,w,T,C,R=12,A=w,L=0,U=C,P=0){p(i0(b,S,E,w,R,P),A>0?i0(b,S+T,E,A,R,P):[[b,S+T,E]],C,L,U)}function g(b,S,E,w,T=5,C=0){let R=hd($l(S,b));if(!R)return;let A=hd(ud(R,Math.abs(R[1])>.95?[1,0,0]:[0,1,0])),L=ud(R,A),U=[b,S].map(P=>Array.from({length:T},(z,I)=>{let O=I*ct/T;return P.map((V,j)=>V+E*(Math.cos(O)*A[j]+Math.sin(O)*L[j]))}));p(U[0],U[1],w,C)}function u(b,S,E,w,T,C,R=Qe){d([[b-w/2,S,E],[b+w/2,S,E],[b+w/2,S+T,E],[b-w/2,S+T,E]],C,R)}function y(b,S,E,w,T,C=.7){i.push({at:l([b,S,E]),r:w,color:T,strength:C})}function f(b,S,E,w,T){n.push({at:l([b,S,E]),length:w,color:T})}function _(b,S,E,w,T={}){a.push({type:b,at:l([S,E,w]),...T})}function M(b,S,E,w,T,C,R=ca){let A=Math.cos(T+s[3]),L=Math.sin(T+s[3]),U=l([S,E,w]),P=([I,O,V])=>[I*A-V*L,O,I*L+V*A],z=I=>P(I).map((O,V)=>U[V]+C*O);for(let I of b.faces){let O=I.vertices.map(j=>z(os(j,I.bone,R))),V=P(os(I.normal,I.bone,R,!0));r.push({...I,vertices:O,normal:V,center:z(os(I.center,I.bone,R)),bone:null})}for(let I of b.glows)i.push({...I,at:z(I.at),r:I.r*C});for(let I of b.flags)n.push({...I,at:z(I.at),length:I.length*C})}return t({at:c,joint:h,place:M,face:d,loft:p,drum:m,box:x,roof:v,beam:g,pane:u,glow:y,flag:f,accent:_}),{id:e,faces:r,glows:i,flags:n,accents:a}}var ca=Object.freeze([0,0,0,0]);function os(e,t,r,i=!1){if(t&&t[3]===5)return i||!r[3]?e:[e[0],e[1]+r[3],e[2]];if(!t||!r[t[3]-1])return e;let n=r[t[3]-1],a=Math.cos(n),s=Math.sin(n),o=i?0:t[0],l=i?0:t[1],c=i?0:t[2],h=e[0]-o,d=e[1]-l,p=e[2]-c;return t[3]===1?[o+h*a-p*s,e[1],c+h*s+p*a]:[o+h*a-d*s,l+h*s+d*a,e[2]]}function n0(e){let t=0;for(let l of e.faces)t+=(l.vertices.length-2)*3;let r=new Float32Array(t*3),i=new Float32Array(t*3),n=new Float32Array(t*4),a=new Float32Array(t*4),s=0,o=0;for(let l of e.faces){let c=l.vertices,h=l.rgb[0]/255,d=l.rgb[1]/255,p=l.rgb[2]/255;for(let x=1;x<c.length-1;x++)for(let v=0;v<3;v++){let m=c[v?x+v-1:0];r[s]=m[0],r[s+1]=m[1],r[s+2]=m[2],i[s]=l.normal[0],i[s+1]=l.normal[1],i[s+2]=l.normal[2],n[o]=h,n[o+1]=d,n[o+2]=p,n[o+3]=l.material,l.bone&&(a[o]=l.bone[0],a[o+1]=l.bone[1],a[o+2]=l.bone[2],a[o+3]=l.bone[3]),s+=3,o+=4}}return{position:{size:3,data:r},normal:{size:3,data:i},joint:{size:4,data:a},surface:{size:4,data:n}}}var FM=[["merlin","梅林","good","兜帽下的一点星光，金绶斜披过肩。","辨认潜伏的邪恶同伴，暗中引导远征。"],["percival","派西维尔","good","银盔如隼，双手拢在身前。","辨别梅林和莫甘娜，掩护梅林。"],["servant","忠臣","good","兜帽下是整面鸢盾，盾心有金色徽记。","观察组队和投票，协助远征成功。"],["assassin","刺客","evil","暗红兜帽与交叠的短披肩，斗篷斜落。","隐藏立场，寻找真正的梅林。"],["morgana","莫甘娜","evil","覆面长纱，月牙杖中悬着一颗星。","让派西维尔误认你是梅林。"],["mordred","莫德雷德","evil","尖冠与面甲连为一体，双肩如峰。","梅林看不见你。隐藏立场，阻碍远征。"],["oberon","奥伯伦","evil","兜帽下衣褶层叠，肩章上有独冠。","不与其他邪恶角色相认，独自寻找同伴。"],["minion","爪牙","evil","玄铁兜帽，手持一柄长矛。","与邪恶同伴配合，设法阻碍远征。"]],si=Object.fromEntries(FM.map(([e,t,r,i,n])=>{let a=e==="servant"?"loyal-servant":e;return[e,{key:e,name:t,side:r,signature:i,goal:n,painting:"./art/avalon/figures/"+a+"-v6.webp",seal:"./art/avalon/seals/"+a+(e==="percival"?"-v10":"-v5")+".jpg"}]})),Xl=Object.fromEntries(Object.values(si).map(e=>[e.name,e])),fn=1512995,dd=592146,ql=16771241,zM={merlin:[2368310,4210769,5325878,11632976,16700547,16772783],percival:[2499377,3684423,6510944,11704956,16772034,16768398],servant:[2564914,4340033,6574918,12029022,15912342,16769442],assassin:[2169127,4403261,5845306,10041394,14841936,16750709],morgana:[2627879,4990005,8989754,12872019,16755327,16763801],mordred:[2365735,4337984,4470077,8929851,13793106,16733748],oberon:[2367538,4207942,5587014,9921355,15243630,16759418],minion:[2104105,3551804,6308410,9982020,15045479,16738367]};function a0(e,t,r,i,n,a=.2){let s=i/2,o=n/2,l=Math.min(s,o)*a;return[[e-s+l,t,r-o],[e+s-l,t,r-o],[e+s,t,r-o+l],[e+s,t,r+o-l],[e+s-l,t,r+o],[e-s+l,t,r+o],[e-s,t,r+o-l],[e-s,t,r-o+l]]}function s0(e,t){let[r,i,n,a,s,o]=zM[t],{box:l,loft:c,beam:h,drum:d,face:p,at:x,joint:v,glow:m}=e,g=(A,L,U,P,z,I)=>m(A,L,U,P,z,I),u=(A,L,U,P,z,I,O=r,V=0)=>l(A,L-z/2,U,P,z,I,O,V),y=(A,L,U,P,z,I,O,V=0,j=.22)=>c(a0(A,L,U,P,I,j),a0(A,L+z,U,P,I,j),O,V),f=(A,L,U,P,z=H)=>h(A,L,U,P,5,z),_=(A,L,U,P,z,I,O=H)=>{let V=[[A-P,L,U],[A,L+z,U],[A+P,L,U],[A,L-z,U]];for(let j=0;j<4;j++)p([V[j],V[(j+1)%4],[A,L,U+P*.6]],j===0?o:I,j===0?Qe:O)},M=(A,L,U,P,z=o)=>{u(A,L,U,P*1.7,P*.24,4,z,Qe),u(A,L,U,P*.24,P*2.5,4,z,Qe),_(A,L,U+2,P*.43,P*.58,ql,Qe)},b=(A,L,U,P,z,I,O,V,j=1,Z=26)=>{for(let ve=0;ve<Z;ve++){let de=I+(O-I)*ve/Z,G=I+(O-I)*(ve+1)/Z,ie=(ue,K)=>[A+Math.cos(ue)*K,L+Math.sin(ue)*K*j,U],le=ve<Z*.44?V:s;p([ie(de,P-z),ie(de,P),ie(G,P),ie(G,P-z)],le,H),p([ie(de,P),[...ie(de,P).slice(0,2),U-4],[...ie(G,P).slice(0,2),U-4],ie(G,P)],a,H)}};function S(A,L,U,P,z){if(A==="merlin"||A==="minion"||A==="percival"){for(let I of[-1,1])f([L-I*z,U,P],[L,U+z*.49,P],1.7,s),f([L-I*z,U,P],[L,U-z*.49,P],1.7,a);_(L,U,P+1,z*.23,z*.41,o),A==="merlin"&&b(L,U,P-1,z*.74,1.5,0,ct,a)}else if(A==="servant"){f([L-z,U+z*.65,P],[L+z,U+z*.65,P],2.2,s);for(let I of[-1,1])f([L+I*z,U+z*.65,P],[L+I*z*.76,U-z*.24,P],2,a),f([L+I*z*.76,U-z*.24,P],[L,U-z,P],2,s);f([L,U+z*.95,P+1],[L,U-z*1.28,P+1],1.9,s)}else if(A==="morgana")b(L,U+z*.98,P,z*.87,3,Math.PI*.95,ct+.16,a),b(L,U-z*.98,P,z*.87,3,-.16,Math.PI+.16,a),M(L,U,P+2,z*.28);else if(A==="mordred"){b(L,U,P,z*.62,z*.17,0,ct,s);for(let I=0;I<8;I++){let O=j=>[L+Math.cos(j)*z*.57,U+Math.sin(j)*z*.57,P],V=I*ct/8;p([O(V-.21),O(V+.21),[L+Math.cos(V)*z,U+Math.sin(V)*z,P]],s,H)}_(L,U,P+1,z*.16,z*.26,o)}else if(A==="oberon"){for(let I=-1;I<=1;I++)u(L+I*z*.61,U,P,4,I===0?1.5*z:z,4,s,H);u(L,U-z*.34,P,z*1.44,4,4,a,H),M(L+z*.88,U+z*.83,P+2,3)}else A==="assassin"&&(b(L,U,P,z,z*.24,.7,5.7,a),M(L+z,U,P,5))}let E=["merlin","morgana","mordred","oberon"].includes(t),w=t==="merlin"||t==="morgana"||t==="oberon";d(0,-110,0,98,7,fn,16,106),d(0,-103,0,106,5,a,16,106,H),d(0,-98,0,106,11,r,16,99,H),d(0,-87,0,99,3,s,16,95,H),d(0,-84,0,95,2,fn,16,95);for(let A=0;A<16;A++)x(0,0,0,A*ct/16,()=>u(0,-93,102,A%4?4:10,4,4,A%4?a:o,H));let T=t==="assassin"?-32:t==="morgana"?-24:t==="percival"?-13:0;for(let A=-5;A<=5;A++){let L=A*.344,U=t==="assassin"?9-Math.max(0,A)*.8:9;for(let P=0;P<U;P++){let z=P/8,I=68+z*z*34+(A%2===0?8:0),O=Math.sin(L)*I+T*z*z,V=-Math.cos(L)*I*.85-12,j=87-P*19.1,Z=A%2?r:i;x(O,j,V,-L,()=>{u(0,0,0,36+z*10,24,19,Z),u(0,1,-9,12,23,4,A%2?fn:r),Math.abs(A)===5&&u(A<0?-11:11,0,-1,5,23,22,a,H),P===8&&(u(0,-10,0,42,4,20,a,H),u(0,-14,0,41,7,21,r))})}}x(T*.09,0,-90,Math.PI,()=>{for(let A=0;A<6;A++)u(0,74-A*12,0,54-A*4,15,5,fn);S(t,0,54,5,17),t==="merlin"&&f([0,81,6],[0,29,6],2,a);for(let A of[-1,1])for(let L=0;L<9;L++){let U=L/8,P=A*(46+U*U*23)-T*U*U+T*.09;u(P,86-L*19,22*U*U-12,4,20,4,L===7?s:n,H),L===7&&_(P,86-L*19,23*U*U-8,5,8,a)}});for(let A of[-1,1])u(A*26,-22,0,35,99,42,r),u(A*26,-49,5,40,52,47,n,H),u(A*26,-64,11,41,29,62,fn),u(A*26,-76,15,44,11,67,i),u(A*26,-70,32,38,6,26,a,H);if(E)for(let A=0;A<8;A++){let L=16-A*12;y(0,L,-5,90+7*A,14,61+A*6,r),u(-23-A*3,L+6,29+A*3,10,14,5,i),u(4+A*.6,L+6,28+A*3,7,14,4,n),u(6+A*.6,L+6,31+A*3,2.5,14,2.5,a,H),u(39+A*2,L+6,27+A*3,9,14,8,i),A===7&&y(0,L,-4,140,4,101,a,H)}if(y(0,3,-3,101,90,70,i),y(0,1,0,104,16,74,fn),u(0,9,39,21,13,6,a,H),!w){for(let A=0;A<5;A++){let L=42+A*4;u(0,25+A*14,24,L*2,16,29,A%2?i:n,H),u(0,19+A*14,39,L*2,4,5,a,H)}u(0,47,42,7,69,6,s,H)}for(let A of[-1,1]){let L=A*63;v(A<0?2:3,L,84,-6,()=>{u(L,45,-1,32,102,46,r),u(L,2,8,33,30,40,i,H),u(L,-16,16,28,17,28,fn);for(let U=0;U<3;U++){let P=t==="mordred"?U*4:0;y(L+A*(6+P),68+U*10,-4,51-U*3,12,70-U*3,U===2?n:i,H),u(L+A*(6+P),70+U*10,31-U*1.4,48-U*3,3,3,U===2?s:a,H)}if(t==="mordred"){for(let U=0;U<3;U++)u(A*(88+U*8),95+U*6,1,22-U*4,11,46-U*13,n,H);u(A*107,111,2,10,4,20,s,H)}t==="oberon"&&A===1&&S("oberon",70,80,34,13)})}let C=t==="percival"||t==="mordred",R=t==="morgana";if(v(1,0,105,0,()=>{if(C){let A=t==="mordred",L=A?2828084:6512481;y(0,101,1,135,104,113,L,H,.33),y(0,204,-2,115,21,99,n,H,.36),y(0,221,-2,82,12,74,i,H);for(let U of[-1,1]){y(U*62,128,-5,22,70,78,n,H),u(U*58,145,40,20,81,41,L,H),u(U*56,144,61,5,76,7,a,H),u(U*26,158,58,52,14,6,dd);for(let P=0;P<5;P++){let z=U*(11+P*10),I=165+P*4;u(z,I,64,13,8,8,P<3?s:a,H),u(z,I-9,64,14,9,5,dd),u(z,I-8,67,10,3,5,A?14894393:16768931,Qe)}for(let P=0;P<3;P++)u(U*(18+P*12),125,61,6,27+P*5,5,A?fn:i);if(!A){for(let P=0;P<4;P++)u(U*(9+P*13),181+P*6,57-P*3,14,18,13,n,H);u(U*69,171,11,11,24,22,s,H)}}u(0,151,67,14,106,18,A?fn:s,H),u(0,171,77,6,75,8,A?a:ql,H);for(let U=0;U<5;U++){y(0,110+U*16,-51,118-U*3,7,18,U%2?n:i,H);for(let P of[-1,1])u(P*69,134+13*U,-8-U*4,9,6,40,U%2?i:a,H)}if(A){y(0,200,0,155,12,137,n,H),y(0,209,0,149,4,126,a,H),y(0,213,0,145,6,119,i,H);for(let U=0;U<10;U++)x(0,0,0,U*ct/10,()=>{let P=U===0?59:U%2===0?50:26;u(0,221+P*.27,54,21,P*.64,20,n,H),u(0,221+P*.7,55,12,P*.36,13,a,H),u(0,220+P*.94,54,5,P*.26,6,s,H),u(0,211+P*.46,65,4,P*.72,3,a,H)});_(0,209,74,10,14,14895672)}else{for(let U=0;U<6;U++)u(0,191+U*10,57-U*7,17,14,19,a,H),u(0,197+U*10,65-U*7,7,11,10,ql,H);_(0,149,78,12,32,s);for(let U of[-1,1])for(let P=0;P<4;P++)u(U*(14+P*11),139-P*4,66-P*2,13,29-P*3,7,n,H),u(U*(14+P*11),147-P*5,69-P*2,14,4,4,a,H)}}else{let A=R?2693414:t==="assassin"?3153971:r,L=t==="merlin"?7:t==="assassin"?6:5,U=t==="assassin"?-11:R?3:0;y(0,102,-14,146,103,111,A,0,.34);for(let P=0;P<L;P++){let z=P/(L-1),I=144-110*z;y(U*z,200+P*9,-9+15*z,I,11,124-79*z,P===L-1?n:i,0,.28),z>.65&&u(U*z,204+P*9,49-22*z,I*.52,7,6,n,H)}u(0,150,46,117,99,27,dd);for(let P of[-1,1])for(let z=0;z<4;z++)u(P*(35+6*z),190-19*z,-68,12,24,7,z%2?r:i),u(P*72,187-17*z,-21+z*7,8,20,15,z%2?r:i);u(0,152,-70,6,105,6,i),_(0,184,-74,5,8,n);for(let P of[-1,1]){u(P*58,147,44,25,101,39,A);for(let z=0;z<6;z++){let I=P*(57-z*10)+U*z/7,O=171+z*7;u(I,O+9,52,22,26,30,i),u(I,O,67,16,6,6,z>3?s:a,H),u(I,O-5,66,15,5,4,n,H)}for(let z=0;z<6;z++){let I=P*(58+(z<3?1:4));u(I,105+11*z,64,7,13,7,z>=4?a:n,H),u(P*72,130+z*11,9,6,16,60,i)}}if(u(U*.6,212,67,13,11,9,s,H),t==="merlin"){M(0,154,64,18);for(let P of[-1,1])u(21*P,154,65,3,3,3,s,Qe);for(let P=0;P<4;P++)u(0,219+P*9,50-P*7,8,11,10,a,H)}if(t==="assassin"){for(let P of[-1,1])u(P*21,147,60,11,3,3,13522240,Qe);for(let P=0;P<3;P++)u(-14+P*8,111+9*P,61,104-P*5,10,9,i)}if(R){for(let P=-3;P<=3;P++){let z=P===0?43:Math.abs(P)===2?31:17;u(P*18,206+z*.45,44,12,z,23,a,H),_(P*18,206+z,47,6,9,s)}for(let P of[-1,1])u(P*68,115,24,23,127,65,r),u(P*70,127,59,6,100,7,n),u(P*50,149,64,6,55,5,a,H),u(P*28,158,61,19,4,4,s,H),u(P*21,130,61,8,42,5,i);_(0,191,70,10,19,15231315),u(0,131,64,5,52,5,a,H)}t==="oberon"&&(b(0,160,-50,110,4,0,ct,a,1,40),b(0,160,-48,95,2,0,ct,s,1,36),M(88,222,-46,10)),t==="minion"&&(u(0,125,61,85,10,5,i),u(-24,121,65,21,8,3,n))}}),t==="merlin"){g(0,154,66,28,16760142,.5);for(let A=0;A<10;A++)u(-49+A*10,89-A*11,42,23,16,14,a,H),u(-55+A*10,90-A*11,50,9,12,5,s,H),u(55+A*2,62-A*14,39,14,23,15,i),u(45+A*2,62-A*14,46,5,19,6,a,H);S("merlin",-41,84,57,19);for(let A=0;A<7;A++)u(-53-A*4,35-A*17,38+A*2,14,21,16,i)}else if(t==="servant"){for(let A=0;A<11;A++){let L=A<4?102:102-(A-4)*14,U=53-A*12;u(24,U,66,L,14,17,a,H),u(24,U,76,Math.max(3,L-12),12,6,5325623,H)}u(24,54,72,111,6,21,s,H),u(24,2,83,5,90,5,s,H),u(24,29,84,29,4,5,s,H);for(let A of[-1,1])f([24+28*A,13,82],[24+21*A,-14,82],2.2,s),f([24+21*A,-14,82],[24,-29,82],2.2,s);for(let A=0;A<3;A++)u(10+A*11,59,72,9,16,17,i,H)}else if(t==="percival"){for(let A of[-1,1])for(let L=0;L<4;L++)u(A*(58-L*13),27+L*5,30+L*11,28,22,24,n,H),u(A*(56-L*13),34+L*5,39+L*11,26,5,7,a,H);u(0,43,76,43,21,20,n,H);for(let A=0;A<4;A++)u(-15+10*A,42,86,6,16,5,a,H);u(0,-14,71,9,119,9,i,H),u(0,-18,79,4,103,5,ql,H),u(0,21,76,63,7,12,a,H),S("percival",0,20,86,14)}else if(t==="morgana"){for(let A=0;A<11;A++){let L=-31+Math.sin(A*.58)*21;u(L,69-A*14,47,23,16,14,n),u(L+11,69-A*14,54,5,14,6,s,H)}f([110,-77,42],[110,185,42],3.8,a),b(110,217,42,38,8,-Math.PI*1.26,Math.PI*.26,s),M(110,218,43,11),g(110,218,43,23,16741960,.58),_(110,170,46,8,13,s),u(91,34,39,57,25,19,n,H);for(let A=0;A<3;A++)u(109,26+A*8,52,19,6,10,i,H);for(let A=0;A<8;A++)u(-58-A*6,65-16*A,17+A*3,18+A*2,19,23,i),u(-64-A*6,59-16*A,27+A*3,6,17,6,a,H)}else if(t==="mordred"){S("mordred",0,62,62,24),g(0,158,69,24,14037032,.33),u(0,-24,56,5,97,6,10699320,H);for(let A of[-1,1])for(let L=0;L<7;L++)u(A*(53+3*L),47-17*L,34,13,21,13,r),u(A*(58+3*L),47-17*L,39,4,18,5,a,H)}else if(t==="oberon")for(let A=0;A<5;A++)for(let L of[-1,1]){let U=77-A*24,P=57+A*2;f([L*P,U+12,39],[0,U-16,61],9,i,0),f([L*P,U+16,47],[0,U-11,67],2.6,A===0?s:n)}else if(t==="minion"){u(-97,49,47,8,255,8,n,H),_(-97,194,48,15,34,a),S("minion",-97,180,59,18),u(-82,9,42,44,24,22,i);for(let A=0;A<4;A++)u(-96,-2+A*7,57,18,6,12,n,H);for(let A=0;A<4;A++)u(6,32-A*17,49,83-A*7,6,6,i,H)}else{for(let A=0;A<10;A++)u(-56+A*13,96-A*5,49,20,28,22,i),u(-56+A*13,90-A*5,61,17,5,7,n,H);S("assassin",31,61,66,15);for(let A=0;A<4;A++)u(-67+9*A,87-17*A,52,19,20,14,i);f([68,2,44],[40,-53,65],4,s),u(69,4,43,16,10,11,a,H);for(let A=0;A<7;A++)u(-66-A*6,41-A*15,13,19,22,53,i)}}var vt=14654531,Fi=16771244,mr=16773584,zi=10444845,yt=1052700,Zl=2104880,cs=4014675,Oi=11978975,Yl=8579041,gt=[-1,1];function ua(e){let{box:t,loft:r,beam:i,face:n,drum:a,joint:s}=e,o=(m,g,u,y,f,_,M,b=0,S=M)=>t(m,g-f/2,u,y,f,_,M,b,S);function l(m,g,u,y,f,_){let M=y/2,b=f/2,S=Math.min(M,b,_);return[[m-M+S,g,u-b],[m+M-S,g,u-b],[m+M,g,u-b+S],[m+M,g,u+b-S],[m+M-S,g,u+b],[m-M+S,g,u+b],[m-M,g,u+b-S],[m-M,g,u-b+S]]}function c(m,g,u,y,f,_,M,b=0,S=8,E=M){r(l(m,g-f/2,u,y,_,S),l(m,g+f/2,u,y,_,S),M,b,E)}function h(m,g,u,y,f=0){r(m.map(([_,M])=>[_,M,g-u/2]),m.map(([_,M])=>[_,M,g+u/2]),y,f)}function d(m,g,u,y,f,_=mr){let M=[[m-y,g,u],[m,g+y*1.25,u],[m+y,g,u],[m,g-y*1.25,u]];for(let b=0;b<4;b++)n([M[b],M[(b+1)%4],[m,g,u+y*.65]],b===0?_:f,b===0?Qe:H)}function p(m,g,u,y,f,_,M=14){let b=S=>[m+Math.cos(S*ct/M)*y,g+Math.sin(S*ct/M)*y,u];for(let S=0;S<M;S++)i(b(S),b(S+1),f,_,4,H)}function x(m,g){a(0,-111,0,93,7,yt,20,101),a(0,-104,0,101,5,g,20,101,H),a(0,-99,0,101,11,m,20,95),a(0,-88,0,95,3,g,20,92,H),a(0,-85,0,91,1,2630962,20);for(let u of gt)o(u*22,-94,97,11,4,4,g,H);d(0,-94,99,6,g)}function v({cloth:m,trim:g,lining:u,hand:y,accent:f=vt,shoes:_=3481642}){x(u,f);for(let M of gt){let b=24*M;o(b,-36,0,35,68,40,u),c(b,-67,6,40,30,58,_),c(b,-81,6,42,6,60,yt),o(b,-56,1,39,9,48,g),o(b,-55,26,9,7,3,f,H);let S=65*M;s(M<0?2:3,S,66,0,()=>{c(S,33,0,34,77,46,m),c(S,68,0,40,24,51,m),o(S,5,2,36,13,48,u),o(S,10,2,37,5,49,f,H),o(S,-11,5,31,24,36,y),o(S-11*M,-8,24,12,14,11,y)})}c(0,29,0,96,111,61,m),c(0,-15,0,102,22,65,u),c(0,-24,0,103,5,66,g),o(0,20,32,27,81,6,u),o(0,83,1,83,20,59,g);for(let M of gt){o(M*32,27,33,27,98,9,m),o(M*42,8,34,10,33,7,u);for(let b=0;b<3;b++)o(M*24,3+b*17,40,5,5,4,f,H);o(M*27,31,-31,5,98,5,u)}o(0,4,-35,70,11,8,u),o(0,4,-40,19,15,5,f,H),o(0,4,-43,10,7,5,yt)}return{b:o,step:c,panel:h,gem:d,hoop:p,pedestal:x,suit:v}}var fd=[[16743990,9911334,16770749,1398615,2525561,16768432,9367211],[2697022,1381665,7365504,4272470,8665429,10363961,16701011],[16775143,12363662,16776172,2377601,4285856,16774872,7684375],[8029331,3751505,14866629,7877942,11422020,3221818,16763216],[16771288,12484989,16774875,9908550,13060955,16764300,9450569],[2304063,1250853,4671588,3228792,4745112,9404510,11790079],[11361072,7026984,15314030,3686965,5857349,10360886,16757836],[9994611,3550005,16769465,5386298,8671317,2365220,8768447],[15330288,2434611,16775148,1597012,2257260,16772543,8572401],[16758599,9911577,16770732,2253412,2850944,15704894,13336897]],o0=["赤耳白颊，孔雀绿外套搭象牙色领巾。","琥珀眼、金单片镜与暗红领结。","心形白面，蓝金披肩上扣着苍蓝宝石。","灰白鬓毛与深色高领。","粉耳长长，石榴红绒装配金别针。","黑羽长喙，外套一抹靛蓝。","圆耳棕毛，酒红领结。","眼周有深色斑纹，尾巴上有横纹。","黑色额纹、冰蓝眼，墨绿燕尾服。","鬃毛一层叠一层，围着金色领巾。"];function l0(e,t){let[r,i,n,a,s,o,l]=fd[t],{b:c,step:h,gem:d,suit:p,panel:x,hoop:v}=ua(e),m=t===0,g=t===1,u=t===2,y=t===3,f=t===4,_=t===5,M=t===6,b=t===7,S=t===8,E=t===9,w=y||_?Oi:vt;p({cloth:a,trim:s,lining:2367799,hand:r,accent:w});for(let T of gt)if(x([[T*17,19],[T*54,76],[T*28,92],[T*11,64]],41,12,s),e.beam([T*16,20,48],[T*50,75,48],2.5,w,4,H),h(T*42,58,-27,33,40,35,s),u||_)for(let C=0;C<4;C++)h(T*(29+5*C),44-C*23,-42-C*4,44,39,17,C%2?a:s);if(M||g){c(0,37,41,24,72,7,mr);for(let T of gt)x([[T*4,59],[T*29,76],[T*31,44]],54,12,o);c(0,60,57,19,19,14,11680316)}else if(y){for(let T=0;T<3;T++)h(0,65+9*T,0,106+T*4,10,93,T%2?4734280:o);for(let T=0;T<5;T++)c(-17,57-T*14,44,24,13,12,T%2?o:6902362)}else{for(let T=0;T<4;T++)h(T%2?4:0,71-T*13,45,57-T*10,15,13,o);d(0,65,54,11,u?1465026:w)}if(!u&&!_&&!M){let T=f?2:m||b||g?6:4;for(let C=0;C<T;C++){let R=m||f?33:g?17:23,A=b&&C%2?i:r;m&&C>=4&&(A=n),S&&C%2&&(A=yt),c(19+C*10,-28+C*8,-36-C*9,R,R+6,R,A)}}e.joint(1,0,98,0,()=>{let T=f?-7:0;h(0,157+T,0,150,130,126,r,0,14);for(let C of gt)c(C*35,141+T,-61,41,43,13,r);if(h(0,217+T,-3,126,18,108,r),f)for(let C of gt)c(C*37,239,-9,34,71,37,r),c(C*38,273,-9,23,13,28,r),c(C*37,241,12,17,51,7,14979979),c(C*37,263,14,10,11,5,16762535);else if(m||g||y)for(let C of gt){for(let R=0;R<4;R++)c(C*(50+5*R),219+R*16,0,52-R*12,19,46-R*6,R===3?m?yt:i:r);c(C*55,233,24,22,22,8,g?12546938:14054480),c(C*62,246,20,11,15,7,16034945),c(C*69,147,38,24,29,48,n),c(C*74,134,27,20,17,43,n)}else if(!u&&!_)for(let C of gt)h(C*56,220,0,45,41,41,S?yt:i),c(C*56,225,19,29,25,9,r),c(C*56,225,26,16,16,6,M?4334641:14385787);if(E){for(let C of gt){for(let R=0;R<6;R++){let A=R===0||R===5?66:R===3?91:81;h(C*A,99+R*26,-4,34-R*.4,44,125+R,R%2?11290909:13395494),c(C*(A-5),105+R*26,61+R*.6,29-R*.4,33,26,R%2?16623154:14843171)}h(C*34,238,-3,71,32,117,14711590),c(C*33,248,44,63,20,47,16229423)}c(0,245,15,51,47,95,15239214),c(0,231,60,38,27,27,16759105)}if(u){for(let C of gt){for(let R=0;R<4;R++)c(C*(38-6*R),176-R*22,64,73-R*11,29,16,R%2?mr:n),c(C*(68-11*R),170-R*22,70,11,27,17,15257514);h(C*38,195,63,59,22,29,n);for(let R=0;R<4;R++)c(C*(14+R*11),201-R*4,82,12,8,5,14335114);c(C*37,161,76,46,44,13,i),c(C*37,159,83,38,36,10,yt),c(C*33,165,90,10,12,4,mr,Qe);for(let R=0;R<3;R++)c(C*(76-R),184-R*26,-7-R*4,18,37,57-R*3,R%2?n:15586219)}c(0,126,84,19,38,31,vt),c(0,108,95,11,19,22,zi);return}if(_){for(let C of gt)for(let R=0;R<4;R++)c(C*(57+R*5),198-R*24,-20,35,34,80,R%2?3555681:r),c(C*(44-R*7),221+R*7,-46-R*13,24,19,35,R%2?cs:r);c(0,128,82,70,31,63,yt),c(0,139,99,49,24,66,3356743),c(0,128,128,29,20,35,2564913),c(0,120,140,18,19,20,yt),c(0,152,111,16,5,44,5726852);for(let C of gt)for(let R=0;R<3;R++)c(C*(24+R*16),182+4*R,64,22,7,9,4806265)}for(let C of gt){if(!_){if((m||y||g||b||S)&&(c(C*41,133,62,54,19,15,n),c(C*55,145,62,29,19,12,n),c(C*29,118,65,48,28,20,n)),(m||y)&&(c(C*47,199,63,44,9,9,n),c(C*34,187,65,32,8,9,i),c(C*64,177,33,25,12,76,i)),b&&(c(C*41,167,71,64,39,16,i),c(C*48,154,76,48,18,12,i),c(C*51,193,64,42,9,13,n),c(C*64,144,47,35,26,49,i),c(C*49,122,61,18,13,9,n)),S){c(C*19,213,55,15,23,27,yt),c(C*34,196,62,23,7,11,i);for(let L=0;L<3;L++)c(C*(61+L*3),185-L*21,36,30,9,71,i);c(C*19,122,93,14,6,7,yt)}if(f&&c(C*47,138,65,27,9,6,16034966),(g||M||E)&&c(C*36,190,64,26,6,7,g?6706032:i),E)for(let L=0;L<3;L++)c(C*(48+L*5),125+L*26,66,11,11,12,16233289);if(m||y||b||g||M)for(let L=0;L<3;L++)c(C*(74+L),168-L*20,-16+L*5,8,12,34-L*6,L===0?i:n)}let R=b?82:66,A=165+(f?-4:0);c(C*34,A,R,23,27,8,yt),c(C*34,A-3,R+5,15,16,5,l,H),c(C*34,A,R+8,7,15,4,yt),c(C*30,A+7,R+11,7,7,4,mr,Qe)}if(!_){let C=m||y?56:f?22:33;h(0,117,69,57,29,34,n);for(let R of gt)c(R*14,132,69+C*.36,30,27,C,n);if(c(0,145,69+C*.83,27,15,14,f?13260903:yt),c(0,138,69+C*.88,14,9,10,f?12740463:yt),S||g||f)for(let R of gt)for(let A=0;A<2;A++)e.beam([R*27,129+A*7,89],[R*76,124+A*16,83],1.4,g?Fi:8481385,4);f&&c(0,113,86,15,12,11,mr),S&&c(0,214,62,8,38,13,yt),g&&(v(35,163,83,26,3,vt,12),e.beam([61,161,84],[73,186,51],3,vt,4,H),e.beam([57,143,85],[72,85,59],1.7,vt,4,H),d(72,94,60,6,Fi))}})}var ha=[["新月","象牙白面具，额前一弯月，黑羽簇成冠。",1271139,534843,16770734,2497838,16765828],["金狮","金鬃团成卷，狮面下是一层层丝质领巾。",2109517,1055278,15904334,6305563,15579748],["长喙","三角帽镶着金边，银白长喙向下弯。",2179408,1516088,16772562,12102307,15841639],["翠蝶","鎏金线勾出四片翡翠蝶翼。",1402469,730683,1620136,3153968,16764793],["曜日","兜帽围着一整圈金色日芒。",1269873,1058103,16434015,3219769,16301908],["丑角","黑白菱格交错，尖帽两端各坠一枚铃。",3748936,1775659,16772033,3416879,14789470],["银鸮","银羽层叠，眼角上扬，肩上披着孔雀羽。",484199,599611,14738403,11511968,14476522],["蔷薇","黑金卷纹面具，发鬓别着一朵红玫瑰。",6697274,2235698,3416882,2496040,15248723],["霜鹿","银角分枝，蓝珐琅面具下系着白色领巾。",1527448,860227,1467839,1055025,14281983],["朱羽","红羽缀金，眉心嵌着一枚琥珀。",9970482,4919846,12854067,2168357,16761424]],Kl=1153415,vo=12154166,pd=10298676;function c0(e,t){let[,,r,i,n,a,s]=ha[t],{b:o,step:l,panel:c,gem:h,suit:d}=ua(e),p=t===1||t===4||t===6?H:0,x=t===8?2202866:t===9||t===7?13705798:t===6?Yl:t===5?Fi:Kl,v=(g,u,y,f)=>e.beam(g,u,y,f,5,H),m=t===4||t===0||t===3||t>=7;d({cloth:r,lining:i,trim:s,accent:s,hand:t===5?mr:i});for(let g=0;g<5;g++){l(0,56-g*24,-39-g*6,117+g*8,32,18,i),o(0,48-g*24,-49-g*6,93+g*8,4,4,r);for(let u of gt)o(u*(50+4*g),56-g*24,-49-g*6,8,26,5,s,H)}o(0,-50,-73,141,6,8,s,H);for(let g of gt){c([[18*g,9],[g*76,97],[g*45,104],[g*17,64]],41,11,r),v([g*16,8,49],[g*71,91,49],2.6,s);for(let u=0;u<5;u++)o(g*(42-u*5),62-u*7,51,5,5,4,s,H);if(m)for(let u=0;u<3;u++)l(g*(46+8*u),81+u*9,-11-u*10,43,39-u*5,89,r),o(g*(44+10*u),96+u*8,27-u*8,38,5,19,s,H)}if(t===1||t===2||t===8)for(let g=0;g<4;g++){l(0,71-g*15,56,40+g*7,17,12,g%2?16047542:mr);for(let u of gt)o(u*(13+g*2),70-g*15,64,6,15,5,13612945)}else if(t===5){for(let g=0;g<13;g++){let u=ct*g/13;l(72*Math.cos(u),76+6*Math.sin(u),58*Math.sin(u),33,23,29,mr),o(72*Math.cos(u),66+6*Math.sin(u),58*Math.sin(u),24,5,25,s,H)}for(let g of gt)for(let u=0;u<3;u++)h(g*30,44-u*26,41,12,u%2?mr:s)}else if(t===6)for(let g of gt)for(let u=0;u<5;u++){let y=g*(47+u*11),f=57+u*4;c([[y-g*16,f+13],[y,f+33],[y+g*18,f+28],[y+g*9,f-13]],36-u*2,14,u%2?Kl:r),h(y,f+18,49-u*2,7,Yl)}else{o(0,44,42,27,60,11,i);for(let g=0;g<3;g++)h(0,48-g*22,51,6,s)}h(0,66,70,13,x,Fi),e.joint(1,0,103,0,()=>{l(0,156,-8,149,129,119,a,0,15),l(0,219,-9,115,16,101,a),o(0,133,19,108,77,68,t===3?16108697:i);for(let y of gt){if(o(y*70,165,2,23,16,109,s,H),t!==1&&t!==4)for(let f=0;f<3;f++)l(y*81,148+f*29,f%2?-16:-28,20,26,28,a),o(y*91,149+f*29,f%2?-16:-28,8,10,15,f===1?s:t===6?Oi:r,H);l(y*69,146,-13,30,98,89,a);for(let f=0;f<3;f++){let _=t===2||t===6?14800062:t===1?vo:t===8?1848921:4863297;l(y*(71+3*(f%2)),177-29*f,22,25-f,31,44,f%2?a:_),o(y*72,186-29*f,45,17,5,6,_),l(y*(47-f*5),173-28*f,-64,40,28,23,a)}(m||t===6)&&(o(y*73,109,40,5,24,6,s,H),h(y*73,100,48,9,x))}if(m||t===6){for(let y=0;y<4;y++)l(0,192-y*28,-64,70-y*12,30,46-y*4,a);o(0,139,-85,58,14,11,s,H),h(0,141,-93,12,x)}if(t>=8)return OM(e,t===8,n,s);let u=t!==3?n:16770495;l(0,163,52,129,96,36,u,p,15),l(0,112,54,101,28,39,u,p),l(0,100,58,66,12,32,u,p);for(let y of gt)if(o(y*32,159,71,41,21,8,yt),o(y*51,166,72,13,17,8,yt),o(y*39,165,76,16,3,3,5394788),o(y*48,178,71,33,6,5,s,H),o(y*29,174,71,23,6,6,s,H),t!==6&&t!==2&&t!==3)for(let f=0;f<4;f++)o(y*(44-6*f),143-f*5,75,9,6,5,s,H),o(y*(56-3*f),125+f*6,74,5,8,4,s,H);if(t!==2&&t!==6&&t!==1&&(l(0,145,75,18,31,20,u,p),o(0,131,86,20,7,10,s,H),o(0,115,75,26,6,7,t===5?yt:zi),o(0,110,76,17,5,6,s,H)),t===0){for(let y of gt){for(let f=0;f<6;f++){let _=(41+11*f)*y,M=211+Math.sin(f*.44)*(y<0?53:44);l(_,M,17-f*4,21,23,25,yt),o(_+8*y,M+6,28-f*4,15,14,9,r),o(_-6*y,M-9,27-f*4,14,12,7,1523021),l((29+f*9)*y,219+Math.sin(f*.41)*37,37,16,19,23,3156035),o((32+f*9)*y,227+Math.sin(f*.41)*37,52,9,9,7,f%2?r:zi)}l(y*48,211,35,36,20,26,zi,H),h(y*49,213,50,12,s);for(let f=0;f<3;f++)o(y*(23+12*f),207,65,8,6,9,vt,H)}for(let y of gt)for(let f=0;f<4;f++)o(y*(22-3*f),200-f*5,73,8+f*2,7,6,zi,H);o(0,182,74,20,8,6,vo,H),h(0,214,68,8,x)}else if(t===1){for(let y=0;y<16;y++){let f=y*ct/16,_=83*Math.cos(f),M=171+79*Math.sin(f),b=y%2?vt:vo;l(_,M,11,38,38,117+y*.17,b,H),l(_,M,69,31,29,19,s,H),o(_+4,M-2,81,14,15,7,zi),o(_+6,M+2,87,8,6,7,Fi,H)}for(let y of gt)l(y*17,125,80,33,28,29,16039012,H),o(y*29,178,82,40,12,12,vo,H),o(y*19,113,95,14,6,4,zi);l(0,156,80,25,53,21,s,H),l(0,139,98,36,16,17,5976614),l(0,105,80,49,13,26,vo,H)}else if(t===2){l(0,215,-3,194,19,159,i),l(0,222,-5,154,35,112,i),c([[-94,209],[0,193],[96,209],[0,253]],69,23,1516856);for(let y of gt){v([y*95,209,84],[0,251,84],5,vt),c([[y*72,211],[y*106,228],[y*98,266],[y*57,225]],28,37,i);for(let f=0;f<5;f++){let _=-53-f*12,M=218+f*11;y<0&&o(_,M,-7,24,22,19,f%2?Kl:r)}o(y*54,142,73,10,19,5,vt,H)}h(0,223,87,13,s);for(let y=0;y<6;y++)l(0,150-y*8,76+y*14,51-7*y,34-y*3,30,n),o(0,167-y*9,86+y*14,7,5,16,s,H);o(0,99,154,10,14,14,zi,H);for(let y of gt)v([y*21,147,94],[y*6,111,155],2.3,vt)}else if(t===3){for(let y of gt){let f=(_,M,b)=>c(_.map(([S,E])=>[y*S,E]),M,10,b,H);f([[4,151],[12,195],[99,233],[87,185],[49,157]],80,s),f([[11,155],[16,190],[91,224],[81,190],[44,164]],87,Kl),f([[10,150],[55,162],[84,143],[58,109],[23,115]],79,vt),f([[17,145],[54,157],[76,142],[55,115],[26,121]],85,1281932),f([[17,154],[30,170],[69,181],[55,158],[33,152]],94,yt);for(let _=0;_<3;_++){let M=56+_*11,b=201-_*9;h(y*M,b,96,5,Yl),h(y*(62-_*14),133,92,5,Fi)}v([y*6,175,90],[y*33,212,85],2,vt),h(y*33,212,87,6,vt)}h(0,158,98,12,vt)}else if(t===4){l(0,164,-27,176,148,115,r,0,24),l(0,235,-25,126,35,106,r);for(let f=0;f<5;f++){l(0,225-f*20,-61-f*8,113-f*19,27,50,i);for(let _ of gt)l(_*(84-f),210-f*24,-7,16,13,79,f%2?i:2257268)}for(let f of gt)v([f*84,207,31],[f*76,111,31],3,vt);let y=(f,_)=>[_*Math.cos(f),159+_*Math.sin(f)];for(let f=0;f<20;f++){let _=ct*f/20,M=(E,w,T)=>c([y(_-.14,63),y(_+.14,63),y(_+.09,83),y(_+.035,E)],w,10,T,H);M(f%2?106:118,66,11889707),M(f%2?99:111,74,s);let[b,S]=y(_,71);h(b,S,80,6,Fi)}for(let f=0;f<3;f++)h(0,188+12*f,77,8,vt)}else if(t===5){for(let y of gt){for(let f=0;f<5;f++)l(y*(34+f*16),222+Math.sin(f*.78)*35,5,56-f*7,37-f*3,108-f*17,(y>0?f%2:!(f%2))?mr:Zl);v([y*99,226,15],[y*102,195,16],3,vt),e.drum(y*102,182,16,12,19,vt,10,9,H),o(y*102,184,18,27,5,25,Fi,H);for(let[f,_]of[[29,195],[52,136],[26,116]])c([[f*y-13,_],[f*y,_+18],[f*y+13,_],[f*y,_-18]],78,6,Zl)}l(0,216,15,54,61,104,2499648),h(0,195,79,14,vt),o(0,218,66,92,8,15,s,H)}else if(t===6){for(let y of gt){for(let f=0;f<5;f++){let _=y*(29+12*f),M=185+10*f;c([[_-13,M-28],[_+13,M-28],[_+y*17,M+23]],70-f,13,f%2?Oi:n,H),v([_,M-16,78-f],[_+y*9,M+10,78-f],2,9280689)}for(let f=0;f<4;f++)for(let _=0;_<2;_++){let M=y*(22+14*f),b=142-_*20+f*2;c([[M-11,b],[M+11,b],[M,b-24]],82-f-_*2,12,_%2?Oi:n,H)}o(37*y,158,78,44,19,9,yt),o(59*y,166,76,16,17,9,yt),l(79*y,183,-9,23,104,88,a)}c([[-19,166],[19,166],[0,100]],91,26,10267322,H),c([[-7,158],[7,158],[0,112]],107,8,mr,H)}else{for(let y of gt){for(let f=0;f<4;f++){let _=y*(19+f*13);o(_,188+Math.sin(f*1.1)*11,75,14,8,5,s,H),o(y*(19+f*9),107+f*3,74,10,6,4,vt,H)}v([y*12,140,80],[y*13,174,80],3,s),v([y*50,188,76],[y*59,153,75],3,s),h(y*11,179,77,8,vt)}for(let[y,f,_]of[[-61,213,34],[-78,173,19],[-34,234,19]]){for(let M=0;M<6;M++){let b=ct*M/6;l(y+Math.cos(b)*_*.56,f+Math.sin(b)*_*.54,62+M,_,_*.84,_,M%2?pd:13382468)}l(y,f,89,_,_,21,7805234),h(y,f+2,104,_*.28,16738400)}h(0,192,83,12,pd)}})}function OM(e,t,r,i){let{b:n,step:a,panel:s,gem:o}=ua(e),l=(d,p,x=2.6)=>e.beam(d,p,x,i,5,H);function c(d,p){let x,v;d.forEach(([m,g,u,y],f)=>{let _=d[f-1]||d[f],M=d[f+1]||d[f],b=Math.atan2(M[1]-_[1],M[0]-_[0]),S=Math.sin(b)*y,E=Math.cos(b)*y,w=t?y:y*.45,T=[m,g,u+w],C=y?[[m-S,g+E,u],T,[m+S,g-E,u],[m,g,u-w]]:[T];x&&(e.loft(x,C,p,H),t||l(v,T,y?2.2:1.5)),x=C,v=T})}let h=t?15067629:16770743;a(0,165,54,132,98,37,r,H,14),a(0,116,59,96,35,37,h),a(0,100,59,69,13,32,h);for(let d of gt){let p=(x,v,m)=>s(x.map(([g,u])=>[d*g,u]),v,7,m,H);for(let x=0;x<3;x++){let v=d*(59-18*x),m=197+x*8;a(v,m,-55-x*8,46,39,45,t?1189965:Zl),n(v,m+8,-78-x*8,21,5,4,t?2442361:4793395)}if(l([d*64,172,-66],[0,141,-90],3),p([[4,146],[15,174],[67,186],[59,155],[33,143]],78,i),p([[10,150],[19,168],[60,178],[54,157],[31,148]],83,yt),p([[10,143],[54,144],[51,126],[27,108]],77,r),l([13*d,140,82],[31*d,110,82]),l([11*d,182,77],[58*d,199,70]),l([27*d,187,76],[43*d,202,76],2),l([44*d,202,76],[52*d,202,76],2),o(d*54,191,76,4,i),o(49*d,136,83,5,i),t){let x=(...v)=>c(v.map(([m,g,u,y])=>[m*d,g,u,y]),i);x([36,199,48,10],[58,226,45,10],[89,232,37,9],[108,245,28,7],[112,262,18,4],[106,271,13,0]),x([56,225,45,7],[47,244,47,5],[52,260,47,0]),x([81,229,39,8],[72,250,32,6],[82,271,22,0]),x([100,239,30,5],[95,255,26,0]),p([[51,195],[85,201],[93,220],[62,214]],49,i),p([[61,199],[81,205],[87,215],[67,210]],54,r),l([d*8,174,86],[d*18,137,96])}else{for(let x=0;x<3;x++){let v=140+x*23;c([[d*53,v,62,10],[d*76,v+6,51,13],[d*(91+x*4),v+26,36,0]],x===1?pd:r)}o(d*73,101,49,12,i),o(d*73,101,53,8,15214383)}}if(t)a(0,147,79,19,70,21,h,H),a(0,124,89,51,33,38,h,H),a(0,134,108,31,15,17,yt),n(-5,138,117,11,3,2,6648207),n(0,118,109,4,14,6,yt),n(0,111,108,38,4,6,yt),o(0,197,90,17,i),o(0,197,95,13,567551,Oi);else{c([[-9,193,55,9],[-27,222,54,22],[-58,244,38,20],[-93,246,20,11],[-115,229,4,0]],r),c([[12,196,59,13],[48,219,38,21],[72,246,27,12],[75,266,15,0]],14695208),c([[0,200,62,12],[11,231,52,24],[-2,256,34,15],[-41,270,19,0]],r);for(let d=0;d<3;d++)l([-34-14*d,225+9*d,60-d*9],[-52-14*d,218+8*d,46-d*8],1.9),l([7,218+13*d,70-8*d],[-11,228+12*d,59-8*d],1.9);e.loft([[-12,173,77],[12,173,77],[20,136,78],[-20,136,78]],[[0,124,109]],i,H),n(0,112,79,27,7,8,vt,H),o(0,197,81,20,i),o(0,197,88,14,16745493)}}var Hi={chief:[0,"深蓝制服、金肩章，银色的额发向一侧梳起。",2635610,1120300,5400718,2696503,16168322],officer:[1,"卷起衬衫袖口，黑背带之间垂着一枚金徽。",15590089,2828858,11836293,2169896,14525296],boss:[2,"金边墨镜、短须与敞开的酒红衬衫。",3679535,1775400,7222336,2958386,13865317],insider:[3,"齐耳黑发、金耳坠和一片绯红的高领。",2170673,1381670,4605013,1578280,16758670],double:[4,"一半金边墨镜，一半银色额发。",2564921,1250085,6501443,2892597,14389604]},u0=10362935,HM=13948638,BM=16771479,md=2703457;function h0(e,t){let[,,r,i,n,a,s]=Hi[t],{b:o,step:l,panel:c,gem:h,suit:d,hoop:p}=ua(e),x=t==="officer",v=t==="insider",m=t==="double",g=f=>t==="chief"||m&&f<0,u=f=>t==="boss"||m&&f>0,y=(f,_,M,b)=>e.beam(f,_,M,b,5,H);d({cloth:r,trim:n,lining:i,hand:s,accent:x?9859154:v?10188945:vt,shoes:yt});for(let f of gt){let _=f*65,M=g(f)?Hi.chief[4]:n,b=g(f)?md:r,S=x?r:g(f)?mr:u(f)?u0:7607595;if(o(f*13,50,41,26,65,16,S),c([[f*5,70],[f*18,48],[f*42,80],[f*9,94]],53,8,g(f)||x?mr:S),!x){o(f*30,23,42,36,91,11,b),c([[f*13,11],[f*47,57],[f*30,82],[f*9,49]],52,8,M),e.beam([f*13,11,57],[f*45,55,57],2,g(f)?Oi:v?7168628:10309972,4);for(let E=0;E<2;E++)o(f*21,5-E*16,50,6,6,5,g(f)?vt:7890544,H)}if(g(f)){l(_,73,0,41,12,52,md);for(let E=0;E<3;E++)o(f*(49+10*E),79,4,5,5,47,vt,H);o(f*33,34,52,23,6,5,7637406),(f>0||m)&&(c([[f*21,53],[f*41,53],[f*39,39],[f*30,32],[f*22,39]],59,6,vt,H),h(f*31,45,64,6,BM)),o(f*29,-6,49,54,14,11,yt),o(f*4,-6,56,11,12,7,vt,H),o(f*6,36,51,12,67,4,yt);for(let E=0;E<2;E++)o(f*36,26,-35,4,82,6,md)}u(f)&&(o(f*16,57,56,9,41,6,12399696),c([[0,47],[f*12,75],[f*10,85],[0,88]],59,6,s),f===1&&c([[21,32],[30,42],[44,34]],58,5,u0),o(f*28,31,-35,28,78,8,4793137)),x&&(o(f*35,32,48,13,108,9,2565169),o(f*34,13,54,16,10,4,8480333,H),o(f*35,12,56,10,4,4,yt),o(f*33,30,-37,16,102,7,3746105),e.beam([f*42,74,-41],[0,6,-47],6,3221553,4),y([f*30,81,56],[0,21,66],2.2,yt),e.joint(f<0?2:3,_,66,0,()=>{l(_,22,0,41,16,55,15919313),l(_,1,1,37,30,51,s),l(_,-14,1,34,15,41,s)})),v&&(l(f*60,65,-4,51,24,66,cs),e.beam([f*39,70,58],[f*52,75,33],3.4,9785426),o(f*33,30,-35,6,92,9,cs),e.beam([f*46,56,-40],[0,11,-43],3,5518664))}x&&(o(0,46,50,15,61,9,2565684),o(0,71,56,22,17,12,2696755),l(0,13,66,28,36,8,yt),h(0,15,73,13,vt,mr),l(0,-7,0,105,15,102,yt),o(0,-7,59,23,17,7,11176025,H)),v&&(l(0,80,0,99,23,82,8919090),e.beam([-36,58,62],[14,-15,60],2,8816796,4,H)),e.joint(1,0,97,0,()=>{l(0,153,3,139,117,113,s,0,12),l(0,102,15,103,19,85,s),l(0,190,-5,150,56,128,a),l(0,222,-14,119,28,96,a),l(0,143,-47,142,88,44,a);for(let f of gt){let _=f*69,M=g(f)&&m?Hi.chief[6]:s;if(m&&o(f*31,147,57,62,89,10,M),o(_,143,5,18,26,31,M),o(_,142,22,13,12,8,12746860),o(f*63,174,28,24,46,66,a),o(f*55,169,56,14,27,19,a),o(f*29,145,65,21,23,6,yt),o(f*30,141,68,13,10,5,x?3363419:6304066),o(f*25,149,71,7,7,4,mr,Qe),o(f*28,164,65,29,5,6,a),o(f*41,128,65,12,5,5,14846056),o(f*6,114,65,12,5,6,g(f)||v?10559802:8536884),(g(f)||v)&&(o(f*40,149,69,10,6,5,a),o(f*42,152,70,7,5,4,a),o(_,127,24,12,10,8,vt,H),h(_,116,29,7,vt)),g(f)&&(l(_,169,-8,25,85,87,3157056),o(f*64,167,44,13,52,18,8749972),o(f*55,174,55,12,32,22,HM),f<0))for(let b=0;b<6;b++){let S=-60+b*12;o(S,182+Math.sin(.4*b)*31,66,14,26,19,10920364),o(S,174+Math.sin(.4*b)*32,74,14,11,11,16314076),o(S,196+Math.sin(.4*b)*28,49,15,16,37,13618385)}if(u(f)){l(f*63,178,0,27,41,111,7762051),o(f*55,174,56,14,26,14,12235690),o(f*29,151,80,55,34,16,857123),o(f*29,147,88,47,24,5,3153199,Kt),o(f*29,167,87,57,4,5,vt,H),o(f*27,133,87,44,3,4,vt,H),o(f*57,151,87,4,31,4,12287825,H),o(f*68,152,46,7,7,81,vt,H);for(let b=0;b<3;b++)o(f*(40-b*6),155-b*3,92,7,4,4,11043965);for(let b=0;b<4;b++)o(f*(30-b*7),106-b*3,61,12,12,15,a);o(f*14,119,67,27,8,7,a),o(f*22,115,67,12,7,7,a),o(f*12,191,57,46,27,21,a),o(f*9,144,68,19,7,8,yt)}v&&(l(f*70,148,0,26,111,129,a),o(f*65,106,13,36,24,112,a),o(f*60,151,63,21,81,18,a),o(f*52,125,68,8,41,11,4665412),o(f*77,162,54,7,94,26,f<0?12071241:3420227),p(f*60,121,78,9,2,vt,9))}if((t==="chief"||m)&&(l(-19,168,-72,80,73,53,a),l(-19,168,-99,62,51,16,4405063),o(-19,165,-106,70,6,9,vt,H),l(-13,227,-1,81,27,106,a),h(-16,165,-114,10,Oi)),t==="boss"||m){let f=m?0:-2;for(let _=f;_<3;_++)l(_*23,216-_*4,21,31,28,82,a),o(_*23,206-_*4,64,26,8,9,5914181);if(o(0,154,86,18,5,8,vt,H),m)for(let _=0;_<5;_++)o(0,116+_*24,94,4,11,5,vt,H)}if(x){for(let f=0;f<7;f++){let _=-62+f*20,M=204+14*Math.sin(f*.96);l(_,M,39,27,63,62,a),o(_+4,M-23,70+f*.2,21,28,10,2828601),o(_-6,M+21,65,20,7,13,cs),o(_,M-39,68,9,15,7,a)}l(-13,233,14,91,26,97,a),l(-29,244,28,61,21,69,2893104),o(39,195,63,28,6,7,6505290);for(let f of gt)for(let _=0;_<3;_++)l(f*(69+_*3),202-_*21,-8-_*10,21,25,75,a)}if(v){l(0,151,-48,164,114,63,a),l(0,99,-51,168,27,60,a),o(0,192,60,115,42,18,a);for(let f=0;f<6;f++)o(-49+f*19,176+Math.sin(f*1.6)*6,67,17,26,12,a);o(-39,199,69,10,30,9,9318472),o(-16,206,67,31,6,8,6175049),o(0,115,67,24,7,5,12262460),o(-78,162,-27,14,86,86,5709880)}})}function vd(e,t,r=0){if(e==="cipher")return Object.hasOwn(Hi,t.roleKey)?t.roleKey:void 0;if(e==="avalon")return Xl[t.role]?.key}var Jl=[...fd.map((e,t)=>"guest"+t),...Object.keys(si),...Object.keys(Hi),...ha.map((e,t)=>"mask"+t)],VM=new Set(Jl),gd=new Map;function Ql(e){if(!VM.has(e))return null;if(!gd.has(e)){let t=ls(e,r=>{si[e]?s0(r,e):e.startsWith("guest")?l0(r,Number(e.slice(5))):e.startsWith("mask")?c0(r,Number(e.slice(4))):h0(r,e)});gd.set(e,t)}return gd.get(e)}function d0(e){return si[e]?[.29,.102]:e==="mask2"?[-.65,.12]:e==="mask3"||e==="mask4"?[-.16,.09]:e==="mask8"||e==="mask9"?[-.31,.11]:e==="guest5"?[-.54,.12]:e==="double"?[.08,.14]:e==="chief"||e==="insider"?[.21,.12]:[.29,.145]}var Mi=["赤狐","墨猫","雪鸮","灰狼","白兔","夜鸦","棕熊","浣熊","白虎","雄狮"],f0=["新月","金狮","长喙","翠蝶","曜日","丑角","银鸮","蔷薇","霜鹿","朱羽"],oi=[...Mi,...f0],xo=e=>Number.isInteger(e)&&e>=0&&e<oi.length;function cr(e){let t=xo(e)?e:0,r=t>=Mi.length,i=r?t-Mi.length:t,n=r&&i>=8,a=n?i-8:i,s=n?2:r?4:5;return{i:t,masked:r,duo:n,index:i,name:oi[t],model:(r?"mask":"guest")+i,chapter:r?2:0,x:a%s*100,y:Math.floor(a/s)*(r?133.333333:100),photo:n?"cast-venice-duo.webp":r?"cast-venice.jpg":"guests.jpg"}}function us(e,t){return!Number.isInteger(t)||t<0?-1:e===0&&t<Mi.length?t:e===2&&t<f0.length?Mi.length+t:-1}var Ct=Math.PI,Et=2*Ct,wt=(e=0,t=0,r=0)=>new X(e,t,r),qt=(e,t=0,r=1)=>Math.min(r,Math.max(t,e)),bt=(e,t,r)=>e+(t-e)*r;function ze(e){return e=qt(e),e*e*(3-2*e)}function tr(e){let t=e;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Dt(e,t){return new We(e).multiplyScalar(t)}var p0=new uo,GM=new Bm(1,0),xd=new Map,m0=wt(0,1,0);function g0(e,t){return xd.has(e)||xd.set(e,t()),xd.get(e)}var v0=new kt,_o=wt(),$M=wt(),ec=new _i,Vn=new We,WM=new ki,ds=new fo({vertexColors:!0,flatShading:!0,side:lr});ds.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vPatina;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPatina=position;`),e.fragmentShader=`varying vec3 vPatina;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 cells=floor(vPatina*12.0);
    float grain=fract(52.982*fract(dot(cells,vec3(.06711056,.00583715,.0281994))));
    vec3 grainCoarse=floor(vPatina*3.);
    float mottle=fract(50.12*fract(dot(grainCoarse,vec3(.01236,.074821,.036746))));
    diffuseColor.rgb*=.93+grain*.082+mottle*.066;
  `)};var Md=new dn({vertexColors:!0,side:lr});function Gn(e){if(!e.isMesh||e.material.map||e.material.isShaderMaterial)return;let t=e.material;(t===ds||t===Md)&&(e.material=t.clone(),e.material.onBeforeCompile=t.onBeforeCompile,t=e.material),e.userData.beamBlocker=!0,e.renderOrder=3,t.transparent=!0,t.blending=0,t.depthTest=t.depthWrite=t.forceSinglePass=!0}function tc(e,t,r,i=.84){let n=new xr({transparent:!0,depthTest:!1,depthWrite:!1,side:lr,uniforms:{power:{value:r},radii:{value:new st(e,t)},fadeStart:{value:i},direct:{value:0}},vertexShader:`uniform vec2 radii;varying vec3 span;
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
    }`});n.forceSinglePass=!0;let a=new Ft(new bi(2,1),n);return a.userData.harbour=!0,a.renderOrder=6,a.onBeforeRender=s=>{n.uniforms.direct.value=s.getRenderTarget()?0:1},a}function dt(e){let t=[[],[]],r=[[],[]];function i(p,x,v,m,g,u,y){t[p].push(x,v,m),r[p].push(g,u,y)}function n(p,x,v,m,g,u,y,f,_=0,M=!1){let b=+!!M,S=p.attributes.position,E=p.index,w=E?E.count:S.count;typeof _=="number"?ec.setFromAxisAngle(m0,_):_?.isQuaternion?ec.copy(_):ec.setFromEuler(WM.set(..._)),v0.compose(_o.set(x,v,m),ec,$M.set(g,u,y)),Vn.set(f);for(let T=0;T<w;T++)_o.fromBufferAttribute(S,E?E.getX(T):T).applyMatrix4(v0),i(b,_o.x,_o.y,_o.z,Vn.r,Vn.g,Vn.b)}function a(p,x,v=!1){Vn.set(x);for(let m=2;m<p.length;m++)for(let g of[p[0],p[m-1],p[m]])i(+v,...g,Vn.r,Vn.g,Vn.b)}function s(p,x,v,m,g,u,y,f=0,_=!1){n(p0,p,x+g*.5,v,m,g,u,y,f,_)}function o(p,x,v,m,g,u,y=12,f=m,_=!1,M=0){let b=f/m,S=g0("d"+y+"_"+b,()=>new ad(b,1,1,y));n(S,p,x+g/2,v,m,g,m,u,M,_)}function l(p,x,v,m,g,u,y,f=0){n(GM,p,x,v,m,g,u,y,[.13+Math.sin(f*2)*.32,f,.14])}function c(p,x,v,m,g=!1,u=!1){let y=wt(...p),f=wt(...x),_=f.clone().sub(y),M=_.length();if(M<1e-4)return;let b=y.lerp(f,.5),S=new _i().setFromUnitVectors(m0,_.normalize()),E=u?p0:g0("beam",()=>new ad(1,1,1,6));n(E,b.x,b.y,b.z,v,M,v,m,S,g)}function h(p,x,v,m,g,u,y,f,_,M=0){let b=Math.sin(M),S=Math.cos(M);function E(C,R,A){return[[-C,-R],[C,-R],[C,R],[-C,R]].map(([L,U])=>[p+.5*(L*S+U*b),A,v+.5*(U*S-L*b)])}let w=E(m,u,x),T=E(y,f,x+g);for(let C=0;C<4;C++){let R=(C+1)%4;a([w[R],w[C],T[C],T[R]],_)}a(T.slice().reverse(),_)}function d(p=!0){for(let x=0;x<2;x++){if(!t[x].length)continue;let v=new er;v.setAttribute("position",new Ht(t[x],3)),v.setAttribute("color",new Ht(r[x],3)),v.computeVertexNormals();let m=new Ft(v,x?Md:ds);m.castShadow=p&&x===0,m.receiveShadow=x===0,e.add(m),t[x].length=r[x].length=0}}return{block:s,drum:o,beam:c,roof:h,stone:l,tri:a,geom:n,flush:d}}function et(e,t=0,r=0,i=0){let n=new Za;return e.add(n),n.position.set(t,r,i),n}var _d=new Map;function rc(e,t,r=1,i=!1){let n=cr(t).model,a=et(e),s=et(a),o=.00558;if(!_d.has(n)){let x=Array.from({length:6},()=>({p:[],colors:[],origin:null}));for(let v of Ql(n).faces){if(v.center[1]<-78)continue;let m=v.bone?.[3]||(v.center[1]<-36?v.center[0]<0?4:5:0),g=x[m];g.origin||(g.origin=v.bone?.slice(0,3)||(m>=4?[m===4?-23:23,-27,0]:[0,0,0]));let u=new We().setRGB(...v.rgb.map(y=>y/255),or).multiplyScalar(1.2);for(let y=2;y<v.vertices.length;y++)for(let f of[v.vertices[0],v.vertices[y-1],v.vertices[y]])g.p.push(...f.map((_,M)=>(_-g.origin[M])*o)),g.colors.push(u.r,u.g,u.b)}_d.set(n,x.map(v=>{let m=new er;return m.setAttribute("position",new Ht(v.p,3)),m.setAttribute("color",new Ht(v.colors,3)),m.computeVertexNormals(),m.userData.player=!0,{g:m,origin:(v.origin||[0,0,0]).map(g=>g*o)}}))}let l=ds.clone(),c={value:1},h={value:i?1:0},d=new Tt(0,1,0,0);l.userData.keyLight=d,l.onBeforeCompile=x=>{ds.onBeforeCompile(x),x.uniforms.matte=c,x.uniforms.harbourRim=h,x.uniforms.pawnLight={value:d},x.fragmentShader=`uniform vec4 pawnLight; uniform float harbourRim;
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
      #include <dithering_fragment>`)};let p=_d.get(n).map(({g:x,origin:v})=>{let m=new Ft(x,l);return m.position.set(...v),m.position.y+=.432,m.castShadow=m.receiveShadow=!0,s.add(m),m});return a.scale.setScalar(r),l.userData.matte=c,{root:a,body:s,fade:x=>{c.value=x},head:p[1],left:p[2],right:p[3],footA:p[4],footB:p[5]}}function bd(e=!1){let t=new Uint8Array(65536),r=e?[[0,1],[.48,.84],[.86,.26],[1,0]]:[[0,1],[.13,.76],[.38,.21],[.74,.043],[1,0]];for(let n=0;n<128;n++)for(let a=0;a<128;a++){let s=Math.min(1,Math.hypot(a-63.5,n-63.5)/64),o=(a+128*n)*4,l=Math.max(1,r.findIndex(d=>d[0]>=s)),c=r[l-1],h=r[l];t[o]=t[o+1]=t[o+2]=255,t[o+3]=Math.round(255*bt(c[1],h[1],(s-c[0])/(h[0]-c[0])))}let i=new Fm(t,128,128);return i.magFilter=i.minFilter=ai,i.needsUpdate=!0,i}var hs,yd,x0=new bi;function Vt(e,t,r,i,n,a,s=.6){hs||(hs=bd());let o=new Nm(new id({map:hs,color:a,transparent:!0,blending:Di,depthWrite:!1,opacity:s,fog:!1}));return o.position.set(t,r,i),o.scale.set(n,n,1),e.add(o),o}function rr(e,t,r,i,n,a,s,o=.54,l=!1){hs||(hs=bd()),yd||(yd=bd(!0));let c=new dn({map:l?yd:hs,color:s,transparent:!0,blending:l?Pi:Di,depthWrite:!1,opacity:o}),h=new Ft(x0,c);return h.rotation.x=-Ct/2,h.scale.set(n,a,1),h.position.set(t,r,i),e.add(h),h}function $n(e,t,r,i,n,a=.6,s=16761968,o=!0,l=!1){let c=a;o&&(t.drum(r,i,n,.18*c,.18*c,3747640,6,.13*c),t.drum(r,i+.16*c,n,.064*c,1.16*c,4665913,6),i+=c*1.27),t.block(r,i,n,c*.3,.09*c,c*.3,4992032),t.block(r,i+.09*c,n,c*.22,.36*c,c*.22,s,0,!0);for(let d of[-1,1])t.block(r+.12*c*d,i+.04*c,n+.09*c,.025*c,.41*c,.03*c,6829354);return t.roof(r,i+.45*c,n,.39*c,.18*c,.39*c,.09*c,.09*c,11037490),t.drum(r,i+.59*c,n,.031*c,.09*c,16760158,6),Vt(e,r,i+(l?.27:.24)*c,n+(l?0:.14*c),2.3*c,s,.84)}function fs(e,t,r,i,n=-.63,a=-11,s=!1,o=!1){let l=o,c=l?125:70,h=new bi(110,c,8,14);h.rotateX(-Ct*.5);let d={time:{value:0},storm:{value:s?1:0},deep:{value:l?1:0},poolMoon:{value:new Tt},flash:{value:0},dark:{value:new We(t)},foam:{value:new We(r)},spec:{value:new We(i)}},p=new xr({transparent:!0,depthWrite:!0,uniforms:d,vertexShader:`
    varying vec3 pt;
    void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}
  `,fragmentShader:`
    varying vec3 pt;uniform float time,storm,flash,deep;uniform vec3 dark,foam,spec;
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    ${t0}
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
  `}),x=new Ft(h,p);return x.position.set(0,n,l?-4.2:a+35),x.renderOrder=-1,e.add(x),(v,m=0,g=null)=>{d.time.value=v,d.flash.value=m;let u=l&&g?e0(g.eye,g.w,g.h,g.header,n,g.shot):null;d.poolMoon.value.set(u?.x||0,u?.z||0,u?.r||1,u?.energy||0)}}function yo(e,t,r,i,n,a=.9,s=.42,o=1){let l=new bi(a,s,9,3);l.translate(a*.5,-s*.5,0);let c=new Ft(l,new fo({color:n,side:lr}));e.add(c),c.position.set(t,r,i),c.scale.x=o;let h=l.attributes.position,d=h.array.slice();return p=>{for(let x=0;x<h.count;x++){let v=d[x*3],m=v/a;h.setY(x,d[x*3+1]+m*.063*Math.sin(4*m+p*1.85)),h.setZ(x,.128*m*Math.cos(6*m+p*2.32+v+i))}h.needsUpdate=!0}}function ps(e,t,r,i,n,a,s,o,l=15){for(let c=0;c<l;c++){let h=c*Ct/l,d=(c+1)*Ct/l,p=(g,u,y)=>[t+Math.cos(g)*u,r+Math.sin(g)*u,i+y*s/2],x=p(d,n+a,1),v=p(h,n+a,1),m=Dt(o,.84+c*17%5*.047);e.tri([p(h,n,1),v,x,p(d,n,1)],m),e.tri([p(h,n,-1),p(h,n,1),p(d,n,1),p(d,n,-1)],m),e.tri([v,p(h,n+a,-1),p(d,n+a,-1),x],m)}}function ms(e){e.traverse(t=>{!t.isMesh&&!t.isSprite&&!t.isLineSegments||(!t.isSprite&&t.geometry!==x0&&!t.geometry.userData.player&&t.geometry.dispose(),t.material!==ds&&t.material!==Md&&t.material.dispose())}),e.removeFromParent()}function Sd(){let e=null;return function(r,i,n,a,s,o){if(i&&n){(!e||e.target!==n||e.exit!=null)&&(e={target:n,start:r,power:0});let l=r-e.start,c=s?1.92:3.03,h=s?.11:.34,d=a?1:ze((l-h)/.47),p=a?1:ze((l-h*.45)/.38)*(1-ze((l-c)/.73));e.power=p,e.front=d,e.height=o}else e&&(e.exit==null&&(e.exit=r,e.strength=e.power),e.power=e.strength*(1-ze((r-e.exit)/.31)),e.power<.001&&(e=null));return!e||e.power<=0?null:{point:e.target,power:e.power,front:e.front,fixed:s,height:e.height}}}var _0=`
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
`;function jM(e,t,r,i){let n=t.point.clone().project(e),a=t.point.clone().add(wt(0,t.height||2.15,0)).project(e),s=(n.x+1)*r/2,o=(1-n.y)*i/2,l=(a.x-n.x)*r*.5,c=Math.max(8,(a.y-n.y)*i*.5),h=Math.max(6,c*.54),d=t.fixed?Math.max(0,o-h*3.8):0,p=d+(o-d)*t.front;return{x:s,y:o,r:h,origin:d,height:p,topX:s+l*(o-d)/c,frontX:s+l*(o-p)/c,midX:s+l*.5,midY:o-c*.5}}function y0(e,t,r,i,n,a){if(!r?.power)return;let{x:s,y:o,r:l,origin:c,height:h,topX:d,frontX:p,midX:x,midY:v}=jM(t,r,i,n),m=r.power;e.save(),e.setTransform(1,0,0,1,0,0),e.scale(1,1.22);let g=e.createRadialGradient(x,v/1.22,l*.31,x,v/1.22,l*1.43);g.addColorStop(0,"rgba(20,22,37,0)"),g.addColorStop(.5,"rgba(20,22,37,.09)"),g.addColorStop(1,"rgba(3,8,24,.69)"),e.globalAlpha=m,e.fillStyle=g,e.fillRect(0,0,i,n/1.22),e.setTransform(1,0,0,1,0,0),a?.();let u=e.createLinearGradient(0,c,0,Math.max(c+1,h));u.addColorStop(0,r.fixed?"rgba(255,242,201,0)":"rgba(255,242,201,.43)"),r.fixed&&u.addColorStop(.42,"rgba(255,242,201,.17)"),u.addColorStop(1,"rgba(255,224,159,.024)"),e.globalAlpha=m,e.fillStyle=u,e.beginPath();let y=(.17+.73*r.front)*l;e.moveTo(d-.17*l,c),e.lineTo(d+.17*l,c),e.lineTo(p+y,h),e.lineTo(p-y,h),e.closePath(),e.fill(),e.globalAlpha=m*(r.fixed?1:r.front),e.beginPath(),e.ellipse(s,o,l,.31*l,0,0,2*Math.PI),e.fillStyle="rgba(255,221,142,.31)",e.fill(),e.restore()}function b0(e){let t=new Ol(2,2,cn),r=new un(2,2,{depthTexture:t,depthBuffer:!0});r.texture.colorSpace=or;let i=new ns,n=new Hn(-1,1,1,-1,0,1),a={shaft:{value:new Tt},worldFromClip:{value:new kt},fixedSpot:{value:0},groundY:{value:0},depthTerms:{value:new Tt},tex:{value:r.texture},depth:{value:t},metre:{value:new st(.05,.05)},flash:{value:0},shade:{value:0},phase:{value:0},focusAmount:{value:0},sun:{value:new st(.78,.9)}},s=new xr({depthWrite:!1,depthTest:!1,uniforms:a,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tex,depth;uniform vec4 depthTerms;varying vec2 v;uniform vec2 metre,sun;uniform float shade,phase,focusAmount,flash;
    ${_0}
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
    }`}),o=new Ft(new bi(2,2),s);o.frustumCulled=!1,i.add(o);function l(c,h,d,p,x,v,m=0){a.flash.value=m,a.focusAmount.value=v||0,x?(a.fixedSpot.value=x.fixed?1:0,a.groundY.value=x.point.y,a.worldFromClip.value.multiplyMatrices(h.matrixWorld,h.projectionMatrixInverse),a.shaft.value.set(x.point.x,x.point.z,x.power,x.front)):a.shaft.value.set(0,0,0,0);let g=e.domElement;(g.width!==r.width||g.height!==r.height)&&r.setSize(g.width,g.height);let u=h.projectionMatrix.elements;a.depthTerms.value.set(u[10],u[14],u[11],u[15]),a.metre.value.set(h.zoom/(h.right-h.left),h.zoom/(h.top-h.bottom)),a.shade.value=d,a.phase.value=p,a.sun.value.set(d===0?.26:.65,.86),e.setRenderTarget(r),e.render(c,h),e.setRenderTarget(null),e.render(i,n)}return l.dispose=()=>{r.dispose(),s.dispose(),o.geometry.dispose()},l}var pn=e=>Math.max(0,Math.min(1,e)),wd=Uint8Array.from({length:1025},(e,t)=>Math.round(255*Math.pow(t/1024,1/2.23))),qM=Uint8Array.of(0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21);function XM(e){let{userData:t,opacity:r}=e.material;if(t.atlasFade)return Math.round(64*pn(r));let i=t.matte?.value;if(i<1){for(let n=e;n;n=n.parent)if(n.userData.traveller)return Math.round(64*pn(i))}return 64}function Td(e,t,r){return 255<<24|wd[Math.floor(1024*pn(r))]<<16|wd[Math.floor(1024*pn(t))]<<8|wd[Math.floor(1024*pn(e))]}var ZM=[["#232542","#ce8a74","#234655"],["#071d36","#24696e","#052e42"],["#050b1c","#15304f","#193955"]];function M0(e){let t=e.getContext("2d",{alpha:!1,willReadFrequently:!0}),r,i,n,a,s,o,l,c,h,d=new kt,p=new kt,x=new ho,v=new mt,m=new X,g=new X,u=new X,y=1,f,_,M={domElement:e,shadowMap:{},setClearColor(){},setPixelRatio(I){y=I},setSize(I,O){let V=Math.min(y,847/Math.max(I,O),Math.sqrt(34e4/(I*O)));r=Math.max(1,Math.round(I*V)),i=Math.max(1,Math.round(O*V)),e.width!==r&&(e.width=r),e.height!==i&&(e.height=i),n=new Float32Array(r*i),o=new Uint8Array(r*i),f=null}},b=new Float32Array(9),S=[];function E(I,O,V,j=64){let Z=I[0],ve=I[1],de=I[3],G=I[4],ie=I[6],le=I[7],ue=Math.max(0,Math.ceil(Math.min(Z,de,ie))),K=Math.min(r-1,Math.floor(Math.max(Z,de,ie))),te=Math.max(0,Math.ceil(Math.min(ve,G,le))),se=Math.min(i-1,Math.floor(Math.max(ve,G,le)));if(ue>K||te>se)return;let N=de-Z,me=G-ve,Ae=ie-Z,Ve=le-ve,Te=N*Ve-me*Ae;if(Math.abs(Te)<.005)return;let Ce=Ve/Te,pe=-Ae/Te,ye=-me/Te,Ke=N/Te,Ee=I[2],nt=I[5]-Ee,B=I[8]-Ee;for(let D=te;D<=se;D++){let Y=(ue-Z)*Ce+(D-ve)*pe,ee=(ue-Z)*ye+(D-ve)*Ke,oe=D*r+ue;if(j===64){for(let ae=ue;ae<=K;ae++,Y+=Ce,ee+=ye,oe++){if(Y<-2e-4||ee<-2e-4||Y+ee>1.0002)continue;let be=Ee+Y*nt+ee*B;be>n[oe]||be<-1||(n[oe]=be,a[oe]=O,o[oe]=V)}continue}for(let ae=ue;ae<=K;ae++,Y+=Ce,ee+=ye,oe++){if(qM[(D&7)*8+(ae&7)]>=j||Y<-2e-4||ee<-2e-4||Y+ee>1.0002)continue;let be=Ee+Y*nt+ee*B;be>n[oe]||be<-1||(n[oe]=be,a[oe]=O,o[oe]=V)}}}function w(I,O){let V=I.material,j=I.geometry,Z=V.uniforms;if(!V.visible||V.opacity===0||I.isSprite||Z?.slope||Z?.power||V.map||I.frustumCulled&&!x.intersectsObject(I))return;let ve=Z?.foam;ve&&(l=Z?.poolMoon?.value,c=Z.solar?.value);let de=j.attributes.position.array,G=j.attributes.normal?.array,ie=j.attributes.color?.array,le=I.userData.beamBlocker||j.userData.player;if(!ie&&!ve&&!(le&&V.color))return;let ue=ve?64:XM(I);if(!ue)return;let K=v.getNormalMatrix(I.matrixWorld).elements,te=p.multiplyMatrices(d,I.matrixWorld).elements,se=j.index?.array,N=Math.min(j.drawRange.count,se?se.length:de.length/3),me=V.isMeshBasicMaterial;for(let Ae=0;Ae<N;Ae+=3){let Ve=se?se[Ae]*3:Ae*3,Te=!0;for(let je=0;je<3;je++){let xe=se?se[Ae+je]*3:Ve+je*3,Se=de[xe],Ue=de[xe+1],$e=de[xe+2],Re=Se*te[3]+Ue*te[7]+$e*te[11]+te[15];if(Re<.015){Te=!1;break}b[je*3]=(1+(te[0]*Se+te[4]*Ue+te[8]*$e+te[12])/Re)*r*.5,b[je*3+1]=(1-(te[1]*Se+te[5]*Ue+te[9]*$e+te[13])/Re)*i*.5,b[je*3+2]=(te[2]*Se+te[6]*Ue+te[10]*$e+te[14])/Re}if(!Te)continue;if(ve){E(b,O===0?4285026585:O===1?4283646227:4282855964,1);continue}if(b[0]<0&&b[3]<0&&b[6]<0||b[0]>r&&b[3]>r&&b[6]>r)continue;let Ce=G[Ve],pe=G[Ve+1],ye=G[Ve+2],Ke=Ce*K[0]+pe*K[3]+ye*K[6],Ee=Ce*K[1]+pe*K[4]+ye*K[7],nt=Ce*K[2]+pe*K[5]+ye*K[8],B=h,D=me?1:.485+.49*Math.max(0,(B?B.x*Ke+B.y*Ee+B.z*nt:-.55*Ke+.77*Ee+.31*nt)/Math.max(1e-4,Math.hypot(Ke,Ee,nt))),Y=V.color,ee=ie?ie[Ve]:Y.r,oe=ie?ie[Ve+1]:Y.g,ae=ie?ie[Ve+2]:Y.b,be=V.userData?.keyLight,Me=be?.w?be.w*Math.max(0,(be.x*Ke+be.y*Ee+be.z*nt)/Math.max(1e-4,Math.hypot(Ke,Ee,nt))):0,Ge=be?.w?.026*be.w*(1-pn((ee+oe+ae)*.88)):0;E(b,Td(ee*D+.01+Me*(.084+ee*.53)+Ge,oe*D+.012+Me*(.058+oe*.37)+Ge*.695,ae*D+.026+Me*(.026+ae*.16)+Ge*.31),le?2:0,ue)}}function T(I,O,V,j){let Z=j.color.getHex(),ve=pn(j.opacity*.72),de=1-(Z>>16)/255,G=1-(Z>>8&255)/255,ie=1-(Z&255)/255,le=Math.max(0,Math.floor(I-V)),ue=Math.min(r,Math.ceil(I+V)),K=V*.54,te=Math.min(i,Math.ceil(O+K));for(let se=Math.max(0,Math.floor(O-K));se<te;se++){let N=(se+.5-O)/K;for(let me=le,Ae=se*r+me;me<ue;me++,Ae++){if(o[Ae]!==1)continue;let Ve=(me+.5-I)/V,Te=Math.sqrt(Ve*Ve+N*N);if(Te>=1)continue;let Ce=ve*(Te<.34?1-2*Te/(3*.34):(1-Te)/(3*.66)),pe=a[Ae];a[Ae]=4278190080|Math.round((pe&255)*(1-de*Ce))|Math.round((pe>>8&255)*(1-G*Ce))<<8|Math.round((pe>>16&255)*(1-ie*Ce))<<16}}}function C(I,O){if(!I.isSprite&&!I.material?.map||(I.getWorldPosition(u),g.copy(u).project(O),Math.abs(g.x)>1.05||Math.abs(g.y)>1.05||g.z>1||g.z<-1))return;let V=(g.x+1)*r/2,j=(1-g.y)*i/2,Z=I.material.opacity;if(Z<.016||I.isSprite&&g.z>n[Math.floor(j)*r+Math.floor(V)]+.009)return;let ve=u.clone().add(m).project(O),G=Math.hypot(ve.x-g.x,(ve.y-g.y)*i/r)*r*.5*I.scale.x*.5;if(G<.3||G>r)return;if(I.userData.waterShadow)return T(V,j,G,I.material);let ie=I.material.blending===Di,le="#"+I.material.color.getHexString();t.save(),t.translate(V,j);let ue=I.userData.deckClip;if(ue){let te=g.set(1,0,0).applyMatrix4(I.matrixWorld).project(O),se=(te.x+1)*r/2-V,N=(1-te.y)*i/2-j,me=g.set(0,1,0).applyMatrix4(I.matrixWorld).project(O),Ae=(me.x+1)*r/2-V,Ve=(1-me.y)*i/2-j;if(Math.abs(se*Ve-N*Ae)<.1){t.restore();return}t.transform(se/(2*G),N/(2*G),Ae/(2*G),Ve/(2*G),0,0),t.beginPath(),t.rect(ue.left*2*G,ue.low*2*G,(ue.right-ue.left)*2*G,(ue.high-ue.low)*2*G),t.clip()}else t.scale(1,I.isSprite?1:.54);t.globalCompositeOperation=ie?"lighter":"multiply",t.globalAlpha=pn(Z*(ie?.38:.72));let K=t.createRadialGradient(0,0,0,0,0,G);K.addColorStop(0,le),K.addColorStop(.34,le+"55"),K.addColorStop(1,le+"00"),t.fillStyle=K,t.fillRect(-G,-G,G*2,G*2),t.restore()}function R(I,O,V=!1){let j=(se,N)=>{let me=g.set(se,-.54,N).applyMatrix4(d);return{x:(me.x+1)*r/2,y:(1-me.y)*i/2}};if(!O||O.w<.03)return;let Z=j(O.x,O.y),ve=j(O.x+O.z,O.y),de=j(O.x,O.y+O.z/.81),G=ve.x-Z.x,ie=ve.y-Z.y,le=de.x-Z.x,ue=de.y-Z.y,K=G*ue-ie*le;if(Math.abs(K)<1)return;let te=Math.ceil(Math.max(Math.hypot(G,ie),Math.hypot(le,ue))*1.5);for(let se=Math.max(0,Math.floor(Z.y-te));se<Math.min(i,Z.y+te);se++){let N=.093*Math.sin(se*.65+1.65*I);for(let me=Math.max(0,Math.floor(Z.x-te));me<Math.min(r,Z.x+te);me++){let Ae=se*r+me;if(o[Ae]!==1)continue;let Ve=me-Z.x,Te=se-Z.y,Ce=(Ve*ue-Te*le)/K+N,pe=(Te*G-Ve*ie)/K;if(Ce*Ce+pe*pe<1){let ye=(.59+.32*Math.sin(se*1.75+I))*O.w;a[Ae]=V?Td(ye,ye*.92,ye*.72):Td(ye*(.37+N-pe*.092),ye*(.62+.81*N),ye*(.57+.53*N))}}}}function A(I){if(!I.isLineSegments||!I.material.opacity)return;let O=I.geometry.attributes.position,V=p.multiplyMatrices(d,I.matrixWorld).elements,j=O.count<200;t.save(),t.globalAlpha=I.material.opacity*(j?.86:.41),t.strokeStyle=j?"#deebff":"#85aadb",t.lineWidth=j?1.42:.84,t.beginPath();for(let Z=0;Z<O.count;Z+=j?2:4){let ve=de=>{let G=O.getX(de),ie=O.getY(de),le=O.getZ(de),ue=G*V[3]+ie*V[7]+le*V[11]+V[15];if(ue<=0)return!1;let K=(1+(V[0]*G+V[4]*ie+V[8]*le+V[12])/ue)*r*.5,te=(1-(V[1]*G+V[5]*ie+V[9]*le+V[13])/ue)*i*.5;if(de===Z){if(K<0||te<0||K>=r||te>=i||(G*V[2]+ie*V[6]+le*V[10]+V[14])/ue>n[Math.floor(te)*r+Math.floor(K)])return!1;t.moveTo(K,te)}else t.lineTo(K,te);return!0};ve(Z)&&ve(Z+1)}t.stroke(),t.restore()}function L(I){if(!I.userData.harbour)return;let{radii:O,power:V,fadeStart:j}=I.material.uniforms;if(V.value<.001)return;let Z=(Ae,Ve)=>{let Te=g.set(0,Ae,0).applyMatrix4(I.matrixWorld),Ce=Te.clone().applyMatrix4(d),pe=Te.addScaledVector(m,Ve).applyMatrix4(d);return{x:(1+Ce.x)*r*.5,y:(1-Ce.y)*i*.5,r:Math.max(1,Math.abs(pe.x-Ce.x)*r*.5)}},ve=g.setFromMatrixColumn(I.matrixWorld,0).length(),de=Z(.5,O.value.x*ve),G=Z(-.5,O.value.y*ve),ie=G.x-de.x,le=G.y-de.y,ue=Math.hypot(ie,le);if(ue<2)return;let K=-le/ue,te=ie/ue,se=8,N=t.createLinearGradient(de.x,de.y,G.x,G.y),me=j.value;for(let Ae of[0,.25,.5,.75,me,(me+1)*.5,1]){let Ve=V.value*(.44+.56*(1-Ae)*(1-Ae))*(Ae<=me?1:Ae===1?0:.5);N.addColorStop(Ae,"rgba(255,222,160,"+(1-Math.pow(1-pn(Ve),1/se))+")")}t.save(),t.globalAlpha=1,t.globalCompositeOperation="source-over",t.fillStyle=N;for(let Ae=0;Ae<se;Ae++){let Ve=.5+.5*((Ae+.5)/se),Te=K*Ve,Ce=te*Ve;t.beginPath(),t.moveTo(de.x+Te*de.r,de.y+Ce*de.r),t.lineTo(G.x+Te*G.r,G.y+Ce*G.r),t.lineTo(G.x-Te*G.r,G.y-Ce*G.r),t.lineTo(de.x-Te*de.r,de.y-Ce*de.r),t.closePath(),t.fill()}t.restore()}function U(){let I=o.indexOf(2);if(!(I<0)){for(t.beginPath(),t.rect(0,0,r,i);I>=0;){let O=Math.floor(I/r),V=I+1;for(;V<(O+1)*r&&o[V]===2;)V++;t.rect(V-O*r,O,I-V,1),I=o.indexOf(2,V)}t.clip()}}function P(I,O,V,j,Z,ve,de=0){if(!f||_!==V){let G=t.createLinearGradient(0,0,0,i);ZM[V].forEach((ie,le)=>G.addColorStop(le*.445,ie)),t.fillStyle=G,t.fillRect(0,0,r,i),s=t.getImageData(0,0,r,i),a=new Uint32Array(s.data.buffer),f=a.slice(),_=V}a.set(f),n.fill(2),o.fill(0),I.updateMatrixWorld(!0),c=l=null,h=I.getObjectByProperty("isDirectionalLight",!0)?.position.clone().normalize(),d.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),x.setFromProjectionMatrix(d),m.setFromMatrixColumn(O.matrixWorld,0).normalize(),S.length=0,I.traverseVisible(G=>{G.userData.waterShadow?S.push(G):G.isMesh&&w(G,V)});for(let G=1;G<i;G+=2){let ie=1.7*j+G*.411;for(let le=Math.abs(Math.floor(Math.sin(ie)*34));le<r;le+=61){let ue=G*r+le;o[ue]===1&&(a[ue]=4287788368),o[ue+1]===1&&(a[ue+1]=4287788368)}}V===1&&R(j,l),c&&R(j,c,!0);for(let G of S)C(G,O);t.putImageData(s,0,0),t.save(),U(),I.traverseVisible(G=>{(G.isMesh||G.isSprite)&&!G.userData.waterShadow&&C(G,O)}),V===2&&(I.traverseVisible(A),de>0&&(t.fillStyle="rgba(115,167,245,"+de*.29+")",t.fillRect(0,0,r,i))),t.restore(),(V===2||c)&&I.traverseVisible(L),y0(t,O,Z,r,i,U)}function z(...I){t.save();try{t.setTransform(1,0,0,1,0,0),P(...I)}finally{t.restore()}}return[M,z]}function da(e,t=""){if(!e?.seats||e.phase==="settlement")return[];let r=e.seats,i=e.duel,n=[];for(let a=0;a<r.length;a++){let s=r[a];if(s.out||!s.id)continue;let o=i?.from===s.id,l=o?i.to:s.markId;if(!l||l===s.id)continue;let c=r.findIndex(x=>x.id===l&&!x.out);if(c<0)continue;let h=t===s.id,d=t===l,p=o?ic(a+1,c+1):a+1+" 号指向 "+(c+1)+" 号";n.push({from:a+1,to:c+1,live:o,mine:h,incoming:d,label:p,priority:o?0:h?1:d?2:s.id===e.actorId?3:4})}return n.sort((a,s)=>a.priority-s.priority||a.from-s.from)}var bo=e=>"向 "+e+" 号开枪",ic=(e,t)=>e+" 号"+bo(t);function S0(e,t,r,i){if(!["take","aim","fire"].includes(r)||!e?.seats)return null;let n=e.seats.findIndex(h=>h.id===t&&!h.out)+1,a=e.seats.findIndex(h=>h.id===i&&!h.out)+1;if(!n||!a||n===a)return null;let s=da(e,t).find(h=>h.mine)?.to||0,o=s===a,l=r==="fire",c=l?"开枪":r==="take"?"拿牌并指向":o?"保持指向":"改指";return{from:n,to:a,before:s,verb:c,caption:l?"开枪目标":r==="take"?"即将指向":o?"保持原指向":"即将改指",confirm:l?bo(a):c+" "+a+" 号",text:n+" 号 → "+a+" 号"}}function nc(e){return!Array.isArray(e)||e.length!==3||!e.every(t=>["loyal","crooked","chief","boss"].includes(t))?"":e.includes("boss")?e.includes("chief")?"":"blocked":e.includes("chief")||e.filter(t=>t==="loyal").length>=2?"clear":"blocked"}var w0=["avalon","undercover","cipher"];function YM(e,t){let r=t?3.78:5.25,i=t?3.38:5.84,n=t?2.34:3.46,a=[{x:-r,z:-2.39},{x:r,z:-2.42}],s=(h,d)=>[{x:-h,z:d+.05},{x:h,z:d+.17}],o=(h,d,p=.4)=>[{x:-h,z:d+.08},{x:0,z:d+p},{x:h,z:d+.05}],l=t?8.13:7.39;return{5:[...o(i*.83,1.86,1.26),...s(n,l-.45)],6:[...a,...s(i*.81,2.39),...s(n,l-.48)],7:[...a,...o(i,2.52,-1.21),...s(n,l-.34)],8:[...a,...o(i,1.44,.49),...o(i*.82,l-.42,.58)],9:[...a,...s(n,1.02),...o(i,4.15,.13),...s(n,l)],10:[...a,...o(i,1.25,.39),...s(t?1.78:2.93,4.39),...o(i,l,.33)]}[e]}function KM(e,t,r){let i=Math.ceil(e/2),n=e-i;return Array.from({length:e},(a,s)=>{let o=s<i?-1:1,l=s<i?s:e-1-s,c=o<0?i:n,h=c===1?3:c===2?[-.04,5.22][l]:c===3?[-.87,2.94,6.63][l]:[-1.66,1.29,4.35,7.28][l];return{x:o*((t?r===1?2.36:2.85:r===1?3.64:4.63)+(r===1?l%2?.28:-.25:-.24*Math.sin(l*2.12))),z:h*(t?1.128:1.037),side:o}})}function T0(e,t,r){return e===0?YM(t,r):KM(t,r,e)}function E0(e,t){let r=e>=4?t?1.24:1.57:t?1.5:1.65;return Array.from({length:e},(i,n)=>{let a=n-(e-1)*.5;return{x:a*r,z:-2.55+Math.abs(a)*(e>=4?.21:.12)}})}var A0=(e,t)=>(e.z<0?2:1)*e.x-(t.z<0?2:1)*t.x,Ed=e=>e<0?.165+Math.min(3.4,-e)*.074:.154,C0=(e,t,r)=>r?t>8?.89:.965:e===0?1.12:1.019;function R0(e,t){let r=t<670,i=e/t<.815;return e/t>=.815&&e/t<1.22?Math.min(e/18,t/19.85):Math.min(e/(i?10.15:19.8),t/(i?r?25.3:23.35:r?21.3:20.1))}function ac(e,t=""){let r=e.game,i=e.settings.gameType,n=w0.indexOf(i),a=r?e.players.length:e.capacity,s=b=>b?e.players.findIndex(S=>S.id===b):-1,o=r?.phase||"waiting",l=b=>r?.seats?.[b],c=o==="speech"||o==="speaking"||o==="discussion",h=c?(r.spokenNumbers||r.speechNumbers||[]).map(b=>b-1):[],d=n===0&&["speech","vote","vote_result","mission","mission_result"].includes(o)?(r.selectedIds||[]).map(s).filter(b=>b>=0):[],p=o==="round_result"||o==="settlement",v=(n===1&&r?r.eliminated||[]:[]).filter(b=>b.alignment==="undercover").map(b=>s(b.playerId)),m=r?c?s(r.currentSpeakerId):n===2&&o!=="brief"?s(r.keeperId||r.actorId):n===0&&o==="select"?s(r.captainId):-1:-1,g=!r&&e.players.some(b=>b.id===t&&b.isHost),u=h.slice(),y=Array.from({length:a},(b,S)=>{let E=e.players[S],w=l(S);if(!E)return{name:"空位",avatar:-1,tag:"",out:!1};let T=!!w?.out||!!r?.aliveIds&&!r.aliveIds.includes(E.id);(r?o==="brief"&&w?.locked:E.ready)&&u.push(S);let R=E.disconnected?"离线":r?T?"出局":E.id===r.captainId&&o!=="assassination"?"队长":w?.wounded?"受伤":r.nextId===E.id?"下位":o==="vote"&&r.ballot>1&&r.eligibleVoteIds?.includes(E.id)?"候选":"":E.isHost?"房主":E.bot?"桌友":E.ready?"就绪":"",A=w&&o!=="settlement"?w.face.map(L=>({chief:"探",boss:"主",loyal:"忠",crooked:"变"})[L]||""):[];return{name:E.nickname,avatar:xo(E.avatar)?E.avatar:0,tag:R,out:T,me:E.id===t,remove:!!(g&&E.bot),face:A.some(Boolean)?A:[],confirmed:A.length?nc(w.face):""}}),f=da(r).map(b=>({from:b.from-1,to:b.to-1})).sort((b,S)=>b.from-S.from),_=n===2&&r?.events?.[r.events.length-1],M=n===1&&p&&!r.lastVote?.tied?s(r.lastVote?.eliminatedId):-1;return{id:n,n:a,phase:o,round:r?.round||0,seq:r?.phaseSeq||0,ordered:e.settings.speechMode==="ordered"||!e.settings.speechMode&&n===1,seats:y,team:d,done:u,caught:v,focus:m,route:f,result:M,verdict:M>=0?v.includes(M)?"caught":"miss":o==="mission_result"?r.lastMission?.success?"win":"lose":"",departure:n===0&&(o==="mission"||o==="mission_result"||o==="vote_result"&&r.lastVote?.approved===!0),action:_?{no:_.number,kind:_.code,by:s(_.by)}:null,duel:o==="duel"?[s(r.duel.from),s(r.duel.to)]:null,total:r?.missionSubmittedCount&&o==="mission"?r.missionSubmittedCount:o==="vote"&&r.voteSubmittedCount||0}}function L0(e,t,r=0){let i=Array.from({length:t},(n,a)=>({id:String(a+1),nickname:a?"桌友":"本人",avatar:a?(r+a)%10:r}));return ac({capacity:t,settings:{gameType:e},players:i})}function I0(e,t,r){return["team","vote","target"].includes(r)?(t?.players||[]).map(i=>e.players.findIndex(n=>n.id===i)).filter(i=>i>=0):[]}function sc(e){return e.verdict?e.verdict:e.departure?"ready":["speech","speaking","discussion"].includes(e.phase)?"speak":e.phase==="vote"?"ballot":e.duel?"armed":e.phase}var JM=["#ffd579","#91f0d9","#ffb180"],gs=(e,t,r)=>Math.max(t,Math.min(r,e));function D0(e,t,r){let i=null,n=1/0;for(let a of e){if(!a||!a.visible)continue;if(t>=a.left-2&&t<=a.right+2&&r>=a.top-3&&r<=a.bottom+3)return{index:a.i,label:!0};if(t<a.x||r<a.y||t>a.x+a.w||r>a.y+a.h)continue;let s=Math.abs((t-a.cx)/(a.w/2))+Math.abs((r-a.cy)/(a.h/2));s<n&&(n=s,i={index:a.i,label:!1})}return i}function P0(e,t,r,i,n,a){e.beginPath(),e.moveTo(t+a,r),e.lineTo(t+i-a,r),e.quadraticCurveTo(t+i,r,t+i,r+a),e.lineTo(t+i,r+n-a),e.quadraticCurveTo(t+i,r+n,t+i-a,r+n),e.lineTo(t+a,r+n),e.quadraticCurveTo(t,r+n,t,r+n-a),e.lineTo(t,r+a),e.quadraticCurveTo(t,r,t+a,r),e.closePath()}function U0(){let e=new Map;function t(n,a,s){let o=s+"-"+a;return e.has(o)||(e.size>280&&e.clear(),e.set(o,Math.ceil(n.measureText(a).width))),e.get(o)}function r(n,a,s,o,l,c){let{w:h,h:d,bottom:p,head:x,scale:v,zoom:m,narrow:g,id:u}=c,{foot:y,tip:f,down:_,alpha:M,close:b,hidden:S,compact:E,walk:w}=l,T=s.seats[a],C=T.avatar<0,R=gs(y.y-f.y,20,d*.6),A=p-x<315||g&&(d<700&&s.n>=7||h<368),L=b?14:A?10.5:g?11.6:h<700?11.5:13,U=Math.round(L*1.81),P=u?Math.sign(y.x-h/2):0,z=C?"":T.out?"出局":T.tag,I=!!T.face?.length,O=z==="桌友"?"":z,V=E&&!b?Math.max(25,v*1.15):A?Math.min(h*.27,84):g?Math.min(h*.27,104):Math.min(h*.16,120),j=E&&v<44&&!b,Z=j?"":Array.from(T.name||"").slice(0,g?3:5).join(""),ve=String(a+1),de=o.done||o.picked,G=j?"":T.remove?"×":[T.me?"我":"",O].filter(Boolean).join("·"),ie=j||T.remove?"":de?"✓":o.eligible?"○":"",le=ie?Math.ceil(L+3):0;n.font="bold "+L+"px sans-serif";let ue=Math.max(42,Math.min(R*.83,106)),K=t(n,ve,L)+t(n,G,L)+14+(G?4:0)+le;for(;Z&&t(n,Z,L)+K>V;)Z=Array.from(Z).slice(0,-1).join("");T.me&&O&&Z.length===1&&T.name.length>1&&(Z="");let te=Math.max(25,K+t(n,Z,L)-(Z?0:4)),se=gs(R*.48,15,h*.3)+4,N=y.x+P*(se+te*.5),me=N>te/2+3&&N+te/2<h-3,Ae=P&&!b&&m<.28&&me&&(A||!g||_||s.route.length||I||s.n>=7),Ve=I?10:0,Te=te/2,Ce=C?y.y-R*.43:y.y+3;Ae?Ce=y.y-R*.41-U/2:_&&f.y>x+U+Ve+8&&(Ce=f.y-U-Ve-5);let pe=(Ae?N:y.x)-Te,ye=Math.round(gs(Ce,x+1,p-U-Ve-2)),Ke=Math.round(gs(pe,2,h-te-2)),Ee=M>.04&&!S&&!w&&f.y>x-9&&y.y<p+1&&y.x>8&&y.x<h-8&&(!b||Math.abs(pe-Ke)<4);return{i:a,visible:Ee,left:Ke,right:Ke+te,top:ye,bottom:ye+U+Ve,width:te,height:U,x:y.x-ue*.5,y:f.y-4,w:ue,h:R+8,cx:y.x,cy:y.y-R*.5,size:L,number:ve,nick:Z,suffix:G,symbol:ie,actionWidth:le,minWidth:Math.max(25,K-4),seat:T,mark:o,alpha:M,empty:C,files:I,accent:JM[u]}}function i(n,a,s){if(!a.visible)return;let{left:o,top:l,width:c,height:h,mark:d,seat:p,size:x,accent:v}=a;n.save(),n.globalAlpha=a.alpha*(d.dim?.78:1)*(d.focus?1:1-.64*s),n.font="bold "+x+"px sans-serif",n.textBaseline="middle",n.textAlign="left";let m=(d.picked||d.focus||d.team)&&!p.out,g=d.eligible||!d.dim&&(p.me||d.done||d.candidate||d.team);P0(n,o+.5,l+.5,c-1,h-1,Math.min(7,h*.32)),n.fillStyle=m?v:p.out?"rgba(13,21,36,.82)":"rgba(8,16,32,.93)",n.fill(),n.lineWidth=d.eligible?1.55:g?1.3:.83,n.strokeStyle=m?"#ffeac5":g?v:"rgba(229,211,184,.56)",a.empty&&n.setLineDash([3,2]),n.stroke(),n.setLineDash([]);let u=l+h*.53,y=Math.round(u),f=m?"#171927":p.out?"#bac7d2":"#fffbef",_=m?"#292132":d.done?"#96f1d5":v;if(n.fillStyle=_,n.fillText(a.number,o+5,y),a.nick&&(n.fillStyle=f,n.fillText(a.nick,o+9+t(n,a.number,x),y)),a.suffix&&(n.textAlign="right",n.fillStyle=p.remove||!m&&p.confirmed==="blocked"?"#ffb29b":_,n.fillText(a.suffix,o+c-5-a.actionWidth,y)),a.symbol){let M=o+c-5-x*.5;a.symbol==="✓"?(n.textAlign="center",n.fillStyle=_,n.fillText("✓",M,y)):(n.strokeStyle=v,n.lineWidth=1.3,n.beginPath(),n.arc(M,y,x*.32,0,Math.PI*2),n.stroke())}if(a.files){n.textAlign="center",n.font="bold 9px sans-serif";let M=o+c/2,b=l+h+4;for(let S=0;S<3;S++){let E=p.face[S];n.fillStyle=E==="主"||E==="变"?"#fba88e":E?"#94edd9":"#243345",P0(n,M+(S-1)*14-6,b-5,12,11,2),n.fill(),n.fillStyle=E?"#0b1826":"#a0b6c7",n.fillText(E||"·",M+(S-1)*14,b+.5)}}n.restore()}return{block:r,draw:i}}function k0(e,t,r,i){let n=e.filter(l=>l&&!l.empty),a=[],s=(l,c)=>Math.max(0,Math.min(l.right,c.right)-Math.max(l.left,c.left))*Math.max(0,Math.min(l.bottom,c.bottom)-Math.max(l.top,c.top)),o=n.map(l=>{let c=(l.h-8)*.29+1;return{left:l.cx-c,right:l.cx+c,top:l.y+2,bottom:l.y+l.h-2}});for(let l of e){if(!l||!l.visible)continue;let c=l.bottom-l.top,h=l.cx>t/2?1:-1,d=l.y+l.h-4,p=l.y+4,x=(l.h-8)*.32+3,v,m=1/0,g=Math.max(26,Math.ceil(l.size*(l.symbol?3.2:2.25)));for(let u of[l.width,l.minWidth,Math.min(l.width,g)]){let y=x+u/2,f=[[l.left+l.width/2,l.top],[l.cx,d+3],[l.cx+h*y,l.cy-c/2],[l.cx-h*y,l.cy-c/2],[l.cx,p-c-3],[l.cx+h*y,d-c],[l.cx-h*y,d-c],[l.cx+h*y,p],[l.cx-h*y,p],[l.cx+u*.28,d+3],[l.cx-u*.28,d+3]];for(let[_,M]of f){let b=gs(Math.round(_-u*.5),2,t-u-2),S=gs(Math.round(M),Math.ceil(r+1),Math.floor(i-c-2)),E={left:b,top:S,right:b+u,bottom:S+c,width:u},w=0;for(let T of o)w+=s(E,T)*3;for(let T of a)w+=s(E,T)*2;if(w<m&&(v=E,m=w),!m)break}if(!m)break}v.width<l.width&&(l.nick="",v.width<l.minWidth&&(l.suffix="")),Object.assign(l,v),a.push({left:l.left-2,right:l.right+2,top:l.top-2,bottom:l.bottom+2})}}function Ad(e,t=!1){if(t&&(e*=1.45),e<0||e>=1.39)return null;let r=ze(e/.296)*(1-ze((e-.924)/.466)),i=ze((e-.101)/.307)*(1-ze((e-.804)/.391)),n=ze((e-.301)/.59)*Math.PI*(t?2:2.8);return{look:r,arm:i,bend:i*((t?2.1:2.261)+.238*Math.sin(n-.66)),nod:r*(.049*Math.sin((e-.095)*6.4)),turn:i*(.29+.113*Math.cos(n))}}function Cd(e,t,r,i=1){let n=r.arm*i;e.rotation.z=e.rotation.z*(1-n)+t*r.bend*i,e.rotation.y=-t*r.turn*i,e.rotation.x=bt(e.rotation.x,.073,n)}function N0(e,t,r,i){let n=Ad(r-e.hello);if(!n)return;let a=e.root.position,s=t.tx-a.x+t.depth*Math.cos(t.pitch)*Math.sin(t.angle),o=t.ty-a.y-1.13+t.depth*Math.sin(t.pitch),l=t.tz-a.z+t.depth*Math.cos(t.pitch)*Math.cos(t.angle),c=bt(t.angle,Math.atan2(s,l),t.blend),h=bt(t.pitch,Math.atan2(o,Math.hypot(s,l)),t.blend),d=c-e.facing,x=qt(Math.atan2(Math.sin(d),Math.cos(d)),-1.07,1.07)*n.look;if(e.body.rotation.y=x*.31,e.head.rotation.y=e.head.rotation.y*(1-n.look)+x*.69,e.head.rotation.x=bt(e.head.rotation.x,-qt(h*.72,.04,.51),n.look)+n.nod,e.head.rotation.z=.052*n.look,i)return;let v=e.gun||a.x>0?-1:1;Cd(v===1?e.right:e.left,v,n)}function F0(e,t,r,i){let n=!!i&&i[0]===e&&i[1]===t,a=!!i&&i[0]===t&&i[1]===e;return r&&(a||!n&&e>t)?null:{both:r&&!n,weight:i&&!n?.56:1}}function z0(e,t,r,i=!1){let n=t.x-e.x,a=t.y-e.y,s=Math.hypot(n,a);if(s<.25)return null;let o=n/s,l=a/s,c=i?Math.min(3.25,s*.08):Math.min(.95,s*.06),h=i?c:Math.min(r,s*.56),d=p=>({x:e.x+p*o,y:e.y+p*l});return{start:d(c),end:d(s-h),ux:o,uy:l,length:s-c-h,angle:Math.atan2(a,n),mutual:i}}function QM(e,t){let{start:r,ux:i,uy:n,length:a}=e,s=[];for(let{left:c,right:h,top:d,bottom:p}of t){let x=0,v=a;if(Math.abs(i)<1e-6){if(r.x<c||r.x>h)continue}else{let m=(c-r.x)/i,g=(h-r.x)/i;x=Math.max(x,Math.min(m,g)),v=Math.min(v,Math.max(m,g))}if(Math.abs(n)<1e-6){if(r.y<d||r.y>p)continue}else{let m=(d-r.y)/n,g=(p-r.y)/n;x=Math.max(x,Math.min(m,g)),v=Math.min(v,Math.max(m,g))}v>x&&s.push([x,v])}let o=[],l=0;for(let[c,h]of s.sort((d,p)=>d[0]-p[0]))c>l+.25&&o.push([l,c]),l=Math.max(l,h);return l<a-.25&&o.push([l,a]),o}function O0(e,t,r,i,n){if(!t||i<.015)return;let{start:a,length:s,angle:o,mutual:l}=t,c=QM(t,r);if(!c.length)return;e.save(),e.globalAlpha=i,e.translate(a.x,a.y),e.rotate(o),e.lineCap="round",e.lineJoin="round";let h=Math.min(n?4.6:5.85,s*(l?.231:.47)),d=s<38?[2.5,3.3]:n?[4,5]:[6,7];function p(x,v){e.strokeStyle=v,e.lineWidth=x,e.setLineDash(d);for(let[y,f]of c)e.lineDashOffset=y,e.beginPath(),e.moveTo(y,0),e.lineTo(f,0),e.stroke();e.setLineDash([]),e.lineDashOffset=0;let m=(y,f,_)=>{let M=Math.min(h,_*.69);M<.65||(e.beginPath(),e.moveTo(y-f*M*1.2,M*.83),e.lineTo(y,0),e.lineTo(y-f*M*1.2,-M*.83),e.stroke())},[g,u]=c[c.length-1];u===s&&m(s,1,u-g),l&&c[0][0]===0&&m(0,-1,c[0][1])}p(n?3.6:4.2,"rgba(9,17,30,.85)"),p(n?1.8:2.04,"#cdd1d6"),e.restore()}function oc(e=new Date){let t=e.getHours()+(e.getMinutes()+e.getSeconds()/60)/60,r=(t-12.5)*Math.PI/12,i=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),n=i((t-4.9)/1.95)*i((20-t)/1.85),a=Math.max(0,Math.cos(r*.825)),s=n*i((a-.53)/.39);return{x:Math.sin(r-.565),altitude:a,day:n,warmth:(1-s)*n,white:s}}var Kr=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Bi=(e,t,r)=>wt(e.x+(t.x-e.x)*r,0,e.z+(t.z-e.z)*r);function B0(e,t,r){let i=Math.abs(e);return t<-2.97||t>(r?9.68:8.72)?!1:t<-1.83?i<(r?4.42:6.12):t<.55?i<=2.1:i<(r?4.17:7.29)}function H0(e,t,r,i){let n=Kr(e,t),a=t.x-e.x,s=t.z-e.z;if(n<1e-4)return!1;for(let l of i){let c=Bi(e,t,qt(((l.x-e.x)*a+(l.z-e.z)*s)/(n*n)));if(Kr(l,c)<1.075)return!1}let o=Math.ceil(n/.068);for(let l=1;l<o;l++){let c=Bi(e,t,l/o);if(!B0(c.x,c.z,r)||c.z<.64&&c.z>-1.95&&Math.abs(c.x)>1.94)return!1}return!0}function e4(e,t,r,i){if(H0(e,t,r,i))return[e,t];let n=[],a=h=>{B0(h.x,h.z,r)&&i.every(d=>Kr(d,h)>1.08)&&n.push(h)};for(let h of[-1.84,-1.22,0,1.22,1.84])for(let d of[-2.03,-1.23,.71,1.7])a(wt(h,0,d));for(let h of i)if(!(h.z<0))for(let d=0;d<12;d++){let p=2*Math.PI*d/12;a(wt(h.x+1.25*Math.cos(p),0,h.z+1.25*Math.sin(p)))}let s=[e,t,...n],o=new Map([[0,0]]),l=new Map,c=new Set;for(;o.size;){let h=-1,d=1/0;for(let[x,v]of o){let m=v+Kr(s[x],t);m<d&&(d=m,h=x)}if(h===1){let x=[t];for(;h!==0;)h=l.get(h),x.unshift(s[h]);return x}let p=o.get(h);o.delete(h),c.add(h);for(let x=1;x<s.length;x++){if(c.has(x))continue;let v=p+Kr(s[h],s[x])+.018;v>=(o.get(x)??1/0)||!H0(s[h],s[x],r,i)||(l.set(x,h),o.set(x,v))}}throw Error("No safe crossing")}function t4(e){let t=[e[0]];for(let a=1;a<e.length-1;a++){let s=e[a],o=Bi(s,e[a-1],.088),l=Bi(s,e[a+1],.088),c=.166;Kr(o,s)>c&&o.copy(Bi(s,o,c/Kr(s,o))),Kr(l,s)>c&&l.copy(Bi(s,l,c/Kr(s,l)));for(let h=0;h<=4;h++){let d=h/4;t.push(Bi(Bi(o,s,d),Bi(s,l,d),d))}}t.push(e[e.length-1]);let r=0,i=[0];for(let a=1;a<t.length;a++)r+=Kr(t[a-1],t[a]),i.push(r);function n(a){let s=r*qt(a),o=1;for(;o<i.length-1&&i[o]<s;)o++;return Bi(t[o-1],t[o],(s-i[o-1])/(i[o]-i[o-1]||1))}return{sample:n,length:r}}function Rd(e,t){return ze((t-e.delay)/e.duration)}function Mo(e,t){return e.sample(Rd(e,t))}function Ld(e,t,r,i){if(r.some(o=>o.z>-.33)&&t.every(o=>e[o].z<-.33)){let o=e.map((h,d)=>t.includes(d)?r[t.indexOf(d)]:h),l=Ld(o,t,t.map(h=>e[h]),i),c=Math.max(...[...l.values()].map(h=>h.duration+h.delay));return new Map([...l].map(([h,d])=>[h,{...d,delay:c-d.duration-d.delay,sample:p=>d.sample(1-p)}]))}let n=t.map((o,l)=>({i:o,start:e[o],end:r[l]}));n.sort((o,l)=>(t.length>3?Math.abs(l.end.x)-Math.abs(o.end.x):0)||Kr(o.start,o.end)-Kr(l.start,l.end));let a=new Map,s=(o,l)=>{for(let c=0;c<Math.max(o.delay+o.duration,l.delay+l.duration);c+=1/27)if(Kr(Mo(o,c),Mo(l,c))<1.02)return!0;return!1};for(let{i:o,start:l,end:c}of n){let h=e.map((p,x)=>a.has(x)?a.get(x).end:p).filter((p,x)=>x!==o),d=t4(e4(l,c,i,h));d.end=c,d.delay=.105*a.size,d.duration=.53+d.length*.149;for(let p of a.values()){let x=0;for(;s(d,p)&&x++<54;)d.delay+=.095}a.set(o,d)}return a}var r4=e=>Math.max(0,Math.min(1,e)),_r=(e,t,r)=>e+(t-e)*r,lc=e=>{let t=r4(e);return t*t*(3-2*t)*.35+.325*(1-Math.cos(Math.PI*t))};function V0(e,t,r,i,n,a,s,o){let l=e/t,c=t/r,h=i?.716:l>1.6?.69:.705,d=i?n?.505:.525:t<=490?.481:a===0?.536:.549,p=Math.min(.28,(i?132:85)/t),x=1-Math.min(.305,(i?n?150:168:t<=490?84:n?114:139)/t),v=Math.max(1.73,...s.map(S=>S.height)),m=Math.max(2,...s.map(S=>2*(Math.abs(S.x)+S.radius))),g=Math.max(m/(i?.804:.737),s.length===2?4.71:5.69),u=Math.max(g/l,(v+.14)/Math.min(.41,(x-p)*.69)),y=.365+v*.5,f=(p+x)*.5+(i?.084:.039),_=u*l,M=s.length===2?.085:.06,b=Math.max(6.38,_*.89,u*.62);return{w:e,h:t,ratio:l,scale:r,overhead:c,pitch:h,horizon:d,yaw:o,focusY:y,targetH:u,distance:b,screenFocus:f,shotAngle:M,top:p,bottom:x}}function Pd(e,t,r=0,i=0,n=0){let a=e,s=a.overhead*Math.pow(a.targetH/a.overhead,t)/(1+n),o=1-(1-t)**1.44,l=a.distance+(45-a.distance)*(1-t)**1.7,c=_r(a.yaw,a.shotAngle,t),h=_r(a.pitch,.086,t)+.036*Math.sin(Math.PI*t),d=-2.49*o+i;return{pitch:h,angle:c,depth:l,ratio:a.ratio,height:s,blend:t*.92,tx:r,ty:a.focusY*o,tz:d,offset:_r(a.horizon,a.screenFocus,t)}}function G0(e,t,r){return{yaw:(r?.134:.172)*Math.tanh(3.15*e),tilt:.079*Math.tanh(3.45*t)}}function $0(e,t,r=!1,i=0,n=!0){let a=e.angle,s=(n?3.02:2.36)*Math.sin(t);e.tx-=s*Math.cos(a),e.tz+=s*Math.sin(a),e.height*=1+(n?r?2.25:1.22:.32)*t*t+.88*i*i;let o=e.pitch;return e.pitch+=i,e.offset-=3.45*(Math.sin(e.pitch)-Math.sin(o))/e.height,e}function Id(e,t,r,i){let n=t-e.tx,a=r-e.ty,s=i-e.tz,o=Math.cos(e.angle),l=Math.sin(e.angle),c=Math.cos(e.pitch),h=Math.sin(e.pitch),d=n*l+s*o,p=a*h+d*c,x=1-e.blend*p/e.depth,v=x*e.height;return{x:.5+(n*o-s*l)/(v*e.ratio),y:e.offset-(a*c-d*h)/v,scale:x}}function W0(e,t){let{tx:r,ty:i,tz:n,angle:a,pitch:s,offset:o,depth:l,ratio:c,height:h,blend:d}=t;e.position.set(r+Math.sin(a)*l*Math.cos(s),i+Math.sin(s)*l,n+Math.cos(a)*l*Math.cos(s)),e.lookAt(r,i,n),e.updateMatrixWorld(),e.left=-c*h*.5,e.right=-e.left,e.top=h*.5,e.bottom=-e.top;let p=.135,x=l+79,v=-d/l,m=1-d,g=1-2*o,u=m-v*p,y=m-v*x,f=-(u+y)/(x-p),_=f*p-u;e.projectionMatrix.set(2/(c*h),0,0,0,0,2/h,g*v,g*m,0,0,f,_,0,0,v,m),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function j0(e,t,r,i,n){let a=Math.max(1.5,Math.min(2.25,1.18+r*.37)),s=.17,o=()=>{for(let l=1;l<=48;l++){let c=l/48,h=s+a*c,d=Pd(e,lc(c));for(let p of t){let x=i(p,h),v=n(x.z,x.x),m=Id(d,x.x,v,x.z),g=Id(d,x.x,v+p.height+.065,x.z),u=p.radius/(d.height*d.ratio*g.scale);if(m.y>e.bottom-.009||g.y<e.top+.02||Math.min(g.x,m.x)<.045+u||Math.max(g.x,m.x)>.955-u)return!1}}return!0};for(;s<r&&!o();)s+=.0825;return{delay:s,span:a}}function q0(e,t,r){let i=r[0],n=r[r.length-1],a=r.length===1,s=t===1,o=e.ratio<.815,l=Math.sign(i.x),c=(i.x+n.x)*.5,h=(i.z+n.z)*.5,d=-l*[.235,.619,.37][t],p=n.x-i.x,x=n.z-i.z,v=!a&&Math.abs(x)>5.39;if(!a)if(Math.abs(p)<1.35)d=-l*(o?v?.484:1.14:1.115);else{let w=Math.atan2(x*Math.sign(p),Math.abs(p));if(o&&v){let T=Math.acos(Math.min(.89,4.22/Math.hypot(p,x)));d=Math.sign(w)*T-w}else d=-Math.max(-.94,Math.min(.94,w))*(o?.51:.84)}let m=a?[.279,.206,.289][t]:o?v?.708:.4:v?.369:.283,g=s?c+l*.09:c,u=s?h-.09:h,y=Math.max(...r.map(w=>w.height)),f=s?1.126:t===0?1.21:1.177,_=(e.top+e.bottom)/2+(o?v?.013:.046:.04),M=Math.hypot(n.x-i.x,n.z-i.z),b=a?5.33:Math.max(6.35,(o&&v?2.34:1.47)*M),S={pitch:m,angle:d,depth:b,ratio:e.ratio,height:1,blend:o&&v?.44:.76,tx:g,ty:f,tz:u,offset:_},E=a?Math.max(3.62/e.ratio,4.72):Math.max(y/.419,4.65);for(let w of r)for(let T of[.09,w.height+.27])for(let C of[-1,1]){let R=Math.max(w.radius,.51),A=Id(S,w.x+R*C*Math.cos(d),T,w.z-R*C*Math.sin(d));E=Math.max(E,Math.abs(A.x-.5)/(o?.405:.383),(A.y-_)/Math.max(.128,e.bottom-_-.022),(_-A.y)/Math.max(.128,_-e.top-.018))}return S.height=E,S.ids=r.map(w=>w.i),S}function X0(e,t){let r=Math.hypot(t.tx-e.tx,t.tz-e.tz);return Math.min(.89,.39+.028*r+.145*Math.abs(e.angle-t.angle)+.16*Math.abs(Math.log(t.height/e.height)))}function Dd(e,t,r){let i=Math.max(0,Math.min(1,r)),n=Math.hypot(t.tx-e.tx,t.tz-e.tz),a=4*i*(1-i)*Math.min(1,n/7.7);return{pitch:_r(e.pitch,t.pitch,i)+.115*a,angle:_r(e.angle,t.angle,i),depth:_r(e.depth,t.depth,i)+1.45*a,ratio:t.ratio,height:e.height*Math.pow(t.height/e.height,i)*(1+.169*a),blend:_r(e.blend,t.blend,i)-.13*a,tx:_r(e.tx,t.tx,i),ty:_r(e.ty,t.ty,i),tz:_r(e.tz,t.tz,i),offset:_r(e.offset,t.offset,i)}}function Z0(e,t,r){let i=1-(1-r)**2.03;return{pitch:_r(e.pitch,t.pitch,r),angle:_r(e.angle,t.angle,r),depth:t.depth+(e.depth-t.depth)*(1-r)**1.53,ratio:e.ratio,height:e.height*Math.pow(t.height/e.height,r),blend:_r(e.blend,t.blend,r),tx:_r(e.tx,t.tx,i),ty:_r(e.ty,t.ty,i),tz:_r(e.tz,t.tz,i),offset:_r(e.offset,t.offset,r)}}var i4=[[1185838,7891332,16427688],[332072,479339,4700339],[133148,729414,3691380]];function n4(e,t){let r=i4[t],i={top:{value:new We(r[0])},middle:{value:new We(r[1])},rim:{value:new We(r[2])},time:{value:0},storm:{value:0},slope:{value:.68},power:{value:t===0?1:t===1?0:2}},n=new xr({side:vr,depthWrite:!1,uniforms:i,vertexShader:`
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
      }`}),a=new Ft(new Hl(61,40,22),n);return a.renderOrder=-100,e.add(a),(s,o,l=0)=>{n.uniforms.time.value=s,n.uniforms.slope.value=o,n.uniforms.storm.value=l}}function a4(e,t){let r=et(e),i=dt(r),n=tr(183),{block:a,roof:s,drum:o}=i,l=t===2;for(let c=0;c<3;c++){let h=(l?[-10.43,-17.95,-28.52]:[-20.53,-25.92,-35.71])[c],d=l?[1.47,4.05,7.76]:[.75,2.72,4.65],p=c===2?1449275:c?1580599:l?1451580:1388868;a(0,-4.6,h,65,4.02,3.04,1513521);for(let x=-27;x<27;){let v=.82+n()*(.745+c*.39),m=h-n()*1.24,g=(.7+n()*.82)*d[c],u=Dt(p,.73+n()*.61),y=l&&c>0&&n()>.53,f=1/(1+c*.2);if(a(x,-.69,m,v,g+.63,v*.78,u),l){a(x,g-.17,m,v*1.03,.127,v*.83,3752025);let M=y?g*.29:.24+n()*.42;if(a(x,g-.05,m,v*.71,M,v*.62,u),y){a(x,g+M-.08,m,v*.45,.47,v*.36,u),o(x,g+M+.35,m,.068,.86,5067623,5,.019),o(x,g+M+1.2,m,.052,.067,16738871,6,.03,!0);for(let b of[-1,1])a(x+b*v*.296,g-.01,m+v*.316,.04,M*.91,.036,16749906,0,!0)}}else s(x,g-.09,m,v+.11,.47,v*.85,v*.53,.091,2183786),c&&n()>.51&&o(x,g+.23,m,.19,.8,2314857,6,0);let _=Math.max(1,Math.floor(g/.39));for(let M of[0,1,-1]){if(!c&&M)continue;let b=(S,E,w,T,C,R,A=!1)=>{let L=M?x+M*(v*.501+w):x+S,U=M?m+S*.78:m+v*.391+w;a(L,E,U,M?.035:T,C,M?T*.74:.038,R,0,A)};for(let S=-1;S<=1;S++){let E=S*v*.255;b(E,.03,.015,v*.18,g-.18,989486);for(let w=0;w<_;w++)n()<(l?.62:.4)||b(E,.076+w*(g-.15)/_,.045,l?.099:.133,l?.088:.172,l&&n()>.23?7978205:n()>.33?16492650:16767620,!0);y&&S&&b(E+.126*v,.06,.032,.033,g-.2,7360595)}}x+=v+.12+n()*.42}}i.flush(!1),r.traverse(c=>{c.isMesh&&(c.material=c.material.clone(),c.material.fog=!1,c.material.isMeshBasicMaterial&&c.material.color.set(l?7508924:13411211))})}function Y0(e,t,r){let i=et(e),n=n4(i,t);return t>0&&a4(i,t),n}function K0(e){let t=et(e.body,0,.736,.52);e.body.userData.seat=e.i,t.name="quest-map";let r=dt(t);r.block(0,-.203,0,.856,.418,.035,16764803);for(let l of[-.348,-.18,.064,.2]){let c=l<0?.073:-.15;r.tri([[l,c,.02],[l+.07,c+.103,.023],[l+.156,c,.026]],l>0?5011022:10384462)}r.block(.327,.089,.056,.052,.035,.023,11351600);for(let l of[-1,1])r.drum(l*.429,-.247,0,.041,.506,16767889,9),r.drum(l*.429,-.192,0,.046,.034,9517097,9),r.drum(l*.429,.168,0,.046,.034,9517097,9),r.block(0,.172*l,.024,.8,.012,.013,11430972);for(let l=0;l<11;l++){let c=-.35+l*.067,h=.074*Math.sin(l*.91);r.block(c,h,.034,.042,.024,.014,8861995)}r.block(.31,.012,.03,.075,.081,.025,6505536);for(let l of[-1,1])r.block(.31+.039*l,.07,.03,.034,.074,.034,6898232);r.flush(!1);let i=et(e.body);i.name="quest-torch";let n=dt(i);n.drum(0,-.165,0,.034,.63,6897706,8),n.drum(0,.22,0,.05,.041,14921045,8),n.drum(0,.34,0,.096,.116,11036990,8,.133),n.drum(0,.431,0,.124,.03,16764519,8,.166),n.flush(!1);let a=et(i,0,.46,0),s=dt(a);s.drum(0,0,0,.113,.122,16751650,6,.142,!0),s.drum(0,.122,0,.14,.233,16760115,6,.024,!0),s.drum(.014,.04,.074,.078,.217,16774576,6,.009,!0),s.flush(!1);let o=Vt(a,0,.17,0,1.64,16753717,.66);for(let l of[t,i])for(let c of l.children)c.isMesh&&(c.userData.beamBlocker=!0);return t.visible=i.visible=!1,(l,c,h,d,p,x)=>{let v=h===Math.floor((d-1)*.5);if(t.visible=c>.01&&v,i.visible=c>.01&&!v&&(h===0||h===d-1),!i.visible&&!t.visible)return;let m=h<d/2?-1:1,g=v?[e.left,e.right]:[m<0?e.left:e.right];for(let u of g)u.rotation.z=bt(u.rotation.z,v?0:m*(.65+x*.1),c),u.rotation.x=bt(u.rotation.x,-1.32-x*.18+p*.69,c);e.head.rotation.x+=c*(.14+p*.17-x*.17),v?(t.scale.setScalar(c),t.rotation.x=-.22+.018*Math.cos(l*1.4)-p*.23,t.position.y=.64+.077*x-.194*p):(i.position.set(m*(.61+.038*x),.749+x*.06-.206*p,.34-.101*p),i.rotation.z=-m*(.195+.263*p),i.scale.setScalar(c),a.scale.y=(.91+.107*Math.cos(l*11.25+h))*(1-p),a.visible=p<.985,a.rotation.z=.109*Math.sin(l*5.53+h),o.material.opacity=(.73+.067*Math.cos(l*8.8))*(1-p))}}function s4(e,{period:t,offset:r,on:i,dusk:n,idle:a}){let s=(e+r)%t;return a+(1-a)*ze(s/n)*(1-ze((s-i)/n))}function Ud(e,t){let r=et(e),i=dt(r),n=[],a=tr(t);function s(l,c,h,d,p,x,v,m=0,g=!1){let u=10.7+a()*12.5,y={period:u,offset:a()*u,on:u*(.57+a()*.25),dusk:.78+a()*.85,idle:g?1:.009+a()*.016,last:-1};n.push(y),i.block(l,c,h,d,p,x,v,m,!0)}function o(){i.flush(!1);let l=r.children[0].geometry.getAttribute("color"),c=l.array.slice(),h=c.length/n.length;return d=>{let p=!1;for(let x=0;x<n.length;x++){let v=n[x],m=s4(d,v);if(Math.abs(v.last-m)<.0016)continue;let g=h*x;for(let u=g;u<g+h;u+=3)l.array[u]=.0028+c[u]*m,l.array[u+1]=.0051+c[u+1]*m,l.array[u+2]=.016+c[u+2]*m;p=!0,v.last=m}p&&(l.needsUpdate=!0)}}return{add:s,finish:o}}var t1=11098935,wr=15181137,o4=1658214,l4=2329479,c4=16755782,Si=14333829,vs=1581369,J0=[12876883,13471837,10506832,12230789,9987429,13204575,13282705];function Q0(e,t,r,i,n,a,s,o,l=0){let{block:c,roof:h,drum:d}=e;c(r,i,n,a,s,a*.69,o);let p=n+a*.345;c(r,i+s-.28,n,a+.13,.11,a*.69+.1,Si),c(r,i+s-.15,n,a+.21,.18,a*.69+.23,vs),h(r,i+s,n,a+.32,.64,a*.69+.29,a*.61,.13,l%3===0?l4:8404786),c(r,i+s+.59,n,a*.65,.11,.16,wr);let x=Math.max(2,Math.floor(a/.62)),v=a/x,m=Math.max(1,Math.floor((s-.16)/1.03));for(let g=0;g<m;g++){let u=i+.31+(s-.15)*g/m;for(let y=0;y<x;y++){let f=r-a*.5+(y+.5)*v;c(f,u,p+.018,v*.57,.62,.056,vs),(g+2*y+l)%5!==0&&(t.add(f,u+.045,p+.052,v*.4,.51,.034,(y+g)%2===0?16758619:16765828,0,g===0&&y===1),c(f,u,p+.082,.032,.61,.025,5451561)),c(f,u-.093,p+.084,v*.72,.12,.14,Si),y%2&&g===m-1&&ps(e,f,u+.46,p+.06,v*.235,.06,.1,Si,7)}}l%2&&c(r+a*.32,i+s+.12,n,.33,.73,.42,10376249)}function u4(e,t,r,i){let{block:n,drum:a,beam:s}=t,o=1.2,l=-7.78,c=(v,m,g,u)=>{a(v,m,g,u*.92,.93*u,14396787,16),a(v,m+u*.91,g,u*1.03,.13,wr,16);let y=[[0,1],[.23,.98],[.54,.81],[.73,.55],[.89,.18]];for(let f=0;f<y.length-1;f++){let[_,M]=y[f],[b,S]=y[f+1];a(v,m+u+.06+_*u,g,M*u,(b-_)*u,2128773,16,S*u);for(let E=0;E<16;E+=2){let w=(T,C)=>[v+Math.cos(Et*E/16)*u*C,m+u+.065+T*u,g+Math.sin(Et*E/16)*u*C];s(w(_,M),w(b,S),.023,14987367)}}a(v,m+1.88*u,g,.175*u,.21,wr,8,.1*u),a(v,m+1.96*u,g,.061,.39,wr,6,.02);for(let f=0;f<12;f++){let _=f*Et/12,M=u*.92*Math.sin(_),b=u*.92*Math.cos(_);n(v+M,m+.16,g+b,u*.16,u*.46,.042,16761449,_,!0)}};n(o,.24,l,5.2,2.63,3.25,14855538),n(o,2.79,l,5.38,.21,3.47,wr);for(let v=-3;v<=3;v++){let m=o+v*.712;n(m,.36,l+1.65,.53,1.94,.11,2701132),r.add(m,.56,l+1.72,.287,1.38,.08,v%2?16758886:16765580,0,v===0),n(m,1.41,l+1.772,.295,.04,.02,7817290),n(m+.32,.32,l+1.87,.112,2.24,.25,16179106),ps(t,m,2.08,l+1.79,.268,.074,.28,Si,9)}c(o,2.96,l,1.6),c(o-1.99,2.91,l-.06,.777),c(o+1.92,2.91,l-.09,.769);let h=-2.66,d=-7.65;n(h,.21,d,1.51,5.42,1.59,11298129);for(let v of[-1,1])n(h+v*.69,.32,d+.79,.17,4.43,.16,Si);for(let v=0;v<4;v++)n(h,.98+v*.78,d+.8,.24,.49,.063,vs),r.add(h,.99+v*.78,d+.84,.108,.43,.024,c4,0,v===3);n(h,4.33,d,1.7,.21,1.73,Si),n(h,4.54,d,1.51,1.17,1.69,o4);for(let v of[-1,1])for(let m=-1;m<2;m++)n(h+m*.61,4.58,d+v*.79,.116,1.17,.162,Si);n(h,5.61,d,1.66,.16,1.85,Si),t.roof(h,5.77,d,2.04,1.52,2.15,.087,.087,1143413),a(h,7.26,d,.035,.44,wr,6);let p=et(e,h,5.5,d+.7),x=dt(p);x.drum(0,-.58,0,.298,.115,wr,12,.28),x.drum(0,-.48,0,.267,.39,16760152,12,.135),x.drum(0,-.65,0,.075,.12,16764261,6),x.flush(),i.push((v,m)=>p.rotation.z=Math.sin(v*9)*m*.46)}function e1(e,t,r=!1){let{block:i}=e,n=r?11569775:14199160,a=r?.42:.13,s=r?10:7;for(let o=-s;o<=s;o++){let l=o*.215,c=a+Math.cos(o*Ct/(s*2+1))*(r?.522:.33);i(l,c-.34,t,.226,.34,1.32,Dt(n,o%2?.96:.89));for(let h of[-1,1])i(l,c-.09,t+h*.6,.223,.146,.225,Si),!(!r&&Math.abs(o)>5)&&(o%2||i(l,c+.053,t+h*.6,.112,.33,.097,12290907),i(l,c+.367,t+h*.6,.217,.093,.155,wr))}}function h4(e,t){let r=et(e,-.15,-.47,4.71),i=dt(r);for(let n=-8;n<=8;n++){let a=Math.abs(n)/8,s=Math.sin(n*.31)*.09;i.block(s,.11*a,0+n*.201,.87-.61*a*a,.19+.18*a**4,.21,vs);for(let o of[-1,1])i.block(s+o*(.397-.298*a*a),.19+.11*a+.18*a**4,n*.201,.07,.097,.205,wr)}i.block(0,.26,0,.62,.099,.6,10237760),i.beam([-.24,.28,-.5],[.33,1,-.5],.039,wr),i.beam([.34,1,-.5],[.36,-.19,1],.034,t1),i.beam([.05,.24,1.58],[.18,.83,1.71],.046,wr),i.beam([.05,.24,-1.58],[-.18,.92,-1.71],.052,wr),$n(r,i,0,.32,-.89,.53,16762218,!0),i.flush(),t.push(n=>{r.rotation.y=.143+Math.cos(n*.29)*.074,r.rotation.z=.044*Math.sin(n*.89),r.position.y=-.53+.046*Math.sin(n*1.43),r.position.z=4.81+.37*Math.cos(n*.41)})}function d4(e,t,r,i,n,a){let s=[14189366,2918301,10046557,3507828,9716298,2396297,13994056,5596067][a],o=et(e,r,.124,i-.47);o.rotation.y=-n*.87;let l=dt(o);l.block(0,.03,-.27,1.76,2.01,.56,9326903),l.block(0,.14,.04,1.54,1.71,.06,5713206),l.block(0,.49,.074,1.45,1.17,.039,16758602,0,!0);for(let p=-2;p<=2;p++)l.block(.263*p,.39,.124,.055,1.39,.079,vs);for(let p=0;p<4;p++)l.block(0,.41+.29*p,.113,1.44,.043,.07,t1);for(let p of[-1,1])l.block(p*.83,.04,.12,.117,1.97,.18,5647409);l.block(0,.18,.29,1.84,.54,.59,7026480),l.block(0,.67,.36,1.96,.11,.72,Si);for(let p=-3;p<=3;p++){let x=p%2?s:16764816;l.block(p*.296,1.91,.28,.296,.086,1.33,x,[.34,0,0]),l.block(p*.296,1.54,.89,.298,.25,.093,x),l.stone(p*.22,.87,.42,.125,.128,.13,15897385,p)}for(let p of[-1,0,1]){let x=p*.426;a%4===1?(l.block(x,.75,.51,.379,.118,.34,9521220),l.block(x,.875,.52,.334,.129,.31,15978644),l.block(x,.998,.5,.355,.09,.355,3552333)):a%4===2?(l.drum(x,.789,.417,.14,.209,10044458,6,.172),l.stone(x,.971,.4,.153,.21,.141,4626798,p),l.stone(x+.055,1.087,.415,.075,.111,.091,15716699,p)):a%4===3&&(l.block(x,.792,.411,.272,.31,.25,11826492),l.block(x,.8,.54,.055,.31,.019,16765044))}l.flush();let c=et(o,0,1.81,.178),h=dt(c);for(let p=0;p<9;p++)h.block(0,-.121*(p+1),0,1.51,.108,.053,p%2?9064505:5779770);for(let p of[-1,1])h.block(p*.54,-1.04,.067,.09,.97,.08,wr);h.block(0,-.68,.08,1.54,.113,.08,15381094),h.block(0,-.69,.159,.221,.266,.06,15313987),h.block(0,-.685,.194,.071,.115,.023,4993076),h.flush(!1);let d=Vt(o,0,1.22,.39,2.6,16757592,.46);return p=>{c.scale.y=Math.max(.011,p),d.material.opacity=.44*(1-p)}}function r1(e,t,r){let i=dt(e),n=tr(293),a=[],s=fs(e,405575,1277569,16759371,-.54,-14,!1,!0),o=t?4.77:6.74,{block:l,beam:c}=i,h=et(e,0,.135,-1.03);h.scale.set(1,.61,.766);let d=dt(h),p=Ud(h,248),x=Ud(e,895);u4(h,d,p,a);for(let m of[-1,1]){for(let y=0;y<7;y++){let f=m*(4.56+y*2.31),_=-7.44-n()*1.27;Q0(d,p,f,.21,_,2.26,1.94+n()*2.82,J0[(y+(m>0?1:3))%7],y+3)}d.block(m*9,-1,-7.38,18,1.22,3.8,5388106);for(let y=0;y<23;y++)d.block(m*(.4+y*.81),-.49,-5.45,.79,.75,.31,y%2?7889240:9990753),y%3===0&&$n(h,d,m*(.4+y*.81),.24,-5.45,.72,16757581);for(let y=0;y<10;y++){let f=m*(o+1.55+.23*Math.sin(y)),_=-4.58+y*2.19,M=2+n()*.54;Q0(i,x,f,.09,_,M,1.88+n()*2.06,J0[(y+(m>0?5:2))%7],y+2)}let g=1.135,u=o+1.55;l(m*(g+u)*.5,-1.3,4.33,u-g,1.38,17.6,7689050);for(let y=0;y<36;y++){let f=-4.17+y*.495,_=m*1.23;l(_,-.36,f,.23,.54,.495,y%2?Si:12423788);for(let M=0;M<9;M++){let b=1.67+.6*M;if(b>u-.25)continue;let S=b<o-.32;l(b*m,.074,f,.598,.052,.49,Dt(S?4351095:6569289,.75+.39*n())),M===0&&l(b*m,.129,f,.058,.01,.49,12682825),M===4&&y%2===0&&l(b*m,.13,f,.12,.01,.12,13474402,.78)}y%6===1&&(i.drum(_,-.81,f,.086,1.21,vs,8),i.drum(_,.31,f,.1,.083,wr,8))}}a.push(p.finish(),x.finish()),d.flush(),e1(i,-3.82,!0),e1(i,r.length<7?2.24:1.42),h4(e,a);for(let m of[-1,1]){for(let g=0;g<4;g++){let u=m*(4.78+g*2.26);Vt(e,u,1.08,-5.52,2.9,16756810,.45)}for(let g=0;g<13;g++){let u=m*(o+.2),y=-3.2+g*1.13;i.drum(u,.12,y,.24,.34,11362120,7,.29);for(let f=0;f<5;f++)i.stone(u+(n()-.5)*.54,.54+n()*.29,y+(n()-.5)*.52,.22,.24,.18,f%2?5150310:3636572,f)}}let v=r.map(({x:m,z:g,side:u},y)=>{let f=u*(t?4.42:5.98),_=d4(e,i,f,g,u,y);rr(e,f-u*.95,.161,g,3.1,2.71,16750142,.55);let M=m-u*(t?.79:1.18),b=g-.51,S=et(e,M,.11,b),E=dt(S);E.drum(0,0,0,.055,1.51,4271153,6),E.beam([0,1.51,0],[-u*.41,1.51,0],.041,wr),E.flush(!1);let w=et(S,-u*.31,1.5,0),T=dt(w);T.drum(0,-.623,0,.165,.082,8474928,8),T.drum(0,-.546,0,.194,.331,y%2?16760153:16750918,8,.2,!0),T.drum(0,-.212,0,.16,.055,wr,8),T.drum(0,-.16,0,.026,.16,wr);for(let U=0;U<3;U++)T.drum(0,-.51+U*.124,0,.202,.018,13327134,8);T.drum(0,-.695,0,.032,.098,9317422,6),T.flush();let C=Vt(w,0,-.36,.15,1.99,16756808,.42),R=rr(e,m,.155,g,3.28,3.82,16695139,.11),A=Vt(e,m,.78,g,2.72,7798753,0),L=0;return(U,P)=>{let z=P.focus===y&&P.state==="speak",I=P.gone.has(y),O=I&&P.history.includes(y),V=P.active===y&&["caught","miss"].includes(P.state),j=z?.68+.26*(1-ze(P.age/1.3)):0;L=P.still||P.snapLights?j:bt(L,j,1-Math.exp(-(z?32:12)*P.dt));let Z=L,ve=P.subjects.length&&!P.subjects.includes(y)?ze((P.shot-.17)/.55):0;S.position.y=.11-ve*1.89,w.rotation.z=.112*Math.sin(U*1.8+1.1*y),C.material.opacity=I?.05:Math.min(1,(P.spoken.has(y)?.42:.24)+Z+.07*Math.sin(U*2+y)),C.scale.setScalar(1.5+Z*1.9),R.material.opacity=I?.09:.12+Z,A.material.opacity=z?Z*.44:0,_(O?V?ze((P.age-(P.fixed?.23:1.51))/.42):1:0)}});for(let m=0;m<19;m++){let g=m/18,u=(m+1)/18,y=E=>[(E-.5)*14,2.26+5.34*(E-.5)**2,-4.72-.2*Math.cos(E*Et)];if(i.beam(y(g),y(u),.017,3680056),m%2!==1)continue;let[f,_,M]=y(g),b=et(e,f,_,M),S=dt(b);$n(b,S,0,-.49,0,.76,16757590,!1),S.flush(!1),a.push(E=>b.rotation.z=.133*Math.sin(E*1.59+m))}return i.flush(),{floor:()=>.149,step(m,g){s(m,0,g),a.forEach(u=>u(m,g.state==="speak"?1-ze(g.age):0)),v.forEach(u=>u(m,g))}}}var cc=[6.08,26.76,52.55,75.22,96.15];function f4(e,t=!1){if(t)return{power:0,rumble:-1};let r=Math.floor(e/119),i=e-r*119,n=cc.length-1;for(;n>=0&&cc[n]>i;)n--;if(n<0)return{power:0,rumble:-1};let a=i-cc[n],s=r*cc.length+n;return{power:a>=1.37?0:ze(a/.17)*(1-ze((a-.17)/1.2))**2,age:a,event:s,rumble:a>.83&&a<1.58?s:-1}}function p4(e){let t=tr(1204),r=[0,1,2].map(i=>{let n=[],a=(h,d,p,x,v)=>{let m=[[h,d,p]];for(let g=0;g<x;g++){let u=m[m.length-1];m.push([u[0]+(t()-.5)*v+.097,u[1]-.27-.36*t(),u[2]+t()*.072]),n.push(...u,...m[m.length-1])}return m},s=a(0,8,0,16,1.22);for(let h of[4,8,11])a(...s[h],4,1.54);let o=new er;o.setAttribute("position",new Ht(n,3));let l=new zl({color:12970751,transparent:!0,opacity:0,depthWrite:!1,blending:Di,fog:!1}),c=new nd(o,l);return c.position.set([1.73,-3.76,.06][i],.05,-9.07),e.add(c),c});return i=>{r.forEach((n,a)=>{n.visible=i.power>.01&&i.event%3===a,n.visible&&(n.material.opacity=i.power*.84*(1-ze((i.age-.23)/.35)))})}}function m4(e,t,r,i,n,a){let l=[],c=[],h=[],d=et(e,t,i,r),p=new We(15058069),x=new We(n),v=new er;for(let u=0;u<=5;u++)for(let y=0;y<=11;y++){let f=y/11,_=u/5;l.push(0,0,0);let M=y<1||y===3||y===4&&u===2?p:x;if(c.push(M.r,M.g,M.b),y&&u){let b=u*12+y,S=b-1,E=S-11-1,w=E+1;h.push(b,S,E,b,E,w)}}v.setIndex(h);let m=new Ht(l,3);m.setUsage(hn),v.setAttribute("position",m),v.setAttribute("color",new Ht(c,3));let g=new Ft(v,new fo({side:lr,vertexColors:!0,flatShading:!0}));return g.frustumCulled=!1,d.add(g),u=>{let y=.54+.22*Math.sin(.93*u+a)+.19*Math.sin(1.85*u-.4*a);for(let f=0;f<=5;f++)for(let _=0;_<=11;_++){let M=_/11,b=f/5,S=1.47-.32*Math.sin(Math.PI*b),E=6.9*M-4.9*u+.33*b+a+.86*Math.sin(1.1*u);m.setXYZ(f*12+_,-M*(S-.079*Math.sin(E)-.04*b),-.633*b-.23*M*(.98-y)+M*.066*Math.cos(E),M*(.07+Math.sin(E)*.23+y*Math.cos(E*1.42)*.049))}m.needsUpdate=!0,v.computeVertexNormals()}}function i1(e,t,r){let i=[];for(let n of[-1,1]){let a=n*(r+1.04),s=-4.16+(n>0?.26:.05),o=n>0?2.72:2.51;t.drum(a,.14,s,.101,.29,1057075,8),t.drum(a,.41,s,.032,o-.29,11637090,7,.023),t.drum(a,o+.08,s,.063,.096,16767866,7,.039,!0),i.push(m4(e,a,s,o,n>0?14242109:13519422,n*3.66))}return n=>i.forEach(a=>a(n))}function g4(e,t){let r=tr(1326),i=t?910:1420,n=t?19:33,a=Array.from({length:i},()=>[(r()-.5)*n,r()*26-12.26,r()*13.4,8.1+3.7*r(),.082+r()*.257,r()]),s=new er,o=new Qt(new Float32Array(i*6),3).setUsage(hn);s.setAttribute("position",o);let l=[];for(let d of a){let p=.11+.69*d[5];l.push(p*.31,p*.49,p*.7,p*.07,p*.11,p*.19)}s.setAttribute("color",new Ht(l,3));let c=new zl({vertexColors:!0,transparent:!0,opacity:.54,blending:Di,fog:!1,depthWrite:!1}),h=new nd(s,c);return h.frustumCulled=!1,h.renderOrder=5,e.add(h),(d,p,x)=>{if(h.visible=!p.still,!h.visible)return;let v=.24+.063*Math.sin(d*.91)+.031*Math.cos(d*.43);for(let m=0;m<i;m++){let[g,u,y,f,_]=a[m],M=(y+d*f)%13.4,b=12.64-M,S=g-v*(M-7),E=u+M*.047;o.setXYZ(m*2,S,b,E),o.setXYZ(m*2+1,S+v*_,b+_,E-.047*_)}o.needsUpdate=!0,c.opacity=(.53+x.power*.14)*(1-.34*p.shot)}}function n1(e,t){let r=g4(e,t),i=p4(e),n=null,a=-1;return(s,o)=>{n===null&&(n=s);let l=f4(s-n,o.still);return r(s,o,l),i(l),l.rumble>=0&&l.rumble!==a&&(a=l.rumble,o.onThunder?.()),l.power}}var Ir=1515573,fa=3359573,hc=9978426,mn=13469516;var xs=16762216,a1=12749918,o1=.001,l1=.156,dc=o1+l1,Nd=1.27,Fd=-4.65,c1=.36,u1=47,zd=.177;function v4(e,t,r,i,n){let a=r*i,s=a+r*1.09,o=$n(e,t,s,dc,n,.87,xs,!0,!0),l=rr(e,o.position.x,dc+.006,o.position.z,3.18,3.18,16756050,.43),c={left:Math.max(-.5,(a-Nd-s)/l.scale.x),right:Math.min(.5,(a+Nd-s)/l.scale.x),low:Math.max(-.5,(n-Fd-(u1-1)*c1-zd)/l.scale.y),high:Math.min(.5,(n-Fd+zd)/l.scale.y)},h=l.geometry=l.geometry.clone(),{position:d,uv:p}=h.attributes;for(let x=0;x<d.count;x++){let v=d.getX(x)<0?c.left:c.right,m=d.getY(x)<0?c.low:c.high;d.setXY(x,v,m),p.setXY(x,v+.5,m+.5)}l.userData.deckClip=c}function s1(e,t,r,i=1){let{beam:n,block:a}=e;for(let o of[-1,1]){let l=t+1.06*o;n([l,.27,r],[t+.31*o,3.05,r],.14,12278070,!1,!0),n([l,.27,r-.7],[t+.31*o,3.05,r-.7],.14,12278070,!1,!0),n([t-.9,.8,r],[t+.42,2.64,r],.055,fa)}a(t,3,r-.36,1.95,.18,1.46,Ir),a(t-.64*i,3.18,r-.41,.61,.74,1.1,10240303),a(t-.64*i,3.37,r+.17,.37,.35,.05,16758602,0,!0);let s=(o,l=0)=>[t+i*(o*5.41-.62),3.38+o*2.4+l,r];for(let o of[0,.36])n(s(0,o),s(1,o),.071,mn,!1,!0);for(let o=0;o<11;o++)n(s(o/11,o%2?.36:0),s((o+1)/11,o%2?0:.36),.046,hc);n(s(.08,.33),[t,5.6,r],.091,hc),n([t,5.6,r],s(.9,.38),.018,Ir),n(s(.98,.25),[t+i*4.68,4.1,r],.018,Ir),a(t+i*4.68,3.86,r,.19,.27,.16,mn)}function x4(e,t){let{drum:n,block:a,beam:s}=t;n(-1.18,0,-6.23,1.7,.36,fa,14),n(-1.18,.36,-6.23,1.32,.52,7693157,12,1.22);for(let v=0;v<4;v++){let m=1.13-v*.102;n(-1.18,.88+v*.86,-6.23,m,.86,v%2?11877171:13686483,14,m-.1);let g=.91+v*.86;for(let u of[.05,1.28,-1.27]){let y=-1.18+m*Math.sin(u),f=-6.23+m*Math.cos(u);a(y,g+.18,f,.18,.45,.064,Ir,u),a(y+.04*Math.sin(u),g+.23,f+.04*Math.cos(u),.095,.31,.03,xs,u,!0)}}n(-1.18,4.32,-6.23,.77,.26,Ir,14,1.27),n(-1.18,4.58,-6.23,1.27,.09,14787412,14),n(-1.18,4.67,-6.23,.768,.89,15308343,16,.768,!0);for(let v=0;v<14;v++){let m=Et*v/14,g=Et*(v+1)/14,u=(y,f,_)=>[-1.18+_*Math.sin(y),f,-6.23+_*Math.cos(y)];s(u(m,4.88,1.13),u(g,4.88,1.13),.018,Ir),s(u(m,4.64,1.13),u(m,4.88,1.13),.023,Ir),v%2||s(u(m,4.68,.79),u(m,5.63,.79),.063,Ir)}n(-1.18,5.55,-6.23,1.06,.16,Ir,14),n(-1.18,5.71,-6.23,1.07,.82,hc,14,.16),n(-1.18,6.48,-6.23,.091,.4,mn,7,.03);let o=et(e,-1.18,5.135,-6.23),l=et(o,0,0,.969),c=dt(l);c.block(0,-.247,-.085,.644,.49,.335,fa),c.block(0,-.216,.094,.526,.43,.047,mn),c.block(0,-.164,.13,.432,.328,.029,16775116,0,!0),c.flush(!1);let h=et(l,0,0,.15),d=Vt(h,0,0,.017,3.83,16767124,.96),p=wt(),x=wt();return{source:p,halo:d,aim(v){e.worldToLocal(x.copy(v)),o.rotation.y=Math.atan2(x.x- -1.18,x.z- -6.23);let m=Math.hypot(x.x- -1.18,x.z- -6.23)-l.position.z;return l.rotation.x=Math.atan2(o.position.y-x.y,m),h.getWorldPosition(p),p}}}function kd(e,t,r,i,n,a){let{block:s,roof:o,beam:l}=e;s(t,0,r,i,n,2.75,a);for(let c=-2;c<=2;c++){let h=t+c*.17*i;s(h,.09,r+1.38,.058,n*.91,.096,7943983),s(h+.03,n+.03,r+.84,.039,.47,1.35,5465210,[.53,0,0])}s(t,.24,r+1.53,i+.12,.16,.17,7816515),s(t,.15,r+1.38,i+.07,.27,.14,fa),s(t,n-.2,r,i+.05,.21,2.83,Ir);for(let c=0;c<5;c++){let h=t+(c-2)*i*.19;s(h,.59,r+1.422,i*.138,n-.97,.094,Ir),c%3!==0&&(s(h,.73,r+1.478,i*.094,n-1.24,.039,xs,0,!0),s(h,n*.52,r+1.517,i*.097,.082,.037,fa))}o(t,n,r,i+.31,.85,3.19,i+.29,.21,3621979),s(t,n+.81,r,i+.43,.12,.26,mn);for(let c=0;c<8;c++){let h=t+i*(c-3.5)/8;l([h,n,r+1.59],[h,n+.83,r+.11],.026,fa)}s(t+.23*i,n+.39,r-.2,.36,.94,.41,6895928)}function _4(e,t,r){let i=et(e,t,-.61,r),n=dt(i);for(let a=-7;a<=7;a++){let s=Math.abs(a)/7,o=1.59-s**3*.89;n.block(0,0,.296*a,o,.43+.28*s,.302,Ir),n.block(0,.4+.28*s,.296*a,o,.12,.304,11817520),n.block(0,.52+.28*s,.296*a,o,.07,.304,13276506)}return n.block(0,.54,0,1.23,.76,1.46,8933444),n.block(0,.87,0,1.25,.31,1.48,xs,0,!0),n.block(0,1.19,0,1.43,.17,1.71,fa),n.block(.12,1.35,-.18,.43,.45,.47,11875636),n.beam([0,.64,1.06],[0,2.3,1.06],.039,13737570),n.beam([0,2.21,1.08],[0,.79,-1.83],.014,Ir),$n(i,n,0,1.95,1.08,.44,xs,!1),n.flush(),a=>{i.rotation.y=-.46+Math.cos(a*.32)*.046,i.rotation.z=Math.sin(a*1.42)*.043,i.position.y=-.62+.049*Math.sin(a*1.84)}}function uc(e,t,r,i,n){e.block(t,r,i,n,n,n,10048306);for(let a of[-1,1])e.block(t+a*n*.41,r,i+n*.52,.081,n,.07,13079383),e.block(t,r+n*(.5+.39*a),i+n*.52,n,.089,.07,13603412);e.beam([t-n*.34,r+.07,i+n*.54],[t+n*.34,r+n-.07,i+n*.54],.071,15510883,!1,!0);for(let a=-1;a<2;a++)e.block(t+a*n*.33,r+n,i,n*.302,.023,n*.98,11892040)}function y4(e,t){let r=tc(.115,1.12,.44,.92),i=wt(0,1,0),n=wt();return e.add(r),(a,s,o)=>{n.subVectors(t,a),r.scale.y=n.length()+o,r.quaternion.setFromUnitVectors(i,n.normalize()),r.position.copy(t).addScaledVector(n,-r.scale.y*.5),r.material.uniforms.power.value=s,r.visible=s>.001}}function h1(e,t,r){let i=tr(901),n=dt(e),a=fs(e,464171,2711685,16756582,-.56,-13.5,!0),s=n1(e,t),o=t?2.89:4.69,{beam:l,block:c,drum:h}=n,d=et(e),p=dt(d),x=i1(d,p,o);p.flush(),d.traverse(Gn),c(0,-1,-6.8,36,1.15,4.44,1976634),c(0,.09,-6.8,36,.18,4.56,3293261);for(let S=0;S<45;S++)c(S*.8-17.6,0,-4.52,.49,.23,.18,S%2?mn:Ir);let v=et(e,0,.08,-1.91);v.scale.set(1,.798,.652);let m=dt(v),g=x4(v,m);kd(m,1.96,-6.78,3.78,1.99,hc),kd(m,-5.51,-6.86,4.44,2.25,6374231),kd(m,10.08,-7.47,4.8,1.75,5325139),s1(m,6,-6.46,-1),s1(m,-9.36,-6.4,1);for(let S=-7;S<=7;S++){let E=S*1.77;S%3===0&&$n(v,m,E,(.27-v.position.y)/v.scale.y,-4.69,.81,16763494,!0,!0),Math.abs(S)>3&&(uc(m,E,.269,-5.05,.81),S%3===0&&uc(m,E,1.08,-5.05,.71))}m.flush();let u=[];for(let S of[-1,1]){c(S*o,-.254,3.62,2.47,.29,16.95,4074293);for(let E=0;E<u1;E++){let w=Fd+c1*E;c(S*o,o1,w,2*Nd,l1,zd*2,Dt(E%2?7164512:8610134,.82+i()*.24));for(let T of[-1,1]){let C=S*o+T*1.11;c(C,.156,w,.028,.011,.041,mn),E%5===1&&(h(C,-.9,w,.128,1.51,4730422,9),h(C,.44,w,.142,.097,12552791,9),h(C,.56,w,.133,.06,13146986,9))}if(E%5===1&&E<46){let T=S*(o+1.11),C=.459,R=[T,C-.26,w+.9];l([T,C,w],R,.029,a1),l(R,[T,C,w+1.8],.029,a1)}}for(let E=0;E<7;E++){let w=S*(o+1.62+i()*.45),T=1.4*E-1.45;E===3||E===4||(c(w,-.34,T,1.44,.46,1.35,7818040),uc(n,w,.13,T,.88),E===2&&uc(n,w,1.04,T,.64))}for(let E of[-3.7,3.32,9.31])v4(e,n,S,o,E);t||u.push(_4(e,8.9*S,2.25+S*1.3))}for(let S of[-2.79,9.37]){c(0,-.315,S,o*2,.36,1.48,5388354);let E=2*o-2.61,w=Math.round(E/.36);for(let T=0;T<w;T++)c((T-(w-1)/2)*E/w,.041,S,E/w-.009,.117,1.52,T%2?7492966:5588054);for(let T of[-1,1])for(let C=0;C<10;C++){let R=(C-4.5)*E/10;c(R,.167,S+T*.69,E/10,.048,.1,C%2?15643481:3880768)}}let y=r.map(S=>{let E=S.x-.89*S.side,w=S.z+.22;n.block(E,.16,w,.169,.24,.28,Ir);let T=et(e,E,.4,w),C=dt(T);return C.block(0,0,0,.14,.16,.24,xs,0,!0),C.flush(!1),Vt(T,0,.08,0,1.16,16763248,.5)});n.flush();let f=wt(0,.38,1),_=y4(e,g.source),M=Vt(e,0,0,0,1.25,16762734,.17),b=rr(e,0,dc+.007,0,2.38,2.38,16764549,0);return{floor:()=>.188,step(S,E){let w=s(S,E);x(S),a(S,w,E),u.forEach(O=>O(S));let T=r[E.focus],C=!T&&!E.still&&E.state==="waiting",R=C?Math.sin(S*.42):0,A=T||{x:R*(o+1.04)-.7*R*R,z:1-5.04*R*R+.13*R},L=E.height||1.94,U=wt(A.x,T?.188+L*.58:.38+1.9*R*R,A.z);f.lerp(U,E.still||E.snapLights?1:1-Math.exp(-6.6*E.dt));let P=1-ze(E.age/1.27);g.aim(f);let z=Math.hypot(f.x-A.x,f.z-A.z),I=T?.45+P*.105:C?.36:.21;if(_(f,I*(1-E.shot*.31),T?L*.54:1),E.cast)for(let O of E.cast){let V=O.head.material.userData.keyLight;if(V.w=0,O.i!==E.focus||O.vacant)continue;let j=g.source.clone().sub(U).normalize();V.set(j.x,j.y,j.z,(1-ze(z/1.45))*(.82+.29*P))}return M.position.copy(f),M.material.opacity=T?(.1+P*.06)*(1-ze(z/1.5)):0,g.halo.material.opacity=(.63+.066*Math.sin(S*1.22)+P*.12)*(1-E.shot*.54),b.position.set(f.x,dc+.007,f.z),b.material.opacity=E.focus<0?0:(.48+P*.24)*(1-ze(z/.67)),y.forEach((O,V)=>{O.material.opacity=V===E.focus?.65:.05}),w}}}function d1(e){let t=et(e.right,0,-.427,.028),r=et(t),i=dt(r);i.block(0,-.087,.12,.148,.151,.52,3158335),i.block(0,.044,.166,.164,.125,.69,14082787),i.block(0,.072,.49,.142,.084,.134,5595770),i.block(0,.079,.57,.087,.072,.025,2303546),i.block(0,-.241,-.02,.118,.25,.151,6895149),i.block(0,-.153,.177,.063,.082,.11,mn),i.block(0,.17,.426,.053,.036,.035,Ir),i.block(0,-.011,.055,.17,.061,.381,mn),i.flush();for(let a of r.children)a.material=e.right.material;r.scale.setScalar(1.23),t.visible=!1;let n=et(r,0,.084,.61);return{wrist:t,hand:r,tip:n}}function f1(e,t){let r=[];function s(f){t.block(f,.464+1.02,-3.13,.195,.55,.076,3351347);for(let w of[.464+1.071,.464+1.49])t.block(f,w,-3.13+.046,.091,.046,.027,12880970);t.beam([f,.464+1.16,-3.13],[f,.464+1.35,-3.13+.3],.046,3351347),t.beam([f,.464+1.31,-3.13],[f,.464+1.35,-3.13+.3],.037,3351347),t.beam([f,.464+.94,-3.13+.19],[f,.464+1.73,-3.13+.378],.058,7880755,!1,!0),t.drum(f,.464+1.285,-3.13+.272,.096,.106,3351347,8),t.drum(f,.464+1.58,-3.13+.353,.085,.197,3351347,8,.161),t.drum(f,.464+1.636,-3.13+.354,.126,.046,12880970,8,.142),t.drum(f,.464+1.764,-3.13+.365,.162,.069,3351347,8,.176);for(let w=0;w<5;w++){let T=w*Et/5,C=.133*Math.cos(T),R=.133*Math.sin(T);t.drum(f+C,.464+1.791,-3.13+.36+R,.026,.109,12880970,5,.011)}let b=1.809+.464,S=Vt(e,f,b+.239,-3.13+.418,2.52,16747301,.68),E=Vt(e,f,b+.03,-3.13+.246,2.94,16349212,.31);r.push({x:f,y:b,z:-3.13+.356,halo:S,light:E,seed:r.length*2.37,power:1})}let o=new er,l=new Qt(new Float32Array(1080),3).setUsage(hn),c=new Qt(new Float32Array(l.array.length),3).setUsage(hn);o.setAttribute("position",l),o.setAttribute("color",c),o.setAttribute("normal",new Qt(new Float32Array(l.array.length),3));let h=new Ft(o,new dn({vertexColors:!0,side:lr}));h.frustumCulled=!1,e.add(h);let d=new We(16732950),p=new We(16755995),x=new We(16766023),v=new We(16774318),m=0,g=(f,_,M,b)=>{l.setXYZ(m,f,_,M),c.setXYZ(m,b.r,b.g,b.b),m++};function u(f,_,M,b,S,E,w,T){for(let R=0;R<5;R++){let A=Et*R/5,L=Et*(R+1)/5,U=f+S*Math.sin(A),P=M+S*Math.cos(A),z=f+S*Math.sin(L),I=M+S*Math.cos(L),O=_+.32*b,V=E*.23;g(U,_,P,w),g(z,_,I,w),g(U+V,O,P,w),g(U+V,O,P,w),g(z,_,I,w),g(z+V,O,I,w),g(U+V,O,P,w),g(z+V,O,I,w),g(f+E,_+b,M-.031,T)}}function y(f,_){m=0;for(let M of r){let{x:b,y:S,z:E,seed:w}=M,T=_.still?1:ze((_.age-.118)/.315);_.state==="lose"?M.power=1-T:_.still||_.dt===0?M.power=1-_.loss:M.power+=(1-M.power)*(1-Math.exp(-7*_.dt));let C=.082*Math.sin(f*9.22+w)+.064*Math.sin(f*14.7+.71*w),R=Math.sin(2.36*f+.37*E)*.071+.049*Math.sin(f*6.34+w),A=M.power*1.055,L=A*(.558+C+_.march*.081),U=A*.129;M.halo.material.opacity=M.power*(.72+C+_.march*.15),M.light.material.opacity=M.power*(.29+C*.39),!(A<.008)&&(u(b,S,E,L,U,A*(.084+R),d,p),u(b-U*.695,S,E+.018,L*(.67-.96*C),U*.56,A*(-.071+R),p,d),u(b+U*.792,S,E+.041,L*(.49+.81*C),U*.47,A*(.086+R),x,p),u(b,S+.013,E+U*.74,L*.682,U*.608,A*(.032+R*.61),v,x))}h.visible=m>0,o.setDrawRange(0,m),m&&(l.needsUpdate=!0,c.needsUpdate=!0)}return{sconce:s,update:y}}function p1(e,t,r){let i=new er,n=new Float32Array(t*56*9),a=new Float32Array(n.length),s=new Qt(n,3).setUsage(hn),o=new Qt(a,3).setUsage(hn),l=new Qt(new Float32Array(n.length),3);i.setAttribute("position",s),i.setAttribute("color",o),i.setAttribute("normal",l);let c=new Ft(i,new dn({vertexColors:!0,side:lr}));c.frustumCulled=!1,e.add(c);let h=(r?[1183266,3019819,4594486,8793155,2496565,12272208]:[3156803,16048036,16773327,12695731,6842757,16755516]).map(v=>new We(v)),d=0;function p(v,m,g,u){let y=h[u];for(let f of[v,m,g])s.setXYZ(d,f.x,f.y,f.z),o.setXYZ(d,y.r,y.g,y.b),d++}function x({x:v,y:m,z:g,yaw:u,bank:y,scale:f,beat:_,fold:M}){let b=Math.cos(u),S=Math.sin(u),E=Math.cos(y),w=Math.sin(y),T=(I,O,V)=>{let j=E*I-w*O;return{x:v+f*(b*j+S*V),y:m+f*(w*I+E*O),z:g+f*(b*V-S*j)}},C=T(0,.099,.241),R=T(0,-.141,.034),A=T(0,.129,-.073),L=T(0,.016,-.412),U=Math.sin(_),P=Math.cos(_-.43),z=1-M;for(let I of[-1,1]){let O=(N,me,Ae)=>T(I*N,me,Ae),V=O(.129,.01,.035),j=O(r?.125:.188,-.064,r?-.4:-.57);p(R,C,V,0),p(V,C,A,1),p(R,V,j,r?0:3),p(A,V,j,r?4:1),p(L,j,A,0),r?(p(O(.101,.048,.132),C,O(.119,.259,.092),0),p(O(.101,.052,.119),O(.115,.231,.106),A,2)):(p(O(.065,.066,.19),C,T(0,.046,.39),5),p(R,O(.061,-.205,0),O(.108,-.207,.065),0));let Z=(N,me,Ae)=>O(bt(.09+(N-.1)*.086,N,z),bt(.05-N*.106,me+(.26+.71*N)*U*N*.64,z),bt(.08-N*.546,Ae+.11*N*P,z)),ve=Z(.36,.204,.065),de=Z(.596,.29,.179),G=Z(1.04,r?.051:.172,-.269),ie=Z(.824,r?.033:.08,-.195),le=Z(.72,r?-.123:.043,-.348),ue=Z(.534,r?-.039:.013,-.213),K=Z(.421,r?-.174:.014,-.357),te=Z(.285,-.091,-.224);p(V,ve,te,1),p(te,ve,de,r?1:2),p(te,de,K,r?0:3),p(K,de,ue,r?1:3),p(de,ue,le,r?2:4),p(de,le,ie,r?1:0),p(de,ie,G,r?0:4);let se=Z(.592,.248,.126);p(V,ve,se,2),p(ve,de,se,r?3:1),p(de,G,se,r?3:4)}}return v=>{d=0;for(let m of v)m&&m.scale>.003&&x(m);c.visible=d>0,i.setDrawRange(0,d),d&&(s.needsUpdate=!0,o.needsUpdate=!0)}}var wi=tr(143705),g1=Array.from({length:32},(e,t)=>({start:.46+t*.047+wi()*.109,life:1.14+.41*wi(),x:(wi()-.5)*.51,y:1.886+.193*wi(),z:-3.98-.14*wi(),arc:2.81+wi()*4.97,rise:.61+wi()*2.48,side:t%2?-1:1,depth:4.38+wi()*1.31,seed:wi()*Et,speed:21+wi()*10,size:.167+wi()*.119+(t%7===4?.076:0)}));function b4(e){let t=[];for(let r of g1){let i=(e-r.start)/r.life;if(i<0||i>1)continue;let n=Math.sin(i*9+r.seed),a=ze((i-.06)/.69),s=r.size*(.68+.81*a)*ze(i/.09)*(1-ze((i-.813)/.187)),o=r.x+r.side*(r.arc*i**1.62+n*.17*a),l=r.y+1.39*i+r.rise*i**1.71+.133*a*Math.sin(14*i+r.seed),c=r.z+i*r.depth;t.push({x:o,y:l,z:c,scale:s,beat:i*r.speed+r.seed,fold:0,yaw:r.side*(.078+.47*a),bank:r.side*(.14+.29*n)})}return t}var m1=[[-1.65,3.32,-3.65],[1.65,3.32,-3.65],[-3.55,2.65,-5.61],[3.55,2.65,-5.61],[-.55,3.32,-3.65],[1.1,3.32,-3.65]];function M4(e){return[0,1,2,3].map(t=>{let r=11.6+t*.95,i=e/r+[.095,.017,.578,.857][t],n=Math.floor(i),a=(i-n)*r,s=t<2?t:4+t%2,o=t<2?3-t:2+t%2,l=m1[n%2?o:s],c=m1[n%2?s:o],h=3.11+t*.18,d=Math.min(1,a/h),p=ze(d),x=Math.sin(d*Ct),v=ze(d*8)*(1-ze((d-.81)/.19)),m=x*(1.35+t*.22)+v*.072*Math.sin(e*10.4+t),g=Math.sign(c[0]-l[0]);return{x:bt(l[0],c[0],p),y:bt(l[1],c[1],p)+m+.075,z:bt(l[2],c[2],p)+x*(1.69+.22*t),yaw:g*(.72+v*.52)+.13*Math.sin(e*1.84+t),bank:v*Math.cos(Ct*d)*.246,scale:.368+t*.021,beat:e*(11.38+t*.47)+t*.531,fold:1-v}})}function v1(e){let t=p1(e,g1.length,!0),r=p1(e,4,!1);return(i,n)=>{let s=(n.still?0:1-ze(n.shot*2.2))*(1-ze(n.loss*2));r(s>0?M4(i).map(o=>({...o,scale:o.scale*s})):[]),t(!n.still&&n.state==="lose"?b4(n.age):[])}}function x1(e,t){let r=-t-8;return-.28+Math.min(4,r*.206)+.56*Math.sin(e*.39+t*.33)+.26*Math.sin(e*.82-t*.27)+.33*Math.cos(e*.24-t*.69)}function _1(e){let t=et(e),r=tr(2702),i=dt(t),{drum:n,beam:a,stone:s,tri:o}=i,l=(d,p,x,v,m)=>{n(d,p-.38*v,x,.081*v,1.19*v,3157303,5,.047*v);let g=4;for(let u=0;u<g;u++){let y=(.56-.083*u)*v,f=p+(.18+.38*u)*v,_=r()*Ct;n(d,f,x,y,v*(.81-.031*u),Dt(m,.82+u*.136),7,y*.09,!1,_),n(d,f-.07*v,x,y*.65,v*.11,Dt(m,.57),7,y*.97,!1,_)}},c=(d,p,x,v,m)=>{n(d,p-.37,x,.136*v,1.48*v,4928561,5,.073*v);for(let g=0;g<5;g++){let u=g*Et/5,y=d+Math.cos(u)*v*.41,f=x+Math.sin(u)*v*.44;a([d,p+.36*v,x],[y,p+.87*v,f],.041*v,3681589),s(y,p+(1.06+r()*.31)*v,f,.54*v,.65*v,.61*v,Dt(m,.82+r()*.42),u)}s(d,p+1.52*v,x,.724*v,.72*v,.71*v,Dt(m,1.38),.29)};for(let d=-30;d<30;d++)for(let p=0;p<21;p++){let x=(m,g)=>[m*1.55,x1(m*1.55,-7.3-g*1.36),-7.3-g*1.36],v=Dt(p<3?4607285:1851205,.8+r()*.4);o([x(d,p),x(d+1,p),x(d+1,p+1)],v),o([x(d+1,p+1),x(d,p+1),x(d,p)],v)}let h=[{z:-22,h:2.19,t:[2504275,2570581,3230050],step:2.25},{z:-18.4,h:2.08,t:[2374222,2048075,3560298],step:1.87},{z:-15.45,h:1.85,t:[1786184,1261123,2511708],step:1.37},{z:-13.12,h:1.72,t:[2115396,3434078,1851717],step:1.14},{z:-11.28,h:1.51,t:[2318667,2314572,2643027],step:1.05},{z:-9.55,h:1.23,t:[3428161,4285255,6321990],step:1.18}];for(let[d,p]of h.entries())for(let x=-28;x<28;x+=p.step*(r()*.43+.78)){let v=p.z+r()*1.33-.5,m=x1(x,v)-.15,g=p.h*(.54+r()*.58+Math.abs(Math.sin(x*.47))*.3),u=p.t[Math.floor(r()*3)];d>2&&r()<.23&&Math.abs(x)>3.8?c(x,m,v,g*.92,r()>.5?10764330:11363113):l(x,m,v,g,u)}for(let d of[-1,1])for(let p=0;p<42;p++){let x=d*(11+r()*13),v=-7.5+r()*5.4,m=.69+r()*1.78;s(x,-.44,v,m*1.31,m*.96,m*1.34,4542794,p),p%6===0?c(x,.31,v,m*.72,12609585):l(x,.12,v,m*.78,p%2?2311236:3366226)}i.flush(!1)}var pc=11569266,_s=16768930,b1=16761699,li=14660708,S4=2574195,M1=2303044,w4=3746881,T4=7970130,So=[6247523,5785172,7953764,7692139,9663331];function pa(e,t,r,i,n,a,s,o=!1){let{drum:l,box:c,block:h,beam:d}=e,p=10,x=r+a;l(t,r,i,n*1.12,.41,8938588,p,n),l(t,r+.4,i,n,a-.38,13872518,p,n*.91),l(t,x-.32,i,n*.96,.095,14922603,p,n*1.04),l(t,x-.1,i,n*1.05,.16,_s,p,n*1.18),l(t,x+.06,i,n*1.19,.14,M1,p,n*1.26),l(t,x+.18,i,n*1.26,.09,li,p,n*1.25);for(let m=0;m<p;m++){let g=(m+.5)*Et/p,u=Math.cos(g),y=Math.sin(g),f=t+n*.9*y,_=i+n*.9*u;h(f,x-n*1.38,_,n*.25,n*.88,n*.05,w4,g),(m%3||o)&&h(f+y*.027,x-n*1.29,_+u*.027,n*.13,n*.65,n*.052,b1,g,!0),a>2.55&&(h(f,x-n*2.5,_,n*.21,n*.47,n*.11,6047829,g),h(f+y*.065,x-n*2.5,_+u*.065,n*.08,n*.4,n*.03,16760938,g,!0))}for(let m=0;m<3;m++)l(t,r+.5+m*.27,i,n*(1.01-m*.008),.038,11831657,p);for(let m=0;m<p;m+=2){let g=Et*m/p;h(t+n*.977*Math.sin(g),r+.06,i+n*.977*Math.cos(g),.12,a-.37,.16,14335125,g)}let v=x+.27;l(t,v,i,n*1.25,s*.26,S4,p,n*.77),l(t,v+.26*s,i,n*.79,s*.68,3101827,p,n*.11);for(let m=0;m<4;m++){let g=.29+m*.143,u=n*(.8-(g-.26)*1.016);l(t,v+g*s,i,u+.025,.057,4612487,p,u+.015)}l(t,v+.94*s,i,n*.145,.2,li,p,.01);for(let m=0;m<p;m+=2){let g=m*Et/p,u=(y,f)=>[t+Math.sin(g)*n*f,y,i+Math.cos(g)*n*f];d(u(v,1.252),u(v+s*.26,.795),.018,li),d(u(v+s*.26,.795),u(v+s*.94,.11),.016,li)}return l(t,v+s,i,.025,o?.72:.29,16170337,6,.018),v+s}function E4(e,t,r,i,n,a){let{block:s}=e;s(t,i,a,r,n,1.44,pc),s(t,i+n-.18,a,r+.1,.15,1.54,_s),s(t,i+n-.4,a,r+.11,.12,1.58,9267029);for(let l=0;l<6;l++)for(let c=0;c<12;c++){if((l+5)*(c+11)%4===0)continue;let h=t-r/2+(c+.5+l%2*.38)*r/12;s(h,i+.12+l*.34,a+.721,.46,.31,.022,Dt(11834240,.81+(c+36)*l%13*.028))}let o=Math.max(1,Math.round(r/.64));for(let l=0;l<o;l++){let c=t-r/2+(l+.5)*r/o;s(c,i+n,a+.54,.36,.42,.46,14859405),l%2===1&&(s(c,i+.55,a+.735,.14,.68,.06,4666440),s(c,i+.68,a+.77,.066,.45,.04,16495441,0,!0),s(c-.54,i,a+.81,.18,n-.45,.29,13411451))}}function y1(e,t,r,i,n,a,s){e.block(t,r-a,i,n,a,.044,s),e.tri([[t-n*.5,r-a,i+.001],[t+n*.5,r-a,i+.001],[t,r-a-.35,i+.001]],s),e.block(t,r,i,n+.24,.08,.12,li);for(let l of[-1,1])e.block(t+l*(n*.5-.04),r-a,i+.031,.033,a,.023,li);let o=r-a*.49;e.tri([[t,o+.28,i+.034],[t-.129,o,i+.034],[t,o-.28,i+.034],[t+.129,o,i+.034]],_s,!0),e.block(t,o-.02,i+.04,.43,.04,.025,li)}function A4(e,t,r){let{block:n,drum:a,beam:s}=t;for(let b of[-1,1]){E4(t,5.8*b,6,.33,2.66,-4.65-1.5),pa(t,5.72*b,.24,-4.65-1.33,.88,3.26,1.46),pa(t,9.83*b,.09,-4.65-1.98,1.1,3.14,2),pa(t,3.5*b,.37,-4.65-2.37,.62,3.65,1.83),n(1.96*b,.31,-4.65,1.16,3.25,2.35,12884597),n(1.7*b,.33,-4.65+1.26,.32,2.14,.44,15710845),n(1.7*b,2.28,-4.65+1.25,.48,.18,.62,_s),n(1.64*b,.28,-4.65+1.3,.47,.35,.61,pc);let S=pa(t,2.58*b,.34,-4.65+.05,.72,3.12,1.67);r.push(yo(e,2.58*b,S+.32,-4.65,11872056,.76,.32,b)),y1(t,b*2.58,3.02,-4.65+.82,.65,1.17,9450308)}n(0,3.15,-4.65,3.8,.6,2.84,11831141),n(0,3.74,-4.65,4.52,.19,2.45,12292202),t.roof(0,3.92,-4.65-.1,4.19,1.21,1.85,3.51,.16,2111589),n(0,5.13,-4.65-.12,3.77,.08,.19,li);for(let b=-2;b<=2;b++){let S=b*.73;n(S,4.02,-4.65+.71,.38,.52,.21,13078627),n(S,4.14,-4.65+.84,.18,.29,.065,b1,0,!0),t.roof(S,4.54,-4.65+.68,.52,.26,.61,.12,.18,3161438)}for(let b of[-1,1])y1(t,b*1.85,3.78,-4.65+1.32,.54,1.31,10039602);t.tri([[-.25,3.55,-4.65+1.57],[0,3.81,-4.65+1.57],[.25,3.55,-4.65+1.57],[0,3.26,-4.65+1.57]],16764785,!0);for(let b=-3;b<=3;b++)n(b*.55,3.91,-4.65+1,.33,.32,.52,13014897);n(0,3.385,-4.65,3.04,.2,2.27,12028529);for(let b=0;b<21;b++){let S=Ct*b/21,E=Ct*(b+1)/21,w=(T,C)=>[C*Math.cos(T),2.02+C*Math.sin(T),-4.65+1.465];t.tri([w(S,1.36),w(S,1.6),w(E,1.6),w(E,1.36)],b%2?16305807:13931367)}ps(t,0,1.99,-4.65+1.175,1.36,.28,.5,16306331,17);let o=et(e),l=dt(o),c=-4.65-.5;l.block(0,.21,c,2.78,3.09,.12,13525293,0,!0);for(let b=0;b<8;b++)l.block(0,.293+b*.075,-4.65+.82-b*.175,2.67,.091,.191,Dt(16762485,.74+b*.045),0,!0),l.block(0,.369+b*.075,-4.65+.921-b*.175,2.5,.016,.015,16768920,0,!0);let h=[];for(let b=0;b<25;b++){let S=Ct*b/24;h.push([1.12*Math.cos(S),1.96+1.12*Math.sin(S),c+.08])}l.tri(h,16764006,!0),l.block(0,.86,c+.063,2.23,1.11,.04,16762213,0,!0);let d=[];for(let b of[-1,1]){for(let T=0;T<3;T++){let C=b*(.69+.237*T);l.block(C,.865,c+.147,.11,1.24-.053*T,.099,11818795),l.block(C,.87,c+.204,.027,1.18,.021,16771730,0,!0)}let S=et(e,b*1.332,.285,-4.65+1.112);d.push({leaf:S,sign:b});let E=dt(S),w=-b;for(let T=0;T<7;T++){let C=(T+.5)*.19,R=1.77+Math.sqrt(Math.max(.025,1.355**2-(1.332-C)**2));E.block(w*C,0,0,.19,R,.115,T%2?6896948:7685688),E.block(w*(C-.092),.002,.06,.009,R-.004,.011,4926514)}for(let T=0;T<3;T++){E.block(w*.664,.22+T*.72,.082,1.328,.103,.078,3220787);for(let C of[.185,.53,.89,1.18])E.block(w*C,.238+T*.72,.131,.064,.064,.035,li)}E.block(w*1.301,0,.08,.058,3.08,.071,li),E.drum(w*1.1,.897,.156,.086,.155,li,6),E.flush()}for(let b=0;b<8;b++){let S=b*Ct/4,E=(w,T)=>[T*Math.cos(w),1.95+T*Math.sin(w),c+.177];l.tri([E(S,0),E(S-.28,.253),E(S,b%2?.39:.606),E(S+.28,.253)],16773045,!0)}l.flush(!1);let p=o.children.map(({geometry:b,material:S})=>{let E=b.getAttribute("color"),w=E.array.slice(),T=new Float32Array(w.length);for(let C=0;C<w.length;C+=3){let R=w[C+1],A=b.getAttribute("position"),L=A.getY(C/3),U=A.getX(C/3),P=(1-.49*Math.min(1,Math.abs(U)/1.2))*(1-.21*Math.min(1,Math.abs(L-1.65))),z=R>.79,I=R>.68;T[C]=S.isMeshBasicMaterial?z?.045:I?.97:(.082+1.43*R*R)*P:.078,T[C+1]=z?.002:I?.089:.006+.016*R,T[C+2]=z?.018:I?.052:.031+.033*R}return{paint:E,gold:w,crimson:T}}),x=-1,v=new We(16719941),m=new We(16749363),g=Vt(e,0,2.52,-4.65+1.61,5.38,16713254,0),u=[-1,1].map(b=>Vt(e,b*1.17,1.77,-4.65+1.57,2.14,16714274,0));for(let b=0;b<11;b++){let S=Et*b/11,E=Et*(b+1)/11,w=(T,C)=>[Math.cos(T)*C,4.59+Math.sin(T)*C,-4.65+.98];t.tri([w(S,0),w(S,.42),w(E,.42)],b%2?14977848:16768124,!0),s(w(S,.43),w(E,.43),.047,li),s(w(S,.05),w(S,.4),.022,M1)}for(let b of[-1,1]){for(let S=0;S<4;S++){let E=b*(3.21+S*.62);n(E,.33,-4.65-.68,.42,1.71,.21,6768199),n(E,.58,-4.65-.56,.28,1.27,.1,3745081),n(E,.66,-4.65-.503,.17,1.07,.04,16757580,0,!0),n(E,1.15,-4.65-.473,.19,.061,.03,7422516),ps(t,E,2.05,-4.65-.67,.18,.057,.25,_s,7)}for(let S=0;S<23;S++){let E=b*(2.92+S*.19),w=1.81+.3*Math.sin(S*.73);S%4&&t.stone(E,w,-4.65-.71,.17,.42+.14*(S%3),.17,S%3?4544306:8623432,S*.41)}}let y=Vt(e,0,1.58,-4.65+1.63,5.1,16753203,.1),f=rr(e,0,.39,-4.65+2.38,5,4,16756304,.24),_=new qm(16749363,4.5,6,1.35);e.add(_),_.position.set(0,1.9,-4.65+2.35),n(-.44,.44,-4.65-2.22,4.75,3.83,2.29,pc),t.roof(-.44,4.23,-4.65-2.22,4.92,.68,2.4,4.49,.1,3425643),pa(t,1.22,.54,-4.65-2.57,.74,3.72,1.87);let M=pa(t,-.74,.32,-4.65-1.8,.96,4.98,1.96,!0);return r.push(yo(e,-.74,M+.72,-4.65-1.8,12595768,1.27,.5)),pa(t,-1.23,.31,-4.65-3.22,.52,3.8,1.24),(b,S,E,w,T)=>{if(E!==x){for(let{paint:A,gold:L,crimson:U}of p){for(let P=0;P<L.length;P++)A.array[P]=bt(L[P],U[P],E);A.needsUpdate=!0}x=E,_.color.copy(m).lerp(v,E),y.material.color.copy(_.color),f.material.color.copy(_.color)}for(let{leaf:A,sign:L}of d)A.rotation.y=-L*S*1.448;let C=T?0:ze((w-.14)/.61)*(1-ze((w-1.13)/1.47)),R=E*S*(.63+.33*C+(T?0:.04*Math.sin(b*5.4)));y.material.opacity=(.111+.37*S)*(1-.7*E),f.material.opacity=.16+S*.68,g.material.opacity=R*.35,u.forEach(A=>A.material.opacity=R*.3),_.intensity=2+S*(8.15-3.1*E)+R*4.4}}function fc(e,t,r,i,n,a){e.drum(t,r,i,.12*n,n*.7,4664628,6);let s=a(),o=s>.72?[1453628,1593420,2650196]:s>.26?[1455672,2122583,5870940]:[2702660,3234640,5864257];for(let l=0;l<3;l++)e.drum(t,r+(.29+l*.46)*n,i,(.65-.12*l)*n,(.99-.07*l)*n,o[l],7,0,!1,a()*.82)}function C4(e,t,r,i,n,a){e.drum(t,r,i,.19*n,n*1.46,7355698,6,.12*n);for(let s=0;s<5;s++){let o=s*Et/5,l=Math.cos(o)*.51*n,c=Math.sin(o)*.52*n;e.beam([t,r+.66*n,i],[t+l,r+1.32*n,i+c],.074*n,6108463),e.stone(t+l,r+1.45*n,i+c,.71*n,.7*n,.74*n,s%2?12143661:14709293,o)}e.stone(t,r+1.94*n,i,n*.91,.79*n,n*.9,15834425,.22);for(let s=0;s<5;s++)e.stone(t+(a()-.5)*n*1.55,r+(1.82+a()*.4)*n,i+(a()-.5)*n*1.6,n*.39,n*.31,n*.45,16760149,s)}function S1(e,t){_1(e);let r=dt(e),i=tr(181),n=[],a=f1(e,r),{block:s,drum:o,beam:l}=r,c=fs(e,869984,4230297,16562544,-.77,-9.95),h=et(e,0,.07,0),d=dt(h),p=A4(h,d,n),x=v1(e);for(let f of[-1,1])a.sconce(f*2.054);d.flush(),h.scale.set(1,.766,1),s(0,-2.3,-6.24,22,2.61,5.54,7821413),s(0,.24,-5.15,20,.09,4.2,10912103);for(let f=0;f<11;f++){let _=.34-f*.026;for(let M=-2;M<=2;M++)s(M*1.01,_-.15,-3.18+.34*f,.995,.15,.33,Dt(14923136,.83+i()*.21));s(0,_+.012,-3.18+.34*f,2.69,.012,.338,8991549);for(let M of[-1,1])s(1.178*M,_+.026,-3.18+.34*f,.053,.012,.336,14987105);for(let M of[-1,1])f===2||f===3||(s(M*2.61,_-.38,-3.18+f*.34,.32,.63,.35,9925471),s(M*2.61,_+.23,-3.18+f*.34,.39,.12,.35,15118464))}for(let f of[-1,1]){let _=t?4.82:6.52,M=.5*(_+2.45);s(M*f,-.74,-2.55,_-2.4,.95,2.13,7229522);for(let b=0;b<5;b++){let S=-3.41+b*.416;s(f*M,.143,S,_-2.45,.14+(4-b)*.02,.403,b%2?11637880:11438196)}s(f*M,.126,-1.39,_-2.45,.27,.22,14267261);for(let b=0;b<5;b++){let S=f*(2.86+b*(_-3.26)/4);s(S,.32,-1.38,.22,.26,.21,13410418)}rr(e,f*(_-.9),.357,-2.4,2.82,2.16,16760648,.22)}let v=t?4.94:8.44,m=t?11.35:9.3;s(0,-1.43,(m+.02)*.5,v*2,1.48,m+.18,7498072),s(0,.033,(m+.02)*.5,v*2,.046,m+.18,6516300);let g=Math.ceil(m/.58);for(let f=0;f<g;f++){let _=.18+f*.58;for(let M=-11;M<=11;M++){let b=(M+(f%2?.5:0))*.805;if(Math.abs(b)>v-.31)continue;let S=Math.abs(b),E=S<2.09||[.8,4.45,7.86].some(C=>Math.abs(_-C)<1.15),w=E?10649712:6709611,T=Math.abs(S-2.13)<.29;S>v-1.3&&!E&&i()<.43||s(b,.076,_,.804,.04+i()*.013,.578,Dt(T?11769461:w,.86+i()*.24))}}for(let f=0;f<18;f++)for(let _ of[-1,1]){let M=.34+f*.523;if(M>m)continue;let b=_*1.62;s(b,.132,M,.038,.008,.52,12883552),f%3===0&&s(b,.137,M,.144,.01,.144,14922852,.78539)}let u=t?4.3:3.83;for(let f=0;f<8;f++){let _=f*Ct/4,M=(S,E,w)=>[S*Math.sin(_+E),w,u+S*Math.cos(_+E)],b=f%2?1.31:1.89;r.tri([M(.09,0,.14),M(.62,-.4,.14),M(b,0,.14)],11175783),r.tri([M(.09,0,.14),M(b,0,.14),M(.62,.4,.14)],7624536)}for(let f of[-1,1]){for(let _=0;_<21;_++){let M=-6.95+_*.93,b=f*((M<-.4?10.4:v)+i()*.9),S=M<-.4?1.23:i()*.53;r.stone(b,S-1.7,M,1.6,1.82,1.9,So[_%5],i()*Ct),r.stone(b,S-.06,M,1.15,.34,1.62,Dt(T4,.77+i()*.28),_),(_+(f<0?1:0))%6===1?C4(r,b+f*.37,S,M,.89+i()*.46,i):_%4!==2&&fc(r,b+f*.31,S,M,.75+i()*.72,i)}for(let _=0;_<13;_++){let M=f*(3.3+_*.8);r.stone(M,-.58,-4.18,1.04,1.26,1.09,So[_%So.length],i()*3),_%3===1&&M*f>6&&fc(r,M,.49,-4.12,.6+i()*.48,i)}for(let _=0;_<11;_++){let M=.62+_*.89;if(M>m)continue;let b=f*(v-.19);if(s(b,.09,M,.31,.25,.83,8480340),s(b,.34,M,.36,.06,.85,13019e3),_%3===1)for(let S=0;S<8;S++){let E=i()*6.28,w=i()*.63;r.stone(b+Math.sin(E)*w,.26,M+Math.cos(E)*w,.24,.24,.2,Dt(6920536,.7+i()*.5),E)}}for(let _ of[.35,3.62,6.93,9.9]){if(_>m)continue;let M=f*(v-.38);s(M,.1,_,.47,.7,.48,pc),s(M,.8,_,.56,.11,.58,_s)}for(let _=0;_<80;_++){let M=f*(v-1.07+i()*1.35),b=i()*m,S=.12+i()*.19;r.stone(M,.126,b,.085,S,.1,i()<.25?16169030:6782542,i()*Et)}for(let _=0;_<24;_++){let M=f*(1+i()*12);if(r.stone(M,-.99,m+.1+i()*1.8,1.4,1.06+i(),1.79,So[_%5],i()*Et),_%6===0){let b=i()+.74,S=!t&&Math.abs(M)<v;fc(r,M,.06,m+1.22,S?.26*b:b,i)}}}for(let f=0;f<27;f++){let _=(i()>.5?1:-1)*(10.8+i()*11),M=i()*13-7;r.stone(_,-.59,M,2,1.3+i()*2,2.8,So[f%4],i()*Et),fc(r,_,1.4,M,.77+i()*1.1,i)}r.flush();let y=[];for(let f=0;f<10;f++){let _=(f%2?1:-1)*(.68+i()*.39);rr(e,_,.27,-1.7+i()*.47,.49,.36,16764015,.14)}for(let f=0;f<8;f++){let _=-.16-f*.365,M=Ed(_)+.048,b=rr(e,0,M,_,1.5,.42,16760656,0);y.push(b)}return{floor:Ed,step(f,_){c(f);let M=_.gate||0;p(f,M,_.loss,_.age,_.still),x(f,_),a.update(f,_),n.forEach(b=>b(f)),y.forEach((b,S)=>b.material.opacity=ze(_.march*1.6-S*.085)*(.46+M*.42)*(1-_.loss))}}}var ma=[{sky:12111615,bounce:12940649,key:16765847,fog:12287364,accent:16761417,light:2.49,ambient:1.03},{sky:7916287,bounce:16755826,key:16766098,fog:480106,accent:6422495,light:1.91,ambient:1.27},{sky:9484525,bounce:6314640,key:10076668,fog:1585738,accent:16758113,light:1.31,ambient:1.08}];function w1(e,t){let r=new ns,i=new Hn(-12,12,8,-8,.05,120),n=new as(16770748,2.2),a=wt(),s=new We,o=new We,l=null;n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:48}),n.shadow.bias=-36e-5,n.shadow.normalBias=.022;let c=new Vl(14939391,15438952,1.9),h=new as(9364223,1.63);h.position.set(4,8,11),r.add(n,c,h);let d=0,p=0,x=0,v=0,m=1,g=!1,u=!1,y=0,f=null,_=0,M=0,b=null,S="",E,w,T,C,R=[],A=[],L=[],U="",P=0,z=-1,I=new Set,O=[],V=[],j=new Set,Z=[],ve=0,de=0,G=0,ie=0,le=!1,ue=0,K=null,te=null,se=!1,N=0,me=null,Ae=!1,Ve=0,Te=0,Ce=0,pe=0,ye,Ke=[],Ee=null,nt=-9,B=0,D=null,Y=-1,ee=[],oe=null,ae,be=!1,Me=!0,Ge=1,je=U0(),xe=()=>g?.012:_===0?.097:.038,Se=[S1,r1,h1];function Ue(k){let W=k.clone().project(i);return{x:(W.x+1)*d*.5,y:(1-W.y)*p*.5}}function $e(){le=!1,de=xe(),ie=0}function Re(){Ke=L.map(ne=>({i:ne,x:R[ne].target.x,height:R[ne].height,radius:R[ne].radius})),ye=V0(d,p,m,g,u,_,Ke,ve);let k=(x+7)/p,W=(v-24)/p,$=Math.max(...A.map(ne=>ne.z)),J=Math.sin(ye.pitch)*$*m/p;ye.horizon=Math.min(ye.horizon+.038,W-J-.012),ye.top=k,ye.bottom=W,ye.screenFocus=(k+W)*.5+.034,ye.targetH=Math.max(ye.targetH,2.55/Math.max(.36,(W-k)*.75)),Ee&&(Ee.eye=q(Ee.ids))}function at(k,W,$=0){if(se||Ae){me=null,N=0;return}if(Math.abs(k-N)<1e-4){me=null,N=k;return}me={from:N,to:k,span:W,start:y+$}}function q(k){return q0(ye,_,k.map(W=>({i:W,...A[W],height:R[W].height,radius:R[W].radius})))}function Pe(k){if(se||Ae)return;if(!k){if(!Ee)return;if(N<.001){N=0,Ee=me=null;return}(me?.to!==0||me.start>y)&&(at(0,Math.max(.24,.48*N)),me&&(me.eye=K));return}$e();let W=q(k.ids),$=!!(Ee&&K&&N>5e-4),J=k.action==="speech",ne=$?X0(K,W):J?.92:Math.max(1.14,1.02+Math.abs(W.angle-ye.yaw)*.49);Ee={...k,eye:W,span:J?1.02:ne},$?me={from:N,to:1,start:y,span:ne,eye:K}:(N=0,at(1,ne,J?.045:.09))}function Ie(){if(!me||y<me.start)return;let k=qt((y-me.start)/me.span);me.progress=lc(k),N=bt(me.from,me.to,me.progress),!(k<1)&&(me=null,N===0?Ee=null:Ee&&at(0,Ee.span+.135,Ee.hold))}function Ze(){ye.yaw=ve;let k=Pd(ye,_===0&&!Ee?N:0);if($0(k,(ve-xe())*(1-N),_===0&&M>=6,G*(1-N),g),_===0&&!Ee&&Te>0){let ne=Te*Ve*N;k.height*=1+(g?.047:.236)*ne,k.ty+=(g?.19:.405)*ne}let W=me?.eye,$=me?.recover,J=$&&y<$.start+.44?Dd($.eye,k,lc((y-$.start)/.44)):W?Dd(W,me.to===1&&Ee?Ee.eye:k,me.progress||0):Ee?Z0(k,Ee.eye,N):k;K=J,W0(i,J),r.fog&&(r.fog.color.set(_===0?7828106:ma[_].fog),r.fog.near=J.depth+(_===0?1.7:1.84),r.fog.far=J.depth+(_===0?17:20))}function we(k,W,$=!0){let J=T.floor(W.z,W.x);k.root.position.set(W.x,J,W.z),k.home=wt(W.x,J,W.z),k.face=-Math.atan2(W.x,8)*.74,k.facing=k.root.rotation.y=k.face,k.target=k.home.clone(),k.start=k.home.clone(),k.mark.position.set(0,.015,0),k.motion=null}function fe(){w&&ms(w),w=et(r),E=Sd();let k=ma[_];c.color.set(k.sky),c.groundColor.set(k.bounce),c.intensity=k.ambient,n.intensity=k.light,l=null,h.intensity=_===0?1.91:1.68,h.color.set(_===0?10220031:_===1?8899071:16765081),r.fog=new Pm(k.fog,47.7,69.5),C=Y0(w,_,g),A=T0(_,M,g),T=Se[_](w,g,A),R=A.map((W,$)=>{let J=b.seats[$].avatar>=0,ne=rc(w,b.seats[$].avatar,C0(_,M,g),_===2);ne.i=$,ne.vacant=!J;let _e=new oa().setFromObject(ne.body,!0);return ne.height=_e.max.y,ne.radius=Math.max(.526,(_e.max.x-_e.min.x)*.55),_===0&&(ne.props=K0(ne)),_===2&&(ne.gun=d1(ne),ne.body.traverse(Gn)),ne.shadow=rr(ne.root,0,.012,0,1.34,.89,1839653,.64,!0),ne.mark=rr(ne.root,0,.03,0,2.9,2.46,k.accent,0),we(ne,W),ne}),Ye=Vt(w,0,_===0?1.18:1.37,_===0?-3.16:-3.85,5.34,k.accent,0),ee=[]}let Ye;function rt(k,W,$,J,ne=!1){if(!(k>0&&W>0))return;let _e=g;d=k,p=W,x=Math.max(0,$),v=p-Math.max(0,J);let ge=ne?p+Math.min(214,d*.54):p;g=d/ge<.815||d<535&&d<ge*1.03,u=p<665,m=Math.min(R0(d,ge),(v-x-29)/12.8),m=Math.max(8,m),b&&(_e!==g?(fe(),Ci()):Re())}let jt=k=>-k.target.x*.27;function Pt(k,W=!1){let $=k?E0(L.length,g):L.map(ge=>R[ge].home),J=R.map(ge=>ge.root.position.clone()),ne=$.map(ge=>wt(ge.x,T.floor(ge.z,ge.x),ge.z)),_e=W||se?null:Ld(J,L,ne,g);ue=0,L.forEach((ge,Le)=>{let Ne=R[ge];if(Ne.start.copy(J[ge]),Ne.target.copy(ne[Le]),Ne.motion=null,Ne.hello=null,!_e)Ne.root.position.copy(Ne.target),Ne.facing=Ne.root.rotation.y=k?jt(Ne):Ne.face;else{let Oe=_e.get(ge);Ne.motion={trip:Oe,at:y},ue=Math.max(ue,Oe.delay+Oe.duration)}})}function Ar(k=!1){Pt(!0,k)}function Ur(){$e(),ve=xe(),G=N=0,me=Ee=K=null,f=null}function Ci(){Ur(),Me=!0,Ge=1,be=!1,P=y-12,ue=B=0,nt=-9,D=null;for(let k of R)we(k,A[k.i]),k.hello=k.ping=null,k.fadeLevel=0;E=Sd(),U=sc(b),b.departure&&!b.verdict&&Ar(!0),b.verdict&&(be=!0),Ve=Ce=["win","lose"].includes(U)?1:0,Te=pe=U==="lose"?1:0,Re()}function Qi(k){U=k,pe=Te,Ce=Ve,P=y}function jo(){$e();let k=!!Ee&&N>.001;if(Ar(se),Re(),Qi("march"),Ee=null,se||Ae)return;if(k){for(let $ of L)R[$].motion.at+=.46;ue+=.46}let W=j0(ye,Ke,ue,($,J)=>{let ne=R[$.i];return ne.motion?Mo(ne.motion.trip,Math.max(0,J+y-ne.motion.at)):ne.target},T.floor);k&&(N=0,me=null),at(1,W.span,Math.max(k?.48:0,W.delay)),k&&(me.recover={eye:K,start:y}),ue=Math.max(ue,W.span+W.delay)+.08}let Ws=1.1,Ea=1.14;function qo(){be=!0;let k=L;if(!k.length)return;try{Pt(!1,se)}catch{for(let $ of k)we(R[$],A[$]);return}let W=Math.max(1,ue/Ea);for(let $ of k)if(R[$].motion){R[$].motion.at=P+Ws;let J=R[$].motion.trip;J.duration/=W,J.delay/=W}}function Cn(){(N||Ee||me)&&Ur();for(let k of R)(k.motion||k.root.position.distanceToSquared(k.home)>1e-4)&&we(k,A[k.i]),k.fadeLevel=0}function Xo(k,W={}){if(!k||k.n<1||k.id<0||k.id>2)return;let $=b,J=k.id+"|"+k.n+"|"+k.seats.map(Xe=>Xe.avatar).join("."),ne=S!==J;if(!ne&&!W.restore&&$&&k.seq<$.seq)return;let ge=ne||!$||$.phase==="waiting"&&k.phase!=="waiting"||W.restore;S=J,b=k,_=k.id,M=k.n;let Le=Z,Ne=!!oe;Z=W.chosen||[],oe=W.interactive||null;let Oe=!!W.still,Je=!!W.lock,pt=Oe&&!se||Je&&!Ae;if(se=Oe,Ae=Je,z=k.focus,I=new Set(k.seats.map((Xe,xt)=>Xe.out?xt:-1).filter(Xe=>Xe>=0)),V=k.route,j=new Set(k.done),O=k.caught,L=k.team.slice(),te=k.result<0?null:k.result,ne&&fe(),_===0&&L.sort((Xe,xt)=>A0(A[Xe],A[xt])||Xe-xt),ge){Ci();return}pt&&(Ur(),se&&k.departure&&(be?Cn():Ar(!0)));let lt=$.phase!==k.phase||k.seq!==$.seq;oe&&(!Ne||lt)&&Cn();let Lt=sc(k)==="speak",ht=k.done.filter(Xe=>!$.done.includes(Xe));for(let Xe of ht)R[Xe].ping=y,Lt&&!k.ordered&&!se&&(R[Xe].hello=y);if(k.phase==="select")for(let Xe of Z)Le.includes(Xe)||(R[Xe].ping=y,js(Xe));k.total>$.total&&k.phase===$.phase&&(nt=y);let He=k.action&&k.action.no!==$.action?.no;if(!lt&&!He&&k.focus===$.focus)return;if(Re(),k.departure){if(k.verdict)be=!1,(!$.departure||U==="march")&&Ar(!0),Ee=null,Re(),Qi(k.verdict),!se&&!Ae&&(N<.95?at(1,.55):me=null);else if(!$.departure)try{jo()}catch{Ar(!0),Qi("ready"),Ur()}return}$.departure&&(Cn(),be=!1);let Bt=sc(k);if(Qi(Bt),!oe)if(Lt&&k.ordered&&z>=0&&!W.aiming)Pe({ids:[z],hold:1.72,action:"speech"});else if(_===1&&k.verdict&&te!=null)Pe({ids:[te],hold:1.3,action:k.verdict});else if(_===2&&k.duel&&k.duel.every(Xe=>Xe>=0))(!$.duel||k.duel.join()!=$.duel.join())&&Pe({ids:k.duel,hold:1.25,action:"pair"});else if(_===2&&He){let Xe=k.action.by;Xe>=0&&(R[Xe].ping=y);let xt=V.find(ri=>ri.from===Xe);Y=Xe,D=null,B=y+1.04,xt&&["take","aim","taser"].includes(k.action.kind)?(D=xt.to,B=y+2.32,Pe({ids:[xt.from,xt.to],hold:.86,action:"pair"})):Pe(null)}else Pe(null)}function js(k){let W=R[k];W&&!W.vacant&&!se&&!I.has(k)&&!W.motion&&(W.hello==null||y-W.hello>=1.36)&&(W.hello=y)}function du(k,W){if(Ae||se||U==="march")return;if(N>.001||Ee){Pe(null);return}le=!0;let $=G0(k,W,g);de=xe()+$.yaw,ie=$.tilt}function fu(){(Ee||N>0)&&Pe(null)}function pu(k){if(!Ee)return!1;if(k.gun&&V.some(Le=>Le.from===k.i))return!0;let W=i.top-i.bottom,$=Le=>Ue(Le.root.position.clone().add(wt(0,Le.height*.55,0))),J=$(k),ne=p/W,_e=Ue(k.root.position).y-Ue(k.root.position.clone().add(wt(0,k.height,0))).y,ge=Ee.ids.map(Le=>$(R[Le]));if(Ee.action==="speech"){let Le=R[Ee.ids[0]],Ne=Ue(Le.root.position),Oe=Ue(Le.root.position.clone().add(wt(0,Le.height,0)));if((J.x<_e*.33||J.x>d-_e*.33)&&_e>(Ne.y-Oe.y)*.865)return!0}if(ge.length===2){let[Le,Ne]=ge,Oe=Ne.x-Le.x,Je=Ne.y-Le.y,pt=qt(((J.x-Le.x)*Oe+(J.y-Le.y)*Je)/(Oe*Oe+Je*Je||1)),lt=Math.hypot(J.x-Le.x-pt*Oe,J.y-Le.y-pt*Je),Lt=A[Ee.ids[0]].side===A[Ee.ids[1]].side,ht=A[Ee.ids[0]].z,He=A[Ee.ids[1]].z;if(Lt&&A[k.i].side===A[Ee.ids[0]].side&&A[k.i].z>Math.min(ht,He)&&A[k.i].z<Math.max(ht,He)||lt<Math.max(ne*1.43,_e*.76+10)||_e>ne*1.98||J.y>p*.63||Math.abs(ht-He)>5.5)return!0}return J.y+_e*.45>p*.78||_e>p*.52?!0:ge.some(Le=>Math.abs(Le.x-J.x)<ne*1.61&&Math.abs(Le.y-J.y)<ne*2.16)}function mu(k,W,$){let J=k.i,ne=k.root.position,_e=!oe&&L.includes(J)||_===0&&U==="select"&&Z.includes(J),ge=J===z&&!oe,Le=_===0&&!Ee&&["march","ready","win","lose","back"].includes(U),Ne=Le?_e:!!Ee?.ids.includes(J),Oe=Ne?0:ze((N-.18)/.46),Je=N>.055&&Ee,pt=!Ne&&Je&&pu(k),lt=Le||pt?Oe:0,ht=Ee?.action==="speech"&&N>.18&&!se?bt(k.fadeLevel||0,lt,1-Math.exp(-$*(Ne?27:19))):lt,He=k.fadeLevel=ht>.994?1:ht<.006?0:ht,Bt=He>=1;k.root.visible=!Bt&&!k.vacant;let Xe=Ne?0:ze((N-.024)/.164);if(k.shadow.material.opacity=.64*(1-He),k.fade&&k.fade(1-He),Bt){ee[J]=null,k.cover=null;return}let xt=_===2&&V.find(jr=>jr.from===J),ri=xt&&R[xt.to].root.position,ar=0,kr=k.face;if(k.motion){let{trip:jr,at:xu}=k.motion,_u=W-xu,Aa=Rd(jr,_u);if(ne.copy(Mo(jr,_u)),_u>=jr.delay&&Aa<1){ar=Math.sin(Aa*jr.length*5.17)*Math.min(1,Math.sin(Ct*Aa)*4);let Zf=jr.sample(Aa-.018),Yf=jr.sample(Aa+.018);kr=Math.atan2(Yf.x-Zf.x,Yf.z-Zf.z)}ne.y=T.floor(ne.z,ne.x)+.069*Math.abs(ar),(Aa>=1||se)&&(k.motion=null,ne.copy(k.target),Le&&_e&&!be&&(kr=jt(k)))}else Le&&_e&&!be&&(kr=jt(k));_===1&&(kr=k.face*1.6,Ne&&(kr=bt(kr,-Math.sign(ne.x)*.92,N))),_!==1&&Ee?.action==="speech"&&Ne&&(kr=bt(k.face,Ee.eye.angle,N)),xt&&(kr=Math.atan2(ri.x-ne.x,ri.z-ne.z));let Wt=kr-k.facing;k.facing+=Math.atan2(Math.sin(Wt),Math.cos(Wt))*(se?1:1-Math.exp(-11*$)),k.root.rotation.y=k.facing;let Cr=se?0:Math.sin(W*1.59+J*1.72),Gr=k.ping!=null&&W-k.ping<.89&&!se?Math.pow(1-(W-k.ping)/.89,2):0,Yt=I.has(J);if(k.head.rotation.z=k.body.rotation.y=k.left.rotation.y=k.right.rotation.y=0,k.head.rotation.y=Yt?-.42:Cr*.065,k.head.rotation.x=Yt?.29:Cr*.025,k.body.position.y=Yt?-.028:Cr*.009,k.left.rotation.z=-.115-(U==="speak"&&ge?.19:0),U==="speak"&&ge&&!se&&(k.left.rotation.z-=N*(.216+.082*Math.sin(3.8*W))),k.right.rotation.z=.13,k.left.rotation.x=ar*.62,k.right.rotation.x=-ar*.62,k.gun){let jr=xt?1:0;k.cock=se?jr:bt(k.cock||0,jr,1-Math.exp(-11*$)),k.right.rotation.z=.15*(1-k.cock),k.right.rotation.x=-k.cock*Ct*.492,k.gun.wrist.visible=!!xt}if(!se&&!Yt&&k.hello!=null&&!k.motion&&(W-k.hello>=1.39?k.hello=null:N0(k,K,W,_e&&Le)),k.props){let jr=U==="march"&&!Ae&&!se?ze((N-.62)/.29):1,xu=Le&&_e&&!k.motion&&!be?jr:0;k.props(se?0:W,xu,L.indexOf(J),L.length,Te,Ve*(1-Te))}k.footA.rotation.x=-ar*.71,k.footB.rotation.x=ar*.71;let Nr=!!oe&&oe.includes(J),qs=_e||ge&&_!==2;k.mark.material.opacity=Yt?0:(qs?.71:Nr?.22:0)+Gr*.43;let $r=Ue(ne),vu=Ue(ne.clone().add(wt(0,k.height+.03,0))),sv=xt&&Ue(ri.clone().add(wt(0,.86,0))).y>$r.y-2,Xf=Math.max(9,($r.y-vu.y)*.395)+2;k.cover=k.root.visible?{left:$r.x-Xf,right:$r.x+Xf,top:vu.y-3,bottom:$r.y+2}:null;let ov={picked:Z.includes(J),team:!oe&&L.includes(J),focus:ge||Ne&&N>.81,candidate:b.seats[J].tag==="候选",done:j.has(J),eligible:Nr,dim:!!oe&&!Nr},lv=N>.82&&Ne;ee[J]=je.block(ae,J,b,ov,{foot:$r,tip:vu,down:sv,alpha:(1-Xe)*Ge,close:lv,hidden:Xe>=1,compact:Le&&_e&&!be,walk:!!k.motion},{w:d,h:p,bottom:v,head:x,scale:m,zoom:N,narrow:g,id:_})}function Zo(k=!1){if(_!==2||!V.length)return;w.updateMatrixWorld(!0);let W=new Map;for(let J of V){let ne=R[J.from],_e=R[J.to],ge=ne.gun;if(!ne?.root.visible||!_e)continue;let Le=V.some(xt=>xt.to===J.from&&xt.from===J.to),Ne=ge.wrist.getWorldPosition(wt()),Oe=Le?_e.gun.wrist.getWorldPosition(wt()):_e.root.position.clone().add(wt(0,.873,0)),Je=Oe.clone().sub(Ne).normalize(),pt=wt(0,1,0).cross(Je).normalize(),lt=Je.clone().cross(pt),Lt=new kt().makeBasis(pt,lt,Je);if(ge.hand.quaternion.setFromRotationMatrix(Lt).premultiply(ge.wrist.getWorldQuaternion(new _i).invert()),ge.hand.updateMatrixWorld(!0),!_e.root.visible)continue;let ht=Ue(ge.tip.getWorldPosition(wt())),He=Ue(Oe),Bt=wt().setFromMatrixColumn(i.matrixWorld,0).multiplyScalar(.56),Xe=Ue(Oe.clone().add(Bt));W.set(J.from,{a:ht,b:He,reciprocal:Le,inset:Math.hypot(He.x-Xe.x,He.y-Xe.y)+1.4})}if(k)return;let $=ee.map(J=>J?.visible?{left:J.left-2,right:J.right+2,top:J.top-2,bottom:J.bottom+2}:null);for(let J of V){let ne=W.get(J.from);if(!ne)continue;let _e=F0(J.from,J.to,ne.reciprocal,b.duel);if(!_e)continue;let ge=Ee&&Ee.ids.includes(J.from)&&Ee.ids.includes(J.to),Le=J.from===z||ne.reciprocal&&J.to===z,Ne=(ge?1:1-ze(N/.44))*(V.length>2&&!Le?.75:1);if(Ne<.015)continue;let Oe=ne.reciprocal?W.get(J.to)?.a:ne.b;if(!Oe)continue;let Je=[];for(let lt of R)lt.i!==J.from&&lt.i!==J.to&&lt.root.visible&&lt.cover&&Je.push(lt.cover),$[lt.i]&&Je.push($[lt.i]);let pt=ne.reciprocal?3:ne.inset;O0(ae,z0(ne.a,Oe,pt,_e.both),Je,Ne*_e.weight,g)}}function gu(k,W){if(!b||!W||!d||!p)return[];ae=W;let $=f==null?0:qt((k-f)/1e3,0,.175),J=l==null;if(J||f==null||Math.abs(k-l)>=15e3){let Xe=oc(),xt=_===0?.62:_===1?.29:.13;l=k,a.set(12*Xe.x,12+8*Xe.altitude,4),s.set(ma[_].key).lerp(o.set(11323903),xt*(1-Xe.day)).lerp(o.set(16755817),xt*Xe.warmth).lerp(o.set(16775665),xt*Xe.white)}let ne=J||se?1:1-Math.exp(-$*1.8);n.position.lerp(a,ne),n.color.lerp(s,ne),y+=$,f=k;let _e=y,ge=y-P;Ie(),U==="march"&&ge>=ue&&(Qi("ready"),ge=0),_===0&&(U==="win"||U==="lose")&&!be&&(ge>=.99&&N>.001&&!me&&at(0,1.02),ge>=Ws&&qo());let Le=1-Math.exp(-(le?13:8.4)*$);if(ve+=Le*(de-ve),G+=Le*(ie-G),_===0){let Xe=U==="win"||U==="lose";Ve=bt(Ce,Xe?1:0,se?1:ze(ge/(Xe?1.06:.66))),Te=bt(pe,U==="lose"?1:0,se?1:ze(ge/(Xe?.46:.73)))}if(_===0){let Xe=Te*Ve;c.intensity=ma[0].ambient*(1-.49*Xe),n.intensity=ma[0].light*(1-.42*Xe),h.intensity=1.91*(1-.17*Xe)}Ze();let Ne=U==="march"?ze(ge/Math.max(.1,ue)):["ready","win","lose"].includes(U)?1:0,Oe=!se&&_===2&&y<B,Je=T.step(se?0:y,{shot:N,eye:K,w:d,h:p,header:x,gate:Ve,publicAim:Oe?D:null,march:Ne,loss:Te,focus:Oe?Y:z,selected:L,gone:I,state:Oe?D==null?"noted":"armed":U,history:O,age:ge,active:te,spoken:j,still:se,snapLights:Me,dt:$,subjects:Ee?.ids||[],fixed:se||Ae,onThunder:t,cast:_===2?R:null,height:R[Oe?Y:z]?.height});if(Me=!1,C&&C(se?0:y,K.pitch,Je),_===2){let Xe=Je*(1-.33*N);c.intensity=ma[2].ambient+Xe*.87,n.intensity=ma[2].light+Xe*1.51,h.intensity=1.044+Xe*.067}Ye.material.opacity=_<2&&!se&&y-nt<1.04?.84*(1-ze((y-nt)/1.04)):0;let pt=_===0&&b.departure&&!se,lt=pt&&(U==="march"||me||b.verdict&&!be||L.some(Xe=>{let xt=R[Xe];return xt.motion||Math.cos(xt.facing-(be?xt.face:jt(xt)))<.996}));Ge=pt?lt?0:qt(Ge+$*7):1;for(let Xe of R)mu(Xe,_e,$);k0(ee,d,x,v);let ht=_===1&&ge<4.4&&te!=null&&(U==="caught"||U==="miss")?R[te]:null,He=E(_e,!!ht,ht?.root.position,se,Ae||se,ht?.height),Bt=()=>{Zo();for(let Xe of ee)Xe&&je.draw(ae,Xe,He?.power||0)};return _===2&&V.length&&Zo(!0),e(r,i,_,_e,He,N,Je),Bt(),ee}function F(){f=null,$e()}function Q(){w&&ms(w),w=null,R=[],b=null,ee=[],ae=null,n.shadow.dispose?.()}return{accept:Xo,resize:rt,frame:gu,wave:js,pan:du,release:$e,pause:F,overview:fu,dispose:Q,hit:(k,W)=>D0(ee,k,W),zoom:()=>N,active:()=>!se&&(!!me||!!Ee||U==="march"||!!le||R.some(k=>k.motion||k.hello!=null)||y-P<2.5),view:()=>({phase:U,zoom:N,focus:z,gate:Ve,loss:Te,actors:R.map(k=>[k.root.position.x,k.root.position.z])})}}function mc(e,t=!1){if(t)return M0(e);let r={alpha:!0,antialias:!0,powerPreference:"high-performance"},i=e.getContext("webgl2",r);if(!i)throw Error("Use software surface");let n=new Qm({canvas:e,context:i,...r});return n.shadowMap.enabled=!0,n.shadowMap.type=Xh,n.outputColorSpace=or,n.setClearColor(0,0),[n,b0(n)]}function Od(e,{paused:t,thunder:r,preview:i=!1}={}){let n=e.parentElement,a=e.closest(".parlor"),s=document.createElement("canvas"),o=document.createElement("canvas"),l=o.getContext("2d");e.replaceChildren(s,o);let c=null,h,d,p,x=!0,v=!1,m=0,g=0,u=!0,y=null,f=null,_=[],M,b=0,S=0,E=0,w=0,T=0,C=!0,R=!1,A=1,L=[];function U(K,te,se,N){K.addEventListener(te,se,N),L.push(()=>K.removeEventListener(te,se,N))}function P(K){if(c){try{h.dispose?.(),c.dispose()}catch{}c=null}if(K){let te=document.createElement("canvas");e.replaceChildren(te,o),[d,h]=mc(te,!0)}else[c,h]=mc(s),d=c;e.dataset.surface=c?"gl":"cpu",S=0,E=0,u=!0}try{P(!1)}catch{P(!0)}p=w1((...K)=>h(...K),r);function z(){let K=e.getBoundingClientRect(),te=Math.round(K.width),se=Math.round(K.height);if(!se||!te)return!1;let N=i?null:n.querySelector(".board-inner");if(!i&&!N)return!1;let me=N?.getBoundingClientRect()||K;return w=Math.max(0,me.top-K.top),T=Math.max(0,K.bottom-me.bottom),A=Math.min(devicePixelRatio||1,2,1700/Math.max(te,se)),(S!==te||E!==se)&&(S=te,E=se,d.setPixelRatio(c?Math.min(A,1.75):A),d.setSize(te,se,!1),o.width=Math.round(A*te),o.height=Math.round(A*se)),p.resize(te,se,w,T),f&&(f.style.cssText="left:"+(K.left-me.left)+"px;top:"+(K.top-me.top)+"px;width:"+te+"px;height:"+se+"px"),u=!1,!0}function I(K){for(let[te,se]of _.entries()){let N=K[te],me=!!N?.visible;if(se.hidden===me&&(se.hidden=!me),!me)continue;let Ae=Math.floor(Math.min(N.left,N.x)),Ve=Math.floor(Math.min(N.top,N.y)),Te=Math.ceil(Math.max(N.right,N.x+N.w)),Ce=Math.ceil(Math.max(N.bottom,N.y+N.h)),pe="left:"+Ae+"px;top:"+Ve+"px;width:"+(Te-Ae)+"px;height:"+(Ce-Ve)+"px";se._bounds!==pe&&(se._bounds=pe,se.style.cssText=pe)}}function O(){m&&cancelAnimationFrame(m),m=0,C=!1,p.pause(),M=null}function V(){return document.hidden||t?.()||!e.isConnected}function j(){if(x){if(c)try{P(!0),Z(performance.now());return}catch{}O(),v=!0,e.hidden=!0,n.classList.remove("painted");for(let K of _)K.hidden=!1,K.style.cssText=""}}function Z(K){if(u&&!z())return;l.setTransform(A,0,0,A,0,0),l.clearRect(0,0,S,E);let te=p.frame(K,l);i||I(te),n.classList.add("painted"),e.dataset.camera=p.zoom()>.06?"focus":"overview",g=K}function ve(K){if(m=0,!x||v)return;if(V())return O();let te=y?.options.still?6:c?p.active()?40:24:12;if(u||K-g>=1e3/te)try{Z(K)}catch(se){console.warn("Scene fallback",se.name),j()}!v&&!y?.options.still&&de()}function de(){!x||v||!y||V()||(C||(C=!0,u=!0),m||(m=requestAnimationFrame(ve)))}let G=typeof ResizeObserver<"u"?new ResizeObserver(()=>{u=!0,de()}):null;G?.observe(e);function ie(K,te={}){if(!x)return;let se=n.querySelector(".scene-keys");if(f!==se&&(G?.disconnect(),G?.observe(e),f=se,f&&G?.observe(f.parentElement),_=f?[...f.children]:[],u=!0),!v){y?.options.chosen?.length&&!te.chosen?.length&&V()&&l.clearRect(0,0,o.width,o.height),y={view:K,options:te};try{if(u&&!z())return;p.accept(K,{...te,restore:te.restore||R}),R=!1,V()||Z(performance.now())}catch(N){console.warn("Scene update fallback",N.name),j()}de()}}function le(K){let te=e.getBoundingClientRect();return[K.clientX-te.left,K.clientY-te.top]}U(n,"pointerdown",K=>{!K.isPrimary||K.button!==0||K.target.closest(".seat")||!i&&!K.target.closest(".board-inner")||(M={x:K.clientX,y:K.clientY,k:K.pointerId})}),U(n,"pointermove",K=>{if(!M||K.pointerId!==M.k)return;let te=K.clientX-M.x,se=K.clientY-M.y;Math.hypot(te,se)<5&&!M.gesture||(M.gesture||n.setPointerCapture?.(K.pointerId),M.gesture=!0,p.pan(te/S,se/E))});let ue=()=>{M&&(M.gesture&&(b=performance.now()+308),M=null,p.release())};return U(n,"pointercancel",ue),U(n,"pointerup",ue),U(n,"lostpointercapture",ue),U(n,"click",K=>{if(v||V()||K.detail===0||!i&&!K.target.closest(".board-inner"))return;if(performance.now()<b){K.stopPropagation();return}let te=_.indexOf(K.target.closest(".seat")),se=p.hit(...le(K))||(te<0?null:{index:te,label:!1});if(!se){p.zoom()>.01&&p.overview(),K.stopPropagation();return}let N=_[se.index];if(i||!se.label&&!y.options.aiming&&(N?.dataset.act==="guestInfo"||N?.dataset.act==="seat"||N?.dataset.act==="removeBot"||!N?.dataset.act)){p.wave(se.index),K.stopPropagation(),de();return}if(!N||N.tagName!=="BUTTON"||N.disabled){K.stopPropagation();return}K.target.closest(".seat")!==N&&(K.stopPropagation(),N.click())},!0),U(s,"webglcontextlost",K=>{K.preventDefault(),x&&c&&j()}),U(document,"visibilitychange",()=>{document.hidden?(R=!0,O()):(y&&ie(y.view,{...y.options,restore:!0}),de())}),U(window,"resize",()=>{u=!0,de()}),{update:ie,overview:p.overview,refresh(){V()?O():de()},dispose(){x&&(x=!1,O(),G?.disconnect(),L.forEach(K=>K()),p.dispose(),h.dispose?.(),c&&(c.dispose(),c.forceContextLoss?.()),e.replaceChildren(),n.classList.remove("painted"))}}}var vc=10380867,ci=15841890,Pr=16767627,To=1842476,Wr=16764530,ga=8384228,gc=16734012,R4={avalon:{rock:5588545,stone:15055475,base:3616836,edge:16300370,water:4032143,bright:16767866},undercover:{rock:2114635,stone:7391930,base:1125434,edge:14791533,water:1402741,bright:9764850},cipher:{rock:2434619,stone:13396818,base:2236727,edge:13533271,water:3159628,bright:16740430}},Wn={avalon:{title:"日蚀王庭",name:"阿瓦隆",yaw:-.42,pitch:.4,sky:"#ffb44b",light:"#ffdc85",dark:"#54251b"},undercover:{title:"假面之夜",name:"谁是卧底",yaw:-.35,pitch:.37,sky:"#46dfd3",light:"#b2fff5",dark:"#0a464e"},cipher:{title:"雾港警署",name:"无间风云",yaw:.38,pitch:.38,sky:"#ff5049",light:"#ffd7a2",dark:"#641525"}};function L4(e,t){let{drum:r,at:i,box:n}=e,a=R4[t];r(0,-57,0,123,13,vc,24,153,H),r(0,-44,0,156,7,a.base,24,158),r(0,-37,0,160,4,ci,32,171,H),r(0,-33,0,171,20,a.base,32,187),r(0,-16,0,185,4,a.edge,32,190,H),r(0,-12,0,189,10,To,40,189),r(0,-3,0,190,3,Pr,48,188,H),r(0,0,0,184,1,a.water,48,184,go);let s=Bn(208),o={avalon:[8436653,2910580,3571856,16109193],undercover:[3185049,1261399,1997184,16502149],cipher:[6699077,1910585,8533048,16747097]}[t];for(let l=0;l<320;l++){let c=s()*ct,h=60+s()*112,d=Math.cos(c)*h,p=Math.sin(c)*h,x=2+s()*14,v=.5+s()*1.6,m=o[l%13===0?3:l%3];e.face([[d-x,1.2,p],[d,1.2,p+v],[d+x,1.2,p],[d,1.2,p-v]],m,l%13===0?Qe:0)}for(let l=0;l<36;l++)i(0,0,0,ct*l/36,()=>{let c=l%3===0;n(0,c?-11:-9,189,c?5:2,c?7:3,2,c?a.bright:a.edge,c?Qe:H),c&&n(0,-29,180,17,8,3,a.edge,H)})}function ys(e,t,r,i,n,a=3233600){let{drum:s}=e;s(t,r,i,n*.05,n*.45,5718832,5);for(let o=0;o<3;o++)s(t,r+n*(.18+o*.2),i,n*(.23-o*.035),n*.42,o===2?a+791046:a,7,0)}function gn(e,t,r,i,n=1,a=Wr){let{drum:s,glow:o}=e;s(t,r,i,3*n,20*n,vc,6,1.4*n,H),s(t,r+18*n,i,3*n,8*n,a,6,4*n,Qe),s(t,r+26*n,i,5*n,5*n,ci,6,0,H),o(t,r+22*n,i,24*n,a,.77)}function wo(e,t,r,i,n,a,s,o,l=!1){for(let c=0;c<n;c++)e.at(0,0,0,ct*c/n,()=>{e.pane(0,t,r,a+3,s+2,To,0),e.pane(0,t+1,r+.6,a,s,o),l&&e.face([[-a/2,t+s,r+.6],[a/2,t+s,r+.6],[0,t+s+6,r+.6]],o,Qe),c%2===0&&e.glow(0,t+s*.5,i,a*2.3,o,.42)})}function I4(e,t){let{at:r,drum:i,box:n,glow:a,beam:s,flag:o,accent:l}=e,c=Bn(781),h=3360090,d=14069369,p=15648130;i(0,1,-13,127,43,6837579,14,114,0,9275991);for(let v=0;v<18;v++){let m=v*ct/18,g=112+c()*19,u=15+c()*28,y=Math.cos(m)*g,f=Math.sin(m)*g-13;f>58&&Math.abs(y)<42||(i(y,1,f,24+c()*10,u,c()>.4?10188628:7561547,6,18+c()*11,0,8881736,m),v%3!==1&&ys(e,y,u,f,27+c()*24))}i(0,42,-14,108,5,p,12,106,H),i(0,47,-14,100,4,8546379,12,99,0,13738352);function x(v,m,g,u,y,f,_=Wr,M=!1){r(v,g,m,0,()=>{let b=u>=20?10:8;i(0,0,0,u+4,7,vc,b,u+2,H),i(0,7,0,u,y-7,d,b,u*.88),i(0,y-8,0,u,4,Pr,b,u,H),i(0,y-4,0,u,5,6638404,b,u+3),i(0,y,0,u+4,4,p,b,u+3,H),wo(e,y-27,u*.93,u,b,u*.19,12,_,!0),y>80&&(i(0,y-50,0,u,3,ci,b,u,H),wo(e,y-81,u*.94,u,b,u*.17,17,16689225,!0)),i(0,y+4,0,u+6,f*.78,h,b,u*.21),i(0,y+4+f*.78,0,u*.27,f*.22,ci,b,0,H);for(let S=0;S<b;S+=2){let E=ct*S/b;s([Math.sin(E)*(u+5),y+5,Math.cos(E)*(u+5)],[0,y+f+5,0],.95,Pr,3,H)}i(0,y+f+3,0,1.3,M?24:8,Pr,5,1,H),M?o(0,y+f+26,0,36,"#c23c28"):a(0,y+f+11,0,8,Pr,.53)})}i(-7,50,-34,56,56,9855821,8,51),i(-7,106,-34,54,6,Pr,8,55,H),x(-7,-34,109,30,75,59,Wr,!0);for(let v=0;v<10;v++)r(-7,0,-34,v*ct/10,()=>{n(0,109,28,4,46,4,15122291,H),n(0,51,54,6,58,6,14724200),e.pane(7,65,54,4,25,16767857)});x(46,-48,52,16,92,44),x(-58,-31,50,19,77,48),x(12,-80,52,15,85,46),x(-87,10,42,14,53,36),x(76,16,47,20,63,54);for(let v=-3;v<=3;v++)v&&r(0,0,-11,v*.355,()=>{n(0,49,82,30,26,12,d),n(0,74,82,32,3,15,ci,H);for(let m=-1;m<=1;m++)n(m*10,77,83,5,6,11,p);e.pane(0,56,88.4,4,12,16752190)});for(let v of[-1,1])x(25*v,61,49,14,45,31);n(0,50,55,29,40,17,10972479),n(0,87,55,30,4,19,ci,H),e.pane(0,50,64,17,25,16756032),e.face([[-8.5,75,64],[8.5,75,64],[0,83,64]],Wr,Qe),a(0,65,68,47,16757572,.92),t?.gate&&t.gate(e);for(let v=0;v<11;v++)n(0,42-v*3.5,76+8.4*v,28,7,9,10519392,0,15715205);for(let v of[-17,17])if(s([v,55,75],[v,20,163],2.4,ci,5,H),!t?.gate)for(let m=0;m<4;m++)gn(e,v,48-m*11,81+25*m,.64);for(let[v,m,g]of[[-99,47,41],[85,57,42],[-58,62,50],[26,84,34],[-95,-60,45]])ys(e,v,43,m,g),ys(e,v-12,44,m+4,g*.7,4744522);for(let v=0;v<8;v++){let m=v*2.41;i(160*Math.cos(m),.8,160*Math.sin(m),9+v%3,7,6447187,5,4)}l("birds",0,0,0,{count:5})}function P4(e,t){let{at:r,drum:i,box:n,roof:a,beam:s,pane:o,flag:l,glow:c,accent:h}=e,d=15190943,p=3310983,x=9684910,v=1324617;function m(y,f,_,M,b,S){n(y,f,_,M,b,S,v),n(y,f+b,_,M+4,4,S+5,ci,H,x)}function g(y,f,_,M){let b=0;for(let S=1;S<=5;S++){let E=S*Math.PI/10,w=M*(Math.sin(E)-Math.sin(b));i(y,f+M*Math.sin(b),_,M*Math.cos(b),w,p,16,S===5?0:M*Math.cos(E),Kt);for(let T=0;T<8;T++){let C=T*ct/8,R=A=>[y+(M+1)*Math.cos(C)*Math.cos(A),f+(M+1)*Math.sin(A),_+(M+1)*Math.sin(C)*Math.cos(A)];s(R(b),R(E),1.15,Pr,4,H)}b=E}i(y,f+M,_,M*.22,4,ci,10,M*.24,H),i(y,f+M+4,_,M*.15,10,ga,8,M*.13,Qe),i(y,f+M+14,_,M*.18,13,Pr,8,0,H),c(y,f+M+10,_,22,ga,.75)}function u(y,f,_,M,b,S){for(let E=0;E<=M;E++){let w=y+b*E;i(w,f,_,3,S,d,8,2.7),n(w,f+S-6,_,8,6,8,Pr,H),E<M&&(s([w,f+S-6,_],[w+b*.5,f+S+1,_],2,d),s([w+b*.5,f+S+1,_],[w+b,f+S-6,_],2,d),o(w+b/2,f+4,_-5,7,S*.54,Wr),c(w+b/2,f+11,_,17,Wr,.64))}n(y+M*b/2,f+S,_,M*b+8,5,8,d,H)}m(0,1,-36,209,15,131),m(-74,1,11,88,9,74),m(93,1,5,58,9,61),i(8,20,-42,64,65,v,12,62),i(8,82,-42,65,6,d,16,65,H),i(8,88,-42,58,29,6068114,16,57),r(8,88,-42,0,()=>wo(e,4,58,58,16,7,17,ga,!0)),i(8,115,-42,61,6,Pr,16,61,H),g(8,121,-42,57),n(2,19,6,118,46,54,v),n(2,63,6,128,7,61,d),a(2,70,6,122,25,59,27,8,p,Kt),u(-50,20,42,6,18,38);for(let y of[-46,54])i(y,62,16,22,31,v,12,21),r(y,62,16,0,()=>wo(e,7,22,22,8,5,15,Wr)),i(y,90,16,24,5,Pr,12,24,H),g(y,95,16,22);r(-81,13,4,0,()=>{n(0,0,0,31,138,31,10450519);for(let y of[-15,15])for(let f of[-15,15])n(y,0,f,4,140,4,d);for(let y=0;y<4;y++)r(0,0,0,y*ct/4,()=>{for(let f=0;f<3;f++)o(0,35+27*f,15.7,5,12,3288120,0);o(0,109,15.7,14,14,ga)});n(0,135,0,40,7,40,Pr,H),t?.bell?t.bell(e):n(0,142,0,22,37,22,Wr,Qe);for(let y of[-13,13])for(let f of[-13,13])n(y,141,f,5,34,5,d);n(0,174,0,38,6,38,Pr,H),a(0,180,0,43,56,43,0,0,2653053,Kt),s([0,236,0],[0,254,0],1.5,Pr,5,H),l(0,253,0,27,"#50dfbc"),c(0,156,0,54,Wr,.86)}),r(83,19,-39,0,()=>{n(0,0,0,36,58,55,v),u(-14,0,33,2,14,34),g(0,58,0,27)}),r(8,0,-42,Math.PI,()=>{wo(e,33,63,64,16,7,27,Wr,!0);for(let y=0;y<16;y++)r(0,0,0,(y+.5)*ct/16,()=>{n(0,20,63,4,62,4,d),n(0,66,63,7,9,7,ci,H)})});for(let y of[-112,-124,-135])gn(e,-42,1,y,.95,ga);for(let y of[-77,-50,32,58])ys(e,y,9,-99,31+Math.abs(y)/4,1527372);for(let y=-6;y<=6;y++){let f=14+28*Math.cos(y/6*Math.PI/2),_=y*15;n(_,f-5,75,15.5,6,28,7180162,0,d),y%3===0&&n(_,1,75,11,f-5,22,4681841);for(let M of[62,88])n(_,f,M,2.7,9,2.7,ci,H),y<6&&s([_,f+9,M],[_+15,23+28*Math.cos((y+1)/6*Math.PI/2),M],1.7,ci,4,H);y%4===0&&gn(e,_,f,88,.72,ga)}for(let y=0;y<5;y++)ys(e,115+y*6,1,45-y*20,37+y%2*17,1267546),ys(e,-128+y*5,1,-45-y*13,28+y*4,2313549);for(let y of[-120,125]){let f=()=>{let _=[[-48,20,0],[-38,7,0],[-19,5,0],[19,5,0],[38,8,0],[47,19,0]];for(let M=0;M<_.length-1;M++){let[b,S]=_[M],[E,w]=_[M+1];n((b+E)/2,0,0,E-b,Math.min(S,w),10,To);for(let T of[-1,1])s([b,S,T*5],[E,w,T*5],1.4,Pr,4,H)}n(0,5,0,18,6,12,10631232),gn(e,27,8,0,.62)};y===125&&t?.gondola?t.gondola(e,f):r(y===125?10:0,1,y,.12,f)}for(let y=0;y<5;y++)gn(e,Math.cos(y*1.25)*149,2,Math.sin(y*1.25)*147,.77,y%2?Wr:ga);h("lanterns",0,0,0,{count:12})}function D4(e,t){let{at:r,drum:i,box:n,beam:a,roof:s,pane:o,face:l,glow:c,accent:h}=e,d=4666949,p=2639448,x=2368314,v=Bn(218),m=16733006;function g(u,y,f,_,M,b,S,E=0){r(u,0,y,0,()=>{if(n(0,6,0,f,M-6,_,b,0,6636372),n(0,M-5,0,f+1.6,4,_+1.6,To),n(0,M,0,f*.74,5,_*.78,4999256),E===1){for(let w=0;w<3;w++)n(0,M+w*8,0,f*(.8-.18*w),9,_*(.8-.18*w),8606036);a([0,M+20,0],[0,M+48,0],1.1,vc,5,H),i(0,M+45,0,2.3,4,m,5,1,Qe),c(0,M+47,0,19,gc,.85)}else if(E===2){n(0,M-.4,0,f+1.2,2,_+1.2,m,Qe);for(let w of[-1,1])n(w*f*.47,13,_*.501,1.5,M-12,2,m,Qe)}for(let w=0;w<4;w++)r(0,0,0,ct*w/4,()=>{let T=w%2===0?f:_,C=(w%2===0?_:f)/2+.28;for(let R=0;R<S;R++){let A=(R-(S-1)/2)*(T-6)/S;o(A,12,C-.18,(T-8)/S*.76,M-18,1515055,0);for(let L=19;L<M-9;L+=11){if(v()<.51)continue;let U=v();o(A,L,C,(T-6)/S*.59,4.5,U<.56?16757607:U<.8?m:7061217,Qe)}}if(E===3)for(let R=0;R<2;R++){let A=R*M*.41+11,L=(R+1)*M*.41+11;for(let U of[-1,1])a([-U*T*.49,A,C+1],[U*T*.49,L,C+1],1.17,16762020,4,Qe)}})})}i(0,1,-52,112,9,d,14,111),n(0,1,-9,254,12,84,p),n(0,11,-9,253,2.6,84,15114861,H);for(let u of[[-101,-42,28,33,107,p,3,1],[-68,-82,31,30,161,d,4,2],[-31,-56,37,37,210,x,4,3],[7,-95,24,28,134,p,3,0],[51,-64,46,43,221,d,5,1],[94,-42,29,32,150,x,3,2],[2,-38,33,39,103,d,4,0],[-75,-20,34,30,72,d,3,0],[61,-14,35,36,94,p,4,2],[112,-11,26,35,63,d,3,0],[-100,15,22,21,44,p,3,2],[22,1,33,28,61,To,3,1]])g(...u);for(let u=-5;u<=5;u+=2)gn(e,u*22,13,33,.69,16760691);n(0,13,28,247,3,3,m,Qe),r(t?.landscape?62:-33,13,t?.landscape?24:8,0,()=>{i(0,0,0,16,63,11301203,8,11);for(let u=0;u<3;u++)i(0,15+u*17,0,15-u,4,gc,8,14-u,Qe);i(0,61,0,15,6,x,10),i(0,67,0,9,14,16768151,10,10,Qe),i(0,81,0,15,17,8731445,8,0),c(0,74,0,50,16760696,.96),h("beacon",0,75,0),t?.lens&&t.lens(e)}),t?.landscape||r(-16,1,98,-.09,()=>{let u=[[-55,0,-9],[46,0,-9],[51,0,0],[46,0,9],[-55,0,9],[-58,0,0]],y=[[-72,15,-15],[58,15,-15],[71,15,0],[58,15,15],[-72,15,15],[-78,15,0]];e.loft(u,y,5317677,0,13398336),n(26,15,0,38,13,21,8860466),n(26,28,0,46,4,25,2367795);for(let _=0;_<6;_++)o(_*6+11,19,11,3.8,5,Wr,Qe);function f(_,M,b,S){a([_,14,0],[_,M+7,0],1.8,3941669,6);let E=6;for(let w=0;w<E;w++){let T=(U,P)=>{let z=U/E;return[_+(P?1:-.21)*b*(1-.62*z)+Math.sin(z*3.14)*6,S+z*(M-S)+(P?-10:2),5+Math.sin(z*3.14)*4]},C=T(w,!1),R=T(w,!0),A=T(w+1,!0),L=T(w+1,!1);l([C,R,A,L],w%2?15418932:16738112,jl),a(C,R,1.25,8267811,4),a(C,L,1,Pr,4,H),a(R,A,.9,Wr,4,H)}c(_,M+5,0,12,Wr,.72)}f(-45,94,24,34),f(-13,131,35,38),gn(e,-62,16,4,.72,gc),gn(e,51,16,1,.68)});for(let u=0;u<4;u++){let y=121+u*10,f=77-u*16;t?.dock?t.dock(e,y,f,u):gn(e,y,1,f,.67,gc)}h("storm",0,0,0)}var T1={avalon:I4,undercover:P4,cipher:D4},Hd=new Map;function E1(e,t){if(!Object.hasOwn(T1,e))throw Error("Unknown miniature");return ls(e,r=>{t?.landscape||L4(r,e),T1[e](r,t)})}function xc(e,t=!1){return t?E1(e,{landscape:!0}):(Hd.has(e)||Hd.set(e,E1(e)),Hd.get(e))}var Eo=["avalon","undercover","cipher"];function _c(e,t,r=0,i=0){let n=Math.max(120,t-r-i),a=e/n>1.18,s=Math.max(1,Math.min(e/(a?17.6:10),n/(a?10.2:14.9))),o=Math.min(e,s*(a?23:12.25)),l=a?o*.313:o*.266,c=Math.max(0,520-n)*.039;return{zones:Eo.map((d,p)=>{let x=e*.5+(p===1?-l:p===2?l:0),v=r+n*(a?p?.49:.346:p?.566:.253),m=r+n*(a?p?.685:.536:p?.706:.38)+c,g=r+n*(a?p?.153:0:p?.384:0)+(!a&&p?c:0),u=Math.floor(Math.min(e*(a?.303:p?.462:.654),a?l-4:p?l*2-4:e,Math.max(138,s*(a?6.33:p?5.33:6.3)))),y=Math.round(x-u/2);return{id:d,left:y,top:Math.round(g),width:u,height:Math.round(m)-Math.round(g),x,y:v}}),wide:a,unit:s,hub:r+n*(a?.857:.865),area:n,top:r,bottom:i,w:e,h:t}}var yc=[16763496,7667686,16744544],Ao=2502727,Bd=11893828,C1=16768914,va=12619089,A1=[4732997,1459802,2439253],U4=[6848845,2722424,4547703],k4=new We;function N4(e,t,r,i,n,a){e.drum(t,r,i,n*.048,n*.47,5652552,5);for(let s=0;s<3;s++)e.drum(t,r+n*(.13+.213*s),i,n*(.266-s*.046),n*.46,Dt(a,.67+.22*s),6,0,!1,s*.42)}function R1(e,t,r,i,n,a,s=.9){return t.drum(r,.035,i,.106,n,Ao,6,.076),t.drum(r,.035+n-.06,i,.1,.046,va,6),t.drum(r,.035+n,i,.074,.165*s,a,6,.085,!0),t.drum(r,.035+n+.165*s,i,.105,.082,Bd,6,.019),Vt(e,r,.035+n+.084,i,.95,a,.81)}function Co(e){let t=new Map,r=[],i=[];e.traverse(a=>{let s=a.material;if(s){if(a.userData.beamBlocker){s.userData.atlasFade=!0,i.push(s);return}if(s.transparent){r.push([s,s.opacity,s.uniforms?.power?.value]);return}if(!t.has(s)){let o=s.clone();o.userData.atlasFade=!0,o.onBeforeCompile=s.onBeforeCompile,t.set(s,o)}a.material=t.get(s)}});let n=-1;return a=>{if(n!==a){n=a,e.visible=a>0;for(let s of t.values())s.opacity=a,s.transparent!==a<1&&(s.transparent=a<1,s.needsUpdate=!0);for(let s of i)s.opacity=a,s.blending=a<1?Pi:0;for(let[s,o,l]of r)s.opacity=o*a,l!=null&&(s.uniforms.power.value=l*a)}}}function F4(e,t,r,i){let n=[],a=i.end,s=Math.hypot(i.x-a.x,i.z-a.z),o=[76,75,38][t]*r;function l(c,h,d,p,x){let v=(c+h)*r*.5,m=(c-h)*r;e.block(0,-.036,v,p*r,d*r+.036,m,x),n.push([c*r,d*r])}if(t===0){l(181,173,7,28,12293734),l(173,164.5,10.5,28,13346929);for(let c=0;c<7;c++)n.push([(164.5-c*8.4)*r,(14+c*3.5)*r]);l(109.4,104.9,38.7,28,14728577),l(104.9,100.5,41.5,28,13609584),l(100.5,94,44.3,28,14728577),l(94,87,47.4,28,13609584),l(87,70,51.4,28,14728577)}else if(t===1){for(let c=0;c<7;c++)l(138-c*7,131-c*7,10+c*4.75,28,c%2?12957586:15190943);n.push([89*r,43*r])}else for(let c=0;c<9;c++)l(132-c*11,121-c*11,Math.min(13.6,7+c*1.1),42,c%2?7951434:9069394);return c=>{let h=c*(1-o/s),d=s*(1-h),p=.065;for(let[x,v]of n){if(d>=x+.088)break;p+=(v-p)*ze((x+.088-d)/.088)}return{x:a.x+(i.x-a.x)*h,y:p,z:a.z+(i.z-a.z)*h}}}function L1(e,t,r,i,n,a,s){let o=et(e),l=et(o);l.rotation.y=a,l.userData.atlasPort=r;let c=dt(l),h=dt(l),d=[],p=t(r,!0),x=n*(i===0?.0158:.0133),v=tr(113+i);for(let y of p.faces){let[f,_,M]=y.center;if(i===1&&Math.abs(f)<12&&M>84&&M<93&&_>=42)continue;let b=i===1&&Math.abs(f)<61&&M>110&&M<136,S=y.vertices.map(R=>b?[((R[0]-10)*.67-58)*x,R[1]*.67*x,((R[2]-125)*.67+103)*x]:[R[0]*x,R[1]*x,R[2]*x]),[E,w,T]=y.rgb,C=k4.setRGB(E/255,w/255,T/255,or);y.material===2&&C.multiplyScalar(1.03),y.material===1&&C.multiplyScalar(.83),y.material===4&&C.multiplyScalar(1.15),c.tri(S,C,y.material===1)}c.flush();for(let{at:y,color:f,r:_,strength:M}of p.glows)_<19||Vt(l,y[0]*x,y[1]*x,y[2]*x,x*_*2.04,f,M*.82);for(let{at:y,color:f,length:_}of p.flags)d.push(yo(l,y[0]*x,y[1]*x,y[2]*x,f,_*x*1.45,_*x*.66)),Gn(l.children[l.children.length-1]);let m=n*(i?1.79:2.2),g=i===0?7631705:i===1?5605762:5268859;h.drum(0,-.94,0,m*.93,.89,A1[i],14,m),h.drum(0,-.13,0,m+.016,.103,g,14,m),i===1&&h.drum(0,-.07,0,m,.085,1469817,16,m);for(let y=0;y<21;y++){let f=y*Et/21,_=Math.cos(f),M=Math.sin(f);if(M>.55&&Math.abs(_)<.58)continue;let b=.26+v()*.42,S=_*m,E=M*m;h.stone(S,-.35,E,.19+v()*.26,b,.32,Dt(A1[i],1+v()*.45),f),y%3!==2&&i!==2&&(h.stone(S,b-.41,E,.24,.17,.23,Dt(U4[i],.88+v()*.33),f+.3),M<.28&&N4(h,S,b-.31,E,.52+v()*.93,i?1532513:2382935))}if(i===2){for(let f of[-1,1]){h.block(.97*f,0,.62,1.07,.09,.19,9919822);for(let _=0;_<6;_++)h.block((.56+_*.157)*f,.089,.62,.105,.025,.09,16755815,0,!0)}let y=p.accents.find(f=>f.type==="beacon");if(y){let[f,_,M]=y.at,b=et(l,f*x,(_-1)*x,M*x),S=et(b,0,0,10*x),E=-f*x,w=Math.hypot(s.end.x-s.x,s.end.z-s.z)-M*x,T=Math.atan2(E,w),C=tc(.022,.3,.59),R=b.position.y-(.065+.515*.36);C.rotation.x=-Math.atan2(Math.hypot(E,w)-S.position.z,R),C.scale.y=(b.position.y+.514)/Math.cos(C.rotation.x),C.position.set(0,-C.scale.y/2,0).applyQuaternion(C.quaternion),S.add(C),Vt(S,0,0,.004,.53,16772530,.81),d.push(A=>{b.rotation.y=T+(.75-T)*(.5+.5*Math.sin(A*.55))})}}let u=F4(h,i,x,s);return h.flush(),rr(o,0,-.505,0,m*3.5,m*3.25,464425,.83,!0).userData.waterShadow=!0,{root:o,radius:m,gate:u,dim:Co(o),update(y){for(let f of d)f(y)}}}function I1(e,t,r,i){let n=et(e,t,0,r),a=dt(n);n.scale.setScalar(i);let s=(o,l,c,h,d=36,p=!1)=>a.drum(0,l,0,o,c,h,d,o,p);s(1.94,-.84,.53,Ao),s(2.03,-.33,.09,Bd),s(2.08,-.25,.12,2371914),s(2.075,-.134,.065,va),s(2.025,-.074,.07,3621206),s(1.8,-.003,.017,va),s(1.765,.014,.009,2175048),s(1.48,.023,.008,9856063),s(1.45,.031,.008,2306894);for(let o=0;o<24;o++){let l=o*Et/24,c=Math.sin(l),h=Math.cos(l);if(a.block(c*1.912,.002,h*1.912,o%3?.036:.09,.018,o%3?.095:.135,o%3?va:C1,l,o%3===0),o%3)continue;let d=(x,v)=>[h*x+c*v,.045,-c*x+h*v],p=d(0,o%2?1.04:1.42);a.tri([d(-.31,.43),p,d(0,.256)],9922111),a.tri([d(0,.256),p,d(.31,.43)],14921065)}s(.6,.046,.016,va,16),s(.536,.062,.01,Ao,16);for(let o of[-1,1]){R1(n,a,o*1.76,.79,.34,16761434);for(let l=0;l<4;l++){let c=.72+l*.161;a.block(Math.sin(c)*o*1.97,0,Math.cos(c)*1.97,.27,.18,.105,5325137,o*c),a.block(Math.sin(c)*o*1.97,.18,Math.cos(c)*1.97,.28,.038,.118,va,o*c)}}return a.flush(),rr(n,0,-.51,0,6,5.82,398374,.9,!0).userData.waterShadow=!0,n.dim=Co(n),n}var P1=[6180945,7100243,7494740,6312022];function z4(e,t,r,i){let n=et(e),a=et(e),s=dt(n),o=dt(a),l=34,c=(r-.1)*.5,h=t;for(let m=0,g=0;g<l;m++){let u=Math.min(l,g+i*(1+1.5*ze(g/20))),y=t-g,f=t-u+Math.min(.012,(u-g)*.5),_=t-u>=-1.6?s:o;_===s&&(h=t-u);let M=Dt(P1[3-m%4],1-.76*ze(g/14));_.tri([[-c,.009,y],[c,.009,y],[c,.009,f],[-c,.009,f]],M),g=u}function d(m,g,u){let y=(g+u)*.5,f=g-u;m.block(0,-.233,y,r,.233,f,2629943);for(let _ of[-1,1])m.block(_*r*.5,-.07,y,.096,.081,f,8542264);m.flush(!1)}d(s,t,h),d(o,h,t-l);let p=Co(n),x=Co(a);function v(m,g=m){p(m),x(g)}return v(0),v}function D1(e,t,r,i,n,a){let s=r.x-t.x,o=r.z-t.z,l=Math.hypot(s,o),c=et(e,t.x,0,t.z),h=dt(c);c.userData.atlasRoad=Eo[a],c.rotation.y=Math.atan2(s,o);let d=Math.min(l*.36,i*.96),p=Math.max(d+.42,l-n),x=p-d,v=a?.919:1.04,m=(p+d)/2,g=Math.ceil(x/.312),u=x/g;h.block(0,-.233,m,v,.235,x+.11,2629943),h.block(0,-.182,m,v+.026,.05,x+.08,11301185);for(let S=0;S<g;S++){let E=d+(S+.5)*u;h.block(0,.005,E,v-.1,.037,u*.956,P1[S%4]),S%3===1&&h.block(0,.043,E,.068,.012,.068,16764281,Ct/4,!0)}let y=p-.87,f=Math.min(y,a?Math.max(2.43,1.32*l/Math.abs(s)):4.1),_=Math.round((y-f)/2.8);for(let S of[-1,1]){let E=S*v*.5;h.block(E,.008,m,.096,.069,x+.039,Bd),h.block(E,.078,m,.025,.012,x,16764281,0,!0);for(let w=0;w<=_;w++){let T=_?f+w*(y-f)/_:(f+y)/2;h.block(E,-.92,T,.18,.997,.192,Ao),R1(c,h,E,T,.22,yc[a],.9)}}h.drum(0,-.55,p,.67,.56,Ao,12,.715),h.drum(0,.009,p,.733,.036,va,12),h.drum(0,.046,p,.664,.019,7493446,12);for(let S of[-1,1])h.drum(S*.523,.065,p,.068,.014,C1,8,.068,!0);h.flush(),rr(c,0,-.506,m,v*2.36,x+1.1,331294,.68,!0).userData.waterShadow=!0;let M=Co(c),b=rr(c,0,.068,0,1.38,1.87,yc[a],0);return{dim:M,extend:z4(c,d,v,u),focus(S,E){b.position.z=Math.min(p,Math.max(d,S*(l-n+.047)+.16)),b.material.opacity=E*.74}}}var Vd={dawn:[2434643,16757654,1586523,5277088,6444413,16767428],day:[1059157,10216427,735590,2394513,3235449,16773071],dusk:[2366280,16749146,2105418,5455475,6437203,16761991],night:[527910,4282763,464942,737618,1518920,16768416]};function k1(e,t){return(t===1?[268842,5622713,333609,942439,1065554,16771001]:t===2?[658724,14576216,725032,2701136,2369340,16764598]:t===0?Vd.dusk:Vd[e]||Vd.night).map(i=>new We(i))}var U1=`
 varying vec3 pt;varying vec2 clip;
 void main(){
    pt=(modelMatrix*vec4(position,1.)).xyz;
    vec4 p=projectionMatrix*viewMatrix*vec4(pt,1.);
    clip=p.xy/p.w*.5+.5;
    gl_Position=p;
 }`,N1=`
 varying vec3 pt;varying vec2 clip;
 uniform vec3 zenith,rim,deep,lagoon;
 uniform float time,night;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float noise2(vec2 p){
    vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y);
 }`,O4=N1+`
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
 }`,H4=N1+`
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
 }`;function F1(e,t,r,i,n,a,s){let[o,l,c,h,d]=i,p=et(e),x={time:{value:0},night:{value:+n},zenith:{value:o},rim:{value:l},deep:{value:c},lagoon:{value:h},ports:{value:r.map(R=>new X(R.x,R.z,R.radius))},neon:{value:yc.map(R=>new We(R))}},v={value:new Tt},m={value:new We},g=new Ft(new Hl(102,24,12),new xr({vertexShader:U1,fragmentShader:O4,depthWrite:!1,side:vr,uniforms:{...x,slope:{value:0}}}));g.renderOrder=-4,p.add(g);let u=(a>=0?r[a].z:r[0].z)-(t.wide?4.25:5.55),y=new Ft(new bi(112,88,6,4),new xr({vertexShader:U1,fragmentShader:H4,uniforms:{...x,solar:v,shine:m,foam:{value:1}}}));y.rotation.x=-Math.PI/2,y.position.set(0,-.514,u+43.6),y.renderOrder=-2,p.add(y);let f=dt(p),_=tr(1240);for(let R=0;R<3;R++)for(let A=-33;A<34;){let L=u-R*1.72-(.6+_()*1.67),U=1+_()*2.33,P=(.32+R*.417+_()*1.51)*(.44+.56*Math.min(1,Math.abs(A)/6)),z=Dt(d,.52+R*.14+_()*.28).lerp(l,.045+.054*R*R);if(f.stone(A,-1.31,L,U,P+1.08,2.08,z,_()*Et),R===0&&a!==2)for(let I=0;I<6;I++){let O=P*.54+.35+_()*1.1,V=A+_()*2.52-1.27,j=L+1.58+_()*.65;for(let Z=0;Z<3;Z++)f.drum(V,-.62+Z*O*.24,j,O*(.315-Z*.06),O*.614,Dt(d,.42+Z*.22).lerp(l,.025),6,0)}R===0&&a===2&&f.block(A,-1,L,1,.62+_()*3.5,2,z),A+=U*.73}let M=Math.min(19,t.w/t.unit),b=t.h/t.unit,S=a<0?.72+Math.abs(r[1].x)/(s-r[1].z):0;for(let R of[-1,1])for(let A=0;A<28;A++){let L=u+A*(b*1.62+7)/28,U=.4+.6*Math.cos(A*1.11),P=.5*M+.91+.61*U+Math.max(0,L-s-1)*S,z=R*(P+_()*.52),I=.52+_()*1.35,O=Dt(d,.3+_()*.44);if(f.stone(z,-.54,L,1.55,I,1.81,O,L),A%3){let V=I-.6,j=.64+_(),Z=R*(P-.39);for(let ve=0;ve<3;ve++)f.drum(Z,V+ve*.31*j,L,j*(.54-.102*ve),j*.95,Dt(O,.87+ve*.32),6,0)}}f.flush(!1);let E=Array.from({length:17},(R,A)=>{let L=(1+A%2*.36)*(.39*M)*(A%2?-1:1),U=u+_()*b*1.5,P=_()*2;return{point:Vt(p,L,P,U,.11+_()*.16,16765842),y:P,x:L}}),w=r[a<0?0:a],T=new We(16750386),C=new We(16776171);return(R,A)=>{x.time.value=R;let L=w.x+.358*M*A.x,U=w.z-1.6-1.42*A.altitude;v.value.set(L,U,.427+.13*(1-A.altitude),A.day*(a===2?.38:1)),m.value.copy(T).lerp(C,A.white);for(let[P,{point:z,x:I,y:O}]of E.entries())z.position.x=I+.72*Math.sin(R*.27+P),z.position.y=O+.255*Math.cos(R*.53+P*.8),z.material.opacity=.48+.39*Math.sin(R*.92+P*4)}}var Gd=.667,bc=e=>Math.atan2(Math.sin(e),Math.cos(e)),Ro=-.22,z1=(e,t)=>Ro+bc(e-Ro)*ze(t/.21),O1=(e,t)=>(e-t.h*.5)/t.unit/Math.sin(Gd);function B4(e,t,r){let i=new as(t[5],r?2.13:2.42);i.position.set(-11,18,6),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),Object.assign(i.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:58}),i.shadow.bias=-38e-5,i.shadow.normalBias=.014;let n=new Vl(r?12046847:16186367,12681829,r?1.46:1.76),a=new as(9953279,1.46);return a.position.set(7,6,-9),e.add(i,n,a),i}function V4(e,t,r){let i=rc(e,t,r,!0),{root:n,body:a,left:s,right:o,head:l,footA:c,footB:h}=i;n.userData.traveller=!0,a.children[0].material.color.setScalar(.83);let d=a.children[0].material.userData.keyLight;a.traverse(Gn);let p=c.position.y,x=h.position.y;a.position.z=-6*.00558;let v=rr(n,0,.004,0,1.48,1.08,593187,.91,!0),m=Ro;function g(u,y,f,_,M,b,S,E,w,T,C){m+=bc(y-m)*(S?1:1-Math.exp(-b*17)),n.scale.setScalar(r*(1-.5*E));let R=1-ze((w-.76)/.21);n.visible=R>0,i.fade(R),n.position.set(u.x,u.y,u.z),n.rotation.y=m,d.set(-Math.sin(m)*.84,.54,-Math.cos(m)*.84,.47*E);let A=Math.sin(f)*_,L=Math.cos(f)*_;a.position.y=82*.00558-.432+.043*Math.abs(L),a.rotation.x=_*.084,a.rotation.z=A*.032,l.rotation.y=.53*qt(bc(y-m),-.62,.62)+Math.sin(M*.63)*.126*(1-_)*(1-T*.84),l.rotation.x=-.067+.032*L-.13*T,c.rotation.x=A*.7,h.rotation.x=-A*.7;let U=.042*A*A;if(c.position.y=p+U+.158*Math.max(0,L),h.position.y=x+U+.158*Math.max(0,-L),s.rotation.x=-A*.82,o.rotation.x=A*.82,s.rotation.z=-.078,o.rotation.z=.078,o.rotation.y=0,C?.pose){let P=1-ze(C.release);Cd(o,1,C.pose,P),l.rotation.x+=C.pose.nod*.55*P}v.material.opacity=(.81-.19*Math.abs(L))*R}return{walk:g,root:n,head:l}}function H1(e,t,r){let i=new Hn(-1,1,1,-1,.1,195),n=new ns,a=new We(16776693),s=new We(16310723),o,l,c,h,d,p,x,v,m=-1,g=!0,u="night",y=0,f=!1,_=!1,M=0,b,S=-1/0,E=!1,w=null,T=1.67,C=-1,R=-1,A=0,L=0,U=!0,P=0,z=0,I=!1,O,V=!1,j=!1,Z=null,ve=1,de={yaw:Ro,look:0,glance:0,stride:0,phase:0},G=null;function ie(){O?.resolve(),O=null}function le(){return!l||R<0||f||_?Promise.resolve():I?O?.ready||Promise.resolve():(Te()||(V=!0),I=!0,O={},O.ready=new Promise(Ce=>{O.resolve=Ce}),O.ready)}function ue(){I&&P&&(V=!0),I=!1,ie()}function K(){ue(),G=null,P=0,A===1&&(z=1)}function te(Ce,pe,ye=0,Ke=0){!Ce||!pe||o&&o.w===Ce&&o.h===pe&&o.top===ye&&o.bottom===Ke||(o=_c(Ce,pe,ye,Ke),g=!0)}function se(Ce){let pe=Eo.indexOf(Ce.focus),ye=Ce.result&&pe>=0;(ye||Ce.still||pe!==R)&&ue();let Ke=Ce.sky||"night",Ee=Number(Ce.avatar)||0;(u!==Ke||_!==!!ye||ye&&pe!==R)&&(g=!0),d&&y!==Ee&&(ms(d.root),d=null),R!==pe&&(V=!0,E=!!l&&pe>=0&&!ye&&!Ce.still),u=Ke,y=Ee,_=!!ye,R=pe,f=!!Ce.still,(pe>=0||C<0||!A||f||M>=o?.w)&&(M=Ce.aside||0),(f||_||!l)&&(G=null,Z=null,j=!1,ve=1,P=0,C=R,A=C===-1?0:1,z=A,L=0,U=!0),C===-1&&R>=0&&(C=R)}function N(){l&&(ms(l),p.shadow.dispose?.(),l=d=x=null)}function me(){N(),m=_?R:-1,l=et(n);let Ce=k1(u,m),pe=u==="night"||m===2;p=B4(l,Ce,pe);let ye=o.wide;c={x:0,y:.072,z:O1(o.hub,o)};let Ke=ye?1.06:1;x=o.zones.map(({id:Ee,x:nt,y:B},D)=>{let Y=(D?1.77:2.16)*Ke,ee={x:(nt-o.w/2)/o.unit,z:O1(B,o),radius:Y};if(_&&D!==R)return ee;let oe=[3.03,2,1.97][D]*Ke,ae=ee.z-c.z,be=Math.hypot(ee.x,ae);ee.yaw=Math.atan2(-ee.x,-ae);let Me=_?D===1?.33:D===2?-.36:0:ee.yaw,Ge=qt(1-oe/be);return ee.end={x:ee.x*Ge,z:c.z+ae*Ge},ee.length=be*Ge,ee.bearing=Math.atan2(ee.x,ae),ee.city=L1(l,t,Ee,D,Ke,Me,ee),ee.city.root.position.set(ee.x,0,ee.z),_||(ee.road=D1(l,c,ee,1.97,oe,D)),ee}),h=_?null:I1(l,0,c.z,1),v=F1(l,o,x,Ce,pe,m,c.z),g=!1}function Ae(Ce){if(L=0,C<0||f||_)return;let pe=R===C;if(G&&(I||!pe||G.release>0?(G.release+=Ce/.16,(!G.pose||G.release>=1)&&(G=null)):z===1&&(G.age+=Ce,G.pose=Ad(G.age,!0),G.pose||(G=null))),P&&(!I||!pe)){P=qt(P-Ce/.48);return}if(j===pe){j=!pe;let Ee=x[C],nt=z1(j?Ee.yaw:Ee.bearing,A),B=bc(nt-de.yaw);Z=Math.abs(B)>.035?{from:de,delta:B,u:0,duration:.09+.17*Math.abs(B)/Ct}:null,Z&&(ve=0),z=0}if(Z){if(Z.u=qt(Z.u+Ce/Z.duration),Z.u<1)return;Z=null;return}if(ve=qt(ve+Ce/.12),pe&&A===1){I?z>0?z=qt(z-Ce/.26):P=qt(P+Ce/.89):z=qt(z+Ce/.31);return}z=0;let ye=pe?C===0?.93:.8:R>=0?.63:C===0?1.38:1.26,Ke=qt(A+(pe?1:-1)*Ce/ye);pe&&Ke===1&&!I&&(G={age:0,release:0,pose:null}),L=Math.sign(Ke-A),E&&pe&&A<.84&&Ke>=.84&&(E=!1,r?.()),A=Ke,!A&&!pe&&(C=R,L=0,j=!1,ve=1)}function Ve(Ce){if(!o)return;let pe=w==null?0:qt((Ce-w)/1e3,0,V?.033:.144);V=!1,w=Ce,g&&me(),f||(T+=pe,Ae(pe));let ye=f?2:T,Ke=ze(A),Ee=ze(P),nt=ze((A-.09)/.87),B=ze((A-.37)/.25),D={x:0,z:0},Y=0,ee=Gd,oe=o.unit,ae=.5,be=.5,Me={...c};if(C>=0){let Se=x[C],Ue=M>0&&!_,Re=Math.min((o.w-M)*.75/(C===0?5.28:4.74),o.h*(_?.046:Ue?.103:C===0?.052:.059))/o.unit;oe=o.unit*Math.pow(Re,Ke),Me.x=Se.end.x*nt,Me.z=bt(c.z,Se.end.z,nt),Me.y=.042+.03*(1-ze((nt*Se.length-.46)/.27))+.023*ze((.8-(1-nt)*Se.length)/.25),D={x:Se.x*Ke,z:Se.z*Ke},ee=bt(Gd,_?.412:C===0?.5:.41,Ke),Y=(_?[0,-.23,.23][C]:Se.yaw)*Ke,ae=bt(.5,.5-M*.5/o.w,Ke),be=bt(.5,_?.262:Ue?.553:.294,Ke)-(!_&&!Ue?.054*Math.sin(Ct*Ke):0),_||Se.road.focus(nt,Math.sin(nt*Ct)),P&&(Object.assign(Me,Se.city.gate(Ee)),D.x=bt(Se.x,Me.x,Ee),D.z=bt(Se.z,Me.z,Ee),ee=bt(ee,.285,Ee),ae=bt(ae,.5,Ee),be=bt(be,.59,Ee),oe*=1+(Ue?.82:1.26)*Ee)}if(!_){d||(d=V4(l,y,1.03),U=!0);let Se=x[C],Ue=ze(z),$e=Math.sin(Ct*Ue),Re=P?qt(Math.min(P,1-P)*6):$e>.001?.34*$e:L?qt(Math.min(A,1-A)*8)*ve:0,at=Se?z1(j?Se.yaw:Se.bearing+(C===1?Ct:-Ct)*Ue,A):Ro,q=Ue,Pe=(nt*(C===0?3.5:2.5)+Ue+Ee*(C===0?3:2))*Et;if(j&&(q=Math.max(0,de.look-pe/.36),Pe=nt*(C===0?2.5:2)*Et,Re*=.87*ze((A-.07)/.15)*ze((1-A)/.16)),Z){let{from:Ie,delta:Ze,u:we}=Z,fe=ze(we);at=Ie.yaw+Ze*fe,q=Ie.look*(1-fe),Pe=Ie.phase-Ct*fe,Re=Ie.stride*(1-ze(we*2))+.23*Math.sin(fe*Ct)}d.walk(Me,at,Pe,Re,ye,pe,U||A===1||!A||j||!!Z,Ke,P,q,G),Z&&(d.head.rotation.y=bt(Z.from.glance,d.head.rotation.y,ze(Z.u))),de={yaw:d.root.rotation.y,look:q,glance:d.head.rotation.y,stride:Re,phase:Pe},h.dim(1-ze((A-.62)/.33))}U=!1;for(let[Se,Ue]of x.entries()){if(!Ue.city||(Ue.city.update(ye),_))continue;let $e=Se===C||C<0?1:1-ze((A-.32)/.57);Ue.city.dim($e),Se!==C&&Ue.road.focus(0,0),Ue.road.dim($e),Ue.road.extend(Se===C?B:0,Se===C?ze((A-.78)/.2):0)}(!b||Ce-S>=15e3)&&(b=oc(),S=Ce),p.position.set(14*b.x,12+10*b.altitude,6),p.color.set(16753764).lerp(a,b.white).lerp(s,1-b.day),p.intensity=1.81+.28*b.day,v(ye,b);let Ge=o.w/oe,je=o.h/oe;i.left=-ae*Ge,i.right=Ge*(1-ae),i.top=be*je,i.bottom=-(1-be)*je;let xe=wt(D.x,0,D.z);i.position.set(xe.x+42*Math.sin(Y)*Math.cos(ee),42*Math.sin(ee),xe.z+42*Math.cos(Y)*Math.cos(ee)),i.lookAt(xe),i.updateProjectionMatrix(),i.updateMatrixWorld(!0),e(n,i,m<0?u==="dusk"?0:1:m,ye,null,0,0),I&&P===1&&ie()}function Te(){return f||_?!1:G||Z||R!==C||P!==(I?1:0)?!0:C>=0&&(A<1||z!==(I?0:1))}return{resize:te,accept:se,frame:Ve,active:Te,enter:le,cancelEntry:ue,progress:()=>A,pause(){K(),E=!1,w=null,S=-1/0},dispose(){K(),N()}}}function B1(e,t){let r=e.parentElement,i=r.querySelector(".lobby-foot"),n=r.querySelector(".welcome"),a=Array.from(r.querySelectorAll('.gateways [data-act="choose"]')),s=H1((...P)=>c(...P),xc,t),o,l,c,h,d=0,p=0,x="",v=!1,m=!1,g=!1,u,y=()=>g||m||document.hidden||!e.isConnected;function f(P){if(u)return u.ready;if(y()||!l||o.still||o.result||o.focus!==P)return null;let z=u={};z.ready=new Promise(I=>{z.finish=()=>{u===z&&(u=null,clearTimeout(z.timer),I())}}),z.timer=setTimeout(z.finish,2500);try{Promise.resolve(s.enter()).then(z.finish,z.finish),d||(d=requestAnimationFrame(C))}catch{z.finish()}return z.ready}function _(){u?.finish(),g||s.cancelEntry()}function M(){u?.finish(),d&&cancelAnimationFrame(d),d=0,s.pause()}function b(){h?.removeEventListener("webglcontextlost",S),c?.dispose?.(),l?.dispose?.(),l?.forceContextLoss?.(),l=c=null,x=""}function S(P){P.preventDefault(),g||(b(),v=!0,R(o))}function E(){let P=e.getBoundingClientRect(),z=Math.round(P.width),I=Math.round(P.height);if(!z||!I)return!1;let O=n?Math.round(n.getBoundingClientRect().bottom-P.top)+7:0,V=i?Math.round(P.bottom-i.getBoundingClientRect().top)+8:0,j=_c(z,I,O,V);a.forEach((G,ie)=>{let{left:le,top:ue,width:K,height:te}=j.zones[ie],se="left:"+le+"px;top:"+ue+"px;width:"+K+"px;height:"+te+"px";G.getAttribute("style")!==se&&G.setAttribute("style",se)});let Z=0;if(o.result){let G=r.querySelector(".play-surface")?.getBoundingClientRect();G&&(Z=Math.max(0,z-G.width-2*(G.left-P.left)))}else if(o.focus&&(z>=850||z>I&&I<=470)){let G=document.querySelector("dialog[open][data-kind=config]");G&&(Z=G.offsetWidth+Math.min(z*.062,84))}s.resize(z,I,O,V),s.accept({...o,aside:Z}),l||(h=document.createElement("canvas"),[l,c]=mc(h,v),v||h.addEventListener("webglcontextlost",S),e.dataset.surface=v?"cpu":"gl");let ve=Math.min(devicePixelRatio||1,1.75,1640/Math.max(z,I)),de=[z,I,ve].join("/");return de!==x&&(l.setPixelRatio(ve),l.setSize(z,I,!1),x=de),!0}function w(P){s.frame(P),h.parentElement!==e&&e.replaceChildren(h);let z=s.active()?"walking":"rest";e.dataset.motion!==z&&(e.dataset.motion=z);let I=!o.focus&&s.progress()>.18;e.classList.contains("returning")!==I&&e.classList.toggle("returning",I),p=P}function T(){if(M(),b(),!v)return v=!0,R(o);e.dataset.surface="unavailable",e.classList.remove("returning")}function C(P){if(d=0,y())return M();let z=s.active()?v?16:45:v?6:20;if(P-p>1e3/z-1)try{w(P)}catch{return T()}o.still||(d=requestAnimationFrame(C))}function R(P,z=m){if(o=P,m=z,!P||y())return M();(o.still||o.result)&&u?.finish();try{if(!E())return;w(performance.now())}catch{return T()}!d&&!o.still&&(d=requestAnimationFrame(C))}let A=()=>R(o),L=typeof ResizeObserver<"u"?new ResizeObserver(A):null;for(let P of[e,n,i])P&&L?.observe(P);document.addEventListener("visibilitychange",A),window.addEventListener("resize",A),window.addEventListener("pagehide",M),window.addEventListener("pageshow",A);function U(){g=!0,M(),L?.disconnect(),document.removeEventListener("visibilitychange",A),window.removeEventListener("resize",A),window.removeEventListener("pagehide",M),window.removeEventListener("pageshow",A),s.dispose(),b(),e.replaceChildren(),e.removeAttribute("data-motion"),e.classList.remove("returning")}return{host:e,update:R,enter:f,cancelEntry:_,dispose:U}}var Mc=[[0,"night","今夜玩哪一局？"],[5,"dawn","早安，开一局？"],[10,"day","今天玩哪一局？"],[17,"dusk","傍晚，来一局？"],[20,"night","今晚玩哪一局？"]];function Lo(e=new Date){let t=e.getHours(),r=Mc.length-1;for(;r&&t<Mc[r][0];)r--;let[,i,n]=Mc[r];return{id:i,title:n,file:(i==="night"?"wintergarden":i)+".webp"}}function V1(e,t=()=>new Date){let r=null;function i(){r!==null&&clearTimeout(r),r=null}function n(){i();let a=t(),s=new Date(a.getTime()),o=Mc.find(([l])=>l>a.getHours());s.setHours(o?o[0]:24,0,0,0),r=setTimeout(n,Math.max(50,s.getTime()-a.getTime()+25)),typeof r?.unref=="function"&&r.unref(),e(Lo(a))}return{start:n,stop:i}}var G1={pawn:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zM8 4h4v4H8zM4 8h4v4H4zm4 4h4v4H8zm-4 4h4v4H4zM16 4h4v4h-4zm-4 4h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4z"/>',cube:'<path d="M14 4h4v2h-4zm-4-2h4v2h-4zM6 8h4v2H6zm0 10h4v2H6zm4-8h4v2h-4zm0 10h4v2h-4zm4-12h4v2h-4zm0 10h4v2h-4zM6 4h4v2H6zM2 6h4v2H2zm0 10h4v2H2zM18 6h4v2h-4zm0 10h4v2h-4z"/>  <path d="M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2z"/>',photo:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-4 8h2v2h-2zm-2 2h2v2h-2zm4 0h2v2h-2zm-8 0h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z"/>  <path d="M20 16h2v2h-2zM8 16h2v2H8zm-2 2h2v2H6zM8 6h2v2H8zM6 8h2v2H6zm2 2h2v2H8zm2-2h2v2h-2z"/>',expand:'<path d="M4 13h16v-2H4zm7-8h2V3h-2zM9 7h4V5H9zm4 0h2V5h-2zm2 2h2V7h-2zM7 9h8V7H7zm4 10h2v2h-2zm-2-2h4v2H9zm4 0h2v2h-2zm2-2h2v2h-2zm-8 0h8v2H7z"/>',pivot:'<path d="M17 5h2v2h-2zM5 17h2v2H5zm6-14h2v6h-2zM9 1h2v8H9zm0 8h2v2H9zm10 8H9v2h10zM5 7H3v10h2z"/>  <path d="M13 15h-2v6h2zm2-2h-2v8h2zm0 8h-2v2h2zM5 5h10v2H5zm14 12h2V7h-2z"/>',people:'<path d="M5 2h6v2H5zm10 0h4v2h-4zM5 10h6v2H5zm10 0h4v2h-4zm4-6h2v6h-2zm-8 0h2v6h-2zM3 4h2v6H3zM0 18h2v4H0zm14 0h2v4h-2zm8 0h2v4h-2zM4 14h8v2H4zm12 0h4v2h-4zM2 16h2v2H2zm10 0h2v2h-2zm8 0h2v2h-2z"/>',clock:'<path d="M6 2h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zm-2-2h2v2h-2zM4 4h2v2H4zm2 18h12v-2H6zm12-2h2v-2h-2zM4 20h2v-2H4zm7-14h2v7h-2zm2 7h2v2h-2zm2 2h2v2h-2z"/>',history:'<path d="M6 2h14v2H6zm0 18h14v2H6zM20 4h2v16h-2zM4 4h2v16H4z"/>  <path d="M2 7h6v2H2zm0 4h6v2H2zm0 4h6v2H2zM16 4h2v16h-2z"/>',speaker:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm10 0h-4v-2h4v2ZM7 10H5v4h2v2H3V8h4v2Zm14 6h-2V8h2v8Zm-4-2h-2v-4h2v4ZM9 8H7V6h2v2Zm10 0h-4V6h4v2Z"/>',mute:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm-2-8H5v4h2v2H3V8h4v2Zm10.001 5.224h-2v-2H17v-2h-1.999v-2h2v2H19v2h-1.999v2Zm3.999 0h-2v-2h2v2Zm0-4h-2v-2h2v2ZM9 8H7V6h2v2Z"/>',book:'<path d="M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z"/>',arrow:'<path d="M4 11v2h16v-2zm12 2v2h2v-2zm-2 2v2h2v-2zm-2 2v2h2v-2zm4-6V9h2v2z"/>  <path d="M14 15V7h2v8zm-2 2V5h2v12z"/>',right:'<path d="M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z"/>',down:'<path d="M13 16h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 10H5V8h2v2Zm12 0h-2V8h2v2Z"/>',back:'<path d="M20 11v2H4v-2zM8 13v2H6v-2zm2 2v2H8v-2zm2 2v2h-2v-2zm-4-6V9H6v2z"/>  <path d="M10 15V7H8v8zm2 2V5h-2v12z"/>',close:'<path d="M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z"/>',key:'<path d="M11 18H3V16H11V18ZM23 15H21V18H17V16H19V13H21V11H11V8H13V9H23V15ZM3 16H1V8H3V16ZM17 16H15V15H13V16H11V13H17V16ZM9 14H5V10H9V14ZM11 8H3V6H11V8Z"/>',ticket:'<path d="M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM4 8h16v4H4zm2 6h6v2H6z"/>',check:'<path d="M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z"/>',plus:'<path d="M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z"/>',copy:'<path d="M8 6h12v2H8zM4 2h12v2H4zm2 6h2v12H6zM2 4h2v12H2zm6 16h12v2H8zM20 8h2v12h-2zm-4-4h2v2h-2zM4 16h2v2H4z"/>',chat:'<path d="M20 2H4v2h16zm0 14H6v2h14zm2-12h-2v12h2zM4 4H2v18h2zm2 14H4v2h2zm0-6h4v2H6zm0-4h8v2H6z"/>',send:'<path d="M4 19h4v2H2v-8h2v6Zm8 0H8v-2h4v2Zm4-2h-4v-2h4v2Zm4-2h-4v-2h4v2Zm-10-2H4v-2h6v2Zm12 0h-2v-2h2v2ZM8 5H4v6H2V3h6v2Zm12 6h-4V9h4v2Zm-4-2h-4V7h4v2Zm-4-2H8V5h4v2Z"/>',star:'<path d="M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4z"/>',cards:'<path d="M6 8h12v2H6zm0 4h8v2H6zM4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2z"/>',eye:'<path d="M16 20H8v-2h8v2Zm-8-2H4v-2h4v2Zm12 0h-4v-2h4v2ZM4 16H2v-2h2v2Zm10-6h-2v2h2v-2h2v4h-2v2h-4v-2H8v-4h2V8h4v2Zm8 6h-2v-2h2v2ZM2 14H0v-4h2v4Zm22 0h-2v-4h2v4ZM4 10H2V8h2v2Zm18 0h-2V8h2v2ZM8 8H4V6h4v2Zm12 0h-4V6h4v2Zm-4-2H8V4h8v2Z"/>',lock:'<path d="M5 8h14v2H5zm0 12h14v2H5zM3 10h2v10H3zm16 0h2v10h-2zM7 4h2v4H7zm2-2h6v2H9zm6 2h2v4h-2z"/>',replay:'<path d="M13 20H9V18H13V20ZM19 16H21V18H19V20H17V18H15V16H17V8H19V16ZM9 18H7V16H9V18ZM7 6H9V8H7V16H5V8H3V6H5V4H7V6ZM15 16H13V14H15V16ZM23 16H21V14H23V16ZM3 10H1V8H3V10ZM11 10H9V8H11V10ZM17 8H15V6H17V8ZM15 6H11V4H15V6Z"/>',flag:'<path d="M4 2h2v20H4z"/>  <path d="M4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z"/>',play:'<path d="M15 11h-2V9h2zm0 4h-2v-2h2zm-2 2h-2v-2h2zm0-8h-2V7h2zm-2-2H9V5h2zM9 21H7V3h2zm6-8h2v-2h-2zm-6 4h2v2H9z"/>',crown:'<path d="M3 3h2v12H3zm16 0h2v12h-2zm-8 0h2v2h-2zM9 5h2v2H9zM5 5h2v2H5z"/>  <path d="M3 3h2v2H3zm4 4h2v2H7zm6-2h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2zM5 15h14v2H5zm-2 4h18v2H3z"/>',shuffle:'<path d="M10 19H2v-2h8v2Zm12 0h-8v-2h8v2Zm-10-2h-2v-6h2v6Zm6-10h2v2h2v2h-2v2h-2v2h-2v-4h-4V9h4V5h2v2ZM8 11H2V9h6v2Z"/>',spy:'<path d="M15 10h5v2h-5zM4 10h5v2H4zm16 2h2v5h-2zM9 12h2v5H9zm4 0h2v5h-2zM2 12h2v5H2zm13 5h5v2h-5zM4 17h5v2H4zm7-5h2v2h-2zM2 6h2v6H2zm18 0h2v6h-2zM4 4h2v2H4zm14 0h2v2h-2zM6 12h3v2H6zm11 0h3v2h-3zM4 14h2v3H4zm11 0h2v3h-2zm-9 2h3v1H6zm11 0h3v1h-3zm-9-2h1v2H8zm11 0h1v2h-1z"/>',shield:'<path d="M4 2h16v2H4zM2 4h2v10H2zm18 0h2v10h-2zM4 14h2v2H4zm2 2h2v2H6zm4 4h4v2h-4zm10-6h-2v2h2zm-2 2h-2v2h2zm-2 2h-2v2h2zm-6 0H8v2h2z"/>',mask:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',dossier:'<path d="M4 4h6v2H4zm0 14h16v2H4zM20 8h2v10h-2zM2 6h2v12H2zm8 0h10v2H10z"/>',case:'<path d="M2 8h2v12H2zm18 0h2v12h-2zM4 6h16v2H4zm0 14h16v2H4zM8 4h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2z"/>',focus:'<path d="M5 1h14v2H5zM3 3h2v2H3zm0 16h2v2H3zm16 0h2v2h-2zm0-16h2v2h-2zm2 2h2v14h-2zM5 21h14v2H5zM1 5h2v14H1zm8 0h6v2H9zM5 9h2v6H5zm4 8h6v2H9zm8-8h2v6h-2zm-6 0h2v2h-2zM7 7h2v2H7zm0 8h2v2H7zm8 0h2v2h-2zm0-8h2v2h-2zm-6 4h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2z"/>',menu:'<path d="M20 18H4v-2h16v2Zm0-5H4v-2h16v2Zm0-5H4V6h16v2Z"/>',pair:'<path d="M7 2h14v2H7zm0 14h14v2H7zm-4 4h14v2H3zM5 4h2v12H5zM1 8h2v12H1zm20-4h2v12h-2zm-4 6h2v2h-2zm2 2h2v2h-2zm-4 0h2v2h-2zm-2 2h2v2h-2zm-2-8h2v2h-2zM9 8h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2zM3 6h2v2H3zm14 12h2v2h-2z"/>',moon:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',undo:'<path d="M18 20h-6v-2h6v2Zm2-2h-2v-8h2v8Zm-10-4H8v-2H6v-2H4V8h2V6h2V4h2v4h8v2h-8v4Z"/>',trophy:'<path d="M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z"/>'};var At={avalon:{name:"阿瓦隆",type:"阵营推理",time:"30–60",min:5,max:10,intro:"三次远征成功，守住梅林。",steps:[["秘密身份","好人要完成三次任务，邪恶阵营要破坏三次。梅林认得大部分坏人，却不能暴露自己。"],["组队与投票","队长点棋子选人，讨论后分别点「发言完毕」，再投票。同意过半才出发。连续三次否决后，下一支队伍讨论完直接出发。"],["执行任务","队员秘密出牌。好人只能出成功，坏人可选失败。通常有一张失败牌就失败，7 人及以上的第四轮需要两张。"],["最后的机会","好人完成三次任务后，刺客还有一次机会指出梅林。命中则邪恶阵营翻盘，猜错则好人获胜。"]],hint:"第一次玩？当好人就观察投票，当坏人也可以先帮忙完成任务。"},undercover:{name:"谁是卧底",type:"语言推理",time:"10–20",min:3,max:8,intro:"说出线索，找出拿到不同词的人。",steps:[["看自己的暗号","多数人拿到同一个词，卧底拿到另一个相近的词。只有暗号是确定的，谁都可能是卧底。"],["描述暗号","每人说一个特征，不要直接说出暗号。说完请点「发言完毕」。线上依次发言，线下自行决定先后。"],["投出怀疑对象","点一位玩家，再确认投票。最高票出局，平票时只在并列玩家中重投。出局后可以旁观。"],["揭晓胜负","找出所有卧底，平民获胜。场上卧底人数达到平民人数，卧底获胜。"]],hint:"第一句可以从使用场景说起，给自己留一点余地。"},cipher:{name:"无间风云",type:"警匪推理",time:"15–30",min:4,max:8,intro:"查清身份，保住己方首领。",steps:[["确认阵营","每人三张底牌。探长带领忠警，主谋带领黑警，首领牌优先。没有首领牌，就看忠诚与变节哪种更多。"],["每回合选一项行动","调查一张暗牌、领装备、拿枪牌或开枪。领装备和拿枪牌都要亮一张自己的暗牌，全部已亮则免。"],["瞄准与开枪","拿枪时先选目标，下次轮到你才能开枪。持枪时若调查或领装备，行动后可以改指。开枪后 24 秒自动结算，全员表态可提前结算。开枪者可在结算前撤回。"],["保护首领","没有人阻止时，目标亮出全部底牌。普通成员出局，首领第一次受伤并补装备，第二次出局。对方首领出局即胜。一人集齐两张首领牌则独赢。"],["使用装备","共 16 种装备，每人只留一件。有人开枪时，「证人保护」能阻止开枪，旁观者可用「替身通行证」代替目标。选「不干预」后就不能再用装备。"],["咖啡接手","在别人的回合打出咖啡，等对方结束后轮到你，再从你的位置继续。"]],hint:"初次试玩先查一张牌。只看到一张忠诚，还不能确定对方是忠警。"}},yr={good:"好人",evil:"邪恶",civilian:"平民",undercover:"卧底",honest:"忠警",crooked:"黑警",solo:"双面人"},he=(e,t=20)=>`<svg class="glyph" aria-hidden="true" width="${t}" height="${t}" fill="currentColor" viewBox="0 0 24 24">${G1[e]||""}</svg>`,ke=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function br(e,t=""){let r=cr(e);return`<span aria-hidden="true" class="portrait ${t}" data-animal="${r.name}"><img class="portrait-strip${r.duo?" duo-strip":r.masked?" masked-strip":""}" alt="" draggable="false" src="./art/${r.photo}" style="left:-${r.x}%;top:-${r.y}%"></span>`}var bs=e=>`<span aria-hidden="true" class="illustration ${e}"></span>`,$d=e=>`<span class="metadata">${he("people",17)} ${e.min}–${e.max} 人<i></i>${he("clock",16)} ${e.time} 分钟</span>`,Wd=()=>'<span class="trim" aria-hidden="true"></span>';function $1(e){let t=At[e];return`<div class="guide ${e}"><div class="guide-banner"><div class="minor-heading">${he("book")} 游戏规则</div>
    <h2 id="dialog-title">${t.name}${e==="cipher"?" · 雾港对峙":""}</h2>${$d(t)}
    <p>${t.intro}</p></div>
    <ol>${t.steps.map(([r,i])=>`<li><div><strong>${r}</strong><p>${i}</p></div></li>`).join("")}</ol>
    <aside>${he("star",16)}${t.hint}</aside></div>`}var re=(e,t,r="plain",i=!1,n="")=>`<button type="button" class="${r}" data-act="${e}" ${i?"disabled":""} ${n}>${t}</button>`,xa=(e,t,r,i="")=>re(e,he(t),"tool",!1,`aria-label="${r}" title="${r}" ${i}`);function W1(e){return`<canvas width="640" height="548" data-realm="${e}" class="miniature" aria-hidden="true"></canvas>`}var G4=(e,t)=>typeof e=="string"&&e.startsWith(t)&&/^[A-Za-z0-9_-]{32}$/.test(e.slice(t.length));function $4(e){let t=crypto.getRandomValues(new Uint8Array(24));return e+btoa(String.fromCharCode(...t)).replace(/\+/g,"-").replace(/\//g,"_")}function jd(e,t,r){let i=["avalon","undercover","cipher"].includes(r)?"invite-"+r+".html":"",n=new URL("./"+i,e);return n.searchParams.set("room",String(t)),n.href}async function Sc(e,t,r=""){let i=new AbortController,n=setTimeout(()=>i.abort(),r?15e3:8500);try{let a={"Content-Type":"application/json"};r&&(a["X-Roundtable-Book"]=r);let s=await fetch(e,{method:"POST",headers:a,body:JSON.stringify(r?{...t,avatar20:!0}:t),signal:i.signal,credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer"}),o=await s.json();if(s.status>=500)throw Error("暂时无法连接房间服务。");if(!s.ok||!o.ok)throw Object.assign(new Error(o.error||"操作没有完成，请重试"),{code:o.errorCode||"REQUEST",active:o.active});return o}finally{clearTimeout(n)}}function Ms(e){return Object.assign(new Error(e),{code:"STORAGE"})}function j1(e,t){if(!e)return null;let r=new URL(e),i=["127.0.0.1","localhost"].includes(r.hostname);if(r.protocol!=="https:"&&!i)throw Error("请使用安全的连接。");let n="WX1.",a=g=>G4(g,n),s=r.href,o="roundtable.wechat.v1";function l(){try{let g=t().getItem(o);return a(g)?g:null}catch{return null}}function c(g){if(!a(g))throw Ms("存档码格式不正确。");try{if(t().setItem(o,g),l()===g)return}catch{}throw Ms("请允许当前浏览器保存网站数据，再使用云存档。")}let h=l();function d(){if(!h){let g=l()||$4(n);c(g),h=g}if(l()!==h)throw Ms("此设备已切换存档，请刷新页面。");return h}async function p(g){let u=d(),y=await Sc(s,g,u);if(h!==u||l()!==u)throw Ms("此设备已切换存档，请刷新页面。");return y}async function x(g){let u=g.trim();if(!a(u))throw Ms("请输入以 "+n+" 开头的完整个人存档码。");let y=await Sc(s,{op:"book"},u);if(!y.profile)throw Ms("找不到这份存档，请核对后重试。");return{key:u,profile:y.profile,active:y.active}}function v(g){c(g),h=g}function m(){h&&h===l()&&t().removeItem(o),h=null}return{call:p,preview:x,use:v,forget:m,storageName:o,exists:()=>!!h,key:()=>h&&l()===h?h:null}}function wc(){let e=crypto.getRandomValues(new Uint8Array(1))[0]%Mi.length;return{avatar:e,nickname:Mi[e]}}function q1(){return'<span class="edition" title="微信和网页共用同一张桌">微信同桌</span>'}function qd(e){return!e||!At[e.id]?"":re("resume",he("replay",16)+"继续"+At[e.id].name+" · "+ke(e.code),"resume-room")}function X1(e){return`<div class="archive-bar"><div class="archive-note">${he(e?"check":"key",17)}
    <span>${e?"已连接云存档":"保存名片或开局时建立云存档"}</span></div>
    ${re("archive",e?"备份与恢复":"找回存档","inline")}</div>`}function Z1(e,t){return`<div class="sheet archive">
    <div class="minor-heading">${he("lock",17)} 仅自己可见</div><h2 id="dialog-title">个人云存档</h2>
    <p class="note">微信与网页共用同一份 WX1 存档。</p>
    ${t?`<div class="archive-person">${br(e.avatar)}
      <div><b>${ke(e.nickname)}</b><small>个人资料和已结束的对局自动保存</small></div></div>
      <p>换设备前请备份个人存档码。凭它就能找回名片和战绩，这也是唯一的恢复凭证。</p>
      <div class="archive-warning">${he("lock",18)}<span>请保存在安全的地方。邀请朋友只需要房间号，别把存档码发给任何人。</span></div>
      ${re("copyBook",he("copy",18)+"复制个人存档码","primary")}
      ${re("revealBook",he("eye",16)+"显示存档码","secondary",!1,'aria-pressed="false"')}
      <div class="secret-output" hidden><input id="backup-value" aria-label="我的个人存档码" readonly autocomplete="off" spellcheck="false"></div>`:"<p>已经玩过？输入之前备份的个人存档码，在这里继续使用自己的头像、昵称和对局记录。</p>"}
    ${re("restoreBook",he("key",17)+(t?"使用其他存档":"输入个人存档码"),t?"secondary":"primary")}
    <p class="privacy-note">无需注册。昵称和头像会显示给同桌玩家。个人记录保存游戏、时间、人数、自己的身份和赛果，不保存聊天内容与他人身份。房间闲置约四小时后失效。</p>
    <div class="archive-actions">
       ${re("editCard","返回名片","inline")}
       ${t?re("bookOptions","存档管理","inline"):""}
    </div></div>`}function Y1(e){return`<form class="sheet archive" id="restore-book">
    <div class="minor-heading">${he("key",17)} 跨设备恢复</div><h2 id="dialog-title">找回个人存档</h2>
    <p>请在原设备上点右上角头像，打开「备份与恢复」并复制存档码。</p>
    <label for="restore-value">个人存档码</label>
    <input id="restore-value" type="password" class="field" name="pass" maxlength="90" placeholder="WX1. …" autocomplete="off" autocapitalize="none" spellcheck="false" required>
    ${e?"<small>这会切换本机的存档。请先备份当前存档码，原记录会保留在云端。</small>":""}
    <button class="primary">核对存档</button>${re("archive","返回","secondary")}</form>`}function K1(e){return`<div class="sheet archive"><h2 id="dialog-title">使用这份存档？</h2>
    <div class="archive-person">${br(e.avatar)}<strong>${ke(e.nickname)}</strong></div>
    <p>确认后，本设备将同步这份名片和对局记录。</p>
    ${re("useBook","确认使用","primary")}${re("archive","取消","secondary")}</div>`}function J1(){return`<div class="sheet archive"><h2 id="dialog-title">存档管理</h2>
    <p>退出后本机将不再关联这份云存档。请先备份存档码，否则无法找回。</p>
    ${re("archive","返回备份","primary")}
    ${re("forgetBook","仅在本机退出","secondary")}
    ${re("erasePrompt","删除我的云存档","danger")}</div>`}function Q1(){return`<form class="sheet archive" id="erase-book">
    <h2 id="dialog-title">删除云存档？</h2>
    <p>删除后，所有设备上的这份名片、战绩和存档码都将失效。此操作无法撤销。</p>
    <label for="confirm-erase">请输入「删除」以确认</label>
    <input id="confirm-erase" name="confirm" class="field" required autocomplete="off" pattern="删除" maxlength="2">
    <button class="danger" disabled>永久删除</button>
    ${re("archive","取消","secondary")}</form>`}function eg(e){return`<div class="sheet archive"><h2 id="dialog-title">已在另一张桌边</h2>
    <p>${ke(At[e.id]?.name)} · ${ke(e.code)}。一份存档只能占一个座位，回到原桌后可以继续或离开。</p>
    ${re("resume","回到原桌","primary")}${re("close","返回大厅","secondary")}</div>`}var W4=e=>new Date(e).toLocaleString("zh-CN",{year:"numeric",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1});function Xd(e,t,r=1){let{wins:i,total:n,entries:a,before:s}=t,o=a.map(l=>{let c=At[l.id],h=l.role||yr[l.side];if(!c)return"";let d=ke(l.count)+" 人",p=l.seconds<60?"不到 1 分钟":Math.max(1,Math.round(l.seconds/60))+" 分钟",x=l.id==="avalon"?"任务 "+l.trace.filter(v=>v==="win").length+" 成 "+l.trace.filter(v=>v==="loss").length+" 败":"共 "+l.rounds+(l.id==="cipher"?" 回合":" 轮");return`<details class="past-game ${l.id}">
      <summary>
        <span class="mini-art">${bs(l.id)}</span>
        <span class="past-name"><b>${c.name}</b><small>${W4(l.at)} · ${d}</small></span>
        <span class="past-label ${l.won?"victory":""}">${l.won?"胜利":"落败"}<small>${ke(h)}</small></span>
        ${he("down",15)}
      </summary>
      <div class="past-result">${ke(yr[l.winner])}胜利 · ${x}<small>${p}${l.practice?" · 单人试玩":""}${l.reason?" · "+ke(l.reason):""}</small></div>
    </details>`}).join("");return`<div class="sheet archive results">
    <h2 id="dialog-title">对局记录</h2>
    <div class="stats">
      ${br(e.avatar)}
      <div><b>${ke(e.nickname)}</b><small>${n?"云端记录":"个人名片"}</small></div>
      <span><strong>${n}</strong>总局数</span><span><strong>${i}</strong>获胜</span>
    </div>
    ${n?`<div class="past-list">${o}</div>`:`<div class="empty">${he("history",37)}<p>还没有完成的对局</p><small>每次结算都会自动记录你的身份和赛果。</small>${re("close","去选一局","secondary")}</div>`}
    ${r>1||s?`<div class="book-pages">${re("newer","上一页","inline",r===1)}<span>${r}</span>${re("older","下一页","inline",!s)}</div>`:""}
    ${re("archive",he("key",16)+"存档备份与恢复","inline archive-link")}</div>`}function Tc(e=0){let t=null,r=e;return{advance(i){return t!==null&&(r+=Math.max(0,Math.min(160,i-t))),t=i,r},read(){return r},pause(){t=null}}}function Ti(e,t){let r=Math.min(1,Math.max(0,e/t));return r*r*(3-2*r)}function Ec(e=0){let t=Tc(e),r=Tc(e),i=t;return{focus(n){let a=n?r:t;return a===i?!1:(i.pause(),i=a,i.pause(),!0)},read:()=>i.read(),pause:()=>i.pause(),advance:n=>i.advance(n)}}function tg(e,t,r="",i=!1){if(e&&e.posture===t&&e.mark===r)return e;let n={posture:t,mark:r,pose:null,lighting:[0,0,0,0],move:null};if(!e?.pose||i||r==="private"||e.mark==="private"||e.mark==="nominated"&&r!=="voting"||e.mark==="voting"&&!r)return n;let a=r==="joining"||r==="nominated",s=r==="runoff"&&e.mark!=="runoff";return!a&&!s&&e.posture===t&&!e.move||(n.move={from:e.pose.slice(),glow:e.lighting[3],raised:a,candidate:s,start:null}),n}function rg(e,t,r,i){let n=e.move;n&&n.start==null&&(n.start=r);let a=n?Math.max(0,r-n.start):0;if(!n||i||a>=(n.raised||n.candidate?660:230))return e.pose=t,e.move=null,e.lighting[3]=0,t;let s=Ti(a,220),o=t.map((h,d)=>n.from[d]+(h-n.from[d])*s),l=n.raised?.92:n.candidate?.48:0,c=a<85?n.glow+(l-n.glow)*Ti(a,85):l*(1-Ti(a-85,575));return e.lighting[3]=c,n.raised&&(o[2]+=.32*Math.sin(Math.PI*Ti(a,395))),e.pose=o,o}var Ss=[{id:"lens",title:"显影镜",effect:"查验另一人的一张暗牌，不消耗本轮行动。",when:"任意行动阶段"},{id:"press",title:"记者证",effect:"选一张你亲自查过、仍然有效的暗牌，向全桌公开。",when:"任意行动阶段"},{id:"veil",title:"化名册",effect:"收回你的一张普通明牌，重新混排自己的暗牌。已受伤时不可用。",when:"任意行动阶段"},{id:"swap",title:"调包信",effect:"交换自己与另一人各一张暗牌。可能更换阵营，集齐两张首领牌可独赢。",when:"任意行动阶段"},{id:"seal",title:"封存令",effect:"让另一位持牌者交回枪牌，解除其指向。",when:"任意行动阶段"},{id:"witness",title:"证人保护",effect:"阻止本次开枪，开枪者交回枪牌。已表态后不能再用。",when:"开枪后、结算前"},{id:"shift",title:"换班表",effect:"改变轮转方向，此后按新方向行动。",when:"任意行动阶段"},{id:"aid",title:"急救箱",effect:"移除一名在场首领的受伤标记。已经亮出的牌仍然公开。",when:"任意行动阶段"},{id:"return",title:"接应车",effect:"令一名出局的普通成员以公开身份回到桌边。",when:"任意行动阶段"},{id:"mirror",title:"替身通行证",effect:"仅旁观者可在表态前替代目标。每次开枪限改一次，倒计时继续。",when:"开枪后、结算前"},{id:"split",title:"密令改签",effect:"把自己的一张普通暗牌在忠诚与变节间翻转，可能换队。首领牌不能改签。",when:"任意行动阶段"},{id:"coffee",title:"咖啡",effect:"当前回合结束后由你行动，再从你的位置按当前方向轮转。已有接手人时不能用。",when:"其他玩家的回合"},{id:"bag",title:"证物袋",effect:"把一位桌友的装备交给另一位桌友，不能交给自己。收到第二件时由接收者选留一件。",when:"任意行动阶段"},{id:"polygraph",title:"测谎仪",effect:"与另一人互查全部暗牌。双方只在各自的私人笔记里看到结果。",when:"任意行动阶段"},{id:"serum",title:"吐真剂",effect:"指定一位还有暗牌的玩家，由对方自己选一张公开。可以指定自己。",when:"任意行动阶段"},{id:"taser",title:"电击器",effect:"自己行动且没有枪牌时，从另一人接手枪牌并立即选定指向。本回合不能开枪。",when:"自己的行动阶段"}];var Po=Ss.map(e=>e.id),Do=["quest","sunstone","bloodstone","approve","reject","mark","chest","crown","ballot","lantern"],j4=new Set(Po.concat(Do)),Zd=new Map,it=14723153,Xt=11366206,ir=16771258,Zt=1974580,Io=4605272,Ac=7484711,Ts=1209198,Yd=7662559,Es=16742739,_a=9644353,ws=2181233,q4=5517387;function ag(e){return j4.has(e)?(Zd.has(e)||Zd.set(e,ls(e,t=>X4(t,e))),Zd.get(e)):null}function X4(e,t){let{drum:r,box:i,beam:n,face:a,joint:s,at:o}=e,l=(v,m,g,u,y,f,_,M=0)=>i(v,m-y*.5,g,u,y,f,_,M),c=(v,m,g,u,y=0)=>n(v,m,g,u,8,y),h=(v,m,g,u,y,f,_=0,M=24)=>n([v,m,g],[v,m,g+y],u,f,M,_),d=(v,m,g,u,y,f)=>{let _=[[v-u,m,g],[v,m+y,g],[v+u,m,g],[v,m-y,g]];for(let M=0;M<4;M++)a([_[M],_[(M+1)%4],[v,m,g+u*.6]],f,M===0?Qe:Kt)};function p(v,m,g,u){for(let y of[-1,1])for(let f of[-1,1])l(y*(v-12),m+f*(u-6),g,25,9,9,it,H),l(y*(v-6),m+f*(u-13),g,9,25,9,it,H)}function x(v,m,g,u=it){l(v,m,g,26,35,10,u,H),l(v,m,g+6,13,16,4,Zt),l(v,m+5,g+10,7,17,4,it)}if(t==="lens"){c([-134,-80,0],[-15,68,0],21,Xt,H),c([-133,-81,0],[-64,6,0],23,Ac),c([-144,-95,0],[-133,-81,0],26,it,H),c([-71,-3,0],[-61,10,0],28,it,H),h(41,119,-19,107,37,it,H),h(41,119,18,95,5,Zt),h(41,119,23,85,6,2777963,Kt),h(41,119,29,77,4,4697780,Kt),h(41,119,-23,89,6,3843763,Kt);for(let v=0;v<3;v++)c([8+v*18,171-v*6,36],[-11+v*16,143-v*11,36],5-v,12386292,Qe);d(93,69,32,7,11,ir)}else if(t==="press"){l(0,56,0,254,166,97,Zt),l(0,129,1,258,36,100,9603207,H),l(0,-24,0,256,16,100,Xt,H),l(-61,169,4,78,63,58,Io),l(-61,173,34,54,26,7,ir,Qe),l(61,129,52,42,26,12,ws,Kt),r(87,146,2,19,18,_a,12,19,H);for(let v=0;v<4;v++)h(10,49,40+v*21,76-v*5,22,[Xt,Io,it,Zt][v],H);h(10,49,126,44,7,ws,Kt),h(10,49,135,32,4,2700627,Kt),h(-2,66,139,10,2,9556450,Qe);for(let v=0;v<3;v++)l(-97+v*9,36,52,4,91,6,5327186);for(let v=0;v<4;v++)l(-68+v*39,44,-51,25,37,9,Io)}else if(t==="veil"){l(0,67,0,191,254,51,Zt),l(4,70,0,192,243,44,ir);for(let v of[-27,27])l(0,70,v,208,262,13,ws);l(-89,70,0,31,260,74,4470098);for(let v of[-40,-18,155,176])l(-89,v,0,34,8,77,it,H);p(98,70,36,125);for(let v of[-1,1]){c([8,44,38],[v*67,112,38],11,it,H);for(let m=0;m<3;m++)l(7+v*(35+12*m),83-m*17,39,28,7,9,it,H)}d(8,66,48,19,40,ir),l(27,-56,1,19,49,6,_a)}else if(t==="swap"){l(0,60,0,299,187,28,14067058),l(0,61,10,288,180,20,ir),a([[-146,149,25],[146,149,25],[0,34,32]],16500621);for(let v of[-1,1])c([v*143,151,26],[0,34,34],3,Xt),c([v*141,-24,26],[v*36,57,25],2,Xt);h(0,43,27,39,12,_a,0,13),h(0,43,40,30,8,12399928,H,12),d(0,43,50,13,21,ir),l(0,60,-18,266,159,4,13469532),l(0,61,-22,255,149,4,ir)}else if(t==="seal")l(0,-42,0,211,55,138,Xt,H),l(0,-60,0,218,15,146,5317420),l(0,-12,0,196,17,129,it,H),r(0,-5,0,60,27,it,12,39,H),r(0,22,0,43,42,Ac,12,27),r(0,64,0,27,64,9650476,12,60),r(0,127,0,60,45,10570036,12,48),r(0,172,0,48,15,it,12,33,H),r(0,59,0,34,8,it,12,33,H),d(0,-37,71,16,22,ir);else if(t==="witness"){for(let v=0;v<3;v++){let m=126-14*v,g=v*13;l(0,120,g,2*m,129-v*15,19,[Xt,ir,ws][v],v<2?H:0),a([[-m,66+v*2,g+10],[m,66+v*2,g+10],[0,-86+14*v,g+10]],[Xt,ir,ws][v])}h(0,82,37,54,13,1583428);for(let v=0;v<5;v++){let m=ct*v/5,g=u=>[Math.sin(u)*77,82+Math.cos(u)*77,54];a([[0,82,64],g(m),g(m+2*ct/5)],v%2?it:ir,H)}d(0,82,63,25,30,it);for(let v of[-1,1])for(let m=0;m<3;m++)l(v*(84-m*12),96-m*26,41,8,21,6,it,H)}else if(t==="shift"){h(0,207,-10,28,17,it,H),h(0,207,8,15,4,Zt),l(0,176,1,36,26,41,Xt,H),h(0,55,-22,124,48,Xt,H),h(0,55,27,121,9,it,H),h(0,55,37,107,8,1452089);for(let v=0;v<12;v++){let m=Math.sin(v*ct/12),g=Math.cos(v*ct/12);c([m*80,55+g*80,49],[m*97,55+g*97,49],4,ir,H)}s(4,0,55,57,()=>c([0,55,57],[4,120,57],4,16412756,Qe)),c([4,55,54],[-42,78,54],5,it,H),h(0,55,58,13,8,it,H)}else if(t==="bag"){l(0,43,0,218,204,64,7553066),l(0,54,5,228,173,69,13210712),l(0,85,40,222,116,9,9786423),a([[-111,134,47],[111,134,47],[94,87,47],[0,31,48],[-94,87,47]],15910797);for(let v of[-1,1])c([0,33,50],[v*96,90,50],3,Xt,H),l(v*79,39,1,15,198,79,6173994),x(v*79,12,45),l(v*50,161,0,14,52,20,Zt),l(v*50,144,0,24,18,24,it,H);l(0,188,0,110,18,22,Ac),l(0,192,0,74,18,26,6765610),h(0,43,48,36,9,8659254,0,12),h(0,43,58,29,5,13579584,0,12),d(0,43,64,12,16,it)}else if(t==="polygraph"){l(0,56,-5,262,220,94,Zt),l(0,56,42,245,200,12,Xt,H),l(0,56,50,237,192,11,4281957),l(0,86,55,211,111,13,Zt),l(0,86,63,194,96,5,931899);for(let m=-3;m<=3;m++)l(m*24,86,67,1.6,93,2,2909027);for(let m=-1;m<=1;m++)l(0,86+m*25,67,192,1.6,2,2909027);let v=[[-95,80],[-64,80],[-47,103],[-31,80],[-15,80],[2,125],[20,49],[36,94],[52,80],[93,80]];v.slice(1).forEach(([m,g],u)=>c([...v[u],71],[m,g,71],3.4,8323019,Qe));for(let m of[-80,80])h(m,-4,56,21,16,Zt,H),h(m,-4,72,16,3,it,H),l(m,-4,77,4,16,3,Zt);for(let m of[-1,0,1])l(m*23,-5,60,14,11,6,m?Ts:Es,Qe);for(let m of[-89,89])l(m,-61,0,41,14,71,Xt,H)}else if(t==="serum"){r(0,-74,0,66,17,Xt,12,77,H),r(0,-57,0,76,127,3771804,12,83,Kt),r(0,70,0,83,49,9629413,12,35,Kt),r(0,119,0,34,48,3771804,12,34,Kt),r(0,160,0,43,17,it,12,43,H),r(0,177,0,27,31,11890492,10,33),r(0,207,0,34,5,15316860,10),r(0,-19,0,81,61,16768949,12,84),d(0,10,86,18,25,1794662);for(let g of[-36,-22])c([g,58,74],[g,72,74],3,ir,Qe);for(let g of[-.4,2.9])o(0,0,0,g,()=>l(-52,-39,58,6,17,6,9629413,Qe))}else if(t==="taser"){l(0,53,0,168,268,67,Zt),l(0,60,0,184,220,79,13991465),l(0,69,41,152,172,13,3419448);for(let v of[-1,1])l(84*v,70,45,9,180,6,it,H),l(53*v,188,0,33,25,45,Xt,H),l(53*v,205,0,22,12,33,9761773,Qe);for(let v=-2;v<=2;v++)l(v*22,-50,37,10,28,7,Io);a([[6,144,50],[-51,55,50],[-6,55,50],[41,144,50]],16764214,Qe),a([[-8,83,51],[50,83,51],[-26,-5,51]],16771695,Qe),l(0,72,-43,111,120,8,Io);for(let v=-2;v<=2;v++)l(0,72+v*18,-49,90,6,6,Zt)}else if(t==="coffee"){for(let[u,y,f,_,M]of[[-92,119,10,2311766,139],[-82,139,9,it,141],[-73,141,5,16770490,134]])r(-13,u,0,y,f,_,24,M,_===it?H:0);r(-19,-68,0,58,13,Xt,16,63,H),r(-19,-55,0,63,107,16770490,16,91),r(-19,-29,0,71,51,2311766,16,84);for(let[u,y]of[[-31,71],[22,85]])r(-19,u,0,y,5,it,16,y+1,H);r(-19,52,0,93,10,Xt,16,93,H),r(-19,62,0,93,4,ir,16,91),r(-19,66,0,79,1,4858905,20),r(-19,67,0,71,1,9585442,20),r(-21,68,-3,61,1,4857877,20);let g=[[61,42,0],[111,44,0],[127,24,0],[126,-6,0],[105,-25,0],[45,-38,0]];g.slice(1).forEach((u,y)=>c(g[y],u,12,16770490,H)),e.at(-19,-2,80,0,()=>d(0,0,0,17,20,it));for(let[u,y]of[[-46,118],[10,159]]){let f=[[u,82,2],[u-10,99,2],[u+10,116,1],[u+11,y+6,1],[u-8,y+23,0]];f.slice(1).forEach((_,M)=>c(f[M],_,5-M*.65,16768949,Qe))}}else if(t==="aid"||t==="chest"){let v=t==="aid";l(0,46,0,242,177,125,v?Ts:Ac),l(0,93,0,245,8,127,Zt),l(0,-42,0,242,12,125,Xt,H);for(let g of[-1,1])l(g*46,147,0,13,36,26,it,H),l(g*95,49,0,13,185,132,v?8830130:Z4),x(g*79,87,68);l(0,169,0,103,23,28,Zt),v?(l(0,25,68,115,32,9,ig),l(0,25,68,32,115,9,ig)):(l(0,30,66,90,73,12,Xt,H),l(0,30,73,71,53,6,Zt),d(0,30,77,16,22,it))}else if(t==="return"){l(0,24,0,320,88,146,15635526,H),l(0,1,0,326,25,156,Zt),l(-8,96,0,185,71,118,3560040,Kt),l(-8,135,0,201,13,127,it,H),l(-8,152,0,51,21,27,sg,Qe);for(let v of[-1,1]){for(let m of[-1,1])h(m*99,0,v===1?72:-93,45,21,Zt),h(m*99,0,v===1?94:-101,28,9,Xt,H),h(m*99,0,v===1?103:-106,12,4,9082531,H),l(v*160,39,m*49,7,21,28,v>0?ir:Es,Qe);l(-6,103,v*60,11,62,8,it,H);for(let m=0;m<9;m++)l(m*17-74,51+m%2*10,v*73,16,10,5,Zt)}}else if(t==="mirror"){h(0,62,-18,121,36,Xt,H,12),h(0,62,20,114,7,ws,Kt,12);for(let v of[-1,1])l(v*53,86,36,90,87,20,ir),l(v*48,81,49,48,26,9,Zt),l(v*72,136,43,63,17,14,it,H),l(v*40,37,42,47,23,15,ng),l(v*83,158,40,14,51,13,it,H);l(0,60,45,36,112,33,ng),d(0,118,55,18,31,Yd),l(0,-64,-8,26,56,26,it,H)}else if(t==="split")for(let v of[-1,1])o(v*53,v*18,v*29,v*.32,()=>{l(0,67,0,156,232,18,it,H),l(0,67,0,140,216,21,v===1?_a:Ts),d(0,67,14,37,57,v===1?Es:Yd),p(65,67,14,97)});else Y4(e,t,l,h,d,c)}var Z4=5385522,ig=15988970,sg=16768642,ng=14259532;function Y4(e,t,r,i,n,a){let{drum:s,at:o,beam:l}=e;if(t==="quest"){r(0,60,0,191,210,12,15911303);for(let c of[-1,1]){a([-114,63+c*110,0],[114,63+c*110,0],22,15314284);for(let h of[-1,1])a([h*108,63+c*110,0],[h*129,63+c*110,0],27,it,H)}for(let c=0;c<3;c++)r(-11,139-c*17,8,122-c*31,6,7,11627078);i(10,28,9,40,13,_a),n(10,28,24,18,26,it)}else if(t==="sunstone"||t==="bloodstone"){let c=t==="sunstone",h=c?4514765:16734277;s(0,-74,0,110,22,Zt,10,113),s(0,-52,0,115,14,it,10,103,H),s(0,-38,0,95,17,c?Ts:_a,10,80,H),s(0,-26,0,36,104,c?2139034:13186881,6,83,Kt),s(0,78,0,83,148,h,6,0,Kt);for(let d=0;d<5;d++)o(0,0,0,d*ct/5,()=>{s(0,-26,86,26,69,it,4,0,H),n(0,-40,108,10,13,h)})}else if(["approve","reject","mark"].includes(t)){let c=t==="approve"?Ts:t==="reject"?_a:q4;if(i(0,62,-22,131,47,Xt,H),i(0,62,25,132,8,it,H),i(0,62,34,115,6,c),t==="approve")a([-64,63,52],[-15,12,52],15,ir,H),a([-15,12,52],[71,112,52],15,ir,H);else if(t==="reject")for(let h of[-1,1])a([-59*h,124,51],[59*h,1,51],15,ir,H);else{i(0,62,41,76,6,Es,Qe),i(0,62,47,61,6,c),n(0,62,55,18,22,Es);for(let h=0;h<4;h++){let d=ct*h/4;a([Math.cos(d)*49,62+Math.sin(d)*49,57],[Math.cos(d)*95,62+Math.sin(d)*95,57],6,it,H)}}}else if(t==="crown"){s(0,-33,0,112,61,Xt,12,121,H),s(0,-20,0,121,33,it,12,121,H);for(let c=0;c<8;c++)o(0,0,0,ct*c/8,()=>{e.roof(0,20,107,96,c%2?100:146,39,9,13,it,H),s(0,c%2?115:160,107,13,18,ir,6,9,H),n(0,56,127,16,22,c%2?Yd:Es)})}else if(t==="ballot")r(0,23,0,211,133,146,Ts),r(0,82,0,227,23,159,Xt,H),r(0,94,0,139,7,22,Zt),r(0,129,0,109,111,9,ir),r(0,171,0,114,9,10,it),n(0,18,75,20,27,it);else if(t==="lantern"){s(0,-64,0,91,33,Zt,8,79),s(0,-33,0,84,14,it,8,85,H),s(0,-17,0,62,146,sg,8,61,Qe);for(let c=0;c<8;c++)o(0,0,0,c*ct/8,()=>r(0,48,67,10,171,10,Xt,H));s(0,122,0,95,52,it,8,41,H),s(0,174,0,42,16,Zt,8,38),i(0,209,-6,26,13,it,H),i(0,209,7,16,4,Zt)}}function Uo(e){let t=e[0],r=e[1],i=e[2];return Math.sqrt(t*t+r*r+i*i)}function tf(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function K4(e,t,r,i){return e[0]=t,e[1]=r,e[2]=i,e}function og(e,t,r){return e[0]=t[0]+r[0],e[1]=t[1]+r[1],e[2]=t[2]+r[2],e}function lg(e,t,r){return e[0]=t[0]-r[0],e[1]=t[1]-r[1],e[2]=t[2]-r[2],e}function J4(e,t,r){return e[0]=t[0]*r[0],e[1]=t[1]*r[1],e[2]=t[2]*r[2],e}function Q4(e,t,r){return e[0]=t[0]/r[0],e[1]=t[1]/r[1],e[2]=t[2]/r[2],e}function Kd(e,t,r){return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e}function e5(e,t){let r=t[0]-e[0],i=t[1]-e[1],n=t[2]-e[2];return Math.sqrt(r*r+i*i+n*n)}function t5(e,t){let r=t[0]-e[0],i=t[1]-e[1],n=t[2]-e[2];return r*r+i*i+n*n}function cg(e){let t=e[0],r=e[1],i=e[2];return t*t+r*r+i*i}function r5(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}function i5(e,t){return e[0]=1/t[0],e[1]=1/t[1],e[2]=1/t[2],e}function rf(e,t){let r=t[0],i=t[1],n=t[2],a=r*r+i*i+n*n;return a>0&&(a=1/Math.sqrt(a)),e[0]=t[0]*a,e[1]=t[1]*a,e[2]=t[2]*a,e}function Mg(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function ug(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[0],o=r[1],l=r[2];return e[0]=n*l-a*o,e[1]=a*s-i*l,e[2]=i*o-n*s,e}function n5(e,t,r,i){let n=t[0],a=t[1],s=t[2];return e[0]=n+i*(r[0]-n),e[1]=a+i*(r[1]-a),e[2]=s+i*(r[2]-s),e}function a5(e,t,r,i,n){let a=Math.exp(-i*n),s=t[0],o=t[1],l=t[2];return e[0]=r[0]+(s-r[0])*a,e[1]=r[1]+(o-r[1])*a,e[2]=r[2]+(l-r[2])*a,e}function s5(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[3]*i+r[7]*n+r[11]*a+r[15];return s=s||1,e[0]=(r[0]*i+r[4]*n+r[8]*a+r[12])/s,e[1]=(r[1]*i+r[5]*n+r[9]*a+r[13])/s,e[2]=(r[2]*i+r[6]*n+r[10]*a+r[14])/s,e}function o5(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[3]*i+r[7]*n+r[11]*a+r[15];return s=s||1,e[0]=(r[0]*i+r[4]*n+r[8]*a)/s,e[1]=(r[1]*i+r[5]*n+r[9]*a)/s,e[2]=(r[2]*i+r[6]*n+r[10]*a)/s,e}function l5(e,t,r){let i=t[0],n=t[1],a=t[2];return e[0]=i*r[0]+n*r[3]+a*r[6],e[1]=i*r[1]+n*r[4]+a*r[7],e[2]=i*r[2]+n*r[5]+a*r[8],e}function c5(e,t,r){let i=t[0],n=t[1],a=t[2],s=r[0],o=r[1],l=r[2],c=r[3],h=o*a-l*n,d=l*i-s*a,p=s*n-o*i,x=o*p-l*d,v=l*h-s*p,m=s*d-o*h,g=c*2;return h*=g,d*=g,p*=g,x*=2,v*=2,m*=2,e[0]=i+h+x,e[1]=n+d+v,e[2]=a+p+m,e}var u5=(function(){let e=[0,0,0],t=[0,0,0];return function(r,i){tf(e,r),tf(t,i),rf(e,e),rf(t,t);let n=Mg(e,t);return n>1?0:n<-1?Math.PI:Math.acos(n)}})();function h5(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}var vn=class Sg extends Array{constructor(t=0,r=t,i=t){return super(t,r,i),this}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(t){this[0]=t}set y(t){this[1]=t}set z(t){this[2]=t}set(t,r=t,i=t){return t.length?this.copy(t):(K4(this,t,r,i),this)}copy(t){return tf(this,t),this}add(t,r){return r?og(this,t,r):og(this,this,t),this}sub(t,r){return r?lg(this,t,r):lg(this,this,t),this}multiply(t){return t.length?J4(this,this,t):Kd(this,this,t),this}divide(t){return t.length?Q4(this,this,t):Kd(this,this,1/t),this}inverse(t=this){return i5(this,t),this}len(){return Uo(this)}distance(t){return t?e5(this,t):Uo(this)}squaredLen(){return cg(this)}squaredDistance(t){return t?t5(this,t):cg(this)}negate(t=this){return r5(this,t),this}cross(t,r){return r?ug(this,t,r):ug(this,this,t),this}scale(t){return Kd(this,this,t),this}normalize(){return rf(this,this),this}dot(t){return Mg(this,t)}equals(t){return h5(this,t)}applyMatrix3(t){return l5(this,this,t),this}applyMatrix4(t){return s5(this,this,t),this}scaleRotateMatrix4(t){return o5(this,this,t),this}applyQuaternion(t){return c5(this,this,t),this}angle(t){return u5(this,t)}lerp(t,r){return n5(this,this,t,r),this}smoothLerp(t,r,i){return a5(this,this,t,r,i),this}clone(){return new Sg(this[0],this[1],this[2])}fromArray(t,r=0){return this[0]=t[r],this[1]=t[r+1],this[2]=t[r+2],this}toArray(t=[],r=0){return t[r]=this[0],t[r+1]=this[1],t[r+2]=this[2],t}transformDirection(t){let r=this[0],i=this[1],n=this[2];return this[0]=t[0]*r+t[4]*i+t[8]*n,this[1]=t[1]*r+t[5]*i+t[9]*n,this[2]=t[2]*r+t[6]*i+t[10]*n,this.normalize()}},hg=new vn,d5=1,f5=1,dg=!1,wg=class{constructor(e,t={}){e.canvas||console.error("gl not passed as first argument to Geometry"),this.gl=e,this.attributes=t,this.id=d5++,this.VAOs={},this.drawRange={start:0,count:0},this.instancedCount=0,this.gl.renderer.bindVertexArray(null),this.gl.renderer.currentGeometry=null,this.glState=this.gl.renderer.state;for(let r in t)this.addAttribute(r,t[r])}addAttribute(e,t){if(this.attributes[e]=t,t.id=f5++,t.size=t.size||1,t.type=t.type||(t.data.constructor===Float32Array?this.gl.FLOAT:t.data.constructor===Uint16Array?this.gl.UNSIGNED_SHORT:this.gl.UNSIGNED_INT),t.target=e==="index"?this.gl.ELEMENT_ARRAY_BUFFER:this.gl.ARRAY_BUFFER,t.normalized=t.normalized||!1,t.stride=t.stride||0,t.offset=t.offset||0,t.count=t.count||(t.stride?t.data.byteLength/t.stride:t.data.length/t.size),t.divisor=t.instanced||0,t.needsUpdate=!1,t.usage=t.usage||this.gl.STATIC_DRAW,t.buffer||this.updateAttribute(t),t.divisor){if(this.isInstanced=!0,this.instancedCount&&this.instancedCount!==t.count*t.divisor)return console.warn("geometry has multiple instanced buffers of different length"),this.instancedCount=Math.min(this.instancedCount,t.count*t.divisor);this.instancedCount=t.count*t.divisor}else e==="index"?this.drawRange.count=t.count:this.attributes.index||(this.drawRange.count=Math.max(this.drawRange.count,t.count))}updateAttribute(e){let t=!e.buffer;t&&(e.buffer=this.gl.createBuffer()),this.glState.boundBuffer!==e.buffer&&(this.gl.bindBuffer(e.target,e.buffer),this.glState.boundBuffer=e.buffer),t?this.gl.bufferData(e.target,e.data,e.usage):this.gl.bufferSubData(e.target,0,e.data),e.needsUpdate=!1}setIndex(e){this.addAttribute("index",e)}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}setInstancedCount(e){this.instancedCount=e}createVAO(e){this.VAOs[e.attributeOrder]=this.gl.renderer.createVertexArray(),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.bindAttributes(e)}bindAttributes(e){e.attributeLocations.forEach((t,{name:r,type:i})=>{if(!this.attributes[r]){console.warn(`active attribute ${r} not being supplied`);return}let n=this.attributes[r];this.gl.bindBuffer(n.target,n.buffer),this.glState.boundBuffer=n.buffer;let a=1;i===35674&&(a=2),i===35675&&(a=3),i===35676&&(a=4);let s=n.size/a,o=a===1?0:a*a*4,l=a===1?0:a*4;for(let c=0;c<a;c++)this.gl.vertexAttribPointer(t+c,s,n.type,n.normalized,n.stride+o,n.offset+c*l),this.gl.enableVertexAttribArray(t+c),this.gl.renderer.vertexAttribDivisor(t+c,n.divisor)}),this.attributes.index&&this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.attributes.index.buffer)}draw({program:e,mode:t=this.gl.TRIANGLES}){this.gl.renderer.currentGeometry!==`${this.id}_${e.attributeOrder}`&&(this.VAOs[e.attributeOrder]||this.createVAO(e),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.gl.renderer.currentGeometry=`${this.id}_${e.attributeOrder}`),e.attributeLocations.forEach((i,{name:n})=>{let a=this.attributes[n];a.needsUpdate&&this.updateAttribute(a)});let r=2;this.attributes.index?.type===this.gl.UNSIGNED_INT&&(r=4),this.isInstanced?this.attributes.index?this.gl.renderer.drawElementsInstanced(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*r,this.instancedCount):this.gl.renderer.drawArraysInstanced(t,this.drawRange.start,this.drawRange.count,this.instancedCount):this.attributes.index?this.gl.drawElements(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*r):this.gl.drawArrays(t,this.drawRange.start,this.drawRange.count)}getPosition(){let e=this.attributes.position;if(e.data)return e;if(!dg)return console.warn("No position buffer data found to compute bounds"),dg=!0}computeBoundingBox(e){e||(e=this.getPosition());let t=e.data,r=e.size;this.bounds||(this.bounds={min:new vn,max:new vn,center:new vn,scale:new vn,radius:1/0});let i=this.bounds.min,n=this.bounds.max,a=this.bounds.center,s=this.bounds.scale;i.set(1/0),n.set(-1/0);for(let o=0,l=t.length;o<l;o+=r){let c=t[o],h=t[o+1],d=t[o+2];i.x=Math.min(c,i.x),i.y=Math.min(h,i.y),i.z=Math.min(d,i.z),n.x=Math.max(c,n.x),n.y=Math.max(h,n.y),n.z=Math.max(d,n.z)}s.sub(n,i),a.add(i,n).divide(2)}computeBoundingSphere(e){e||(e=this.getPosition());let t=e.data,r=e.size;this.bounds||this.computeBoundingBox(e);let i=0;for(let n=0,a=t.length;n<a;n+=r)hg.fromArray(t,n),i=Math.max(i,this.bounds.center.squaredDistance(hg));this.bounds.radius=Math.sqrt(i)}remove(){for(let e in this.VAOs)this.gl.renderer.deleteVertexArray(this.VAOs[e]),delete this.VAOs[e];for(let e in this.attributes)this.gl.deleteBuffer(this.attributes[e].buffer),delete this.attributes[e]}},p5=1,fg={},Tg=class{constructor(e,{vertex:t,fragment:r,uniforms:i={},transparent:n=!1,cullFace:a=e.BACK,frontFace:s=e.CCW,depthTest:o=!0,depthWrite:l=!0,depthFunc:c=e.LEQUAL}={}){e.canvas||console.error("gl not passed as first argument to Program"),this.gl=e,this.uniforms=i,this.id=p5++,t||console.warn("vertex shader not supplied"),r||console.warn("fragment shader not supplied"),this.transparent=n,this.cullFace=a,this.frontFace=s,this.depthTest=o,this.depthWrite=l,this.depthFunc=c,this.blendFunc={},this.blendEquation={},this.stencilFunc={},this.stencilOp={},this.transparent&&!this.blendFunc.src&&(this.gl.renderer.premultipliedAlpha?this.setBlendFunc(this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA):this.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA)),this.vertexShader=e.createShader(e.VERTEX_SHADER),this.fragmentShader=e.createShader(e.FRAGMENT_SHADER),this.program=e.createProgram(),e.attachShader(this.program,this.vertexShader),e.attachShader(this.program,this.fragmentShader),this.setShaders({vertex:t,fragment:r})}setShaders({vertex:e,fragment:t}){if(e&&(this.gl.shaderSource(this.vertexShader,e),this.gl.compileShader(this.vertexShader),this.gl.getShaderInfoLog(this.vertexShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${pg(e)}`)),t&&(this.gl.shaderSource(this.fragmentShader,t),this.gl.compileShader(this.fragmentShader),this.gl.getShaderInfoLog(this.fragmentShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${pg(t)}`)),this.gl.linkProgram(this.program),!this.gl.getProgramParameter(this.program,this.gl.LINK_STATUS))return console.warn(this.gl.getProgramInfoLog(this.program));this.uniformLocations=new Map;let r=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_UNIFORMS);for(let a=0;a<r;a++){let s=this.gl.getActiveUniform(this.program,a);this.uniformLocations.set(s,this.gl.getUniformLocation(this.program,s.name));let o=s.name.match(/(\w+)/g);s.uniformName=o[0],s.nameComponents=o.slice(1)}this.attributeLocations=new Map;let i=[],n=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let s=this.gl.getActiveAttrib(this.program,a),o=this.gl.getAttribLocation(this.program,s.name);o!==-1&&(i[o]=s.name,this.attributeLocations.set(s,o))}this.attributeOrder=i.join("")}setBlendFunc(e,t,r,i){this.blendFunc.src=e,this.blendFunc.dst=t,this.blendFunc.srcAlpha=r,this.blendFunc.dstAlpha=i,e&&(this.transparent=!0)}setBlendEquation(e,t){this.blendEquation.modeRGB=e,this.blendEquation.modeAlpha=t}setStencilFunc(e,t,r){this.stencilRef=t,this.stencilFunc.func=e,this.stencilFunc.ref=t,this.stencilFunc.mask=r}setStencilOp(e,t,r){this.stencilOp.stencilFail=e,this.stencilOp.depthFail=t,this.stencilOp.depthPass=r}applyState(){this.depthTest?this.gl.renderer.enable(this.gl.DEPTH_TEST):this.gl.renderer.disable(this.gl.DEPTH_TEST),this.cullFace?this.gl.renderer.enable(this.gl.CULL_FACE):this.gl.renderer.disable(this.gl.CULL_FACE),this.blendFunc.src?this.gl.renderer.enable(this.gl.BLEND):this.gl.renderer.disable(this.gl.BLEND),this.cullFace&&this.gl.renderer.setCullFace(this.cullFace),this.gl.renderer.setFrontFace(this.frontFace),this.gl.renderer.setDepthMask(this.depthWrite),this.gl.renderer.setDepthFunc(this.depthFunc),this.blendFunc.src&&this.gl.renderer.setBlendFunc(this.blendFunc.src,this.blendFunc.dst,this.blendFunc.srcAlpha,this.blendFunc.dstAlpha),this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB,this.blendEquation.modeAlpha),this.stencilFunc.func||this.stencilOp.stencilFail?this.gl.renderer.enable(this.gl.STENCIL_TEST):this.gl.renderer.disable(this.gl.STENCIL_TEST),this.gl.renderer.setStencilFunc(this.stencilFunc.func,this.stencilFunc.ref,this.stencilFunc.mask),this.gl.renderer.setStencilOp(this.stencilOp.stencilFail,this.stencilOp.depthFail,this.stencilOp.depthPass)}use({flipFaces:e=!1}={}){let t=-1;this.gl.renderer.state.currentProgram===this.id||(this.gl.useProgram(this.program),this.gl.renderer.state.currentProgram=this.id),this.uniformLocations.forEach((r,i)=>{let n=this.uniforms[i.uniformName];for(let a of i.nameComponents){if(!n)break;if(a in n)n=n[a];else{if(Array.isArray(n.value))break;n=void 0;break}}if(!n)return mg(`Active uniform ${i.name} has not been supplied`);if(n&&n.value===void 0)return mg(`${i.name} uniform is missing a value parameter`);if(n.value.texture)return t=t+1,n.value.update(t),Jd(this.gl,i.type,r,t);if(n.value.length&&n.value[0].texture){let a=[];return n.value.forEach(s=>{t=t+1,s.update(t),a.push(t)}),Jd(this.gl,i.type,r,a)}Jd(this.gl,i.type,r,n.value)}),this.applyState(),e&&this.gl.renderer.setFrontFace(this.frontFace===this.gl.CCW?this.gl.CW:this.gl.CCW)}remove(){this.gl.deleteProgram(this.program)}};function Jd(e,t,r,i){i=i.length?m5(i):i;let n=e.renderer.state.uniformLocations.get(r);if(i.length)if(n===void 0||n.length!==i.length)e.renderer.state.uniformLocations.set(r,i.slice(0));else{if(g5(n,i))return;n.set?n.set(i):v5(n,i),e.renderer.state.uniformLocations.set(r,n)}else{if(n===i)return;e.renderer.state.uniformLocations.set(r,i)}switch(t){case 5126:return i.length?e.uniform1fv(r,i):e.uniform1f(r,i);case 35664:return e.uniform2fv(r,i);case 35665:return e.uniform3fv(r,i);case 35666:return e.uniform4fv(r,i);case 35670:case 5124:case 35678:case 36306:case 35680:case 36289:return i.length?e.uniform1iv(r,i):e.uniform1i(r,i);case 35671:case 35667:return e.uniform2iv(r,i);case 35672:case 35668:return e.uniform3iv(r,i);case 35673:case 35669:return e.uniform4iv(r,i);case 35674:return e.uniformMatrix2fv(r,!1,i);case 35675:return e.uniformMatrix3fv(r,!1,i);case 35676:return e.uniformMatrix4fv(r,!1,i)}}function pg(e){let t=e.split(`
`);for(let r=0;r<t.length;r++)t[r]=r+1+": "+t[r];return t.join(`
`)}function m5(e){let t=e.length,r=e[0].length;if(r===void 0)return e;let i=t*r,n=fg[i];n||(fg[i]=n=new Float32Array(i));for(let a=0;a<t;a++)n.set(e[a],a*r);return n}function g5(e,t){if(e.length!==t.length)return!1;for(let r=0,i=e.length;r<i;r++)if(e[r]!==t[r])return!1;return!0}function v5(e,t){for(let r=0,i=e.length;r<i;r++)e[r]=t[r]}var Qd=0;function mg(e){Qd>100||(console.warn(e),Qd++,Qd>100&&console.warn("More than 100 program warnings - stopping logs."))}var ef=new vn,x5=1,Eg=class{constructor({canvas:e=document.createElement("canvas"),width:t=300,height:r=150,dpr:i=1,alpha:n=!1,depth:a=!0,stencil:s=!1,antialias:o=!1,premultipliedAlpha:l=!1,preserveDrawingBuffer:c=!1,powerPreference:h="default",autoClear:d=!0,webgl:p=2}={}){let x={alpha:n,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h};this.dpr=i,this.alpha=n,this.color=!0,this.depth=a,this.stencil=s,this.premultipliedAlpha=l,this.autoClear=d,this.id=x5++,p===2&&(this.gl=e.getContext("webgl2",x)),this.isWebgl2=!!this.gl,this.gl||(this.gl=e.getContext("webgl",x)),this.gl||console.error("unable to create webgl context"),this.gl.renderer=this,this.setSize(t,r),this.state={},this.state.blendFunc={src:this.gl.ONE,dst:this.gl.ZERO},this.state.blendEquation={modeRGB:this.gl.FUNC_ADD},this.state.cullFace=!1,this.state.frontFace=this.gl.CCW,this.state.depthMask=!0,this.state.depthFunc=this.gl.LEQUAL,this.state.premultiplyAlpha=!1,this.state.flipY=!1,this.state.unpackAlignment=4,this.state.framebuffer=null,this.state.viewport={x:0,y:0,width:null,height:null},this.state.textureUnits=[],this.state.activeTextureUnit=0,this.state.boundBuffer=null,this.state.uniformLocations=new Map,this.state.currentProgram=null,this.extensions={},this.isWebgl2?(this.getExtension("EXT_color_buffer_float"),this.getExtension("OES_texture_float_linear")):(this.getExtension("OES_texture_float"),this.getExtension("OES_texture_float_linear"),this.getExtension("OES_texture_half_float"),this.getExtension("OES_texture_half_float_linear"),this.getExtension("OES_element_index_uint"),this.getExtension("OES_standard_derivatives"),this.getExtension("EXT_sRGB"),this.getExtension("WEBGL_depth_texture"),this.getExtension("WEBGL_draw_buffers")),this.getExtension("WEBGL_compressed_texture_astc"),this.getExtension("EXT_texture_compression_bptc"),this.getExtension("WEBGL_compressed_texture_s3tc"),this.getExtension("WEBGL_compressed_texture_etc1"),this.getExtension("WEBGL_compressed_texture_pvrtc"),this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),this.vertexAttribDivisor=this.getExtension("ANGLE_instanced_arrays","vertexAttribDivisor","vertexAttribDivisorANGLE"),this.drawArraysInstanced=this.getExtension("ANGLE_instanced_arrays","drawArraysInstanced","drawArraysInstancedANGLE"),this.drawElementsInstanced=this.getExtension("ANGLE_instanced_arrays","drawElementsInstanced","drawElementsInstancedANGLE"),this.createVertexArray=this.getExtension("OES_vertex_array_object","createVertexArray","createVertexArrayOES"),this.bindVertexArray=this.getExtension("OES_vertex_array_object","bindVertexArray","bindVertexArrayOES"),this.deleteVertexArray=this.getExtension("OES_vertex_array_object","deleteVertexArray","deleteVertexArrayOES"),this.drawBuffers=this.getExtension("WEBGL_draw_buffers","drawBuffers","drawBuffersWEBGL"),this.parameters={},this.parameters.maxTextureUnits=this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),this.parameters.maxAnisotropy=this.getExtension("EXT_texture_filter_anisotropic")?this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0}setSize(e,t){this.width=e,this.height=t,this.gl.canvas.width=e*this.dpr,this.gl.canvas.height=t*this.dpr,this.gl.canvas.style&&Object.assign(this.gl.canvas.style,{width:e+"px",height:t+"px"})}setViewport(e,t,r=0,i=0){this.state.viewport.width===e&&this.state.viewport.height===t||(this.state.viewport.width=e,this.state.viewport.height=t,this.state.viewport.x=r,this.state.viewport.y=i,this.gl.viewport(r,i,e,t))}setScissor(e,t,r=0,i=0){this.gl.scissor(r,i,e,t)}enable(e){this.state[e]!==!0&&(this.gl.enable(e),this.state[e]=!0)}disable(e){this.state[e]!==!1&&(this.gl.disable(e),this.state[e]=!1)}setBlendFunc(e,t,r,i){this.state.blendFunc.src===e&&this.state.blendFunc.dst===t&&this.state.blendFunc.srcAlpha===r&&this.state.blendFunc.dstAlpha===i||(this.state.blendFunc.src=e,this.state.blendFunc.dst=t,this.state.blendFunc.srcAlpha=r,this.state.blendFunc.dstAlpha=i,r!==void 0?this.gl.blendFuncSeparate(e,t,r,i):this.gl.blendFunc(e,t))}setBlendEquation(e,t){e=e||this.gl.FUNC_ADD,!(this.state.blendEquation.modeRGB===e&&this.state.blendEquation.modeAlpha===t)&&(this.state.blendEquation.modeRGB=e,this.state.blendEquation.modeAlpha=t,t!==void 0?this.gl.blendEquationSeparate(e,t):this.gl.blendEquation(e))}setCullFace(e){this.state.cullFace!==e&&(this.state.cullFace=e,this.gl.cullFace(e))}setFrontFace(e){this.state.frontFace!==e&&(this.state.frontFace=e,this.gl.frontFace(e))}setDepthMask(e){this.state.depthMask!==e&&(this.state.depthMask=e,this.gl.depthMask(e))}setDepthFunc(e){this.state.depthFunc!==e&&(this.state.depthFunc=e,this.gl.depthFunc(e))}setStencilMask(e){this.state.stencilMask!==e&&(this.state.stencilMask=e,this.gl.stencilMask(e))}setStencilFunc(e,t,r){this.state.stencilFunc===e&&this.state.stencilRef===t&&this.state.stencilFuncMask===r||(this.state.stencilFunc=e||this.gl.ALWAYS,this.state.stencilRef=t||0,this.state.stencilFuncMask=r||0,this.gl.stencilFunc(e||this.gl.ALWAYS,t||0,r||0))}setStencilOp(e,t,r){this.state.stencilFail===e&&this.state.stencilDepthFail===t&&this.state.stencilDepthPass===r||(this.state.stencilFail=e,this.state.stencilDepthFail=t,this.state.stencilDepthPass=r,this.gl.stencilOp(e,t,r))}activeTexture(e){this.state.activeTextureUnit!==e&&(this.state.activeTextureUnit=e,this.gl.activeTexture(this.gl.TEXTURE0+e))}bindFramebuffer({target:e=this.gl.FRAMEBUFFER,buffer:t=null}={}){this.state.framebuffer!==t&&(this.state.framebuffer=t,this.gl.bindFramebuffer(e,t))}getExtension(e,t,r){return t&&this.gl[t]?this.gl[t].bind(this.gl):(this.extensions[e]||(this.extensions[e]=this.gl.getExtension(e)),t?this.extensions[e]?this.extensions[e][r].bind(this.extensions[e]):null:this.extensions[e])}sortOpaque(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:e.zDepth!==t.zDepth?e.zDepth-t.zDepth:t.id-e.id}sortTransparent(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.zDepth!==t.zDepth?t.zDepth-e.zDepth:t.id-e.id}sortUI(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:t.id-e.id}getRenderList({scene:e,camera:t,frustumCull:r,sort:i}){let n=[];if(t&&r&&t.updateFrustum(),e.traverse(a=>{if(!a.visible)return!0;a.draw&&(r&&a.frustumCulled&&t&&!t.frustumIntersectsMesh(a)||n.push(a))}),i){let a=[],s=[],o=[];n.forEach(l=>{l.program.transparent?l.program.depthTest?s.push(l):o.push(l):a.push(l),l.zDepth=0,!(l.renderOrder!==0||!l.program.depthTest||!t)&&(l.worldMatrix.getTranslation(ef),ef.applyMatrix4(t.projectionViewMatrix),l.zDepth=ef.z)}),a.sort(this.sortOpaque),s.sort(this.sortTransparent),o.sort(this.sortUI),n=a.concat(s,o)}return n}render({scene:e,camera:t,target:r=null,update:i=!0,sort:n=!0,frustumCull:a=!0,clear:s}){r===null?(this.bindFramebuffer(),this.setViewport(this.width*this.dpr,this.height*this.dpr)):(this.bindFramebuffer(r),this.setViewport(r.width,r.height)),(s||this.autoClear&&s!==!1)&&(this.depth&&(!r||r.depth)&&(this.enable(this.gl.DEPTH_TEST),this.setDepthMask(!0)),(this.stencil||!r||r.stencil)&&(this.enable(this.gl.STENCIL_TEST),this.setStencilMask(255)),this.gl.clear((this.color?this.gl.COLOR_BUFFER_BIT:0)|(this.depth?this.gl.DEPTH_BUFFER_BIT:0)|(this.stencil?this.gl.STENCIL_BUFFER_BIT:0))),i&&e.updateMatrixWorld(),t&&t.updateMatrixWorld(),this.getRenderList({scene:e,camera:t,frustumCull:a,sort:n}).forEach(o=>{o.draw({camera:t})})}};function _5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}function y5(e,t,r,i,n){return e[0]=t,e[1]=r,e[2]=i,e[3]=n,e}function b5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r*r+i*i+n*n+a*a;return s>0&&(s=1/Math.sqrt(s)),e[0]=r*s,e[1]=i*s,e[2]=n*s,e[3]=a*s,e}function M5(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function S5(e){return e[0]=0,e[1]=0,e[2]=0,e[3]=1,e}function w5(e,t,r){r=r*.5;let i=Math.sin(r);return e[0]=i*t[0],e[1]=i*t[1],e[2]=i*t[2],e[3]=Math.cos(r),e}function gg(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=r[0],l=r[1],c=r[2],h=r[3];return e[0]=i*h+s*o+n*c-a*l,e[1]=n*h+s*l+a*o-i*c,e[2]=a*h+s*c+i*l-n*o,e[3]=s*h-i*o-n*l-a*c,e}function T5(e,t,r){r*=.5;let i=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(r),l=Math.cos(r);return e[0]=i*l+s*o,e[1]=n*l+a*o,e[2]=a*l-n*o,e[3]=s*l-i*o,e}function E5(e,t,r){r*=.5;let i=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(r),l=Math.cos(r);return e[0]=i*l-a*o,e[1]=n*l+s*o,e[2]=a*l+i*o,e[3]=s*l-n*o,e}function A5(e,t,r){r*=.5;let i=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(r),l=Math.cos(r);return e[0]=i*l+n*o,e[1]=n*l-i*o,e[2]=a*l+s*o,e[3]=s*l-a*o,e}function C5(e,t,r,i){let n=t[0],a=t[1],s=t[2],o=t[3],l=r[0],c=r[1],h=r[2],d=r[3],p,x,v,m,g;return x=n*l+a*c+s*h+o*d,x<0&&(x=-x,l=-l,c=-c,h=-h,d=-d),1-x>1e-6?(p=Math.acos(x),v=Math.sin(p),m=Math.sin((1-i)*p)/v,g=Math.sin(i*p)/v):(m=1-i,g=i),e[0]=m*n+g*l,e[1]=m*a+g*c,e[2]=m*s+g*h,e[3]=m*o+g*d,e}function R5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r*r+i*i+n*n+a*a,o=s?1/s:0;return e[0]=-r*o,e[1]=-i*o,e[2]=-n*o,e[3]=a*o,e}function L5(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e[3]=t[3],e}function I5(e,t){let r=t[0]+t[4]+t[8],i;if(r>0)i=Math.sqrt(r+1),e[3]=.5*i,i=.5/i,e[0]=(t[5]-t[7])*i,e[1]=(t[6]-t[2])*i,e[2]=(t[1]-t[3])*i;else{let n=0;t[4]>t[0]&&(n=1),t[8]>t[n*3+n]&&(n=2);let a=(n+1)%3,s=(n+2)%3;i=Math.sqrt(t[n*3+n]-t[a*3+a]-t[s*3+s]+1),e[n]=.5*i,i=.5/i,e[3]=(t[a*3+s]-t[s*3+a])*i,e[a]=(t[a*3+n]+t[n*3+a])*i,e[s]=(t[s*3+n]+t[n*3+s])*i}return e}function P5(e,t,r="YXZ"){let i=Math.sin(t[0]*.5),n=Math.cos(t[0]*.5),a=Math.sin(t[1]*.5),s=Math.cos(t[1]*.5),o=Math.sin(t[2]*.5),l=Math.cos(t[2]*.5);return r==="XYZ"?(e[0]=i*s*l+n*a*o,e[1]=n*a*l-i*s*o,e[2]=n*s*o+i*a*l,e[3]=n*s*l-i*a*o):r==="YXZ"?(e[0]=i*s*l+n*a*o,e[1]=n*a*l-i*s*o,e[2]=n*s*o-i*a*l,e[3]=n*s*l+i*a*o):r==="ZXY"?(e[0]=i*s*l-n*a*o,e[1]=n*a*l+i*s*o,e[2]=n*s*o+i*a*l,e[3]=n*s*l-i*a*o):r==="ZYX"?(e[0]=i*s*l-n*a*o,e[1]=n*a*l+i*s*o,e[2]=n*s*o-i*a*l,e[3]=n*s*l+i*a*o):r==="YZX"?(e[0]=i*s*l+n*a*o,e[1]=n*a*l+i*s*o,e[2]=n*s*o-i*a*l,e[3]=n*s*l-i*a*o):r==="XZY"&&(e[0]=i*s*l-n*a*o,e[1]=n*a*l-i*s*o,e[2]=n*s*o+i*a*l,e[3]=n*s*l+i*a*o),e}var D5=_5,U5=y5,k5=M5,N5=b5,F5=class extends Array{constructor(e=0,t=0,r=0,i=1){super(e,t,r,i),this.onChange=()=>{},this._target=this;let n=["0","1","2","3"];return new Proxy(this,{set(a,s){let o=Reflect.set(...arguments);return o&&n.includes(s)&&a.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}get w(){return this[3]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set w(e){this._target[3]=e,this.onChange()}identity(){return S5(this._target),this.onChange(),this}set(e,t,r,i){return e.length?this.copy(e):(U5(this._target,e,t,r,i),this.onChange(),this)}rotateX(e){return T5(this._target,this._target,e),this.onChange(),this}rotateY(e){return E5(this._target,this._target,e),this.onChange(),this}rotateZ(e){return A5(this._target,this._target,e),this.onChange(),this}inverse(e=this._target){return R5(this._target,e),this.onChange(),this}conjugate(e=this._target){return L5(this._target,e),this.onChange(),this}copy(e){return D5(this._target,e),this.onChange(),this}normalize(e=this._target){return N5(this._target,e),this.onChange(),this}multiply(e,t){return t?gg(this._target,e,t):gg(this._target,this._target,e),this.onChange(),this}dot(e){return k5(this._target,e)}fromMatrix3(e){return I5(this._target,e),this.onChange(),this}fromEuler(e,t){return P5(this._target,e,e.order),t||this.onChange(),this}fromAxisAngle(e,t){return w5(this._target,e,t),this.onChange(),this}slerp(e,t){return C5(this._target,this._target,e,t),this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this._target[3]=e[t+3],this.onChange(),this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e}},z5=1e-6;function O5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function H5(e,t,r,i,n,a,s,o,l,c,h,d,p,x,v,m,g){return e[0]=t,e[1]=r,e[2]=i,e[3]=n,e[4]=a,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e[9]=h,e[10]=d,e[11]=p,e[12]=x,e[13]=v,e[14]=m,e[15]=g,e}function B5(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function V5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],x=t[11],v=t[12],m=t[13],g=t[14],u=t[15],y=r*o-i*s,f=r*l-n*s,_=r*c-a*s,M=i*l-n*o,b=i*c-a*o,S=n*c-a*l,E=h*m-d*v,w=h*g-p*v,T=h*u-x*v,C=d*g-p*m,R=d*u-x*m,A=p*u-x*g,L=y*A-f*R+_*C+M*T-b*w+S*E;return L?(L=1/L,e[0]=(o*A-l*R+c*C)*L,e[1]=(n*R-i*A-a*C)*L,e[2]=(m*S-g*b+u*M)*L,e[3]=(p*b-d*S-x*M)*L,e[4]=(l*T-s*A-c*w)*L,e[5]=(r*A-n*T+a*w)*L,e[6]=(g*_-v*S-u*f)*L,e[7]=(h*S-p*_+x*f)*L,e[8]=(s*R-o*T+c*E)*L,e[9]=(i*T-r*R-a*E)*L,e[10]=(v*b-m*_+u*y)*L,e[11]=(d*_-h*b-x*y)*L,e[12]=(o*w-s*C-l*E)*L,e[13]=(r*C-i*w+n*E)*L,e[14]=(m*f-v*M-g*y)*L,e[15]=(h*M-d*f+p*y)*L,e):null}function Ag(e){let t=e[0],r=e[1],i=e[2],n=e[3],a=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],p=e[11],x=e[12],v=e[13],m=e[14],g=e[15],u=t*s-r*a,y=t*o-i*a,f=t*l-n*a,_=r*o-i*s,M=r*l-n*s,b=i*l-n*o,S=c*v-h*x,E=c*m-d*x,w=c*g-p*x,T=h*m-d*v,C=h*g-p*v,R=d*g-p*m;return u*R-y*C+f*T+_*w-M*E+b*S}function vg(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],p=t[9],x=t[10],v=t[11],m=t[12],g=t[13],u=t[14],y=t[15],f=r[0],_=r[1],M=r[2],b=r[3];return e[0]=f*i+_*o+M*d+b*m,e[1]=f*n+_*l+M*p+b*g,e[2]=f*a+_*c+M*x+b*u,e[3]=f*s+_*h+M*v+b*y,f=r[4],_=r[5],M=r[6],b=r[7],e[4]=f*i+_*o+M*d+b*m,e[5]=f*n+_*l+M*p+b*g,e[6]=f*a+_*c+M*x+b*u,e[7]=f*s+_*h+M*v+b*y,f=r[8],_=r[9],M=r[10],b=r[11],e[8]=f*i+_*o+M*d+b*m,e[9]=f*n+_*l+M*p+b*g,e[10]=f*a+_*c+M*x+b*u,e[11]=f*s+_*h+M*v+b*y,f=r[12],_=r[13],M=r[14],b=r[15],e[12]=f*i+_*o+M*d+b*m,e[13]=f*n+_*l+M*p+b*g,e[14]=f*a+_*c+M*x+b*u,e[15]=f*s+_*h+M*v+b*y,e}function G5(e,t,r){let i=r[0],n=r[1],a=r[2],s,o,l,c,h,d,p,x,v,m,g,u;return t===e?(e[12]=t[0]*i+t[4]*n+t[8]*a+t[12],e[13]=t[1]*i+t[5]*n+t[9]*a+t[13],e[14]=t[2]*i+t[6]*n+t[10]*a+t[14],e[15]=t[3]*i+t[7]*n+t[11]*a+t[15]):(s=t[0],o=t[1],l=t[2],c=t[3],h=t[4],d=t[5],p=t[6],x=t[7],v=t[8],m=t[9],g=t[10],u=t[11],e[0]=s,e[1]=o,e[2]=l,e[3]=c,e[4]=h,e[5]=d,e[6]=p,e[7]=x,e[8]=v,e[9]=m,e[10]=g,e[11]=u,e[12]=s*i+h*n+v*a+t[12],e[13]=o*i+d*n+m*a+t[13],e[14]=l*i+p*n+g*a+t[14],e[15]=c*i+x*n+u*a+t[15]),e}function $5(e,t,r){let i=r[0],n=r[1],a=r[2];return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=t[3]*i,e[4]=t[4]*n,e[5]=t[5]*n,e[6]=t[6]*n,e[7]=t[7]*n,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function W5(e,t,r,i){let n=i[0],a=i[1],s=i[2],o=Math.hypot(n,a,s),l,c,h,d,p,x,v,m,g,u,y,f,_,M,b,S,E,w,T,C,R,A,L,U;return Math.abs(o)<z5?null:(o=1/o,n*=o,a*=o,s*=o,l=Math.sin(r),c=Math.cos(r),h=1-c,d=t[0],p=t[1],x=t[2],v=t[3],m=t[4],g=t[5],u=t[6],y=t[7],f=t[8],_=t[9],M=t[10],b=t[11],S=n*n*h+c,E=a*n*h+s*l,w=s*n*h-a*l,T=n*a*h-s*l,C=a*a*h+c,R=s*a*h+n*l,A=n*s*h+a*l,L=a*s*h-n*l,U=s*s*h+c,e[0]=d*S+m*E+f*w,e[1]=p*S+g*E+_*w,e[2]=x*S+u*E+M*w,e[3]=v*S+y*E+b*w,e[4]=d*T+m*C+f*R,e[5]=p*T+g*C+_*R,e[6]=x*T+u*C+M*R,e[7]=v*T+y*C+b*R,e[8]=d*A+m*L+f*U,e[9]=p*A+g*L+_*U,e[10]=x*A+u*L+M*U,e[11]=v*A+y*L+b*U,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}function j5(e,t){return e[0]=t[12],e[1]=t[13],e[2]=t[14],e}function Cg(e,t){let r=t[0],i=t[1],n=t[2],a=t[4],s=t[5],o=t[6],l=t[8],c=t[9],h=t[10];return e[0]=Math.hypot(r,i,n),e[1]=Math.hypot(a,s,o),e[2]=Math.hypot(l,c,h),e}function q5(e){let t=e[0],r=e[1],i=e[2],n=e[4],a=e[5],s=e[6],o=e[8],l=e[9],c=e[10],h=t*t+r*r+i*i,d=n*n+a*a+s*s,p=o*o+l*l+c*c;return Math.sqrt(Math.max(h,d,p))}var Rg=(function(){let e=[1,1,1];return function(t,r){let i=e;Cg(i,r);let n=1/i[0],a=1/i[1],s=1/i[2],o=r[0]*n,l=r[1]*a,c=r[2]*s,h=r[4]*n,d=r[5]*a,p=r[6]*s,x=r[8]*n,v=r[9]*a,m=r[10]*s,g=o+d+m,u=0;return g>0?(u=Math.sqrt(g+1)*2,t[3]=.25*u,t[0]=(p-v)/u,t[1]=(x-c)/u,t[2]=(l-h)/u):o>d&&o>m?(u=Math.sqrt(1+o-d-m)*2,t[3]=(p-v)/u,t[0]=.25*u,t[1]=(l+h)/u,t[2]=(x+c)/u):d>m?(u=Math.sqrt(1+d-o-m)*2,t[3]=(x-c)/u,t[0]=(l+h)/u,t[1]=.25*u,t[2]=(p+v)/u):(u=Math.sqrt(1+m-o-d)*2,t[3]=(l-h)/u,t[0]=(x+c)/u,t[1]=(p+v)/u,t[2]=.25*u),t}})();function X5(e,t,r,i){let n=Uo([e[0],e[1],e[2]]),a=Uo([e[4],e[5],e[6]]),s=Uo([e[8],e[9],e[10]]);Ag(e)<0&&(n=-n),r[0]=e[12],r[1]=e[13],r[2]=e[14];let o=e.slice(),l=1/n,c=1/a,h=1/s;o[0]*=l,o[1]*=l,o[2]*=l,o[4]*=c,o[5]*=c,o[6]*=c,o[8]*=h,o[9]*=h,o[10]*=h,Rg(t,o),i[0]=n,i[1]=a,i[2]=s}function Z5(e,t,r,i){let n=e,a=t[0],s=t[1],o=t[2],l=t[3],c=a+a,h=s+s,d=o+o,p=a*c,x=a*h,v=a*d,m=s*h,g=s*d,u=o*d,y=l*c,f=l*h,_=l*d,M=i[0],b=i[1],S=i[2];return n[0]=(1-(m+u))*M,n[1]=(x+_)*M,n[2]=(v-f)*M,n[3]=0,n[4]=(x-_)*b,n[5]=(1-(p+u))*b,n[6]=(g+y)*b,n[7]=0,n[8]=(v+f)*S,n[9]=(g-y)*S,n[10]=(1-(p+m))*S,n[11]=0,n[12]=r[0],n[13]=r[1],n[14]=r[2],n[15]=1,n}function Y5(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r+r,o=i+i,l=n+n,c=r*s,h=i*s,d=i*o,p=n*s,x=n*o,v=n*l,m=a*s,g=a*o,u=a*l;return e[0]=1-d-v,e[1]=h+u,e[2]=p-g,e[3]=0,e[4]=h-u,e[5]=1-c-v,e[6]=x+m,e[7]=0,e[8]=p+g,e[9]=x-m,e[10]=1-c-d,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function K5(e,t,r,i,n){let a=1/Math.tan(t/2),s=1/(i-n);return e[0]=a/r,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=(n+i)*s,e[11]=-1,e[12]=0,e[13]=0,e[14]=2*n*i*s,e[15]=0,e}function J5(e,t,r,i,n,a,s){let o=1/(t-r),l=1/(i-n),c=1/(a-s);return e[0]=-2*o,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*l,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*c,e[11]=0,e[12]=(t+r)*o,e[13]=(n+i)*l,e[14]=(s+a)*c,e[15]=1,e}function Q5(e,t,r,i){let n=t[0],a=t[1],s=t[2],o=i[0],l=i[1],c=i[2],h=n-r[0],d=a-r[1],p=s-r[2],x=h*h+d*d+p*p;x===0?p=1:(x=1/Math.sqrt(x),h*=x,d*=x,p*=x);let v=l*p-c*d,m=c*h-o*p,g=o*d-l*h;return x=v*v+m*m+g*g,x===0&&(c?o+=1e-6:l?c+=1e-6:l+=1e-6,v=l*p-c*d,m=c*h-o*p,g=o*d-l*h,x=v*v+m*m+g*g),x=1/Math.sqrt(x),v*=x,m*=x,g*=x,e[0]=v,e[1]=m,e[2]=g,e[3]=0,e[4]=d*g-p*m,e[5]=p*v-h*g,e[6]=h*m-d*v,e[7]=0,e[8]=h,e[9]=d,e[10]=p,e[11]=0,e[12]=n,e[13]=a,e[14]=s,e[15]=1,e}function xg(e,t,r){return e[0]=t[0]+r[0],e[1]=t[1]+r[1],e[2]=t[2]+r[2],e[3]=t[3]+r[3],e[4]=t[4]+r[4],e[5]=t[5]+r[5],e[6]=t[6]+r[6],e[7]=t[7]+r[7],e[8]=t[8]+r[8],e[9]=t[9]+r[9],e[10]=t[10]+r[10],e[11]=t[11]+r[11],e[12]=t[12]+r[12],e[13]=t[13]+r[13],e[14]=t[14]+r[14],e[15]=t[15]+r[15],e}function _g(e,t,r){return e[0]=t[0]-r[0],e[1]=t[1]-r[1],e[2]=t[2]-r[2],e[3]=t[3]-r[3],e[4]=t[4]-r[4],e[5]=t[5]-r[5],e[6]=t[6]-r[6],e[7]=t[7]-r[7],e[8]=t[8]-r[8],e[9]=t[9]-r[9],e[10]=t[10]-r[10],e[11]=t[11]-r[11],e[12]=t[12]-r[12],e[13]=t[13]-r[13],e[14]=t[14]-r[14],e[15]=t[15]-r[15],e}function eS(e,t,r){return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*r,e[5]=t[5]*r,e[6]=t[6]*r,e[7]=t[7]*r,e[8]=t[8]*r,e[9]=t[9]*r,e[10]=t[10]*r,e[11]=t[11]*r,e[12]=t[12]*r,e[13]=t[13]*r,e[14]=t[14]*r,e[15]=t[15]*r,e}var Cc=class extends Array{constructor(e=1,t=0,r=0,i=0,n=0,a=1,s=0,o=0,l=0,c=0,h=1,d=0,p=0,x=0,v=0,m=1){return super(e,t,r,i,n,a,s,o,l,c,h,d,p,x,v,m),this}get x(){return this[12]}get y(){return this[13]}get z(){return this[14]}get w(){return this[15]}set x(e){this[12]=e}set y(e){this[13]=e}set z(e){this[14]=e}set w(e){this[15]=e}set(e,t,r,i,n,a,s,o,l,c,h,d,p,x,v,m){return e.length?this.copy(e):(H5(this,e,t,r,i,n,a,s,o,l,c,h,d,p,x,v,m),this)}translate(e,t=this){return G5(this,t,e),this}rotate(e,t,r=this){return W5(this,r,e,t),this}scale(e,t=this){return $5(this,t,typeof e=="number"?[e,e,e]:e),this}add(e,t){return t?xg(this,e,t):xg(this,this,e),this}sub(e,t){return t?_g(this,e,t):_g(this,this,e),this}multiply(e,t){return e.length?t?vg(this,e,t):vg(this,this,e):eS(this,this,e),this}identity(){return B5(this),this}copy(e){return O5(this,e),this}fromPerspective({fov:e,aspect:t,near:r,far:i}={}){return K5(this,e,t,r,i),this}fromOrthogonal({left:e,right:t,bottom:r,top:i,near:n,far:a}){return J5(this,e,t,r,i,n,a),this}fromQuaternion(e){return Y5(this,e),this}setPosition(e){return this.x=e[0],this.y=e[1],this.z=e[2],this}inverse(e=this){return V5(this,e),this}compose(e,t,r){return Z5(this,e,t,r),this}decompose(e,t,r){return X5(this,e,t,r),this}getRotation(e){return Rg(e,this),this}getTranslation(e){return j5(e,this),this}getScaling(e){return Cg(e,this),this}getMaxScaleOnAxis(){return q5(this)}lookAt(e,t,r){return Q5(this,e,t,r),this}determinant(){return Ag(this)}fromArray(e,t=0){return this[0]=e[t],this[1]=e[t+1],this[2]=e[t+2],this[3]=e[t+3],this[4]=e[t+4],this[5]=e[t+5],this[6]=e[t+6],this[7]=e[t+7],this[8]=e[t+8],this[9]=e[t+9],this[10]=e[t+10],this[11]=e[t+11],this[12]=e[t+12],this[13]=e[t+13],this[14]=e[t+14],this[15]=e[t+15],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e[t+4]=this[4],e[t+5]=this[5],e[t+6]=this[6],e[t+7]=this[7],e[t+8]=this[8],e[t+9]=this[9],e[t+10]=this[10],e[t+11]=this[11],e[t+12]=this[12],e[t+13]=this[13],e[t+14]=this[14],e[t+15]=this[15],e}};function tS(e,t,r="YXZ"){return r==="XYZ"?(e[1]=Math.asin(Math.min(Math.max(t[8],-1),1)),Math.abs(t[8])<.99999?(e[0]=Math.atan2(-t[9],t[10]),e[2]=Math.atan2(-t[4],t[0])):(e[0]=Math.atan2(t[6],t[5]),e[2]=0)):r==="YXZ"?(e[0]=Math.asin(-Math.min(Math.max(t[9],-1),1)),Math.abs(t[9])<.99999?(e[1]=Math.atan2(t[8],t[10]),e[2]=Math.atan2(t[1],t[5])):(e[1]=Math.atan2(-t[2],t[0]),e[2]=0)):r==="ZXY"?(e[0]=Math.asin(Math.min(Math.max(t[6],-1),1)),Math.abs(t[6])<.99999?(e[1]=Math.atan2(-t[2],t[10]),e[2]=Math.atan2(-t[4],t[5])):(e[1]=0,e[2]=Math.atan2(t[1],t[0]))):r==="ZYX"?(e[1]=Math.asin(-Math.min(Math.max(t[2],-1),1)),Math.abs(t[2])<.99999?(e[0]=Math.atan2(t[6],t[10]),e[2]=Math.atan2(t[1],t[0])):(e[0]=0,e[2]=Math.atan2(-t[4],t[5]))):r==="YZX"?(e[2]=Math.asin(Math.min(Math.max(t[1],-1),1)),Math.abs(t[1])<.99999?(e[0]=Math.atan2(-t[9],t[5]),e[1]=Math.atan2(-t[2],t[0])):(e[0]=0,e[1]=Math.atan2(t[8],t[10]))):r==="XZY"&&(e[2]=Math.asin(-Math.min(Math.max(t[4],-1),1)),Math.abs(t[4])<.99999?(e[0]=Math.atan2(t[6],t[5]),e[1]=Math.atan2(t[8],t[0])):(e[0]=Math.atan2(-t[9],t[10]),e[1]=0)),e}var yg=new Cc,rS=class extends Array{constructor(e=0,t=e,r=e,i="YXZ"){super(e,t,r),this.order=i,this.onChange=()=>{},this._target=this;let n=["0","1","2"];return new Proxy(this,{set(a,s){let o=Reflect.set(...arguments);return o&&n.includes(s)&&a.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set(e,t=e,r=e){return e.length?this.copy(e):(this._target[0]=e,this._target[1]=t,this._target[2]=r,this.onChange(),this)}copy(e){return this._target[0]=e[0],this._target[1]=e[1],this._target[2]=e[2],this.onChange(),this}reorder(e){return this._target.order=e,this.onChange(),this}fromRotationMatrix(e,t=this.order){return tS(this._target,e,t),this.onChange(),this}fromQuaternion(e,t=this.order,r){return yg.fromQuaternion(e),this._target.fromRotationMatrix(yg,t),r||this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e}},iS=class{constructor(){this.parent=null,this.children=[],this.visible=!0,this.matrix=new Cc,this.worldMatrix=new Cc,this.matrixAutoUpdate=!0,this.worldMatrixNeedsUpdate=!1,this.position=new vn,this.quaternion=new F5,this.scale=new vn(1),this.rotation=new rS,this.up=new vn(0,1,0),this.rotation._target.onChange=()=>this.quaternion.fromEuler(this.rotation,!0),this.quaternion._target.onChange=()=>this.rotation.fromQuaternion(this.quaternion,void 0,!0)}setParent(e,t=!0){this.parent&&e!==this.parent&&this.parent.removeChild(this,!1),this.parent=e,t&&e&&e.addChild(this,!1)}addChild(e,t=!0){~this.children.indexOf(e)||this.children.push(e),t&&e.setParent(this,!1)}removeChild(e,t=!0){~this.children.indexOf(e)&&this.children.splice(this.children.indexOf(e),1),t&&e.setParent(null,!1)}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.worldMatrixNeedsUpdate||e)&&(this.parent===null?this.worldMatrix.copy(this.matrix):this.worldMatrix.multiply(this.parent.worldMatrix,this.matrix),this.worldMatrixNeedsUpdate=!1,e=!0);for(let t=0,r=this.children.length;t<r;t++)this.children[t].updateMatrixWorld(e)}updateMatrix(){this.matrix.compose(this.quaternion,this.position,this.scale),this.worldMatrixNeedsUpdate=!0}traverse(e){if(!e(this))for(let t=0,r=this.children.length;t<r;t++)this.children[t].traverse(e)}decompose(){this.matrix.decompose(this.quaternion._target,this.position,this.scale),this.rotation.fromQuaternion(this.quaternion)}lookAt(e,t=!1){t?this.matrix.lookAt(this.position,e,this.up):this.matrix.lookAt(e,this.position,this.up),this.matrix.getRotation(this.quaternion._target),this.rotation.fromQuaternion(this.quaternion)}};function nS(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[4],e[4]=t[5],e[5]=t[6],e[6]=t[8],e[7]=t[9],e[8]=t[10],e}function aS(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=r+r,o=i+i,l=n+n,c=r*s,h=i*s,d=i*o,p=n*s,x=n*o,v=n*l,m=a*s,g=a*o,u=a*l;return e[0]=1-d-v,e[3]=h-u,e[6]=p+g,e[1]=h+u,e[4]=1-c-v,e[7]=x-m,e[2]=p-g,e[5]=x+m,e[8]=1-c-d,e}function sS(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function oS(e,t,r,i,n,a,s,o,l,c){return e[0]=t,e[1]=r,e[2]=i,e[3]=n,e[4]=a,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e}function lS(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1,e}function cS(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,p=-h*a+o*l,x=c*a-s*l,v=r*d+i*p+n*x;return v?(v=1/v,e[0]=d*v,e[1]=(-h*i+n*c)*v,e[2]=(o*i-n*s)*v,e[3]=p*v,e[4]=(h*r-n*l)*v,e[5]=(-o*r+n*a)*v,e[6]=x*v,e[7]=(-c*r+i*l)*v,e[8]=(s*r-i*a)*v,e):null}function bg(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],p=r[0],x=r[1],v=r[2],m=r[3],g=r[4],u=r[5],y=r[6],f=r[7],_=r[8];return e[0]=p*i+x*s+v*c,e[1]=p*n+x*o+v*h,e[2]=p*a+x*l+v*d,e[3]=m*i+g*s+u*c,e[4]=m*n+g*o+u*h,e[5]=m*a+g*l+u*d,e[6]=y*i+f*s+_*c,e[7]=y*n+f*o+_*h,e[8]=y*a+f*l+_*d,e}function uS(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],p=r[0],x=r[1];return e[0]=i,e[1]=n,e[2]=a,e[3]=s,e[4]=o,e[5]=l,e[6]=p*i+x*s+c,e[7]=p*n+x*o+h,e[8]=p*a+x*l+d,e}function hS(e,t,r){let i=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],p=Math.sin(r),x=Math.cos(r);return e[0]=x*i+p*s,e[1]=x*n+p*o,e[2]=x*a+p*l,e[3]=x*s-p*i,e[4]=x*o-p*n,e[5]=x*l-p*a,e[6]=c,e[7]=h,e[8]=d,e}function dS(e,t,r){let i=r[0],n=r[1];return e[0]=i*t[0],e[1]=i*t[1],e[2]=i*t[2],e[3]=n*t[3],e[4]=n*t[4],e[5]=n*t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function fS(e,t){let r=t[0],i=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],x=t[11],v=t[12],m=t[13],g=t[14],u=t[15],y=r*o-i*s,f=r*l-n*s,_=r*c-a*s,M=i*l-n*o,b=i*c-a*o,S=n*c-a*l,E=h*m-d*v,w=h*g-p*v,T=h*u-x*v,C=d*g-p*m,R=d*u-x*m,A=p*u-x*g,L=y*A-f*R+_*C+M*T-b*w+S*E;return L?(L=1/L,e[0]=(o*A-l*R+c*C)*L,e[1]=(l*T-s*A-c*w)*L,e[2]=(s*R-o*T+c*E)*L,e[3]=(n*R-i*A-a*C)*L,e[4]=(r*A-n*T+a*w)*L,e[5]=(i*T-r*R-a*E)*L,e[6]=(m*S-g*b+u*M)*L,e[7]=(g*_-v*S-u*f)*L,e[8]=(v*b-m*_+u*y)*L,e):null}var pS=class extends Array{constructor(e=1,t=0,r=0,i=0,n=1,a=0,s=0,o=0,l=1){return super(e,t,r,i,n,a,s,o,l),this}set(e,t,r,i,n,a,s,o,l){return e.length?this.copy(e):(oS(this,e,t,r,i,n,a,s,o,l),this)}translate(e,t=this){return uS(this,t,e),this}rotate(e,t=this){return hS(this,t,e),this}scale(e,t=this){return dS(this,t,e),this}multiply(e,t){return t?bg(this,e,t):bg(this,this,e),this}identity(){return lS(this),this}copy(e){return sS(this,e),this}fromMatrix4(e){return nS(this,e),this}fromQuaternion(e){return aS(this,e),this}fromBasis(e,t,r){return this.set(e[0],e[1],e[2],t[0],t[1],t[2],r[0],r[1],r[2]),this}inverse(e=this){return cS(this,e),this}getNormalMatrix(e){return fS(this,e),this}},mS=0,Lg=class extends iS{constructor(e,{geometry:t,program:r,mode:i=e.TRIANGLES,frustumCulled:n=!0,renderOrder:a=0}={}){super(),e.canvas||console.error("gl not passed as first argument to Mesh"),this.gl=e,this.id=mS++,this.geometry=t,this.program=r,this.mode=i,this.frustumCulled=n,this.renderOrder=a,this.modelViewMatrix=new Cc,this.normalMatrix=new pS,this.beforeRenderCallbacks=[],this.afterRenderCallbacks=[]}onBeforeRender(e){return this.beforeRenderCallbacks.push(e),this}onAfterRender(e){return this.afterRenderCallbacks.push(e),this}draw({camera:e}={}){e&&(this.program.uniforms.modelMatrix||Object.assign(this.program.uniforms,{modelMatrix:{value:null},viewMatrix:{value:null},modelViewMatrix:{value:null},normalMatrix:{value:null},projectionMatrix:{value:null},cameraPosition:{value:null}}),this.program.uniforms.projectionMatrix.value=e.projectionMatrix,this.program.uniforms.cameraPosition.value=e.worldPosition,this.program.uniforms.viewMatrix.value=e.viewMatrix,this.modelViewMatrix.multiply(e.viewMatrix,this.worldMatrix),this.normalMatrix.getNormalMatrix(this.modelViewMatrix),this.program.uniforms.modelMatrix.value=this.worldMatrix,this.program.uniforms.modelViewMatrix.value=this.modelViewMatrix,this.program.uniforms.normalMatrix.value=this.normalMatrix),this.beforeRenderCallbacks.forEach(r=>r&&r({mesh:this,camera:e}));let t=this.program.cullFace&&this.worldMatrix.determinant()<0;this.program.use({flipFaces:t}),this.geometry.draw({mode:this.mode,program:this.program}),this.afterRenderCallbacks.forEach(r=>r&&r({mesh:this,camera:e}))}};var nr=640,Hr=548,Lc=360,Rc=1.21;function Ic(e,t){return[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t)]}function Cs([e,t,r],[i,n,a,s]){let o=e*n+r*i;return[nr/2+(e*i-r*n)*Rc,Lc-(t*a-o*s)*Rc,t*s+o*a]}var gS=`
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
}`,vS=`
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
}`;function Pg(e,t){let r={alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"low-power"},i=e.getContext("webgl2",r)||e.getContext("webgl",r);if(!i)return null;let n=new Eg({...r,canvas:e,width:nr,height:Hr}),a=new Tg(i,{vertex:gS,fragment:vS,cullFace:null,uniforms:{orbit:{value:[1,0,1,0]},pose:{value:ca},lighting:{value:ca}}});if(!i.getProgramParameter(a.program,i.LINK_STATUS))return null;let s=new Map;function o(l){s.get(l).geometry.remove(),s.delete(l)}return e.addEventListener("webglcontextlost",l=>{l.preventDefault(),t()},{once:!0}),(l,c,h=ca,d=ca)=>{if(i.isContextLost())return null;if(!s.has(l)){if(l.transient)for(let x of s.keys())x.transient&&o(x);s.size>=24&&o(s.keys().next().value);let p=new wg(i,n0(l));s.set(l,new Lg(i,{geometry:p,program:a,frustumCulled:!1}))}return a.uniforms.orbit.value=c,a.uniforms.pose.value=h,a.uniforms.lighting.value=d,n.render({scene:s.get(l),sort:!1,frustumCull:!1,update:!1}),e}}var As=e=>Math.max(0,Math.min(255,e+.5))|0,xS=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;function Ig(e,t,r){return xS?4278190080|As(r)<<16|As(t)<<8|As(e):As(e)<<24|As(t)<<16|As(r)<<8|255}function _S(e,t,r,i){let[n,a,s]=r,[o,l,c,h]=t,d=n*l+s*o,p=n*o-s*l,x=a*c-d*h,v=a*h+d*c,m=Math.max(0,-p*.56+x*.74+v*.36),g=.53+.45*m+.16*Math.max(a,0),u=9*(1-m),y=u,f=u*1.48,[_,M,b]=e.rgb,S=e.material;if(i&&(!e.bone||e.bone[3]<3)){let[E,w,T,C]=i,R=S===Qe;_+=E*(R?255-_:.1*_+22)+w*(R?255-_:12-.4*_)+T*(R?147-_:-.34*_),M+=E*(R?244-M:17)+w*(R?87-M:3-.52*M)+T*(R?221-M:-.19*M),b+=E*(R?162-b:-.1*b)+w*(R?53-b:26-.28*b)+T*(R?242-b:37);let A=C*(R?.64:S===go?.2:.36);_+=A*(_+66),M+=A*(M+48),b+=A*(b+24)}if(S===Qe||S===go)return Ig(_,M,b);if(S===jl&&(g=.87+.2*m,u=y=f=0),S===H||S===Kt){let E=Math.pow(Math.max(0,-p*.29+x*.39+v*.875),14);if(S===H)g*=1.12,u+=173*E,y+=117*E,f+=79*E;else{let w=E+.12*Math.max(0,1-v);u+=76*w,y+=161*w,f+=178*w}}if(e.bone){let E=Math.max(0,p*.83+x*.55+v*.03)*(1-Math.max(_,M,b)/255);u+=18*E,y+=23.5*E,f+=35*E}return Ig(_*g+u,M*g+y,b*g+f)}function Dg(e,t=.8){let r=e.width=Math.round(nr*t),i=e.height=Math.round(Hr*t),n=e.getContext("2d"),a=n.createImageData(r,i),s=new Uint32Array(a.data.buffer),o=new Float32Array(r*i);function l(h,d,p,x){let v=h[0],m=d[0],g=p[0],u=h[1],y=d[1],f=p[1],_=Math.max(0,Math.ceil(Math.min(v,m,g))),M=Math.min(r-1,Math.floor(Math.max(v,m,g))),b=Math.max(0,Math.ceil(Math.min(u,y,f))),S=Math.min(i-1,Math.floor(Math.max(u,y,f)));if(_>M||b>S)return;let E=(m-v)*(f-u)-(y-u)*(g-v);if(Math.abs(E)<.001)return;let w=(f-u)/E,T=(v-g)/E,C=(u-y)/E,R=(m-v)/E,A=d[2]-h[2],L=p[2]-h[2];for(let U=b;U<=S;U++){let P=(_-v)*w+(U-u)*T,z=(_-v)*C+(U-u)*R,I=U*r+_;for(let O=_;O<=M;O++,P+=w,z+=C,I++){if(P<-1e-5||z<-1e-5||P+z>1.00001)continue;let V=h[2]+P*A+z*L;V>=o[I]&&(o[I]=V,s[I]=x)}}}let c=[];return(h,d,p=ca,x=null)=>{let[v,m,g,u]=d;s.fill(0),o.fill(-1e5);for(let y of h.faces){let f=os(y.normal,y.bone,p,!0);if(!y.double&&f[1]*u+(f[0]*m+f[2]*v)*g<-1e-4)continue;let _=_S(y,d,f,x);for(let M=0;M<y.vertices.length;M++){let[b,S,E]=os(y.vertices[M],y.bone,p),w=b*m+E*v,T=c[M]||(c[M]=[0,0,0]);T[0]=(nr/2+(b*v-E*m)*Rc)*t,T[1]=(Lc-(S*g-w*u)*Rc)*t,T[2]=S*u+w*g}for(let M=1;M<y.vertices.length-1;M++)l(c[0],c[M],c[M+1],_)}return n.putImageData(a,0,0),e}}var yS=new Set([...Jl,...Po,...Do]);function Mr(e,t="still",r=0,i="idle",n=""){return yS.has(e)?`<span class="piece-body ${t==="spin"?"portable":""}" aria-hidden="true" style="--still:url('./art/pieces/${e}.webp')">
    <canvas width="256" height="219" class="piece-mesh" data-piece="${e}" data-mode="${t}" data-side="${r}" data-pose="${i}"${n?' data-mark="'+n+'"':""}></canvas>
  </span>`:""}var Pc=(e,t,r)=>Math.max(t,Math.min(e,r)),bS=e=>e==="sunstone"||e==="bloodstone",MS=new Set(Jl);function SS(e,t,r){let i=Math.sin(t);return e==="cheer"?[i*.19,-1.95+i*.18,2.1+i*.3,0]:e==="signal"?[i*.2,-.17,2.21+i*.27,0]:e==="ready"?[i*.14,-.18,1.36+i*.15,0]:e==="quiet"?[-.42,0,0,0]:[r?.18*i:0,-.12,.14+(r?.036*i:0),0]}function Ug(e,t){let r=Ec(),i=[],n=0,a=null,s=0,o=!1,l=new Map,c=new WeakMap;function h(f){let{canvas:_,mode:M}=f,S=M==="spin"?640:M==="moment"?410:M==="token"?244:M==="seat"?190:138;return _.width!==S&&(_.width=S,_.height=Math.round(S*Hr/nr)),f}function d(f){let _=f.dataset.piece,M=f.dataset.mode,b=Number(f.dataset.side),S=MS.has(_),E=M==="spin",w=M==="seat",[T,C]=S?d0(_):[0,bS(_)?.22:.13],R=w?b*.44:S?T:b||(["lens","press","return"].includes(_)?-.37:.29),A={canvas:f,ctx:f.getContext("2d"),id:_,mode:M,key:"",free:E,human:S,isSeat:w,posture:f.dataset.pose,begin:r.read(),home:R,restPitch:C,yaw:R,goal:R,pitch:C,tilt:C,hover:0,over:!1,velocity:0,model:S?Ql(_):ag(_)};return c.set(f,A),h(A)}function p(f,_,M){let{canvas:b,id:S,human:E,mode:w,posture:T,free:C,model:R,ctx:A}=f,L=f===a?.slot;if(!R||!b.isConnected)return!1;let U=!t.matches;C&&o&&!L&&U&&(f.goal-=M*.53),!L&&Math.abs(f.velocity)>.01&&(f.goal+=f.velocity*M,f.velocity*=Math.exp(-5*M));let P=L||!U?1:1-Math.exp(-15*M);f.yaw+=(f.goal+f.hover-f.yaw)*P,f.pitch+=(f.tilt-f.pitch)*P;let z=Math.abs(f.goal+f.hover-f.yaw)>.002||Math.abs(f.tilt-f.pitch)>.002||Math.abs(f.velocity)>.01||L,I=w==="moment"&&U,O=U&&(I||f.over||C||T==="signal"||T==="cheer"),V=O?_*.0033:0,j=Pc((_-f.begin)/1480,0,1),Z=f.yaw+(I?Math.PI*2*(1-Math.pow(1-j,3)):0),ve=Ic(Z,f.pitch),de=E?SS(f.over&&f.isSeat?"signal":T,V,C):[0,0,0,S==="shift"?-V*.62:0];f.hand&&(de=rg(f.hand,de,_,!U)),si[S]&&(de[0]*=.55,de[1]*=.27,de[2]*=.27);let G=[S,w,Z.toFixed(3),f.pitch.toFixed(3),...de.map(K=>K.toFixed(2)),f.hand?.lighting[3].toFixed(3)].join("|");if(G===f.key)return z||!!f.hand?.move;f.key=G;let ie=!O&&!z&&!C&&!f.hand?.move,le=ie&&l.get(G),ue=le||e(R,ve,de,f.hand?.lighting);if(A.clearRect(0,0,b.width,b.height),A.drawImage(ue,0,0,b.width,b.height),!le&&si[S]&&ve[0]>.45)for(let K of R.glows){let[te,se]=Cs(K.at,ve),N=b.width/nr,me=A.createRadialGradient(te*N,se*N,0,te*N,se*N,K.r*N*1.6),Ae="#"+K.color.toString(16).padStart(6,"0");me.addColorStop(0,Ae+"a6"),me.addColorStop(1,Ae+"00"),A.save(),A.globalCompositeOperation="screen",A.fillStyle=me,A.fillRect(te*N-K.r*2*N,se*N-K.r*2*N,4*K.r*N,4*K.r*N),A.restore()}if(ie&&!le){let K=document.createElement("canvas");K.width=b.width,K.height=b.height,K.getContext("2d").drawImage(b,0,0),l.size>=52&&l.delete(l.keys().next().value),l.set(G,K)}return b.classList.remove("unavailable"),b.classList.add("sculpted"),z||!!f.hand?.move}function x(f){if(n=0,document.hidden||!i.length)return;let _=a||o?17:33;if(s&&f-s<_-1){n=requestAnimationFrame(x);return}let M=Pc(s?(f-s)/1e3:.016,.001,.12),b=t.matches?r.read():r.advance(f),S=!1;s=f;for(let w of i)try{p(w,b,M)&&(S=!0)}catch{w.key="",w.canvas.classList.remove("sculpted"),w.canvas.classList.add("unavailable")}let E=i.some(w=>w.canvas.isConnected&&(w.human&&(w.free||w.over||w.posture==="signal"||w.posture==="cheer")||w.id==="shift"&&(w.free||w.over)||w.mode==="moment"&&b-w.begin<1520));!t.matches&&(S||o||a||E)?n=requestAnimationFrame(x):r.pause()}function v(){!n&&i.length&&!document.hidden&&(n=requestAnimationFrame(x))}function m(f,_=!1){r.focus(_),n&&cancelAnimationFrame(n),n=0;let M=Array.from(f.querySelectorAll("canvas[data-piece]")).filter(b=>b.getClientRects().length);i=M.map(b=>{let S=c.get(b)||d(b);return S.isSeat&&(S.posture=b.dataset.pose,S.hand=tg(S.hand,S.posture,b.dataset.mark,t.matches||document.hidden)),S}),a&&!M.includes(a.canvas)&&(a=null),(t.matches||!i.some(b=>b.free))&&(o=!1),s=0,i.length?x(performance.now()):r.pause()}function g(f=0){for(let _ of i.filter(M=>M.free))_.velocity=0,f?_.goal+=f:(_.goal=_.home+Math.round((_.yaw-_.home)/(Math.PI*2))*Math.PI*2,_.tilt=_.restPitch);v()}function u(f){return o=f&&!t.matches&&i.some(_=>_.free),v(),o}document.addEventListener("pointerdown",f=>{if(!f.isPrimary||f.button!==0||a)return;let _=f.target.closest("canvas[data-piece]"),M=c.get(_);if(!M?.free)return;let b=Math.max(100,_.getBoundingClientRect().width);a={slot:M,canvas:_,pointer:f.pointerId,x:f.clientX,y:f.clientY,angle:M.yaw,pitch:M.pitch,width:b,time:performance.now(),last:f.clientX,moved:!1,speed:0},M.velocity=0,M.goal=M.yaw}),document.addEventListener("pointermove",f=>{let _=a;if(!_||f.pointerId!==_.pointer){if(t.matches||f.pointerType!=="mouse")return;let S=f.target.closest(".seat,.cast-seat,.avatar-option,.actions button");for(let E of i){if(E.free)continue;let w=S&&S.contains(E.canvas);!!w!==E.over&&(E.over=!!w,E.hover=w?.37:0,v())}return}let M=f.clientX-_.x;if(Math.abs(M)<4&&!_.moved)return;if(!_.moved){try{_.canvas.setPointerCapture(_.pointer)}catch{a=null;return}_.canvas.classList.add("held"),_.moved=!0}let b=performance.now();_.speed=(f.clientX-_.last)*5500/(_.width*Math.max(8,b-_.time)),_.last=f.clientX,_.time=b,_.slot.goal=_.angle-M*5.5/_.width,_.slot.tilt=Pc(_.pitch+(f.clientY-_.y)*.8/_.width,-.14,.52),t.matches&&(s=0),v()},{passive:!0});function y(f){if(!a||f.pointerId!==a.pointer)return;let{slot:_,canvas:M,speed:b,moved:S}=a;a=null,M.classList.remove("held"),M.hasPointerCapture(f.pointerId)&&M.releasePointerCapture(f.pointerId),S&&f.type==="pointerup"&&!t.matches&&(_.velocity=Pc(-b,-5,5)),v()}for(let f of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(f,y);return document.addEventListener("visibilitychange",()=>{document.hidden&&(n&&cancelAnimationFrame(n),n=s=0,r.pause(),a?.canvas.classList.remove("held"),a=null)}),{sync:m,auto:u,turn:g}}var wS='<span class="brand"><img alt="" width="43" height="43" src="./art/mark.svg">圆桌密令</span>',Uc=e=>xa("sound",e?"speaker":"mute",e?"关闭音效":"开启音效",`aria-pressed="${e}"`);function kg(e,t){let r=t?"<small>"+(t.linked?"云存档":"我的名片")+"</small>":"";return br(e.avatar)+"<span>"+ke(e.nickname)+r+"</span>"+he("down",16)}function Ng(e,t,r){let i=e.querySelector("main.lobby.theatre");if(!i||!i.classList.contains("miniatures"))return!1;let n=e.querySelector(".masthead .profile"),a=i.querySelector(".lobby-foot");if(!n||!a)return!1;let s=kg(t,r);n.dataset.identity!==s&&(n.innerHTML=s,n.dataset.identity=s);let o=a.querySelector(".resume-room"),l=r?.active;return l?(!o||!o.textContent.includes(l.code)||!o.textContent.includes(At[l.id]?.name))&&(o?.remove(),a.insertAdjacentHTML("afterbegin",qd(l))):o?.remove(),!0}function nf(e){return`<section class="sheet hall-options"><h2 id="dialog-title">更多</h2>
    ${re("history",he("history",20)+"对局记录","secondary")}
    ${re("models",he("pawn",20)+"模型馆","secondary")}
    ${re("sound",he(e?"speaker":"mute",19)+(e?"关闭音效":"开启音效"),"secondary")}</section>`}function Fg(e,t=null,r=Lo()){return`<div class="atlas-host" aria-hidden="true" data-sky="${r.id}"></div><header class="masthead${t?" is-online":""}"><div class="bar"><div class="logo-line">${wS}${t?q1():""}</div>
    <nav aria-label="桌游工具">
      ${re("toolbox",he("menu",20)+"更多","hall-more",!1,'aria-label="更多" title="对局记录、模型馆与音效" aria-haspopup="dialog"')}
      ${re("profile",kg(e,t),"profile",!1,'aria-label="编辑头像和昵称" title="编辑头像和昵称"')}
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
      <div class="lobby-foot">${t?.active?qd(t.active):""}${re("join",he("ticket",21)+"输入房间号加入"+he("arrow",18),"join-entry")}</div>
    </main>`}function Dc(e,t,r,i){return`<label class="choice-row"><span><strong>${t}</strong><small>${r}</small></span>
    <input data-opt="${e}" type="checkbox" role="switch" ${i?"checked":""}></label>`}function af({id:e,count:t,options:r}){if(e==="avalon"){let i=t===10?4:t>=7?3:2,n=r.advanced&&i>2?i===4?"含莫德雷德和奥伯伦":"含莫德雷德":"经典阵容";return`好人 ${t-i} 人　邪恶 ${i} 人 <span>${n}</span>`}if(e==="undercover"){let i=t>=7&&r.double?2:1;return`平民 ${t-i} 人　卧底 ${i} 人 <span>${t>=7?"可选双卧底":"7 人起可选双卧底"}</span>`}return"每人 3 张底牌 <span>探长与主谋各 1 人</span>"}function kc(e,t=5){return{id:e,count:t,options:{free:!0},expanded:!1}}function sf({count:e,options:t}){return{speechMode:t.free===!1?"ordered":"free",rolePreset:e>=7&&t.advanced?"advanced":"classic",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,undercoverCount:e>=7&&t.double?2:1}}function of(e){let t=e?.gameType,r=e?.playerCount;if(!Object.hasOwn(At,t)||!Number.isInteger(r)||r<At[t].min||r>At[t].max)return null;let i=e.speechMode==="free"||e.speechMode==="ordered"?{speechMode:e.speechMode}:{};return t==="avalon"?{...i,gameType:t,playerCount:r,rolePreset:r>=7&&e.rolePreset==="advanced"?"advanced":"classic",hiddenVote:e.hiddenVote===!0,earlyAssassin:e.earlyAssassin===!0}:t==="undercover"?{...i,gameType:t,playerCount:r,undercoverCount:r>=7&&e.undercoverCount===2?2:1}:{...i,gameType:t,playerCount:r}}function zg(e){let t=of(e);if(!t)return null;let{gameType:r,playerCount:i}=t;return{id:r,count:i,options:{free:t.speechMode!=="ordered",advanced:t.rolePreset==="advanced",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,double:t.undercoverCount===2},expanded:!1}}function Og(e){let t=e?At[e.id].name+" · "+e.count+" 人":"";return`<div class="sheet expired ${e?.id||""}">
    <div class="minor-heading">${he("clock",16)} ${t||"重新入座"}</div>
    <h2 id="dialog-title">座位已失效</h2>
    <p>房间已关闭或座位已被替换。若朋友还在桌边，可以向房主确认最新房间号。</p>
    ${e?re("restoreTable",he("cards",19)+"沿用设置开新桌","primary"):""}
    ${re("join",he("ticket",19)+"输入房间号加入",e?"secondary":"primary")}
    ${re("close","返回大厅","inline")}
  </div>`}function xn(e,t){let{id:r,count:i,options:n}=e,a=At[r],s=sf(e).speechMode==="free",o=Array.from({length:a.max-a.min+1},(d,p)=>p+a.min),l={avalon:1,cipher:4}[r],c={avalon:"角色图鉴",cipher:"雾港装备 · 16"}[r],h=l==null?"":re("browse",he(l===4?"case":"pair",17)+c,"inline",!1,'data-i="'+l+'"');return`<div class="configuration ${r}">
    <div class="setup-scroll">
    <div class="gateway-head">
      <div class="setting"><h2 id="dialog-title">${a.name}</h2>${$d(a)}</div>
      ${re("world",he("expand",16)+"看棋盘","inline",!1,'aria-label="放大场景" data-id="'+r+'"')}
      ${re("rules",he("book",16)+"玩法","inline")}
    </div>
    <div class="config-main">
      <h3>${a.intro}</h3>
      <div class="roster">
        <div class="between"><strong>本桌人数 <small>含自己</small></strong>${h}</div>
        <div class="count-chooser" role="group" aria-label="选择人数">
          ${o.map(d=>re("setCount",String(d),"",!1,`data-i="${d}" aria-label="${d} 人" aria-pressed="${d===i}"`)).join("")}
        </div>
        <small class="lineup" aria-live="polite">${af(e)}</small>
      </div>
      ${r==="cipher"?"":`<div class="speech-options" role="group" aria-label="发言方式">
        ${re("speechMode","线下·自由发言","",!1,'data-id="free" aria-pressed="'+s+'"')}
        ${re("speechMode","线上·依次发言","",!1,'data-id="ordered" aria-pressed="'+!s+'"')}
      </div>`}
      ${r==="avalon"?`<details ${e.expanded?"open":""}><summary>进阶设置 ${he("down",17)}</summary>
        ${i>=7?Dc("advanced","进阶角色","7 人起加入莫德雷德，10 人再加入奥伯伦",n.advanced):""}
        ${Dc("hiddenVote","隐藏投票","只显示票数，不公布个人选择",n.hiddenVote)}
        ${Dc("earlyAssassin","提前刺杀","猜错梅林则好人立即获胜",n.earlyAssassin)}
        </details>`:r==="undercover"&&i>=7?Dc("double","两名卧底","平民需找出两名卧底",n.double):""}

        ${r==="cipher"?`<div class="guide-entry"><span>Good Cop Bad Cop 实体版</span>
          <div>${re("manual",he("people",16)+"实体桌助手","inline")}${re("library",he("book",15)+"16 张装备","inline")}</div></div>`:""}
    </div></div>
      <div class="config-buttons">
        ${re("create",he("people",19)+"和朋友开桌","primary")}
        ${re("quick",he("play",18)+"单人试玩","secondary")}
        <p class="note">试玩将自动加入 ${i-1} 位虚拟桌友</p>
      </div>
    </div>`}function lf(e){return`<div class="pawn-preview">${Mr(cr(e).model,"spin",-.28)}</div>
    <span class="pawn-name">${oi[e]} · 左右拖动可旋转</span>`}function cf(e,t){return oi.map((r,i)=>cr(i).masked===t?re("avatar",br(i),"avatar-option",!1,`title="${r}" aria-label="${r}" aria-pressed="${i===e}" data-i="${i}"`):"").join("")}function Hg(e,t=null){return`<form id="profile" class="sheet">
    <h2 id="dialog-title">你的桌边名片</h2>
    <div id="pawn-choice">${lf(e.avatar)}</div>
    <div class="look-tabs" role="group" aria-label="头像系列">
      ${["动物","面具"].map((r,i)=>re("avatarGroup",r,"look-tab",!1,'data-i="'+i+'" aria-pressed="'+(Number(cr(e.avatar).masked)===i)+'"')).join("")}
    </div>
    <div class="avatars" id="looks">${cf(e.avatar,cr(e.avatar).masked)}</div>
    <label for="nickname">昵称</label>
    <input class="field" id="nickname" name="nickname" maxlength="10" autocomplete="nickname" placeholder="输入昵称" value="${ke(e.nickname)}" required>
    <button class="primary">保存名片</button>${t?X1(t.linked):""}</form>`}function Nc(e,t,r=!1){return`<form id="join" class="sheet"><div class="minor-heading">${he("ticket")} 好友邀请</div>
    <h2 id="dialog-title">加入房间</h2>

    <p class="note">${r?t?"收到好友邀请。确认昵称后就能入座。":"输入朋友分享的六位房间号。微信和网页都能加入。":"请向房主索取这个网页版的 6 位房间号。"}</p>
    <input id="room-number" name="code" required pattern="[0-9]{6}" maxlength="6" inputmode="numeric" class="field code" placeholder="000000" aria-label="6 位房间号" autocomplete="off" value="${ke(t)}">
    <label for="nickname">我的昵称</label>
    <div class="identity-edit">${br(e.avatar)}<input class="field" name="nickname" id="nickname" value="${ke(e.nickname)}" required maxlength="10"></div>
    <button class="primary" ${t.length===6?"":"disabled"}>加入房间 ${he("arrow",18)}</button>
  </form>`}function Bg(e){return`<div class="sheet"><h2 id="dialog-title">对局记录</h2><p class="note">仅保留本机最近 30 局的公开结果。</p>
    ${e.length?`<div class="history-list">${e.map(({id:t,at:r,score:i,count:n,winner:a,trace:s})=>`<div class="history-card ${t}">
       <span class="mini-art">${bs(t)}</span>
       <div><strong>${At[t].name}</strong><small>${ke(r)}　${ke(n)} 人</small></div>
       <div><strong>${ke(a)}</strong><small>${ke(i)}</small>
         ${Array.isArray(s)&&s.length?'<div class="history-trace" aria-label="历轮任务">'+s.slice(0,5).map(o=>o==="win"?'<i title="成功">'+he("check",12)+"</i>":'<i class="lost" title="失败">'+he("close",12)+"</i>").join("")+"</div>":""}
       </div></div>`).join("")}</div>`:`<div class="empty">${he("history",39)}<p>还没有完成的对局</p>${re("close","去选一局","secondary")}</div>`}
  </div>`}var Tr=Object.freeze({done:"发言完毕",end:"结束讨论",undo:"撤销确认",again:"再次点击可撤销选择",vote:"确认投票",revote:"重新投票",voted:"你已投票",free:"自由发言",ordered:"依次发言",turn:"轮到你发言",out:"你已出局"}),uf="说完请点「"+Tr.done+"」",Fc=Object.freeze({sending:"正在提交选票",checking:"正在核对投票状态",retry:"未收到选票，请重新选择"});function zc(e){return!!e&&(typeof e.approved=="boolean"||!!e.players?.length||!!e.mode||!!e.early)}function Oc(e,t){let r=e?.room.game;return!!r&&r.phase==="vote"&&r.phaseId===t&&e.room.status==="playing"&&!!e.privateView&&e.privateView.alive!==!1&&!e.privateView.voted}var TS=e=>e==="speech"||e==="speaking"||e==="discussion";function Vg(e,t){let r=e?.room,i=t?.room,n=i?.game,a=n?.lastVote;if(r?.status!=="playing"||i?.status!=="settled"||n?.gameType!=="undercover"||r.game?.gameId!==n.gameId||!a?.eliminatedId||a.tied)return null;let s=i.players.findIndex(l=>l.id===a.eliminatedId);if(s<0||!["undercover","civilian"].includes(a.eliminatedAlignment))return null;let o=a.eliminatedAlignment==="undercover";return{title:o?"抓到卧底":"未抓到卧底",detail:s+1+" 号 "+i.players[s].nickname+" 出局",type:"result",finding:o?"caught":"miss",label:"查看结果"}}function Rs(e){let{room:t,privateView:r,me:i}=e,n=t.game;if(!n||!TS(n.phase)||!r)return null;let a=r.alive!==!1&&(!n.aliveIds||n.aliveIds.includes(i)),s=!!r.speechDone,o=t.settings.speechMode==="free"||!t.settings.speechMode&&n.phase==="speech",c=(n.aliveIds?.length??n.seats?.filter(p=>!p.out).length??t.players.length)-(n.spokenCount??n.speechDoneCount??0),h=a&&!s&&(o||n.currentSpeakerId===i),d="还差 "+c+" 人发言";return{can:h,free:o,progress:d,undo:a&&s&&t.settings.speechMode==="free",finish:a&&n.phase==="discussion"&&!!r.actions?.endTalk,detail:a?h?uf+" · "+d:s&&n.phase==="discussion"&&r.actions?.endTalk?"已确认 · "+d+"，结束将跳过其余发言":s?"已确认 · "+d:d:Tr.out+" · "+d}}var Gg={select:"正在组队",speech:"队伍讨论",vote:"投票中",mission:"执行中",vote_result:"投票结束"};function $g(e,t=0,r=""){let i=e.game;if(i?.gameType!=="avalon"||!Number.isInteger(t)||t<0||t>5)return null;let n=e.players.length,a=e.status==="playing"&&!i.winner,s=d=>e.players.findIndex(p=>p.id===d)+1,o=d=>(d||[]).map(s).filter(Boolean).map(p=>({n:p,name:e.players[p-1].nickname})),l=i.missionResults||[],c=l.filter(d=>d.success).length,h=[];for(let d=5;d>0;d--){if(t?t!==d:d>i.round)continue;let p=l.find(T=>T.round===d),x=a&&d===i.round&&!!Gg[i.phase]&&!p,v=(i.voteResults||[]).filter(T=>T.round===d),m=v.find(T=>T.approved),g=x&&["speech","vote","mission"].includes(i.phase),u=o(p?.teamIds||m?.teamIds||(g?i.selectedIds:[])),y=s(p?.captainId||m?.captainId||(x?i.captainId:null)),f=p?!!p.direct:!!(g&&i.forceNext),_=i.missionSizes[d-1],M=p?.threshold||(d===4&&n>=7?2:1),b=p?p.success?"won":"lost":x?"live":"future",S=p?p.success?"任务成功":"任务失败":x?Gg[i.phase]:a&&i.phase!=="assassination"?"尚未开始":"未执行",E="";x&&(i.phase==="select"&&(E=i.forceNext?"本次直接出发":"已否决 "+(i.rejectCount||0)+" / 3"),i.phase==="speech"&&(E="已发言 "+i.speechDoneCount+" / "+n),i.phase==="vote"&&(E="已投票 "+i.voteSubmittedCount+" / "+n),i.phase==="mission"&&(E="已出牌 "+i.missionSubmittedCount+" / "+_),i.phase==="vote_result"&&v.length&&(S=m?"提名通过":"提名未通过"));let w=v.map((T,C)=>{let R=d+"-"+(C+1),A=!e.settings.hiddenVote&&Array.isArray(T.choices)&&T.choices.length>0,L=P=>A?o(T.choices.filter(z=>z.approved===P).map(z=>z.playerId)):[],U=T.approve+T.reject;return{key:R,number:C+1,approved:T.approved,approve:T.approve,reject:T.reject,captain:s(T.captainId),width:U?Math.round(100*T.approve/U):0,team:T.approved&&u.length?[]:o(T.teamIds),visible:A,yes:L(!0),no:L(!1),open:A&&r===R}}).reverse();h.push({k:d,round:d,title:S,state:b,current:x,progress:E,team:u,captain:y,direct:f,required:_,threshold:M,rule:M===2?"两张失败牌才会失败":"一张失败牌即失败",teamLabel:g&&!m&&!f?"提名队员":"出发队员",missing:!!p&&!u.length,completed:!!p,failCards:p?.failCards??0,reports:w})}return{expedition:!0,round:t,items:h,won:c,lost:l.length-c,opened:r,heading:i.winner?"本局结束":i.phase==="assassination"?"终局 · 寻找梅林":""}}var df={select:"组队",speech:"讨论",discussion:"讨论",vote:"投票",vote_result:"投票结果",mission:"任务",mission_result:"任务结果",assassination:"终局",speaking:"描述",round_result:"揭晓",brief:"确认底牌",turn:"行动",aim:"调整指向",keep:"选择装备",disclose:"公开底牌",duel:"开枪",settlement:"终局"},jg=(e,t)=>e.players.findIndex(r=>r.id===t)+1;function Er(e,t){let r=jg(e,t);return r?r+" 号 "+ke(e.players[r-1].nickname):"桌友"}var ES=(e,t)=>t.map(r=>Er(e,r)).join("、");function qg(e,t=null){let r=e.game;if(!r||r.gameType!=="avalon")return"";let i=r.phase==="select"&&Array.isArray(t);if(r.phase==="select"&&!i)return`<div class="crew" aria-hidden="true" data-slots="${r.required}">${'<span class="crew-open">—</span>'.repeat(r.required)}</div>`;if(!i&&!["speech","vote","vote_result","mission","mission_result"].includes(r.phase))return"";let n=i?t:r.selectedIds;if(!n.length&&!i)return"";let a=Array.from({length:r.required},(s,o)=>{let l=n[o],c=jg(e,l);return c?`<span class="crew-seat" title="${Er(e,l)}"><i>${c}</i><b>${ke(e.players[c-1].nickname)}</b></span>`:'<span class="slot-empty" aria-label="待选">'+he("plus",14)+"</span>"});return`<div class="crew" aria-label="${i?"正在选择":"本轮队伍"}" data-slots="${r.required}">
    ${a.join("")}${i&&n.length?re("clearTeam",he("undo",15)+"重选","redo-pick",!1,'aria-label="重新选择队员"'):""}</div>`}function Wg(e){let t=e.game;if(!t)return"已有 "+e.players.length+" 人入座";let r=(i,n,a)=>i+" "+n+" / "+a;switch(t.phase){case"select":return Er(e,t.captainId)+" 选择 "+t.required+" 名队员";case"speech":case"discussion":return r("已发言",t.speechDoneCount,t.seats?.filter(i=>!i.out).length??e.players.length);case"vote":return r("已投票",t.voteSubmittedCount,t.aliveIds?.length||e.players.length);case"mission":return r("已出牌",t.missionSubmittedCount,t.required);case"speaking":return t.currentSpeakerId?Er(e,t.currentSpeakerId)+" 发言中":r("已发言",t.spokenCount,t.aliveIds.length);case"assassination":return"等待刺客指出梅林";case"vote_result":return t.lastVote.approved?"提名通过":"提名未通过";case"mission_result":return t.lastMission.success?"远征成功":"远征失败";case"round_result":return t.lastVote.tied?"最高票并列":Er(e,t.lastVote.eliminatedId)+" 出局";case"settlement":return yr[t.winner]+"胜利";case"duel":return Er(e,t.duel.from)+" 向 "+Er(e,t.duel.to)+" 开枪";case"disclose":return"等待"+Er(e,t.keeperId)+"选择公开牌";case"keep":return"等待"+Er(e,t.keeperId)+"保留装备";case"turn":case"aim":return"轮到 "+Er(e,t.actorId);default:return df[t.phase]||"正在进行"}}function Bc(e,t=0){return e?.gameType!=="avalon"?"":`<div class="rounds" role="group" aria-label="远征记录">${e.missionSizes.map((r,i)=>{let n=e.missionResults[i],a=n?n.success?"sunstone":"bloodstone":"quest",s=!e.winner&&e.phase!=="assassination"&&e.round===i+1,o=n?n.success?"good":"bad":s?"current":"",l="第 "+(i+1)+" 轮 · "+r+" 人"+(n?n.success?" · 成功":" · 失败":s?" · 本轮":"");return re("round",Mr(a,"icon")+"<b>"+(n?he(n.success?"check":"close",14):r)+"</b>","stamp "+o,!1,`data-i="${i+1}" title="${l}" aria-label="查看${l}"${t?' aria-pressed="'+(t===i+1)+'"':s?' aria-current="step"':""}`)}).join("")}</div>`}function ff(e){if(!e)return"";let t=e.gameType==="cipher",r=`<span class="progress-title">第<b>${t?e.turn:e.round}</b>${t?"回合":"轮"}<em>${df[e.phase]||"揭晓"}</em></span>`,i=e.gameType==="avalon"?Bc(e):`<div class="score">${t&&e.phase!=="brief"&&!e.duel?`<span>${e.direction===1?"顺":"逆"}时针 · 公池 ${e.supply} / ${e.capacity}</span>`:he("people",16)+" 在场 "+(t?e.seats.filter(n=>!n.out).length:e.aliveIds.length)+" 人"}</div>`;return`<div class="timeline">${r}${i}</div>`}var Hc=(e,t,r="")=>`<div class="record ${r}"><b>${e}</b><p>${t}</p></div>`;function hf(e,t){let r=e.map(i=>i.n+" 号 "+ke(i.name)).join("、");return`<div class="quest-people" aria-label="${t}　${r}">${e.map(i=>`<span title="${i.n} 号 ${ke(i.name)}"><i>${i.n}</i><b>${ke(i.name)}</b></span>`).join("")}</div>`}function AS(e){let t=`<span class="vote-count" aria-label="同意 ${e.approve}　反对 ${e.reject}"><span class="agree">同意 <b>${e.approve}</b></span><span class="oppose">反对 <b>${e.reject}</b></span></span>`,i=`<span class="totals">${`<span class="balance" aria-hidden="true"><i style="width:${e.width}%"></i></span>`}${t}</span>`,n=(a,s)=>s.length?`<div class="ballot-side"><small>${a}</small>${hf(s,a)}</div>`:"";return`<section class="vote-line">
    <div class="report-heading"><strong>提名 ${e.number}</strong>${e.captain?`<small>${e.captain} 号队长</small>`:""}<span class="verdict ${e.approved?"agree":"oppose"}">${e.approved?"通过":"否决"}</span></div>
    ${e.team.length?hf(e.team,"提名"):""}
    ${e.visible?`<details data-report="${e.key}"><summary>${i}<span class="fold-votes">票型 ${he("down",13)}</span></summary>
    ${n("同意",e.yes)}${n("反对",e.no)}</details>`:`<div class="hidden-tally">${i}<small>隐藏投票</small></div>`}
  </section>`}function Xg(e,t){let r=$g(e,t);if(!r)return"";let i=n=>n.team.length?`<div class="quest-team"><small>${n.teamLabel}</small>${hf(n.team,"队员")}</div>`:n.missing?'<small class="roster-gap">这轮未留存出发名单</small>':"";return`<div class="sheet journal avalon quest-log">
    <div class="minor-heading">${he("flag",16)} 阿瓦隆 · ${e.players.length} 人</div>
    <div class="quest-heading"><h2 id="dialog-title">远征记录</h2><div class="quest-score"><span class="agree">成功 <b>${r.won}</b></span><span class="oppose">失败 <b>${r.lost}</b></span></div></div>
    <div class="quest-nav">${re("log","全部","all-rounds",!1,'aria-pressed="'+!t+'"')}${Bc(e.game,t)}</div>
    ${!t&&r.heading?`<p class="end-caption">${r.heading}</p>`:""}
    ${r.items.map(n=>`<article class="quest-block ${n.state}">
      <div class="quest-title"><small>第 ${n.round} 轮</small><strong>${n.title}</strong>
        ${n.completed?`<span class="quest-fails">失败牌 <b>${n.failCards}</b> 张</span>`:`<small class="quest-live">${n.progress}</small>`}</div>
      <div class="quest-rule">${n.captain?n.captain+" 号队长 · ":""}${n.required} 人 · ${n.rule}${n.direct?" · 直接出发":""}</div>
      ${i(n)}${n.reports.map(AS).join("")}
    </article>`).join("")}
    ${re("close",e.game.winner?"回到结算":"回到桌面","secondary")}
  </div>`}function CS(e){let t=e.game;if(!t)return Hc("等待开桌",Wg(e),"live");let r=t.gameType,i=e.status==="settled"?"本局结束":(r==="cipher"?"第 "+t.turn+" 回合":"第 "+t.round+" 轮")+" · "+df[t.phase],n=r==="avalon"&&t.selectedIds.length&&["speech","vote","vote_result","mission","mission_result"].includes(t.phase)?"<br>队员　"+ES(e,t.selectedIds):"";return Hc(i,Wg(e)+n,"live")}function Vc({room:e},t){return t?Xg(e,t):""}function Gc({room:e}){let t=e.game,r=e.settings.gameType,i=[];return t?.gameType==="avalon"?Xg(e,0):(t?.gameType==="cipher"?t.events.forEach(n=>i.push(Hc("第 "+n.turn+" 回合",ke(n.text)))):t&&t.voteResults.forEach(n=>i.push(Hc(`第 ${n.round} 轮${n.ballot>1?" · 重投":""} · ${n.tied?"平票重投":Er(e,n.eliminatedId)+" 出局"+(n.eliminatedAlignment?" · "+yr[n.eliminatedAlignment]:"")}`,n.tally.map(a=>Er(e,a.playerId)+"　"+a.count+" 票").join("<br>")))),`<div class="sheet journal ${r}"><h2 id="dialog-title">本局记录</h2><p>${At[r].name} · ${e.players.length} 人在座</p>
    ${CS(e)}${i.reverse().join("")}${re("close",t?.winner?"回到结算":"回到桌面","secondary")}</div>`)}var RS={9:[[50,13.5],[71,18],[90.5,40],[84,70],[62,86],[38,86],[16,70],[9.5,40],[29,18]],10:[[50,13.5],[71,18],[90.5,35],[90.5,65],[71,82],[50,86.5],[29,82],[9.5,65],[9.5,35],[29,18]]},LS={7:[[50,14],[75,18],[90,51],[67,84],[33,84],[10,51],[25,18]],8:[[50,14],[72,17],[90.5,50],[72,83],[50,86],[28,83],[9.5,50],[28,17]]};function pf(e,t,r=!1){let i=r?LS[t]:RS[t];if(i)return i[e];let n=2*Math.PI*e/t;return[50+41*Math.sin(n),50-(r?37:38)*Math.cos(n)]}var ya={chief:"探长",boss:"主谋",loyal:"忠诚",crooked:"变节"},Vi="ABC",IS={chief:"你是忠警首领。让同伴信任你，一起找出主谋。",boss:"你是黑警首领。隐藏身份，找出对面的探长。",officer:"保护探长。查出主谋，让主谋出局。",insider:"保护主谋。找出探长，让探长出局。"};function $c(e,t="spin"){return Po.indexOf(e)<0?"":`<span aria-hidden="true" class="prop-art">${Mr(e,t)}</span>`}function mf(e,t=""){return`<span class="actor actor-avalon" data-art="${e.key}"><img class="figure" draggable="false" alt="${ke(t)}" src="${e.painting}"></span>`}function gf(e){return`<span class="court-seal" aria-hidden="true">
    <img class="personal-seal" draggable="false" alt="" src="${e.seal}">
    <svg viewBox="-60 -60 120 120" fill="none" stroke="currentColor" focusable="false">
      <path d="M-7-48a48.5 48.5 0 0 0-41 41m0 14a48.5 48.5 0 0 0 41 41m14 0a48.5 48.5 0 0 0 41-41m0-14a48.5 48.5 0 0 0-41-41"/>
      <path fill="currentColor" stroke="none" d="M0-59l3 10-3 6-3-6zM0 59l3-10-3-6-3 6zM-55 0l6-2 4 2-4 2zM55 0l-6-2-4 2 4 2z"/>
    </svg>
  </span>`}function Ls(e,t,r=0){if(e==="avalon"){let n=Xl[t.role];return n?`<span class="print" aria-hidden="true">${mf(n)}</span>
      <span class="crest-light" aria-hidden="true">${gf(n)}</span>`:""}if(e==="cipher"&&t.roleKey==="double")return'<span class="actor two-faces" aria-hidden="true">'+Ls("cipher",{roleKey:"chief"})+Ls("cipher",{roleKey:"boss"})+"</span>";if(e!=="cipher")return"";let i=Hi[t.roleKey]?.[0]??0;return`<span class="actor actor-${e}" aria-hidden="true" style="--x:${i%4*100/3}%;--y:${Math.floor(i/4)*100}%"></span>`}function Zg(e){let t=cr(us(2,e));return t.masked?'<span class="actor mask-art'+(t.duo?" duo-art":"")+'" aria-hidden="true" style="--x:'+t.x/(t.duo?1:3)+"%;--y:"+(t.y?100:0)+'%"></span>':""}function ba(e,t,r=!1){return`<span class="file-chip ${e||"unknown"}"><b>${Vi[t]}</b><span>${ya[e]||"未公开"}</span>${e?"<small>"+(r?"明牌":"暗牌")+"</small>":""}</span>`}function Wc(e){return e==="avalon"?"我的身份":e==="undercover"?"我的暗号":"我的档案"}var PS={avalon:["日蚀王庭","圆桌已经集结，你的誓言只属于自己。"],undercover:["假面之夜","记住你的暗号，别让其他人看到。"],cipher:["雾港警署","翻开档案，确认你真正效忠的一方。"]};function DS(e,t,r="reveal"){return`<div class="sheet secret ${t}">
    <div class="minor-heading">${he("lock",15)} 仅你可见</div>
    <button type="button" data-act="${r}" class="sealed card-back" aria-label="轻触卡背翻开">
      <span class="foil"></span>${Wd()}<span class="token">${he({avalon:"shield",undercover:"mask",cipher:"spy"}[t],44)}</span>
      <span class="back-setting">${PS[t][0]}</span>
      <strong id="dialog-title">${e}</strong>
      <small>请避开他人视线</small>
      <span class="back-crown" aria-hidden="true">${he("star",14)}${he("star",22)}${he("star",14)}</span>
    </button>
    ${re(r,he("eye",18)+"翻开查看","primary")}
    <small class="peek-hint">回桌后长按「${e}」速览，松手即藏。</small>
  </div>`}function US(e,t,r){let i=e.room.game.seats.find(s=>s.id===e.me),n=!!e.privateView.actions.lock;return`<div class="file-row">${[...t].map((s,o)=>{let l=e.privateView.files[Number(s)],c=i.face[Number(s)],h=ba(l,o,c);return n?re("sortFile",h,r===o?"lifting":"",!1,`aria-label="交换 ${Vi[o]} ${ya[l]}" data-i="${o}" aria-pressed="${r===o}"`):h}).join("")}</div>
    ${n?"<small>"+(r==null?"可点两张牌互换位置，确认后锁定。":"再点一张牌，与 "+Vi[r]+" 交换。")+"</small>":""}`}function Jr(e,t,r="012",i=null){let{room:n,privateView:a}=e,s=n.settings.gameType,o=n.game;if(!t)return DS(Wc(s),s);let l=n.players.findIndex(u=>u.id===e.me);if(s==="undercover")return`<div class="sheet secret faceup undercover word-card">
    <div class="code-window">
      <span class="confidential">${he("lock",14)}仅你可见</span>
      <span class="code-label">你的暗号</span>
      <h2 id="dialog-title" class="code-word">${ke(a.word)}</h2>
      <span class="code-rule" aria-hidden="true"></span>
    </div>
    <div class="role-copy"><p>描述一个特征，别直接说出暗号。</p><small>你也可能是卧底。</small></div>
    ${re("close",he("lock",18)+"收起，回到桌面","primary")}
  </div>`;let c=s==="avalon",h=s==="cipher",d=a.role,p=c?a.alignment+"阵营":yr[a.alignment]+"阵营",x="";c?x=`<p class="calling">${ke(a.summary)}</p><div class="knowledge">
      <b>${ke(a.knowledgeTitle)}</b>
      ${a.knowledgePlayers.length?`<div class="knows">${a.knowledgePlayers.map(u=>`<span><em>${u.seatNumber}</em> ${ke(u.nickname)}</span>`).join("")}</div>`:""}
      <small>${ke(a.caveat)}</small></div>`:x=`<p>${IS[a.roleKey]||""}</p>${US(e,r,i)}
      ${a.hand.length?`<div class="gear-line">${$c(a.hand[0].id,"icon")}<span><b>${ke(a.hand[0].title)}</b> · ${ke(a.hand[0].effect)}</span></div>`:""}`;let v=a.canAssassinate&&n.settings.earlyAssassin&&["select","speech","vote"].includes(o.phase),m=h&&a.actions.lock,g=c?a.alignment==="邪恶":h&&a.alignment==="crooked";return`<div class="sheet secret faceup ${s} ${g?"enemy":""}">
    <div class="role-window">
      ${vf(s,a,l)}
      <div class="role-overlay" aria-hidden="true"></div><span class="foil"></span>${Wd()}
      <span class="confidential" title="离开窗口或 30 秒无操作时自动收起">${he("lock",14)}仅你可见</span>
      <div class="role-live"><span class="affiliation">${p}</span><h2 id="dialog-title">${ke(d)}</h2></div>
    </div>
    <div class="role-copy">${x}</div>
    ${re(m?"lock":"close",he("lock",18)+(m?"确认底牌，入场":"收起，回到桌面"),"primary")}
    ${v?re("early","提前刺杀","danger"):""}
  </div>`}function vf(e,t,r){let i=vd(e,t,r),n=Ls(e,t,r);return i?`${e==="avalon"?n:`<div class="print">${n}</div>`}
    <div class="figure-display">${Mr(i,"spin",-.32)}</div>
    <div class="face-controls">
      ${re("togglePrint",he("photo",15)+"<span>原画</span>","print-toggle",!1,'aria-label="查看原画" aria-pressed="false"')}</div>`:n}function Yg(e,t,r,i){let n=e==="undercover"?cr(i).model:vd(e,t,r);return`<span class="final-portrait ${e}">${n?Mr(n,"token",-.19):Ls(e,t,r)}</span>`}var jc={inspect:"调查",draw:"领装备",take:"拿枪牌",aim:"确认指向",fire:"开枪",showFile:"公开底牌",gear:"使用装备",withdraw:"撤回开枪",pass:"不干预",vouch:"替人担保",keep:"保留装备"},qc=(e,t)=>ke(e.room.players.find(r=>r.id===t)?.nickname||"桌友"),Gi=(e,t)=>e.room.players.findIndex(r=>r.id===t)+1,jn=(e,t)=>Gi(e,t)+" 号 · "+qc(e,t),_n=(e,t,r="secondary",i="")=>{let n={inspect:"lens",draw:"chest",take:"mark",fire:"mark",vouch:"witness"}[e];return re("move",(n?Mr(n,"icon"):i?he(i,17):"")+(t||jc[e]),r,!1,'data-command="'+e+'"')},Br=(e,t,r="",i="")=>({title:e,detail:t,buttons:r,type:i}),Kg=e=>`<div class="ack">${he("check",16)}${e}</div>`,kS=e=>Math.max(0,Math.ceil((e.until-Date.now())/1e3)),BA=Object.fromEntries(Ss.map(e=>[e.id,e.title]));function NS(e,t,r){if(r.actions.gear)return"使用装备";let i=r.hand[0]?.id;if(i==="coffee"){if(e.nextId)return"已有下一位行动者";if(t===e.actorId)return"等其他人行动时使用"}return i==="taser"?e.actorId!==t?"限自己的行动阶段":e.seats.find(n=>n.id===t)?.markId?"已有枪牌，不能接手":"暂无可接手的枪牌":i==="bag"&&e.phase==="turn"?"需要两位其他在场玩家和一件装备":"暂无合适时机或目标"}function Jg(e,t){let r=t?.actions||{};return{notes:!!t?.notes?.length,gear:!!t?.hand?.length&&!r.keep&&!(e?.duel&&r.gear)&&!r.lock,file:!r.lock}}function Qg(e,t){let{room:r,privateView:i,me:n}=e,a=r.game,s=i.actions,o=t.mode&&s[t.mode];if(!i.alive)return Br("你已出局","留在桌边旁观，阵营获胜时你也能赢。");if(t.mode!=="fire"&&o&&o.some(p=>p.targetId)){let p={bag:"先点装备持有人，再选接收人。",taser:"先选一位持枪牌的玩家，再选新指向。",serum:"点选一人，由该玩家自行选牌公开。",polygraph:"选一位互查对象。结果只记入双方的私人笔记。"},x={inspect:"点选一名玩家，再私下查看一张暗牌。",take:o.some(v=>v.own!=null)?"点选一名玩家，再选自己的底牌公开。":"底牌已全部公开，点选一名玩家。",aim:"点选新目标，确认前保持原指向。",gear:p[i.hand[0]?.id]||i.hand[0]?.effect};return Br(t.mode==="gear"?i.hand[0].title:t.mode==="take"?"枪牌要指向谁？":t.mode==="aim"?"改指哪一位？":jc[t.mode]+" · 点选玩家",x[t.mode],re("cancelMove","取消选择","secondary"),"select-agent")}if(a.phase==="brief")return s.lock?Br("确认你的秘密身份","每人三张底牌，只有你能看到自己的完整档案。",re("private","查看档案","primary")):Br("等待其他人入场","你的档案已收起。",Kg("已就绪"));let l=a.seats.find(p=>p.id===n);if(a.phase==="duel"){let p=a.duel,x=Gi(e,p.from),v=Gi(e,p.to),m=p.to===n?x+" 号向你开枪":p.from===n?"你"+bo(v):ic(x,v);if(s.withdraw)return Br(m,"结算前可撤回，枪牌会归还公池。",_n("withdraw",null,"secondary"));if(!s.pass)return Br(m,"等待其他人表态或倒计时结束。",Kg("已表态"));let g=s.gear?re("equipment","用装备","primary"):"",u=s.vouch?"亮一张暗牌可以救下对方。每人仅能担保一次。":s.gear?"可先用「"+i.hand[0].title+"」，表态后不能再用。":"倒计时结束自动结算。全员表态可提前结算。";return Br(m,u,_n("pass",null,"secondary")+g+(s.vouch?_n("vouch",null,"primary"):""))}if(a.phase==="disclose")return s.showFile?Br("吐真剂 · 轮到你亮牌","自行选择一张暗牌，确认后全桌可见。",_n("showFile","选择公开的牌","primary","eye")):Br("等待"+jn(e,a.keeperId)+"亮牌","选牌公开后，继续当前回合。");if(a.phase==="keep")return s.keep?Br("两件装备只留一件","选好之前，其他行动暂时暂停。",re("equipment","选择保留","primary")):Br("等待"+qc(e,a.keeperId)+"挑选装备","每人只能保留一件。");if(a.phase==="aim")return s.aim?Br("要更换指向吗？","当前指向 "+jn(e,l.markId),_n("aim","更换目标")+re("sameAim","保持指向","primary")):Br("等待"+qc(e,a.actorId)+"确认指向","确认后轮到下一位。");if(a.actorId!==n)return Br(jn(e,a.actorId)+" 行动中",l.markId?"你正指向 "+Gi(e,l.markId)+" 号。":s.gear?"现在可以使用「"+i.hand[0].title+"」。":"");let c=(s.inspect?_n("inspect",null,"primary"):"")+(s.draw?_n("draw"):"")+(s.take?_n("take"):"")+(s.fire?_n("fire",bo(Gi(e,l.markId)),"danger"):""),h=da(a,n).filter(p=>p.incoming),d=a.borrowed?"已用电击器，本回合不能开枪。":h.length?h.map(p=>p.from).join("、")+" 号正指向你。":l.markId?"你正指向 "+Gi(e,l.markId)+" 号，调查或领装备后可以改指。":a.supply?s.inspect?"调查结果仅你可见。":"":"枪牌已领完。";return Br("轮到你行动",d,c)}function e2(e,t){if(e.phase==="duel"){let r=e.duel;return`<span>${r.passed.length} / ${e.seats.filter(i=>!i.out).length-1} 已表态</span><strong class="versus">${ic(Gi(t,r.from),Gi(t,r.to))}</strong>
      <span class="timer" data-until="${r.until}">${t.privateView?.remainingMs==null?kS(r):Math.ceil(t.privateView.remainingMs/1e3)} 秒</span>`}return e.phase==="brief"?`<span>档案确认</span><strong>${e.seats.filter(r=>r.locked).length} / ${e.seats.length}</strong><span>等待入场</span>`:`<span>${e.direction===1?"顺时针":"逆时针"} · 枪牌</span>
    <div class="pool">${Array.from({length:e.capacity},(r,i)=>`<i class="${i<e.supply?"available":""}">${he("focus",17)}</i>`).join("")}</div>
    <span aria-label="公池剩余 ${e.supply} 枚，共 ${e.capacity} 枚">${e.supply} / ${e.capacity}</span>`}function t2(e,t,r){let i=t.seats.find(c=>c.id===e.id);if(i.out)return{out:!0,tag:"出局"};let n=(t.keeperId||t.actorId)===e.id,a=t.phase==="brief"?i.locked?"已就绪":"":t.duel?.to===e.id?"开枪目标":n?t.phase==="keep"?"选装备":t.phase==="disclose"?"选明牌":"行动中":t.nextId===e.id?"下一位":i.wounded?"受伤":"",s=da(t,r.me),o=s.find(c=>c.from===Gi(r,e.id)),l=s.filter(c=>c.to===Gi(r,e.id));return{active:n,tag:a,mark:o?.to||0,incoming:l.map(c=>c.from),wounded:i.wounded,threatened:t.duel?.to===e.id}}function r2(e,t){let r=e.seats.find(n=>n.id===t),i={chief:"探",boss:"主",loyal:"忠",crooked:"变"};return`<span class="strips" aria-label="公开底牌">${r.face.map((n,a)=>`<i class="${n||""}" title="${Vi[a]} ${ya[n]||"未公开"}">${i[n]||Vi[a]}</i>`).join("")}</span>`}function i2(e,t){let r=da(e,t);if(!r.length)return"";let i=r.map((n,a)=>`<span class="route-pair${a===0?" focus-route":""}${n.live?" showdown":e.duel?"":n.mine?" own":n.incoming?" incoming":""}" aria-label="${n.label}">${n.live?"<strong>开枪</strong>":""}<b>${n.from}</b><i>→</i><b>${n.to}</b></span>`).join("");return`<div class="marker-ledger" role="group" aria-label="枪牌指向">${e.duel?"":"<strong>枪牌指向</strong>"}${i}</div>`}var FS=(e,t)=>e.privateView.actions[t]||[],xf=(e,t,r,i,n,a=!1)=>re(e,i,"slot-option"+(n?" chosen":""),a,`data-key="${t}" data-i="${r}" aria-pressed="${n}"`),zS=(e,t,r)=>`<p class="pick-title">${t[0]?.item==="veil"?"选一张自己的普通明牌":"选一张自己的暗牌"}</p><div class="file-row">${e.privateView.files.map((i,n)=>xf("pickFile","own",n,ba(i,n,!!e.room.game.seats.find(a=>a.id===e.me).face[n]),r===n,!t.some(a=>a.own===n))).join("")}</div>`,OS={showFile:"吐真剂生效，请选择一张自己的暗牌公开。",inspect:"查验结果仅你可见，自动存进私人笔记。",draw:"如手中已有装备，抽完后必须二选一。",take:"拿枪牌后先瞄准，下次轮到你才能开枪。",fire:"其他人最多有 24 秒用装备或表态。结算前可以撤回。",vouch:"消耗本局唯一的担保机会，阻止本次开枪。",aim:"确认后本回合结束。",withdraw:"撤回后交回枪牌，本回合结束。"};function Xc(e,t){let{mode:r,player:i,slot:n,own:a}=t,s=r==="gear",o=FS(e,r).filter(E=>!E.targetId||E.targetId===i),l=e.room.players[t.recipient]?.id,c=o.find(E=>(E.slot==null||E.slot===n)&&(E.own==null||E.own===a)&&(!E.recipientId||E.recipientId===l)),h=e.room.players.flatMap((E,w)=>o.some(T=>T.recipientId===E.id)?[{i:w,n:w+1,name:E.nickname}]:[]),d=o[0]?.item==="taser"?"接手后指向谁？":"转交给谁？",p=h.length?`<p class="pick-title">${d}</p>
    <div class="recipient-row">${h.map(E=>xf("pickFile","recipient",E.i,"<b>"+E.n+"</b> <span>"+ke(E.name)+"</span>",t.recipient===E.i)).join("")}</div>`:"",x=i&&e.room.game.seats.find(E=>E.id===i),v=o.some(E=>E.own!=null),m=o.some(E=>E.slot!=null),g=v&&["vouch","draw","take","showFile"].includes(r),u=S0(e.room.game,e.me,r,i),y=u?`<div class="proposed-target"><small>${u.caption} · 确认后生效</small><strong>${u.from} 号　→　${u.to} 号</strong><span>${qc(e,i)}</span></div>`:x?`<div class="suspect-line">${br(e.room.players.find(E=>E.id===i).avatar)}<span>${jn(e,i)}</span></div>`:"",f=s?e.privateView.hand[0].effect:OS[r]||"",_=s?e.privateView.hand[0].title:jc[r],M=m?`<p class="pick-title">点选对方一张暗牌</p>
    <div class="file-row">${x.face.map((E,w)=>{let T=e.privateView.notes.find(A=>A.targetId===i&&A.slot===w),C=T?T.value:E,R=`<span class="file-chip ${C||"unknown"}"><b>${Vi[w]}</b><span>${ya[C]||"未查验"}</span>
        <small>${E?"公开":T?"你查过":"暗牌"}</small></span>`;return xf("pickFile","slot",w,R,w===n,!o.some(A=>A.slot===w))}).join("")}</div>`:"",b=g?"确认后全桌将看见"+(a==null?"你选的底牌":" "+Vi[a]+"「"+ya[e.privateView.files[a]]+"」")+"。":"";return{html:`<div class="sheet action-sheet cipher">
    <div class="minor-heading">${he("lock",15)} 仅你可见</div>
    <h2 id="dialog-title">${_}</h2>${s&&!m&&!v&&!h.length?'<div class="confirm-gear">'+$c(e.privateView.hand[0].id)+"</div>":""}<p>${f}</p>${y}${p}${M}
    ${v?zS(e,o,a):""}
    ${b?`<p class="alert-cost">${he("eye",17)} <span data-cost>${b}</span></p>`:""}
    ${re("commit",u?u.confirm:"确认"+(s?"使用":jc[r]),r==="fire"?"danger":"primary",!c)}
    ${re("cancelMove","取消","secondary")}</div>`,ready:c,plan:u,message:b,recipients:h,routeTitle:d}}function ko(e,t=!1){let r=e.privateView,i=!!r.actions.keep,n=i?"二选一，未保留的装备放回牌库底。":"装备不占一次常规行动。用完即交回牌库。";return`<div class="sheet gear-sheet cipher">
    <div class="minor-heading">${he("case",16)} 仅你可见</div>
    <h2 id="dialog-title">${i?"选择保留一件":"我的装备"}</h2>
    <p>${r.hand.length?n:"手中没有装备。轮到你时，可以选择领装备。"}</p>
    <div class="kit-list ${i?"two":""}">${r.hand.map((a,s)=>`<div class="${t&&s===r.hand.length-1?"just-drawn":""}">
      ${i?`<span class="kit-label">${s?e.room.game.received?"新收到":"新抽到":"原有"}</span>`:""}
      ${$c(a.id)}<h3>${ke(a.title)}</h3><small>${ke(a.when)}</small><p>${ke(a.effect)}</p>
      ${i?re("keep","保留"+a.title,"primary",!1,`data-id="${a.id}"`):re("move",NS(e.room.game,e.me,r),"primary",!r.actions.gear,'data-command="gear"')}
    </div>`).join("")}</div></div>`}function n2(e,t){let i=(e.room.game.seats.find(a=>a.id===t)?.face||[]).map((a,s)=>a||e.privateView.notes.find(o=>o.targetId===t&&o.slot===s)?.value),n=nc(i);return n==="blocked"?"三张已核对 · 确认黑警阵营":n==="clear"?"三张已核对 · 未发现黑警":"线索不足，暂不能确认阵营"}function Zc(e){return`<div class="sheet cipher"><div class="minor-heading">${he("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">查验笔记</h2>
    <p>只保留仍有效的线索。换牌、改签、重排或公开后，旧线索会移除。</p>
    ${e.privateView.notes.map((t,r,i)=>`<div class="record note-row"><div><b>${jn(e,t.targetId)}</b>
      ${i.findIndex(n=>n.targetId===t.targetId)===r?"<small>"+n2(e,t.targetId)+"</small>":""}
      <small>第 ${t.turn} 回合 · ${Vi[t.slot]} 位</small></div>
      <strong class="label-${t.value}">${ya[t.value]}</strong></div>`).join("")||"<p>还没有线索。选「调查」后，点一位玩家。</p>"}
    ${re("close","收好笔记","secondary")}</div>`}function a2(e,t){return`<div class="sheet cipher find"><div class="minor-heading">${he("lock",16)} 已记入私人笔记</div>
    <h2 id="dialog-title">查验结果</h2><p>${jn(e,t.targetId)} 的 ${Vi[t.slot]} 位</p>
    <div class="evidence-card slot-${t.slot}">${ba(t.value,t.slot)}<i class="scan-line" aria-hidden="true"></i></div>
    <p>${n2(e,t.targetId)}。请勿展示屏幕。</p>
    ${re("close","收起情报","primary")}</div>`}function s2(e,t){let r=e.room.game,i=r.seats.find(a=>a.id===t),n=e.privateView.actions.inspect?.some(a=>a.targetId===t);return`<div class="sheet cipher">
    <div class="guest-object suspect">${Mr(cr(e.room.players.find(a=>a.id===t).avatar).model,"spin",-.29)}</div>
    <h2 id="dialog-title">${jn(e,t)}</h2>
    <p>${i.out?"已出局":i.wounded?"首领受伤":"在场"}　·　${i.markId?"枪牌指向 "+jn(e,r.duel?.from===i.id?r.duel.to:i.markId):"没有枪牌"}</p>
    <div class="file-row">${i.face.map((a,s)=>ba(a,s,!!a)).join("")}</div>
    ${i.vouched==null?"":"<p>"+(i.vouched?"已替人担保":"尚未担保")+" · "+(i.protected?"已被担保过":"未被担保")+"</p>"}
    ${n?re("checkSeat","调查该玩家","primary",!1,'data-id="'+t+'"'):re("close","回到桌边","secondary")}</div>`}function o2(){return`<div class="sheet cipher">
    <div class="minor-heading">${he("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">继续选择装备</h2>
    <p>你有两件装备待取舍。避开他人视线，再打开装备箱。</p>
    ${re("equipment",he("case",18)+"挑选装备","primary")}
  </div>`}var HS=(e,t)=>ke(e.players.find(r=>r.id===t)?.nickname||"桌友"),BS=(e,t)=>t.map(r=>Er(e,r)).join("、"),Qr=(e,t,r="primary",i=!1)=>{let n={success:"sunstone",sabotage:"bloodstone",approve:"approve",reject:"reject",team:"quest",vote:"ballot"}[e];return re(e,(n?Mr(n,"icon"):"")+t,r,i)},ur=(e,t,r="",i="")=>({title:e,detail:t,buttons:r,type:i}),_f=e=>`<div class="ack">${he("check",17)} ${e}</div>`;function VS(e,t){let{room:r}=e,i=r.game,n=t.free?Tr.free:t.can?Tr.turn:Er(r,i.currentSpeakerId)+" 发言",a=(t.finish?re("endTalk",he("people",16)+Tr.end,"secondary end-talk",!1,'title="结束全桌讨论，回到你的行动"'):"")+(t.can?Qr("speak",Tr.done):t.undo?Qr("undoSpeech",Tr.undo,"secondary"):"");return ur(n,t.detail,a,"discussion")}var GS=e=>Qr("target","确认刺杀","danger",!e),yn=e=>e.room.players.find(t=>t.id===e.me);function $S({room:e,privateView:t,me:r},i){let n=e.game,a=o=>Er(e,o),s=i.players;if(i.early||n.phase==="assassination")return t.canAssassinate?ur("谁是梅林？",s[0]?"已选 "+a(s[0])+" · "+Tr.again:"点选一位玩家。猜错则好人立即获胜。",(i.early?Qr("cancelEarly","取消","secondary"):"")+GS(s.length),"target"):ur("刺客正在寻找梅林","等待刺杀结果，猜错则好人获胜。");switch(n.phase){case"select":return r===n.captainId?ur("选出 "+n.required+" 名远征队员",s.length?Tr.again:n.forceNext?"本次无需投票，发言后直接出发":"你是队长，也可以选自己。",Qr("team","确认队伍","primary",s.length!==n.required),"team"):ur("队长正在选人",a(n.captainId)+" 要选出 "+n.required+" 名队员");case"vote":{if(t.voted)return ur("等待其他人投票","已投票 "+n.voteSubmittedCount+" / "+e.players.length,_f(Tr.voted));let o=typeof i.approved=="boolean",l=(c,h)=>re(c?"approve":"reject",(i.approved===c?he("check",15):"")+h,"secondary ballot-option"+(i.approved===c?" marked":""),!1,'aria-pressed="'+(i.approved===c)+'"');return ur("同意这支队伍吗？",o?Tr.again:i.ballot==="retry"?Fc.retry:(e.settings.hiddenVote?"匿名投票":"结束后公开票型")+"，"+(Math.floor(e.players.length/2)+1)+" 票同意即通过。",l(!1,"反对")+l(!0,"同意")+re("submitVote",Tr.vote,"primary",!o),"team-ballot")}case"vote_result":return ur(n.lastVote.approved?"提名通过":"提名未通过",`${n.lastVote.approve} 票同意 · ${n.lastVote.reject} 票反对`,"","result");case"mission":{let o=n.threshold===2?"本轮需要两张失败牌才失败。":"一张失败牌即可使任务失败。";return n.selectedIds.includes(r)?ur(t.missionSubmitted?"任务执行中":"秘密选择任务牌",o+"不公开出牌人。",t.missionSubmitted?_f("已提交任务牌"):(t.canFailMission?Qr("sabotage","失败","danger"):"")+Qr("success","成功")):ur("等待任务队员","你不在队伍中。"+o)}case"mission_result":return ur(n.lastMission.success?"任务成功":"任务失败",`失败牌 ${n.lastMission.failCards} 张 · 已成功 ${n.successCount} 次`,"","result")}return ur("正在入席","等待开局")}function WS({room:e,privateView:t,me:r},i){let n=e.game;if(n.phase==="vote"){if(!t.alive)return ur("等待在场玩家投票","你已出局，本轮仅可旁观。");if(t.voted)return ur("等待其他人投票","已投票 "+n.voteSubmittedCount+" / "+n.aliveIds.length,_f(Tr.voted));let s=i.players[0];return ur(n.ballot>1?"平票重投":"投给谁？",s?"已选 "+Er(e,s)+" · "+Tr.again:i.ballot==="retry"?Fc.retry:n.ballot>1?"只能投给 "+n.eligibleVoteIds.filter(o=>o!==r).map(o=>e.players.findIndex(l=>l.id===o)+1).sort((o,l)=>o-l).join("、")+" 号":"点选一名在场玩家，不能投给自己。",Qr("vote",n.ballot>1?Tr.revote:Tr.vote,"primary",!s),"vote")}let a=n.lastVote;return a.tied?ur("最高票并列",BS(e,a.tiedIds)+" 进入重投","","result"):{...ur(a.eliminatedAlignment==="undercover"?"抓到卧底":"未抓到卧底",HS(e,a.eliminatedId)+" 出局，继续下一轮。","","result"),finding:a.eliminatedAlignment==="undercover"?"caught":"miss"}}function jS(e,t,r){let{room:i,me:n}=e,a=i.game,s=!a,o=s?i.capacity:i.players.length,l=a&&i.settings.gameType==="cipher",c=Array.from({length:o},(h,d)=>{let[p,x]=pf(d,o,l),v=`style="left:${p}%;top:${x}%"`,m=i.players[d];if(!m)return re("invite",'<span class="seat-face">'+(d+1)+"</span>空位","seat vacant",!1,v+' aria-label="'+(d+1)+' 号空位，邀请朋友"');let g=l?t2(m,a,e):null,u=m.id===n,y=g?.out||a?.aliveIds&&!a.aliveIds.includes(m.id),f=y&&!l?yr[a?.eliminated?.find(j=>j.playerId===m.id)?.alignment]:"",_=m.id===a?.currentSpeakerId,M=m.id===a?.captainId&&a.phase!=="assassination",b=["vote","team","target"].includes(r.type),S=b&&t.players.includes(m.id),E=l&&t.mode&&e.privateView.actions[t.mode]?.some(j=>j.targetId===m.id),w=a?.selectedIds?.includes(m.id)&&a.phase!=="select"&&!t.early&&a.phase!=="assassination",T=a?.phase==="vote"&&a.ballot>1&&a.eligibleVoteIds?.includes(m.id),C=r.type==="team"&&!S&&t.players.length>=a.required,R=l?!t.mode||E:r.type==="team"||r.type==="vote"&&!u&&a.eligibleVoteIds.includes(m.id)||r.type==="target"&&!u,A=l?g.tag:s?m.isHost?"房主":m.ready?"已准备":"未准备":y?f||"已出局":M?"队长":_?"发言中":T?"候选":"",L=!s&&!l&&!b&&!R,U=l?(g.mark?" · 指向"+g.mark+"号":"")+(g.incoming?.length?" · 被"+g.incoming.join("、")+"号指向":""):"",P=d+1+"号 "+ke(m.nickname)+U+(u?"（我）":"")+(A?" · "+A:"")+(f?" · 已出局":"")+(w?" · 队员":""),z=s&&yn(e).isHost&&m.bot,I='<i data-piece="'+cr(m.avatar).model+'"></i>',O=`<span class="seat-status">
        ${A?`<span class="seat-tag">${A}</span>`:""}
        ${S||w?'<span class="seat-mark" aria-hidden="true">'+he(S?"check":"people",14)+"</span>":""}
        ${g?.wounded&&A!=="受伤"?'<span class="wound" aria-label="受伤">伤</span>':""}
        ${z?'<span class="remove-mark">'+he("close",14)+"</span>":""}
      </span>
      <span class="seat-face">${I}</span>
      ${l?r2(a,m.id):""}
      <span class="seat-caption"><span class="seat-number" aria-hidden="true">${d+1}</span><b>${ke(m.nickname)}</b>${u?"<em>我</em>":""}</span>`,V=`seat ${g?.mark?"holder":""} ${R&&b?"selectable":""} ${g?.active?"acting":""} ${g?.incoming?.length?"has-incoming":""} ${g?.threatened?"threatened":""} ${E?"eligible":""} ${S||w?"picked":""} ${y?"out":""} ${_?"speaking":""} ${u?"mine":""} ${T?"candidate":""}`;return R||z||L?re(z?"removeBot":L?"guestInfo":"seat",O,V,C,v+` data-id="${m.id}"${b?' aria-pressed="'+S+'"':""} aria-label="${z?"移除":L?"查看棋子 ":l&&!t.mode?"查看":S?"取消选择":C?"队员已选满，":"选择"}${P}"`):`<div class="${V}" ${v} title="${P}${m.bot?" · 虚拟桌友":""}">${O}</div>`});return`<div class="scene-keys" data-board="${i.settings.gameType}" aria-label="玩家座位">${c.join("")}</div>`}function qS(e){let{room:t}=e,r=yn(e),n=(t.settings.undercoverCount===2?7:At[t.settings.gameType].min)-t.players.length,a=t.players.filter(s=>!s.ready).length;return r.isHost?ur(n>0?"还差 "+n+" 人可以开局":a?"还差 "+a+" 人准备":"全员就绪",t.settings.undercoverCount===2&&n>0?"双卧底至少需要 7 人。可以添加虚拟桌友。":t.players.some(s=>s.bot)?"点带 × 的名牌移除虚拟桌友。":t.players.length<t.capacity?"分享房间号，或添加虚拟桌友。":"",(t.players.length<t.capacity?Qr("addBot",he("plus",17)+"虚拟桌友","secondary"):"")+Qr("start","开始对局","primary",n>0||!!a)):ur("等待房主开局",r.ready?"已准备。":"准备好后请点「准备」。",Qr("ready",r.ready?"取消准备":"准备",r.ready?"secondary":"primary"))}function No(e,t){if(e.room.status==="waiting")return qS(e);if(e.room.game?.phase==="vote"&&!e.privateView?.voted&&["sending","checking"].includes(t.ballot)){let i=e.room.game;return ur(Fc[t.ballot],"已投票 "+i.voteSubmittedCount+" / "+(i.aliveIds?.length||e.room.players.length),"","submitting")}let r=Rs(e);return r?VS(e,r):{avalon:$S,undercover:WS,cipher:Qg}[e.room.settings.gameType](e,t)}function l2(e,t,r=null){if(r)return`<section class="stage final-moment">
    ${ff(e.room.game)}<div class="board-inner"></div>
    <div class="directive reveal"><div class="instruction" aria-live="polite"><h2 class="finding ${r.finding}">${r.title}</h2>
    <p>${ke(r.detail)} · ${Yc(e).winner}</p></div>
    <div class="actions">${re("results",r.label,"primary")}</div></div>
  </section>`;if(e.room.status==="settled")return KS(e);let{room:i}=e,n=i.game,a=i.settings.gameType,s=!n,o=No(e,t),l=`<div class="invite"><small>${a==="cipher"?"房间号":i.settings.speechMode==="free"?"自由发言":i.settings.speechMode==="ordered"?"依次发言":"房间号"}</small>${re("copy",e.code+he("copy",18),"room-code",!1,'aria-label="复制房间号 '+e.code+'"')}${i.players.length<i.capacity?re("invite","邀请","invite-friends"):""}</div>`,c=i.players.find(x=>x.disconnected&&!x.bot&&x.id!==e.me&&(yn(e).isHost||x.isHost)),h=c?re("replacePrompt",ke(c.nickname)+" 已离线 · "+(s?"移出座位":"交给虚拟桌友")+he("right",14),"absent",!1,'data-id="'+c.id+'"'):"",d=a==="cipher"&&n?.events?.at(-1),p=a==="cipher"&&n?i2(n,e.me):"";return`<section class="stage ${n?"":"waiting"} ${n?.phase==="duel"?"showdown":""} ${o.buttons&&!o.buttons.startsWith("<div")?"new-turn":""}">
    ${h}
    ${n?ff(n):l}${n?.duel?'<div class="scene-clock">'+e2(n,e)+"</div>":""}${n?.duel?'<div class="deadline-line" aria-hidden="true"></div>':""}
    <div class="board-inner">${jS(e,t,o)}</div>
    ${p||(d?`<button class="radio-log" data-act="log">${he("history",15)} <span>${ke(d.text)}</span> ${he("right",14)}</button>`:"")}
    <div class="directive ${o.type==="result"?"reveal":""}">
      <div class="instruction" aria-live="polite"><h2${o.finding?' class="finding '+o.finding+'"':""}>${o.title}</h2>${t.early?"":qg(i,o.type==="team"?t.players:null)}<p>${o.detail}</p></div>
      <div class="actions">${o.buttons||'<div class="pending"><i></i><i></i><i></i></div>'}</div>
    </div>
  </section>`}function c2(e,t){let r=e.room.settings.gameType,i=At[r],n=(a,s,o)=>re(a,he(s,18)+"<span>"+o+"</span>","tool labeled",!1,'aria-label="'+o+'" title="'+o+'"');return`<div class="parlor scene-room ${r}">
    <div class="world-stage" aria-hidden="true"></div>
    <header class="table-bar"><div>${xa("exit","back","离开房间")}<h1>${i.name}</h1>
      <span class="table-id">${re("copy",he("ticket",17)+e.code,"inline",!1,'title="复制房间号"')}</span></div>
      <nav>${re("camera",he("cube",18),"tool scene-camera",!1,'aria-label="固定视角" title="固定视角" aria-pressed="false"')}${Uc(t)}${r==="cipher"&&e.room.status==="playing"?n("notes","dossier","查验笔记"):""}${n("rules","book","玩法说明")}${n("log","history","本局记录")}${re("discussion",he("chat"),"tool mobile-chat",!1,'aria-label="查看聊天"')}</nav>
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
  </div>`}function XS(e,t){let r=e.room.players.find(i=>i.id===t.playerId);return r?`<div class="message">${br(r.avatar)}<div><small><em>${e.room.players.indexOf(r)+1}</em> ${ke(r.nickname)}${r.id===e.me?" · 我":r.bot?" · 虚拟桌友":""}</small><p>${ke(t.text)}</p></div></div>`:""}function u2(e,t,r,i){let{messages:n,room:{players:a}}=e,s=n.at(-1),o=s?.id||0,l=s?a.map(x=>x.id+(x.bot?"*":"")).join("/"):"";if(t.lastMessage===o&&t.roster===l)return;let c=o>(t.lastMessage||0),h=t.scrollHeight-t.scrollTop-t.clientHeight<65,d=t.scrollTop;t.innerHTML=s?n.map(x=>XS(e,x)).join(""):'<div class="silence">'+he("chat",30)+"<p>这里还很安静</p><small>消息仅本桌可见。</small></div>",t.scrollTop=h||c&&s.playerId===e.me?t.scrollHeight:d;let p=a.find(x=>x.id===s?.playerId);r.innerHTML=he("chat",17)+"<span>"+(p?a.indexOf(p)+1+" 号 "+ke(p.nickname)+"　"+ke(s.text):"同桌聊天")+"</span>"+he("right",16),t.lastMessage!==o&&r.classList.toggle("unread",c&&s.playerId!==e.me&&!i),t.lastMessage=o,t.roster=l}function Yc(e){let t=e.room.game,r=t.gameType==="avalon"?t.missionResults.map(i=>i.success?"win":"loss"):[];return{winner:yr[t.winner]+"胜利",trace:r,score:t.gameType==="avalon"?`任务 ${t.successCount} 成 ${t.failCount} 败`:t.gameType==="cipher"?`共 ${t.turn} 回合`:`共 ${t.round} 轮`}}function ZS(e){return e.wordReveal?(e.lastVote?.eliminatedAlignment==="undercover"?"抓到卧底 · ":e.lastVote?.eliminatedAlignment==="civilian"?"未抓到卧底 · ":"")+"平民词「"+e.wordReveal.civilianWord+"」　卧底词「"+e.wordReveal.undercoverWord+"」":e.gameType!=="avalon"?e.winReason:e.failCount>=3?"三次远征失败，邪恶阵营获胜。":e.assassinationEarly?e.winner==="evil"?"刺客提前认出梅林，邪恶阵营获胜。":"刺客提前出手猜错了人，好人阵营获胜。":e.successCount>=3?e.winner==="evil"?"三次远征成功，刺客最终认出梅林，邪恶阵营翻盘。":"三次远征成功，刺客没能认出梅林。":e.winReason}function YS(e){if(!yn(e).isHost)return"<small>等待房主开始下一局</small>";let t=e.room.players.length,r=e.room.settings.gameType,i=Object.entries(At).filter(([s])=>s!==r).map(([,s])=>s);if(i.some(s=>t>=s.min&&t<=s.max))return re("switch",he("shuffle",16)+"换个游戏","inline");let n=Math.min(...i.map(s=>s.min)),a=Math.max(...i.map(s=>s.max));return'<small class="switch-limit">'+(t<n?"其他游戏至少需要 "+n+" 人。":"其他游戏最多支持 "+a+" 人。")+"可返回大厅调整人数。</small>"}function KS(e){let t=e.room.game,{winner:r,score:i}=Yc(e),n=t.roleReveals.find(o=>o.playerId===e.me),a=n?(n.alignment===t.winner?"你赢了":"本局落败")+" · "+(n.role||yr[n.alignment]):"",s=ZS(t);return`<section class="finish">
    <div class="laurels">
      <div class="verdict"><span class="genre">${i}</span><h2>${r}</h2><span class="personal">${ke(a)}</span></div>
    </div>
    <div class="epilogue"><p>${ke(s)}</p></div>
    ${Bc(t)}
    <small class="cast-tip">${t.gameType==="undercover"?"点玩家":"点角色"}查看回顾 ${he("right",14)}</small>
    <div class="cast" data-total="${t.roleReveals.length}">${t.roleReveals.map((o,l)=>{let c=e.room.players.find(p=>p.id===o.playerId),h=o.alignment===t.winner?'<i class="medal" aria-label="获胜">'+he("crown",14)+"</i>":"",d=c.id===e.me?"我":ke(c.nickname);return re("curtain",Yg(t.gameType,o,l,c.avatar)+h+"<b>"+d+"</b><small>"+ke(o.role||yr[o.alignment])+"</small>","cast-seat "+(o.alignment===t.winner?"won":"")+(c.id===e.me?" human":""),!1,`data-i="${l}" style="--rank:${l}" aria-label="查看${l+1}号 ${ke(c.nickname)} ${ke(o.role||yr[o.alignment])} ${h?"获胜 ":""}的个人回顾"`)}).join("")}</div>
    <div class="actions">${Qr("home","返回大厅","secondary")}${yn(e).isHost?Qr("rematch",he("replay",17)+"再来一局"):""}</div>
    ${YS(e)}
  </section>`}function h2(e,t){let r=e.room.game,i=e.room.players.findIndex(o=>o.id===t);if(i<0||!r||e.room.status!=="playing")return"";let n=e.room.players[i],a=[];if(e.room.settings.gameType==="avalon")r.captainId===t&&a.push("本轮队长"),r.selectedIds?.includes(t)&&a.push("本轮队员");else if(r.currentSpeakerId===t&&a.push("发言中"),r.aliveIds&&!r.aliveIds.includes(t)){let o=r.eliminated?.find(l=>l.playerId===t);a.push(o?"第 "+o.round+" 轮出局 · "+yr[o.alignment]:"已出局")}a.length||a.push("在场");let s=e.messages.filter(o=>o.playerId===t).at(-1);return`<div class="sheet public-guest ${e.room.settings.gameType}">
    <div class="minor-heading">${he("people",15)} 公开棋子 · ${i+1} 号</div>
    <div class="guest-object">${Mr(cr(n.avatar).model,"spin",-.33)}</div>
    <h2 id="dialog-title">${ke(n.nickname)}</h2>
    <p>${a.join(" · ")}${n.bot?" · 虚拟桌友":""}</p>
    ${s?`<blockquote>“${ke(s.text)}”</blockquote>`:""}
    ${re("close","回到桌面","secondary")}</div>`}var ft,Is=!0,bn="lobby",Ma,d2=!1,p2={lobby:[293.66,440,587.33],avalon:[196,293.66,392,493.88,587.33],undercover:[220,329.63,440,523.25,659.26],cipher:[164.81,246.94,329.63,392,493.88]},f2={select:[1,2],open:[0,1,2],phase:[1,3],duel:[2,0,2,0],done:[0,1,2,3,4],send:[3],cancel:[2,0],crest:[1,3,4],dim:[1,0],rescue:[4,2,3]};function Mn(e,t,r,i,n,a="sine",s=.009){let o=ft.createOscillator(),l=ft.createGain();o.type=a,o.frequency.setValueAtTime(e,t),l.gain.setValueAtTime(1e-5,t),l.gain.exponentialRampToValueAtTime(i,t+s),l.gain.exponentialRampToValueAtTime(1e-5,t+r),o.connect(l).connect(n),o.start(t),o.stop(t+r+.05)}var Kc;function JS(e){if(!ft||!["open","select","duel","done","rescue","crest","dim"].includes(e))return;if(!Kc){Kc=ft.createBuffer(1,Math.ceil(ft.sampleRate*.32),ft.sampleRate);let o=Kc.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1}let t=e==="open",r=ft.createBufferSource(),i=ft.createBiquadFilter(),n=ft.createGain(),a=ft.currentTime;r.buffer=Kc,i.type="bandpass",i.Q.value=.84,i.frequency.setValueAtTime(t?730:1680,a),i.frequency.exponentialRampToValueAtTime(t?4200:320,a+(t?.14:.06)),n.gain.setValueAtTime(1e-4,a),n.gain.exponentialRampToValueAtTime(t?.035:.018,a+(t?.055:.006)),n.gain.exponentialRampToValueAtTime(1e-4,a+(t?.25:.115)),r.connect(i).connect(n).connect(ft.destination),r.start(a),r.stop(a+.31);let s=e==="dim"?.79:e==="duel"?.65:1;Mn(340*s,a+.025,.12,.014,ft.destination,"triangle",.002),Mn(207*s,a+.05,.16,.019,ft.destination,"sine",.002)}function yf(){if(!Ma)return;let{bus:e,room:t,loop:r,clock:i}=Ma;Ma=null,clearInterval(i);let n=ft.currentTime;e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(1e-5,n,.055),t.stop(n+.24),r.stop(n+.24),setTimeout(()=>e.disconnect(),500)}function QS(){if(!ft||Is||document.hidden||Ma||bn==="lobby")return;let e=ft.createGain(),t=ft.currentTime;e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(.6,t+1),e.connect(ft.destination);let r=p2[bn],i=ft.createBuffer(1,2*ft.sampleRate,ft.sampleRate),n=i.getChannelData(0),a=0;for(let d=0;d<n.length;d++)a=.985*a+.015*(Math.random()*2-1),n[d]=(bn==="cipher"?a+.13*(Math.random()-.5):a)*.085;let s=ft.createBufferSource();s.buffer=i,s.loop=!0,s.connect(e),s.start();let o=ft.createOscillator(),l=ft.createGain();o.frequency.value=r[0]/2,l.gain.value=.011,o.connect(l).connect(e),o.start();let c=0;function h(){let d=ft.currentTime,p=r[[0,1,3,1,2,4][c++%6]];Mn(p,d,5,.013,e,"sine",1),Mn(p*1.5,d+.18,4,.008,e,"sine",.6),bn==="undercover"&&Mn(p*2,d+1.1,2.8,.009,e,"sine",.18)}h(),Ma={room:s,loop:o,bus:e,clock:setInterval(h,4800)}}function Jc(){if(!(Is||document.hidden))try{if(!ft&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;ft||=new AudioContext,ft.state==="suspended"&&ft.resume().catch(()=>{}),QS()}catch{}}function bf(e){Is=!e,d2||(d2=!0,document.addEventListener("visibilitychange",()=>{document.hidden?(yf(),ft?.suspend().catch(()=>{})):ft&&Jc()}),document.addEventListener("pointerdown",()=>{(!ft||ft.state==="suspended")&&Jc()},{passive:!0})),Is&&(yf(),ft?.suspend().catch(()=>{}))}function Fo(e){bn!==e&&yf(),bn=e,document.body.dataset.world=e,ft&&Jc()}function m2(){if(!ft||Is||document.hidden||bn!=="cipher"||!Ma)return;let e=ft.currentTime;for(let t of[48,63,81,104])Mn(t,e+Math.random()*.09,1.46,.043,Ma.bus,"sine",.09)}function Nt(e="select"){if(Is||document.hidden||(Jc(),!ft))return;let t=p2[bn],r=ft.currentTime;if(e==="step"||e==="land"){let i=e==="step";Mn(t[i?0:2]*1.2,r,i?.18:.32,i?.03:.015,ft.destination,"sine");return}JS(e);for(let[i,n]of(f2[e]||f2.select).entries()){let a=t[n%t.length]*(e==="duel"?.5:1.4),s=r+i*(e==="done"?.105:.063);Mn(a,s,.58,.035,ft.destination,bn==="avalon"?"triangle":"sine"),Mn(a*2,s,.23,.006,ft.destination)}}function g2(e){let t=e.getContext("2d"),r=matchMedia("(prefers-reduced-motion: reduce)"),i=Tc(),n,a=[],s=0,o=0;function l(){e.width=innerWidth,e.height=innerHeight,n=Array.from({length:Math.min(80,Math.ceil(innerWidth/17))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,t:Math.random()*8,v:Math.random()+.3})),d()}function c(p){if(s=0,document.hidden||r.matches||(s=requestAnimationFrame(c),o&&p-o<(a.length?24:40)))return;let x=Math.min(o?(p-o)/1e3:.016,.12),v=i.advance(p);o=p,t.clearRect(0,0,innerWidth,innerHeight);let m=document.body.dataset.world,g=m==="cipher";t.fillStyle=m==="undercover"?"#93ffef":m==="avalon"?"#ffbb55":"#ffda87";for(let u of n){if(g){if(u.y+=x*200*u.v,u.y>innerHeight&&(u.y-=innerHeight),u.y>=.54*innerHeight)continue;t.globalAlpha=(.07+.05*u.v)*Ti(Math.min(u.y,.54*innerHeight-u.y),30),t.fillRect(u.x,u.y,.8,8*u.v);continue}u.y-=x*u.v*(m==="avalon"?15:8),u.x+=x*Math.sin(v*6e-4+u.t)*7,u.y<0&&(u.y+=innerHeight),t.globalAlpha=(.21+.18*Math.sin(u.t+v*.001*u.v))*Ti(Math.min(u.y,innerHeight-u.y),27),t.fillRect(u.x,u.y,1.3*u.v,(m==="avalon"?2.2:1.3)*u.v)}a=a.filter(u=>u.life>0);for(let u of a)u.x+=u.vx*x,u.y+=u.vy*x,u.vy+=250*x,u.life-=x,t.globalAlpha=Math.max(0,u.life),t.fillStyle=u.color,t.fillRect(u.x,u.y,u.r,u.r)}function h(){document.hidden||r.matches||s||(s=requestAnimationFrame(c))}function d(){cancelAnimationFrame(s),s=o=0,i.pause(),a=[],t.clearRect(0,0,innerWidth,innerHeight),h()}return document.addEventListener("pointerdown",h,{passive:!0}),document.addEventListener("keydown",h),window.addEventListener("focus",h),window.addEventListener("resize",l),document.addEventListener("visibilitychange",d),r.addEventListener?.("change",d),l(),(p,x,v=16)=>{if(!(document.hidden||r.matches)){h(),a.length>144&&(a=a.slice(-144));for(let m=0;m<v;m++){let g=Math.random()*2*Math.PI,u=(30+Math.random()*110)*(v>30?2:1);a.push({x:p,y:x,vx:Math.cos(g)*u,vy:Math.sin(g)*u-80,life:.5+Math.random()*.45,r:1+Math.random()*2.5,color:["#ffe7a6","#d7f4dc","#eba759"][m%3]})}}}}var Mf=[["勒索信","Blackmail","换牌","选自己以外的两名在场玩家，各取一张底牌对调，保留原有的明暗状态。重新判断阵营，集齐两张首领牌者立即独赢。"],["咖啡","Coffee","顺序","在别人的回合使用。该回合结束后由你接手，再从你这里按当前方向继续。"],["除颤器","Defibrillator","救援","让已经出局的普通角色重返桌面。首领出局时对局已结束。"],["证物袋","Evidence Bag","转交","选一张别人手中的装备，交给另一位桌友，不能交给自己。超出上限时由接收人先弃到上限，不能先用一张来免弃。"],["闪光弹","Flashbang","洗牌","选一位玩家，由这位玩家混排自己的三张底牌并重新摆放。旧位置的查验笔记不再可靠。"],["警犬组","K-9 Unit","枪牌","让一个持有枪牌的席位交回该标记。"],["金属探测器","Metal Detector","调查","按顺序分别调查每个持有枪牌的席位，各查一张暗牌。"],["栽赃证据","Planted Evidence","变节","指定一人，也可以选自己。此人所有普通底牌的阵营反向解读，持续至终局，首领牌不变。"],["测谎仪","Polygraph","调查","你先逐张私查对方的全部暗牌，然后对方同样查看你的全部暗牌。"],["审查报告","Report Audit","公开","每个还有暗牌的玩家各自选一张公开。此牌见于第一、二版。"],["禁制令","Restraining Order","开枪","有人开枪时使用。持枪者必须改指另一名合法目标，并继续执行开枪行动。只剩两人时无法改指。"],["烟雾弹","Smoke Grenade","顺序","反转之后的轮转方向。"],["监控摄像机","Surveillance Camera","调查","有人完成调查时立即使用，公开刚被查过的那张底牌。"],["电击器","Taser","枪牌","限自己回合且没有枪牌时。把别人的枪牌移到自己面前，本回合不能开枪。"],["吐真剂","Truth Serum","公开","指定一位玩家，由那位玩家自己选一张暗牌公开。"],["窃听器","Wiretap","调查","选两名不同玩家，各自查验一张暗牌，结果只有你知道。"]],x2=[["逸马 · 2016 中文玩法","https://gameurlife.pixnet.net/blog/posts/10326772276"],["2Plus · 中文版配件","https://2plus.com.tw/product/q096-good-cop-bad-cop/"],["发行方 · 逐牌检索","https://pullthepingames.com/CardSearch?Game=GoodCopBadCop"],["设计者 · 版本差异","https://forum.boardgamearena.com/viewtopic.php?p=145544"]];function _2(e){return"https://pullthepingames.com/CardSearch/ComponentDetails?id=GoodCopBadCop_"+e.replace(/[^A-Za-z0-9]/g,"")}var Sf={"Report Audit":"第三、四版基础套牌没有这张装备。","Surveillance Camera":"第四版变为持续回查。这里按早期版本，只公开这一次调查的牌。","Truth Serum":"第四版改为由出牌者挑选具体牌位。早期版由被指定的玩家选牌。"},ew=["勒索 交換 換牌","咖啡 順序 插隊","心臟除顫器 心脏除颤器 復活 复活","證物袋 移交 轉交","閃光彈 混洗","警犬 警犬隊 警犬組 收槍","金屬探測器 調查","栽贓證據 倒戈 變節","測謊儀 調查","審查報告 審核報告 公開","禁制令 轉向","煙霧彈 反轉 換方向","監視器 監控攝像機 监视器 監控鏡頭 攝影機 监控摄像头 調查 公開","電擊器 電擊槍 轉移","吐真劑 自白劑 自白剂 公開","竊聽器 調查"],v2=e=>e.normalize("NFKC").toLowerCase().replace(/[\s·-]/g,"");function y2(e){let t=v2(e);return Mf.filter((r,i)=>v2([...r,ew[i]].join(" ")).includes(t))}function wf(e){return{turn:1,actor:0,direction:1,coffee:null,count:e,players:Array.from({length:e},(t,r)=>({name:r+1+" 号",status:"active",to:null,up:[!1,!1,!1]}))}}var Qc=e=>Math.ceil(e.count/2)-e.players.filter(t=>t.to!==null).length,ei=e=>e?.status!=="out";function M2(e,t,r,i){let n=JSON.parse(JSON.stringify(e)),a=n.players[r];if(!a)return e;let s=Number(i);switch(t){case"name":if(!String(i).trim())return e;a.name=Array.from(String(i).trim()).slice(0,10).join("");break;case"face":if(![0,1,2].includes(s))return e;a.up[s]=!a.up[s];break;case"to":if(s===-1)a.to=null;else if(ei(a)&&n.players[s]&&ei(n.players[s])&&s!==r&&(Qc(n)>0||a.to!==null))a.to=s;else return e;break;case"state":if(!["out","hurt","active"].includes(i))return e;a.status=i,ei(a)&&!ei(n.players[n.actor])&&(n.actor=r),ei(a)||(n.coffee===r&&(n.coffee=null),a.to=null,n.players.forEach(o=>{o.to===r&&(o.to=null)}),n.actor===r&&(n.actor=b2(n),n.coffee=null));break;case"reverse":n.direction*=-1;break;case"coffee":if(!ei(a)||r===n.actor)return e;n.coffee=n.coffee===r?null:r;break;case"give":if(!ei(a))return e;n.actor=r,n.coffee=null;break;case"next":n.actor=b2(n),n.coffee=null,n.turn++;break;default:return e}return n}function b2(e){if(e.coffee!=null&&ei(e.players[e.coffee]))return e.coffee;for(let t=1;t<=e.count;t++){let r=(e.actor+e.direction*t+e.count)%e.count;if(ei(e.players[r]))return r}return e.actor}function Tf(e,t){let r=e.players[e.actor];return`<div class="parlor cipher manual">
    <header class="table-bar"><div>${xa("exitManual","back","返回开桌")}<h1>无间风云</h1><span class="physical-tag">实体桌</span></div>
      <nav>${re("library",he("book",17)+"装备速查","inline")}</nav></header>
    <main class="surface-cloth">
      <div class="manual-info"><strong>第 ${e.turn} 回合</strong><span>枪牌余 ${Qc(e)} / ${Math.ceil(e.count/2)}</span>
        ${re("pf-reverse",he("replay",16)+(e.direction===1?"顺时针":"逆时针"),"inline")}</div>
      <h2>${ei(r)?"轮到 "+ke(r.name):"等待调整座位"}</h2>
      <p>${e.coffee!=null?"咖啡 · 下一位 "+ke(e.players[e.coffee].name):"用实体牌发牌，点座位记录公开信息。"}</p>
      <div class="manual-cast">${e.players.map((i,n)=>re("pf-edit",`
        <span class="manual-avatar">${Mr("guest"+n,"seat",-.15,i.status==="out"?"quiet":e.actor===n?"signal":"idle")}${i.name===n+1+" 号"?"":"<i>"+(n+1)+"</i>"}</span><b>${ke(i.name)}</b><span class="strips">${i.up.map((a,s)=>`<i class="${a?"open":""}">${a?"明":"ABC"[s]}</i>`).join("")}</span>
        <small>${i.status==="out"?"出局":i.status==="hurt"?"受伤":"在场"}${i.to!==null?" · → "+(i.to+1)+" 号":""}</small>`,"manual-seat "+(n===e.actor?"current ":"")+(i.status==="out"?"out":""),!1,`data-i="${n}"`)).join("")}
      </div>
      <div class="actions">${re("pf-undo",he("back",16)+"撤销","secondary",!t)}
        ${re("pf-next","下一位"+he("arrow",17),"primary",!e.players.some(ei))}</div>
      ${re("pf-reset","重新摆桌","inline")}
    </main></div>`}function Ef(e,t){let r=e.players[t];return`<div class="sheet cipher">
    <div class="minor-heading">实体桌 · ${t+1} 号位</div><h2 id="dialog-title">公开标记</h2>
    <form id="seat-name"><input class="field" name="nickname" value="${ke(r.name)}" maxlength="10" aria-label="席位称呼" required><button type="submit" class="secondary">改名</button></form>
    <p class="row-title">状态</p><div class="manual-row">${["在场","受伤","出局"].map((i,n)=>{let a=["active","hurt","out"][n];return re("pf-state",i,r.status===a?"chosen":"",!1,`data-value="${a}" aria-pressed="${r.status===a}"`)}).join("")}</div>
    <p class="row-title">已公开的底牌</p><div class="manual-row">${r.up.map((i,n)=>re("pf-face","ABC"[n]+(i?" · 明":" · 暗"),i?"chosen":"",!1,`data-value="${n}" aria-pressed="${i}"`)).join("")}</div>
    ${ei(r)?`<p class="row-title">枪牌指向 · 剩余 ${Qc(e)}</p><div class="manual-row">${e.players.map((i,n)=>n===t||!ei(i)?"":re("pf-to",ke(i.name),r.to===n?"chosen":"",r.to===null&&!Qc(e),`data-value="${n}" aria-pressed="${r.to===n}"`)).join("")}${r.to!=null?re("pf-to","归还","",!1,'data-value="-1"'):""}</div>
    ${e.actor!==t?re("pf-coffee",e.coffee===t?"取消咖啡标记":"咖啡 · 下回合接手","secondary"):""}
    ${re("pf-give","设为当前行动者","secondary",e.actor===t)}`:""}
    ${re("close","完成","primary")}</div>`}function S2(){return`<div class="sheet library cipher">
    <div class="minor-heading">Good Cop Bad Cop · 实体桌参考</div>
    <h2 id="dialog-title">装备速查</h2>
    <p>早期基础版 16 张，按手中卡面和人数标识使用。雾港联机也有 16 种，牌表和时机不同。</p>
    <div class="catalog-filter"><input id="find-item" class="field" type="search" placeholder="搜牌名、用途或效果" autocomplete="off" aria-label="搜索实体装备">
    <div class="lookup-meta"><span>点牌名看用法</span><output id="match-count" for="find-item">16 / 16</output></div></div>
    <div class="equipment-index">${Mf.map(([e,t,r,i])=>`
      <details data-item="${ke(t)}"><summary><strong>${e}</strong><small>${t}</small><span>${r}</span>${he("down",15)}</summary>
        <p>${i}</p>
        ${Sf[t]?'<p class="edition-note">'+Sf[t]+"</p>":""}
        <a class="issuer" href="${_2(t)}" target="_blank" rel="noreferrer noopener">查阅发行方说明 ${he("right",14)}</a></details>`).join("")}
      <p class="no-hits" hidden>基础清单未找到匹配项，请核对版本或尝试英文名。</p>
    </div>
    <footer>资料来源 ${x2.map(([e,t])=>`<a href="${t}" target="_blank" rel="noreferrer noopener">${e}</a>`).join("")}</footer></div>`}function w2({canOpen:e,reveal:t,conceal:r,target:i=document,windowTarget:n=window}){let a=null,s=null,o=l=>{if(!a||l?.pointerId!=null&&a.pointer!==l.pointerId)return;let c=a;a=null,clearTimeout(c.delay),c.button.classList.remove("peeking"),c.open&&(s=c.button,r())};i.addEventListener("pointerdown",l=>{if(s=null,a){o();return}let c=l.target.closest("button.private-action");if(!c||!l.isPrimary||l.button!==0||c.disabled)return;let h=e();if(!h)return;let d={button:c,deal:h,pointer:l.pointerId,x:l.clientX,y:l.clientY,open:!1};a=d,c.classList.add("peeking"),d.delay=setTimeout(()=>{if(a!==d||!c.isConnected||e()!==h)return o();d.open=!0,t()},420)},!0),i.addEventListener("pointermove",l=>{a?.pointer===l.pointerId&&!a.open&&Math.hypot(l.clientX-a.x,l.clientY-a.y)>9&&o()},{capture:!0,passive:!0});for(let l of["pointerup","pointercancel"])i.addEventListener(l,o,!0);return i.addEventListener("visibilitychange",()=>{i.hidden&&o()}),n.addEventListener("pagehide",()=>o()),n.addEventListener("blur",()=>o()),i.documentElement.addEventListener("pointerleave",o),i.addEventListener("contextmenu",l=>{(a||l.target.closest("button.private-action"))&&l.preventDefault()}),i.addEventListener("click",l=>{s&&l.detail!==0&&(l.preventDefault(),l.stopImmediatePropagation()),s=null},!0),o}function T2({hide:e,hasDraft:t=()=>!1,timeout:r=3e4,target:i=document,win:n=window,channelFactory:a=s=>new BroadcastChannel(s)}){let s,o=!1,l=0,c=0,h=()=>{!o&&!t()||(d(),e())};function d(){o=!1,clearTimeout(l),l=0}function p(){clearTimeout(l),o&&(l=setTimeout(h,r))}function x(){if(i.hidden)return;let m=Date.now();if(!(m-c<280)){c=m;try{s?.postMessage("focus")}catch{}}}function v(){if(!s){try{s=a("roundtable-cover"),s.onmessage=m=>{m.data==="focus"&&h()}}catch{}x()}}return i.addEventListener("visibilitychange",()=>{i.hidden?h():x()}),i.addEventListener("pointerdown",()=>{p(),x()},{capture:!0,passive:!0}),i.addEventListener("keydown",()=>{p(),x()},!0),i.addEventListener("scroll",p,{capture:!0,passive:!0}),n.addEventListener("blur",h),n.addEventListener("focus",x),n.addEventListener("pagehide",()=>{h(),s?.close(),s=null}),n.addEventListener("pageshow",v),v(),{arm(){o||(o=!0,i.hidden?h():p())},disarm:d}}var tw=["任务卷轴","成功水晶","失败水晶","同意票","反对票","指向标记","装备箱","王冠","票箱","发言灯"],rw=["卷轴上的数字是这一轮需要的远征人数。","远征成功，桌上留下一枚青色水晶。","远征失败，桌上留下一枚红色水晶。","支持队长提出的队伍。同意票过半才通过。","不同意队伍时投出。票数平分也不会通过。","只记录公开指向。还没有提交的目标不会被别人看见。","雾港中每人保留一件装备。","终局揭晓胜负，点击任何角色可看个人回顾。","在卧底局中选出怀疑的对象，最高票并列则重投。","轮到你时，给出一句不直接说出词语的描述。"],Ps=[{label:"棋子",theme:"avalon",items:Mi.map((e,t)=>["guest"+t,e,"棋子跟随头像，不透露你的身份。"])},{label:"王庭",theme:"avalon",items:Object.values(si).map(e=>[e.key,e.name,e.goal])},{label:"面具",theme:"undercover",items:ha.map(([e],t)=>["mask"+t,e+"面具","三款游戏通用的玩家外观，与身份无关。"])},{label:"雾港",theme:"cipher",items:[["chief","探长","忠警首领。找出主谋，争取同伴信任。"],["boss","主谋","黑警首领。隐藏身份，找出探长。"],["officer","忠警","查出主谋，保护探长。"],["insider","黑警","保护主谋，让探长出局。"],["double","双面人","同时持有两张首领牌的玩家独自获胜。"]]},{label:"装备",theme:"cipher",items:Ss.map(({id:e,title:t,when:r,effect:i})=>[e,t,r+" · "+i])},{label:"任务",theme:"avalon",items:Do.map((e,t)=>[e,tw[t],rw[t]])}];function iw(e,t,r,i){let n=si[r];if(n)return{caption:n.signature,art:`<div class="folio-painting">${mf(n,i+"原画")}</div>
      <div class="binding">${gf(n)}</div>`};if(e===0||e===2||e===3){let a=e===0?br(t):e===2?Zg(t):Ls("cipher",{roleKey:r});return{caption:e===0?o0[t]:e===2?ha[t][1]:Hi[r][1],art:`<div class="folio-plate" role="img" aria-label="${i}原画">${a}</div>
        <div class="binding">${he("star",21)}</div>`}}return null}function E2(e,t,r,i,n=!0){let a=Ps[e],s=a.items,[o,l,c]=s[t],h=us(e,t),d=si[o],p=iw(e,t,o,l),x=!!p&&n,v=(m,g,u,y)=>re("pickModel",u,y,!1,'data-i="'+m+'" aria-label="'+g+'"');return`<div class="collection chapter-${e} ${a.theme} ${p?"royal-archive":""} ${x?"compare":""}" data-token="${o}">
    <div class="cab-title">${he("pawn",20)}模型馆 <small>${Ps.reduce((m,g)=>m+g.items.length,0)} 件</small></div>
    <div class="cab-sections">${Ps.map(({label:m},g)=>re("section",m,"",!1,'data-i="'+g+'" aria-pressed="'+(g===e)+'"')).join("")}</div>
    ${p?`<div class="pair-mode">
      ${re("compare","立体与原画","",!1,'data-i="1" aria-pressed="'+x+'"')}
      ${re("compare","只看棋子","",!1,'data-i="0" aria-pressed="'+!x+'"')}</div>`:""}
    <div class="turntable">
      ${v((t+s.length-1)%s.length,"上一件",he("back",18),"tool prev")}
      <div class="orb"></div>
      ${x?p.art:""}
      <div class="folio-figure">${Mr(o,"spin")}</div>
      ${v((t+1)%s.length,"下一件",he("arrow",18),"tool next")}
    </div>
    <div class="cab-heading" aria-live="polite" aria-atomic="true">${d?`<span class="royal-team ${d.side}">${d.side==="good"?"好人":"邪恶"}</span>`:""}<h2 id="dialog-title">${l}</h2><small>${t+1} / ${s.length}</small></div>
    <p>${p?`<strong>${p.caption}</strong> <span>${c}</span>`:c}</p>
    <div class="cab-controls">
      ${i?"":re("spinPiece",he("pivot",18)+"<span>自动旋转</span>","inline",!1,'aria-pressed="false"')}
      ${re("homePiece",he("replay",17)+"回正","inline")}
      ${h>=0?re("adopt",h===r?"已选用":"选作头像和棋子","inline adopt",h===r,'data-i="'+h+'"'):""}
    </div>
    <div class="drawers" aria-label="选择模型">${s.map(([m,g],u)=>re("pickModel",'<img src="./art/pieces/'+m+'.webp" alt="">'+(p?"<span>"+(e===2?ha[u][0]:g)+"</span>":""),"model-chip",!1,'aria-label="'+g+'" title="'+g+'" data-i="'+u+'" aria-pressed="'+(u===t)+'"')).join("")}</div>
    <small class="cab-help">${x?"左侧原画 · 右侧可拖动旋转":"拖动模型旋转 · 左右切换"}</small>
  </div>`}function A2(e,t,r){let i=e?.game,n=i?.roleReveals?.[r];if(e?.status!=="settled"||!n)return"";let a=n.playerId,s=e.players.find(_=>_.id===a),o=e.settings.gameType,l=n.role||yr[n.alignment],c=i.winner===n.alignment,h=[],d="";if(o==="avalon"){let _=i.voteResults.filter(S=>S.teamIds.includes(a)),M=_.filter(S=>S.approved).length;i.voteResults.length&&h.push(_.length?"曾在 "+_.length+" 次提名中入选，其中 "+M+" 次通过。":"这局没有入选过参与投票的队伍。");let b=i.voteResults.flatMap(S=>S.choices||[]).filter(S=>S.playerId===a);b.length?h.push("公开投票中，同意 "+b.filter(S=>S.approved).length+" 次，反对 "+b.filter(S=>!S.approved).length+" 次。"):i.voteResults.length&&h.push("本局采用隐藏投票，只公布总票数。"),i.voteResults.length||h.push("本局在首次投票前结束。")}else if(o==="undercover"){let _=n.alignment==="undercover"?i.wordReveal.undercoverWord:i.wordReveal.civilianWord,M=i.eliminated.find(S=>S.playerId===a),b=i.voteResults.reduce((S,E)=>S+(E.tally.find(w=>w.playerId===a)?.count||0),0);h.push("暗号「"+_+"」 · "+(M?"第 "+M.round+" 轮出局":"留在了最后")+"。"),h.push("全局收到 "+b+" 票，含平票后的重投。")}else{d='<div class="file-row">'+i.seats.find(b=>b.id===a).face.map((b,S)=>ba(b,S,!0)).join("")+"</div>";let M=i.events.filter(b=>b.by===a||b.target===a).slice(-3);for(let b of M)h.push("第 "+b.turn+" 回合 · "+b.text);M.length||h.push("本局没有相关的公开行动记录。")}let p=t.filter(_=>_.playerId===a).at(-1),x=i.roleReveals.length,v=(_,M,b)=>re("curtain",he(b,19),"tool",!1,'aria-label="'+M+'" data-i="'+(r+_+x)%x+'"'),m=o==="avalon",g=m&&n.alignment==="evil",u=o==="undercover"?"":yr[n.alignment]+"阵营",y=m?u:`${r+1} 号 · ${ke(s.nickname)}${u?" · "+u:""}`,f=`<div class="turn-page">${v(-1,"上一位","back")}
    ${m?`<b>${ke(s.nickname)}</b>`:""}<span>${r+1} / ${x}</span>
    ${v(1,"下一位","arrow")}</div>`;return o==="undercover"?`<div class="sheet recap undercover word-recap">
      <div class="recap-person">${br(s.avatar)}<div><small>${y}</small><h2 id="dialog-title">${ke(l)} · ${c?"获胜":"落败"}</h2></div></div>
      <div class="role-copy">${h.map(_=>"<p>"+ke(_)+"</p>").join("")}${p?"<blockquote>“"+ke(p.text)+"”</blockquote>":""}</div>
      ${f}${re("close","回到结算","secondary")}
    </div>`:`<div class="sheet secret faceup recap ${o} ${c?"winner":""}${g?" enemy":""}" data-seat="${r}">
    <div class="role-window">
      ${vf(o,n,r)}<div class="role-overlay"></div><span class="foil"></span>
      <span class="confidential">${he(c?"crown":"book",15)}${c?"获胜":"个人回顾"}</span>
      <div class="role-live"><span class="affiliation">${y}</span>
        <h2 id="dialog-title">${ke(l)}</h2></div>
    </div>
    ${m?f:""}
    <div class="role-copy">${d}${h.map(_=>"<p>"+ke(_)+"</p>").join("")}
      ${p?"<blockquote>“"+ke(p.text)+"”</blockquote>":""}</div>
    ${m?"":f}
    ${re("close","回到结算","secondary")}
  </div>`}function Ds(e){let t=e?.game;if(!t||e.status!=="playing")return null;let r=e.settings.gameType;if(r==="avalon"){let n=Array.from({length:5},(a,s)=>{let o=t.missionResults[s];return o?o.success?"win":"loss":t.round===s+1?"active":"dark"});return{id:r,beads:n,caption:"远征记录 · 青灯成功，红灯失败，金灯是本轮。"}}if(r==="undercover"){let n=e.players.map(a=>t.aliveIds.includes(a.id)?t.phase==="speaking"&&t.currentSpeakerId===a.id?"active":"win":"dark");return{id:r,beads:n,caption:"每盏灯代表一个座位。金灯正在发言，暗灯已出局。"}}let i=Array.from({length:t.capacity},(n,a)=>a<t.supply?"active":"dark");return{id:r,beads:i,caption:"亮灯表示公池里剩余的枪牌。"}}function C2(e,t,r){let i=t.length,n=Math.min(.335,1.38/Math.max(i-1,1));e.save();for(let a=0;a<i;a++){let s=(a-(i-1)/2)*n,o=320+199*Math.sin(s),l=346+77*Math.cos(s),c=t[a],h={active:"#ffe19a",dark:"#2f2735",win:"#77ffdc",loss:"#ff5e54"}[c],d=c==="active";if(c!=="dark"){let x=d?31+5*Math.sin(r*2.1):22,v=e.createRadialGradient(o,l,0,o,l,x);v.addColorStop(0,h+"ee"),v.addColorStop(1,h+"00"),e.fillStyle=v,e.fillRect(o-x,l-x,x*2,x*2)}e.save(),e.translate(o,l),e.rotate(Math.PI*.25),e.fillStyle="#160e17",e.fillRect(-12,-12,24,24),e.lineWidth=1.5,e.strokeStyle=c==="dark"?"#998478":"#ffebbd",e.strokeRect(-12,-12,24,24),e.fillStyle=h;let p=d?9:7;e.fillRect(-p,-p,p*2,p*2),e.restore()}e.restore()}function Af(e,t,r,i){e.beginPath(),e.arc(t,r,i,0,ct)}function Sn(e,t,r,i,n,a=.7){let s=e.createRadialGradient(t,r,0,t,r,i);s.addColorStop(0,n),s.addColorStop(.38,n+"80"),s.addColorStop(1,n+"00"),e.globalAlpha=a,e.fillStyle=s,e.fillRect(t-i,r-i,i*2,i*2),e.globalAlpha=1}function Cf(e,t,r,i,n){e.fillStyle=n,e.beginPath(),e.moveTo(t,r-i),e.lineTo(t+i*.19,r-i*.17),e.lineTo(t+i*.83,r),e.lineTo(t+i*.18,r+i*.17),e.lineTo(t,r+i),e.lineTo(t-i*.17,r+i*.18),e.lineTo(t-i*.87,r),e.lineTo(t-i*.17,r-i*.15),e.closePath(),e.fill()}function L2(e,t){let r=Wn[t],{light:i,sky:n}=r,a=t==="avalon",s=t==="undercover",o=a?244:s?383:276,l=a?147:s?145:168,c=a?90:s?96:121;e.save(),Sn(e,nr/2,255,292,n,.38),Sn(e,o,l,183,n,.68),e.globalAlpha=1;let h=e.createLinearGradient(0,l-c,0,l+c);if(h.addColorStop(0,s?"#fff7dd":a?"#ffe690":"#ffb585"),h.addColorStop(.42,i),h.addColorStop(1,n),Af(e,o,l,c),e.fillStyle=h,e.fill(),e.save(),e.clip(),a){Af(e,o+14,l-11,c*.92);let p=e.createRadialGradient(o+14,l-16,0,o+10,l-8,c);p.addColorStop(0,"#2a2333"),p.addColorStop(.8,"#603326"),p.addColorStop(1,"#ba6d32"),e.fillStyle=p,e.fill()}else if(s){let p=Bn(385);for(let x=0;x<19;x++)e.fillStyle=x%2===0?"#1e9fa31a":"#fdf5c143",Af(e,o+(p()-.5)*182,l+(p()-.5)*180,2+p()*27),e.fill()}else{e.fillStyle="#9d233568";for(let p=0;p<17;p++)e.fillRect(o-c,l-42+p*10,2*c,1+p*.38)}e.restore();for(let p=0;p<3;p++){e.beginPath();let x=c+9+p*(p===1?7:19);e.arc(o,l,x,-Math.PI*.99,-Math.PI*.08),e.strokeStyle=i+(p===0?"ca":"80"),e.setLineDash(p===2?[2,7]:[]),e.lineWidth=p===2?2:1,e.stroke()}e.setLineDash([]);let d=Bn(781);for(let p=0;p<68;p++){let x=d()*ct,v=136+d()*127,m=320+v*Math.cos(x),g=246+v*Math.sin(x)*.83;e.globalAlpha=.37+d()*.6,Cf(e,m,g,p%9===0?6:d()*2.4,i)}e.globalAlpha=1,e.strokeStyle=i+"61",e.beginPath(),e.ellipse(320,373,260,95,0,0,ct),e.stroke(),e.setLineDash([4,9]),e.beginPath(),e.ellipse(320,373,269,100,0,0,ct),e.stroke(),e.restore()}function I2(e,t,r,i){if(!i)return;let n=t.id,a=Wn[n];e.save(),e.clearRect(0,0,nr,Hr),e.drawImage(i,0,0,nr,Hr),e.globalCompositeOperation="source-atop";let s=e.createLinearGradient(0,95,0,485);s.addColorStop(0,a.light+"18"),s.addColorStop(.47,a.dark+"18"),s.addColorStop(.82,"#14172530"),s.addColorStop(1,"#090b2155"),e.fillStyle=s,e.fillRect(0,0,nr,Hr);let o=e.createLinearGradient(60,280,570,280);o.addColorStop(0,a.sky+"1d"),o.addColorStop(.48,"#1d183000"),o.addColorStop(.85,"#05091b36"),o.addColorStop(1,a.light+"1e"),e.fillStyle=o,e.fillRect(0,0,nr,Hr),e.globalCompositeOperation="screen";for(let l of t.glows){let[c,h,d]=Cs(l.at,r);if(d<-10&&l.at[1]<145)continue;let p="#"+l.color.toString(16).padStart(6,"0");Sn(e,c,h,l.r*1.46,p,l.strength*.78)}Sn(e,178,235,146,a.sky,.14),Sn(e,336,440,90,a.light,.16),e.restore()}function nw(e,t,r,i){let[n,a]=Cs(t.at,r),s=t.length*1.17;e.save(),e.translate(n,a),e.beginPath();let o=l=>3.7*Math.sin(l*.73-i*4)*l/14+l*.43;for(let l=0;l<2;l++)for(let c=0;c<=14;c++){let h=l?14-c:c;e.lineTo(s*h/14,o(h)+(l?(1-h/17)*14:0))}e.closePath(),e.fillStyle=t.color,e.fill(),e.lineWidth=1,e.strokeStyle="#ffdc8f",e.stroke(),e.restore()}function aw(e,t,r,i){let[n,a,s]=Cs(t.at,r);if(s<-22||r[0]<.06)return;let o=-.46+Math.sin(i*.61)*.42;e.save(),e.translate(n,a),e.rotate(o),e.globalCompositeOperation="screen";let l=e.createLinearGradient(0,0,235,0);l.addColorStop(0,"#ffe2aadd"),l.addColorStop(.27,"#ffb38d59"),l.addColorStop(1,"#ff876900"),e.fillStyle=l,e.beginPath(),e.moveTo(0,-4),e.lineTo(232,-44),e.lineTo(232,46),e.lineTo(0,4),e.fill(),Sn(e,0,0,19,"#fff7d8",1),e.restore()}function sw(e,t,r,i,n){e.beginPath(),e.moveTo(t-i,r+n),e.quadraticCurveTo(t-i*.6,r-3,t,r),e.quadraticCurveTo(t+i*.45,r-3,t+i,r+n*.83),e.lineWidth=2,e.strokeStyle="#34242a",e.stroke()}var R2=(()=>{let e=Bn(5917);return Array.from({length:64},()=>[e(),e(),e()])})();function P2(e,t,r,i,n=0){let{light:a,sky:s}=Wn[t.id];e.save();for(let x of t.flags)nw(e,x,r,i);for(let x of t.accents)if(x.type==="beacon"&&aw(e,x,r,i),x.type==="birds")for(let v=0;v<x.count;v++){let m=(v*13+i*23)%390;e.globalAlpha=Ti(Math.min(m,390-m),45),sw(e,119+m,131-v*8+20*Math.sin(m*.025+v*.22),5+v*.7,Math.sin(v+i*6)*4),e.globalAlpha=1}let o=t.id==="cipher",l=t.id==="undercover";for(let x=0;x<R2.length;x++){let[v,m,g]=R2[x],u=(m*414+(o?i*210*(.7+g):-i*(13+12*g))%414+414)%414,y=76+v*484+(o?-u*.093:Math.sin(m*29+i*.86)*18),f=Math.sin(u/414*Math.PI);e.globalAlpha=f*(.3+.55*g),o?(e.fillStyle="#ffcbb951",e.beginPath(),e.moveTo(y,u),e.lineTo(y+1.35,u-15*g),e.lineTo(y+1.5,u-10*g),e.fill()):l&&x%9===0?(Sn(e,y,u,18,"#ffb84c",f*.7),e.globalAlpha=f,e.fillStyle="#ffca73",e.fillRect(y-2.7,u-4,5.4,8)):Cf(e,y,u,1.6+g*2.3,a)}e.globalAlpha=1;let c=i*.65,h=nr/2+227*Math.cos(c),d=Lc+227*r[3]*Math.sin(c),p=Ti(Math.sin(c),.32);p>0&&(e.globalCompositeOperation="screen",Sn(e,h,d,31,s,.7*p),e.globalAlpha=p,Cf(e,h,d,11,"#fffad9"),e.globalAlpha=1),n&&(e.globalCompositeOperation="screen",e.strokeStyle=a,e.globalAlpha=n*.79,e.lineWidth=2,e.beginPath(),e.ellipse(320,375,214+83*(1-n),86+36*(1-n),0,0,ct),e.stroke(),Sn(e,320,273,220,s,n*.38)),e.restore()}var eu=(e,t,r)=>Math.min(r,Math.max(t,e)),tu=(e=nr,t=Hr)=>{let r=document.createElement("canvas");return r.width=e,r.height=t,r};function D2(){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=new Map,r=new WeakMap,i=Ec(2250),n=[],a=1,s=0,o=0,l=!0,c,h,d,p,x=!1,v=!1,m=null,g=Ug(f,e),u=()=>document.hidden||!n.length;function y(){c=null;for(let I of t.values())I.key="";w()}function f(I,O,V,j){let Z;if(c===void 0){c=null;try{c=Pg(tu(),y)}catch{c=null}}try{Z=c?.(I,O,V,j)}catch{c=null}return Z||(h||=Dg(tu(),.86),Z=h(I,O,V,j)),Z}function _(I){let O=Ic(I.yaw,I.pitch),V=f(I.model,O);I2(I.island.getContext("2d"),I.model,O,V),I.camera=O,I.key=I.yaw+"_"+I.pitch}function M(I,O=!1){let V=O?"cover-"+I:I;if(t.has(V))return t.get(V);let j=Wn[I],Z={id:I,theme:j,model:xc(I),key:"",sky:tu(),island:tu(),yaw:j.yaw,pitch:j.pitch,goal:j.yaw,target:j.pitch,rate:0,pulse:-2e3};return L2(Z.sky.getContext("2d"),I),t.set(V,Z),Z}function b(I,O){let V=I.getBoundingClientRect(),j=Math.min(2,Math.max(devicePixelRatio||1,1.33)),Z=eu(Math.ceil(Math.min(I.clientWidth||V.width,(I.clientHeight||V.height)*nr/Hr)*j),156,nr);I.width!==Z&&(I.width=Z,I.height=Math.round(Hr*Z/nr)),O.ctx.setTransform(I.width/nr,0,0,I.height/Hr,0,0)}function S(I,O,V){let{state:j,canvas:Z,ctx:ve}=I,de=i.read()/1e3,G=d?.s!==j;v&&I.zoom&&G&&!e.matches&&(j.goal+=V*.28),G&&Math.abs(j.rate)>.008&&(j.goal+=j.rate*V,j.rate*=Math.exp(-5*V));let ie=j.goal-j.yaw,le=j.target-j.pitch,ue=e.matches||!G?1:1-Math.exp(-13*V);j.yaw+=Math.abs(ie)<5e-4?ie:ie*ue,j.pitch+=Math.abs(le)<5e-4?le:le*ue,j.key!==j.yaw+"_"+j.pitch&&_(j),ve.clearRect(0,0,nr,Hr),ve.drawImage(j.sky,0,0),ve.drawImage(j.island,0,0);let te=Math.max(0,1-(O-j.pulse)/1e3);P2(ve,j.model,j.camera,e.matches?2.25:de,e.matches?0:te),m?.id===j.id&&C2(ve,m.beads,e.matches?0:de),Z.classList.add("painted")}function E(I){if(s=0,u()){i.pause();return}let V=!!d||v||n.some(({state:G})=>Math.abs(G.goal-G.yaw)>.002)?x?38:17:1e3/(x?16:30);if(!l&&I-o<V-2){s=requestAnimationFrame(E);return}let j=performance.now(),Z=eu(o?(I-o)/1e3:.016,.001,.12);o=I,e.matches||i.advance(I);let ve=!1;for(let G of n)if(G.canvas.isConnected)try{S(G,I,Z),ve=!0}catch{G.canvas.classList.remove("painted")}l=!1;let de=performance.now()-j;a=.87*a+.13*de,a>15&&(x=!0),a<5&&(x=!1),!e.matches&&ve?s=requestAnimationFrame(E):i.pause()}function w(){!u()&&!s&&(s=requestAnimationFrame(E))}function T(){let I=document.querySelector("dialog[open]"),O=I||document;if(i.focus(!!I)&&(o=0,I))for(let{state:j,canvas:Z}of n)j.goal=j.yaw,j.target=j.pitch,j.rate=0,Z.classList.remove("held");g.sync(O,!!I);let V=Array.from(O.querySelectorAll("canvas[data-realm]")).filter(j=>j.getClientRects().length);V.some(j=>j.closest(".observatory"))||(v=!1),d&&!V.includes(d.canvas)&&(d=null),n=V.map(j=>{let Z=r.get(j);return Z||(Z={canvas:j,state:M(j.dataset.realm,!!j.closest(".exhibit")),ctx:j.getContext("2d"),zoom:!!j.closest(".observatory")},r.set(j,Z)),b(j,Z),Z}),l=!0,n.length?n.some(j=>!j.state.camera||!j.canvas.classList.contains("painted"))&&!document.hidden?(s&&cancelAnimationFrame(s),E(performance.now())):w():(cancelAnimationFrame(s),s=0,o=0,i.pause())}let C=I=>n.find(O=>O.zoom&&O.state.id===I)?.state||M(I);function R(I,O){let V=C(I);V.goal+=O,V.rate=0,V.pulse=performance.now(),l=!0,w()}function A(I){let O=C(I),V=Math.round((O.goal-O.theme.yaw)/(2*Math.PI));O.goal=O.theme.yaw+V*2*Math.PI,O.target=O.theme.pitch,O.rate=0,l=!0,w()}function L(I){return v=I&&!e.matches,w(),v}function U(I){let O=t.get(I);!O||e.matches||(O.pulse=performance.now(),w())}function P(I){if(!d||I.pointerId!==d.pointer)return;let{s:O,canvas:V,drag:j,velocity:Z}=d;d=null,j&&I.type==="pointerup"&&(p={button:V.closest("button")||V,time:performance.now()},O.rate=e.matches?0:eu(Z,-3.8,3.8)),V.classList.remove("held"),V.hasPointerCapture(I.pointerId)&&V.releasePointerCapture(I.pointerId),l=!0,w()}document.addEventListener("pointerdown",I=>{if(p=null,I.button!==0||!I.isPrimary||d)return;let O=I.target.closest("canvas[data-realm]"),V=r.get(O);if(!V)return;let j=V.state,Z=O.getBoundingClientRect();d={canvas:O,s:j,pointer:I.pointerId,x:I.clientX,y:I.clientY,yaw:j.yaw,pitch:j.pitch,last:I.clientX,at:performance.now(),drag:!1,velocity:0,width:Math.max(100,Z.width)},j.rate=0,j.goal=j.yaw,j.pulse=performance.now(),w()}),document.addEventListener("pointermove",I=>{let O=d;if(O&&I.pointerId===O.pointer){let V=I.clientX-O.x,j=I.clientY-O.y;if(!O.drag&&Math.abs(V)<6)return;if(!O.canvas.isConnected||!O.canvas.getClientRects().length){d=null;return}if(!O.drag){O.drag=!0;try{O.canvas.setPointerCapture(I.pointerId)}catch{d=null;return}O.canvas.classList.add("held")}let Z=performance.now();O.velocity=(I.clientX-O.last)*4200/(O.width*Math.max(8,Z-O.at)),O.last=I.clientX,O.at=Z,O.s.goal=O.yaw+V*4.2/O.width,O.s.target=eu(O.pitch+j*.55/O.width,.18,.56),l=!0,w();return}},{passive:!0}),document.addEventListener("pointerup",P),document.addEventListener("pointercancel",P),document.addEventListener("lostpointercapture",P),document.addEventListener("click",I=>{p&&performance.now()-p.time<550&&p.button.contains(I.target)&&I.detail!==0&&(I.preventDefault(),I.stopImmediatePropagation()),p=null},!0),document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(s),s=o=0,i.pause(),d?.canvas.classList.remove("held"),d=null):T()}),e.addEventListener?.("change",()=>{e.matches&&(v=!1),T()}),window.addEventListener("resize",T,{passive:!0});function z(I){m=Ds(I)}return{sync:T,spin:R,reset:A,auto:L,pulse:U,score:z,pieces:g}}function U2(e,t){let r=e?.room.game,i=t?.room.game;if(!r||!i||r.gameId!==i.gameId||t.room.status!=="playing")return{};if(i.gameType==="avalon"&&i.missionResults.length>r.missionResults.length)return{seal:i.missionResults.length};if(i.gameType==="undercover"&&i.phase==="vote"&&i.ballot>1&&r.phase!=="vote")return{runoff:!0};if(r.phaseId!==i.phaseId||r.phase!==i.phase)return{};let n={vote:"voted",mission:"missionSubmitted",speech:"speechDone",speaking:"speechDone",discussion:"speechDone"}[i.phase];return n&&!e.privateView?.[n]&&t.privateView?.[n]?{received:!0}:{}}function k2(e,t,r){if(!e||!t||e.gameId!==t.gameId||t.phaseId===e.phaseId||t.seats?.find(a=>a.id===r)?.out)return"";let i=t.duel,n=e.duel;if(i)return!n||n.to!==i.to?"duel":"";if(t.phase==="keep"||t.phase==="disclose")return t.keeperId===r?"phase":"";if(t.phase==="discussion")return t.actorId===r?"send":"phase";if(t.phase==="turn"&&t.actorId===r&&(t.actorId!==e.actorId||e.phase==="brief"||n))return"phase";if(n){let a=t.events||[],s=a[a.length-1]?.code;return["vouch","witness","withdraw"].includes(s)?"rescue":"dim"}return t.phase==="aim"?t.actorId===r?"send":"":t.phase==="turn"&&(e.actorId!==t.actorId||e.phase==="discussion")&&e.actorId===r?"send":""}function Rf(e,t){return e==="inspect"||e==="gear"&&t?.item==="lens"?"find":e==="gear"&&t?.item==="polygraph"?"notes":e==="draw"?"equipment":e==="keep"?"kept":""}function N2(e,t,r){if(!t||!r||t.gameId!==r.gameId||t.phase===r.phase)return"";let i={selectTeam:"组队已确认",finishSpeech:"发言完毕",speechDone:"发言完毕",vote:"你已投票",mission:"任务牌已提交",showFile:"已公开底牌",lock:"档案已确认",keep:"装备已保留"}[e],n={speech:"开始讨论",vote:"开始投票",speaking:"下一位发言",vote_result:"查看投票结果",round_result:"查看揭晓",mission:"执行任务",mission_result:"查看任务结果",turn:"继续行动",aim:"确认指向",settlement:"查看结果"}[r.phase];return i&&n?i+" · "+n:""}function F2(e,t){return e.privateView.notes.find(r=>r.targetId===t.targetId&&r.slot===t.slot)}function z2(e,t){return!e?.hand||!t?.hand?!1:!!e.actions?.keep==!!t.actions?.keep&&!!e.actions?.gear==!!t.actions?.gear&&e.hand.length===t.hand.length&&e.hand.every((r,i)=>r.id===t.hand[i].id)}var ow={avalon:"王庭已点亮烽火，谁值得托付下一次远征？",undercover:"月色隐去面孔，只有言语会留下痕迹。",cipher:"灯塔扫过雾港。今晚，谁会替你作证？"};function zo(e,t,r,i="",n=t,a=0){if(n)return`<div class="observatory scene-look ${e}" data-id="${e}">
    <h2 id="dialog-title">${At[e].name}${a?" · "+a+" 人":""}</h2>
    <div class="preview-port"><div class="scene-preview complete-board" data-ensemble="${e}"></div></div>
    <div class="preview-bar"><small>拖动空地调整视角</small>${re("close",t?"回到桌面":"返回开桌设置","secondary")}</div>
  </div>`;let s=(o,l,c)=>re("rotate",he(l,19),"tool rotate-world",!1,'aria-label="'+o+'" data-dir="'+c+'"');return`<div class="observatory ${e}" data-id="${e}">
    ${t||a?`<div class="exhibit-tabs">${re("showTable","对局场景","inline",!1,'aria-pressed="'+n+'"')}${re("showIsland","场景模型","inline",!1,'aria-pressed="'+!n+'"')}</div>`:`<div class="small-type">${At[e].name}</div>`}
    <h2 id="dialog-title">${Wn[e].title}${n&&a?" · "+a+" 人桌":""}</h2>
    <div class="globe"><div class="plinth-shadow"></div>${W1(e)}</div>
    <div class="orbit-controls">
    ${s("向左转动场景","back","-1")}
    ${r?"":re("autoOrbit",he("pivot",18)+"<span>自动旋转</span>","inline auto-orbit",!1,'aria-pressed="false"')}
    ${s("向右转动场景","arrow","1")}
    ${s("恢复默认视角","replay","0")}
    </div>
    <small>左右拖动或用方向键转动</small>
    <p class="${i?"legend":""}">${i||ow[e]}</p>
    ${re("close",t?"回到桌面":"返回开桌设置","secondary")}
  </div>`}var O2=e=>Math.max(-1,Math.min(1,e));function H2(e){let t,r,i=0,n=0,a=0,s=0,o=0,l=0,c=0,h=!1;function d(){if(t)for(let g of["--rx","--ry","--mx","--my","--gloss"])t.style.removeProperty(g);cancelAnimationFrame(r),r=0,s=o=l=c=n=a=0,t=null}function p(g){if(r=0,!t?.isConnected||document.hidden||e.matches)return d();let u=Math.max(.002,Math.min(.032,(g-i)/1e3));i=g;for(let y=0;y<2;y++){let f=u*.5;l+=(290*(n-s)-27*l)*f,c+=(290*(a-o)-27*c)*f,s+=l*f,o+=c*f}t.style.setProperty("--mx",50+50*s+"%"),t.style.setProperty("--my",50+50*o+"%"),t.style.setProperty("--rx",-o*4.2+"deg"),t.style.setProperty("--ry",s*6.4+"deg"),t.style.setProperty("--gloss",h?".9":"0"),Math.abs(s-n)+Math.abs(o-a)+Math.abs(l)+Math.abs(c)>.005?r=requestAnimationFrame(p):h||d()}function x(g,u,y){g&&g!==t&&(d(),t=g),t&&(h=!!g,n=u,a=y,r||(i=performance.now()-16,r=requestAnimationFrame(p)))}function v(g){if(e.matches||document.hidden||!g.isPrimary)return;let u=g.target.closest(".poster,.role-window,.card-back,.kit-list>div");if(u&&!u.querySelector(".miniature.held,.piece-mesh.held")){let y=u.getBoundingClientRect();x(u,O2(2*(g.clientX-y.left)/y.width-1),O2(2*(g.clientY-y.top)/y.height-1))}else h&&x(null,0,0)}function m(){h&&x(null,0,0)}return document.addEventListener("pointermove",v,{passive:!0}),document.addEventListener("pointerdown",v,{passive:!0}),document.addEventListener("pointerup",g=>{g.pointerType!=="mouse"&&m()}),document.documentElement.addEventListener("pointerleave",m),document.addEventListener("pointercancel",m),document.addEventListener("visibilitychange",d),e.addEventListener?.("change",d),d}var ot=e=>document.querySelector(e),De=ot("#panel"),Vr=ot("#shell");function lw({target:e}){e?.classList?.contains("portrait-strip")&&e.naturalWidth>0&&(e.classList.add("ready"),e.parentElement?.classList.add("has-art"))}document.addEventListener("load",lw,!0);window.addEventListener("online",()=>{for(let e of document.querySelectorAll(".portrait-strip:not(.ready)"))e.complete&&!e.naturalWidth&&(e.src=e.src)});var $2=location.pathname.replace(/invite-(avalon|undercover|cipher)\.html$/,""),ut=j1(ot('meta[name="roundtable-service"]')?.content,()=>localStorage),Pf=ut?"rt.wechat.":"rt.",ti=0,Ai=null,Os=null,zs=0,Ho=!1,ks=[null],Bo=null,cw=g2(ot("#dust")),Sr=matchMedia("(prefers-reduced-motion: reduce)"),di=D2(),W2=matchMedia("(max-width:860px)"),Hf=H2(Sr),B2=0,wn=null,ru=null,Df=null,Ns=pi("fixedView",!1),Yi=null,ou=0;function j2(){clearTimeout(ou),Yi&&(Yi=null,ce?.room.status==="settled"&&Dr())}function Bf(){wn?.dispose(),wn=null}function uw(){let e=De.open&&De.querySelector(".scene-preview")||null;if(e!==Df&&(ru?.dispose(),ru=null,Df=e,e&&(ru=Od(e,{preview:!0}))),e&&Mt){let t=ce?ac(ce.room,ce.me):L0(Mt.id,Mt.count,Rt.avatar);ru.update(t,{still:Sr.matches})}}function hw(){return De.open||document.body.classList.contains("chat-open")}function lu(e){let t=ot(".play-surface");if(!t)return;let r=ce.room.status==="settled"&&!Yi;t.classList.toggle("result-page",r);let i=ot(".scene-camera");if(i){i.hidden=r;let o=Ns||Sr.matches,l=Sr.matches?"已减少动态效果":o?"开启自动运镜":"固定视角";i.disabled=Sr.matches,i.title=l,i.setAttribute("aria-label",l),i.setAttribute("aria-pressed",String(o))}if(r){Bf(),(!hi||!hi.host.isConnected)&&Ji();return}let n=Yi?"result":No(ce,tt).type,a=!!tt.mode||["team","vote","target"].includes(n),s=[...t.querySelectorAll(".scene-keys .seat")];wn||(wn=Od(t.querySelector(".scenery"),{paused:hw,thunder:m2})),wn.update(ac(ce.room,ce.me),{restore:e,still:Sr.matches,lock:Ns,aiming:a,chosen:I0(ce.room,tt,n),interactive:a?s.map((o,l)=>o.tagName==="BUTTON"&&!o.disabled?l:-1).filter(o=>o>=0):null}),(tt.mode||tt.early)&&wn.overview?.()}var hi=null;function Vf(){let e=ot(".result-page")&&ce?.room.status==="settled",t=e?ot(".parlor .world-stage"):Vr.querySelector(".atlas-host");if(hi&&hi.host!==t&&(hi.dispose(),hi=null),!t)return;hi||(hi=B1(t,()=>Nt("land")));let r=e?ce.room.settings.gameType:Fe==="config"?Mt?.id:"",i=De.open&&(Fe!=="config"||!!e);e||t.classList.toggle("in-world",Fe==="config"),hi.update({sky:t.dataset.sky,focus:r,result:!!e,avatar:Rt.avatar,still:Sr.matches},i)}function Ji(){cancelAnimationFrame(B2),B2=requestAnimationFrame(()=>{Vf(),wn?.refresh();try{uw()}catch{Df?.classList.add("unavailable")}try{di.sync()}catch{document.body.classList.add("static-worlds")}})}function pi(e,t,r="localStorage"){try{return JSON.parse(window[r].getItem(Pf+e))??t}catch{return t}}function dr(e,t,r="localStorage"){try{t===null?window[r].removeItem(Pf+e):window[r].setItem(Pf+e,JSON.stringify(t))}catch{}}function dw(){return[...crypto.getRandomValues(new Uint8Array(20))].map(e=>e.toString(16).padStart(2,"0")).join("")}function fw(){if(!ut)return{nickname:"赤狐",avatar:0};try{for(let e of["seat","preset","paper-open"])sessionStorage.removeItem("rt.night."+e);if(!ut.exists()){let e=JSON.parse(localStorage.getItem("rt.night.profile")||"null");if(typeof e?.nickname=="string"&&e.nickname.trim()&&Number.isInteger(e.avatar)&&oi[e.avatar])return{nickname:Array.from(e.nickname.trim()).slice(0,10).join(""),avatar:e.avatar}}}catch{}return wc()}var Rt=pi("profile",fw());ut&&ut.exists()&&(ti=pi("revision",0));var $i=pi("sound",!1),ce=null,Mt=null,Fs=null,Fe="",$o="",cu="",Ki=null,V2,Uf,Oo,hr=pi("seat",null,"sessionStorage"),tt={},kf,Lf=!1,Vo=0,Ei=0,qn="012",Wi=null,Gt=null,ji=[],iu=0,au,Sa,wa,q2=0,nu=null,su="",Us=0,Zi=0,Ta=0,X2=!0,uu="";bf($i);var Hs=T2({hide:pw,hasDraft:()=>ce?.room.status==="playing"&&zc(tt)});function pw(){if(zc(tt)&&ot("#game-area")?.contains(document.activeElement)&&document.activeElement.blur(),["archive","restoreBook","confirmBook","eraseBook"].includes(Fe)){Os=null,Ut();return}let e=Fe==="revealed";Ff(),Fe&&["move","notes","find","equipment","assassinate","peek"].includes(Fe)&&Ut(),qn="012",Wi=null,e&&ce?.room.status==="playing"&&qe("private",Jr(ce,!1)),ce?.room.status==="playing"&&zc(tt)&&(An(),Dr())}function $t(e){clearTimeout(V2);let t=ot("#alerts");t.replaceChildren(),De.querySelector(".local-alert")?.remove();let r=De.open?document.createElement("div"):t;De.open&&(r.className="local-alert",r.role="status",De.append(r)),r.textContent=e,V2=setTimeout(()=>{r===t?r.replaceChildren():r.remove()},ce&&e.includes(" · ")?1500:3100)}function Ut(){wa=null,Os=null,Hs.disarm(),Fe==="move"&&ce&&(An(),Dr()),Fe="",Sa=null,De.close(),De.replaceChildren(),Hf(),Ji(),Uf?.isConnected&&Uf.focus({preventScroll:!0})}function qi(e=0,t=0){if(!Ps[e]?.items[t]||ce||Gt)return;Zi=e,Ta=t,di.pieces.auto(!1),qe("models",E2(Zi,Ta,Rt.avatar,Sr.matches,X2));let r=De.querySelector(".model-chip[aria-pressed=true]");if(r){let i=r.parentElement;i.scrollLeft=r.offsetLeft-i.offsetLeft-(i.clientWidth-r.clientWidth)/2}}function qe(e,t,r=!1){wa=null,document.body.classList.contains("chat-open")&&Tn(!1),De.open||(Uf=document.activeElement);let i=(De.querySelector(".setup-scroll")||De).scrollTop,n=e==="config"&&!De.open&&!!Vr.querySelector(".atlas-host"),a=Fe===e,s=a?document.activeElement:null,o=s?.dataset?.act,l=a&&e==="revealed"&&De.querySelector(".role-window"),c=a&&(e==="revealed"||e==="curtain")&&!!De.querySelector(".role-window.original");Fe==="config"&&e!=="config"&&Mt&&(Mt.expanded=!!De.querySelector("details")?.open),e!=="confirmBook"&&(Os=null),Fe=e,De.className=r?"wide":"",n&&De.classList.add("departing"),De.dataset.kind=e;let h=ce?.room.game?.duel&&e!=="leave",d=h?'<div class="duel-watch">'+he("clock",15)+'开枪结算还剩 <strong data-side-clock role="timer"></strong></div>':"";De.innerHTML=re("close",he("close",20),"tool dismiss",!1,'aria-label="关闭"')+d+t;let p=l&&De.querySelector(".role-window");if(p&&l.querySelector("[data-piece]")?.dataset.piece===p.querySelector("[data-piece]")?.dataset.piece&&l.querySelector(".role-live")?.textContent===p.querySelector(".role-live")?.textContent)p.replaceWith(l),l.parentElement.classList.add("updated");else if(c){let v=De.querySelector(".print-toggle");v&&Z2(v,!0)}h&&Q2(),De.open||De.showModal();let x=De.querySelector(".setup-scroll")||De;if(x.scrollTop=a?i:0,Hf(),Ji(),a){if(o){let m=[...De.querySelectorAll("button[data-act]:not(:disabled)")].find(u=>u.dataset.act===o&&u.dataset.i===s.dataset.i&&u.dataset.id===s.dataset.id&&u.dataset.dir===s.dataset.dir&&u.dataset.key===s.dataset.key&&u.dataset.value===s.dataset.value),g=m;if(e==="models"&&o==="pickModel"){let u=s.classList.contains("model-chip")?".model-chip[aria-pressed=true]":s.classList.contains("next")?".tool.next":".tool.prev";g=De.querySelector(u)||m}g?.focus({preventScroll:!0})}}else{let v=e==="join"&&De.querySelector("input:not([type=checkbox])")||De.querySelector("#dialog-title")||De.querySelector(".dismiss");v?.matches("h2,strong")&&(v.tabIndex=-1),v?.focus({preventScroll:!0})}["revealed","move","notes","find","equipment","assassinate","peek","restoreBook","confirmBook","eraseBook"].includes(e)?Hs.arm():Hs.disarm()}function Z2(e,t){e.closest(".role-window").classList.toggle("original",t),e.setAttribute("aria-pressed",String(t)),e.setAttribute("aria-label",t?"查看立体棋子":"查看原画"),e.innerHTML=he(t?"cube":"photo",15)+"<span>"+(t?"立体":"原画")+"</span>"}function Gf(){if(!(Fe==="config"&&Ki?.op==="create")){if(Fe==="resumePrompt"){Ut(),Vs();return}if(["restoreBook","confirmBook","bookOptions","eraseBook"].includes(Fe))return K2();if(Fe==="models"&&uu==="config"&&Mt&&!ce){uu="",qe("config",xn(Mt,Rt),!0),De.querySelector("[data-act=browse]")?.focus({preventScroll:!0});return}if(Fe==="world"&&!ce)return qe("config",xn(Mt,Rt),!0);if(Fe==="library"&&cu==="guide")return Nf("cipher",$o);if(Fe==="library"&&cu==="config"||Fe==="guide"&&$o==="config")return qe("config",xn(Mt,Rt),!0);Ut()}}De.addEventListener("cancel",e=>{e.preventDefault(),Gf()});De.addEventListener("click",e=>{if(e.target!==De)return;let t=De.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&Gf()});function En(){fi=!1,Yi=null,clearTimeout(ou),Bf(),Ei++,clearTimeout(kf),ce=null,hr=null,tt={},Vo=0,Ai=null,clearInterval(au),su="",Fo("lobby"),di.score(null),dr("seat",null,"sessionStorage"),dr("preset",null,"sessionStorage"),Ut(),document.title="圆桌密令 · 游戏大厅",document.body.classList.remove("chat-open"),ot("#connection").textContent="",Vs()}var Bs=V1(e=>{let t=Vr.querySelector(".atlas-host");if(!t||ce||Gt){Bs.stop();return}let r=Vr.querySelector(".welcome h1");r&&r.textContent!==e.title&&(r.textContent=e.title),t.dataset.sky!==e.id&&(t.dataset.sky=e.id),Ji()});function Wo(){!document.hidden&&Vr.querySelector(".atlas-host")?Bs.start():Bs.stop()}window.addEventListener("pageshow",Wo);window.addEventListener("pagehide",Bs.stop);window.addEventListener("online",Wo);document.addEventListener("visibilitychange",Wo);function Vs(){let e=ut?{active:Ai,linked:ti>0}:null;if(Ng(Vr,Rt,e))return Wo();Hf(),Vr.innerHTML=Fg(Rt,e,Lo()),Wo(),Ji()}function Gs(e){Rt={nickname:e.nickname,avatar:e.avatar},ti=e.revision||0,dr("profile",Rt),ut&&dr("revision",ti)}async function hu(){if(!ut?.exists())return;let e=++zs;try{let t=await $s({op:"book"});if(e!==zs||ce||Gt||hr)return;t.profile?Gs(t.profile):ti&&(ut.forget(),Gs(wc()),$t("原存档已失效，请重新保存名片。")),Ai=t.active,(!De.open||Ai)&&Vs()}catch{e===zs&&$t("云存档暂时无法连接，网络恢复后会重试。")}}async function $f(e){if(!ut){Gs(e);return}if(ti&&Rt.nickname===e.nickname&&Rt.avatar===e.avatar)return;++zs;let t=await $s({op:"save",nickname:e.nickname,avatar:e.avatar,revision:ti});Gs(t.profile)}function Y2(){Fs={...Rt},qe("profile",Hg(Rt,ut?{linked:!!ti}:null))}function K2(){!ut||ce||Gt||qe("archive",Z1(Rt,ti>0))}function J2(){++zs,ut.forget(),dr("profile",null),dr("revision",null),Rt=wc(),ti=0,Ai=null,ks=[null],Bo=null,En()}async function Go(e){if(Ho||Ki)return;let t=document.activeElement;Ho=!0,document.body.classList.add("busy"),t?.setAttribute("aria-busy","true");try{await e()}catch(r){r.code==="PROFILE_CHANGED"&&(await hu(),Fe==="profile"&&Y2()),$t(typeof r.code=="string"?r.message:"暂时连接不上云存档，请重试。")}finally{t?.removeAttribute("aria-busy"),document.body.classList.remove("busy"),Ho=!1}}async function If(e){if(!ut)return qe("history",Bg(pi("history",[]).filter(r=>Object.hasOwn(At,r.id))));let t={ok:!0,total:0,wins:0,before:null,entries:[]};return ut.exists()?Go(async()=>{let r=await $s({op:"history",before:e.at(-1)});ce||Gt||(ks=e,Bo=r.before,qe("history",Xd(Rt,r,e.length)),De.scrollTop=0)}):qe("history",Xd(Rt,t))}function mw(){!ut||!Ai?.token||ce||Gt||(++Ei,Ut(),hr=Ai.token,dr("seat",hr,"sessionStorage"),Ai=null,history.replaceState(null,"",$2),Vr.innerHTML='<main class="lobby">'+qf()+"</main>",jf())}function G2(e){Mt=kc(e),qe("config",xn(Mt,Rt),!0)}function Nf(e,t){$o=t;let r=e==="cipher"?re("library",he("book",16)+"实体版装备索引","inline physical-help"):"";qe("guide",$1(e)+r+`<div class="guide-bottom">${re("rulesBack",t==="game"?"回到桌面":t==="config"?"返回开桌设置":"开始游戏","primary",!1,'data-id="'+e+'"')}</div>`)}function gw(e){if(ut)return;let{room:t}=e,r=t.game,i=pi("history",[]);i.some(n=>n.key===r.gameId)||(i.unshift({key:r.gameId,id:t.settings.gameType,at:new Date().toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),count:t.players.length,...Yc(e)}),dr("history",i.slice(0,30)))}function Tn(e){let t=ot(".conversation");if(!t)return;e=!!e&&W2.matches;let r=document.body.classList.contains("chat-open");document.body.classList.toggle("chat-open",e),wn?.refresh();for(let i of Vr.querySelectorAll(".table-bar, #game-area, #personal, .chat-preview"))i.inert=e;e?(r||(nu=document.activeElement),t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),ot("#messages").scrollTop=ot("#messages").scrollHeight,ot(".chat-preview")?.classList.remove("unread"),t.focus({preventScroll:!0})):r&&(t.removeAttribute("role"),t.removeAttribute("aria-modal"),nu?.isConnected&&nu.focus({preventScroll:!0}),nu=null)}W2.addEventListener?.("change",()=>Tn(!1));document.addEventListener("keydown",e=>{if(e.key!=="Tab"||!document.body.classList.contains("chat-open"))return;let t=ot(".conversation"),r=Array.from(t.querySelectorAll('button:enabled,input:enabled,[tabindex="0"],#messages')).filter(a=>a.getClientRects().length),i=r[0],n=r.at(-1);(document.activeElement===t||document.activeElement===(e.shiftKey?i:n))&&(e.preventDefault(),(e.shiftKey?n:i)?.focus())});function vw(e){let t=ot(".chat-context"),r=e.room.game;if(!t)return;let i=r?.phase,n=e.room.status==="playing"&&(Rs(e)?.can||i==="vote"&&e.privateView.alive!==!1&&!e.privateView.voted||i==="select"&&r.captainId===e.me||i==="mission"&&r.selectedIds.includes(e.me)&&!e.privateView.missionSubmitted||i==="turn"&&r.actorId===e.me||i==="aim"&&r.actorId===e.me||(i==="keep"||i==="disclose")&&r.keeperId===e.me||i==="duel");if(t.hidden=!n,!n)return;let a={vote:"轮到你投票",select:"你是队长，请选队",mission:"轮到你出牌",turn:"轮到你行动",aim:"请确认指向",keep:"请选择保留的装备",disclose:"请选择要公开的底牌",duel:"开枪后等待表态"},s=Rs(e)?.can?uf:a[i];t.dataset.phase!==i&&(t.dataset.phase=i,t.innerHTML=he("flag",16)+"<span>"+s+"</span>回桌"+he("right",15))}function An(){tt={mode:"",player:"",slot:null,own:null,players:[],early:!1}}function Q2(){let e=De.querySelector("[data-side-clock]");if(!e)return;let t=Math.max(0,Math.ceil((Us-performance.now())/1e3)),r=t?t+" 秒":"结算中";e.textContent!==r&&(e.textContent=r),e.parentElement.classList.toggle("urgent",t<6)}function Wf(){clearInterval(au);let e=ot("[data-until]");if(!e){su="";return}let t=Math.max(0,ce.privateView?.remainingMs??Number(e.dataset.until)-Date.now()),r=ce.room.game.gameId+":"+e.dataset.until,i=performance.now()+t;Us=r===su?Math.min(Us,i):i,su=r;let n=ot(".deadline-line"),a=e.closest(".center-mark");function s(){let o=Math.max(0,Math.ceil((Us-performance.now())/1e3)),l=o?o+" 秒":"结算中";if(e.textContent!==l&&(e.textContent=l),De.open&&Q2(),n){let c=Math.min(1,Math.max(0,(Us-performance.now())/24e3));n.style.setProperty("--left",c),a?.style.setProperty("--life",c),a?.classList.toggle("urgent",o<6),n.classList.toggle("last",o<6)}(!o||!e.isConnected)&&clearInterval(au)}s(),Us>performance.now()&&(au=setInterval(s,200))}var fi=!1;function xw(e,t){let r=new Map;for(let i of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let n=i.dataset.piece;r.has(n)||r.set(n,[]),r.get(n).push(i)}if(e.innerHTML=t,!!r.size)for(let i of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let n=r.get(i.dataset.piece)?.shift();n&&n.dataset.side===i.dataset.side&&n.dataset.pose===i.dataset.pose&&i.replaceWith(n)}}function Dr(e=!1,t={}){let r=ot("#game-area"),{room:i,me:n}=ce,a=i.game,s=fi;di.score(i),fi=!1;let o=r.contains(document.activeElement)?document.activeElement.dataset:null,l=l2(ce,tt,Yi);if(r.source===l){lu(s);return}let c=new Set([...r.querySelectorAll(".crew-seat i")].map(d=>d.textContent));r.source=l,xw(r,l),lu(s);let h=r.querySelector(".actions .ack");if(!Sr.matches&&!document.hidden&&!De.open&&(t.received&&h?.classList.add("received"),t.seal&&r.querySelector('.stamp[data-i="'+t.seal+'"]')?.classList.add("sealed-now"),t.runoff&&r.querySelector(".scene-keys")?.classList.add("runoff"),a?.phase==="select"&&a.captainId===n&&tt.players.length))for(let d of r.querySelectorAll(".crew-seat"))c.has(d.querySelector("i").textContent)||d.classList.add("joined");Ji(),Wf(),e&&!wn&&i.status!=="settled"&&r.firstElementChild.classList.add("arrive"),o?.act&&[...r.querySelectorAll("button")].find(p=>p.dataset.act===o.act&&p.dataset.id===o.id&&p.dataset.i===o.i)?.focus({preventScroll:!0})}function ev(e){try{return yw(e),!0}catch(t){return console.error("Table view could not be rendered:",t.name),De.close(),De.replaceChildren(),Fe="",ce=null,hr=e.token,dr("seat",hr,"sessionStorage"),Vr.innerHTML='<main class="lobby"><h2>桌面暂时无法显示</h2>'+re("retry","重新载入本桌","primary")+re("home","返回大厅","secondary")+"</main>",!1}}function _w(e,t){let r=e.room.game;return r?r.phase==="duel"||r.currentSpeakerId===e.me&&t?.currentSpeakerId!==e.me||r.phaseId!==t?.phaseId&&(["vote","mission","speech","assassination"].includes(r.phase)||r.actorId===e.me||r.keeperId===e.me||r.captainId===e.me):!1}function yw(e){if(ce&&(e.token!==ce.token||e.version<ce.version))return;if(ce&&e.version===ce.version){e.room.game?.duel&&(ce=e,Wf());return}let t=ce,r=e.room.game,i=t?.room.game,n=e.room.settings.gameType;if(n==="cipher"&&r&&r.variant!=="harbour-1"){En(),$t(ut?"规则版本已更新，请刷新后再试。":"本机服务仍在使用旧规则，请从新版启动器进入。");return}let a=!ce||i?.gameId!==r?.gameId,s=a&&!fi,o=a||r?.phaseId!==i?.phaseId,l=n==="cipher"&&r,c=e.room.status==="settled";(a||!c)&&(Yi=null,clearTimeout(ou)),c&&!a&&!fi&&!Sr.matches&&!document.hidden&&t.room.status==="playing"&&(Yi=Vg(t,e),Yi&&(ou=setTimeout(j2,2500))),ce=e,(!hr||hr!==e.token)&&(hr=e.token,dr("seat",hr,"sessionStorage")),a&&(dr("preset",of(e.room.settings),"sessionStorage"),Ut(),cu="",Tn(!1),document.title=At[n].name+" · 圆桌密令",Fo(n),qn="012",Wi=null,Bs.stop(),Bf(),Vr.innerHTML=c2(e,$i));let h=l&&r.phase==="duel"&&(!i?.duel||i.duel.to!==r.duel.to||a);if((h||c&&(a||t?.room.status!=="settled"))&&(Tn(!1),Fe&&Fe!=="leave"&&Ut(),h&&ot("#alerts").replaceChildren()),l&&!e.privateView?.actions?.lock&&(qn="012",Wi=null),r?.phase==="vote"&&e.privateView?.voted&&!tt.early&&(tt.players=[],tt.approved=null,delete tt.ballot),i?.duel&&r&&!r.duel&&!c&&De.open&&De.querySelector("[data-side-clock]")){let _=!Ki&&["move","equipment"].includes(Fe);Ut(),_&&$t("开枪已结算，未提交的操作已收起")}if(Fe==="peek"&&o&&Ff(),(Fe==="world"||Fe==="seat")&&_w(e,i)&&Ut(),o){An();let _=wa&&l&&wa.gameId===r.gameId&&!h&&!r.duel&&e.privateView.alive&&!c;if((["assassinate","replace","seat","equipment-cover"].includes(Fe)||Fe==="move"&&!_||c)&&Ut(),l&&!_&&["equipment","notes"].includes(Fe)&&(e.privateView.alive!==t?.privateView.alive||i?.duel||h?Ut():Fe==="equipment"?z2(t.privateView,e.privateView)||qe("equipment",ko(e)):e.privateView.actions.keep?qe("equipment",ko(e,!0)):JSON.stringify(e.privateView.notes)!==JSON.stringify(t.privateView.notes)&&qe("notes",Zc(e))),c)gw(e),fi||Nt("done"),!Yi&&!Sr.matches&&cw(innerWidth*.42,innerHeight*.36,24);else if(l&&!a){let M=!fi&&k2(i,r,e.me);M&&Nt(M)}else if(!fi&&(a||r?.phase!==i?.phase||r?.actorId!==i?.actorId)){let M=a?"open":"phase";!a&&r?.phase==="mission_result"?M=r.lastMission.success?"crest":"dim":!a&&r?.phase==="vote_result"?M=r.lastVote.approved?"crest":"dim":!a&&r?.phase==="round_result"&&(M=r.lastVote.tied?"phase":"dim"),Nt(M)}}else!fi&&r?.phase==="speaking"&&r.currentSpeakerId===e.me&&i?.currentSpeakerId!==e.me&&Nt("phase");let d=yn(e),p=e.room.status==="playing",x=l?Jg(r,e.privateView):null,v=p&&(!l||x.file)?re("private",he("lock",16)+Wc(n),"private-action",!1,'title="点按打开，长按快速查看，松开收起"'):"",m=p&&x?.gear?re("equipment",he("case",16)+"装备","gear-action"):"",g=`<div class="my-seat">${br(d.avatar)}<span>${ke(d.nickname)}<small>${d.isHost?"房主":"玩家"} · ${e.room.players.indexOf(d)+1} 号位</small></span>${v}${m}</div>`,u=ot("#personal");u.source!==g&&(u.innerHTML=g,u.source=g);let y=e.room.players.filter(_=>_.bot).length;ot("#roster").textContent=e.room.players.length+" 人"+(y?" · "+y+" 位虚拟桌友":"");let f=p&&e.privateView?.alive===!1;ot("#talk input").disabled=ot("#talk button").disabled=f,ot("#talk input").placeholder=f?"出局后仅可旁观":"说点什么…",ot('.table-bar [data-act="notes"]')?.toggleAttribute("hidden",!p||!x?.notes),Dr(a||i?.phase!==r?.phase,U2(t,e)),u2(e,ot("#messages"),ot(".chat-preview"),document.body.classList.contains("chat-open")),vw(e),p&&s&&!h&&l&&e.privateView.actions.keep?qe("equipment-cover",o2()):p&&s&&!h?(Tn(!1),qe("private",Jr(e,!1))):p&&l&&["revealed","peek"].includes(Fe)&&JSON.stringify(t?.privateView?.files)!==JSON.stringify(e.privateView.files)?(Ff(),qe("private",Jr(e,!1))):p&&Fe==="revealed"&&o?l?qe("revealed",Jr(e,!0)):!l&&i?.phase!==r?.phase&&qe("revealed",Jr(e,!0)):(Fe==="log"||Fe==="round")&&Mw(),p&&l&&!a&&e.privateView.roleKey!==t.privateView.roleKey&&!h&&Fe!=="leave"&&(Tn(!1),qe("private",Jr(e,!1)),$t("你的档案发生变化，请重新确认身份")),p&&l&&Fe==="find"&&Sa&&!e.privateView.notes.some(_=>_.targetId===Sa.targetId&&_.slot===Sa.slot&&_.value===Sa.value&&_.turn===Sa.turn)&&(Ut(),$t("底牌已变化，这条线索已移除"))}async function $s(e){return ut?ut.call(e):Sc("/api/table",e)}function tv(){Vo=0,ot("#connection").textContent=""}function Xn(e=ut?1050:700){clearTimeout(kf),hr&&(kf=setTimeout(jf,document.hidden?15e3:e))}function rv(){let e=zg(ce?.room.settings||pi("preset",null,"sessionStorage"));En(),Mt=e,qe("expired",Og(e))}async function jf(){if(!hr)return;if(Lf){Xn();return}Lf=!0;let e=hr,t=Ei,r=tt.ballot==="checking"?ce?.room.game?.phaseId:null;try{let i=ut?ce?.version:void 0,n=await $s({op:"sync",token:e,version:i});if(t!==Ei||e!==hr)return;(Vo||!ce)&&(fi=!0),tv(),document.hidden||(n.unchanged?(fi=!1,ce?.version===n.version&&ce?.room.game?.duel&&Number.isFinite(n.remainingMs)&&(ce.privateView.remainingMs=n.remainingMs,Wf())):ev(n),r&&tt.ballot==="checking"&&n.version===ce?.version&&Oc(ce,r)&&(tt.ballot="retry",Dr()))}catch(i){if(t!==Ei||e!==hr)return;["NO_ROOM","NO_SESSION"].includes(i.code)?rv():(Vo++,ot("#connection").textContent="连接中断，正在重新连接…",!ce&&!ot("#reconnect")&&(Vr.innerHTML='<main class="lobby" id="reconnect">'+qf()+re("home","返回大厅","secondary")+"</main>"))}finally{Lf=!1;let i=ut?ce?.room.game?.duel?600:ce?.room.status==="settled"?2600:ce?.room.status==="waiting"?1350:1100:650;Xn(Math.min(7500,i*2**Vo))}}function qf(){return"<h2>正在回到房间…</h2>"}function bw(e){hi&&!hi.host.classList.contains("in-world")&&Vf();let t=hi,r=t?.enter(e),i=Array.from(De.children);for(let l of i)l.inert=!0;r&&De.classList.add("entering");let n=ot("#connection"),a="正在开桌…",s=setTimeout(()=>{!n.textContent&&Fe==="config"&&(n.textContent=a)},1100);function o(){clearTimeout(s),n.textContent===a&&(n.textContent="")}return{ready:r,received:o,finish(l){o(),De.classList.remove("entering");for(let c of i)c.inert=!1;!l&&r&&t.cancelEntry()}}}async function Xi(e,t={}){if(Ki)return!1;let r=e==="create"||e==="join",i={op:e,...t};r||(i.token=hr);let n=r?JSON.stringify(i):null;i.requestId=r&&Oo?.signature===n&&Date.now()-Oo.time<115e3?Oo.id:dw();let a=Ei;Ki=i,document.body.classList.add("busy");let s=document.activeElement;s?.setAttribute("aria-busy","true");let o;try{if(e==="create"&&Fe==="config"&&(o=bw(t.gameType)),r&&ut&&await $f({nickname:t.nickname,avatar:t.avatar}),o&&a!==Ei)return!1;let l=await $s(i);if(o?.received(),o?.ready&&a===Ei&&await o.ready,a!==Ei)return!1;if(Oo=null,e==="leave")return En(),!0;tv();let c=ev(l);return Xn(),c}catch(l){if(o?.finish(!1),o=null,a!==Ei)return!1;if(Fe==="config"&&s?.isConnected&&s.focus({preventScroll:!0}),r&&l.code==="ACTIVE_ROOM"&&l.active)return Ai=l.active,qe("resumePrompt",eg(Ai)),!1;l.code==="PROFILE_CHANGED"&&await hu();let c=typeof l.code=="string";return r&&!c&&(Oo={signature:n,id:i.requestId,time:Date.now()}),!r&&["NO_SESSION","NO_ROOM"].includes(l.code)?(e==="leave"?En():rv(),!1):e==="leave"&&!c?($t("连接中断，请稍后再试"),!1):(r||Xn(0),(e!=="play"||t.action!=="vote"||c&&!["TEMPORARY","NETWORK"].includes(l.code))&&$t(c?l.message:"网络连接失败，请重试"),!1)}finally{o?.finish(a===Ei),Ki=null,s?.removeAttribute("aria-busy"),document.body.classList.remove("busy")}}function ui(e,t={}){let r=ce.room.game,{phaseId:i,gameId:n}=r;if(e==="vote"){if(Ki||!Oc(ce,i)||["sending","checking"].includes(tt.ballot))return Promise.resolve(!1);An(),tt.ballot="sending",Dr()}return Xi("play",{action:e,payload:t,phaseId:i,gameId:n}).then(a=>{!a&&e==="vote"&&Oc(ce,i)&&(tt.ballot="checking",Dr(),Xn(0)),a&&ce?.room.game?.phaseId===i&&Nt("send");let s=a&&N2(e,r,ce?.room.game);return s&&!Fe&&$t(s),a})}function Mw(){let e=Fe==="round"?Vc(ce,q2):Gc(ce);if(!e||De.source===e)return;let t=[...De.querySelectorAll("details[open]")].map(n=>n.dataset.report),r=document.activeElement?.closest("details")?.dataset.report,i=De.scrollTop;qe(Fe,e),De.source=e;for(let n of De.querySelectorAll("[data-report]"))t.includes(n.dataset.report)&&(n.open=!0),n.dataset.report===r&&n.querySelector("summary")?.focus({preventScroll:!0});De.scrollTop=i}function Sw(){if($i=!$i,bf($i),Fo(Gt?"cipher":ce?.room.settings.gameType||"lobby"),dr("sound",$i),Nt(),Fe==="tools"){qe("tools",nf($i));return}let e=ot('[data-act="sound"]'),t=document.activeElement===e;e.outerHTML=Uc($i),t&&ot('[data-act="sound"]')?.focus({preventScroll:!0}),$t($i?"音效已开启":"音效已关闭")}function ww(){let{players:e,settings:t}=ce.room,r=Object.entries(At).filter(([i])=>i!==t.gameType).map(([i,n])=>{let a=e.length<n.min||e.length>n.max;return re("other",`<span class="mini-art">${bs(i)}</span><span>${n.name}<small>${n.min}–${n.max} 人${a?" · 当前人数不符":""}</small></span>${he("right")}`,"game-row",a,'data-id="'+i+'"')}).join("");qe("switch",`<div class="sheet"><h2 id="dialog-title">换个游戏</h2><p>保留本桌 ${e.length} 人，选好后直接开始下一局。</p>${r}</div>`)}function Tw(e){let{room:t}=ce,r=No(ce,tt);if(t.settings.gameType==="cipher")return tt.mode?Of(tt.mode,e):qe("seat",s2(ce,e));if(["team","vote","target"].includes(r.type)){if(tt.players.includes(e))tt.players=tt.players.filter(i=>i!==e);else if(r.type==="team"){if(tt.players.length===t.game.required){$t("队员已选满");return}tt.players.push(e)}else tt.players=[e];Nt("select"),Dr()}}async function Ew(){if(!ce){En();return}if(ce.room.status==="settled"){await Xi("leave");return}qe("leave",`<div class="sheet"><h2 id="dialog-title">离开房间？</h2><p>${ce.room.status==="playing"?"离开后无法重返本局。有其他真人在场时，虚拟桌友会接替你。":"你的座位会被释放。"}${yn(ce).isHost?"房主将自动交给下一位真人，最后一位离开后房间关闭。":""}</p>${re("close","留在桌边","primary")}${re("leave","确认离开","secondary")}</div>`)}function Aw(){let e=ot("#talk input"),t=e.value.trim();t&&Xi("chat",{text:t}).then(r=>{r&&(e.value.trim()===t&&(e.value=""),Nt("send"))})}var Ff=w2({canOpen(){return Ki||document.hidden||De.open||ce?.room.status!=="playing"||ce.privateView?.actions?.lock||ce.room.game?.duel?null:ce.room.game.gameId},reveal(){qe("peek",Jr(ce,!0))},conceal(){Fe==="peek"&&Ut()}});document.addEventListener("click",async e=>{let t=e.target.closest("button[data-act]");if(!t||t.disabled)return;let{act:r,id:i,i:n}=t.dataset;if(r.startsWith("pf-"))return nv(r.slice(3),t.dataset);if((Ki||Ho)&&!["close","sound","dismiss-chat"].includes(r))return;let a=ce?.room.settings.gameType;switch(r){case"retry":return location.reload();case"results":return j2();case"toolbox":return qe("tools",nf($i));case"camera":Ns=!Ns,dr("fixedView",Ns),lu(!1),$t(Ns?"已固定视角":"已开启自动运镜");return;case"sound":return Sw();case"models":return uu="lobby",Nt("open"),qi(1,0);case"browse":return Fe!=="config"?void 0:(uu="config",Nt("open"),qi(Number(n),0));case"compare":return Fe!=="models"||Zi>3?void 0:(X2=n==="1",Nt("select"),qi(Zi,Ta));case"section":return Nt("select"),qi(Number(n),0);case"pickModel":return Nt("select"),qi(Zi,Number(n));case"adopt":{let s=us(Zi,Ta);if(Fe!=="models"||s<0||Number(n)!==s)return;let o=Rt.nickname===oi[Rt.avatar]?oi[s]:Rt.nickname;return Go(async()=>{await $f({nickname:o,avatar:s}),Vs(),Nt("open"),Fe==="models"&&qi(Zi,Ta)})}case"homePiece":{let s=De.querySelector("[data-act=spinPiece]");return di.pieces.auto(!1),s&&(s.setAttribute("aria-pressed","false"),s.querySelector("span").textContent="自动旋转"),di.pieces.turn()}case"spinPiece":{let s=di.pieces.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"togglePrint":{Z2(t,!t.closest(".role-window").classList.contains("original")),Ji();return}case"curtain":{let s=A2(ce?.room,ce?.messages||[],Number(n));if(!s)return;Nt("select"),qe("curtain",s),De.scrollTop=0;return}case"world":return Fe==="config"&&(Mt.expanded=!!De.querySelector("details")?.open),Object.hasOwn(At,i)?(Nt("open"),qe("world",zo(i,!!ce,Sr.matches,Ds(ce?.room)?.caption,!0,ce?0:Mt.count))):void 0;case"showIsland":case"showTable":return Fe!=="world"?void 0:(zf(),qe("world",zo(a||Mt.id,!!ce,Sr.matches,Ds(ce?.room)?.caption,r==="showTable",ce?0:Mt.count)));case"rotate":{let s=De.querySelector(".observatory")?.dataset.id;if(!s)return;let o=Number(t.dataset.dir);return o?di.spin(s,o*Math.PI/4):(zf(),di.reset(s)),Nt("select")}case"autoOrbit":{let s=di.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"close":return Gf();case"manual":return iv();case"exitManual":return dr("paper-open",null,"sessionStorage"),Gt=null,ji=[],En(),qe("config",xn(Mt,Rt),!0);case"library":return cu=Fe,qe("library",S2());case"move":return Of(t.dataset.command);case"equipment":return qe("equipment",ko(ce));case"notes":return qe("notes",Zc(ce));case"checkSeat":return Of("inspect",i);case"sameAim":return ui("aim",{targetId:ce.room.game.seats.find(s=>s.id===ce.me).markId});case"sortFile":{let s=Number(n);if(Wi==null)Wi=s;else{let o=[...qn];[o[s],o[Wi]]=[o[Wi],o[s]],qn=o.join(""),Wi=null}return qe("revealed",Jr(ce,!0,qn,Wi))}case"lock":return Ut(),ui("lock",{order:qn});case"keep":return Fe==="equipment"&&ce.privateView.actions.keep?.some(s=>s.item===i)?av("keep",{item:i},t):void 0;case"pickFile":return Cw(t);case"cancelMove":return Ut(),An(),Dr();case"commit":return Rw();case"choose":return Nt("step"),G2(i);case"instructions":return Nf(i,"lobby");case"history":return If([null]);case"older":return Bo?If([...ks,Bo]):void 0;case"newer":return ks.length>1?If(ks.slice(0,-1)):void 0;case"profile":case"editCard":return Y2();case"archive":return K2();case"resume":return mw();case"restoreBook":return qe("restoreBook",Y1(!!ti));case"useBook":{if(Fe!=="confirmBook"||!Os||!ut)return;++zs;let s=Os;try{ut.use(s.key)}catch(o){return $t(o.message)}Gs(s.profile),ks=[null],Bo=null,En(),Ai=s.active,Vs(),$t("已恢复名片和对局记录");return}case"copyBook":{if(Fe!=="archive"||!ti||!ut?.key())return;try{await navigator.clipboard.writeText(ut.key()),$t("存档码已复制。请妥善保存，不要转发。")}catch{$t("请点「显示存档码」后手动复制。")}return}case"revealBook":{if(Fe!=="archive"||!ti||!ut?.key())return;let s=ot("#backup-value"),o=s.parentElement.hidden;s.parentElement.hidden=!o,t.setAttribute("aria-pressed",String(o)),t.innerHTML=he("eye",16)+(o?"隐藏存档码":"显示存档码"),s.value=o?ut.key():"",o?(s.select(),Hs.arm()):Hs.disarm();return}case"bookOptions":return qe("bookOptions",J1());case"erasePrompt":return qe("eraseBook",Q1());case"forgetBook":ut&&Fe==="bookOptions"&&(J2(),$t("已在本机退出，原云存档仍保留。"));return;case"avatarGroup":return Fe!=="profile"||t.getAttribute("aria-pressed")==="true"?void 0:(De.querySelectorAll(".look-tab").forEach(s=>s.setAttribute("aria-pressed",s===t)),ot("#looks").innerHTML=cf(Fs.avatar,n==="1"),Nt("select"));case"avatar":{if(Fe!=="profile"||!xo(Number(n)))return;let s=ot("#nickname");return s.value===oi[Fs.avatar]&&(s.value=oi[n]),Fs.avatar=Number(n),ot("#pawn-choice").innerHTML=lf(Fs.avatar),Ji(),De.querySelectorAll(".avatar-option").forEach(o=>o.setAttribute("aria-pressed",o===t)),Nt()}case"restoreTable":return Fe==="expired"&&Mt?qe("config",xn(Mt,Rt),!0):void 0;case"join":return qe("join",Nc(Rt,"",!!ut));case"rules":return Nf(a||Mt.id,a?"game":"config");case"rulesBack":return $o==="game"?Ut():$o==="config"?qe("config",xn(Mt,Rt),!0):G2(i);case"speechMode":{if(Fe!=="config"||Mt.id==="cipher")return;Mt.options.free=i==="free";for(let s of De.querySelectorAll(".speech-options button"))s.setAttribute("aria-pressed",String(s===t));return Nt("select")}case"setCount":{if(Fe!=="config")return;let{min:s,max:o}=At[Mt.id],l=Number(n);return!Number.isInteger(l)||l<s||l>o||l===Mt.count?void 0:(Mt.count=l,Mt.expanded=!!De.querySelector("details")?.open,qe("config",xn(Mt,Rt),!0),Nt("select"))}case"quick":case"create":{if(Fe!=="config"||!De.open||!Mt||ce||Gt||!De.contains(t))return;let{id:s,count:o}=Mt,l=sf(Mt);await Xi("create",{gameType:s,count:o,settings:l,...Rt,quick:r==="quick"});return}case"invite":{let s=["127.0.0.1","localhost","[::1]"].includes(location.hostname),o=jd(location.href,ce.code,ut?a:null);return qe("invite",`<div class="sheet"><h2 id="dialog-title">邀请同桌</h2>
        <p>${ut?"朋友可在微信输入房间号，也可以通过链接在网页入座。":s?"当前是本机试玩。可在新标签页打开链接，模拟另一位玩家。若要用多部手机，请用局域网入口开桌。":"把链接分享给同一网络的朋友。打开后只需确认昵称，就能入座。"}</p>
        <label for="invite-link">房间号　${ce.code}</label>
        <input class="field" id="invite-link" value="${ke(o)}" readonly>
        ${re("copy-link",he("copy")+"复制邀请链接","primary")}
        ${ut&&navigator.share?re("sendInvite","系统分享","secondary"):""}</div>`)}case"sendInvite":{if(!ut||Fe!=="invite"||!navigator.share||!ce)return;try{await navigator.share({title:At[a].name+" · 圆桌密令",text:"一起玩"+At[a].name+" · 房间号 "+ce.code,url:jd(location.href,ce.code,a)})}catch(s){s.name!=="AbortError"&&$t("可改用复制邀请链接")}return}case"copy-link":{let s=ot("#invite-link");s.focus(),s.select();try{await navigator.clipboard.writeText(s.value),$t("已复制邀请链接")}catch{$t("链接已选中，可长按或用快捷键复制")}return}case"copy":try{await navigator.clipboard.writeText(ce.code),$t("已复制房间号 "+ce.code)}catch{$t("在相同网页输入房间号 "+ce.code)}return;case"exit":case"home":return Ew();case"addBot":case"start":case"leave":case"rematch":return Xi(r);case"ready":return Xi("ready",{ready:!yn(ce).ready});case"replacePrompt":{let s=ce.room.players.find(l=>l.id===i&&l.disconnected);if(!s)return;let o=ce.room.status==="waiting";return qe("replace",`<div class="sheet"><h2 id="dialog-title">${o?"移出":"替换"}离线玩家？</h2>
        <p>${ke(s.nickname)} 已超过 90 秒未连接。${o?"移出后座位将空出。":"将由虚拟桌友接手，原玩家无法再回到本局。"}${s.isHost?"你将成为新房主。":""}此操作无法撤销。</p>
        ${re("replace",o?"确认移出":"确认替换","danger",!1,'data-id="'+i+'"')}${re("close","再等等","secondary")}</div>`)}case"replace":return Ut(),Xi("replace",{targetId:i,gameId:ce.room.game?.gameId||""});case"removeBot":return Xi("removeBot",{targetId:i});case"switch":return ww();case"other":return Xi("rematch",{gameType:i});case"log":return De.source=Gc(ce),qe("log",De.source);case"round":{let s=Vc(ce,Number(n));if(!s)return;q2=Number(n),De.source=s,Nt("select"),qe("round",s),De.scrollTop=0;return}case"discussion":return Tn(!0);case"dismiss-chat":return Tn(!1);case"private":return qe("private",Jr(ce,!1));case"reveal":return Wi=null,Nt("open"),qe("revealed",Jr(ce,!0,qn));case"early":return Ut(),tt.early=!0,tt.players=[],Dr();case"cancelEarly":return An(),Dr();case"guestInfo":{let s=h2(ce,i);s&&qe("seat",s);return}case"seat":return Tw(i);case"vote":return ui("vote",{targetId:tt.players[0]});case"clearTeam":return No(ce,tt).type!=="team"?void 0:(tt.players=[],Nt("select"),Dr(),ot(".seat.selectable")?.focus({preventScroll:!0}));case"team":return ui("selectTeam",{selectedIds:tt.players});case"approve":case"reject":{let s=r==="approve";return tt.approved=tt.approved===s?null:s,Nt("select"),Dr()}case"submitVote":return typeof tt.approved=="boolean"&&ui("vote",{approved:tt.approved});case"undoSpeech":case"endTalk":return ui(r,{});case"success":case"sabotage":return ui("mission",{success:r==="success"});case"target":{let s=ce.room.players.find(o=>o.id===tt.players[0]);return s?qe("assassinate",`<div class="sheet"><h2 id="dialog-title">确认刺杀${ke(s.nickname)}？</h2><p>猜错则好人获胜。确认后本局立即结束，无法撤销。</p>
        ${re("assassinate","确认刺杀","danger")}${re("close","重新选择","secondary")}</div>`):void 0}case"assassinate":return Ut(),ui("assassinate",{targetId:tt.players[0],early:tt.early});case"speak":return Rs(ce)?.can&&ui(a==="undercover"?"finishSpeech":"speechDone",{})}});document.addEventListener("input",e=>{if(e.target.id==="confirm-erase"&&(ot("#erase-book .danger").disabled=e.target.value!=="删除"),e.target.id==="find-item"){let t=new Set(y2(e.target.value).map(i=>i[1])),r=Array.from(De.querySelectorAll("details"));r.forEach(i=>{i.hidden=!t.has(i.dataset.item)}),ot("#match-count").textContent=t.size+" / "+r.length,De.querySelector(".no-hits").hidden=t.size>0}e.target.id==="room-number"&&(e.target.value=e.target.value.replace(/\D/g,"").slice(0,6),ot("#join .primary").disabled=e.target.value.length!==6)});document.addEventListener("change",e=>{Fe==="config"&&e.target.dataset.opt&&(Mt.options[e.target.dataset.opt]=e.target.checked,De.querySelector(".lineup").innerHTML=af(Mt),Nt("select"))});document.addEventListener("submit",async e=>{if(e.preventDefault(),Ki||Ho)return;let t=e.target;if(t.id==="restore-book"&&ut&&Fe==="restoreBook")return Go(async()=>{let n=await ut.preview(t.elements.pass.value);Fe!=="restoreBook"||!t.isConnected||document.hidden||(Os=n,qe("confirmBook",K1(n.profile)))});if(t.id==="erase-book"&&ut&&Fe==="eraseBook"&&t.elements.confirm.value==="删除")return Go(async()=>{await $s({op:"erase",confirm:"erase-my-archive"}),J2(),$t("你的云存档已删除")});if(t.id==="talk")return Aw();if(t.id==="seat-name")return nv("name",{value:t.elements.nickname.value});let r=t.elements.nickname?.value.trim();if(!r||!r.replace(/[<>]/g,"").trim())return $t("请输入昵称");let i={nickname:r.replace(/[<>]/g,"").trim(),avatar:t.id==="join"?Rt.avatar:Fs.avatar};if(t.id==="join"){if(!await Xi("join",{...i,code:t.elements.code.value}))return;history.replaceState(null,"",$2)}if(t.id==="join"&&!ut&&Gs(i),t.id==="profile")return Go(async()=>{await $f(i),t.isConnected&&Ut(),Vs(),$t(ut?"名片已保存到云端":"名片已更新")})});function zf(){di.auto(!1);let e=De.querySelector(".auto-orbit");e&&(e.setAttribute("aria-pressed","false"),e.querySelector("span").textContent="自动旋转")}Sr.addEventListener?.("change",()=>{if(Sr.matches&&zf(),Fe==="config"&&Vf(),ce&&lu(!0),Fe==="models"&&qi(Zi,Ta),Fe==="world"){let e=ce?.room.settings.gameType||Mt.id,t=!!De.querySelector(".complete-board");qe("world",zo(e,!!ce,Sr.matches,Ds(ce?.room)?.caption,t,ce?0:Mt.count))}});document.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){if(Fe==="models"){e.preventDefault();let t=Ps[Zi].items.length;qi(Zi,(Ta+t+(e.key==="ArrowLeft"?-1:1))%t);return}if(Fe==="curtain"){e.preventDefault(),De.querySelectorAll("[data-act=curtain]")[e.key==="ArrowLeft"?0:1]?.click();return}Fe==="world"&&(e.preventDefault(),di.spin(De.querySelector(".observatory").dataset.id,(e.key==="ArrowLeft"?-1:1)*Math.PI/5))}});document.addEventListener("visibilitychange",()=>{document.hidden?(fi=!!hr,Fe==="seat"&&Ut(),Xn()):hr&&Xn(0)});window.addEventListener("online",()=>{hr?Xn(0):Gt||hu()});window.addEventListener("storage",e=>{ut&&(e.key===ut.storageName||e.key===null)&&(dr("seat",null,"sessionStorage"),dr("profile",null),dr("revision",null),location.reload())});document.addEventListener("keydown",e=>{e.key==="Escape"&&!De.open&&Tn(!1)});if(hr)Vr.innerHTML='<main class="lobby">'+qf()+"</main>",jf();else{En();let e=new URL(location.href).searchParams,t=e.get("room"),r=pi("paper-open",null,"sessionStorage");if(/^\d{6}$/.test(t||""))qe("join",Nc(Rt,t,!!ut));else if(e.get("view")==="join")qe("join",Nc(Rt,"",!!ut));else if(e.get("view")==="court")qi(1,0);else if(e.get("view")==="models")qi(cr(Rt.avatar).chapter,cr(Rt.avatar).index);else if(Object.hasOwn(At,e.get("table")||"")){let i=e.get("table"),n=At[i],a=Number(e.get("count")),s=Number.isInteger(a)&&a>=n.min&&a<=n.max?a:5;Mt=kc(i,s),qe("world",zo(i,!1,Sr.matches,"",!0,s))}else Number.isInteger(r)&&r>=4&&r<=8&&(Mt=kc("cipher",r),iv());Gt||hu()}function iv(e=!1){Ut();let t=Mt.count,r=pi("assistant."+t,pi("assistant",null,"sessionStorage"),"sessionStorage");Gt=!e&&r?.count===t&&r.players?.length===t?r:wf(t),dr("paper-open",t,"sessionStorage");let i=pi("undo."+t,[],"sessionStorage");ji=Array.isArray(i)&&!e?i.filter(n=>n?.count===t&&n.players?.length===t).slice(-50):[],Bs.stop(),Fo("cipher"),document.title="实体桌助手 · 无间风云",Vr.innerHTML=Tf(Gt,ji.length>0),Ji()}function nv(e,{i:t,value:r}){if(Gt){if(e==="edit")return iu=Number(t),qe("manualSeat",Ef(Gt,iu));if(e==="reset")return qe("reset",`<div class="sheet"><h2 id="dialog-title">重新摆桌？</h2><p>将重置本桌公开标记，保留称呼。可撤销上一步。</p>
      ${re("pf-new","确认重置","primary")}${re("close","取消","secondary")}</div>`);if(e==="undo"){if(!ji.length)return;Gt=ji.pop()}else{let i=e==="new"?wf(Gt.count):M2(Gt,e,iu,r);if(i===Gt)return;e==="new"&&(i.players.forEach((n,a)=>{n.name=Gt.players[a].name}),Ut()),ji.push(Gt),ji.length>50&&ji.shift(),Gt=i}dr("assistant."+Gt.count,Gt,"sessionStorage"),dr("undo."+Gt.count,ji,"sessionStorage"),Vr.innerHTML=Tf(Gt,!!ji.length),Ji(),(e==="give"||e==="name"||e==="coffee")&&Ut(),Fe==="manualSeat"&&qe("manualSeat",Ef(Gt,iu)),Nt(e==="next"?"phase":"select")}}function Of(e,t=""){let r=ce?.privateView?.actions?.[e];if(!r?.length)return Ut(),$t("当前行动已更新，请重新选择");if(e==="pass")return ui("pass");if(e==="fire"&&(t=r[0].targetId),!(t&&!r.some(i=>i.targetId===t))){if(Ut(),An(),tt.mode=e,tt.player=t,!t&&r.some(i=>i.targetId)){Dr();return}qe("move",Xc(ce,tt).html)}}function Cw(e){if(Fe!=="move"||e.disabled)return;let{key:t,i:r}=e.dataset,i=Number(r);if(!["own","slot","recipient"].includes(t)||tt[t]===i)return;Hs.arm(),tt[t]=i;let{ready:n,message:a}=Xc(ce,tt);for(let o of De.querySelectorAll('[data-act="pickFile"]')){let l=tt[o.dataset.key]===Number(o.dataset.i);o.setAttribute("aria-pressed",String(l)),o.classList.toggle("chosen",l)}let s=De.querySelector("[data-cost]");s&&(s.textContent=a),De.querySelector('[data-act="commit"]').disabled=!n}async function av(e,t,r){let i=Rf(e,t),n=ce.room.game,a=wa={gameId:n.gameId},s=r?.closest(".kit-list>div"),o=r||De.querySelector('[data-act="commit"]'),l=o.textContent;o.textContent=i==="kept"?"正在收好…":i==="equipment"?"正在领取…":"正在查验…",s?.classList.add("keeping"),De.classList.add("submitting");let c=await ui(e,t);if(a!==wa)return;wa=null,o.textContent=l,De.classList.remove("submitting"),s?.classList.remove("keeping");let h=ce?.room.game;if(document.hidden||h?.gameId!==n.gameId||h.duel||ce.room.status!=="playing"||!ce.privateView.alive){Ut();return}if(!c){n.phaseId!==h.phaseId&&Ut();return}if(An(),Dr(),i==="notes")return qe("notes",Zc(ce));if(i==="find"){let d=F2(ce,t);if(d)return Sa=d,qe("find",a2(ce,d))}else if(i==="equipment")return qe("equipment",ko(ce,!0));if(Ut(),i==="kept"&&ce.privateView.hand[0]?.id===t.item&&!Sr.matches){let d=ot(".my-seat .gear-action");d?.classList.add("stowed"),d?.addEventListener("animationend",()=>d.classList.remove("stowed"),{once:!0})}}async function Rw(){if(Fe!=="move")return;let{ready:e}=Xc(ce,tt);if(!e)return;let t=tt.mode,r=ce.room.game.gameId;if(Rf(t,e))return av(t,e);Ut(),An(),Dr(),!(!await ui(t,e)||ce?.room.game?.gameId!==r||ce.room.status!=="playing"||ce.room.game.duel||document.hidden)&&(e.item==="split"||e.item==="swap")&&qe("private",Jr(ce,!1))}
