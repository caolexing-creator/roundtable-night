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
*/var yv=0,tp=1,bv=2,om=1,Yh=2,an=3,Fn=0,_i=1,ci=2,Un=0,Pr=1,Dr=2,ip=3,rp=4,Mv=5,ia=100,Sv=101,wv=102,Tv=103,Ev=104,Av=200,Cv=201,Rv=202,Lv=203,nh=204,ah=205,Iv=206,Pv=207,Dv=208,Uv=209,kv=210,Nv=211,Fv=212,zv=213,Ov=214,sh=0,oh=1,lh=2,Qa=3,ch=4,uh=5,hh=6,dh=7,Kh=0,Bv=1,Hv=2,kn=0,Vv=1,Gv=2,$v=3,Wv=4,jv=5,qv=6,Xv=7,lm=300,es=301,ts=302,fh=303,ph=304,zl=306,mh=1e3,na=1001,gh=1002,Ki=1003,Zv=1004,Jo=1005,sr=1006,Mu=1007,aa=1008,Ur=1009,cm=1010,um=1011,ao=1012,Jh=1013,ln=1014,sn=1015,uo=1016,Qh=1017,ed=1018,so=1020,hm=35902,dm=35899,fm=1021,pm=1022,_r=1023,oo=1026,lo=1027,mm=1028,td=1029,gm=1030,id=1031,rd=1033,Tl=33776,El=33777,Al=33778,Cl=33779,vh=35840,xh=35841,_h=35842,yh=35843,bh=36196,Mh=37492,Sh=37496,wh=37808,Th=37809,Eh=37810,Ah=37811,Ch=37812,Rh=37813,Lh=37814,Ih=37815,Ph=37816,Dh=37817,Uh=37818,kh=37819,Nh=37820,Fh=37821,zh=36492,Oh=36494,Bh=36495,Hh=36283,Vh=36284,Gh=36285,$h=36286,Pl=2300,Wh=2301,Su=2302,np=2400,ap=2401,sp=2402,Yv=3200,Kv=3201,vm=0,Jv=1,Dn="",li="srgb",is="srgb-linear",Dl="linear",Bt="srgb",Ra=7680,op=519,Qv=512,ex=513,tx=514,xm=515,ix=516,rx=517,nx=518,ax=519,jh=35044,un=35048,lp="300 es",Ir=2e3,Ul=2001,ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let n=r.indexOf(t);n!==-1&&r.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let n=0,a=r.length;n<a;n++)r[n].call(this,e);e.target=null}}},Ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wu=Math.PI/180,qh=180/Math.PI;function Nn(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Ri[e&255]+Ri[e>>8&255]+Ri[e>>16&255]+Ri[e>>24&255]+"-"+Ri[t&255]+Ri[t>>8&255]+"-"+Ri[t>>16&15|64]+Ri[t>>24&255]+"-"+Ri[i&63|128]+Ri[i>>8&255]+"-"+Ri[i>>16&255]+Ri[i>>24&255]+Ri[r&255]+Ri[r>>8&255]+Ri[r>>16&255]+Ri[r>>24&255]).toLowerCase()}function At(e,t,i){return Math.max(t,Math.min(i,e))}function sx(e,t){return(e%t+t)%t}function Tu(e,t,i){return(1-i)*e+i*t}function Lr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Ht(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var ot=class _m{constructor(t=0,i=0){_m.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6],this.y=n[1]*i+n[4]*r+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=At(this.x,t.x,i.x),this.y=At(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=At(this.x,t,i),this.y=At(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(At(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),n=Math.sin(i),a=this.x-t.x,s=this.y-t.y;return this.x=a*r-s*n+t.x,this.y=a*n+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,n,a,s){let o=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],d=n[a+0],f=n[a+1],x=n[a+2],v=n[a+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(s===1){e[t+0]=d,e[t+1]=f,e[t+2]=x,e[t+3]=v;return}if(h!==v||o!==d||l!==f||c!==x){let m=1-s,g=o*d+l*f+c*x+h*v,u=g>=0?1:-1,y=1-g*g;if(y>Number.EPSILON){let _=Math.sqrt(y),M=Math.atan2(_,g*u);m=Math.sin(m*M)/_,s=Math.sin(s*M)/_}let p=s*u;if(o=o*m+d*p,l=l*m+f*p,c=c*m+x*p,h=h*m+v*p,m===1-s){let _=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=_,l*=_,c*=_,h*=_}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,n,a){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],h=n[a],d=n[a+1],f=n[a+2],x=n[a+3];return e[t]=s*x+c*h+o*f-l*d,e[t+1]=o*x+c*d+l*h-s*f,e[t+2]=l*x+c*f+s*d-o*h,e[t+3]=c*x-s*h-o*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,n=e._z,a=e._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),h=s(n/2),d=o(i/2),f=o(r/2),x=o(n/2);switch(a){case"XYZ":this._x=d*c*h+l*f*x,this._y=l*f*h-d*c*x,this._z=l*c*x+d*f*h,this._w=l*c*h-d*f*x;break;case"YXZ":this._x=d*c*h+l*f*x,this._y=l*f*h-d*c*x,this._z=l*c*x-d*f*h,this._w=l*c*h+d*f*x;break;case"ZXY":this._x=d*c*h-l*f*x,this._y=l*f*h+d*c*x,this._z=l*c*x+d*f*h,this._w=l*c*h-d*f*x;break;case"ZYX":this._x=d*c*h-l*f*x,this._y=l*f*h+d*c*x,this._z=l*c*x-d*f*h,this._w=l*c*h+d*f*x;break;case"YZX":this._x=d*c*h+l*f*x,this._y=l*f*h+d*c*x,this._z=l*c*x-d*f*h,this._w=l*c*h-d*f*x;break;case"XZY":this._x=d*c*h-l*f*x,this._y=l*f*h-d*c*x,this._z=l*c*x+d*f*h,this._w=l*c*h+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],n=t[8],a=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],d=i+s+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-o)*f,this._y=(n-l)*f,this._z=(a-r)*f}else if(i>s&&i>h){let f=2*Math.sqrt(1+i-s-h);this._w=(c-o)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(n+l)/f}else if(s>h){let f=2*Math.sqrt(1+s-i-h);this._w=(n-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(o+c)/f}else{let f=2*Math.sqrt(1+h-i-s);this._w=(a-r)/f,this._x=(n+l)/f,this._y=(o+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,n=e._z,a=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+a*s+r*l-n*o,this._y=r*c+a*o+n*s-i*l,this._z=n*c+a*l+i*o-r*s,this._w=a*c-i*s-r*o-n*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,n=this._z,a=this._w,s=a*e._w+i*e._x+r*e._y+n*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=i,this._y=r,this._z=n,this;let o=1-s*s;if(o<=Number.EPSILON){let f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*n+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,s),h=Math.sin((1-t)*c)/l,d=Math.sin(t*c)/l;return this._w=a*h+this._w*d,this._x=i*h+this._x*d,this._y=r*h+this._y*d,this._z=n*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class ym{constructor(t=0,i=0,r=0){ym.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(cp.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(cp.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,n=this.z,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6]*n,this.y=a[1]*i+a[4]*r+a[7]*n,this.z=a[2]*i+a[5]*r+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,n=this.z,a=t.elements,s=1/(a[3]*i+a[7]*r+a[11]*n+a[15]);return this.x=(a[0]*i+a[4]*r+a[8]*n+a[12])*s,this.y=(a[1]*i+a[5]*r+a[9]*n+a[13])*s,this.z=(a[2]*i+a[6]*r+a[10]*n+a[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,n=this.z,a=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*n-o*r),h=2*(o*i-a*n),d=2*(a*r-s*i);return this.x=i+l*c+s*d-o*h,this.y=r+l*h+o*c-a*d,this.z=n+l*d+a*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,n=this.z,a=t.elements;return this.x=a[0]*i+a[4]*r+a[8]*n,this.y=a[1]*i+a[5]*r+a[9]*n,this.z=a[2]*i+a[6]*r+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=At(this.x,t.x,i.x),this.y=At(this.y,t.y,i.y),this.z=At(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=At(this.x,t,i),this.y=At(this.y,t,i),this.z=At(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,n=t.y,a=t.z,s=i.x,o=i.y,l=i.z;return this.x=n*l-a*o,this.y=a*s-r*l,this.z=r*o-n*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return Eu.copy(this).projectOnVector(t),this.sub(Eu)}reflect(t){return this.sub(Eu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(At(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,n=this.z-t.z;return i*i+r*r+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let n=Math.sin(i)*t;return this.x=n*Math.sin(r),this.y=Math.cos(i)*t,this.z=n*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=n,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Eu=new X,cp=new yr,mt=class bm{constructor(t,i,r,n,a,s,o,l,c){bm.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,n,a,s,o,l,c)}set(t,i,r,n,a,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=i,h[4]=a,h[5]=l,h[6]=r,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,n=i.elements,a=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],h=r[4],d=r[7],f=r[2],x=r[5],v=r[8],m=n[0],g=n[3],u=n[6],y=n[1],p=n[4],_=n[7],M=n[2],b=n[5],S=n[8];return a[0]=s*m+o*y+l*M,a[3]=s*g+o*p+l*b,a[6]=s*u+o*_+l*S,a[1]=c*m+h*y+d*M,a[4]=c*g+h*p+d*b,a[7]=c*u+h*_+d*S,a[2]=f*m+x*y+v*M,a[5]=f*g+x*p+v*b,a[8]=f*u+x*_+v*S,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return i*s*h-i*o*c-r*a*h+r*o*l+n*a*c-n*s*l}invert(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,f=o*l-h*a,x=c*a-s*l,v=i*d+r*f+n*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/v;return t[0]=d*m,t[1]=(n*c-h*r)*m,t[2]=(o*r-n*s)*m,t[3]=f*m,t[4]=(h*i-n*l)*m,t[5]=(n*a-o*i)*m,t[6]=x*m,t[7]=(r*l-c*i)*m,t[8]=(s*i-r*a)*m,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,n,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(r*l,r*c,-r*(l*s+c*o)+s+t,-n*c,n*l,-n*(-c*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(Au.makeScale(t,i)),this}rotate(t){return this.premultiply(Au.makeRotation(-t)),this}translate(t,i){return this.premultiply(Au.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let n=0;n<9;n++)if(i[n]!==r[n])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Au=new mt;function Mm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function kl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function ox(){let e=kl("canvas");return e.style.display="block",e}var up={};function co(e){e in up||(up[e]=!0,console.warn(e))}function lx(e,t,i){return new Promise(function(r,n){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:n();break;case e.TIMEOUT_EXPIRED:setTimeout(a,i);break;default:r()}}setTimeout(a,i)})}var hp=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dp=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cx(){let e={enabled:!0,workingColorSpace:is,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===Bt&&(n.r=on(n.r),n.g=on(n.g),n.b=on(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Bt&&(n.r=Ja(n.r),n.g=Ja(n.g),n.b=Ja(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Dn?Dl:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return co("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return co("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(n,a)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[is]:{primaries:t,whitePoint:r,transfer:Dl,toXYZ:hp,fromXYZ:dp,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:t,whitePoint:r,transfer:Bt,toXYZ:hp,fromXYZ:dp,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),e}var Ut=cx();function on(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ja(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var La,ux=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{La===void 0&&(La=kl("canvas")),La.width=e.width,La.height=e.height;let r=La.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=La}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=kl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),n=r.data;for(let a=0;a<n.length;a++)n[a]=on(n[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(on(t[i]/255)*255):t[i]=on(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hx=0,nd=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hx++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let a=0,s=r.length;a<s;a++)r[a].isDataTexture?n.push(Cu(r[a].image)):n.push(Cu(r[a]))}else n=Cu(r);i.url=n}return t||(e.images[this.uuid]=i),i}};function Cu(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ux.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dx=0,Ru=new X,br=class Rl extends ns{constructor(t=Rl.DEFAULT_IMAGE,i=Rl.DEFAULT_MAPPING,r=na,n=na,a=sr,s=aa,o=_r,l=Ur,c=Rl.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=Nn(),this.name="",this.source=new nd(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Ru).x}get height(){return this.source.getSize(Ru).y}get depth(){return this.source.getSize(Ru).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let n=this[i];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}n&&r&&n.isVector2&&r.isVector2||n&&r&&n.isVector3&&r.isVector3||n&&r&&n.isMatrix3&&r.isMatrix3?n.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case mh:t.x=t.x-Math.floor(t.x);break;case na:t.x=t.x<0?0:1;break;case gh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case mh:t.y=t.y-Math.floor(t.y);break;case na:t.y=t.y<0?0:1;break;case gh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};br.DEFAULT_IMAGE=null;br.DEFAULT_MAPPING=lm;br.DEFAULT_ANISOTROPY=1;var Ct=class Sm{constructor(t=0,i=0,r=0,n=1){Sm.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,n){return this.x=t,this.y=i,this.z=r,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,n=this.z,a=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*n+s[12]*a,this.y=s[1]*i+s[5]*r+s[9]*n+s[13]*a,this.z=s[2]*i+s[6]*r+s[10]*n+s[14]*a,this.w=s[3]*i+s[7]*r+s[11]*n+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,n,a,s=t.elements,o=s[0],l=s[4],c=s[8],h=s[1],d=s[5],f=s[9],x=s[2],v=s[6],m=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-x)<.01&&Math.abs(f-v)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+x)<.1&&Math.abs(f+v)<.1&&Math.abs(o+d+m-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let u=(o+1)/2,y=(d+1)/2,p=(m+1)/2,_=(l+h)/4,M=(c+x)/4,b=(f+v)/4;return u>y&&u>p?u<.01?(r=0,n=.707106781,a=.707106781):(r=Math.sqrt(u),n=_/r,a=M/r):y>p?y<.01?(r=.707106781,n=0,a=.707106781):(n=Math.sqrt(y),r=_/n,a=b/n):p<.01?(r=.707106781,n=.707106781,a=0):(a=Math.sqrt(p),r=M/a,n=b/a),this.set(r,n,a,i),this}let g=Math.sqrt((v-f)*(v-f)+(c-x)*(c-x)+(h-l)*(h-l));return Math.abs(g)<.001&&(g=1),this.x=(v-f)/g,this.y=(c-x)/g,this.z=(h-l)/g,this.w=Math.acos((o+d+m-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=At(this.x,t.x,i.x),this.y=At(this.y,t.y,i.y),this.z=At(this.z,t.z,i.z),this.w=At(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=At(this.x,t,i),this.y=At(this.y,t,i),this.z=At(this.z,t,i),this.w=At(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fx=class extends ns{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ct(0,0,e,t),this.scissorTest=!1,this.viewport=new Ct(0,0,e,t);let r={width:e,height:t,depth:i.depth},n=new br(r);this.textures=[];let a=i.count;for(let s=0;s<a;s++)this.textures[s]=n.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:sr,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,n=this.textures.length;r<n;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new nd(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends fx{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},wm=class extends br{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ki,this.minFilter=Ki,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},px=class extends br{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ki,this.minFilter=Ki,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sa=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(gr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(gr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=gr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=n.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,gr):gr.fromBufferAttribute(n,a),gr.applyMatrix4(e.matrixWorld),this.expandByPoint(gr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qo.copy(i.boundingBox)),Qo.applyMatrix4(e.matrixWorld),this.union(Qo)}let r=e.children;for(let n=0,a=r.length;n<a;n++)this.expandByObject(r[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,gr),gr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),el.subVectors(this.max,Zs),Ia.subVectors(e.a,Zs),Pa.subVectors(e.b,Zs),Da.subVectors(e.c,Zs),An.subVectors(Pa,Ia),Cn.subVectors(Da,Pa),Xn.subVectors(Ia,Da);let t=[0,-An.z,An.y,0,-Cn.z,Cn.y,0,-Xn.z,Xn.y,An.z,0,-An.x,Cn.z,0,-Cn.x,Xn.z,0,-Xn.x,-An.y,An.x,0,-Cn.y,Cn.x,0,-Xn.y,Xn.x,0];return!Lu(t,Ia,Pa,Da,el)||(t=[1,0,0,0,1,0,0,0,1],!Lu(t,Ia,Pa,Da,el))?!1:(tl.crossVectors(An,Cn),t=[tl.x,tl.y,tl.z],Lu(t,Ia,Pa,Da,el))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Qr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Qr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Qr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Qr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Qr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Qr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Qr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Qr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Qr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Qr=[new X,new X,new X,new X,new X,new X,new X,new X],gr=new X,Qo=new sa,Ia=new X,Pa=new X,Da=new X,An=new X,Cn=new X,Xn=new X,Zs=new X,el=new X,tl=new X,Zn=new X;function Lu(e,t,i,r,n){for(let a=0,s=e.length-3;a<=s;a+=3){Zn.fromArray(e,a);let o=n.x*Math.abs(Zn.x)+n.y*Math.abs(Zn.y)+n.z*Math.abs(Zn.z),l=t.dot(Zn),c=i.dot(Zn),h=r.dot(Zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mx=new sa,Ys=new X,Iu=new X,Ol=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):mx.setFromPoints(e).getCenter(i);let r=0;for(let n=0,a=e.length;n<a;n++)r=Math.max(r,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ys.subVectors(e,this.center);let t=Ys.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ys,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Iu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ys.copy(e.center).add(Iu)),this.expandByPoint(Ys.copy(e.center).sub(Iu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},en=new X,Pu=new X,il=new X,Rn=new X,Du=new X,rl=new X,Uu=new X,Tm=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,en)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=en.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(en.copy(this.origin).addScaledVector(this.direction,t),en.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Pu.copy(e).add(t).multiplyScalar(.5),il.copy(t).sub(e).normalize(),Rn.copy(this.origin).sub(Pu);let n=e.distanceTo(t)*.5,a=-this.direction.dot(il),s=Rn.dot(this.direction),o=-Rn.dot(il),l=Rn.lengthSq(),c=Math.abs(1-a*a),h,d,f,x;if(c>0)if(h=a*o-s,d=a*s-o,x=n*c,h>=0)if(d>=-x)if(d<=x){let v=1/c;h*=v,d*=v,f=h*(h+a*d+2*s)+d*(a*h+d+2*o)+l}else d=n,h=Math.max(0,-(a*d+s)),f=-h*h+d*(d+2*o)+l;else d=-n,h=Math.max(0,-(a*d+s)),f=-h*h+d*(d+2*o)+l;else d<=-x?(h=Math.max(0,-(-a*n+s)),d=h>0?-n:Math.min(Math.max(-n,-o),n),f=-h*h+d*(d+2*o)+l):d<=x?(h=0,d=Math.min(Math.max(-n,-o),n),f=d*(d+2*o)+l):(h=Math.max(0,-(a*n+s)),d=h>0?n:Math.min(Math.max(-n,-o),n),f=-h*h+d*(d+2*o)+l);else d=a>0?-n:n,h=Math.max(0,-(a*d+s)),f=-h*h+d*(d+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Pu).addScaledVector(il,d),f}intersectSphere(e,t){en.subVectors(e.center,this.origin);let i=en.dot(this.direction),r=en.dot(en)-i*i,n=e.radius*e.radius;if(r>n)return null;let a=Math.sqrt(n-r),s=i-a,o=i+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,n,a,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),c>=0?(n=(e.min.y-d.y)*c,a=(e.max.y-d.y)*c):(n=(e.max.y-d.y)*c,a=(e.min.y-d.y)*c),i>a||n>r||((n>i||isNaN(i))&&(i=n),(a<r||isNaN(r))&&(r=a),h>=0?(s=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(s=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,en)!==null}intersectTriangle(e,t,i,r,n){Du.subVectors(t,e),rl.subVectors(i,e),Uu.crossVectors(Du,rl);let a=this.direction.dot(Uu),s;if(a>0){if(r)return null;s=1}else if(a<0)s=-1,a=-a;else return null;Rn.subVectors(this.origin,e);let o=s*this.direction.dot(rl.crossVectors(Rn,rl));if(o<0)return null;let l=s*this.direction.dot(Du.cross(Rn));if(l<0||o+l>a)return null;let c=-s*Rn.dot(Uu);return c<0?null:this.at(c/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ft=class Xh{constructor(t,i,r,n,a,s,o,l,c,h,d,f,x,v,m,g){Xh.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,n,a,s,o,l,c,h,d,f,x,v,m,g)}set(t,i,r,n,a,s,o,l,c,h,d,f,x,v,m,g){let u=this.elements;return u[0]=t,u[4]=i,u[8]=r,u[12]=n,u[1]=a,u[5]=s,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=d,u[14]=f,u[3]=x,u[7]=v,u[11]=m,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xh().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,n=1/Ua.setFromMatrixColumn(t,0).length(),a=1/Ua.setFromMatrixColumn(t,1).length(),s=1/Ua.setFromMatrixColumn(t,2).length();return i[0]=r[0]*n,i[1]=r[1]*n,i[2]=r[2]*n,i[3]=0,i[4]=r[4]*a,i[5]=r[5]*a,i[6]=r[6]*a,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,n=t.y,a=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){let f=s*h,x=s*d,v=o*h,m=o*d;i[0]=l*h,i[4]=-l*d,i[8]=c,i[1]=x+v*c,i[5]=f-m*c,i[9]=-o*l,i[2]=m-f*c,i[6]=v+x*c,i[10]=s*l}else if(t.order==="YXZ"){let f=l*h,x=l*d,v=c*h,m=c*d;i[0]=f+m*o,i[4]=v*o-x,i[8]=s*c,i[1]=s*d,i[5]=s*h,i[9]=-o,i[2]=x*o-v,i[6]=m+f*o,i[10]=s*l}else if(t.order==="ZXY"){let f=l*h,x=l*d,v=c*h,m=c*d;i[0]=f-m*o,i[4]=-s*d,i[8]=v+x*o,i[1]=x+v*o,i[5]=s*h,i[9]=m-f*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let f=s*h,x=s*d,v=o*h,m=o*d;i[0]=l*h,i[4]=v*c-x,i[8]=f*c+m,i[1]=l*d,i[5]=m*c+f,i[9]=x*c-v,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let f=s*l,x=s*c,v=o*l,m=o*c;i[0]=l*h,i[4]=m-f*d,i[8]=v*d+x,i[1]=d,i[5]=s*h,i[9]=-o*h,i[2]=-c*h,i[6]=x*d+v,i[10]=f-m*d}else if(t.order==="XZY"){let f=s*l,x=s*c,v=o*l,m=o*c;i[0]=l*h,i[4]=-d,i[8]=c*h,i[1]=f*d+m,i[5]=s*h,i[9]=x*d-v,i[2]=v*d-x,i[6]=o*h,i[10]=m*d+f}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gx,t,vx)}lookAt(t,i,r){let n=this.elements;return Zi.subVectors(t,i),Zi.lengthSq()===0&&(Zi.z=1),Zi.normalize(),Ln.crossVectors(r,Zi),Ln.lengthSq()===0&&(Math.abs(r.z)===1?Zi.x+=1e-4:Zi.z+=1e-4,Zi.normalize(),Ln.crossVectors(r,Zi)),Ln.normalize(),nl.crossVectors(Zi,Ln),n[0]=Ln.x,n[4]=nl.x,n[8]=Zi.x,n[1]=Ln.y,n[5]=nl.y,n[9]=Zi.y,n[2]=Ln.z,n[6]=nl.z,n[10]=Zi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,n=i.elements,a=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],d=r[5],f=r[9],x=r[13],v=r[2],m=r[6],g=r[10],u=r[14],y=r[3],p=r[7],_=r[11],M=r[15],b=n[0],S=n[4],E=n[8],w=n[12],T=n[1],C=n[5],R=n[9],A=n[13],L=n[2],P=n[6],U=n[10],O=n[14],I=n[3],z=n[7],V=n[11],$=n[15];return a[0]=s*b+o*T+l*L+c*I,a[4]=s*S+o*C+l*P+c*z,a[8]=s*E+o*R+l*U+c*V,a[12]=s*w+o*A+l*O+c*$,a[1]=h*b+d*T+f*L+x*I,a[5]=h*S+d*C+f*P+x*z,a[9]=h*E+d*R+f*U+x*V,a[13]=h*w+d*A+f*O+x*$,a[2]=v*b+m*T+g*L+u*I,a[6]=v*S+m*C+g*P+u*z,a[10]=v*E+m*R+g*U+u*V,a[14]=v*w+m*A+g*O+u*$,a[3]=y*b+p*T+_*L+M*I,a[7]=y*S+p*C+_*P+M*z,a[11]=y*E+p*R+_*U+M*V,a[15]=y*w+p*A+_*O+M*$,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],n=t[8],a=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],x=t[14],v=t[3],m=t[7],g=t[11],u=t[15];return v*(+a*l*d-n*c*d-a*o*f+r*c*f+n*o*x-r*l*x)+m*(+i*l*x-i*c*f+a*s*f-n*s*x+n*c*h-a*l*h)+g*(+i*c*d-i*o*x-a*s*d+r*s*x+a*o*h-r*c*h)+u*(-n*o*h-i*l*d+i*o*f+n*s*d-r*s*f+r*l*h)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=i,n[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],x=t[11],v=t[12],m=t[13],g=t[14],u=t[15],y=d*g*c-m*f*c+m*l*x-o*g*x-d*l*u+o*f*u,p=v*f*c-h*g*c-v*l*x+s*g*x+h*l*u-s*f*u,_=h*m*c-v*d*c+v*o*x-s*m*x-h*o*u+s*d*u,M=v*d*l-h*m*l-v*o*f+s*m*f+h*o*g-s*d*g,b=i*y+r*p+n*_+a*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return t[0]=y*S,t[1]=(m*f*a-d*g*a-m*n*x+r*g*x+d*n*u-r*f*u)*S,t[2]=(o*g*a-m*l*a+m*n*c-r*g*c-o*n*u+r*l*u)*S,t[3]=(d*l*a-o*f*a-d*n*c+r*f*c+o*n*x-r*l*x)*S,t[4]=p*S,t[5]=(h*g*a-v*f*a+v*n*x-i*g*x-h*n*u+i*f*u)*S,t[6]=(v*l*a-s*g*a-v*n*c+i*g*c+s*n*u-i*l*u)*S,t[7]=(s*f*a-h*l*a+h*n*c-i*f*c-s*n*x+i*l*x)*S,t[8]=_*S,t[9]=(v*d*a-h*m*a-v*r*x+i*m*x+h*r*u-i*d*u)*S,t[10]=(s*m*a-v*o*a+v*r*c-i*m*c-s*r*u+i*o*u)*S,t[11]=(h*o*a-s*d*a-h*r*c+i*d*c+s*r*x-i*o*x)*S,t[12]=M*S,t[13]=(h*m*n-v*d*n+v*r*f-i*m*f-h*r*g+i*d*g)*S,t[14]=(v*o*n-s*m*n-v*r*l+i*m*l+s*r*g-i*o*g)*S,t[15]=(s*d*n-h*o*n+h*r*l-i*d*l-s*r*f+i*o*f)*S,this}scale(t){let i=this.elements,r=t.x,n=t.y,a=t.z;return i[0]*=r,i[4]*=n,i[8]*=a,i[1]*=r,i[5]*=n,i[9]*=a,i[2]*=r,i[6]*=n,i[10]*=a,i[3]*=r,i[7]*=n,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,n))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),n=Math.sin(i),a=1-r,s=t.x,o=t.y,l=t.z,c=a*s,h=a*o;return this.set(c*s+r,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+r,h*l-n*s,0,c*l-n*o,h*l+n*s,a*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,n,a,s){return this.set(1,r,a,0,t,1,s,0,i,n,1,0,0,0,0,1),this}compose(t,i,r){let n=this.elements,a=i._x,s=i._y,o=i._z,l=i._w,c=a+a,h=s+s,d=o+o,f=a*c,x=a*h,v=a*d,m=s*h,g=s*d,u=o*d,y=l*c,p=l*h,_=l*d,M=r.x,b=r.y,S=r.z;return n[0]=(1-(m+u))*M,n[1]=(x+_)*M,n[2]=(v-p)*M,n[3]=0,n[4]=(x-_)*b,n[5]=(1-(f+u))*b,n[6]=(g+y)*b,n[7]=0,n[8]=(v+p)*S,n[9]=(g-y)*S,n[10]=(1-(f+m))*S,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,i,r){let n=this.elements,a=Ua.set(n[0],n[1],n[2]).length(),s=Ua.set(n[4],n[5],n[6]).length(),o=Ua.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],vr.copy(this);let l=1/a,c=1/s,h=1/o;return vr.elements[0]*=l,vr.elements[1]*=l,vr.elements[2]*=l,vr.elements[4]*=c,vr.elements[5]*=c,vr.elements[6]*=c,vr.elements[8]*=h,vr.elements[9]*=h,vr.elements[10]*=h,i.setFromRotationMatrix(vr),r.x=a,r.y=s,r.z=o,this}makePerspective(t,i,r,n,a,s,o=Ir,l=!1){let c=this.elements,h=2*a/(i-t),d=2*a/(r-n),f=(i+t)/(i-t),x=(r+n)/(r-n),v,m;if(l)v=a/(s-a),m=s*a/(s-a);else if(o===Ir)v=-(s+a)/(s-a),m=-2*s*a/(s-a);else if(o===Ul)v=-s/(s-a),m=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,r,n,a,s,o=Ir,l=!1){let c=this.elements,h=2/(i-t),d=2/(r-n),f=-(i+t)/(i-t),x=-(r+n)/(r-n),v,m;if(l)v=1/(s-a),m=s/(s-a);else if(o===Ir)v=-2/(s-a),m=-(s+a)/(s-a);else if(o===Ul)v=-1/(s-a),m=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=v,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let n=0;n<16;n++)if(i[n]!==r[n])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Ua=new X,vr=new Ft,gx=new X(0,0,0),vx=new X(1,1,1),Ln=new X,nl=new X,Zi=new X,fp=new Ft,pp=new yr,kr=class Em{constructor(t=0,i=0,r=0,n=Em.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,n=this._order){return this._x=t,this._y=i,this._z=r,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let n=t.elements,a=n[0],s=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],f=n[6],x=n[10];switch(i){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-At(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(At(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,x),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-At(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,x),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(At(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-At(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return fp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fp,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return pp.setFromEuler(this),this.setFromQuaternion(pp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};kr.DEFAULT_ORDER="XYZ";var Am=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},xx=0,mp=new X,ka=new yr,tn=new Ft,al=new X,Ks=new X,_x=new X,yx=new yr,gp=new X(1,0,0),vp=new X(0,1,0),xp=new X(0,0,1),_p={type:"added"},bx={type:"removed"},Na={type:"childadded",child:null},ku={type:"childremoved",child:null},zi=class Ll extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ll.DEFAULT_UP.clone();let t=new X,i=new kr,r=new yr,n=new X(1,1,1);function a(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(a),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Ft},normalMatrix:{value:new mt}}),this.matrix=new Ft,this.matrixWorld=new Ft,this.matrixAutoUpdate=Ll.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ll.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Am,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ka.setFromAxisAngle(t,i),this.quaternion.multiply(ka),this}rotateOnWorldAxis(t,i){return ka.setFromAxisAngle(t,i),this.quaternion.premultiply(ka),this}rotateX(t){return this.rotateOnAxis(gp,t)}rotateY(t){return this.rotateOnAxis(vp,t)}rotateZ(t){return this.rotateOnAxis(xp,t)}translateOnAxis(t,i){return mp.copy(t).applyQuaternion(this.quaternion),this.position.add(mp.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(gp,t)}translateY(t){return this.translateOnAxis(vp,t)}translateZ(t){return this.translateOnAxis(xp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(tn.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?al.copy(t):al.set(t,i,r);let n=this.parent;this.updateWorldMatrix(!0,!1),Ks.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?tn.lookAt(Ks,al,this.up):tn.lookAt(al,Ks,this.up),this.quaternion.setFromRotationMatrix(tn),n&&(tn.extractRotation(n.matrixWorld),ka.setFromRotationMatrix(tn),this.quaternion.premultiply(ka.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_p),Na.child=t,this.dispatchEvent(Na),Na.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(bx),ku.child=t,this.dispatchEvent(ku),ku.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),tn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),tn.multiply(t.parent.matrixWorld)),t.applyMatrix4(tn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_p),Na.child=t,this.dispatchEvent(Na),Na.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,n=this.children.length;r<n;r++){let a=this.children[r].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,t,_x),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ks,yx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),d=s(t.shapes),f=s(t.skeletons),x=s(t.animations),v=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),d.length>0&&(r.shapes=d),f.length>0&&(r.skeletons=f),x.length>0&&(r.animations=x),v.length>0&&(r.nodes=v)}return r.object=n,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let n=t.children[r];this.add(n.clone())}return this}};zi.DEFAULT_UP=new X(0,1,0);zi.DEFAULT_MATRIX_AUTO_UPDATE=!0;zi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xr=new X,rn=new X,Nu=new X,nn=new X,Fa=new X,za=new X,yp=new X,Fu=new X,zu=new X,Ou=new X,Bu=new Ct,Hu=new Ct,Vu=new Ct,qa=class Xa{constructor(t=new X,i=new X,r=new X){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,n){n.subVectors(r,i),xr.subVectors(t,i),n.cross(xr);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,i,r,n,a){xr.subVectors(n,i),rn.subVectors(r,i),Nu.subVectors(t,i);let s=xr.dot(xr),o=xr.dot(rn),l=xr.dot(Nu),c=rn.dot(rn),h=rn.dot(Nu),d=s*c-o*o;if(d===0)return a.set(0,0,0),null;let f=1/d,x=(c*l-o*h)*f,v=(s*h-o*l)*f;return a.set(1-x-v,v,x)}static containsPoint(t,i,r,n){return this.getBarycoord(t,i,r,n,nn)===null?!1:nn.x>=0&&nn.y>=0&&nn.x+nn.y<=1}static getInterpolation(t,i,r,n,a,s,o,l){return this.getBarycoord(t,i,r,n,nn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,nn.x),l.addScaledVector(s,nn.y),l.addScaledVector(o,nn.z),l)}static getInterpolatedAttribute(t,i,r,n,a,s){return Bu.setScalar(0),Hu.setScalar(0),Vu.setScalar(0),Bu.fromBufferAttribute(t,i),Hu.fromBufferAttribute(t,r),Vu.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(Bu,a.x),s.addScaledVector(Hu,a.y),s.addScaledVector(Vu,a.z),s}static isFrontFacing(t,i,r,n){return xr.subVectors(r,i),rn.subVectors(t,i),xr.cross(rn).dot(n)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,n){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,i,r,n){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xr.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),xr.cross(rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Xa.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,n,a){return Xa.getInterpolation(t,this.a,this.b,this.c,i,r,n,a)}containsPoint(t){return Xa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,n=this.b,a=this.c,s,o;Fa.subVectors(n,r),za.subVectors(a,r),Fu.subVectors(t,r);let l=Fa.dot(Fu),c=za.dot(Fu);if(l<=0&&c<=0)return i.copy(r);zu.subVectors(t,n);let h=Fa.dot(zu),d=za.dot(zu);if(h>=0&&d<=h)return i.copy(n);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return s=l/(l-h),i.copy(r).addScaledVector(Fa,s);Ou.subVectors(t,a);let x=Fa.dot(Ou),v=za.dot(Ou);if(v>=0&&x<=v)return i.copy(a);let m=x*c-l*v;if(m<=0&&c>=0&&v<=0)return o=c/(c-v),i.copy(r).addScaledVector(za,o);let g=h*v-x*d;if(g<=0&&d-h>=0&&x-v>=0)return yp.subVectors(a,n),o=(d-h)/(d-h+(x-v)),i.copy(n).addScaledVector(yp,o);let u=1/(g+m+f);return s=m*u,o=f*u,i.copy(r).addScaledVector(Fa,s).addScaledVector(za,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},sl={h:0,s:0,l:0};function Gu(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var Ve=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ut.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ut.workingColorSpace){if(e=sx(e,1),t=At(t,0,1),i=At(i,0,1),t===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=Gu(a,n,e+1/3),this.g=Gu(a,n,e),this.b=Gu(a,n,e-1/3)}return Ut.colorSpaceToWorking(this,r),this}setStyle(e,t=li){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=r[1],s=r[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=li){let i=Cm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=on(e.r),this.g=on(e.g),this.b=on(e.b),this}copyLinearToSRGB(e){return this.r=Ja(e.r),this.g=Ja(e.g),this.b=Ja(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=li){return Ut.workingToColorSpace(Li.copy(this),e),Math.round(At(Li.r*255,0,255))*65536+Math.round(At(Li.g*255,0,255))*256+Math.round(At(Li.b*255,0,255))}getHexString(e=li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(Li.copy(this),t);let i=Li.r,r=Li.g,n=Li.b,a=Math.max(i,r,n),s=Math.min(i,r,n),o,l,c=(s+a)/2;if(s===a)o=0,l=0;else{let h=a-s;switch(l=c<=.5?h/(a+s):h/(2-a-s),a){case i:o=(r-n)/h+(r<n?6:0);break;case r:o=(n-i)/h+2;break;case n:o=(i-r)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(Li.copy(this),t),e.r=Li.r,e.g=Li.g,e.b=Li.b,e}getStyle(e=li){Ut.workingToColorSpace(Li.copy(this),e);let t=Li.r,i=Li.g,r=Li.b;return e!==li?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(sl);let i=Tu(In.h,sl.h,t),r=Tu(In.s,sl.s,t),n=Tu(In.l,sl.l,t);return this.setHSL(i,r,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*r,this.g=n[1]*t+n[4]*i+n[7]*r,this.b=n[2]*t+n[5]*i+n[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Li=new Ve;Ve.NAMES=Cm;var Mx=0,oa=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=Pr,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=nh,this.blendDst=ah,this.blendEquation=ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=Qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Pr&&(i.blending=this.blending),this.side!==Fn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==nh&&(i.blendSrc=this.blendSrc),this.blendDst!==ah&&(i.blendDst=this.blendDst),this.blendEquation!==ia&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==op&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ra&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ra&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ra&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){let a=[];for(let s in n){let o=n[s];delete o.metadata,a.push(o)}return a}if(t){let n=r(e.textures),a=r(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hn=class extends oa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kr,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},oi=new X,ol=new ot,Sx=0,Qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jh,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ol.fromBufferAttribute(this,t),ol.applyMatrix3(e),this.setXY(t,ol.x,ol.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyMatrix3(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyMatrix4(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyNormalMatrix(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.transformDirection(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Lr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ht(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),i=Ht(i,this.array),r=Ht(r,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jh&&(e.usage=this.usage),e}},Rm=class extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Lm=class extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Vt=class extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},wx=0,nr=new Ft,$u=new zi,Oa=new X,Yi=new sa,Js=new sa,xi=new X,ei=class Im extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mm(t)?Lm:Rm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new mt().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nr.makeRotationFromQuaternion(t),this.applyMatrix4(nr),this}rotateX(t){return nr.makeRotationX(t),this.applyMatrix4(nr),this}rotateY(t){return nr.makeRotationY(t),this.applyMatrix4(nr),this}rotateZ(t){return nr.makeRotationZ(t),this.applyMatrix4(nr),this}translate(t,i,r){return nr.makeTranslation(t,i,r),this.applyMatrix4(nr),this}scale(t,i,r){return nr.makeScale(t,i,r),this.applyMatrix4(nr),this}lookAt(t){return $u.lookAt(t),$u.updateMatrix(),this.applyMatrix4($u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oa).negate(),this.translate(Oa.x,Oa.y,Oa.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let n=0,a=t.length;n<a;n++){let s=t[n];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Vt(r,3))}else{let r=Math.min(t.length,i.count);for(let n=0;n<r;n++){let a=t[n];i.setXYZ(n,a.x,a.y,a.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,n=i.length;r<n;r++){let a=i[r];Yi.setFromBufferAttribute(a),this.morphTargetsRelative?(xi.addVectors(this.boundingBox.min,Yi.min),this.boundingBox.expandByPoint(xi),xi.addVectors(this.boundingBox.max,Yi.max),this.boundingBox.expandByPoint(xi)):(this.boundingBox.expandByPoint(Yi.min),this.boundingBox.expandByPoint(Yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ol);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let r=this.boundingSphere.center;if(Yi.setFromBufferAttribute(t),i)for(let a=0,s=i.length;a<s;a++){let o=i[a];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(xi.addVectors(Yi.min,Js.min),Yi.expandByPoint(xi),xi.addVectors(Yi.max,Js.max),Yi.expandByPoint(xi)):(Yi.expandByPoint(Js.min),Yi.expandByPoint(Js.max))}Yi.getCenter(r);let n=0;for(let a=0,s=t.count;a<s;a++)xi.fromBufferAttribute(t,a),n=Math.max(n,r.distanceToSquared(xi));if(i)for(let a=0,s=i.length;a<s;a++){let o=i[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)xi.fromBufferAttribute(o,c),l&&(Oa.fromBufferAttribute(t,c),xi.add(Oa)),n=Math.max(n,r.distanceToSquared(xi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,n=i.normal,a=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<r.count;E++)o[E]=new X,l[E]=new X;let c=new X,h=new X,d=new X,f=new ot,x=new ot,v=new ot,m=new X,g=new X;function u(E,w,T){c.fromBufferAttribute(r,E),h.fromBufferAttribute(r,w),d.fromBufferAttribute(r,T),f.fromBufferAttribute(a,E),x.fromBufferAttribute(a,w),v.fromBufferAttribute(a,T),h.sub(c),d.sub(c),x.sub(f),v.sub(f);let C=1/(x.x*v.y-v.x*x.y);isFinite(C)&&(m.copy(h).multiplyScalar(v.y).addScaledVector(d,-x.y).multiplyScalar(C),g.copy(d).multiplyScalar(x.x).addScaledVector(h,-v.x).multiplyScalar(C),o[E].add(m),o[w].add(m),o[T].add(m),l[E].add(g),l[w].add(g),l[T].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,w=y.length;E<w;++E){let T=y[E],C=T.start,R=T.count;for(let A=C,L=C+R;A<L;A+=3)u(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let p=new X,_=new X,M=new X,b=new X;function S(E){M.fromBufferAttribute(n,E),b.copy(M);let w=o[E];p.copy(w),p.sub(M.multiplyScalar(M.dot(w))).normalize(),_.crossVectors(b,w);let T=_.dot(l[E])<0?-1:1;s.setXYZW(E,p.x,p.y,p.z,T)}for(let E=0,w=y.length;E<w;++E){let T=y[E],C=T.start,R=T.count;for(let A=C,L=C+R;A<L;A+=3)S(t.getX(A+0)),S(t.getX(A+1)),S(t.getX(A+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Qt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let f=0,x=r.count;f<x;f++)r.setXYZ(f,0,0,0);let n=new X,a=new X,s=new X,o=new X,l=new X,c=new X,h=new X,d=new X;if(t)for(let f=0,x=t.count;f<x;f+=3){let v=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);n.fromBufferAttribute(i,v),a.fromBufferAttribute(i,m),s.fromBufferAttribute(i,g),h.subVectors(s,a),d.subVectors(n,a),h.cross(d),o.fromBufferAttribute(r,v),l.fromBufferAttribute(r,m),c.fromBufferAttribute(r,g),o.add(h),l.add(h),c.add(h),r.setXYZ(v,o.x,o.y,o.z),r.setXYZ(m,l.x,l.y,l.z),r.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,x=i.count;f<x;f+=3)n.fromBufferAttribute(i,f+0),a.fromBufferAttribute(i,f+1),s.fromBufferAttribute(i,f+2),h.subVectors(s,a),d.subVectors(n,a),h.cross(d),r.setXYZ(f+0,h.x,h.y,h.z),r.setXYZ(f+1,h.x,h.y,h.z),r.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)xi.fromBufferAttribute(t,i),xi.normalize(),t.setXYZ(i,xi.x,xi.y,xi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),x=0,v=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?x=l[m]*o.data.stride+o.offset:x=l[m]*h;for(let u=0;u<h;u++)f[v++]=c[x++]}return new Qt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Im,r=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,r);i.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],x=t(f,r);l.push(x)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let x=c[d];h.push(x.toJSON(t.data))}h.length>0&&(n[l]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(i))}let a=t.morphAttributes;for(let c in a){let h=[],d=a[c];for(let f=0,x=d.length;f<x;f++)h.push(d[f].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bp=new Ft,Yn=new Tm,ll=new Ol,Mp=new X,cl=new X,ul=new X,hl=new X,Wu=new X,dl=new X,Sp=new X,fl=new X,Ot=class extends zi{constructor(e=new ei,t=new hn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(n&&s){dl.set(0,0,0);for(let o=0,l=n.length;o<l;o++){let c=s[o],h=n[o];c!==0&&(Wu.fromBufferAttribute(h,e),a?dl.addScaledVector(Wu,c):dl.addScaledVector(Wu.sub(t),c))}t.add(dl)}return t}raycast(e,t){let i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ll.copy(i.boundingSphere),ll.applyMatrix4(n),Yn.copy(e.ray).recast(e.near),!(ll.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(ll,Mp)===null||Yn.origin.distanceToSquared(Mp)>(e.far-e.near)**2))&&(bp.copy(n).invert(),Yn.copy(e.ray).applyMatrix4(bp),!(i.boundingBox!==null&&Yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yn)))}_computeIntersections(e,t,i){let r,n=this.geometry,a=this.material,s=n.index,o=n.attributes.position,l=n.attributes.uv,c=n.attributes.uv1,h=n.attributes.normal,d=n.groups,f=n.drawRange;if(s!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let m=d[x],g=a[m.materialIndex],u=Math.max(m.start,f.start),y=Math.min(s.count,Math.min(m.start+m.count,f.start+f.count));for(let p=u,_=y;p<_;p+=3){let M=s.getX(p),b=s.getX(p+1),S=s.getX(p+2);r=pl(this,g,e,i,l,c,h,M,b,S),r&&(r.faceIndex=Math.floor(p/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,f.start),v=Math.min(s.count,f.start+f.count);for(let m=x,g=v;m<g;m+=3){let u=s.getX(m),y=s.getX(m+1),p=s.getX(m+2);r=pl(this,a,e,i,l,c,h,u,y,p),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let m=d[x],g=a[m.materialIndex],u=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let p=u,_=y;p<_;p+=3){let M=p,b=p+1,S=p+2;r=pl(this,g,e,i,l,c,h,M,b,S),r&&(r.faceIndex=Math.floor(p/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=x,g=v;m<g;m+=3){let u=m,y=m+1,p=m+2;r=pl(this,a,e,i,l,c,h,u,y,p),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Tx(e,t,i,r,n,a,s,o){let l;if(t.side===_i?l=r.intersectTriangle(s,a,n,!0,o):l=r.intersectTriangle(n,a,s,t.side===Fn,o),l===null)return null;fl.copy(o),fl.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo(fl);return c<i.near||c>i.far?null:{distance:c,point:fl.clone(),object:e}}function pl(e,t,i,r,n,a,s,o,l,c){e.getVertexPosition(o,cl),e.getVertexPosition(l,ul),e.getVertexPosition(c,hl);let h=Tx(e,t,i,r,cl,ul,hl,Sp);if(h){let d=new X;qa.getBarycoord(Sp,cl,ul,hl,d),n&&(h.uv=qa.getInterpolatedAttribute(n,o,l,c,d,new ot)),a&&(h.uv1=qa.getInterpolatedAttribute(a,o,l,c,d,new ot)),s&&(h.normal=qa.getInterpolatedAttribute(s,o,l,c,d,new X),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new X,materialIndex:0};qa.getNormal(cl,ul,hl,f.normal),h.face=f,h.barycoord=d}return h}var ho=class Pm extends ei{constructor(t=1,i=1,r=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=0,x=0;v("z","y","x",-1,-1,r,i,t,s,a,0),v("z","y","x",1,-1,r,i,-t,s,a,1),v("x","z","y",1,1,t,r,i,n,s,2),v("x","z","y",1,-1,t,r,-i,n,s,3),v("x","y","z",1,-1,t,i,r,n,a,4),v("x","y","z",-1,-1,t,i,-r,n,a,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(d,2));function v(m,g,u,y,p,_,M,b,S,E,w){let T=_/S,C=M/E,R=_/2,A=M/2,L=b/2,P=S+1,U=E+1,O=0,I=0,z=new X;for(let V=0;V<U;V++){let $=V*C-A;for(let K=0;K<P;K++){let xe=K*T-R;z[m]=xe*y,z[g]=$*p,z[u]=L,c.push(z.x,z.y,z.z),z[m]=0,z[g]=0,z[u]=b>0?1:-1,h.push(z.x,z.y,z.z),d.push(K/S),d.push(1-V/E),O+=1}}for(let V=0;V<E;V++)for(let $=0;$<S;$++){let K=f+$+P*V,xe=f+$+P*(V+1),ue=f+($+1)+P*(V+1),W=f+($+1)+P*V;l.push(K,xe,W),l.push(xe,ue,W),I+=6}o.addGroup(x,I,w),x+=I,f+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pm(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let n=e[i][r];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=n.clone():Array.isArray(n)?t[i][r]=n.slice():t[i][r]=n}}return t}function Fi(e){let t={};for(let i=0;i<e.length;i++){let r=rs(e[i]);for(let n in r)t[n]=r[n]}return t}function Ex(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function Dm(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ut.workingColorSpace}var Ax={clone:rs,merge:Fi},Cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yi=class extends oa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cx,this.fragmentShader=Rx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=Ex(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let n=this.uniforms[r].value;n&&n.isTexture?t.uniforms[r]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[r]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[r]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[r]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[r]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[r]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[r]={type:"m4",value:n.toArray()}:t.uniforms[r]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Um=class extends zi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ft,this.projectionMatrix=new Ft,this.projectionMatrixInverse=new Ft,this.coordinateSystem=Ir,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pn=new X,wp=new ot,Tp=new ot,ar=class extends Um{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qh*2*Math.atan(Math.tan(wu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pn.x,Pn.y).multiplyScalar(-e/Pn.z)}getViewSize(e,t){return this.getViewBounds(e,wp,Tp),t.subVectors(Tp,wp)}setViewOffset(e,t,i,r,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wu*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,n=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;n+=a.offsetX*r/o,t-=a.offsetY*i/l,r*=a.width/o,i*=a.height/l}let s=this.filmOffset;s!==0&&(n+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ba=-90,Ha=1,Lx=class extends zi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ar(Ba,Ha,e,t);r.layers=this.layers,this.add(r);let n=new ar(Ba,Ha,e,t);n.layers=this.layers,this.add(n);let a=new ar(Ba,Ha,e,t);a.layers=this.layers,this.add(a);let s=new ar(Ba,Ha,e,t);s.layers=this.layers,this.add(s);let o=new ar(Ba,Ha,e,t);o.layers=this.layers,this.add(o);let l=new ar(Ba,Ha,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,n,a,s,o]=t;for(let l of t)this.remove(l);if(e===Ir)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Ul)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,s,o,l,c]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,n),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(h,d,f),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},km=class extends br{constructor(e=[],t=es,i,r,n,a,s,o,l,c){super(e,t,i,r,n,a,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ix=class extends cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new km(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ho(5,5,5),n=new yi({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_i,blending:Un});n.uniforms.tEquirect.value=t;let a=new Ot(r,n),s=t.minFilter;return t.minFilter===aa&&(t.minFilter=sr),new Lx(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(n)}},Ya=class extends zi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Px={type:"move"},ju=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ya,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ya,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ya,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,n=null,a=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=c.position.distanceTo(h.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(Px)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ya;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Nm=class Fm{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new Ve(t),this.near=i,this.far=r}clone(){return new Fm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},as=class extends zi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kr,this.environmentIntensity=1,this.environmentRotation=new kr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dx=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=jh,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,n=this.stride;r<n;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Ni=new X,Ep=class zm{constructor(t,i,r,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Ni.fromBufferAttribute(this,i),Ni.applyMatrix4(t),this.setXYZ(i,Ni.x,Ni.y,Ni.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Ni.fromBufferAttribute(this,i),Ni.applyNormalMatrix(t),this.setXYZ(i,Ni.x,Ni.y,Ni.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Ni.fromBufferAttribute(this,i),Ni.transformDirection(t),this.setXYZ(i,Ni.x,Ni.y,Ni.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=Lr(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=Ht(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=Ht(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=Ht(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=Ht(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=Ht(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Lr(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Lr(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Lr(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Lr(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ht(i,this.array),r=Ht(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ht(i,this.array),r=Ht(r,this.array),n=Ht(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=n,this}setXYZW(t,i,r,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ht(i,this.array),r=Ht(r,this.array),n=Ht(n,this.array),a=Ht(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[n+a])}return new Qt(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new zm(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ad=class extends oa{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Va,Qs=new X,Ga=new X,$a=new X,Wa=new ot,eo=new ot,Om=new Ft,ml=new X,to=new X,gl=new X,Ap=new ot,qu=new ot,Cp=new ot,Bm=class extends zi{constructor(e=new ad){if(super(),this.isSprite=!0,this.type="Sprite",Va===void 0){Va=new ei;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Dx(t,5);Va.setIndex([0,1,2,0,2,3]),Va.setAttribute("position",new Ep(i,3,0,!1)),Va.setAttribute("uv",new Ep(i,2,3,!1))}this.geometry=Va,this.material=e,this.center=new ot(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ga.setFromMatrixScale(this.matrixWorld),Om.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$a.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ga.multiplyScalar(-$a.z);let i=this.material.rotation,r,n;i!==0&&(n=Math.cos(i),r=Math.sin(i));let a=this.center;vl(ml.set(-.5,-.5,0),$a,a,Ga,r,n),vl(to.set(.5,-.5,0),$a,a,Ga,r,n),vl(gl.set(.5,.5,0),$a,a,Ga,r,n),Ap.set(0,0),qu.set(1,0),Cp.set(1,1);let s=e.ray.intersectTriangle(ml,to,gl,!1,Qs);if(s===null&&(vl(to.set(-.5,.5,0),$a,a,Ga,r,n),qu.set(0,1),s=e.ray.intersectTriangle(ml,gl,to,!1,Qs),s===null))return;let o=e.ray.origin.distanceTo(Qs);o<e.near||o>e.far||t.push({distance:o,point:Qs.clone(),uv:qa.getInterpolation(Qs,ml,to,gl,Ap,qu,Cp,new ot),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function vl(e,t,i,r,n,a){Wa.subVectors(e,i).addScalar(.5).multiply(r),n!==void 0?(eo.x=a*Wa.x-n*Wa.y,eo.y=n*Wa.x+a*Wa.y):eo.copy(Wa),e.copy(t),e.x+=eo.x,e.y+=eo.y,e.applyMatrix4(Om)}var Hm=class extends br{constructor(e=null,t=1,i=1,r,n,a,s,o,l=Ki,c=Ki,h,d){super(null,a,s,o,l,c,r,n,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xu=new X,Ux=new X,kx=new mt,ea=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Xu.subVectors(i,t).cross(Ux.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Xu),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/r;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||kx.getNormalMatrix(e),r=this.coplanarPoint(Xu).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kn=new Ol,Nx=new ot(.5,.5),xl=new X,fo=class{constructor(e=new ea,t=new ea,i=new ea,r=new ea,n=new ea,a=new ea){this.planes=[e,t,i,r,n,a]}set(e,t,i,r,n,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(n),s[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ir,i=!1){let r=this.planes,n=e.elements,a=n[0],s=n[1],o=n[2],l=n[3],c=n[4],h=n[5],d=n[6],f=n[7],x=n[8],v=n[9],m=n[10],g=n[11],u=n[12],y=n[13],p=n[14],_=n[15];if(r[0].setComponents(l-a,f-c,g-x,_-u).normalize(),r[1].setComponents(l+a,f+c,g+x,_+u).normalize(),r[2].setComponents(l+s,f+h,g+v,_+y).normalize(),r[3].setComponents(l-s,f-h,g-v,_-y).normalize(),i)r[4].setComponents(o,d,m,p).normalize(),r[5].setComponents(l-o,f-d,g-m,_-p).normalize();else if(r[4].setComponents(l-o,f-d,g-m,_-p).normalize(),t===Ir)r[5].setComponents(l+o,f+d,g+m,_+p).normalize();else if(t===Ul)r[5].setComponents(o,d,m,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(e){Kn.center.set(0,0,0);let t=Nx.distanceTo(e.center);return Kn.radius=.7071067811865476+t,Kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(xl.x=r.normal.x>0?e.max.x:e.min.x,xl.y=r.normal.y>0?e.max.y:e.min.y,xl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(xl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bl=class extends oa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Nl=new X,Fl=new X,Rp=new Ft,io=new Tm,_l=new Ol,Zu=new X,Lp=new X,Fx=class extends zi{constructor(e=new ei,t=new Bl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,n=t.count;r<n;r++)Nl.fromBufferAttribute(t,r-1),Fl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Nl.distanceTo(Fl);e.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,n=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(r),_l.radius+=n,e.ray.intersectsSphere(_l)===!1)return;Rp.copy(r).invert(),io.copy(e.ray).applyMatrix4(Rp);let s=n/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let x=d,v=f-1;x<v;x+=l){let m=c.getX(x),g=c.getX(x+1),u=yl(this,e,io,o,m,g,x);u&&t.push(u)}if(this.isLineLoop){let x=c.getX(f-1),v=c.getX(d),m=yl(this,e,io,o,x,v,f-1);m&&t.push(m)}}else{let d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let x=d,v=f-1;x<v;x+=l){let m=yl(this,e,io,o,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){let x=yl(this,e,io,o,f-1,d,f-1);x&&t.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function yl(e,t,i,r,n,a,s){let o=e.geometry.attributes.position;if(Nl.fromBufferAttribute(o,n),Fl.fromBufferAttribute(o,a),i.distanceSqToSegment(Nl,Fl,Zu,Lp)>r)return;Zu.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(Zu);if(!(l<t.near||l>t.far))return{distance:l,point:Lp.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var Ip=new X,Pp=new X,sd=class extends Fx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,n=t.count;r<n;r+=2)Ip.fromBufferAttribute(t,r),Pp.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Ip.distanceTo(Pp);e.setAttribute("lineDistance",new Vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Hl=class extends br{constructor(e,t,i=ln,r,n,a,s=Ki,o=Ki,l,c=oo,h=1){if(c!==oo&&c!==lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,r,n,a,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Vm=class extends br{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},od=class Gm extends ei{constructor(t=1,i=1,r=1,n=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),a=Math.floor(a);let h=[],d=[],f=[],x=[],v=0,m=[],g=r/2,u=0;y(),s===!1&&(t>0&&p(!0),i>0&&p(!1)),this.setIndex(h),this.setAttribute("position",new Vt(d,3)),this.setAttribute("normal",new Vt(f,3)),this.setAttribute("uv",new Vt(x,2));function y(){let _=new X,M=new X,b=0,S=(i-t)/r;for(let E=0;E<=a;E++){let w=[],T=E/a,C=T*(i-t)+t;for(let R=0;R<=n;R++){let A=R/n,L=A*l+o,P=Math.sin(L),U=Math.cos(L);M.x=C*P,M.y=-T*r+g,M.z=C*U,d.push(M.x,M.y,M.z),_.set(P,S,U).normalize(),f.push(_.x,_.y,_.z),x.push(A,1-T),w.push(v++)}m.push(w)}for(let E=0;E<n;E++)for(let w=0;w<a;w++){let T=m[w][E],C=m[w+1][E],R=m[w+1][E+1],A=m[w][E+1];(t>0||w!==0)&&(h.push(T,C,A),b+=3),(i>0||w!==a-1)&&(h.push(C,R,A),b+=3)}c.addGroup(u,b,0),u+=b}function p(_){let M=v,b=new ot,S=new X,E=0,w=_===!0?t:i,T=_===!0?1:-1;for(let R=1;R<=n;R++)d.push(0,g*T,0),f.push(0,T,0),x.push(.5,.5),v++;let C=v;for(let R=0;R<=n;R++){let A=R/n*l+o,L=Math.cos(A),P=Math.sin(A);S.x=w*P,S.y=g*T,S.z=w*L,d.push(S.x,S.y,S.z),f.push(0,T,0),b.x=L*.5+.5,b.y=P*.5*T+.5,x.push(b.x,b.y),v++}for(let R=0;R<n;R++){let A=M+R,L=C+R;_===!0?h.push(L,L+1,A):h.push(L+1,L,A),E+=3}c.addGroup(u,E,_===!0?1:2),u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zx=class $m extends ei{constructor(t=[],i=[],r=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:n};let a=[],s=[];o(n),c(r),h(),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(a.slice(),3)),this.setAttribute("uv",new Vt(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let p=new X,_=new X,M=new X;for(let b=0;b<i.length;b+=3)x(i[b+0],p),x(i[b+1],_),x(i[b+2],M),l(p,_,M,y)}function l(y,p,_,M){let b=M+1,S=[];for(let E=0;E<=b;E++){S[E]=[];let w=y.clone().lerp(_,E/b),T=p.clone().lerp(_,E/b),C=b-E;for(let R=0;R<=C;R++)R===0&&E===b?S[E][R]=w:S[E][R]=w.clone().lerp(T,R/C)}for(let E=0;E<b;E++)for(let w=0;w<2*(b-E)-1;w++){let T=Math.floor(w/2);w%2===0?(f(S[E][T+1]),f(S[E+1][T]),f(S[E][T])):(f(S[E][T+1]),f(S[E+1][T+1]),f(S[E+1][T]))}}function c(y){let p=new X;for(let _=0;_<a.length;_+=3)p.x=a[_+0],p.y=a[_+1],p.z=a[_+2],p.normalize().multiplyScalar(y),a[_+0]=p.x,a[_+1]=p.y,a[_+2]=p.z}function h(){let y=new X;for(let p=0;p<a.length;p+=3){y.x=a[p+0],y.y=a[p+1],y.z=a[p+2];let _=g(y)/2/Math.PI+.5,M=u(y)/Math.PI+.5;s.push(_,1-M)}v(),d()}function d(){for(let y=0;y<s.length;y+=6){let p=s[y+0],_=s[y+2],M=s[y+4],b=Math.max(p,_,M),S=Math.min(p,_,M);b>.9&&S<.1&&(p<.2&&(s[y+0]+=1),_<.2&&(s[y+2]+=1),M<.2&&(s[y+4]+=1))}}function f(y){a.push(y.x,y.y,y.z)}function x(y,p){let _=y*3;p.x=t[_+0],p.y=t[_+1],p.z=t[_+2]}function v(){let y=new X,p=new X,_=new X,M=new X,b=new ot,S=new ot,E=new ot;for(let w=0,T=0;w<a.length;w+=9,T+=6){y.set(a[w+0],a[w+1],a[w+2]),p.set(a[w+3],a[w+4],a[w+5]),_.set(a[w+6],a[w+7],a[w+8]),b.set(s[T+0],s[T+1]),S.set(s[T+2],s[T+3]),E.set(s[T+4],s[T+5]),M.copy(y).add(p).add(_).divideScalar(3);let C=g(M);m(b,T+0,y,C),m(S,T+2,p,C),m(E,T+4,_,C)}}function m(y,p,_,M){M<0&&y.x===1&&(s[p]=y.x-1),_.x===0&&_.z===0&&(s[p]=M/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function u(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $m(t.vertices,t.indices,t.radius,t.details)}},Wm=class jm extends zx{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,n=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new jm(t.radius,t.detail)}},Mr=class qm extends ei{constructor(t=1,i=1,r=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:n};let a=t/2,s=i/2,o=Math.floor(r),l=Math.floor(n),c=o+1,h=l+1,d=t/o,f=i/l,x=[],v=[],m=[],g=[];for(let u=0;u<h;u++){let y=u*f-s;for(let p=0;p<c;p++){let _=p*d-a;v.push(_,-y,0),m.push(0,0,1),g.push(p/o),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let y=0;y<o;y++){let p=y+c*u,_=y+c*(u+1),M=y+1+c*(u+1),b=y+1+c*u;x.push(p,_,b),x.push(_,M,b)}this.setIndex(x),this.setAttribute("position",new Vt(v,3)),this.setAttribute("normal",new Vt(m,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qm(t.width,t.height,t.widthSegments,t.heightSegments)}},Vl=class Xm extends ei{constructor(t=1,i=32,r=16,n=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),c=0,h=[],d=new X,f=new X,x=[],v=[],m=[],g=[];for(let u=0;u<=r;u++){let y=[],p=u/r,_=0;u===0&&s===0?_=.5/i:u===r&&l===Math.PI&&(_=-.5/i);for(let M=0;M<=i;M++){let b=M/i;d.x=-t*Math.cos(n+b*a)*Math.sin(s+p*o),d.y=t*Math.cos(s+p*o),d.z=t*Math.sin(n+b*a)*Math.sin(s+p*o),v.push(d.x,d.y,d.z),f.copy(d).normalize(),m.push(f.x,f.y,f.z),g.push(b+_,1-p),y.push(c++)}h.push(y)}for(let u=0;u<r;u++)for(let y=0;y<i;y++){let p=h[u][y+1],_=h[u][y],M=h[u+1][y],b=h[u+1][y+1];(u!==0||s>0)&&x.push(p,_,b),(u!==r-1||l<Math.PI)&&x.push(_,M,b)}this.setIndex(x),this.setAttribute("position",new Vt(v,3)),this.setAttribute("normal",new Vt(m,3)),this.setAttribute("uv",new Vt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xm(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},po=class extends oa{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vm,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kr,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ox=class extends oa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bx=class extends oa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function bl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Hx(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Gl=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],n=t[i-1];i:{e:{let a;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<n)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(n=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=n)){let s=t[1];e<s&&(i=2,n=s);for(let o=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=n,n=t[--i-1],e>=n)break e}a=i,i=0;break t}break i}for(;i<a;){let s=i+a>>>1;e<t[s]?a=s:i=s+1}if(r=t[i],n=t[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,r)}return this.interpolate_(i,n,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,n=e*r;for(let a=0;a!==r;++a)t[a]=i[n+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vx=class extends Gl{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:np,endingEnd:np}}intervalChanged_(e,t,i){let r=this.parameterPositions,n=e-2,a=e+1,s=r[n],o=r[a];if(s===void 0)switch(this.getSettings_().endingStart){case ap:n=e,s=2*t-i;break;case sp:n=r.length-2,s=t+r[n]-r[n+1];break;default:n=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case ap:a=e,o=2*i-t;break;case sp:a=1,o=i+r[1]-r[0];break;default:a=e-1,o=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=n*c,this._offsetNext=a*c}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(i-t)/(r-t),v=x*x,m=v*x,g=-d*m+2*d*v-d*x,u=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*x+1,y=(-1-f)*m+(1.5+f)*v+.5*x,p=f*m-f*v;for(let _=0;_!==s;++_)n[_]=g*a[c+_]+u*a[l+_]+y*a[o+_]+p*a[h+_];return n}},Gx=class extends Gl{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(i-t)/(r-t),h=1-c;for(let d=0;d!==s;++d)n[d]=a[l+d]*h+a[o+d]*c;return n}},$x=class extends Gl{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Nr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=bl(t,this.TimeBufferType),this.values=bl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:bl(e.times,Array),values:bl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $x(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Gx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Vx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Pl:t=this.InterpolantFactoryMethodDiscrete;break;case Wh:t=this.InterpolantFactoryMethodLinear;break;case Su:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pl;case this.InterpolantFactoryMethodLinear:return Wh;case this.InterpolantFactoryMethodSmooth:return Su}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,n=0,a=r-1;for(;n!==r&&i[n]<e;)++n;for(;a!==-1&&i[a]>t;)--a;if(++a,n!==0||a!==r){n>=a&&(a=Math.max(a,1),n=a-1);let s=this.getValueSize();this.times=i.slice(n,a),this.values=this.values.slice(n*s,a*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,n=i.length;n===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==n;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,a),e=!1;break}a=o}if(r!==void 0&&Hx(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Su,n=e.length-1,a=1;for(let s=1;s<n;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(r)o=!0;else{let h=s*i,d=h-i,f=h+i;for(let x=0;x!==i;++x){let v=t[h+x];if(v!==t[d+x]||v!==t[f+x]){o=!0;break}}}if(o){if(s!==a){e[a]=e[s];let h=s*i,d=a*i;for(let f=0;f!==i;++f)t[d+f]=t[h+f]}++a}}if(n>0){e[a]=e[n];for(let s=n*i,o=a*i,l=0;l!==i;++l)t[o+l]=t[s+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Nr.prototype.ValueTypeName="";Nr.prototype.TimeBufferType=Float32Array;Nr.prototype.ValueBufferType=Float32Array;Nr.prototype.DefaultInterpolation=Wh;var mo=class extends Nr{constructor(e,t,i){super(e,t,i)}};mo.prototype.ValueTypeName="bool";mo.prototype.ValueBufferType=Array;mo.prototype.DefaultInterpolation=Pl;mo.prototype.InterpolantFactoryMethodLinear=void 0;mo.prototype.InterpolantFactoryMethodSmooth=void 0;var Wx=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}};Wx.prototype.ValueTypeName="color";var jx=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}};jx.prototype.ValueTypeName="number";var qx=class extends Gl{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let c=l+s;l!==c;l+=4)yr.slerpFlat(n,0,a,l-s,a,l,o);return n}},Zm=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new qx(this.times,this.values,this.getValueSize(),e)}};Zm.prototype.ValueTypeName="quaternion";Zm.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends Nr{constructor(e,t,i){super(e,t,i)}};go.prototype.ValueTypeName="string";go.prototype.ValueBufferType=Array;go.prototype.DefaultInterpolation=Pl;go.prototype.InterpolantFactoryMethodLinear=void 0;go.prototype.InterpolantFactoryMethodSmooth=void 0;var Xx=class extends Nr{constructor(e,t,i,r){super(e,t,i,r)}};Xx.prototype.ValueTypeName="vector";var Zx=class{constructor(e,t,i){let r=this,n=!1,a=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){s++,n===!1&&r.onStart!==void 0&&r.onStart(c,a,s),n=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,s),a===s&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,d=l.length;h<d;h+=2){let f=l[h],x=l[h+1];if(f.global&&(f.lastIndex=0),f.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Yx=new Zx,Kx=class{constructor(e){this.manager=e!==void 0?e:Yx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,n){i.load(e,r,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Kx.DEFAULT_MATERIAL_NAME="__DEFAULT";var ld=class extends zi{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},$l=class extends ld{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Yu=new Ft,Dp=new X,Up=new X,Ym=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Ur,this.map=null,this.mapPass=null,this.matrix=new Ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Dp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dp),Up.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Up),t.updateMatrixWorld(),Yu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},kp=new Ft,ro=new X,Ku=new X,Jx=class extends Ym{constructor(){super(new ar(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new Ct(2,1,1,1),new Ct(0,1,1,1),new Ct(3,1,1,1),new Ct(1,1,1,1),new Ct(3,0,1,1),new Ct(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,n=e.distance||i.far;n!==i.far&&(i.far=n,i.updateProjectionMatrix()),ro.setFromMatrixPosition(e.matrixWorld),i.position.copy(ro),Ku.copy(i.position),Ku.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ku),i.updateMatrixWorld(),r.makeTranslation(-ro.x,-ro.y,-ro.z),kp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kp,i.coordinateSystem,i.reversedDepth)}},Km=class extends ld{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Jx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},zn=class extends Um{constructor(e=-1,t=1,i=1,r=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,n=i-e,a=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=l*this.view.offsetX,a=n+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(n,a,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qx=class extends Ym{constructor(){super(new zn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends ld{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zi.DEFAULT_UP),this.updateMatrix(),this.target=new zi,this.shadow=new Qx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},e_=class extends ar{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},cd="\\[\\]\\.:\\/",t_=new RegExp("["+cd+"]","g"),ud="[^"+cd+"]",i_="[^"+cd.replace("\\.","")+"]",r_=/((?:WC+[\/:])*)/.source.replace("WC",ud),n_=/(WCOD+)?/.source.replace("WCOD",i_),a_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ud),s_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ud),o_=new RegExp("^"+r_+n_+a_+s_+"$"),l_=["material","materials","bones","map"],c_=class{constructor(e,t,i){let r=i||Kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,n=i.length;r!==n;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Kt=class Za{constructor(t,i,r){this.path=i,this.parsedPath=r||Za.parseTrackName(i),this.node=Za.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Za.Composite(t,i,r):new Za(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(t_,"")}static parseTrackName(t){let i=o_.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},n=r.nodeName&&r.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=r.nodeName.substring(n+1);l_.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,n),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},n=r(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)t[i++]=r[n]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,n=i.propertyName,a=i.propertyIndex;if(t||(t=Za.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[n];if(s===void 0){let c=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=c_;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vw=new Float32Array(1);function Np(e,t,i,r){let n=u_(r);switch(i){case fm:return e*t;case mm:return e*t/n.components*n.byteLength;case td:return e*t/n.components*n.byteLength;case gm:return e*t*2/n.components*n.byteLength;case id:return e*t*2/n.components*n.byteLength;case pm:return e*t*3/n.components*n.byteLength;case _r:return e*t*4/n.components*n.byteLength;case rd:return e*t*4/n.components*n.byteLength;case Tl:case El:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Al:case Cl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xh:case yh:return Math.max(e,16)*Math.max(t,8)/4;case vh:case _h:return Math.max(e,8)*Math.max(t,8)/2;case bh:case Mh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Sh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Th:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ih:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ph:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Dh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case kh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Nh:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Fh:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case zh:case Oh:case Bh:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Hh:case Vh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Gh:case $h:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function u_(e){switch(e){case Ur:case cm:return{byteLength:1,components:1};case ao:case um:case uo:return{byteLength:2,components:1};case Qh:case ed:return{byteLength:2,components:4};case ln:case Jh:case sn:return{byteLength:4,components:1};case hm:case dm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Jm(){let e=null,t=!1,i=null,r=null;function n(a,s){i(a,s),r=e.requestAnimationFrame(n)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(n),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){i=a},setContext:function(a){e=a}}}function h_(e){let t=new WeakMap;function i(o,l){let c=o.array,h=o.usage,d=c.byteLength,f=e.createBuffer();e.bindBuffer(l,f),e.bufferData(l,c,h),o.onUploadCallback();let x;if(c instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=e.HALF_FLOAT:x=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=e.SHORT;else if(c instanceof Uint32Array)x=e.UNSIGNED_INT;else if(c instanceof Int32Array)x=e.INT;else if(c instanceof Int8Array)x=e.BYTE;else if(c instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function r(o,l,c){let h=l.array,d=l.updateRanges;if(e.bindBuffer(c,o),d.length===0)e.bufferSubData(c,0,h);else{d.sort((x,v)=>x.start-v.start);let f=0;for(let x=1;x<d.length;x++){let v=d[f],m=d[x];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++f,d[f]=m)}d.length=f+1;for(let x=0,v=d.length;x<v;x++){let m=d[x];e.bufferSubData(c,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:s}}var d_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f_=`#ifdef USE_ALPHAHASH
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
#endif`,p_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,v_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x_=`#ifdef USE_AOMAP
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
#endif`,__=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y_=`#ifdef USE_BATCHING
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
#endif`,b_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T_=`#ifdef USE_IRIDESCENCE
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
#endif`,E_=`#ifdef USE_BUMPMAP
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
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,D_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,U_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,k_=`#define PI 3.141592653589793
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
} // validated`,N_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F_=`vec3 transformedNormal = objectNormal;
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
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V_="gl_FragColor = linearToOutputTexel( gl_FragColor );",G_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,j_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Q_=`#ifdef USE_GRADIENTMAP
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
}`,e3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r3=`uniform bool receiveShadow;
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
#endif`,n3=`#ifdef USE_ENVMAP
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
#endif`,a3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c3=`PhysicalMaterial material;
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
#endif`,u3=`struct PhysicalMaterial {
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
}`,h3=`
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
#endif`,d3=`#if defined( RE_IndirectDiffuse )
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
#endif`,f3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m3=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b3=`#if defined( USE_POINTS_UV )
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
#endif`,M3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,S3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A3=`#ifdef USE_MORPHTARGETS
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
#endif`,C3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,I3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,P3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U3=`#ifdef USE_NORMALMAP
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
#endif`,k3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,H3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y3=`float getShadowMask() {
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
}`,K3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J3=`#ifdef USE_SKINNING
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
#endif`,Q3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ry=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ny=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ay=`#ifdef USE_TRANSMISSION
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
#endif`,sy=`#ifdef USE_TRANSMISSION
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dy=`uniform sampler2D t2D;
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`#ifdef ENVMAP_TYPE_CUBE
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vy=`#include <common>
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
}`,xy=`#if DEPTH_PACKING == 3200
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
}`,_y=`#define DISTANCE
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
}`,yy=`#define DISTANCE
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,My=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`uniform float scale;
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Ay=`#define LAMBERT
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
}`,Cy=`#define LAMBERT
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
}`,Ry=`#define MATCAP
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
}`,Ly=`#define MATCAP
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
}`,Iy=`#define NORMAL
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
}`,Py=`#define NORMAL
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
}`,Dy=`#define PHONG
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
}`,Uy=`#define PHONG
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
}`,ky=`#define STANDARD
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
}`,Ny=`#define STANDARD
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
}`,Fy=`#define TOON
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
}`,zy=`#define TOON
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
}`,Oy=`uniform float size;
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
}`,By=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,Vy=`uniform vec3 color;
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
}`,Gy=`uniform float rotation;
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
}`,$y=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:d_,alphahash_pars_fragment:f_,alphamap_fragment:p_,alphamap_pars_fragment:m_,alphatest_fragment:g_,alphatest_pars_fragment:v_,aomap_fragment:x_,aomap_pars_fragment:__,batching_pars_vertex:y_,batching_vertex:b_,begin_vertex:M_,beginnormal_vertex:S_,bsdfs:w_,iridescence_fragment:T_,bumpmap_pars_fragment:E_,clipping_planes_fragment:A_,clipping_planes_pars_fragment:C_,clipping_planes_pars_vertex:R_,clipping_planes_vertex:L_,color_fragment:I_,color_pars_fragment:P_,color_pars_vertex:D_,color_vertex:U_,common:k_,cube_uv_reflection_fragment:N_,defaultnormal_vertex:F_,displacementmap_pars_vertex:z_,displacementmap_vertex:O_,emissivemap_fragment:B_,emissivemap_pars_fragment:H_,colorspace_fragment:V_,colorspace_pars_fragment:G_,envmap_fragment:$_,envmap_common_pars_fragment:W_,envmap_pars_fragment:j_,envmap_pars_vertex:q_,envmap_physical_pars_fragment:n3,envmap_vertex:X_,fog_vertex:Z_,fog_pars_vertex:Y_,fog_fragment:K_,fog_pars_fragment:J_,gradientmap_pars_fragment:Q_,lightmap_pars_fragment:e3,lights_lambert_fragment:t3,lights_lambert_pars_fragment:i3,lights_pars_begin:r3,lights_toon_fragment:a3,lights_toon_pars_fragment:s3,lights_phong_fragment:o3,lights_phong_pars_fragment:l3,lights_physical_fragment:c3,lights_physical_pars_fragment:u3,lights_fragment_begin:h3,lights_fragment_maps:d3,lights_fragment_end:f3,logdepthbuf_fragment:p3,logdepthbuf_pars_fragment:m3,logdepthbuf_pars_vertex:g3,logdepthbuf_vertex:v3,map_fragment:x3,map_pars_fragment:_3,map_particle_fragment:y3,map_particle_pars_fragment:b3,metalnessmap_fragment:M3,metalnessmap_pars_fragment:S3,morphinstance_vertex:w3,morphcolor_vertex:T3,morphnormal_vertex:E3,morphtarget_pars_vertex:A3,morphtarget_vertex:C3,normal_fragment_begin:R3,normal_fragment_maps:L3,normal_pars_fragment:I3,normal_pars_vertex:P3,normal_vertex:D3,normalmap_pars_fragment:U3,clearcoat_normal_fragment_begin:k3,clearcoat_normal_fragment_maps:N3,clearcoat_pars_fragment:F3,iridescence_pars_fragment:z3,opaque_fragment:O3,packing:B3,premultiplied_alpha_fragment:H3,project_vertex:V3,dithering_fragment:G3,dithering_pars_fragment:$3,roughnessmap_fragment:W3,roughnessmap_pars_fragment:j3,shadowmap_pars_fragment:q3,shadowmap_pars_vertex:X3,shadowmap_vertex:Z3,shadowmask_pars_fragment:Y3,skinbase_vertex:K3,skinning_pars_vertex:J3,skinning_vertex:Q3,skinnormal_vertex:ey,specularmap_fragment:ty,specularmap_pars_fragment:iy,tonemapping_fragment:ry,tonemapping_pars_fragment:ny,transmission_fragment:ay,transmission_pars_fragment:sy,uv_pars_fragment:oy,uv_pars_vertex:ly,uv_vertex:cy,worldpos_vertex:uy,background_vert:hy,background_frag:dy,backgroundCube_vert:fy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:vy,depth_frag:xy,distanceRGBA_vert:_y,distanceRGBA_frag:yy,equirect_vert:by,equirect_frag:My,linedashed_vert:Sy,linedashed_frag:wy,meshbasic_vert:Ty,meshbasic_frag:Ey,meshlambert_vert:Ay,meshlambert_frag:Cy,meshmatcap_vert:Ry,meshmatcap_frag:Ly,meshnormal_vert:Iy,meshnormal_frag:Py,meshphong_vert:Dy,meshphong_frag:Uy,meshphysical_vert:ky,meshphysical_frag:Ny,meshtoon_vert:Fy,meshtoon_frag:zy,points_vert:Oy,points_frag:By,shadow_vert:Hy,shadow_frag:Vy,sprite_vert:Gy,sprite_frag:$y},Be={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},Rr={basic:{uniforms:Fi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:Fi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:Fi([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:Fi([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:Fi([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ve(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:Fi([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:Fi([Be.points,Be.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:Fi([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:Fi([Be.common,Be.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:Fi([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:Fi([Be.sprite,Be.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distanceRGBA:{uniforms:Fi([Be.common,Be.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distanceRGBA_vert,fragmentShader:yt.distanceRGBA_frag},shadow:{uniforms:Fi([Be.lights,Be.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Rr.physical={uniforms:Fi([Rr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var Ml={r:0,b:0,g:0},Jn=new kr,Wy=new Ft;function jy(e,t,i,r,n,a,s){let o=new Ve(0),l=a===!0?0:1,c,h,d=null,f=0,x=null;function v(p){let _=p.isScene===!0?p.background:null;return _&&_.isTexture&&(_=(p.backgroundBlurriness>0?i:t).get(_)),_}function m(p){let _=!1,M=v(p);M===null?u(o,l):M&&M.isColor&&(u(M,1),_=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?r.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||_)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(p,_){let M=v(_);M&&(M.isCubeTexture||M.mapping===zl)?(h===void 0&&(h=new Ot(new ho(1,1,1),new yi({name:"BackgroundCubeMaterial",uniforms:rs(Rr.backgroundCube.uniforms),vertexShader:Rr.backgroundCube.vertexShader,fragmentShader:Rr.backgroundCube.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Jn.copy(_.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wy.makeRotationFromEuler(Jn)),h.material.toneMapped=Ut.getTransfer(M.colorSpace)!==Bt,(d!==M||f!==M.version||x!==e.toneMapping)&&(h.material.needsUpdate=!0,d=M,f=M.version,x=e.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ot(new Mr(2,2),new yi({name:"BackgroundMaterial",uniforms:rs(Rr.background.uniforms),vertexShader:Rr.background.vertexShader,fragmentShader:Rr.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ut.getTransfer(M.colorSpace)!==Bt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||x!==e.toneMapping)&&(c.material.needsUpdate=!0,d=M,f=M.version,x=e.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function u(p,_){p.getRGB(Ml,Dm(e)),r.buffers.color.setClear(Ml.r,Ml.g,Ml.b,_,s)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,_=1){o.set(p),l=_,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,u(o,l)},render:m,addToRenderList:g,dispose:y}}function qy(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},n=f(null),a=n,s=!1;function o(T,C,R,A,L){let P=!1,U=d(A,R,C);a!==U&&(a=U,c(a.object)),P=x(T,A,R,L),P&&v(T,A,R,L),L!==null&&t.update(L,e.ELEMENT_ARRAY_BUFFER),(P||s)&&(s=!1,_(T,C,R,A),L!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return e.createVertexArray()}function c(T){return e.bindVertexArray(T)}function h(T){return e.deleteVertexArray(T)}function d(T,C,R){let A=R.wireframe===!0,L=r[T.id];L===void 0&&(L={},r[T.id]=L);let P=L[C.id];P===void 0&&(P={},L[C.id]=P);let U=P[A];return U===void 0&&(U=f(l()),P[A]=U),U}function f(T){let C=[],R=[],A=[];for(let L=0;L<i;L++)C[L]=0,R[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:A,object:T,attributes:{},index:null}}function x(T,C,R,A){let L=a.attributes,P=C.attributes,U=0,O=R.getAttributes();for(let I in O)if(O[I].location>=0){let z=L[I],V=P[I];if(V===void 0&&(I==="instanceMatrix"&&T.instanceMatrix&&(V=T.instanceMatrix),I==="instanceColor"&&T.instanceColor&&(V=T.instanceColor)),z===void 0||z.attribute!==V||V&&z.data!==V.data)return!0;U++}return a.attributesNum!==U||a.index!==A}function v(T,C,R,A){let L={},P=C.attributes,U=0,O=R.getAttributes();for(let I in O)if(O[I].location>=0){let z=P[I];z===void 0&&(I==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),I==="instanceColor"&&T.instanceColor&&(z=T.instanceColor));let V={};V.attribute=z,z&&z.data&&(V.data=z.data),L[I]=V,U++}a.attributes=L,a.attributesNum=U,a.index=A}function m(){let T=a.newAttributes;for(let C=0,R=T.length;C<R;C++)T[C]=0}function g(T){u(T,0)}function u(T,C){let R=a.newAttributes,A=a.enabledAttributes,L=a.attributeDivisors;R[T]=1,A[T]===0&&(e.enableVertexAttribArray(T),A[T]=1),L[T]!==C&&(e.vertexAttribDivisor(T,C),L[T]=C)}function y(){let T=a.newAttributes,C=a.enabledAttributes;for(let R=0,A=C.length;R<A;R++)C[R]!==T[R]&&(e.disableVertexAttribArray(R),C[R]=0)}function p(T,C,R,A,L,P,U){U===!0?e.vertexAttribIPointer(T,C,R,L,P):e.vertexAttribPointer(T,C,R,A,L,P)}function _(T,C,R,A){m();let L=A.attributes,P=R.getAttributes(),U=C.defaultAttributeValues;for(let O in P){let I=P[O];if(I.location>=0){let z=L[O];if(z===void 0&&(O==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),O==="instanceColor"&&T.instanceColor&&(z=T.instanceColor)),z!==void 0){let V=z.normalized,$=z.itemSize,K=t.get(z);if(K===void 0)continue;let xe=K.buffer,ue=K.type,W=K.bytesPerElement,Q=ue===e.INT||ue===e.UNSIGNED_INT||z.gpuType===Jh;if(z.isInterleavedBufferAttribute){let se=z.data,pe=se.stride,Z=z.offset;if(se.isInstancedInterleavedBuffer){for(let ee=0;ee<I.locationSize;ee++)u(I.location+ee,se.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ee=0;ee<I.locationSize;ee++)g(I.location+ee);e.bindBuffer(e.ARRAY_BUFFER,xe);for(let ee=0;ee<I.locationSize;ee++)p(I.location+ee,$/I.locationSize,ue,V,pe*W,(Z+$/I.locationSize*ee)*W,Q)}else{if(z.isInstancedBufferAttribute){for(let se=0;se<I.locationSize;se++)u(I.location+se,z.meshPerAttribute);T.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let se=0;se<I.locationSize;se++)g(I.location+se);e.bindBuffer(e.ARRAY_BUFFER,xe);for(let se=0;se<I.locationSize;se++)p(I.location+se,$/I.locationSize,ue,V,$*W,$/I.locationSize*se*W,Q)}}else if(U!==void 0){let V=U[O];if(V!==void 0)switch(V.length){case 2:e.vertexAttrib2fv(I.location,V);break;case 3:e.vertexAttrib3fv(I.location,V);break;case 4:e.vertexAttrib4fv(I.location,V);break;default:e.vertexAttrib1fv(I.location,V)}}}}y()}function M(){E();for(let T in r){let C=r[T];for(let R in C){let A=C[R];for(let L in A)h(A[L].object),delete A[L];delete C[R]}delete r[T]}}function b(T){if(r[T.id]===void 0)return;let C=r[T.id];for(let R in C){let A=C[R];for(let L in A)h(A[L].object),delete A[L];delete C[R]}delete r[T.id]}function S(T){for(let C in r){let R=r[C];if(R[T.id]===void 0)continue;let A=R[T.id];for(let L in A)h(A[L].object),delete A[L];delete R[T.id]}}function E(){w(),s=!0,a!==n&&(a=n,c(a.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:E,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:m,enableAttribute:g,disableUnusedAttributes:y}}function Xy(e,t,i){let r;function n(c){r=c}function a(c,h){e.drawArrays(r,c,h),i.update(h,r,1)}function s(c,h,d){d!==0&&(e.drawArraysInstanced(r,c,h,d),i.update(h,r,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,c,0,h,0,d);let f=0;for(let x=0;x<d;x++)f+=h[x];i.update(f,r,1)}function l(c,h,d,f){if(d===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<c.length;v++)s(c[v],h[v],f[v]);else{x.multiDrawArraysInstancedWEBGL(r,c,0,h,0,f,0,d);let v=0;for(let m=0;m<d;m++)v+=h[m]*f[m];i.update(v,r,1)}}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Zy(e,t,i,r){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=e.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(S){return!(S!==_r&&r.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let E=S===uo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Ur&&r.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==sn&&!E)}function l(S){if(S==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=i.logarithmicDepthBuffer===!0,f=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),y=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),p=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:x,maxVertexTextures:v,maxTextureSize:m,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:y,maxVaryings:p,maxFragmentUniforms:_,vertexTextures:M,maxSamples:b}}function Yy(e){let t=this,i=null,r=0,n=!1,a=!1,s=new ea,o=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let x=d.length!==0||f||r!==0||n;return n=f,r=d.length,x},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){i=h(d,f,0)},this.setState=function(d,f,x){let v=d.clippingPlanes,m=d.clipIntersection,g=d.clipShadows,u=e.get(d);if(!n||v===null||v.length===0||a&&!g)a?h(null):c();else{let y=a?0:r,p=y*4,_=u.clippingState||null;l.value=_,_=h(v,f,p,x);for(let M=0;M!==p;++M)_[M]=i[M];u.clippingState=_,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(d,f,x,v){let m=d!==null?d.length:0,g=null;if(m!==0){if(g=l.value,v!==!0||g===null){let u=x+m*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<u)&&(g=new Float32Array(u));for(let p=0,_=x;p!==m;++p,_+=4)s.copy(d[p]).applyMatrix4(y,o),s.normal.toArray(g,_),g[_+3]=s.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function Ky(e){let t=new WeakMap;function i(s,o){return o===fh?s.mapping=es:o===ph&&(s.mapping=ts),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===fh||o===ph)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new Ix(l.height);return c.fromEquirectangularTexture(e,s),t.set(s,c),s.addEventListener("dispose",n),i(c.texture,s.mapping)}else return null}}return s}function n(s){let o=s.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Ka=4,Fp=[.125,.215,.35,.446,.526,.582],ra=20,Ju=new zn,zp=new Ve,Qu=null,eh=0,th=0,ih=!1,ta=(1+Math.sqrt(5))/2,ja=1/ta,Op=[new X(-ta,ja,0),new X(ta,ja,0),new X(-ja,0,ta),new X(ja,0,ta),new X(0,ta,-ja),new X(0,ta,ja),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],Jy=new X,Bp=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,n={}){let{size:a=256,position:s=Jy}=n;Qu=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qu,eh,th),this._renderer.xr.enabled=ih,e.scissorTest=!1,Sl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qu=this._renderer.getRenderTarget(),eh=this._renderer.getActiveCubeFace(),th=this._renderer.getActiveMipmapLevel(),ih=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:sr,minFilter:sr,generateMipmaps:!1,type:uo,format:_r,colorSpace:is,depthBuffer:!1},r=Hp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hp(e,t,i);let{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qy(n)),this._blurMaterial=eb(n,e,t)}return r}_compileMaterial(e){let t=new Ot(this._lodPlanes[0],e);this._renderer.compile(t,Ju)}_sceneToCubeUV(e,t,i,r,n){let a=new ar(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(zp),l.toneMapping=kn,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let d=new hn({name:"PMREM.Background",side:_i,depthWrite:!1,depthTest:!1}),f=new Ot(new ho,d),x=!1,v=e.background;v?v.isColor&&(d.color.copy(v),e.background=null,x=!0):(d.color.copy(zp),x=!0);for(let m=0;m<6;m++){let g=m%3;g===0?(a.up.set(0,s[m],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x+o[m],n.y,n.z)):g===1?(a.up.set(0,0,s[m]),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y+o[m],n.z)):(a.up.set(0,s[m],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y,n.z+o[m]));let u=this._cubeSize;Sl(r,g*u,m>2?u:0,u,u),l.setRenderTarget(r),x&&l.render(f,a),l.render(e,a)}f.geometry.dispose(),f.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===es||e.mapping===ts;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vp());let n=r?this._cubemapMaterial:this._equirectMaterial,a=new Ot(this._lodPlanes[0],n),s=n.uniforms;s.envMap.value=e;let o=this._cubeSize;Sl(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Ju)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let n=1;n<r;n++){let a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),s=Op[(r-n-1)%Op.length];this._blur(e,n-1,n,a,s)}t.autoClear=i}_blur(e,t,i,r,n){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",n),this._halfBlur(a,e,i,i,r,"longitudinal",n)}_halfBlur(e,t,i,r,n,a,s){let o=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Ot(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[i]-1,x=isFinite(n)?Math.PI/(2*f):2*Math.PI/(2*ra-1),v=n/x,m=isFinite(n)?1+Math.floor(c*v):ra;m>ra&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ra}`);let g=[],u=0;for(let b=0;b<ra;++b){let S=b/v,E=Math.exp(-S*S/2);g.push(E),b===0?u+=E:b<m&&(u+=2*E)}for(let b=0;b<g.length;b++)g[b]=g[b]/u;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=g,d.latitudinal.value=a==="latitudinal",s&&(d.poleAxis.value=s);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-i;let p=this._sizeLods[r],_=3*p*(r>y-Ka?r-y+Ka:0),M=4*(this._cubeSize-p);Sl(t,_,M,3*p,2*p),o.setRenderTarget(t),o.render(h,Ju)}};function Qy(e){let t=[],i=[],r=[],n=e,a=e-Ka+1+Fp.length;for(let s=0;s<a;s++){let o=Math.pow(2,n);i.push(o);let l=1/o;s>e-Ka?l=Fp[s-e+Ka-1]:s===0&&(l=0),r.push(l);let c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],x=6,v=6,m=3,g=2,u=1,y=new Float32Array(m*v*x),p=new Float32Array(g*v*x),_=new Float32Array(u*v*x);for(let b=0;b<x;b++){let S=b%3*2/3-1,E=b>2?0:-1,w=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];y.set(w,m*v*b),p.set(f,g*v*b);let T=[b,b,b,b,b,b];_.set(T,u*v*b)}let M=new ei;M.setAttribute("position",new Qt(y,m)),M.setAttribute("uv",new Qt(p,g)),M.setAttribute("faceIndex",new Qt(_,u)),t.push(M),n>Ka&&n--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function Hp(e,t,i){let r=new cn(e,t,i);return r.texture.mapping=zl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function Sl(e,t,i,r,n){e.viewport.set(t,i,r,n),e.scissor.set(t,i,r,n)}function eb(e,t,i){let r=new Float32Array(ra),n=new X(0,1,0);return new yi({name:"SphericalGaussianBlur",defines:{n:ra,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:hd(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Vp(){return new yi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hd(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Gp(){return new yi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function hd(){return`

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
	`}function tb(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,c=l===fh||l===ph,h=l===es||l===ts;if(c||h){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return i===null&&(i=new Bp(e)),d=c?i.fromEquirectangular(o,d):i.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let x=o.image;return c&&x&&x.height>0||h&&x&&n(x)?(i===null&&(i=new Bp(e)),d=c?i.fromEquirectangular(o):i.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",a),d.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function ib(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let n;switch(r){case"WEBGL_depth_texture":n=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=e.getExtension(r)}return t[r]=n,n}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let n=i(r);return n===null&&co("THREE.WebGLRenderer: "+r+" extension not supported."),n}}}function rb(e,t,i,r){let n={},a=new WeakMap;function s(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",s),delete n[f.id];let x=a.get(f);x&&(t.remove(x),a.delete(f)),r.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,i.memory.geometries--}function o(d,f){return n[f.id]===!0||(f.addEventListener("dispose",s),n[f.id]=!0,i.memory.geometries++),f}function l(d){let f=d.attributes;for(let x in f)t.update(f[x],e.ARRAY_BUFFER)}function c(d){let f=[],x=d.index,v=d.attributes.position,m=0;if(x!==null){let y=x.array;m=x.version;for(let p=0,_=y.length;p<_;p+=3){let M=y[p+0],b=y[p+1],S=y[p+2];f.push(M,b,b,S,S,M)}}else if(v!==void 0){let y=v.array;m=v.version;for(let p=0,_=y.length/3-1;p<_;p+=3){let M=p+0,b=p+1,S=p+2;f.push(M,b,b,S,S,M)}}else return;let g=new(Mm(f)?Lm:Rm)(f,1);g.version=m;let u=a.get(d);u&&t.remove(u),a.set(d,g)}function h(d){let f=a.get(d);if(f){let x=d.index;x!==null&&f.version<x.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function nb(e,t,i){let r;function n(f){r=f}let a,s;function o(f){a=f.type,s=f.bytesPerElement}function l(f,x){e.drawElements(r,x,a,f*s),i.update(x,r,1)}function c(f,x,v){v!==0&&(e.drawElementsInstanced(r,x,a,f*s,v),i.update(x,r,v))}function h(f,x,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,a,f,0,v);let m=0;for(let g=0;g<v;g++)m+=x[g];i.update(m,r,1)}function d(f,x,v,m){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<f.length;u++)c(f[u]/s,x[u],m[u]);else{g.multiDrawElementsInstancedWEBGL(r,x,0,a,f,0,m,0,v);let u=0;for(let y=0;y<v;y++)u+=x[y]*m[y];i.update(u,r,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ab(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(a/3);break;case e.LINES:i.lines+=o*(a/2);break;case e.LINE_STRIP:i.lines+=o*(a-1);break;case e.LINE_LOOP:i.lines+=o*a;break;case e.POINTS:i.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:n,update:r}}function sb(e,t,i){let r=new WeakMap,n=new Ct;function a(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=r.get(o);if(f===void 0||f.count!==d){let x=function(){E.dispose(),r.delete(o),o.removeEventListener("dispose",x)};f!==void 0&&f.texture.dispose();let v=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],p=o.morphAttributes.color||[],_=0;v===!0&&(_=1),m===!0&&(_=2),g===!0&&(_=3);let M=o.attributes.position.count*_,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*d),E=new wm(S,M,b,d);E.type=sn,E.needsUpdate=!0;let w=_*4;for(let T=0;T<d;T++){let C=u[T],R=y[T],A=p[T],L=M*b*4*T;for(let P=0;P<C.count;P++){let U=P*w;v===!0&&(n.fromBufferAttribute(C,P),S[L+U+0]=n.x,S[L+U+1]=n.y,S[L+U+2]=n.z,S[L+U+3]=0),m===!0&&(n.fromBufferAttribute(R,P),S[L+U+4]=n.x,S[L+U+5]=n.y,S[L+U+6]=n.z,S[L+U+7]=0),g===!0&&(n.fromBufferAttribute(A,P),S[L+U+8]=n.x,S[L+U+9]=n.y,S[L+U+10]=n.z,S[L+U+11]=A.itemSize===4?n.w:1)}}f={count:d,texture:E,size:new ot(M,b)},r.set(o,f),o.addEventListener("dispose",x)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let x=0;for(let m=0;m<c.length;m++)x+=c[m];let v=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",f.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",f.size)}return{update:a}}function ob(e,t,i,r){let n=new WeakMap;function a(l){let c=r.render.frame,h=l.geometry,d=t.get(l,h);if(n.get(d)!==c&&(t.update(d),n.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;n.get(f)!==c&&(f.update(),n.set(f,c))}return d}function s(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:a,dispose:s}}var Qm=new br,$p=new Hl(1,1),e0=new wm,t0=new px,i0=new km,Wp=[],jp=[],qp=new Float32Array(16),Xp=new Float32Array(9),Zp=new Float32Array(4);function os(e,t,i){let r=e[0];if(r<=0||r>0)return e;let n=t*i,a=Wp[n];if(a===void 0&&(a=new Float32Array(n),Wp[n]=a),t!==0){r.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(a,o)}return a}function pi(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function mi(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Wl(e,t){let i=jp[t];i===void 0&&(i=new Int32Array(t),jp[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function lb(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function cb(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(pi(i,t))return;e.uniform2fv(this.addr,t),mi(i,t)}}function ub(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(pi(i,t))return;e.uniform3fv(this.addr,t),mi(i,t)}}function hb(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(pi(i,t))return;e.uniform4fv(this.addr,t),mi(i,t)}}function db(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(pi(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),mi(i,t)}else{if(pi(i,r))return;Zp.set(r),e.uniformMatrix2fv(this.addr,!1,Zp),mi(i,r)}}function fb(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(pi(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),mi(i,t)}else{if(pi(i,r))return;Xp.set(r),e.uniformMatrix3fv(this.addr,!1,Xp),mi(i,r)}}function pb(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(pi(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),mi(i,t)}else{if(pi(i,r))return;qp.set(r),e.uniformMatrix4fv(this.addr,!1,qp),mi(i,r)}}function mb(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function gb(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(pi(i,t))return;e.uniform2iv(this.addr,t),mi(i,t)}}function vb(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(pi(i,t))return;e.uniform3iv(this.addr,t),mi(i,t)}}function xb(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(pi(i,t))return;e.uniform4iv(this.addr,t),mi(i,t)}}function _b(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function yb(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(pi(i,t))return;e.uniform2uiv(this.addr,t),mi(i,t)}}function bb(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(pi(i,t))return;e.uniform3uiv(this.addr,t),mi(i,t)}}function Mb(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(pi(i,t))return;e.uniform4uiv(this.addr,t),mi(i,t)}}function Sb(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n);let a;this.type===e.SAMPLER_2D_SHADOW?($p.compareFunction=xm,a=$p):a=Qm,i.setTexture2D(t||a,n)}function wb(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTexture3D(t||t0,n)}function Tb(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTextureCube(t||i0,n)}function Eb(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTexture2DArray(t||e0,n)}function Ab(e){switch(e){case 5126:return lb;case 35664:return cb;case 35665:return ub;case 35666:return hb;case 35674:return db;case 35675:return fb;case 35676:return pb;case 5124:case 35670:return mb;case 35667:case 35671:return gb;case 35668:case 35672:return vb;case 35669:case 35673:return xb;case 5125:return _b;case 36294:return yb;case 36295:return bb;case 36296:return Mb;case 35678:case 36198:case 36298:case 36306:case 35682:return Sb;case 35679:case 36299:case 36307:return wb;case 35680:case 36300:case 36308:case 36293:return Tb;case 36289:case 36303:case 36311:case 36292:return Eb}}function Cb(e,t){e.uniform1fv(this.addr,t)}function Rb(e,t){let i=os(t,this.size,2);e.uniform2fv(this.addr,i)}function Lb(e,t){let i=os(t,this.size,3);e.uniform3fv(this.addr,i)}function Ib(e,t){let i=os(t,this.size,4);e.uniform4fv(this.addr,i)}function Pb(e,t){let i=os(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function Db(e,t){let i=os(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function Ub(e,t){let i=os(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function kb(e,t){e.uniform1iv(this.addr,t)}function Nb(e,t){e.uniform2iv(this.addr,t)}function Fb(e,t){e.uniform3iv(this.addr,t)}function zb(e,t){e.uniform4iv(this.addr,t)}function Ob(e,t){e.uniform1uiv(this.addr,t)}function Bb(e,t){e.uniform2uiv(this.addr,t)}function Hb(e,t){e.uniform3uiv(this.addr,t)}function Vb(e,t){e.uniform4uiv(this.addr,t)}function Gb(e,t,i){let r=this.cache,n=t.length,a=Wl(i,n);pi(r,a)||(e.uniform1iv(this.addr,a),mi(r,a));for(let s=0;s!==n;++s)i.setTexture2D(t[s]||Qm,a[s])}function $b(e,t,i){let r=this.cache,n=t.length,a=Wl(i,n);pi(r,a)||(e.uniform1iv(this.addr,a),mi(r,a));for(let s=0;s!==n;++s)i.setTexture3D(t[s]||t0,a[s])}function Wb(e,t,i){let r=this.cache,n=t.length,a=Wl(i,n);pi(r,a)||(e.uniform1iv(this.addr,a),mi(r,a));for(let s=0;s!==n;++s)i.setTextureCube(t[s]||i0,a[s])}function jb(e,t,i){let r=this.cache,n=t.length,a=Wl(i,n);pi(r,a)||(e.uniform1iv(this.addr,a),mi(r,a));for(let s=0;s!==n;++s)i.setTexture2DArray(t[s]||e0,a[s])}function qb(e){switch(e){case 5126:return Cb;case 35664:return Rb;case 35665:return Lb;case 35666:return Ib;case 35674:return Pb;case 35675:return Db;case 35676:return Ub;case 5124:case 35670:return kb;case 35667:case 35671:return Nb;case 35668:case 35672:return Fb;case 35669:case 35673:return zb;case 5125:return Ob;case 36294:return Bb;case 36295:return Hb;case 36296:return Vb;case 35678:case 36198:case 36298:case 36306:case 35682:return Gb;case 35679:case 36299:case 36307:return $b;case 35680:case 36300:case 36308:case 36293:return Wb;case 36289:case 36303:case 36311:case 36292:return jb}}var Xb=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ab(t.type)}},Zb=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qb(t.type)}},Yb=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let n=0,a=r.length;n!==a;++n){let s=r[n];s.setValue(e,t[s.id],i)}}},rh=/(\w+)(\])?(\[|\.)?/g;function Yp(e,t){e.seq.push(t),e.map[t.id]=t}function Kb(e,t,i){let r=e.name,n=r.length;for(rh.lastIndex=0;;){let a=rh.exec(r),s=rh.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===n){Yp(i,c===void 0?new Xb(o,e,t):new Zb(o,e,t));break}else{let h=i.map[o];h===void 0&&(h=new Yb(o),Yp(i,h)),i=h}}}var Il=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let n=e.getActiveUniform(t,r),a=e.getUniformLocation(t,n.name);Kb(n,a,this)}}setValue(e,t,i,r){let n=this.map[t];n!==void 0&&n.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let n=0,a=t.length;n!==a;++n){let s=t[n],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,n=e.length;r!==n;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Kp(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Jb=37297,Qb=0;function eM(e,t){let i=e.split(`
`),r=[],n=Math.max(t-6,0),a=Math.min(t+6,i.length);for(let s=n;s<a;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var Jp=new mt;function tM(e){Ut._getMatrix(Jp,Ut.workingColorSpace,e);let t=`mat3( ${Jp.elements.map(i=>i.toFixed(4))} )`;switch(Ut.getTransfer(e)){case Dl:return[t,"LinearTransferOETF"];case Bt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Qp(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),n=(e.getShaderInfoLog(t)||"").trim();if(r&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return i.toUpperCase()+`

`+n+`

`+eM(e.getShaderSource(t),s)}else return n}function iM(e,t){let i=tM(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function rM(e,t){let i;switch(t){case Vv:i="Linear";break;case Gv:i="Reinhard";break;case $v:i="Cineon";break;case Wv:i="ACESFilmic";break;case qv:i="AgX";break;case Xv:i="Neutral";break;case jv:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var wl=new X;function nM(){Ut.getLuminanceCoefficients(wl);let e=wl.x.toFixed(4),t=wl.y.toFixed(4),i=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function aM(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(no).join(`
`)}function sM(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function oM(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let n=0;n<r;n++){let a=e.getActiveAttrib(t,n),s=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),i[s]={type:a.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function no(e){return e!==""}function em(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tm(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var lM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zh(e){return e.replace(lM,uM)}var cM=new Map;function uM(e,t){let i=yt[t];if(i===void 0){let r=cM.get(t);if(r!==void 0)i=yt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Zh(i)}var hM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function im(e){return e.replace(hM,dM)}function dM(e,t,i,r){let n="";for(let a=parseInt(t);a<parseInt(i);a++)n+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function rm(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function fM(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===om?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Yh?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===an&&(t="SHADOWMAP_TYPE_VSM"),t}function pM(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case es:case ts:t="ENVMAP_TYPE_CUBE";break;case zl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mM(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===ts&&(t="ENVMAP_MODE_REFRACTION"),t}function gM(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Kh:t="ENVMAP_BLENDING_MULTIPLY";break;case Bv:t="ENVMAP_BLENDING_MIX";break;case Hv:t="ENVMAP_BLENDING_ADD";break}return t}function vM(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function xM(e,t,i,r){let n=e.getContext(),a=i.defines,s=i.vertexShader,o=i.fragmentShader,l=fM(i),c=pM(i),h=mM(i),d=gM(i),f=vM(i),x=aM(i),v=sM(a),m=n.createProgram(),g,u,y=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(g=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(no).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(no).join(`
`),u.length>0&&(u+=`
`)):(g=[rm(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(no).join(`
`),u=[rm(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==kn?"#define TONE_MAPPING":"",i.toneMapping!==kn?yt.tonemapping_pars_fragment:"",i.toneMapping!==kn?rM("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,iM("linearToOutputTexel",i.outputColorSpace),nM(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(no).join(`
`)),s=Zh(s),s=em(s,i),s=tm(s,i),o=Zh(o),o=em(o,i),o=tm(o,i),s=im(s),o=im(o),i.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",i.glslVersion===lp?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===lp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let p=y+g+s,_=y+u+o,M=Kp(n,n.VERTEX_SHADER,p),b=Kp(n,n.FRAGMENT_SHADER,_);n.attachShader(m,M),n.attachShader(m,b),i.index0AttributeName!==void 0?n.bindAttribLocation(m,0,i.index0AttributeName):i.morphTargets===!0&&n.bindAttribLocation(m,0,"position"),n.linkProgram(m);function S(C){if(e.debug.checkShaderErrors){let R=n.getProgramInfoLog(m)||"",A=n.getShaderInfoLog(M)||"",L=n.getShaderInfoLog(b)||"",P=R.trim(),U=A.trim(),O=L.trim(),I=!0,z=!0;if(n.getProgramParameter(m,n.LINK_STATUS)===!1)if(I=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(n,m,M,b);else{let V=Qp(n,M,"vertex"),$=Qp(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(m,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+V+`
`+$)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(U===""||O==="")&&(z=!1);z&&(C.diagnostics={runnable:I,programLog:P,vertexShader:{log:U,prefix:g},fragmentShader:{log:O,prefix:u}})}n.deleteShader(M),n.deleteShader(b),E=new Il(n,m),w=oM(n,m)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=n.getProgramParameter(m,Jb)),T},this.destroy=function(){r.releaseStatesOfProgram(this),n.deleteProgram(m),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Qb++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=b,this}var _M=0,yM=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),n=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new bM(e),t.set(e,i)),i}},bM=class{constructor(e){this.id=_M++,this.code=e,this.usedTimes=0}};function MM(e,t,i,r,n,a,s){let o=new Am,l=new yM,c=new Set,h=[],d=n.logarithmicDepthBuffer,f=n.vertexTextures,x=n.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,T,C,R,A){let L=R.fog,P=A.geometry,U=w.isMeshStandardMaterial?R.environment:null,O=(w.isMeshStandardMaterial?i:t).get(w.envMap||U),I=O&&O.mapping===zl?O.image.height:null,z=v[w.type];w.precision!==null&&(x=n.getMaxPrecision(w.precision),x!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",x,"instead."));let V=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,$=V!==void 0?V.length:0,K=0;P.morphAttributes.position!==void 0&&(K=1),P.morphAttributes.normal!==void 0&&(K=2),P.morphAttributes.color!==void 0&&(K=3);let xe,ue,W,Q;if(z){let bt=Rr[z];xe=bt.vertexShader,ue=bt.fragmentShader}else xe=w.vertexShader,ue=w.fragmentShader,l.update(w),W=l.getVertexShaderID(w),Q=l.getFragmentShaderID(w);let se=e.getRenderTarget(),pe=e.state.buffers.depth.getReversed(),Z=A.isInstancedMesh===!0,ee=A.isBatchedMesh===!0,ie=!!w.map,N=!!w.matcap,me=!!O,Ee=!!w.aoMap,Ge=!!w.lightMap,he=!!w.bumpMap,Pe=!!w.normalMap,we=!!w.displacementMap,ve=!!w.emissiveMap,nt=!!w.metalnessMap,Ce=!!w.roughnessMap,it=w.anisotropy>0,H=w.clearcoat>0,D=w.dispersion>0,q=w.iridescence>0,ne=w.sheen>0,ce=w.transmission>0,re=it&&!!w.anisotropyMap,Re=H&&!!w.clearcoatMap,_e=H&&!!w.clearcoatNormalMap,$e=H&&!!w.clearcoatRoughnessMap,je=q&&!!w.iridescenceMap,ye=q&&!!w.iridescenceThicknessMap,Me=ne&&!!w.sheenColorMap,ke=ne&&!!w.sheenRoughnessMap,He=!!w.specularMap,Le=!!w.specularColorMap,st=!!w.specularIntensityMap,j=ce&&!!w.transmissionMap,De=ce&&!!w.thicknessMap,Ue=!!w.gradientMap,Ye=!!w.alphaMap,Se=w.alphaTest>0,ge=!!w.alphaHash,Xe=!!w.extensions,Je=kn;w.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Je=e.toneMapping);let jt={shaderID:z,shaderType:w.type,shaderName:w.name,vertexShader:xe,fragmentShader:ue,defines:w.defines,customVertexShaderID:W,customFragmentShaderID:Q,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:x,batching:ee,batchingColor:ee&&A._colorsTexture!==null,instancing:Z,instancingColor:Z&&A.instanceColor!==null,instancingMorph:Z&&A.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?e.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:is,alphaToCoverage:!!w.alphaToCoverage,map:ie,matcap:N,envMap:me,envMapMode:me&&O.mapping,envMapCubeUVHeight:I,aoMap:Ee,lightMap:Ge,bumpMap:he,normalMap:Pe,displacementMap:f&&we,emissiveMap:ve,normalMapObjectSpace:Pe&&w.normalMapType===Jv,normalMapTangentSpace:Pe&&w.normalMapType===vm,metalnessMap:nt,roughnessMap:Ce,anisotropy:it,anisotropyMap:re,clearcoat:H,clearcoatMap:Re,clearcoatNormalMap:_e,clearcoatRoughnessMap:$e,dispersion:D,iridescence:q,iridescenceMap:je,iridescenceThicknessMap:ye,sheen:ne,sheenColorMap:Me,sheenRoughnessMap:ke,specularMap:He,specularColorMap:Le,specularIntensityMap:st,transmission:ce,transmissionMap:j,thicknessMap:De,gradientMap:Ue,opaque:w.transparent===!1&&w.blending===Pr&&w.alphaToCoverage===!1,alphaMap:Ye,alphaTest:Se,alphaHash:ge,combine:w.combine,mapUv:ie&&m(w.map.channel),aoMapUv:Ee&&m(w.aoMap.channel),lightMapUv:Ge&&m(w.lightMap.channel),bumpMapUv:he&&m(w.bumpMap.channel),normalMapUv:Pe&&m(w.normalMap.channel),displacementMapUv:we&&m(w.displacementMap.channel),emissiveMapUv:ve&&m(w.emissiveMap.channel),metalnessMapUv:nt&&m(w.metalnessMap.channel),roughnessMapUv:Ce&&m(w.roughnessMap.channel),anisotropyMapUv:re&&m(w.anisotropyMap.channel),clearcoatMapUv:Re&&m(w.clearcoatMap.channel),clearcoatNormalMapUv:_e&&m(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$e&&m(w.clearcoatRoughnessMap.channel),iridescenceMapUv:je&&m(w.iridescenceMap.channel),iridescenceThicknessMapUv:ye&&m(w.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&m(w.sheenColorMap.channel),sheenRoughnessMapUv:ke&&m(w.sheenRoughnessMap.channel),specularMapUv:He&&m(w.specularMap.channel),specularColorMapUv:Le&&m(w.specularColorMap.channel),specularIntensityMapUv:st&&m(w.specularIntensityMap.channel),transmissionMapUv:j&&m(w.transmissionMap.channel),thicknessMapUv:De&&m(w.thicknessMap.channel),alphaMapUv:Ye&&m(w.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Pe||it),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!P.attributes.uv&&(ie||Ye),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pe,skinning:A.isSkinnedMesh===!0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:K,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:w.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Je,decodeVideoTexture:ie&&w.map.isVideoTexture===!0&&Ut.getTransfer(w.map.colorSpace)===Bt,decodeVideoTextureEmissive:ve&&w.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(w.emissiveMap.colorSpace)===Bt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===ci,flipSided:w.side===_i,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Xe&&w.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&w.extensions.multiDraw===!0||ee)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function u(w){let T=[];if(w.shaderID?T.push(w.shaderID):(T.push(w.customVertexShaderID),T.push(w.customFragmentShaderID)),w.defines!==void 0)for(let C in w.defines)T.push(C),T.push(w.defines[C]);return w.isRawShaderMaterial===!1&&(y(T,w),p(T,w),T.push(e.outputColorSpace)),T.push(w.customProgramCacheKey),T.join()}function y(w,T){w.push(T.precision),w.push(T.outputColorSpace),w.push(T.envMapMode),w.push(T.envMapCubeUVHeight),w.push(T.mapUv),w.push(T.alphaMapUv),w.push(T.lightMapUv),w.push(T.aoMapUv),w.push(T.bumpMapUv),w.push(T.normalMapUv),w.push(T.displacementMapUv),w.push(T.emissiveMapUv),w.push(T.metalnessMapUv),w.push(T.roughnessMapUv),w.push(T.anisotropyMapUv),w.push(T.clearcoatMapUv),w.push(T.clearcoatNormalMapUv),w.push(T.clearcoatRoughnessMapUv),w.push(T.iridescenceMapUv),w.push(T.iridescenceThicknessMapUv),w.push(T.sheenColorMapUv),w.push(T.sheenRoughnessMapUv),w.push(T.specularMapUv),w.push(T.specularColorMapUv),w.push(T.specularIntensityMapUv),w.push(T.transmissionMapUv),w.push(T.thicknessMapUv),w.push(T.combine),w.push(T.fogExp2),w.push(T.sizeAttenuation),w.push(T.morphTargetsCount),w.push(T.morphAttributeCount),w.push(T.numDirLights),w.push(T.numPointLights),w.push(T.numSpotLights),w.push(T.numSpotLightMaps),w.push(T.numHemiLights),w.push(T.numRectAreaLights),w.push(T.numDirLightShadows),w.push(T.numPointLightShadows),w.push(T.numSpotLightShadows),w.push(T.numSpotLightShadowsWithMaps),w.push(T.numLightProbes),w.push(T.shadowMapType),w.push(T.toneMapping),w.push(T.numClippingPlanes),w.push(T.numClipIntersection),w.push(T.depthPacking)}function p(w,T){o.disableAll(),T.supportsVertexTextures&&o.enable(0),T.instancing&&o.enable(1),T.instancingColor&&o.enable(2),T.instancingMorph&&o.enable(3),T.matcap&&o.enable(4),T.envMap&&o.enable(5),T.normalMapObjectSpace&&o.enable(6),T.normalMapTangentSpace&&o.enable(7),T.clearcoat&&o.enable(8),T.iridescence&&o.enable(9),T.alphaTest&&o.enable(10),T.vertexColors&&o.enable(11),T.vertexAlphas&&o.enable(12),T.vertexUv1s&&o.enable(13),T.vertexUv2s&&o.enable(14),T.vertexUv3s&&o.enable(15),T.vertexTangents&&o.enable(16),T.anisotropy&&o.enable(17),T.alphaHash&&o.enable(18),T.batching&&o.enable(19),T.dispersion&&o.enable(20),T.batchingColor&&o.enable(21),T.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),w.push(o.mask)}function _(w){let T=v[w.type],C;if(T){let R=Rr[T];C=Ax.clone(R.uniforms)}else C=w.uniforms;return C}function M(w,T){let C;for(let R=0,A=h.length;R<A;R++){let L=h[R];if(L.cacheKey===T){C=L,++C.usedTimes;break}}return C===void 0&&(C=new xM(e,T,w,a),h.push(C)),C}function b(w){if(--w.usedTimes===0){let T=h.indexOf(w);h[T]=h[h.length-1],h.pop(),w.destroy()}}function S(w){l.remove(w)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:_,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:E}}function SM(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function n(s,o,l){e.get(s)[o]=l}function a(){e=new WeakMap}return{has:t,get:i,remove:r,update:n,dispose:a}}function wM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function nm(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function am(){let e=[],t=0,i=[],r=[],n=[];function a(){t=0,i.length=0,r.length=0,n.length=0}function s(d,f,x,v,m,g){let u=e[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:x,groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},e[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=x,u.groupOrder=v,u.renderOrder=d.renderOrder,u.z=m,u.group=g),t++,u}function o(d,f,x,v,m,g){let u=s(d,f,x,v,m,g);x.transmission>0?r.push(u):x.transparent===!0?n.push(u):i.push(u)}function l(d,f,x,v,m,g){let u=s(d,f,x,v,m,g);x.transmission>0?r.unshift(u):x.transparent===!0?n.unshift(u):i.unshift(u)}function c(d,f){i.length>1&&i.sort(d||wM),r.length>1&&r.sort(f||nm),n.length>1&&n.sort(f||nm)}function h(){for(let d=t,f=e.length;d<f;d++){let x=e[d];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:i,transmissive:r,transparent:n,init:a,push:o,unshift:l,finish:h,sort:c}}function TM(){let e=new WeakMap;function t(r,n){let a=e.get(r),s;return a===void 0?(s=new am,e.set(r,[s])):n>=a.length?(s=new am,a.push(s)):s=a[n],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function EM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new X,color:new Ve};break;case"SpotLight":i={position:new X,direction:new X,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new X,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":i={direction:new X,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":i={color:new Ve,position:new X,halfWidth:new X,halfHeight:new X};break}return e[t.id]=i,i}}}function AM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var CM=0;function RM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function LM(e){let t=new EM,i=AM(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new X);let n=new X,a=new Ft,s=new Ft;function o(c){let h=0,d=0,f=0;for(let w=0;w<9;w++)r.probe[w].set(0,0,0);let x=0,v=0,m=0,g=0,u=0,y=0,p=0,_=0,M=0,b=0,S=0;c.sort(RM);for(let w=0,T=c.length;w<T;w++){let C=c[w],R=C.color,A=C.intensity,L=C.distance,P=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=R.r*A,d+=R.g*A,f+=R.b*A;else if(C.isLightProbe){for(let U=0;U<9;U++)r.probe[U].addScaledVector(C.sh.coefficients[U],A);S++}else if(C.isDirectionalLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let O=C.shadow,I=i.get(C);I.shadowIntensity=O.intensity,I.shadowBias=O.bias,I.shadowNormalBias=O.normalBias,I.shadowRadius=O.radius,I.shadowMapSize=O.mapSize,r.directionalShadow[x]=I,r.directionalShadowMap[x]=P,r.directionalShadowMatrix[x]=C.shadow.matrix,y++}r.directional[x]=U,x++}else if(C.isSpotLight){let U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(R).multiplyScalar(A),U.distance=L,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,r.spot[m]=U;let O=C.shadow;if(C.map&&(r.spotLightMap[M]=C.map,M++,O.updateMatrices(C),C.castShadow&&b++),r.spotLightMatrix[m]=O.matrix,C.castShadow){let I=i.get(C);I.shadowIntensity=O.intensity,I.shadowBias=O.bias,I.shadowNormalBias=O.normalBias,I.shadowRadius=O.radius,I.shadowMapSize=O.mapSize,r.spotShadow[m]=I,r.spotShadowMap[m]=P,_++}m++}else if(C.isRectAreaLight){let U=t.get(C);U.color.copy(R).multiplyScalar(A),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),r.rectArea[g]=U,g++}else if(C.isPointLight){let U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){let O=C.shadow,I=i.get(C);I.shadowIntensity=O.intensity,I.shadowBias=O.bias,I.shadowNormalBias=O.normalBias,I.shadowRadius=O.radius,I.shadowMapSize=O.mapSize,I.shadowCameraNear=O.camera.near,I.shadowCameraFar=O.camera.far,r.pointShadow[v]=I,r.pointShadowMap[v]=P,r.pointShadowMatrix[v]=C.shadow.matrix,p++}r.point[v]=U,v++}else if(C.isHemisphereLight){let U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(A),U.groundColor.copy(C.groundColor).multiplyScalar(A),r.hemi[u]=U,u++}}g>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Be.LTC_FLOAT_1,r.rectAreaLTC2=Be.LTC_FLOAT_2):(r.rectAreaLTC1=Be.LTC_HALF_1,r.rectAreaLTC2=Be.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=d,r.ambient[2]=f;let E=r.hash;(E.directionalLength!==x||E.pointLength!==v||E.spotLength!==m||E.rectAreaLength!==g||E.hemiLength!==u||E.numDirectionalShadows!==y||E.numPointShadows!==p||E.numSpotShadows!==_||E.numSpotMaps!==M||E.numLightProbes!==S)&&(r.directional.length=x,r.spot.length=m,r.rectArea.length=g,r.point.length=v,r.hemi.length=u,r.directionalShadow.length=y,r.directionalShadowMap.length=y,r.pointShadow.length=p,r.pointShadowMap.length=p,r.spotShadow.length=_,r.spotShadowMap.length=_,r.directionalShadowMatrix.length=y,r.pointShadowMatrix.length=p,r.spotLightMatrix.length=_+M-b,r.spotLightMap.length=M,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=S,E.directionalLength=x,E.pointLength=v,E.spotLength=m,E.rectAreaLength=g,E.hemiLength=u,E.numDirectionalShadows=y,E.numPointShadows=p,E.numSpotShadows=_,E.numSpotMaps=M,E.numLightProbes=S,r.version=CM++)}function l(c,h){let d=0,f=0,x=0,v=0,m=0,g=h.matrixWorldInverse;for(let u=0,y=c.length;u<y;u++){let p=c[u];if(p.isDirectionalLight){let _=r.directional[d];_.direction.setFromMatrixPosition(p.matrixWorld),n.setFromMatrixPosition(p.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),d++}else if(p.isSpotLight){let _=r.spot[x];_.position.setFromMatrixPosition(p.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(p.matrixWorld),n.setFromMatrixPosition(p.target.matrixWorld),_.direction.sub(n),_.direction.transformDirection(g),x++}else if(p.isRectAreaLight){let _=r.rectArea[v];_.position.setFromMatrixPosition(p.matrixWorld),_.position.applyMatrix4(g),s.identity(),a.copy(p.matrixWorld),a.premultiply(g),s.extractRotation(a),_.halfWidth.set(p.width*.5,0,0),_.halfHeight.set(0,p.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),v++}else if(p.isPointLight){let _=r.point[f];_.position.setFromMatrixPosition(p.matrixWorld),_.position.applyMatrix4(g),f++}else if(p.isHemisphereLight){let _=r.hemi[m];_.direction.setFromMatrixPosition(p.matrixWorld),_.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:r}}function sm(e){let t=new LM(e),i=[],r=[];function n(h){c.camera=h,i.length=0,r.length=0}function a(h){i.push(h)}function s(h){r.push(h)}function o(){t.setup(i)}function l(h){t.setupView(i,h)}let c={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function IM(e){let t=new WeakMap;function i(n,a=0){let s=t.get(n),o;return s===void 0?(o=new sm(e),t.set(n,[o])):a>=s.length?(o=new sm(e),s.push(o)):o=s[a],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var PM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,DM=`uniform sampler2D shadow_pass;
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
}`;function UM(e,t,i){let r=new fo,n=new ot,a=new ot,s=new Ct,o=new Ox({depthPacking:Kv}),l=new Bx,c={},h=i.maxTextureSize,d={[Fn]:_i,[_i]:Fn,[ci]:ci},f=new yi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:PM,fragmentShader:DM}),x=f.clone();x.defines.HORIZONTAL_PASS=1;let v=new ei;v.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Ot(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=om;let u=this.type;this.render=function(b,S,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let w=e.getRenderTarget(),T=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),R=e.state;R.setBlending(Un),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let A=u!==an&&this.type===an,L=u===an&&this.type!==an;for(let P=0,U=b.length;P<U;P++){let O=b[P],I=O.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;n.copy(I.mapSize);let z=I.getFrameExtents();if(n.multiply(z),a.copy(I.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/z.x),n.x=a.x*z.x,I.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/z.y),n.y=a.y*z.y,I.mapSize.y=a.y)),I.map===null||A===!0||L===!0){let $=this.type!==an?{minFilter:Ki,magFilter:Ki}:{};I.map!==null&&I.map.dispose(),I.map=new cn(n.x,n.y,$),I.map.texture.name=O.name+".shadowMap",I.camera.updateProjectionMatrix()}e.setRenderTarget(I.map),e.clear();let V=I.getViewportCount();for(let $=0;$<V;$++){let K=I.getViewport($);s.set(a.x*K.x,a.y*K.y,a.x*K.z,a.y*K.w),R.viewport(s),I.updateMatrices(O,$),r=I.getFrustum(),_(S,E,I.camera,O,this.type)}I.isPointLightShadow!==!0&&this.type===an&&y(I,E),I.needsUpdate=!1}u=this.type,g.needsUpdate=!1,e.setRenderTarget(w,T,C)};function y(b,S){let E=t.update(m);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,x.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,x.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new cn(n.x,n.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(S,null,E,f,m,null),x.uniforms.shadow_pass.value=b.mapPass.texture,x.uniforms.resolution.value=b.mapSize,x.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(S,null,E,x,m,null)}function p(b,S,E,w){let T=null,C=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)T=C;else if(T=E.isPointLight===!0?l:o,e.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let R=T.uuid,A=S.uuid,L=c[R];L===void 0&&(L={},c[R]=L);let P=L[A];P===void 0&&(P=T.clone(),L[A]=P,S.addEventListener("dispose",M)),T=P}if(T.visible=S.visible,T.wireframe=S.wireframe,w===an?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:d[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let R=e.properties.get(T);R.light=E}return T}function _(b,S,E,w,T){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===an)&&(!b.frustumCulled||r.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let R=t.update(b),A=b.material;if(Array.isArray(A)){let L=R.groups;for(let P=0,U=L.length;P<U;P++){let O=L[P],I=A[O.materialIndex];if(I&&I.visible){let z=p(b,I,w,T);b.onBeforeShadow(e,b,S,E,R,z,O),e.renderBufferDirect(E,null,R,z,b,O),b.onAfterShadow(e,b,S,E,R,z,O)}}}else if(A.visible){let L=p(b,A,w,T);b.onBeforeShadow(e,b,S,E,R,L,null),e.renderBufferDirect(E,null,R,L,b,null),b.onAfterShadow(e,b,S,E,R,L,null)}}let C=b.children;for(let R=0,A=C.length;R<A;R++)_(C[R],S,E,w,T)}function M(b){b.target.removeEventListener("dispose",M);for(let S in c){let E=c[S],w=b.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}var kM={[sh]:oh,[lh]:hh,[ch]:dh,[Qa]:uh,[oh]:sh,[hh]:lh,[dh]:ch,[uh]:Qa};function NM(e,t){function i(){let j=!1,De=new Ct,Ue=null,Ye=new Ct(0,0,0,0);return{setMask:function(Se){Ue!==Se&&!j&&(e.colorMask(Se,Se,Se,Se),Ue=Se)},setLocked:function(Se){j=Se},setClear:function(Se,ge,Xe,Je,jt){jt===!0&&(Se*=Je,ge*=Je,Xe*=Je),De.set(Se,ge,Xe,Je),Ye.equals(De)===!1&&(e.clearColor(Se,ge,Xe,Je),Ye.copy(De))},reset:function(){j=!1,Ue=null,Ye.set(-1,0,0,0)}}}function r(){let j=!1,De=!1,Ue=null,Ye=null,Se=null;return{setReversed:function(ge){if(De!==ge){let Xe=t.get("EXT_clip_control");ge?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),De=ge;let Je=Se;Se=null,this.setClear(Je)}},getReversed:function(){return De},setTest:function(ge){ge?se(e.DEPTH_TEST):pe(e.DEPTH_TEST)},setMask:function(ge){Ue!==ge&&!j&&(e.depthMask(ge),Ue=ge)},setFunc:function(ge){if(De&&(ge=kM[ge]),Ye!==ge){switch(ge){case sh:e.depthFunc(e.NEVER);break;case oh:e.depthFunc(e.ALWAYS);break;case lh:e.depthFunc(e.LESS);break;case Qa:e.depthFunc(e.LEQUAL);break;case ch:e.depthFunc(e.EQUAL);break;case uh:e.depthFunc(e.GEQUAL);break;case hh:e.depthFunc(e.GREATER);break;case dh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ye=ge}},setLocked:function(ge){j=ge},setClear:function(ge){Se!==ge&&(De&&(ge=1-ge),e.clearDepth(ge),Se=ge)},reset:function(){j=!1,Ue=null,Ye=null,Se=null,De=!1}}}function n(){let j=!1,De=null,Ue=null,Ye=null,Se=null,ge=null,Xe=null,Je=null,jt=null;return{setTest:function(bt){j||(bt?se(e.STENCIL_TEST):pe(e.STENCIL_TEST))},setMask:function(bt){De!==bt&&!j&&(e.stencilMask(bt),De=bt)},setFunc:function(bt,Ui,Wi){(Ue!==bt||Ye!==Ui||Se!==Wi)&&(e.stencilFunc(bt,Ui,Wi),Ue=bt,Ye=Ui,Se=Wi)},setOp:function(bt,Ui,Wi){(ge!==bt||Xe!==Ui||Je!==Wi)&&(e.stencilOp(bt,Ui,Wi),ge=bt,Xe=Ui,Je=Wi)},setLocked:function(bt){j=bt},setClear:function(bt){jt!==bt&&(e.clearStencil(bt),jt=bt)},reset:function(){j=!1,De=null,Ue=null,Ye=null,Se=null,ge=null,Xe=null,Je=null,jt=null}}}let a=new i,s=new r,o=new n,l=new WeakMap,c=new WeakMap,h={},d={},f=new WeakMap,x=[],v=null,m=!1,g=null,u=null,y=null,p=null,_=null,M=null,b=null,S=new Ve(0,0,0),E=0,w=!1,T=null,C=null,R=null,A=null,L=null,P=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,O=0,I=e.getParameter(e.VERSION);I.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(I)[1]),U=O>=1):I.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),U=O>=2);let z=null,V={},$=e.getParameter(e.SCISSOR_BOX),K=e.getParameter(e.VIEWPORT),xe=new Ct().fromArray($),ue=new Ct().fromArray(K);function W(j,De,Ue,Ye){let Se=new Uint8Array(4),ge=e.createTexture();e.bindTexture(j,ge),e.texParameteri(j,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(j,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Xe=0;Xe<Ue;Xe++)j===e.TEXTURE_3D||j===e.TEXTURE_2D_ARRAY?e.texImage3D(De,0,e.RGBA,1,1,Ye,0,e.RGBA,e.UNSIGNED_BYTE,Se):e.texImage2D(De+Xe,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,Se);return ge}let Q={};Q[e.TEXTURE_2D]=W(e.TEXTURE_2D,e.TEXTURE_2D,1),Q[e.TEXTURE_CUBE_MAP]=W(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[e.TEXTURE_2D_ARRAY]=W(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),Q[e.TEXTURE_3D]=W(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),se(e.DEPTH_TEST),s.setFunc(Qa),he(!1),Pe(tp),se(e.CULL_FACE),Ee(Un);function se(j){h[j]!==!0&&(e.enable(j),h[j]=!0)}function pe(j){h[j]!==!1&&(e.disable(j),h[j]=!1)}function Z(j,De){return d[j]!==De?(e.bindFramebuffer(j,De),d[j]=De,j===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=De),j===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=De),!0):!1}function ee(j,De){let Ue=x,Ye=!1;if(j){Ue=f.get(De),Ue===void 0&&(Ue=[],f.set(De,Ue));let Se=j.textures;if(Ue.length!==Se.length||Ue[0]!==e.COLOR_ATTACHMENT0){for(let ge=0,Xe=Se.length;ge<Xe;ge++)Ue[ge]=e.COLOR_ATTACHMENT0+ge;Ue.length=Se.length,Ye=!0}}else Ue[0]!==e.BACK&&(Ue[0]=e.BACK,Ye=!0);Ye&&e.drawBuffers(Ue)}function ie(j){return v!==j?(e.useProgram(j),v=j,!0):!1}let N={[ia]:e.FUNC_ADD,[Sv]:e.FUNC_SUBTRACT,[wv]:e.FUNC_REVERSE_SUBTRACT};N[Tv]=e.MIN,N[Ev]=e.MAX;let me={[Av]:e.ZERO,[Cv]:e.ONE,[Rv]:e.SRC_COLOR,[nh]:e.SRC_ALPHA,[kv]:e.SRC_ALPHA_SATURATE,[Dv]:e.DST_COLOR,[Iv]:e.DST_ALPHA,[Lv]:e.ONE_MINUS_SRC_COLOR,[ah]:e.ONE_MINUS_SRC_ALPHA,[Uv]:e.ONE_MINUS_DST_COLOR,[Pv]:e.ONE_MINUS_DST_ALPHA,[Nv]:e.CONSTANT_COLOR,[Fv]:e.ONE_MINUS_CONSTANT_COLOR,[zv]:e.CONSTANT_ALPHA,[Ov]:e.ONE_MINUS_CONSTANT_ALPHA};function Ee(j,De,Ue,Ye,Se,ge,Xe,Je,jt,bt){if(j===Un){m===!0&&(pe(e.BLEND),m=!1);return}if(m===!1&&(se(e.BLEND),m=!0),j!==Mv){if(j!==g||bt!==w){if((u!==ia||_!==ia)&&(e.blendEquation(e.FUNC_ADD),u=ia,_=ia),bt)switch(j){case Pr:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Dr:e.blendFunc(e.ONE,e.ONE);break;case ip:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case rp:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Pr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Dr:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case ip:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rp:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}y=null,p=null,M=null,b=null,S.set(0,0,0),E=0,g=j,w=bt}return}Se=Se||De,ge=ge||Ue,Xe=Xe||Ye,(De!==u||Se!==_)&&(e.blendEquationSeparate(N[De],N[Se]),u=De,_=Se),(Ue!==y||Ye!==p||ge!==M||Xe!==b)&&(e.blendFuncSeparate(me[Ue],me[Ye],me[ge],me[Xe]),y=Ue,p=Ye,M=ge,b=Xe),(Je.equals(S)===!1||jt!==E)&&(e.blendColor(Je.r,Je.g,Je.b,jt),S.copy(Je),E=jt),g=j,w=!1}function Ge(j,De){j.side===ci?pe(e.CULL_FACE):se(e.CULL_FACE);let Ue=j.side===_i;De&&(Ue=!Ue),he(Ue),j.blending===Pr&&j.transparent===!1?Ee(Un):Ee(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),s.setFunc(j.depthFunc),s.setTest(j.depthTest),s.setMask(j.depthWrite),a.setMask(j.colorWrite);let Ye=j.stencilWrite;o.setTest(Ye),Ye&&(o.setMask(j.stencilWriteMask),o.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),o.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),ve(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):pe(e.SAMPLE_ALPHA_TO_COVERAGE)}function he(j){T!==j&&(j?e.frontFace(e.CW):e.frontFace(e.CCW),T=j)}function Pe(j){j!==yv?(se(e.CULL_FACE),j!==C&&(j===tp?e.cullFace(e.BACK):j===bv?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):pe(e.CULL_FACE),C=j}function we(j){j!==R&&(U&&e.lineWidth(j),R=j)}function ve(j,De,Ue){j?(se(e.POLYGON_OFFSET_FILL),(A!==De||L!==Ue)&&(e.polygonOffset(De,Ue),A=De,L=Ue)):pe(e.POLYGON_OFFSET_FILL)}function nt(j){j?se(e.SCISSOR_TEST):pe(e.SCISSOR_TEST)}function Ce(j){j===void 0&&(j=e.TEXTURE0+P-1),z!==j&&(e.activeTexture(j),z=j)}function it(j,De,Ue){Ue===void 0&&(z===null?Ue=e.TEXTURE0+P-1:Ue=z);let Ye=V[Ue];Ye===void 0&&(Ye={type:void 0,texture:void 0},V[Ue]=Ye),(Ye.type!==j||Ye.texture!==De)&&(z!==Ue&&(e.activeTexture(Ue),z=Ue),e.bindTexture(j,De||Q[j]),Ye.type=j,Ye.texture=De)}function H(){let j=V[z];j!==void 0&&j.type!==void 0&&(e.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function D(){try{e.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function q(){try{e.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ne(){try{e.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ce(){try{e.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function re(){try{e.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Re(){try{e.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function _e(){try{e.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function $e(){try{e.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function je(){try{e.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ye(){try{e.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Me(j){xe.equals(j)===!1&&(e.scissor(j.x,j.y,j.z,j.w),xe.copy(j))}function ke(j){ue.equals(j)===!1&&(e.viewport(j.x,j.y,j.z,j.w),ue.copy(j))}function He(j,De){let Ue=c.get(De);Ue===void 0&&(Ue=new WeakMap,c.set(De,Ue));let Ye=Ue.get(j);Ye===void 0&&(Ye=e.getUniformBlockIndex(De,j.name),Ue.set(j,Ye))}function Le(j,De){let Ue=c.get(De).get(j);l.get(De)!==Ue&&(e.uniformBlockBinding(De,Ue,j.__bindingPointIndex),l.set(De,Ue))}function st(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},z=null,V={},d={},f=new WeakMap,x=[],v=null,m=!1,g=null,u=null,y=null,p=null,_=null,M=null,b=null,S=new Ve(0,0,0),E=0,w=!1,T=null,C=null,R=null,A=null,L=null,xe.set(0,0,e.canvas.width,e.canvas.height),ue.set(0,0,e.canvas.width,e.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:se,disable:pe,bindFramebuffer:Z,drawBuffers:ee,useProgram:ie,setBlending:Ee,setMaterial:Ge,setFlipSided:he,setCullFace:Pe,setLineWidth:we,setPolygonOffset:ve,setScissorTest:nt,activeTexture:Ce,bindTexture:it,unbindTexture:H,compressedTexImage2D:D,compressedTexImage3D:q,texImage2D:je,texImage3D:ye,updateUBOMapping:He,uniformBlockBinding:Le,texStorage2D:_e,texStorage3D:$e,texSubImage2D:ne,texSubImage3D:ce,compressedTexSubImage2D:re,compressedTexSubImage3D:Re,scissor:Me,viewport:ke,reset:st}}function FM(e,t,i,r,n,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,d,f=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(H,D){return x?new OffscreenCanvas(H,D):kl("canvas")}function m(H,D,q){let ne=1,ce=it(H);if((ce.width>q||ce.height>q)&&(ne=q/Math.max(ce.width,ce.height)),ne<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let re=Math.floor(ne*ce.width),Re=Math.floor(ne*ce.height);d===void 0&&(d=v(re,Re));let _e=D?v(re,Re):d;return _e.width=re,_e.height=Re,_e.getContext("2d").drawImage(H,0,0,re,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+re+"x"+Re+")."),_e}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),H;return H}function g(H){return H.generateMipmaps}function u(H){e.generateMipmap(H)}function y(H){return H.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?e.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function p(H,D,q,ne,ce=!1){if(H!==null){if(e[H]!==void 0)return e[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let re=D;if(D===e.RED&&(q===e.FLOAT&&(re=e.R32F),q===e.HALF_FLOAT&&(re=e.R16F),q===e.UNSIGNED_BYTE&&(re=e.R8)),D===e.RED_INTEGER&&(q===e.UNSIGNED_BYTE&&(re=e.R8UI),q===e.UNSIGNED_SHORT&&(re=e.R16UI),q===e.UNSIGNED_INT&&(re=e.R32UI),q===e.BYTE&&(re=e.R8I),q===e.SHORT&&(re=e.R16I),q===e.INT&&(re=e.R32I)),D===e.RG&&(q===e.FLOAT&&(re=e.RG32F),q===e.HALF_FLOAT&&(re=e.RG16F),q===e.UNSIGNED_BYTE&&(re=e.RG8)),D===e.RG_INTEGER&&(q===e.UNSIGNED_BYTE&&(re=e.RG8UI),q===e.UNSIGNED_SHORT&&(re=e.RG16UI),q===e.UNSIGNED_INT&&(re=e.RG32UI),q===e.BYTE&&(re=e.RG8I),q===e.SHORT&&(re=e.RG16I),q===e.INT&&(re=e.RG32I)),D===e.RGB_INTEGER&&(q===e.UNSIGNED_BYTE&&(re=e.RGB8UI),q===e.UNSIGNED_SHORT&&(re=e.RGB16UI),q===e.UNSIGNED_INT&&(re=e.RGB32UI),q===e.BYTE&&(re=e.RGB8I),q===e.SHORT&&(re=e.RGB16I),q===e.INT&&(re=e.RGB32I)),D===e.RGBA_INTEGER&&(q===e.UNSIGNED_BYTE&&(re=e.RGBA8UI),q===e.UNSIGNED_SHORT&&(re=e.RGBA16UI),q===e.UNSIGNED_INT&&(re=e.RGBA32UI),q===e.BYTE&&(re=e.RGBA8I),q===e.SHORT&&(re=e.RGBA16I),q===e.INT&&(re=e.RGBA32I)),D===e.RGB&&(q===e.UNSIGNED_INT_5_9_9_9_REV&&(re=e.RGB9_E5),q===e.UNSIGNED_INT_10F_11F_11F_REV&&(re=e.R11F_G11F_B10F)),D===e.RGBA){let Re=ce?Dl:Ut.getTransfer(ne);q===e.FLOAT&&(re=e.RGBA32F),q===e.HALF_FLOAT&&(re=e.RGBA16F),q===e.UNSIGNED_BYTE&&(re=Re===Bt?e.SRGB8_ALPHA8:e.RGBA8),q===e.UNSIGNED_SHORT_4_4_4_4&&(re=e.RGBA4),q===e.UNSIGNED_SHORT_5_5_5_1&&(re=e.RGB5_A1)}return(re===e.R16F||re===e.R32F||re===e.RG16F||re===e.RG32F||re===e.RGBA16F||re===e.RGBA32F)&&t.get("EXT_color_buffer_float"),re}function _(H,D){let q;return H?D===null||D===ln||D===so?q=e.DEPTH24_STENCIL8:D===sn?q=e.DEPTH32F_STENCIL8:D===ao&&(q=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===ln||D===so?q=e.DEPTH_COMPONENT24:D===sn?q=e.DEPTH_COMPONENT32F:D===ao&&(q=e.DEPTH_COMPONENT16),q}function M(H,D){return g(H)===!0||H.isFramebufferTexture&&H.minFilter!==Ki&&H.minFilter!==sr?Math.log2(Math.max(D.width,D.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?D.mipmaps.length:1}function b(H){let D=H.target;D.removeEventListener("dispose",b),E(D),D.isVideoTexture&&h.delete(D)}function S(H){let D=H.target;D.removeEventListener("dispose",S),T(D)}function E(H){let D=r.get(H);if(D.__webglInit===void 0)return;let q=H.source,ne=f.get(q);if(ne){let ce=ne[D.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&w(H),Object.keys(ne).length===0&&f.delete(q)}r.remove(H)}function w(H){let D=r.get(H);e.deleteTexture(D.__webglTexture);let q=H.source,ne=f.get(q);delete ne[D.__cacheKey],s.memory.textures--}function T(H){let D=r.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),r.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(D.__webglFramebuffer[ne]))for(let ce=0;ce<D.__webglFramebuffer[ne].length;ce++)e.deleteFramebuffer(D.__webglFramebuffer[ne][ce]);else e.deleteFramebuffer(D.__webglFramebuffer[ne]);D.__webglDepthbuffer&&e.deleteRenderbuffer(D.__webglDepthbuffer[ne])}else{if(Array.isArray(D.__webglFramebuffer))for(let ne=0;ne<D.__webglFramebuffer.length;ne++)e.deleteFramebuffer(D.__webglFramebuffer[ne]);else e.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&e.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&e.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let ne=0;ne<D.__webglColorRenderbuffer.length;ne++)D.__webglColorRenderbuffer[ne]&&e.deleteRenderbuffer(D.__webglColorRenderbuffer[ne]);D.__webglDepthRenderbuffer&&e.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let q=H.textures;for(let ne=0,ce=q.length;ne<ce;ne++){let re=r.get(q[ne]);re.__webglTexture&&(e.deleteTexture(re.__webglTexture),s.memory.textures--),r.remove(q[ne])}r.remove(H)}let C=0;function R(){C=0}function A(){let H=C;return H>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+n.maxTextures),C+=1,H}function L(H){let D=[];return D.push(H.wrapS),D.push(H.wrapT),D.push(H.wrapR||0),D.push(H.magFilter),D.push(H.minFilter),D.push(H.anisotropy),D.push(H.internalFormat),D.push(H.format),D.push(H.type),D.push(H.generateMipmaps),D.push(H.premultiplyAlpha),D.push(H.flipY),D.push(H.unpackAlignment),D.push(H.colorSpace),D.join()}function P(H,D){let q=r.get(H);if(H.isVideoTexture&&nt(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&q.__version!==H.version){let ne=H.image;if(ne===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ne.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(q,H,D);return}}else H.isExternalTexture&&(q.__webglTexture=H.sourceTexture?H.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,q.__webglTexture,e.TEXTURE0+D)}function U(H,D){let q=r.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&q.__version!==H.version){Q(q,H,D);return}i.bindTexture(e.TEXTURE_2D_ARRAY,q.__webglTexture,e.TEXTURE0+D)}function O(H,D){let q=r.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&q.__version!==H.version){Q(q,H,D);return}i.bindTexture(e.TEXTURE_3D,q.__webglTexture,e.TEXTURE0+D)}function I(H,D){let q=r.get(H);if(H.version>0&&q.__version!==H.version){se(q,H,D);return}i.bindTexture(e.TEXTURE_CUBE_MAP,q.__webglTexture,e.TEXTURE0+D)}let z={[mh]:e.REPEAT,[na]:e.CLAMP_TO_EDGE,[gh]:e.MIRRORED_REPEAT},V={[Ki]:e.NEAREST,[Zv]:e.NEAREST_MIPMAP_NEAREST,[Jo]:e.NEAREST_MIPMAP_LINEAR,[sr]:e.LINEAR,[Mu]:e.LINEAR_MIPMAP_NEAREST,[aa]:e.LINEAR_MIPMAP_LINEAR},$={[Qv]:e.NEVER,[ax]:e.ALWAYS,[ex]:e.LESS,[xm]:e.LEQUAL,[tx]:e.EQUAL,[nx]:e.GEQUAL,[ix]:e.GREATER,[rx]:e.NOTEQUAL};function K(H,D){if(D.type===sn&&t.has("OES_texture_float_linear")===!1&&(D.magFilter===sr||D.magFilter===Mu||D.magFilter===Jo||D.magFilter===aa||D.minFilter===sr||D.minFilter===Mu||D.minFilter===Jo||D.minFilter===aa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(H,e.TEXTURE_WRAP_S,z[D.wrapS]),e.texParameteri(H,e.TEXTURE_WRAP_T,z[D.wrapT]),(H===e.TEXTURE_3D||H===e.TEXTURE_2D_ARRAY)&&e.texParameteri(H,e.TEXTURE_WRAP_R,z[D.wrapR]),e.texParameteri(H,e.TEXTURE_MAG_FILTER,V[D.magFilter]),e.texParameteri(H,e.TEXTURE_MIN_FILTER,V[D.minFilter]),D.compareFunction&&(e.texParameteri(H,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(H,e.TEXTURE_COMPARE_FUNC,$[D.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Ki||D.minFilter!==Jo&&D.minFilter!==aa||D.type===sn&&t.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||r.get(D).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(H,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,n.getMaxAnisotropy())),r.get(D).__currentAnisotropy=D.anisotropy}}}function xe(H,D){let q=!1;H.__webglInit===void 0&&(H.__webglInit=!0,D.addEventListener("dispose",b));let ne=D.source,ce=f.get(ne);ce===void 0&&(ce={},f.set(ne,ce));let re=L(D);if(re!==H.__cacheKey){ce[re]===void 0&&(ce[re]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,q=!0),ce[re].usedTimes++;let Re=ce[H.__cacheKey];Re!==void 0&&(ce[H.__cacheKey].usedTimes--,Re.usedTimes===0&&w(D)),H.__cacheKey=re,H.__webglTexture=ce[re].texture}return q}function ue(H,D,q){return Math.floor(Math.floor(H/q)/D)}function W(H,D,q,ne){let ce=H.updateRanges;if(ce.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,D.width,D.height,q,ne,D.data);else{ce.sort((je,ye)=>je.start-ye.start);let re=0;for(let je=1;je<ce.length;je++){let ye=ce[re],Me=ce[je],ke=ye.start+ye.count,He=ue(Me.start,D.width,4),Le=ue(ye.start,D.width,4);Me.start<=ke+1&&He===Le&&ue(Me.start+Me.count-1,D.width,4)===He?ye.count=Math.max(ye.count,Me.start+Me.count-ye.start):(++re,ce[re]=Me)}ce.length=re+1;let Re=e.getParameter(e.UNPACK_ROW_LENGTH),_e=e.getParameter(e.UNPACK_SKIP_PIXELS),$e=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,D.width);for(let je=0,ye=ce.length;je<ye;je++){let Me=ce[je],ke=Math.floor(Me.start/4),He=Math.ceil(Me.count/4),Le=ke%D.width,st=Math.floor(ke/D.width),j=He;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Le),e.pixelStorei(e.UNPACK_SKIP_ROWS,st),i.texSubImage2D(e.TEXTURE_2D,0,Le,st,j,1,q,ne,D.data)}H.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,Re),e.pixelStorei(e.UNPACK_SKIP_PIXELS,_e),e.pixelStorei(e.UNPACK_SKIP_ROWS,$e)}}function Q(H,D,q){let ne=e.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(ne=e.TEXTURE_2D_ARRAY),D.isData3DTexture&&(ne=e.TEXTURE_3D);let ce=xe(H,D),re=D.source;i.bindTexture(ne,H.__webglTexture,e.TEXTURE0+q);let Re=r.get(re);if(re.version!==Re.__version||ce===!0){i.activeTexture(e.TEXTURE0+q);let _e=Ut.getPrimaries(Ut.workingColorSpace),$e=D.colorSpace===Dn?null:Ut.getPrimaries(D.colorSpace),je=D.colorSpace===Dn||_e===$e?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let ye=m(D.image,!1,n.maxTextureSize);ye=Ce(D,ye);let Me=a.convert(D.format,D.colorSpace),ke=a.convert(D.type),He=p(D.internalFormat,Me,ke,D.colorSpace,D.isVideoTexture);K(ne,D);let Le,st=D.mipmaps,j=D.isVideoTexture!==!0,De=Re.__version===void 0||ce===!0,Ue=re.dataReady,Ye=M(D,ye);if(D.isDepthTexture)He=_(D.format===lo,D.type),De&&(j?i.texStorage2D(e.TEXTURE_2D,1,He,ye.width,ye.height):i.texImage2D(e.TEXTURE_2D,0,He,ye.width,ye.height,0,Me,ke,null));else if(D.isDataTexture)if(st.length>0){j&&De&&i.texStorage2D(e.TEXTURE_2D,Ye,He,st[0].width,st[0].height);for(let Se=0,ge=st.length;Se<ge;Se++)Le=st[Se],j?Ue&&i.texSubImage2D(e.TEXTURE_2D,Se,0,0,Le.width,Le.height,Me,ke,Le.data):i.texImage2D(e.TEXTURE_2D,Se,He,Le.width,Le.height,0,Me,ke,Le.data);D.generateMipmaps=!1}else j?(De&&i.texStorage2D(e.TEXTURE_2D,Ye,He,ye.width,ye.height),Ue&&W(D,ye,Me,ke)):i.texImage2D(e.TEXTURE_2D,0,He,ye.width,ye.height,0,Me,ke,ye.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){j&&De&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,He,st[0].width,st[0].height,ye.depth);for(let Se=0,ge=st.length;Se<ge;Se++)if(Le=st[Se],D.format!==_r)if(Me!==null)if(j){if(Ue)if(D.layerUpdates.size>0){let Xe=Np(Le.width,Le.height,D.format,D.type);for(let Je of D.layerUpdates){let jt=Le.data.subarray(Je*Xe/Le.data.BYTES_PER_ELEMENT,(Je+1)*Xe/Le.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,Je,Le.width,Le.height,1,Me,jt)}D.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,0,Le.width,Le.height,ye.depth,Me,Le.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,Se,He,Le.width,Le.height,ye.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Ue&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,Se,0,0,0,Le.width,Le.height,ye.depth,Me,ke,Le.data):i.texImage3D(e.TEXTURE_2D_ARRAY,Se,He,Le.width,Le.height,ye.depth,0,Me,ke,Le.data)}else{j&&De&&i.texStorage2D(e.TEXTURE_2D,Ye,He,st[0].width,st[0].height);for(let Se=0,ge=st.length;Se<ge;Se++)Le=st[Se],D.format!==_r?Me!==null?j?Ue&&i.compressedTexSubImage2D(e.TEXTURE_2D,Se,0,0,Le.width,Le.height,Me,Le.data):i.compressedTexImage2D(e.TEXTURE_2D,Se,He,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Ue&&i.texSubImage2D(e.TEXTURE_2D,Se,0,0,Le.width,Le.height,Me,ke,Le.data):i.texImage2D(e.TEXTURE_2D,Se,He,Le.width,Le.height,0,Me,ke,Le.data)}else if(D.isDataArrayTexture)if(j){if(De&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ye,He,ye.width,ye.height,ye.depth),Ue)if(D.layerUpdates.size>0){let Se=Np(ye.width,ye.height,D.format,D.type);for(let ge of D.layerUpdates){let Xe=ye.data.subarray(ge*Se/ye.data.BYTES_PER_ELEMENT,(ge+1)*Se/ye.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,ge,ye.width,ye.height,1,Me,ke,Xe)}D.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,ye.width,ye.height,ye.depth,Me,ke,ye.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,He,ye.width,ye.height,ye.depth,0,Me,ke,ye.data);else if(D.isData3DTexture)j?(De&&i.texStorage3D(e.TEXTURE_3D,Ye,He,ye.width,ye.height,ye.depth),Ue&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,ye.width,ye.height,ye.depth,Me,ke,ye.data)):i.texImage3D(e.TEXTURE_3D,0,He,ye.width,ye.height,ye.depth,0,Me,ke,ye.data);else if(D.isFramebufferTexture){if(De)if(j)i.texStorage2D(e.TEXTURE_2D,Ye,He,ye.width,ye.height);else{let Se=ye.width,ge=ye.height;for(let Xe=0;Xe<Ye;Xe++)i.texImage2D(e.TEXTURE_2D,Xe,He,Se,ge,0,Me,ke,null),Se>>=1,ge>>=1}}else if(st.length>0){if(j&&De){let Se=it(st[0]);i.texStorage2D(e.TEXTURE_2D,Ye,He,Se.width,Se.height)}for(let Se=0,ge=st.length;Se<ge;Se++)Le=st[Se],j?Ue&&i.texSubImage2D(e.TEXTURE_2D,Se,0,0,Me,ke,Le):i.texImage2D(e.TEXTURE_2D,Se,He,Me,ke,Le);D.generateMipmaps=!1}else if(j){if(De){let Se=it(ye);i.texStorage2D(e.TEXTURE_2D,Ye,He,Se.width,Se.height)}Ue&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,Me,ke,ye)}else i.texImage2D(e.TEXTURE_2D,0,He,Me,ke,ye);g(D)&&u(ne),Re.__version=re.version,D.onUpdate&&D.onUpdate(D)}H.__version=D.version}function se(H,D,q){if(D.image.length!==6)return;let ne=xe(H,D),ce=D.source;i.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+q);let re=r.get(ce);if(ce.version!==re.__version||ne===!0){i.activeTexture(e.TEXTURE0+q);let Re=Ut.getPrimaries(Ut.workingColorSpace),_e=D.colorSpace===Dn?null:Ut.getPrimaries(D.colorSpace),$e=D.colorSpace===Dn||Re===_e?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,D.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,D.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e);let je=D.isCompressedTexture||D.image[0].isCompressedTexture,ye=D.image[0]&&D.image[0].isDataTexture,Me=[];for(let ge=0;ge<6;ge++)!je&&!ye?Me[ge]=m(D.image[ge],!0,n.maxCubemapSize):Me[ge]=ye?D.image[ge].image:D.image[ge],Me[ge]=Ce(D,Me[ge]);let ke=Me[0],He=a.convert(D.format,D.colorSpace),Le=a.convert(D.type),st=p(D.internalFormat,He,Le,D.colorSpace),j=D.isVideoTexture!==!0,De=re.__version===void 0||ne===!0,Ue=ce.dataReady,Ye=M(D,ke);K(e.TEXTURE_CUBE_MAP,D);let Se;if(je){j&&De&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,st,ke.width,ke.height);for(let ge=0;ge<6;ge++){Se=Me[ge].mipmaps;for(let Xe=0;Xe<Se.length;Xe++){let Je=Se[Xe];D.format!==_r?He!==null?j?Ue&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,0,0,Je.width,Je.height,He,Je.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,st,Je.width,Je.height,0,Je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Ue&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,0,0,Je.width,Je.height,He,Le,Je.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe,st,Je.width,Je.height,0,He,Le,Je.data)}}}else{if(Se=D.mipmaps,j&&De){Se.length>0&&Ye++;let ge=it(Me[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Ye,st,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(ye){j?Ue&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Me[ge].width,Me[ge].height,He,Le,Me[ge].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,st,Me[ge].width,Me[ge].height,0,He,Le,Me[ge].data);for(let Xe=0;Xe<Se.length;Xe++){let Je=Se[Xe].image[ge].image;j?Ue&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,0,0,Je.width,Je.height,He,Le,Je.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,st,Je.width,Je.height,0,He,Le,Je.data)}}else{j?Ue&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,He,Le,Me[ge]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,st,He,Le,Me[ge]);for(let Xe=0;Xe<Se.length;Xe++){let Je=Se[Xe];j?Ue&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,0,0,He,Le,Je.image[ge]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Xe+1,st,He,Le,Je.image[ge])}}}g(D)&&u(e.TEXTURE_CUBE_MAP),re.__version=ce.version,D.onUpdate&&D.onUpdate(D)}H.__version=D.version}function pe(H,D,q,ne,ce,re){let Re=a.convert(q.format,q.colorSpace),_e=a.convert(q.type),$e=p(q.internalFormat,Re,_e,q.colorSpace),je=r.get(D),ye=r.get(q);if(ye.__renderTarget=D,!je.__hasExternalTextures){let Me=Math.max(1,D.width>>re),ke=Math.max(1,D.height>>re);ce===e.TEXTURE_3D||ce===e.TEXTURE_2D_ARRAY?i.texImage3D(ce,re,$e,Me,ke,D.depth,0,Re,_e,null):i.texImage2D(ce,re,$e,Me,ke,0,Re,_e,null)}i.bindFramebuffer(e.FRAMEBUFFER,H),ve(D)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ne,ce,ye.__webglTexture,0,we(D)):(ce===e.TEXTURE_2D||ce>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ne,ce,ye.__webglTexture,re),i.bindFramebuffer(e.FRAMEBUFFER,null)}function Z(H,D,q){if(e.bindRenderbuffer(e.RENDERBUFFER,H),D.depthBuffer){let ne=D.depthTexture,ce=ne&&ne.isDepthTexture?ne.type:null,re=_(D.stencilBuffer,ce),Re=D.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,_e=we(D);ve(D)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e,re,D.width,D.height):q?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e,re,D.width,D.height):e.renderbufferStorage(e.RENDERBUFFER,re,D.width,D.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,Re,e.RENDERBUFFER,H)}else{let ne=D.textures;for(let ce=0;ce<ne.length;ce++){let re=ne[ce],Re=a.convert(re.format,re.colorSpace),_e=a.convert(re.type),$e=p(re.internalFormat,Re,_e,re.colorSpace),je=we(D);q&&ve(D)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,je,$e,D.width,D.height):ve(D)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je,$e,D.width,D.height):e.renderbufferStorage(e.RENDERBUFFER,$e,D.width,D.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ee(H,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,H),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=r.get(D.depthTexture);q.__renderTarget=D,(!q.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),P(D.depthTexture,0);let ne=q.__webglTexture,ce=we(D);if(D.depthTexture.format===oo)ve(D)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ne,0,ce):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ne,0);else if(D.depthTexture.format===lo)ve(D)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ne,0,ce):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function ie(H){let D=r.get(H),q=H.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==H.depthTexture){let ne=H.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),ne){let ce=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,ne.removeEventListener("dispose",ce)};ne.addEventListener("dispose",ce),D.__depthDisposeCallback=ce}D.__boundDepthTexture=ne}if(H.depthTexture&&!D.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let ne=H.texture.mipmaps;ne&&ne.length>0?ee(D.__webglFramebuffer[0],H):ee(D.__webglFramebuffer,H)}else if(q){D.__webglDepthbuffer=[];for(let ne=0;ne<6;ne++)if(i.bindFramebuffer(e.FRAMEBUFFER,D.__webglFramebuffer[ne]),D.__webglDepthbuffer[ne]===void 0)D.__webglDepthbuffer[ne]=e.createRenderbuffer(),Z(D.__webglDepthbuffer[ne],H,!1);else{let ce=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=D.__webglDepthbuffer[ne];e.bindRenderbuffer(e.RENDERBUFFER,re),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,re)}}else{let ne=H.texture.mipmaps;if(ne&&ne.length>0?i.bindFramebuffer(e.FRAMEBUFFER,D.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=e.createRenderbuffer(),Z(D.__webglDepthbuffer,H,!1);else{let ce=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,re=D.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,re),e.framebufferRenderbuffer(e.FRAMEBUFFER,ce,e.RENDERBUFFER,re)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function N(H,D,q){let ne=r.get(H);D!==void 0&&pe(ne.__webglFramebuffer,H,H.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),q!==void 0&&ie(H)}function me(H){let D=H.texture,q=r.get(H),ne=r.get(D);H.addEventListener("dispose",S);let ce=H.textures,re=H.isWebGLCubeRenderTarget===!0,Re=ce.length>1;if(Re||(ne.__webglTexture===void 0&&(ne.__webglTexture=e.createTexture()),ne.__version=D.version,s.memory.textures++),re){q.__webglFramebuffer=[];for(let _e=0;_e<6;_e++)if(D.mipmaps&&D.mipmaps.length>0){q.__webglFramebuffer[_e]=[];for(let $e=0;$e<D.mipmaps.length;$e++)q.__webglFramebuffer[_e][$e]=e.createFramebuffer()}else q.__webglFramebuffer[_e]=e.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){q.__webglFramebuffer=[];for(let _e=0;_e<D.mipmaps.length;_e++)q.__webglFramebuffer[_e]=e.createFramebuffer()}else q.__webglFramebuffer=e.createFramebuffer();if(Re)for(let _e=0,$e=ce.length;_e<$e;_e++){let je=r.get(ce[_e]);je.__webglTexture===void 0&&(je.__webglTexture=e.createTexture(),s.memory.textures++)}if(H.samples>0&&ve(H)===!1){q.__webglMultisampledFramebuffer=e.createFramebuffer(),q.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let _e=0;_e<ce.length;_e++){let $e=ce[_e];q.__webglColorRenderbuffer[_e]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,q.__webglColorRenderbuffer[_e]);let je=a.convert($e.format,$e.colorSpace),ye=a.convert($e.type),Me=p($e.internalFormat,je,ye,$e.colorSpace,H.isXRRenderTarget===!0),ke=we(H);e.renderbufferStorageMultisample(e.RENDERBUFFER,ke,Me,H.width,H.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+_e,e.RENDERBUFFER,q.__webglColorRenderbuffer[_e])}e.bindRenderbuffer(e.RENDERBUFFER,null),H.depthBuffer&&(q.__webglDepthRenderbuffer=e.createRenderbuffer(),Z(q.__webglDepthRenderbuffer,H,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(re){i.bindTexture(e.TEXTURE_CUBE_MAP,ne.__webglTexture),K(e.TEXTURE_CUBE_MAP,D);for(let _e=0;_e<6;_e++)if(D.mipmaps&&D.mipmaps.length>0)for(let $e=0;$e<D.mipmaps.length;$e++)pe(q.__webglFramebuffer[_e][$e],H,D,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,$e);else pe(q.__webglFramebuffer[_e],H,D,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0);g(D)&&u(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Re){for(let _e=0,$e=ce.length;_e<$e;_e++){let je=ce[_e],ye=r.get(je),Me=e.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Me=H.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(Me,ye.__webglTexture),K(Me,je),pe(q.__webglFramebuffer,H,je,e.COLOR_ATTACHMENT0+_e,Me,0),g(je)&&u(Me)}i.unbindTexture()}else{let _e=e.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(_e=H.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(_e,ne.__webglTexture),K(_e,D),D.mipmaps&&D.mipmaps.length>0)for(let $e=0;$e<D.mipmaps.length;$e++)pe(q.__webglFramebuffer[$e],H,D,e.COLOR_ATTACHMENT0,_e,$e);else pe(q.__webglFramebuffer,H,D,e.COLOR_ATTACHMENT0,_e,0);g(D)&&u(_e),i.unbindTexture()}H.depthBuffer&&ie(H)}function Ee(H){let D=H.textures;for(let q=0,ne=D.length;q<ne;q++){let ce=D[q];if(g(ce)){let re=y(H),Re=r.get(ce).__webglTexture;i.bindTexture(re,Re),u(re),i.unbindTexture()}}}let Ge=[],he=[];function Pe(H){if(H.samples>0){if(ve(H)===!1){let D=H.textures,q=H.width,ne=H.height,ce=e.COLOR_BUFFER_BIT,re=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Re=r.get(H),_e=D.length>1;if(_e)for(let je=0;je<D.length;je++)i.bindFramebuffer(e.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+je,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,Re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+je,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let $e=H.texture.mipmaps;$e&&$e.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let je=0;je<D.length;je++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(ce|=e.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(ce|=e.STENCIL_BUFFER_BIT)),_e){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,Re.__webglColorRenderbuffer[je]);let ye=r.get(D[je]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,ye,0)}e.blitFramebuffer(0,0,q,ne,0,0,q,ne,ce,e.NEAREST),l===!0&&(Ge.length=0,he.length=0,Ge.push(e.COLOR_ATTACHMENT0+je),H.depthBuffer&&H.resolveDepthBuffer===!1&&(Ge.push(re),he.push(re),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,he)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ge))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),_e)for(let je=0;je<D.length;je++){i.bindFramebuffer(e.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+je,e.RENDERBUFFER,Re.__webglColorRenderbuffer[je]);let ye=r.get(D[je]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,Re.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+je,e.TEXTURE_2D,ye,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&l){let D=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[D])}}}function we(H){return Math.min(n.maxSamples,H.samples)}function ve(H){let D=r.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function nt(H){let D=s.render.frame;h.get(H)!==D&&(h.set(H,D),H.update())}function Ce(H,D){let q=H.colorSpace,ne=H.format,ce=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||q!==is&&q!==Dn&&(Ut.getTransfer(q)===Bt?(ne!==_r||ce!==Ur)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),D}function it(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=R,this.setTexture2D=P,this.setTexture2DArray=U,this.setTexture3D=O,this.setTextureCube=I,this.rebindTextures=N,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Ee,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ve}function zM(e,t){function i(r,n=Dn){let a,s=Ut.getTransfer(n);if(r===Ur)return e.UNSIGNED_BYTE;if(r===Qh)return e.UNSIGNED_SHORT_4_4_4_4;if(r===ed)return e.UNSIGNED_SHORT_5_5_5_1;if(r===hm)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===dm)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===cm)return e.BYTE;if(r===um)return e.SHORT;if(r===ao)return e.UNSIGNED_SHORT;if(r===Jh)return e.INT;if(r===ln)return e.UNSIGNED_INT;if(r===sn)return e.FLOAT;if(r===uo)return e.HALF_FLOAT;if(r===fm)return e.ALPHA;if(r===pm)return e.RGB;if(r===_r)return e.RGBA;if(r===oo)return e.DEPTH_COMPONENT;if(r===lo)return e.DEPTH_STENCIL;if(r===mm)return e.RED;if(r===td)return e.RED_INTEGER;if(r===gm)return e.RG;if(r===id)return e.RG_INTEGER;if(r===rd)return e.RGBA_INTEGER;if(r===Tl||r===El||r===Al||r===Cl)if(s===Bt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Tl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===El)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Al)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Cl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Tl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===El)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Al)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Cl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===vh||r===xh||r===_h||r===yh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===vh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===xh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===_h)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===yh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===bh||r===Mh||r===Sh)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===bh||r===Mh)return s===Bt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Sh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===wh||r===Th||r===Eh||r===Ah||r===Ch||r===Rh||r===Lh||r===Ih||r===Ph||r===Dh||r===Uh||r===kh||r===Nh||r===Fh)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===wh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Th)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Eh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ah)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ch)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Rh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Lh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ih)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Ph)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Dh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Uh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===kh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Nh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Fh)return s===Bt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===zh||r===Oh||r===Bh)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===zh)return s===Bt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Oh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Bh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Hh||r===Vh||r===Gh||r===$h)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Hh)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Vh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Gh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===$h)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===so?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var OM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,BM=`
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

}`,HM=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Vm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yi({vertexShader:OM,fragmentShader:BM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ot(new Mr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},VM=class extends ns{constructor(e,t){super();let i=this,r=null,n=1,a=null,s="local-floor",o=1,l=null,c=null,h=null,d=null,f=null,x=null,v=typeof XRWebGLBinding<"u",m=new HM,g={},u=t.getContextAttributes(),y=null,p=null,_=[],M=[],b=new ot,S=null,E=new ar;E.viewport=new Ct;let w=new ar;w.viewport=new Ct;let T=[E,w],C=new e_,R=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=_[W];return Q===void 0&&(Q=new ju,_[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=_[W];return Q===void 0&&(Q=new ju,_[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=_[W];return Q===void 0&&(Q=new ju,_[W]=Q),Q.getHandSpace()};function L(W){let Q=M.indexOf(W.inputSource);if(Q===-1)return;let se=_[Q];se!==void 0&&(se.update(W.inputSource,W.frame,l||a),se.dispatchEvent({type:W.type,data:W.inputSource}))}function P(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",U);for(let W=0;W<_.length;W++){let Q=M[W];Q!==null&&(M[W]=null,_[W].disconnect(Q))}R=null,A=null,m.reset();for(let W in g)delete g[W];e.setRenderTarget(y),f=null,d=null,h=null,r=null,p=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){n=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",P),r.addEventListener("inputsourceschange",U),u.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,se=null,pe=null;u.depth&&(pe=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=u.stencil?lo:oo,se=u.stencil?so:ln);let Z={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:n};h=this.getBinding(),d=h.createProjectionLayer(Z),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new cn(d.textureWidth,d.textureHeight,{format:_r,type:Ur,depthTexture:new Hl(d.textureWidth,d.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:n};f=new XRWebGLLayer(r,t,Q),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new cn(f.framebufferWidth,f.framebufferHeight,{format:_r,type:Ur,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await r.requestReferenceSpace(s),ue.setContext(r),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function U(W){for(let Q=0;Q<W.removed.length;Q++){let se=W.removed[Q],pe=M.indexOf(se);pe>=0&&(M[pe]=null,_[pe].disconnect(se))}for(let Q=0;Q<W.added.length;Q++){let se=W.added[Q],pe=M.indexOf(se);if(pe===-1){for(let ee=0;ee<_.length;ee++)if(ee>=M.length){M.push(se),pe=ee;break}else if(M[ee]===null){M[ee]=se,pe=ee;break}if(pe===-1)break}let Z=_[pe];Z&&Z.connect(se)}}let O=new X,I=new X;function z(W,Q,se){O.setFromMatrixPosition(Q.matrixWorld),I.setFromMatrixPosition(se.matrixWorld);let pe=O.distanceTo(I),Z=Q.projectionMatrix.elements,ee=se.projectionMatrix.elements,ie=Z[14]/(Z[10]-1),N=Z[14]/(Z[10]+1),me=(Z[9]+1)/Z[5],Ee=(Z[9]-1)/Z[5],Ge=(Z[8]-1)/Z[0],he=(ee[8]+1)/ee[0],Pe=ie*Ge,we=ie*he,ve=pe/(-Ge+he),nt=ve*-Ge;if(Q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(nt),W.translateZ(ve),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Z[10]===-1)W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ce=ie+ve,it=N+ve,H=Pe-nt,D=we+(pe-nt),q=me*N/it*Ce,ne=Ee*N/it*Ce;W.projectionMatrix.makePerspective(H,D,q,ne,Ce,it),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function V(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let Q=W.near,se=W.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(se=m.depthFar)),C.near=w.near=E.near=Q,C.far=w.far=E.far=se,(R!==C.near||A!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,A=C.far),C.layers.mask=W.layers.mask|6,E.layers.mask=C.layers.mask&3,w.layers.mask=C.layers.mask&5;let pe=W.parent,Z=C.cameras;V(C,pe);for(let ee=0;ee<Z.length;ee++)V(Z[ee],pe);Z.length===2?z(C,E,w):C.projectionMatrix.copy(E.projectionMatrix),$(W,C,pe)};function $(W,Q,se){se===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(se.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=qh*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&f===null))return o},this.setFoveation=function(W){o=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(W){return g[W]};let K=null;function xe(W,Q){if(c=Q.getViewerPose(l||a),x=Q,c!==null){let se=c.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let pe=!1;se.length!==C.cameras.length&&(C.cameras.length=0,pe=!0);for(let ee=0;ee<se.length;ee++){let ie=se[ee],N=null;if(f!==null)N=f.getViewport(ie);else{let Ee=h.getViewSubImage(d,ie);N=Ee.viewport,ee===0&&(e.setRenderTargetTextures(p,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(p))}let me=T[ee];me===void 0&&(me=new ar,me.layers.enable(ee),me.viewport=new Ct,T[ee]=me),me.matrix.fromArray(ie.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(ie.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(N.x,N.y,N.width,N.height),ee===0&&(C.matrix.copy(me.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),pe===!0&&C.cameras.push(me)}let Z=r.enabledFeatures;if(Z&&Z.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let ee=h.getDepthInformation(se[0]);ee&&ee.isValid&&ee.texture&&m.init(ee,r.renderState)}if(Z&&Z.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let ee=0;ee<se.length;ee++){let ie=se[ee].camera;if(ie){let N=g[ie];N||(N=new Vm,g[ie]=N);let me=h.getCameraImage(ie);N.sourceTexture=me}}}}for(let se=0;se<_.length;se++){let pe=M[se],Z=_[se];pe!==null&&Z!==void 0&&Z.update(pe,Q,l||a)}K&&K(W,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),x=null}let ue=new Jm;ue.setAnimationLoop(xe),this.setAnimationLoop=function(W){K=W},this.dispose=function(){}}},Qn=new kr,GM=new Ft;function $M(e,t){function i(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function r(g,u){u.color.getRGB(g.fogColor.value,Dm(e)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function n(g,u,y,p,_){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(g,u):u.isMeshToonMaterial?(a(g,u),d(g,u)):u.isMeshPhongMaterial?(a(g,u),h(g,u)):u.isMeshStandardMaterial?(a(g,u),f(g,u),u.isMeshPhysicalMaterial&&x(g,u,_)):u.isMeshMatcapMaterial?(a(g,u),v(g,u)):u.isMeshDepthMaterial?a(g,u):u.isMeshDistanceMaterial?(a(g,u),m(g,u)):u.isMeshNormalMaterial?a(g,u):u.isLineBasicMaterial?(s(g,u),u.isLineDashedMaterial&&o(g,u)):u.isPointsMaterial?l(g,u,y,p):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,i(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,i(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,i(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===_i&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,i(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===_i&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,i(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,i(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,i(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let y=t.get(u),p=y.envMap,_=y.envMapRotation;p&&(g.envMap.value=p,Qn.copy(_),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,p.isCubeTexture&&p.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),g.envMapRotation.value.setFromMatrix4(GM.makeRotationFromEuler(Qn)),g.flipEnvMap.value=p.isCubeTexture&&p.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,i(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,i(u.aoMap,g.aoMapTransform))}function s(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,i(u.map,g.mapTransform))}function o(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,y,p){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*y,g.scale.value=p*.5,u.map&&(g.map.value=u.map,i(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,i(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,i(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,i(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function d(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function f(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,i(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,i(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function x(g,u,y){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,i(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,i(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,i(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,i(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,i(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===_i&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,i(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,i(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,i(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,i(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,i(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,i(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,i(u.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,u){u.matcap&&(g.matcap.value=u.matcap)}function m(g,u){let y=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:n}}function WM(e,t,i,r){let n={},a={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,p){let _=p.program;r.uniformBlockBinding(y,_)}function c(y,p){let _=n[y.id];_===void 0&&(v(y),_=h(y),n[y.id]=_,y.addEventListener("dispose",g));let M=p.program;r.updateUBOMapping(y,M);let b=t.render.frame;a[y.id]!==b&&(f(y),a[y.id]=b)}function h(y){let p=d();y.__bindingPointIndex=p;let _=e.createBuffer(),M=y.__size,b=y.usage;return e.bindBuffer(e.UNIFORM_BUFFER,_),e.bufferData(e.UNIFORM_BUFFER,M,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,p,_),_}function d(){for(let y=0;y<o;y++)if(s.indexOf(y)===-1)return s.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let p=n[y.id],_=y.uniforms,M=y.__cache;e.bindBuffer(e.UNIFORM_BUFFER,p);for(let b=0,S=_.length;b<S;b++){let E=Array.isArray(_[b])?_[b]:[_[b]];for(let w=0,T=E.length;w<T;w++){let C=E[w];if(x(C,b,w,M)===!0){let R=C.__offset,A=Array.isArray(C.value)?C.value:[C.value],L=0;for(let P=0;P<A.length;P++){let U=A[P],O=m(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,e.bufferSubData(e.UNIFORM_BUFFER,R+L,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,L),L+=O.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,R,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function x(y,p,_,M){let b=y.value,S=p+"_"+_;if(M[S]===void 0)return typeof b=="number"||typeof b=="boolean"?M[S]=b:M[S]=b.clone(),!0;{let E=M[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[S]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function v(y){let p=y.uniforms,_=0,M=16;for(let S=0,E=p.length;S<E;S++){let w=Array.isArray(p[S])?p[S]:[p[S]];for(let T=0,C=w.length;T<C;T++){let R=w[T],A=Array.isArray(R.value)?R.value:[R.value];for(let L=0,P=A.length;L<P;L++){let U=A[L],O=m(U),I=_%M,z=I%O.boundary,V=I+z;_+=z,V!==0&&M-V<O.storage&&(_+=M-V),R.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=_,_+=O.storage}}}let b=_%M;return b>0&&(_+=M-b),y.__size=_,y.__cache={},this}function m(y){let p={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(p.boundary=4,p.storage=4):y.isVector2?(p.boundary=8,p.storage=8):y.isVector3||y.isColor?(p.boundary=16,p.storage=12):y.isVector4?(p.boundary=16,p.storage=16):y.isMatrix3?(p.boundary=48,p.storage=48):y.isMatrix4?(p.boundary=64,p.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),p}function g(y){let p=y.target;p.removeEventListener("dispose",g);let _=s.indexOf(p.__bindingPointIndex);s.splice(_,1),e.deleteBuffer(n[p.id]),delete n[p.id],delete a[p.id]}function u(){for(let y in n)e.deleteBuffer(n[y]);s=[],n={},a={}}return{bind:l,update:c,dispose:u}}var r0=class{constructor(e={}){let{canvas:t=ox(),context:i=null,depth:r=!0,stencil:n=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let x=new Uint32Array(4),v=new Int32Array(4),m=null,g=null,u=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let p=this,_=!1;this._outputColorSpace=li;let M=0,b=0,S=null,E=-1,w=null,T=new Ct,C=new Ct,R=null,A=new Ve(0),L=0,P=t.width,U=t.height,O=1,I=null,z=null,V=new Ct(0,0,P,U),$=new Ct(0,0,P,U),K=!1,xe=new fo,ue=!1,W=!1,Q=new Ft,se=new X,pe=new Ct,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function ie(){return S===null?O:1}let N=i;function me(F,Y){return t.getContext(F,Y)}try{let F={alpha:!0,depth:r,stencil:n,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Ye,!1),N===null){let Y="webgl2";if(N=me(Y,F),N===null)throw me(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let Ee,Ge,he,Pe,we,ve,nt,Ce,it,H,D,q,ne,ce,re,Re,_e,$e,je,ye,Me,ke,He,Le;function st(){Ee=new ib(N),Ee.init(),ke=new zM(N,Ee),Ge=new Zy(N,Ee,e,ke),he=new NM(N,Ee),Ge.reversedDepthBuffer&&d&&he.buffers.depth.setReversed(!0),Pe=new ab(N),we=new SM,ve=new FM(N,Ee,he,we,Ge,ke,Pe),nt=new Ky(p),Ce=new tb(p),it=new h_(N),He=new qy(N,it),H=new rb(N,it,Pe,He),D=new ob(N,H,it,Pe),je=new sb(N,Ge,ve),Re=new Yy(we),q=new MM(p,nt,Ce,Ee,Ge,He,Re),ne=new $M(p,we),ce=new TM,re=new IM(Ee),$e=new jy(p,nt,Ce,he,D,f,o),_e=new UM(p,D,Ge),Le=new WM(N,Pe,Ge,he),ye=new Xy(N,Ee,Pe),Me=new nb(N,Ee,Pe),Pe.programs=q.programs,p.capabilities=Ge,p.extensions=Ee,p.properties=we,p.renderLists=ce,p.shadowMap=_e,p.state=he,p.info=Pe}st();let j=new VM(p,N);this.xr=j,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let F=Ee.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=Ee.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(F){F!==void 0&&(O=F,this.setSize(P,U,!1))},this.getSize=function(F){return F.set(P,U)},this.setSize=function(F,Y,oe=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=F,U=Y,t.width=Math.floor(F*O),t.height=Math.floor(Y*O),oe===!0&&(t.style.width=F+"px",t.style.height=Y+"px"),this.setViewport(0,0,F,Y)},this.getDrawingBufferSize=function(F){return F.set(P*O,U*O).floor()},this.setDrawingBufferSize=function(F,Y,oe){P=F,U=Y,O=oe,t.width=Math.floor(F*oe),t.height=Math.floor(Y*oe),this.setViewport(0,0,F,Y)},this.getCurrentViewport=function(F){return F.copy(T)},this.getViewport=function(F){return F.copy(V)},this.setViewport=function(F,Y,oe,k){F.isVector4?V.set(F.x,F.y,F.z,F.w):V.set(F,Y,oe,k),he.viewport(T.copy(V).multiplyScalar(O).round())},this.getScissor=function(F){return F.copy($)},this.setScissor=function(F,Y,oe,k){F.isVector4?$.set(F.x,F.y,F.z,F.w):$.set(F,Y,oe,k),he.scissor(C.copy($).multiplyScalar(O).round())},this.getScissorTest=function(){return K},this.setScissorTest=function(F){he.setScissorTest(K=F)},this.setOpaqueSort=function(F){I=F},this.setTransparentSort=function(F){z=F},this.getClearColor=function(F){return F.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(F=!0,Y=!0,oe=!0){let k=0;if(F){let G=!1;if(S!==null){let J=S.texture.format;G=J===rd||J===id||J===td}if(G){let J=S.texture.type,te=J===Ur||J===ln||J===ao||J===so||J===Qh||J===ed,le=$e.getClearColor(),be=$e.getClearAlpha(),Te=le.r,Ie=le.g,Fe=le.b;te?(x[0]=Te,x[1]=Ie,x[2]=Fe,x[3]=be,N.clearBufferuiv(N.COLOR,0,x)):(v[0]=Te,v[1]=Ie,v[2]=Fe,v[3]=be,N.clearBufferiv(N.COLOR,0,v))}else k|=N.COLOR_BUFFER_BIT}Y&&(k|=N.DEPTH_BUFFER_BIT),oe&&(k|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Ye,!1),$e.dispose(),ce.dispose(),re.dispose(),we.dispose(),nt.dispose(),Ce.dispose(),D.dispose(),He.dispose(),Le.dispose(),q.dispose(),j.dispose(),j.removeEventListener("sessionstart",Ui),j.removeEventListener("sessionend",Wi),ji.stop()};function De(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let F=Pe.autoReset,Y=_e.enabled,oe=_e.autoUpdate,k=_e.needsUpdate,G=_e.type;st(),Pe.autoReset=F,_e.enabled=Y,_e.autoUpdate=oe,_e.needsUpdate=k,_e.type=G}function Ye(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Se(F){let Y=F.target;Y.removeEventListener("dispose",Se),ge(Y)}function ge(F){Xe(F),we.remove(F)}function Xe(F){let Y=we.get(F).programs;Y!==void 0&&(Y.forEach(function(oe){q.releaseProgram(oe)}),F.isShaderMaterial&&q.releaseShaderCache(F))}this.renderBufferDirect=function(F,Y,oe,k,G,J){Y===null&&(Y=Z);let te=G.isMesh&&G.matrixWorld.determinant()<0,le=Yo(F,Y,oe,k,G);he.setMaterial(k,te);let be=oe.index,Te=1;if(k.wireframe===!0){if(be=H.getWireframeAttribute(oe),be===void 0)return;Te=2}let Ie=oe.drawRange,Fe=oe.attributes.position,Ke=Ie.start*Te,at=(Ie.start+Ie.count)*Te;J!==null&&(Ke=Math.max(Ke,J.start*Te),at=Math.min(at,(J.start+J.count)*Te)),be!==null?(Ke=Math.max(Ke,0),at=Math.min(at,be.count)):Fe!=null&&(Ke=Math.max(Ke,0),at=Math.min(at,Fe.count));let _t=at-Ke;if(_t<0||_t===1/0)return;He.setup(G,k,le,oe,be);let ct,St=ye;if(be!==null&&(ct=it.get(be),St=Me,St.setIndex(ct)),G.isMesh)k.wireframe===!0?(he.setLineWidth(k.wireframeLinewidth*ie()),St.setMode(N.LINES)):St.setMode(N.TRIANGLES);else if(G.isLine){let We=k.linewidth;We===void 0&&(We=1),he.setLineWidth(We*ie()),G.isLineSegments?St.setMode(N.LINES):G.isLineLoop?St.setMode(N.LINE_LOOP):St.setMode(N.LINE_STRIP)}else G.isPoints?St.setMode(N.POINTS):G.isSprite&&St.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)co("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ee.get("WEBGL_multi_draw"))St.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let We=G._multiDrawStarts,Tt=G._multiDrawCounts,ai=G._multiDrawCount,si=be?it.get(be).bytesPerElement:1,qe=we.get(k).currentProgram.getUniforms();for(let Et=0;Et<ai;Et++)qe.setValue(N,"_gl_DrawID",Et),St.render(We[Et]/si,Tt[Et])}else if(G.isInstancedMesh)St.renderInstances(Ke,_t,G.count);else if(oe.isInstancedBufferGeometry){let We=oe._maxInstanceCount!==void 0?oe._maxInstanceCount:1/0,Tt=Math.min(oe.instanceCount,We);St.renderInstances(Ke,_t,Tt)}else St.render(Ke,_t)};function Je(F,Y,oe){F.transparent===!0&&F.side===ci&&F.forceSinglePass===!1?(F.side=_i,F.needsUpdate=!0,qn(F,Y,oe),F.side=Fn,F.needsUpdate=!0,qn(F,Y,oe),F.side=ci):qn(F,Y,oe)}this.compile=function(F,Y,oe=null){oe===null&&(oe=F),g=re.get(oe),g.init(Y),y.push(g),oe.traverseVisible(function(G){G.isLight&&G.layers.test(Y.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),F!==oe&&F.traverseVisible(function(G){G.isLight&&G.layers.test(Y.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights();let k=new Set;return F.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let J=G.material;if(J)if(Array.isArray(J))for(let te=0;te<J.length;te++){let le=J[te];Je(le,oe,G),k.add(le)}else Je(J,oe,G),k.add(J)}),g=y.pop(),k},this.compileAsync=function(F,Y,oe=null){let k=this.compile(F,Y,oe);return new Promise(G=>{function J(){if(k.forEach(function(te){we.get(te).currentProgram.isReady()&&k.delete(te)}),k.size===0){G(F);return}setTimeout(J,10)}Ee.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let jt=null;function bt(F){jt&&jt(F)}function Ui(){ji.stop()}function Wi(){ji.start()}let ji=new Jm;ji.setAnimationLoop(bt),typeof self<"u"&&ji.setContext(self),this.setAnimationLoop=function(F){jt=F,j.setAnimationLoop(F),F===null?ji.stop():ji.start()},j.addEventListener("sessionstart",Ui),j.addEventListener("sessionend",Wi),this.render=function(F,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(Y),Y=j.getCamera()),F.isScene===!0&&F.onBeforeRender(p,F,Y,S),g=re.get(F,y.length),g.init(Y),y.push(g),Q.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),xe.setFromProjectionMatrix(Q,Ir,Y.reversedDepth),W=this.localClippingEnabled,ue=Re.init(this.clippingPlanes,W),m=ce.get(F,u.length),m.init(),u.push(m),j.enabled===!0&&j.isPresenting===!0){let J=p.xr.getDepthSensingMesh();J!==null&&js(J,Y,-1/0,p.sortObjects)}js(F,Y,0,p.sortObjects),m.finish(),p.sortObjects===!0&&m.sort(I,z),ee=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ee&&$e.addToRenderList(m,F),this.info.render.frame++,ue===!0&&Re.beginShadows();let oe=g.state.shadowsArray;_e.render(oe,F,Y),ue===!0&&Re.endShadows(),this.info.autoReset===!0&&this.info.reset();let k=m.opaque,G=m.transmissive;if(g.setupLights(),Y.isArrayCamera){let J=Y.cameras;if(G.length>0)for(let te=0,le=J.length;te<le;te++){let be=J[te];Xo(k,G,F,be)}ee&&$e.render(F);for(let te=0,le=J.length;te<le;te++){let be=J[te];qs(m,F,be,be.viewport)}}else G.length>0&&Xo(k,G,F,Y),ee&&$e.render(F),qs(m,F,Y);S!==null&&b===0&&(ve.updateMultisampleRenderTarget(S),ve.updateRenderTargetMipmap(S)),F.isScene===!0&&F.onAfterRender(p,F,Y),He.resetDefaultState(),E=-1,w=null,y.pop(),y.length>0?(g=y[y.length-1],ue===!0&&Re.setGlobalState(p.clippingPlanes,g.state.camera)):g=null,u.pop(),u.length>0?m=u[u.length-1]:m=null};function js(F,Y,oe,k){if(F.visible===!1)return;if(F.layers.test(Y.layers)){if(F.isGroup)oe=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(Y);else if(F.isLight)g.pushLight(F),F.castShadow&&g.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||xe.intersectsSprite(F)){k&&pe.setFromMatrixPosition(F.matrixWorld).applyMatrix4(Q);let J=D.update(F),te=F.material;te.visible&&m.push(F,J,te,oe,pe.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||xe.intersectsObject(F))){let J=D.update(F),te=F.material;if(k&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),pe.copy(F.boundingSphere.center)):(J.boundingSphere===null&&J.computeBoundingSphere(),pe.copy(J.boundingSphere.center)),pe.applyMatrix4(F.matrixWorld).applyMatrix4(Q)),Array.isArray(te)){let le=J.groups;for(let be=0,Te=le.length;be<Te;be++){let Ie=le[be],Fe=te[Ie.materialIndex];Fe&&Fe.visible&&m.push(F,J,Fe,oe,pe.z,Ie)}}else te.visible&&m.push(F,J,te,oe,pe.z,null)}}let G=F.children;for(let J=0,te=G.length;J<te;J++)js(G[J],Y,oe,k)}function qs(F,Y,oe,k){let G=F.opaque,J=F.transmissive,te=F.transparent;g.setupLightsView(oe),ue===!0&&Re.setGlobalState(p.clippingPlanes,oe),k&&he.viewport(T.copy(k)),G.length>0&&Ta(G,Y,oe),J.length>0&&Ta(J,Y,oe),te.length>0&&Ta(te,Y,oe),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Xo(F,Y,oe,k){if((oe.isScene===!0?oe.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[k.id]===void 0&&(g.state.transmissionRenderTarget[k.id]=new cn(1,1,{generateMipmaps:!0,type:Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float")?uo:Ur,minFilter:aa,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));let G=g.state.transmissionRenderTarget[k.id],J=k.viewport||T;G.setSize(J.z*p.transmissionResolutionScale,J.w*p.transmissionResolutionScale);let te=p.getRenderTarget(),le=p.getActiveCubeFace(),be=p.getActiveMipmapLevel();p.setRenderTarget(G),p.getClearColor(A),L=p.getClearAlpha(),L<1&&p.setClearColor(16777215,.5),p.clear(),ee&&$e.render(oe);let Te=p.toneMapping;p.toneMapping=kn;let Ie=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),g.setupLightsView(k),ue===!0&&Re.setGlobalState(p.clippingPlanes,k),Ta(F,oe,k),ve.updateMultisampleRenderTarget(G),ve.updateRenderTargetMipmap(G),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Ke=0,at=Y.length;Ke<at;Ke++){let _t=Y[Ke],ct=_t.object,St=_t.geometry,We=_t.material,Tt=_t.group;if(We.side===ci&&ct.layers.test(k.layers)){let ai=We.side;We.side=_i,We.needsUpdate=!0,Ea(ct,oe,k,St,We,Tt),We.side=ai,We.needsUpdate=!0,Fe=!0}}Fe===!0&&(ve.updateMultisampleRenderTarget(G),ve.updateRenderTargetMipmap(G))}p.setRenderTarget(te,le,be),p.setClearColor(A,L),Ie!==void 0&&(k.viewport=Ie),p.toneMapping=Te}function Ta(F,Y,oe){let k=Y.isScene===!0?Y.overrideMaterial:null;for(let G=0,J=F.length;G<J;G++){let te=F[G],le=te.object,be=te.geometry,Te=te.group,Ie=te.material;Ie.allowOverride===!0&&k!==null&&(Ie=k),le.layers.test(oe.layers)&&Ea(le,Y,oe,be,Ie,Te)}}function Ea(F,Y,oe,k,G,J){F.onBeforeRender(p,Y,oe,k,G,J),F.modelViewMatrix.multiplyMatrices(oe.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),G.onBeforeRender(p,Y,oe,k,F,J),G.transparent===!0&&G.side===ci&&G.forceSinglePass===!1?(G.side=_i,G.needsUpdate=!0,p.renderBufferDirect(oe,Y,k,G,F,J),G.side=Fn,G.needsUpdate=!0,p.renderBufferDirect(oe,Y,k,G,F,J),G.side=ci):p.renderBufferDirect(oe,Y,k,G,F,J),F.onAfterRender(p,Y,oe,k,G,J)}function qn(F,Y,oe){Y.isScene!==!0&&(Y=Z);let k=we.get(F),G=g.state.lights,J=g.state.shadowsArray,te=G.state.version,le=q.getParameters(F,G.state,J,Y,oe),be=q.getProgramCacheKey(le),Te=k.programs;k.environment=F.isMeshStandardMaterial?Y.environment:null,k.fog=Y.fog,k.envMap=(F.isMeshStandardMaterial?Ce:nt).get(F.envMap||k.environment),k.envMapRotation=k.environment!==null&&F.envMap===null?Y.environmentRotation:F.envMapRotation,Te===void 0&&(F.addEventListener("dispose",Se),Te=new Map,k.programs=Te);let Ie=Te.get(be);if(Ie!==void 0){if(k.currentProgram===Ie&&k.lightsStateVersion===te)return Zo(F,le),Ie}else le.uniforms=q.getUniforms(F),F.onBeforeCompile(le,p),Ie=q.acquireProgram(le,be),Te.set(be,Ie),k.uniforms=le.uniforms;let Fe=k.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(Fe.clippingPlanes=Re.uniform),Zo(F,le),k.needsLights=gu(F),k.lightsStateVersion=te,k.needsLights&&(Fe.ambientLightColor.value=G.state.ambient,Fe.lightProbe.value=G.state.probe,Fe.directionalLights.value=G.state.directional,Fe.directionalLightShadows.value=G.state.directionalShadow,Fe.spotLights.value=G.state.spot,Fe.spotLightShadows.value=G.state.spotShadow,Fe.rectAreaLights.value=G.state.rectArea,Fe.ltc_1.value=G.state.rectAreaLTC1,Fe.ltc_2.value=G.state.rectAreaLTC2,Fe.pointLights.value=G.state.point,Fe.pointLightShadows.value=G.state.pointShadow,Fe.hemisphereLights.value=G.state.hemi,Fe.directionalShadowMap.value=G.state.directionalShadowMap,Fe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Fe.spotShadowMap.value=G.state.spotShadowMap,Fe.spotLightMatrix.value=G.state.spotLightMatrix,Fe.spotLightMap.value=G.state.spotLightMap,Fe.pointShadowMap.value=G.state.pointShadowMap,Fe.pointShadowMatrix.value=G.state.pointShadowMatrix),k.currentProgram=Ie,k.uniformsList=null,Ie}function Xs(F){if(F.uniformsList===null){let Y=F.currentProgram.getUniforms();F.uniformsList=Il.seqWithValue(Y.seq,F.uniforms)}return F.uniformsList}function Zo(F,Y){let oe=we.get(F);oe.outputColorSpace=Y.outputColorSpace,oe.batching=Y.batching,oe.batchingColor=Y.batchingColor,oe.instancing=Y.instancing,oe.instancingColor=Y.instancingColor,oe.instancingMorph=Y.instancingMorph,oe.skinning=Y.skinning,oe.morphTargets=Y.morphTargets,oe.morphNormals=Y.morphNormals,oe.morphColors=Y.morphColors,oe.morphTargetsCount=Y.morphTargetsCount,oe.numClippingPlanes=Y.numClippingPlanes,oe.numIntersection=Y.numClipIntersection,oe.vertexAlphas=Y.vertexAlphas,oe.vertexTangents=Y.vertexTangents,oe.toneMapping=Y.toneMapping}function Yo(F,Y,oe,k,G){Y.isScene!==!0&&(Y=Z),ve.resetTextureUnits();let J=Y.fog,te=k.isMeshStandardMaterial?Y.environment:null,le=S===null?p.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:is,be=(k.isMeshStandardMaterial?Ce:nt).get(k.envMap||te),Te=k.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,Ie=!!oe.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Fe=!!oe.morphAttributes.position,Ke=!!oe.morphAttributes.normal,at=!!oe.morphAttributes.color,_t=kn;k.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(_t=p.toneMapping);let ct=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,St=ct!==void 0?ct.length:0,We=we.get(k),Tt=g.state.lights;if(ue===!0&&(W===!0||F!==w)){let Jt=F===w&&k.id===E;Re.setState(k,F,Jt)}let ai=!1;k.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Tt.state.version||We.outputColorSpace!==le||G.isBatchedMesh&&We.batching===!1||!G.isBatchedMesh&&We.batching===!0||G.isBatchedMesh&&We.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&We.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&We.instancing===!1||!G.isInstancedMesh&&We.instancing===!0||G.isSkinnedMesh&&We.skinning===!1||!G.isSkinnedMesh&&We.skinning===!0||G.isInstancedMesh&&We.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&We.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&We.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&We.instancingMorph===!1&&G.morphTexture!==null||We.envMap!==be||k.fog===!0&&We.fog!==J||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==Re.numPlanes||We.numIntersection!==Re.numIntersection)||We.vertexAlphas!==Te||We.vertexTangents!==Ie||We.morphTargets!==Fe||We.morphNormals!==Ke||We.morphColors!==at||We.toneMapping!==_t||We.morphTargetsCount!==St)&&(ai=!0):(ai=!0,We.__version=k.version);let si=We.currentProgram;ai===!0&&(si=qn(k,Y,G));let qe=!1,Et=!1,Gi=!1,Pt=si.getUniforms(),ki=We.uniforms;if(he.useProgram(si.program)&&(qe=!0,Et=!0,Gi=!0),k.id!==E&&(E=k.id,Et=!0),qe||w!==F){he.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),Pt.setValue(N,"projectionMatrix",F.projectionMatrix),Pt.setValue(N,"viewMatrix",F.matrixWorldInverse);let Jt=Pt.map.cameraPosition;Jt!==void 0&&Jt.setValue(N,se.setFromMatrixPosition(F.matrixWorld)),Ge.logarithmicDepthBuffer&&Pt.setValue(N,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&Pt.setValue(N,"isOrthographic",F.isOrthographicCamera===!0),w!==F&&(w=F,Et=!0,Gi=!0)}if(G.isSkinnedMesh){Pt.setOptional(N,G,"bindMatrix"),Pt.setOptional(N,G,"bindMatrixInverse");let Jt=G.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Pt.setValue(N,"boneTexture",Jt.boneTexture,ve))}G.isBatchedMesh&&(Pt.setOptional(N,G,"batchingTexture"),Pt.setValue(N,"batchingTexture",G._matricesTexture,ve),Pt.setOptional(N,G,"batchingIdTexture"),Pt.setValue(N,"batchingIdTexture",G._indirectTexture,ve),Pt.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&Pt.setValue(N,"batchingColorTexture",G._colorsTexture,ve));let Ci=oe.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&je.update(G,oe,si),(Et||We.receiveShadow!==G.receiveShadow)&&(We.receiveShadow=G.receiveShadow,Pt.setValue(N,"receiveShadow",G.receiveShadow)),k.isMeshGouraudMaterial&&k.envMap!==null&&(ki.envMap.value=be,ki.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),k.isMeshStandardMaterial&&k.envMap===null&&Y.environment!==null&&(ki.envMapIntensity.value=Y.environmentIntensity),Et&&(Pt.setValue(N,"toneMappingExposure",p.toneMappingExposure),We.needsLights&&mu(ki,Gi),J&&k.fog===!0&&ne.refreshFogUniforms(ki,J),ne.refreshMaterialUniforms(ki,k,O,U,g.state.transmissionRenderTarget[F.id]),Il.upload(N,Xs(We),ki,ve)),k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Il.upload(N,Xs(We),ki,ve),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&Pt.setValue(N,"center",G.center),Pt.setValue(N,"modelViewMatrix",G.modelViewMatrix),Pt.setValue(N,"normalMatrix",G.normalMatrix),Pt.setValue(N,"modelMatrix",G.matrixWorld),k.isShaderMaterial||k.isRawShaderMaterial){let Jt=k.uniformsGroups;for(let qi=0,Jr=Jt.length;qi<Jr;qi++){let mr=Jt[qi];Le.update(mr,si),Le.bind(mr,si)}}return si}function mu(F,Y){F.ambientLightColor.needsUpdate=Y,F.lightProbe.needsUpdate=Y,F.directionalLights.needsUpdate=Y,F.directionalLightShadows.needsUpdate=Y,F.pointLights.needsUpdate=Y,F.pointLightShadows.needsUpdate=Y,F.spotLights.needsUpdate=Y,F.spotLightShadows.needsUpdate=Y,F.rectAreaLights.needsUpdate=Y,F.hemisphereLights.needsUpdate=Y}function gu(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(F,Y,oe){let k=we.get(F);k.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),we.get(F.texture).__webglTexture=Y,we.get(F.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:oe,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,Y){let oe=we.get(F);oe.__webglFramebuffer=Y,oe.__useDefaultFramebuffer=Y===void 0};let vu=N.createFramebuffer();this.setRenderTarget=function(F,Y=0,oe=0){S=F,M=Y,b=oe;let k=!0,G=null,J=!1,te=!1;if(F){let le=we.get(F);if(le.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(N.FRAMEBUFFER,null),k=!1;else if(le.__webglFramebuffer===void 0)ve.setupRenderTarget(F);else if(le.__hasExternalTextures)ve.rebindTextures(F,we.get(F.texture).__webglTexture,we.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let Ie=F.depthTexture;if(le.__boundDepthTexture!==Ie){if(Ie!==null&&we.has(Ie)&&(F.width!==Ie.image.width||F.height!==Ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(F)}}let be=F.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(te=!0);let Te=we.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(Te[Y])?G=Te[Y][oe]:G=Te[Y],J=!0):F.samples>0&&ve.useMultisampledRTT(F)===!1?G=we.get(F).__webglMultisampledFramebuffer:Array.isArray(Te)?G=Te[oe]:G=Te,T.copy(F.viewport),C.copy(F.scissor),R=F.scissorTest}else T.copy(V).multiplyScalar(O).floor(),C.copy($).multiplyScalar(O).floor(),R=K;if(oe!==0&&(G=vu),he.bindFramebuffer(N.FRAMEBUFFER,G)&&k&&he.drawBuffers(F,G),he.viewport(T),he.scissor(C),he.setScissorTest(R),J){let le=we.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Y,le.__webglTexture,oe)}else if(te){let le=Y;for(let be=0;be<F.textures.length;be++){let Te=we.get(F.textures[be]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+be,Te.__webglTexture,oe,le)}}else if(F!==null&&oe!==0){let le=we.get(F.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,le.__webglTexture,oe)}E=-1},this.readRenderTargetPixels=function(F,Y,oe,k,G,J,te,le=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=we.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&te!==void 0&&(be=be[te]),be){he.bindFramebuffer(N.FRAMEBUFFER,be);try{let Te=F.textures[le],Ie=Te.format,Fe=Te.type;if(!Ge.textureFormatReadable(Ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=F.width-k&&oe>=0&&oe<=F.height-G&&(F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+le),N.readPixels(Y,oe,k,G,ke.convert(Ie),ke.convert(Fe),J))}finally{let Te=S!==null?we.get(S).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(F,Y,oe,k,G,J,te,le=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=we.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&te!==void 0&&(be=be[te]),be)if(Y>=0&&Y<=F.width-k&&oe>=0&&oe<=F.height-G){he.bindFramebuffer(N.FRAMEBUFFER,be);let Te=F.textures[le],Ie=Te.format,Fe=Te.type;if(!Ge.textureFormatReadable(Ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Ke),N.bufferData(N.PIXEL_PACK_BUFFER,J.byteLength,N.STREAM_READ),F.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+le),N.readPixels(Y,oe,k,G,ke.convert(Ie),ke.convert(Fe),0);let at=S!==null?we.get(S).__webglFramebuffer:null;he.bindFramebuffer(N.FRAMEBUFFER,at);let _t=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await lx(N,_t,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Ke),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,J),N.deleteBuffer(Ke),N.deleteSync(_t),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,Y=null,oe=0){let k=Math.pow(2,-oe),G=Math.floor(F.image.width*k),J=Math.floor(F.image.height*k),te=Y!==null?Y.x:0,le=Y!==null?Y.y:0;ve.setTexture2D(F,0),N.copyTexSubImage2D(N.TEXTURE_2D,oe,0,0,te,le,G,J),he.unbindTexture()};let xu=N.createFramebuffer(),Ko=N.createFramebuffer();this.copyTextureToTexture=function(F,Y,oe=null,k=null,G=0,J=null){J===null&&(G!==0?(co("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),J=G,G=0):J=0);let te,le,be,Te,Ie,Fe,Ke,at,_t,ct=F.isCompressedTexture?F.mipmaps[J]:F.image;if(oe!==null)te=oe.max.x-oe.min.x,le=oe.max.y-oe.min.y,be=oe.isBox3?oe.max.z-oe.min.z:1,Te=oe.min.x,Ie=oe.min.y,Fe=oe.isBox3?oe.min.z:0;else{let Ci=Math.pow(2,-G);te=Math.floor(ct.width*Ci),le=Math.floor(ct.height*Ci),F.isDataArrayTexture?be=ct.depth:F.isData3DTexture?be=Math.floor(ct.depth*Ci):be=1,Te=0,Ie=0,Fe=0}k!==null?(Ke=k.x,at=k.y,_t=k.z):(Ke=0,at=0,_t=0);let St=ke.convert(Y.format),We=ke.convert(Y.type),Tt;Y.isData3DTexture?(ve.setTexture3D(Y,0),Tt=N.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(ve.setTexture2DArray(Y,0),Tt=N.TEXTURE_2D_ARRAY):(ve.setTexture2D(Y,0),Tt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Y.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Y.unpackAlignment);let ai=N.getParameter(N.UNPACK_ROW_LENGTH),si=N.getParameter(N.UNPACK_IMAGE_HEIGHT),qe=N.getParameter(N.UNPACK_SKIP_PIXELS),Et=N.getParameter(N.UNPACK_SKIP_ROWS),Gi=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,ct.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ct.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Te),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ie),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Fe);let Pt=F.isDataArrayTexture||F.isData3DTexture,ki=Y.isDataArrayTexture||Y.isData3DTexture;if(F.isDepthTexture){let Ci=we.get(F),Jt=we.get(Y),qi=we.get(Ci.__renderTarget),Jr=we.get(Jt.__renderTarget);he.bindFramebuffer(N.READ_FRAMEBUFFER,qi.__webglFramebuffer),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,Jr.__webglFramebuffer);for(let mr=0;mr<be;mr++)Pt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,we.get(F).__webglTexture,G,Fe+mr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,we.get(Y).__webglTexture,J,_t+mr)),N.blitFramebuffer(Te,Ie,te,le,Ke,at,te,le,N.DEPTH_BUFFER_BIT,N.NEAREST);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||F.isRenderTargetTexture||we.has(F)){let Ci=we.get(F),Jt=we.get(Y);he.bindFramebuffer(N.READ_FRAMEBUFFER,xu),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ko);for(let qi=0;qi<be;qi++)Pt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ci.__webglTexture,G,Fe+qi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ci.__webglTexture,G),ki?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Jt.__webglTexture,J,_t+qi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Jt.__webglTexture,J),G!==0?N.blitFramebuffer(Te,Ie,te,le,Ke,at,te,le,N.COLOR_BUFFER_BIT,N.NEAREST):ki?N.copyTexSubImage3D(Tt,J,Ke,at,_t+qi,Te,Ie,te,le):N.copyTexSubImage2D(Tt,J,Ke,at,Te,Ie,te,le);he.bindFramebuffer(N.READ_FRAMEBUFFER,null),he.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ki?F.isDataTexture||F.isData3DTexture?N.texSubImage3D(Tt,J,Ke,at,_t,te,le,be,St,We,ct.data):Y.isCompressedArrayTexture?N.compressedTexSubImage3D(Tt,J,Ke,at,_t,te,le,be,St,ct.data):N.texSubImage3D(Tt,J,Ke,at,_t,te,le,be,St,We,ct):F.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,J,Ke,at,te,le,St,We,ct.data):F.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,J,Ke,at,ct.width,ct.height,St,ct.data):N.texSubImage2D(N.TEXTURE_2D,J,Ke,at,te,le,St,We,ct);N.pixelStorei(N.UNPACK_ROW_LENGTH,ai),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,si),N.pixelStorei(N.UNPACK_SKIP_PIXELS,qe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Et),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Gi),J===0&&Y.generateMipmaps&&N.generateMipmap(Tt),he.unbindTexture()},this.initRenderTarget=function(F){we.get(F).__webglFramebuffer===void 0&&ve.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?ve.setTextureCube(F,0):F.isData3DTexture?ve.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?ve.setTexture2DArray(F,0):ve.setTexture2D(F,0),he.unbindTexture()},this.resetState=function(){M=0,b=0,S=null,he.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};function n0(e,t,i,r,n,a=0){if(!e||a>=.52)return null;let s=i<670,o=t/i<.815,l=i/e.height,h=i*e.offset-l*(8.09*Math.sin(e.pitch)+2.38*Math.cos(e.pitch))-r,d=Math.max(.29,Math.min(o?.548:.654,(h-5)/(l*1.72))),f=r+Math.max((s?7:8)+d*l*.8,h*(o?.415:.407)),x=(o?s?3.71:2.54:4.05)+Math.sin(e.angle)*(o?1.75:3.38),v=((f/i-e.offset)*e.height+(n-e.ty)*Math.cos(e.pitch))/Math.sin(e.pitch),m=Math.cos(e.angle),g=Math.sin(e.angle),u=e.tx+x*m+v*g,y=e.tz-x*g+v*m;return{x:u,z:Math.min(-8.91,y),r:d,energy:(1-Math.min(1,a/.52))**2}}var a0=`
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
  }`;var ut=2*Math.PI,Qe=1,B=2,vo=3,Yt=4,Xl=5,jl=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],jM=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],dd=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],fd=e=>{let t=Math.hypot(...e);return t<1e-7?null:e.map(i=>i/t)},s0=e=>[0,1,2].map(t=>e.reduce((i,r)=>i+r[t],0)/e.length),o0=(e,t,i,r,n,a)=>Array.from({length:n},(s,o)=>{let l=o*ut/n+a;return[e+Math.cos(l)*r,t,i+Math.sin(l)*r]}),ql=(e,t,i,r,n)=>[[e-r/2,t,i-n/2],[e+r/2,t,i-n/2],[e+r/2,t,i+n/2],[e-r/2,t,i+n/2]],qM=e=>[e>>16&255,e>>8&255,e&255];function On(e){let t=e>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function cs(e,t){let i=[],r=[],n=[],a=[],s=[0,0,0,0],o=null,l=([b,S,E])=>{let[w,T,C,R]=s,A=Math.cos(R),L=Math.sin(R);return[w+b*A-E*L,T+S,C+b*L+E*A]},c=(b,S,E,w,T)=>{let C=s;s=[...l([b,S,E]),w+C[3]],T(),s=C};function h(b,S,E,w,T){let C=o;o=[...l([S,E,w]),b],T(),o=C}function d(b,S,E=0,w=null){let T=b.map(l),C=s0(T),R=fd(dd(jl(T[1],T[0]),jl(T[2],T[0])));R&&(w&&jM(R,jl(C,l(w)))<0&&(T.reverse(),R=R.map(A=>-A)),i.push({vertices:T,normal:R,center:C,rgb:qM(S),material:E,double:!w,bone:o}))}function f(b,S,E,w=0,T=E){let C=s0(b.concat(S)),R=b.length;R>2&&d(b,E,w,C),S.length>2&&d(S,T,w,C);for(let A=0;A<R;A++){let L=(A+1)%R,P=S.length===1?[b[A],b[L],S[0]]:[b[A],b[L],S[L],S[A]];d(P,E,w,C)}}function x(b,S,E,w,T,C,R,A=0,L=R){f(ql(b,S,E,w,C),ql(b,S+T,E,w,C),R,A,L)}function v(b,S,E,w,T,C,R,A,L,P=0){f(ql(b,S,E,w,C),R&&A?ql(b,S+T,E,R,A):[[b,S+T,E]],L,P)}function m(b,S,E,w,T,C,R=12,A=w,L=0,P=C,U=0){f(o0(b,S,E,w,R,U),A>0?o0(b,S+T,E,A,R,U):[[b,S+T,E]],C,L,P)}function g(b,S,E,w,T=5,C=0){let R=fd(jl(S,b));if(!R)return;let A=fd(dd(R,Math.abs(R[1])>.95?[1,0,0]:[0,1,0])),L=dd(R,A),P=[b,S].map(U=>Array.from({length:T},(O,I)=>{let z=I*ut/T;return U.map((V,$)=>V+E*(Math.cos(z)*A[$]+Math.sin(z)*L[$]))}));f(P[0],P[1],w,C)}function u(b,S,E,w,T,C,R=Qe){d([[b-w/2,S,E],[b+w/2,S,E],[b+w/2,S+T,E],[b-w/2,S+T,E]],C,R)}function y(b,S,E,w,T,C=.7){r.push({at:l([b,S,E]),r:w,color:T,strength:C})}function p(b,S,E,w,T){n.push({at:l([b,S,E]),length:w,color:T})}function _(b,S,E,w,T={}){a.push({type:b,at:l([S,E,w]),...T})}function M(b,S,E,w,T,C,R=la){let A=Math.cos(T+s[3]),L=Math.sin(T+s[3]),P=l([S,E,w]),U=([I,z,V])=>[I*A-V*L,z,I*L+V*A],O=I=>U(I).map((z,V)=>P[V]+C*z);for(let I of b.faces){let z=I.vertices.map($=>O(ls($,I.bone,R))),V=U(ls(I.normal,I.bone,R,!0));i.push({...I,vertices:z,normal:V,center:O(ls(I.center,I.bone,R)),bone:null})}for(let I of b.glows)r.push({...I,at:O(I.at),r:I.r*C});for(let I of b.flags)n.push({...I,at:O(I.at),length:I.length*C})}return t({at:c,joint:h,place:M,face:d,loft:f,drum:m,box:x,roof:v,beam:g,pane:u,glow:y,flag:p,accent:_}),{id:e,faces:i,glows:r,flags:n,accents:a}}var la=Object.freeze([0,0,0,0]);function ls(e,t,i,r=!1){if(t&&t[3]===5)return r||!i[3]?e:[e[0],e[1]+i[3],e[2]];if(!t||!i[t[3]-1])return e;let n=i[t[3]-1],a=Math.cos(n),s=Math.sin(n),o=r?0:t[0],l=r?0:t[1],c=r?0:t[2],h=e[0]-o,d=e[1]-l,f=e[2]-c;return t[3]===1?[o+h*a-f*s,e[1],c+h*s+f*a]:[o+h*a-d*s,l+h*s+d*a,e[2]]}function l0(e){let t=0;for(let l of e.faces)t+=(l.vertices.length-2)*3;let i=new Float32Array(t*3),r=new Float32Array(t*3),n=new Float32Array(t*4),a=new Float32Array(t*4),s=0,o=0;for(let l of e.faces){let c=l.vertices,h=l.rgb[0]/255,d=l.rgb[1]/255,f=l.rgb[2]/255;for(let x=1;x<c.length-1;x++)for(let v=0;v<3;v++){let m=c[v?x+v-1:0];i[s]=m[0],i[s+1]=m[1],i[s+2]=m[2],r[s]=l.normal[0],r[s+1]=l.normal[1],r[s+2]=l.normal[2],n[o]=h,n[o+1]=d,n[o+2]=f,n[o+3]=l.material,l.bone&&(a[o]=l.bone[0],a[o+1]=l.bone[1],a[o+2]=l.bone[2],a[o+3]=l.bone[3]),s+=3,o+=4}}return{position:{size:3,data:i},normal:{size:3,data:r},joint:{size:4,data:a},surface:{size:4,data:n}}}var XM=[["merlin","梅林","good","兜帽下的一点星光，金绶斜披过肩。","辨认潜伏的邪恶同伴，暗中引导远征。"],["percival","派西维尔","good","银盔如隼，双手拢在身前。","辨别梅林和莫甘娜，掩护梅林。"],["servant","忠臣","good","兜帽下是整面鸢盾，盾心有金色徽记。","观察组队和投票，协助远征成功。"],["assassin","刺客","evil","暗红兜帽与交叠的短披肩，斗篷斜落。","隐藏立场，寻找真正的梅林。"],["morgana","莫甘娜","evil","覆面长纱，月牙杖中悬着一颗星。","让派西维尔误认你是梅林。"],["mordred","莫德雷德","evil","尖冠与面甲连为一体，双肩如峰。","梅林看不见你。隐藏立场，阻碍远征。"],["oberon","奥伯伦","evil","兜帽下衣褶层叠，肩章上有独冠。","不与其他邪恶角色相认，独自寻找同伴。"],["minion","爪牙","evil","玄铁兜帽，手持一柄长矛。","与邪恶同伴配合，设法阻碍远征。"]],or=Object.fromEntries(XM.map(([e,t,i,r,n])=>{let a=e==="servant"?"loyal-servant":e;return[e,{key:e,name:t,side:i,signature:r,goal:n,painting:"./art/avalon/figures/"+a+"-v6.webp",seal:"./art/avalon/seals/"+a+(e==="percival"?"-v10":"-v5")+".jpg"}]})),Yl=Object.fromEntries(Object.values(or).map(e=>[e.name,e])),dn=1512995,pd=592146,Zl=16771241,ZM={merlin:[2368310,4210769,5325878,11632976,16700547,16772783],percival:[2499377,3684423,6510944,11704956,16772034,16768398],servant:[2564914,4340033,6574918,12029022,15912342,16769442],assassin:[2169127,4403261,5845306,10041394,14841936,16750709],morgana:[2627879,4990005,8989754,12872019,16755327,16763801],mordred:[2365735,4337984,4470077,8929851,13793106,16733748],oberon:[2367538,4207942,5587014,9921355,15243630,16759418],minion:[2104105,3551804,6308410,9982020,15045479,16738367]};function c0(e,t,i,r,n,a=.2){let s=r/2,o=n/2,l=Math.min(s,o)*a;return[[e-s+l,t,i-o],[e+s-l,t,i-o],[e+s,t,i-o+l],[e+s,t,i+o-l],[e+s-l,t,i+o],[e-s+l,t,i+o],[e-s,t,i+o-l],[e-s,t,i-o+l]]}function u0(e,t){let[i,r,n,a,s,o]=ZM[t],{box:l,loft:c,beam:h,drum:d,face:f,at:x,joint:v,glow:m}=e,g=(A,L,P,U,O,I)=>m(A,L,P,U,O,I),u=(A,L,P,U,O,I,z=i,V=0)=>l(A,L-O/2,P,U,O,I,z,V),y=(A,L,P,U,O,I,z,V=0,$=.22)=>c(c0(A,L,P,U,I,$),c0(A,L+O,P,U,I,$),z,V),p=(A,L,P,U,O=B)=>h(A,L,P,U,5,O),_=(A,L,P,U,O,I,z=B)=>{let V=[[A-U,L,P],[A,L+O,P],[A+U,L,P],[A,L-O,P]];for(let $=0;$<4;$++)f([V[$],V[($+1)%4],[A,L,P+U*.6]],$===0?o:I,$===0?Qe:z)},M=(A,L,P,U,O=o)=>{u(A,L,P,U*1.7,U*.24,4,O,Qe),u(A,L,P,U*.24,U*2.5,4,O,Qe),_(A,L,P+2,U*.43,U*.58,Zl,Qe)},b=(A,L,P,U,O,I,z,V,$=1,K=26)=>{for(let xe=0;xe<K;xe++){let ue=I+(z-I)*xe/K,W=I+(z-I)*(xe+1)/K,Q=(pe,Z)=>[A+Math.cos(pe)*Z,L+Math.sin(pe)*Z*$,P],se=xe<K*.44?V:s;f([Q(ue,U-O),Q(ue,U),Q(W,U),Q(W,U-O)],se,B),f([Q(ue,U),[...Q(ue,U).slice(0,2),P-4],[...Q(W,U).slice(0,2),P-4],Q(W,U)],a,B)}};function S(A,L,P,U,O){if(A==="merlin"||A==="minion"||A==="percival"){for(let I of[-1,1])p([L-I*O,P,U],[L,P+O*.49,U],1.7,s),p([L-I*O,P,U],[L,P-O*.49,U],1.7,a);_(L,P,U+1,O*.23,O*.41,o),A==="merlin"&&b(L,P,U-1,O*.74,1.5,0,ut,a)}else if(A==="servant"){p([L-O,P+O*.65,U],[L+O,P+O*.65,U],2.2,s);for(let I of[-1,1])p([L+I*O,P+O*.65,U],[L+I*O*.76,P-O*.24,U],2,a),p([L+I*O*.76,P-O*.24,U],[L,P-O,U],2,s);p([L,P+O*.95,U+1],[L,P-O*1.28,U+1],1.9,s)}else if(A==="morgana")b(L,P+O*.98,U,O*.87,3,Math.PI*.95,ut+.16,a),b(L,P-O*.98,U,O*.87,3,-.16,Math.PI+.16,a),M(L,P,U+2,O*.28);else if(A==="mordred"){b(L,P,U,O*.62,O*.17,0,ut,s);for(let I=0;I<8;I++){let z=$=>[L+Math.cos($)*O*.57,P+Math.sin($)*O*.57,U],V=I*ut/8;f([z(V-.21),z(V+.21),[L+Math.cos(V)*O,P+Math.sin(V)*O,U]],s,B)}_(L,P,U+1,O*.16,O*.26,o)}else if(A==="oberon"){for(let I=-1;I<=1;I++)u(L+I*O*.61,P,U,4,I===0?1.5*O:O,4,s,B);u(L,P-O*.34,U,O*1.44,4,4,a,B),M(L+O*.88,P+O*.83,U+2,3)}else A==="assassin"&&(b(L,P,U,O,O*.24,.7,5.7,a),M(L+O,P,U,5))}let E=["merlin","morgana","mordred","oberon"].includes(t),w=t==="merlin"||t==="morgana"||t==="oberon";d(0,-110,0,98,7,dn,16,106),d(0,-103,0,106,5,a,16,106,B),d(0,-98,0,106,11,i,16,99,B),d(0,-87,0,99,3,s,16,95,B),d(0,-84,0,95,2,dn,16,95);for(let A=0;A<16;A++)x(0,0,0,A*ut/16,()=>u(0,-93,102,A%4?4:10,4,4,A%4?a:o,B));let T=t==="assassin"?-32:t==="morgana"?-24:t==="percival"?-13:0;for(let A=-5;A<=5;A++){let L=A*.344,P=t==="assassin"?9-Math.max(0,A)*.8:9;for(let U=0;U<P;U++){let O=U/8,I=68+O*O*34+(A%2===0?8:0),z=Math.sin(L)*I+T*O*O,V=-Math.cos(L)*I*.85-12,$=87-U*19.1,K=A%2?i:r;x(z,$,V,-L,()=>{u(0,0,0,36+O*10,24,19,K),u(0,1,-9,12,23,4,A%2?dn:i),Math.abs(A)===5&&u(A<0?-11:11,0,-1,5,23,22,a,B),U===8&&(u(0,-10,0,42,4,20,a,B),u(0,-14,0,41,7,21,i))})}}x(T*.09,0,-90,Math.PI,()=>{for(let A=0;A<6;A++)u(0,74-A*12,0,54-A*4,15,5,dn);S(t,0,54,5,17),t==="merlin"&&p([0,81,6],[0,29,6],2,a);for(let A of[-1,1])for(let L=0;L<9;L++){let P=L/8,U=A*(46+P*P*23)-T*P*P+T*.09;u(U,86-L*19,22*P*P-12,4,20,4,L===7?s:n,B),L===7&&_(U,86-L*19,23*P*P-8,5,8,a)}});for(let A of[-1,1])u(A*26,-22,0,35,99,42,i),u(A*26,-49,5,40,52,47,n,B),u(A*26,-64,11,41,29,62,dn),u(A*26,-76,15,44,11,67,r),u(A*26,-70,32,38,6,26,a,B);if(E)for(let A=0;A<8;A++){let L=16-A*12;y(0,L,-5,90+7*A,14,61+A*6,i),u(-23-A*3,L+6,29+A*3,10,14,5,r),u(4+A*.6,L+6,28+A*3,7,14,4,n),u(6+A*.6,L+6,31+A*3,2.5,14,2.5,a,B),u(39+A*2,L+6,27+A*3,9,14,8,r),A===7&&y(0,L,-4,140,4,101,a,B)}if(y(0,3,-3,101,90,70,r),y(0,1,0,104,16,74,dn),u(0,9,39,21,13,6,a,B),!w){for(let A=0;A<5;A++){let L=42+A*4;u(0,25+A*14,24,L*2,16,29,A%2?r:n,B),u(0,19+A*14,39,L*2,4,5,a,B)}u(0,47,42,7,69,6,s,B)}for(let A of[-1,1]){let L=A*63;v(A<0?2:3,L,84,-6,()=>{u(L,45,-1,32,102,46,i),u(L,2,8,33,30,40,r,B),u(L,-16,16,28,17,28,dn);for(let P=0;P<3;P++){let U=t==="mordred"?P*4:0;y(L+A*(6+U),68+P*10,-4,51-P*3,12,70-P*3,P===2?n:r,B),u(L+A*(6+U),70+P*10,31-P*1.4,48-P*3,3,3,P===2?s:a,B)}if(t==="mordred"){for(let P=0;P<3;P++)u(A*(88+P*8),95+P*6,1,22-P*4,11,46-P*13,n,B);u(A*107,111,2,10,4,20,s,B)}t==="oberon"&&A===1&&S("oberon",70,80,34,13)})}let C=t==="percival"||t==="mordred",R=t==="morgana";if(v(1,0,105,0,()=>{if(C){let A=t==="mordred",L=A?2828084:6512481;y(0,101,1,135,104,113,L,B,.33),y(0,204,-2,115,21,99,n,B,.36),y(0,221,-2,82,12,74,r,B);for(let P of[-1,1]){y(P*62,128,-5,22,70,78,n,B),u(P*58,145,40,20,81,41,L,B),u(P*56,144,61,5,76,7,a,B),u(P*26,158,58,52,14,6,pd);for(let U=0;U<5;U++){let O=P*(11+U*10),I=165+U*4;u(O,I,64,13,8,8,U<3?s:a,B),u(O,I-9,64,14,9,5,pd),u(O,I-8,67,10,3,5,A?14894393:16768931,Qe)}for(let U=0;U<3;U++)u(P*(18+U*12),125,61,6,27+U*5,5,A?dn:r);if(!A){for(let U=0;U<4;U++)u(P*(9+U*13),181+U*6,57-U*3,14,18,13,n,B);u(P*69,171,11,11,24,22,s,B)}}u(0,151,67,14,106,18,A?dn:s,B),u(0,171,77,6,75,8,A?a:Zl,B);for(let P=0;P<5;P++){y(0,110+P*16,-51,118-P*3,7,18,P%2?n:r,B);for(let U of[-1,1])u(U*69,134+13*P,-8-P*4,9,6,40,P%2?r:a,B)}if(A){y(0,200,0,155,12,137,n,B),y(0,209,0,149,4,126,a,B),y(0,213,0,145,6,119,r,B);for(let P=0;P<10;P++)x(0,0,0,P*ut/10,()=>{let U=P===0?59:P%2===0?50:26;u(0,221+U*.27,54,21,U*.64,20,n,B),u(0,221+U*.7,55,12,U*.36,13,a,B),u(0,220+U*.94,54,5,U*.26,6,s,B),u(0,211+U*.46,65,4,U*.72,3,a,B)});_(0,209,74,10,14,14895672)}else{for(let P=0;P<6;P++)u(0,191+P*10,57-P*7,17,14,19,a,B),u(0,197+P*10,65-P*7,7,11,10,Zl,B);_(0,149,78,12,32,s);for(let P of[-1,1])for(let U=0;U<4;U++)u(P*(14+U*11),139-U*4,66-U*2,13,29-U*3,7,n,B),u(P*(14+U*11),147-U*5,69-U*2,14,4,4,a,B)}}else{let A=R?2693414:t==="assassin"?3153971:i,L=t==="merlin"?7:t==="assassin"?6:5,P=t==="assassin"?-11:R?3:0;y(0,102,-14,146,103,111,A,0,.34);for(let U=0;U<L;U++){let O=U/(L-1),I=144-110*O;y(P*O,200+U*9,-9+15*O,I,11,124-79*O,U===L-1?n:r,0,.28),O>.65&&u(P*O,204+U*9,49-22*O,I*.52,7,6,n,B)}u(0,150,46,117,99,27,pd);for(let U of[-1,1])for(let O=0;O<4;O++)u(U*(35+6*O),190-19*O,-68,12,24,7,O%2?i:r),u(U*72,187-17*O,-21+O*7,8,20,15,O%2?i:r);u(0,152,-70,6,105,6,r),_(0,184,-74,5,8,n);for(let U of[-1,1]){u(U*58,147,44,25,101,39,A);for(let O=0;O<6;O++){let I=U*(57-O*10)+P*O/7,z=171+O*7;u(I,z+9,52,22,26,30,r),u(I,z,67,16,6,6,O>3?s:a,B),u(I,z-5,66,15,5,4,n,B)}for(let O=0;O<6;O++){let I=U*(58+(O<3?1:4));u(I,105+11*O,64,7,13,7,O>=4?a:n,B),u(U*72,130+O*11,9,6,16,60,r)}}if(u(P*.6,212,67,13,11,9,s,B),t==="merlin"){M(0,154,64,18);for(let U of[-1,1])u(21*U,154,65,3,3,3,s,Qe);for(let U=0;U<4;U++)u(0,219+U*9,50-U*7,8,11,10,a,B)}if(t==="assassin"){for(let U of[-1,1])u(U*21,147,60,11,3,3,13522240,Qe);for(let U=0;U<3;U++)u(-14+U*8,111+9*U,61,104-U*5,10,9,r)}if(R){for(let U=-3;U<=3;U++){let O=U===0?43:Math.abs(U)===2?31:17;u(U*18,206+O*.45,44,12,O,23,a,B),_(U*18,206+O,47,6,9,s)}for(let U of[-1,1])u(U*68,115,24,23,127,65,i),u(U*70,127,59,6,100,7,n),u(U*50,149,64,6,55,5,a,B),u(U*28,158,61,19,4,4,s,B),u(U*21,130,61,8,42,5,r);_(0,191,70,10,19,15231315),u(0,131,64,5,52,5,a,B)}t==="oberon"&&(b(0,160,-50,110,4,0,ut,a,1,40),b(0,160,-48,95,2,0,ut,s,1,36),M(88,222,-46,10)),t==="minion"&&(u(0,125,61,85,10,5,r),u(-24,121,65,21,8,3,n))}}),t==="merlin"){g(0,154,66,28,16760142,.5);for(let A=0;A<10;A++)u(-49+A*10,89-A*11,42,23,16,14,a,B),u(-55+A*10,90-A*11,50,9,12,5,s,B),u(55+A*2,62-A*14,39,14,23,15,r),u(45+A*2,62-A*14,46,5,19,6,a,B);S("merlin",-41,84,57,19);for(let A=0;A<7;A++)u(-53-A*4,35-A*17,38+A*2,14,21,16,r)}else if(t==="servant"){for(let A=0;A<11;A++){let L=A<4?102:102-(A-4)*14,P=53-A*12;u(24,P,66,L,14,17,a,B),u(24,P,76,Math.max(3,L-12),12,6,5325623,B)}u(24,54,72,111,6,21,s,B),u(24,2,83,5,90,5,s,B),u(24,29,84,29,4,5,s,B);for(let A of[-1,1])p([24+28*A,13,82],[24+21*A,-14,82],2.2,s),p([24+21*A,-14,82],[24,-29,82],2.2,s);for(let A=0;A<3;A++)u(10+A*11,59,72,9,16,17,r,B)}else if(t==="percival"){for(let A of[-1,1])for(let L=0;L<4;L++)u(A*(58-L*13),27+L*5,30+L*11,28,22,24,n,B),u(A*(56-L*13),34+L*5,39+L*11,26,5,7,a,B);u(0,43,76,43,21,20,n,B);for(let A=0;A<4;A++)u(-15+10*A,42,86,6,16,5,a,B);u(0,-14,71,9,119,9,r,B),u(0,-18,79,4,103,5,Zl,B),u(0,21,76,63,7,12,a,B),S("percival",0,20,86,14)}else if(t==="morgana"){for(let A=0;A<11;A++){let L=-31+Math.sin(A*.58)*21;u(L,69-A*14,47,23,16,14,n),u(L+11,69-A*14,54,5,14,6,s,B)}p([110,-77,42],[110,185,42],3.8,a),b(110,217,42,38,8,-Math.PI*1.26,Math.PI*.26,s),M(110,218,43,11),g(110,218,43,23,16741960,.58),_(110,170,46,8,13,s),u(91,34,39,57,25,19,n,B);for(let A=0;A<3;A++)u(109,26+A*8,52,19,6,10,r,B);for(let A=0;A<8;A++)u(-58-A*6,65-16*A,17+A*3,18+A*2,19,23,r),u(-64-A*6,59-16*A,27+A*3,6,17,6,a,B)}else if(t==="mordred"){S("mordred",0,62,62,24),g(0,158,69,24,14037032,.33),u(0,-24,56,5,97,6,10699320,B);for(let A of[-1,1])for(let L=0;L<7;L++)u(A*(53+3*L),47-17*L,34,13,21,13,i),u(A*(58+3*L),47-17*L,39,4,18,5,a,B)}else if(t==="oberon")for(let A=0;A<5;A++)for(let L of[-1,1]){let P=77-A*24,U=57+A*2;p([L*U,P+12,39],[0,P-16,61],9,r,0),p([L*U,P+16,47],[0,P-11,67],2.6,A===0?s:n)}else if(t==="minion"){u(-97,49,47,8,255,8,n,B),_(-97,194,48,15,34,a),S("minion",-97,180,59,18),u(-82,9,42,44,24,22,r);for(let A=0;A<4;A++)u(-96,-2+A*7,57,18,6,12,n,B);for(let A=0;A<4;A++)u(6,32-A*17,49,83-A*7,6,6,r,B)}else{for(let A=0;A<10;A++)u(-56+A*13,96-A*5,49,20,28,22,r),u(-56+A*13,90-A*5,61,17,5,7,n,B);S("assassin",31,61,66,15);for(let A=0;A<4;A++)u(-67+9*A,87-17*A,52,19,20,14,r);p([68,2,44],[40,-53,65],4,s),u(69,4,43,16,10,11,a,B);for(let A=0;A<7;A++)u(-66-A*6,41-A*15,13,19,22,53,r)}}var vt=14654531,Fr=16771244,gi=16773584,zr=10444845,Mt=1052700,Kl=2104880,us=4014675,Or=11978975,Jl=8579041,gt=[-1,1];function ca(e){let{box:t,loft:i,beam:r,face:n,drum:a,joint:s}=e,o=(m,g,u,y,p,_,M,b=0,S=M)=>t(m,g-p/2,u,y,p,_,M,b,S);function l(m,g,u,y,p,_){let M=y/2,b=p/2,S=Math.min(M,b,_);return[[m-M+S,g,u-b],[m+M-S,g,u-b],[m+M,g,u-b+S],[m+M,g,u+b-S],[m+M-S,g,u+b],[m-M+S,g,u+b],[m-M,g,u+b-S],[m-M,g,u-b+S]]}function c(m,g,u,y,p,_,M,b=0,S=8,E=M){i(l(m,g-p/2,u,y,_,S),l(m,g+p/2,u,y,_,S),M,b,E)}function h(m,g,u,y,p=0){i(m.map(([_,M])=>[_,M,g-u/2]),m.map(([_,M])=>[_,M,g+u/2]),y,p)}function d(m,g,u,y,p,_=gi){let M=[[m-y,g,u],[m,g+y*1.25,u],[m+y,g,u],[m,g-y*1.25,u]];for(let b=0;b<4;b++)n([M[b],M[(b+1)%4],[m,g,u+y*.65]],b===0?_:p,b===0?Qe:B)}function f(m,g,u,y,p,_,M=14){let b=S=>[m+Math.cos(S*ut/M)*y,g+Math.sin(S*ut/M)*y,u];for(let S=0;S<M;S++)r(b(S),b(S+1),p,_,4,B)}function x(m,g){a(0,-111,0,93,7,Mt,20,101),a(0,-104,0,101,5,g,20,101,B),a(0,-99,0,101,11,m,20,95),a(0,-88,0,95,3,g,20,92,B),a(0,-85,0,91,1,2630962,20);for(let u of gt)o(u*22,-94,97,11,4,4,g,B);d(0,-94,99,6,g)}function v({cloth:m,trim:g,lining:u,hand:y,accent:p=vt,shoes:_=3481642}){x(u,p);for(let M of gt){let b=24*M;o(b,-36,0,35,68,40,u),c(b,-67,6,40,30,58,_),c(b,-81,6,42,6,60,Mt),o(b,-56,1,39,9,48,g),o(b,-55,26,9,7,3,p,B);let S=65*M;s(M<0?2:3,S,66,0,()=>{c(S,33,0,34,77,46,m),c(S,68,0,40,24,51,m),o(S,5,2,36,13,48,u),o(S,10,2,37,5,49,p,B),o(S,-11,5,31,24,36,y),o(S-11*M,-8,24,12,14,11,y)})}c(0,29,0,96,111,61,m),c(0,-15,0,102,22,65,u),c(0,-24,0,103,5,66,g),o(0,20,32,27,81,6,u),o(0,83,1,83,20,59,g);for(let M of gt){o(M*32,27,33,27,98,9,m),o(M*42,8,34,10,33,7,u);for(let b=0;b<3;b++)o(M*24,3+b*17,40,5,5,4,p,B);o(M*27,31,-31,5,98,5,u)}o(0,4,-35,70,11,8,u),o(0,4,-40,19,15,5,p,B),o(0,4,-43,10,7,5,Mt)}return{b:o,step:c,panel:h,gem:d,hoop:f,pedestal:x,suit:v}}var md=[[16743990,9911334,16770749,1398615,2525561,16768432,9367211],[2697022,1381665,7365504,4272470,8665429,10363961,16701011],[16775143,12363662,16776172,2377601,4285856,16774872,7684375],[8029331,3751505,14866629,7877942,11422020,3221818,16763216],[16771288,12484989,16774875,9908550,13060955,16764300,9450569],[2304063,1250853,4671588,3228792,4745112,9404510,11790079],[11361072,7026984,15314030,3686965,5857349,10360886,16757836],[9994611,3550005,16769465,5386298,8671317,2365220,8768447],[15330288,2434611,16775148,1597012,2257260,16772543,8572401],[16758599,9911577,16770732,2253412,2850944,15704894,13336897]],h0=["赤耳白颊，孔雀绿外套搭象牙色领巾。","琥珀眼、金单片镜与暗红领结。","心形白面，蓝金披肩上扣着苍蓝宝石。","灰白鬓毛与深色高领。","粉耳长长，石榴红绒装配金别针。","黑羽长喙，外套一抹靛蓝。","圆耳棕毛，酒红领结。","眼周有深色斑纹，尾巴上有横纹。","黑色额纹、冰蓝眼，墨绿燕尾服。","鬃毛一层叠一层，围着金色领巾。"];function d0(e,t){let[i,r,n,a,s,o,l]=md[t],{b:c,step:h,gem:d,suit:f,panel:x,hoop:v}=ca(e),m=t===0,g=t===1,u=t===2,y=t===3,p=t===4,_=t===5,M=t===6,b=t===7,S=t===8,E=t===9,w=y||_?Or:vt;f({cloth:a,trim:s,lining:2367799,hand:i,accent:w});for(let T of gt)if(x([[T*17,19],[T*54,76],[T*28,92],[T*11,64]],41,12,s),e.beam([T*16,20,48],[T*50,75,48],2.5,w,4,B),h(T*42,58,-27,33,40,35,s),u||_)for(let C=0;C<4;C++)h(T*(29+5*C),44-C*23,-42-C*4,44,39,17,C%2?a:s);if(M||g){c(0,37,41,24,72,7,gi);for(let T of gt)x([[T*4,59],[T*29,76],[T*31,44]],54,12,o);c(0,60,57,19,19,14,11680316)}else if(y){for(let T=0;T<3;T++)h(0,65+9*T,0,106+T*4,10,93,T%2?4734280:o);for(let T=0;T<5;T++)c(-17,57-T*14,44,24,13,12,T%2?o:6902362)}else{for(let T=0;T<4;T++)h(T%2?4:0,71-T*13,45,57-T*10,15,13,o);d(0,65,54,11,u?1465026:w)}if(!u&&!_&&!M){let T=p?2:m||b||g?6:4;for(let C=0;C<T;C++){let R=m||p?33:g?17:23,A=b&&C%2?r:i;m&&C>=4&&(A=n),S&&C%2&&(A=Mt),c(19+C*10,-28+C*8,-36-C*9,R,R+6,R,A)}}e.joint(1,0,98,0,()=>{let T=p?-7:0;h(0,157+T,0,150,130,126,i,0,14);for(let C of gt)c(C*35,141+T,-61,41,43,13,i);if(h(0,217+T,-3,126,18,108,i),p)for(let C of gt)c(C*37,239,-9,34,71,37,i),c(C*38,273,-9,23,13,28,i),c(C*37,241,12,17,51,7,14979979),c(C*37,263,14,10,11,5,16762535);else if(m||g||y)for(let C of gt){for(let R=0;R<4;R++)c(C*(50+5*R),219+R*16,0,52-R*12,19,46-R*6,R===3?m?Mt:r:i);c(C*55,233,24,22,22,8,g?12546938:14054480),c(C*62,246,20,11,15,7,16034945),c(C*69,147,38,24,29,48,n),c(C*74,134,27,20,17,43,n)}else if(!u&&!_)for(let C of gt)h(C*56,220,0,45,41,41,S?Mt:r),c(C*56,225,19,29,25,9,i),c(C*56,225,26,16,16,6,M?4334641:14385787);if(E){for(let C of gt){for(let R=0;R<6;R++){let A=R===0||R===5?66:R===3?91:81;h(C*A,99+R*26,-4,34-R*.4,44,125+R,R%2?11290909:13395494),c(C*(A-5),105+R*26,61+R*.6,29-R*.4,33,26,R%2?16623154:14843171)}h(C*34,238,-3,71,32,117,14711590),c(C*33,248,44,63,20,47,16229423)}c(0,245,15,51,47,95,15239214),c(0,231,60,38,27,27,16759105)}if(u){for(let C of gt){for(let R=0;R<4;R++)c(C*(38-6*R),176-R*22,64,73-R*11,29,16,R%2?gi:n),c(C*(68-11*R),170-R*22,70,11,27,17,15257514);h(C*38,195,63,59,22,29,n);for(let R=0;R<4;R++)c(C*(14+R*11),201-R*4,82,12,8,5,14335114);c(C*37,161,76,46,44,13,r),c(C*37,159,83,38,36,10,Mt),c(C*33,165,90,10,12,4,gi,Qe);for(let R=0;R<3;R++)c(C*(76-R),184-R*26,-7-R*4,18,37,57-R*3,R%2?n:15586219)}c(0,126,84,19,38,31,vt),c(0,108,95,11,19,22,zr);return}if(_){for(let C of gt)for(let R=0;R<4;R++)c(C*(57+R*5),198-R*24,-20,35,34,80,R%2?3555681:i),c(C*(44-R*7),221+R*7,-46-R*13,24,19,35,R%2?us:i);c(0,128,82,70,31,63,Mt),c(0,139,99,49,24,66,3356743),c(0,128,128,29,20,35,2564913),c(0,120,140,18,19,20,Mt),c(0,152,111,16,5,44,5726852);for(let C of gt)for(let R=0;R<3;R++)c(C*(24+R*16),182+4*R,64,22,7,9,4806265)}for(let C of gt){if(!_){if((m||y||g||b||S)&&(c(C*41,133,62,54,19,15,n),c(C*55,145,62,29,19,12,n),c(C*29,118,65,48,28,20,n)),(m||y)&&(c(C*47,199,63,44,9,9,n),c(C*34,187,65,32,8,9,r),c(C*64,177,33,25,12,76,r)),b&&(c(C*41,167,71,64,39,16,r),c(C*48,154,76,48,18,12,r),c(C*51,193,64,42,9,13,n),c(C*64,144,47,35,26,49,r),c(C*49,122,61,18,13,9,n)),S){c(C*19,213,55,15,23,27,Mt),c(C*34,196,62,23,7,11,r);for(let L=0;L<3;L++)c(C*(61+L*3),185-L*21,36,30,9,71,r);c(C*19,122,93,14,6,7,Mt)}if(p&&c(C*47,138,65,27,9,6,16034966),(g||M||E)&&c(C*36,190,64,26,6,7,g?6706032:r),E)for(let L=0;L<3;L++)c(C*(48+L*5),125+L*26,66,11,11,12,16233289);if(m||y||b||g||M)for(let L=0;L<3;L++)c(C*(74+L),168-L*20,-16+L*5,8,12,34-L*6,L===0?r:n)}let R=b?82:66,A=165+(p?-4:0);c(C*34,A,R,23,27,8,Mt),c(C*34,A-3,R+5,15,16,5,l,B),c(C*34,A,R+8,7,15,4,Mt),c(C*30,A+7,R+11,7,7,4,gi,Qe)}if(!_){let C=m||y?56:p?22:33;h(0,117,69,57,29,34,n);for(let R of gt)c(R*14,132,69+C*.36,30,27,C,n);if(c(0,145,69+C*.83,27,15,14,p?13260903:Mt),c(0,138,69+C*.88,14,9,10,p?12740463:Mt),S||g||p)for(let R of gt)for(let A=0;A<2;A++)e.beam([R*27,129+A*7,89],[R*76,124+A*16,83],1.4,g?Fr:8481385,4);p&&c(0,113,86,15,12,11,gi),S&&c(0,214,62,8,38,13,Mt),g&&(v(35,163,83,26,3,vt,12),e.beam([61,161,84],[73,186,51],3,vt,4,B),e.beam([57,143,85],[72,85,59],1.7,vt,4,B),d(72,94,60,6,Fr))}})}var ua=[["新月","象牙白面具，额前一弯月，黑羽簇成冠。",1271139,534843,16770734,2497838,16765828],["金狮","金鬃团成卷，狮面下是一层层丝质领巾。",2109517,1055278,15904334,6305563,15579748],["长喙","三角帽镶着金边，银白长喙向下弯。",2179408,1516088,16772562,12102307,15841639],["翠蝶","鎏金线勾出四片翡翠蝶翼。",1402469,730683,1620136,3153968,16764793],["曜日","兜帽围着一整圈金色日芒。",1269873,1058103,16434015,3219769,16301908],["丑角","黑白菱格交错，尖帽两端各坠一枚铃。",3748936,1775659,16772033,3416879,14789470],["银鸮","银羽层叠，眼角上扬，肩上披着孔雀羽。",484199,599611,14738403,11511968,14476522],["蔷薇","黑金卷纹面具，发鬓别着一朵红玫瑰。",6697274,2235698,3416882,2496040,15248723],["霜鹿","银角分枝，蓝珐琅面具下系着白色领巾。",1527448,860227,1467839,1055025,14281983],["朱羽","红羽缀金，眉心嵌着一枚琥珀。",9970482,4919846,12854067,2168357,16761424]],Ql=1153415,xo=12154166,gd=10298676;function f0(e,t){let[,,i,r,n,a,s]=ua[t],{b:o,step:l,panel:c,gem:h,suit:d}=ca(e),f=t===1||t===4||t===6?B:0,x=t===8?2202866:t===9||t===7?13705798:t===6?Jl:t===5?Fr:Ql,v=(g,u,y,p)=>e.beam(g,u,y,p,5,B),m=t===4||t===0||t===3||t>=7;d({cloth:i,lining:r,trim:s,accent:s,hand:t===5?gi:r});for(let g=0;g<5;g++){l(0,56-g*24,-39-g*6,117+g*8,32,18,r),o(0,48-g*24,-49-g*6,93+g*8,4,4,i);for(let u of gt)o(u*(50+4*g),56-g*24,-49-g*6,8,26,5,s,B)}o(0,-50,-73,141,6,8,s,B);for(let g of gt){c([[18*g,9],[g*76,97],[g*45,104],[g*17,64]],41,11,i),v([g*16,8,49],[g*71,91,49],2.6,s);for(let u=0;u<5;u++)o(g*(42-u*5),62-u*7,51,5,5,4,s,B);if(m)for(let u=0;u<3;u++)l(g*(46+8*u),81+u*9,-11-u*10,43,39-u*5,89,i),o(g*(44+10*u),96+u*8,27-u*8,38,5,19,s,B)}if(t===1||t===2||t===8)for(let g=0;g<4;g++){l(0,71-g*15,56,40+g*7,17,12,g%2?16047542:gi);for(let u of gt)o(u*(13+g*2),70-g*15,64,6,15,5,13612945)}else if(t===5){for(let g=0;g<13;g++){let u=ut*g/13;l(72*Math.cos(u),76+6*Math.sin(u),58*Math.sin(u),33,23,29,gi),o(72*Math.cos(u),66+6*Math.sin(u),58*Math.sin(u),24,5,25,s,B)}for(let g of gt)for(let u=0;u<3;u++)h(g*30,44-u*26,41,12,u%2?gi:s)}else if(t===6)for(let g of gt)for(let u=0;u<5;u++){let y=g*(47+u*11),p=57+u*4;c([[y-g*16,p+13],[y,p+33],[y+g*18,p+28],[y+g*9,p-13]],36-u*2,14,u%2?Ql:i),h(y,p+18,49-u*2,7,Jl)}else{o(0,44,42,27,60,11,r);for(let g=0;g<3;g++)h(0,48-g*22,51,6,s)}h(0,66,70,13,x,Fr),e.joint(1,0,103,0,()=>{l(0,156,-8,149,129,119,a,0,15),l(0,219,-9,115,16,101,a),o(0,133,19,108,77,68,t===3?16108697:r);for(let y of gt){if(o(y*70,165,2,23,16,109,s,B),t!==1&&t!==4)for(let p=0;p<3;p++)l(y*81,148+p*29,p%2?-16:-28,20,26,28,a),o(y*91,149+p*29,p%2?-16:-28,8,10,15,p===1?s:t===6?Or:i,B);l(y*69,146,-13,30,98,89,a);for(let p=0;p<3;p++){let _=t===2||t===6?14800062:t===1?xo:t===8?1848921:4863297;l(y*(71+3*(p%2)),177-29*p,22,25-p,31,44,p%2?a:_),o(y*72,186-29*p,45,17,5,6,_),l(y*(47-p*5),173-28*p,-64,40,28,23,a)}(m||t===6)&&(o(y*73,109,40,5,24,6,s,B),h(y*73,100,48,9,x))}if(m||t===6){for(let y=0;y<4;y++)l(0,192-y*28,-64,70-y*12,30,46-y*4,a);o(0,139,-85,58,14,11,s,B),h(0,141,-93,12,x)}if(t>=8)return YM(e,t===8,n,s);let u=t!==3?n:16770495;l(0,163,52,129,96,36,u,f,15),l(0,112,54,101,28,39,u,f),l(0,100,58,66,12,32,u,f);for(let y of gt)if(o(y*32,159,71,41,21,8,Mt),o(y*51,166,72,13,17,8,Mt),o(y*39,165,76,16,3,3,5394788),o(y*48,178,71,33,6,5,s,B),o(y*29,174,71,23,6,6,s,B),t!==6&&t!==2&&t!==3)for(let p=0;p<4;p++)o(y*(44-6*p),143-p*5,75,9,6,5,s,B),o(y*(56-3*p),125+p*6,74,5,8,4,s,B);if(t!==2&&t!==6&&t!==1&&(l(0,145,75,18,31,20,u,f),o(0,131,86,20,7,10,s,B),o(0,115,75,26,6,7,t===5?Mt:zr),o(0,110,76,17,5,6,s,B)),t===0){for(let y of gt){for(let p=0;p<6;p++){let _=(41+11*p)*y,M=211+Math.sin(p*.44)*(y<0?53:44);l(_,M,17-p*4,21,23,25,Mt),o(_+8*y,M+6,28-p*4,15,14,9,i),o(_-6*y,M-9,27-p*4,14,12,7,1523021),l((29+p*9)*y,219+Math.sin(p*.41)*37,37,16,19,23,3156035),o((32+p*9)*y,227+Math.sin(p*.41)*37,52,9,9,7,p%2?i:zr)}l(y*48,211,35,36,20,26,zr,B),h(y*49,213,50,12,s);for(let p=0;p<3;p++)o(y*(23+12*p),207,65,8,6,9,vt,B)}for(let y of gt)for(let p=0;p<4;p++)o(y*(22-3*p),200-p*5,73,8+p*2,7,6,zr,B);o(0,182,74,20,8,6,xo,B),h(0,214,68,8,x)}else if(t===1){for(let y=0;y<16;y++){let p=y*ut/16,_=83*Math.cos(p),M=171+79*Math.sin(p),b=y%2?vt:xo;l(_,M,11,38,38,117+y*.17,b,B),l(_,M,69,31,29,19,s,B),o(_+4,M-2,81,14,15,7,zr),o(_+6,M+2,87,8,6,7,Fr,B)}for(let y of gt)l(y*17,125,80,33,28,29,16039012,B),o(y*29,178,82,40,12,12,xo,B),o(y*19,113,95,14,6,4,zr);l(0,156,80,25,53,21,s,B),l(0,139,98,36,16,17,5976614),l(0,105,80,49,13,26,xo,B)}else if(t===2){l(0,215,-3,194,19,159,r),l(0,222,-5,154,35,112,r),c([[-94,209],[0,193],[96,209],[0,253]],69,23,1516856);for(let y of gt){v([y*95,209,84],[0,251,84],5,vt),c([[y*72,211],[y*106,228],[y*98,266],[y*57,225]],28,37,r);for(let p=0;p<5;p++){let _=-53-p*12,M=218+p*11;y<0&&o(_,M,-7,24,22,19,p%2?Ql:i)}o(y*54,142,73,10,19,5,vt,B)}h(0,223,87,13,s);for(let y=0;y<6;y++)l(0,150-y*8,76+y*14,51-7*y,34-y*3,30,n),o(0,167-y*9,86+y*14,7,5,16,s,B);o(0,99,154,10,14,14,zr,B);for(let y of gt)v([y*21,147,94],[y*6,111,155],2.3,vt)}else if(t===3){for(let y of gt){let p=(_,M,b)=>c(_.map(([S,E])=>[y*S,E]),M,10,b,B);p([[4,151],[12,195],[99,233],[87,185],[49,157]],80,s),p([[11,155],[16,190],[91,224],[81,190],[44,164]],87,Ql),p([[10,150],[55,162],[84,143],[58,109],[23,115]],79,vt),p([[17,145],[54,157],[76,142],[55,115],[26,121]],85,1281932),p([[17,154],[30,170],[69,181],[55,158],[33,152]],94,Mt);for(let _=0;_<3;_++){let M=56+_*11,b=201-_*9;h(y*M,b,96,5,Jl),h(y*(62-_*14),133,92,5,Fr)}v([y*6,175,90],[y*33,212,85],2,vt),h(y*33,212,87,6,vt)}h(0,158,98,12,vt)}else if(t===4){l(0,164,-27,176,148,115,i,0,24),l(0,235,-25,126,35,106,i);for(let p=0;p<5;p++){l(0,225-p*20,-61-p*8,113-p*19,27,50,r);for(let _ of gt)l(_*(84-p),210-p*24,-7,16,13,79,p%2?r:2257268)}for(let p of gt)v([p*84,207,31],[p*76,111,31],3,vt);let y=(p,_)=>[_*Math.cos(p),159+_*Math.sin(p)];for(let p=0;p<20;p++){let _=ut*p/20,M=(E,w,T)=>c([y(_-.14,63),y(_+.14,63),y(_+.09,83),y(_+.035,E)],w,10,T,B);M(p%2?106:118,66,11889707),M(p%2?99:111,74,s);let[b,S]=y(_,71);h(b,S,80,6,Fr)}for(let p=0;p<3;p++)h(0,188+12*p,77,8,vt)}else if(t===5){for(let y of gt){for(let p=0;p<5;p++)l(y*(34+p*16),222+Math.sin(p*.78)*35,5,56-p*7,37-p*3,108-p*17,(y>0?p%2:!(p%2))?gi:Kl);v([y*99,226,15],[y*102,195,16],3,vt),e.drum(y*102,182,16,12,19,vt,10,9,B),o(y*102,184,18,27,5,25,Fr,B);for(let[p,_]of[[29,195],[52,136],[26,116]])c([[p*y-13,_],[p*y,_+18],[p*y+13,_],[p*y,_-18]],78,6,Kl)}l(0,216,15,54,61,104,2499648),h(0,195,79,14,vt),o(0,218,66,92,8,15,s,B)}else if(t===6){for(let y of gt){for(let p=0;p<5;p++){let _=y*(29+12*p),M=185+10*p;c([[_-13,M-28],[_+13,M-28],[_+y*17,M+23]],70-p,13,p%2?Or:n,B),v([_,M-16,78-p],[_+y*9,M+10,78-p],2,9280689)}for(let p=0;p<4;p++)for(let _=0;_<2;_++){let M=y*(22+14*p),b=142-_*20+p*2;c([[M-11,b],[M+11,b],[M,b-24]],82-p-_*2,12,_%2?Or:n,B)}o(37*y,158,78,44,19,9,Mt),o(59*y,166,76,16,17,9,Mt),l(79*y,183,-9,23,104,88,a)}c([[-19,166],[19,166],[0,100]],91,26,10267322,B),c([[-7,158],[7,158],[0,112]],107,8,gi,B)}else{for(let y of gt){for(let p=0;p<4;p++){let _=y*(19+p*13);o(_,188+Math.sin(p*1.1)*11,75,14,8,5,s,B),o(y*(19+p*9),107+p*3,74,10,6,4,vt,B)}v([y*12,140,80],[y*13,174,80],3,s),v([y*50,188,76],[y*59,153,75],3,s),h(y*11,179,77,8,vt)}for(let[y,p,_]of[[-61,213,34],[-78,173,19],[-34,234,19]]){for(let M=0;M<6;M++){let b=ut*M/6;l(y+Math.cos(b)*_*.56,p+Math.sin(b)*_*.54,62+M,_,_*.84,_,M%2?gd:13382468)}l(y,p,89,_,_,21,7805234),h(y,p+2,104,_*.28,16738400)}h(0,192,83,12,gd)}})}function YM(e,t,i,r){let{b:n,step:a,panel:s,gem:o}=ca(e),l=(d,f,x=2.6)=>e.beam(d,f,x,r,5,B);function c(d,f){let x,v;d.forEach(([m,g,u,y],p)=>{let _=d[p-1]||d[p],M=d[p+1]||d[p],b=Math.atan2(M[1]-_[1],M[0]-_[0]),S=Math.sin(b)*y,E=Math.cos(b)*y,w=t?y:y*.45,T=[m,g,u+w],C=y?[[m-S,g+E,u],T,[m+S,g-E,u],[m,g,u-w]]:[T];x&&(e.loft(x,C,f,B),t||l(v,T,y?2.2:1.5)),x=C,v=T})}let h=t?15067629:16770743;a(0,165,54,132,98,37,i,B,14),a(0,116,59,96,35,37,h),a(0,100,59,69,13,32,h);for(let d of gt){let f=(x,v,m)=>s(x.map(([g,u])=>[d*g,u]),v,7,m,B);for(let x=0;x<3;x++){let v=d*(59-18*x),m=197+x*8;a(v,m,-55-x*8,46,39,45,t?1189965:Kl),n(v,m+8,-78-x*8,21,5,4,t?2442361:4793395)}if(l([d*64,172,-66],[0,141,-90],3),f([[4,146],[15,174],[67,186],[59,155],[33,143]],78,r),f([[10,150],[19,168],[60,178],[54,157],[31,148]],83,Mt),f([[10,143],[54,144],[51,126],[27,108]],77,i),l([13*d,140,82],[31*d,110,82]),l([11*d,182,77],[58*d,199,70]),l([27*d,187,76],[43*d,202,76],2),l([44*d,202,76],[52*d,202,76],2),o(d*54,191,76,4,r),o(49*d,136,83,5,r),t){let x=(...v)=>c(v.map(([m,g,u,y])=>[m*d,g,u,y]),r);x([36,199,48,10],[58,226,45,10],[89,232,37,9],[108,245,28,7],[112,262,18,4],[106,271,13,0]),x([56,225,45,7],[47,244,47,5],[52,260,47,0]),x([81,229,39,8],[72,250,32,6],[82,271,22,0]),x([100,239,30,5],[95,255,26,0]),f([[51,195],[85,201],[93,220],[62,214]],49,r),f([[61,199],[81,205],[87,215],[67,210]],54,i),l([d*8,174,86],[d*18,137,96])}else{for(let x=0;x<3;x++){let v=140+x*23;c([[d*53,v,62,10],[d*76,v+6,51,13],[d*(91+x*4),v+26,36,0]],x===1?gd:i)}o(d*73,101,49,12,r),o(d*73,101,53,8,15214383)}}if(t)a(0,147,79,19,70,21,h,B),a(0,124,89,51,33,38,h,B),a(0,134,108,31,15,17,Mt),n(-5,138,117,11,3,2,6648207),n(0,118,109,4,14,6,Mt),n(0,111,108,38,4,6,Mt),o(0,197,90,17,r),o(0,197,95,13,567551,Or);else{c([[-9,193,55,9],[-27,222,54,22],[-58,244,38,20],[-93,246,20,11],[-115,229,4,0]],i),c([[12,196,59,13],[48,219,38,21],[72,246,27,12],[75,266,15,0]],14695208),c([[0,200,62,12],[11,231,52,24],[-2,256,34,15],[-41,270,19,0]],i);for(let d=0;d<3;d++)l([-34-14*d,225+9*d,60-d*9],[-52-14*d,218+8*d,46-d*8],1.9),l([7,218+13*d,70-8*d],[-11,228+12*d,59-8*d],1.9);e.loft([[-12,173,77],[12,173,77],[20,136,78],[-20,136,78]],[[0,124,109]],r,B),n(0,112,79,27,7,8,vt,B),o(0,197,81,20,r),o(0,197,88,14,16745493)}}var hs={chief:[0,"深蓝制服、金肩章，银色的额发向一侧梳起。",2635610,1120300,5400718,2696503,16168322],officer:[1,"卷起衬衫袖口，黑背带之间垂着一枚金徽。",15590089,2828858,11836293,2169896,14525296],boss:[2,"金边墨镜、短须与敞开的酒红衬衫。",3679535,1775400,7222336,2958386,13865317],insider:[3,"齐耳黑发、金耳坠和一片绯红的高领。",2170673,1381670,4605013,1578280,16758670],double:[4,"一半金边墨镜，一半银色额发。",2564921,1250085,6501443,2892597,14389604]},p0=10362935,KM=13948638,JM=16771479,vd=2703457;function m0(e,t){let[,,i,r,n,a,s]=hs[t],{b:o,step:l,panel:c,gem:h,suit:d,hoop:f}=ca(e),x=t==="officer",v=t==="insider",m=t==="double",g=p=>t==="chief"||m&&p<0,u=p=>t==="boss"||m&&p>0,y=(p,_,M,b)=>e.beam(p,_,M,b,5,B);d({cloth:i,trim:n,lining:r,hand:s,accent:x?9859154:v?10188945:vt,shoes:Mt});for(let p of gt){let _=p*65,M=g(p)?hs.chief[4]:n,b=g(p)?vd:i,S=x?i:g(p)?gi:u(p)?p0:7607595;if(o(p*13,50,41,26,65,16,S),c([[p*5,70],[p*18,48],[p*42,80],[p*9,94]],53,8,g(p)||x?gi:S),!x){o(p*30,23,42,36,91,11,b),c([[p*13,11],[p*47,57],[p*30,82],[p*9,49]],52,8,M),e.beam([p*13,11,57],[p*45,55,57],2,g(p)?Or:v?7168628:10309972,4);for(let E=0;E<2;E++)o(p*21,5-E*16,50,6,6,5,g(p)?vt:7890544,B)}if(g(p)){l(_,73,0,41,12,52,vd);for(let E=0;E<3;E++)o(p*(49+10*E),79,4,5,5,47,vt,B);o(p*33,34,52,23,6,5,7637406),(p>0||m)&&(c([[p*21,53],[p*41,53],[p*39,39],[p*30,32],[p*22,39]],59,6,vt,B),h(p*31,45,64,6,JM)),o(p*29,-6,49,54,14,11,Mt),o(p*4,-6,56,11,12,7,vt,B),o(p*6,36,51,12,67,4,Mt);for(let E=0;E<2;E++)o(p*36,26,-35,4,82,6,vd)}u(p)&&(o(p*16,57,56,9,41,6,12399696),c([[0,47],[p*12,75],[p*10,85],[0,88]],59,6,s),p===1&&c([[21,32],[30,42],[44,34]],58,5,p0),o(p*28,31,-35,28,78,8,4793137)),x&&(o(p*35,32,48,13,108,9,2565169),o(p*34,13,54,16,10,4,8480333,B),o(p*35,12,56,10,4,4,Mt),o(p*33,30,-37,16,102,7,3746105),e.beam([p*42,74,-41],[0,6,-47],6,3221553,4),y([p*30,81,56],[0,21,66],2.2,Mt),e.joint(p<0?2:3,_,66,0,()=>{l(_,22,0,41,16,55,15919313),l(_,1,1,37,30,51,s),l(_,-14,1,34,15,41,s)})),v&&(l(p*60,65,-4,51,24,66,us),e.beam([p*39,70,58],[p*52,75,33],3.4,9785426),o(p*33,30,-35,6,92,9,us),e.beam([p*46,56,-40],[0,11,-43],3,5518664))}x&&(o(0,46,50,15,61,9,2565684),o(0,71,56,22,17,12,2696755),l(0,13,66,28,36,8,Mt),h(0,15,73,13,vt,gi),l(0,-7,0,105,15,102,Mt),o(0,-7,59,23,17,7,11176025,B)),v&&(l(0,80,0,99,23,82,8919090),e.beam([-36,58,62],[14,-15,60],2,8816796,4,B)),e.joint(1,0,97,0,()=>{l(0,153,3,139,117,113,s,0,12),l(0,102,15,103,19,85,s),l(0,190,-5,150,56,128,a),l(0,222,-14,119,28,96,a),l(0,143,-47,142,88,44,a);for(let p of gt){let _=p*69,M=g(p)&&m?hs.chief[6]:s;if(m&&o(p*31,147,57,62,89,10,M),o(_,143,5,18,26,31,M),o(_,142,22,13,12,8,12746860),o(p*63,174,28,24,46,66,a),o(p*55,169,56,14,27,19,a),o(p*29,145,65,21,23,6,Mt),o(p*30,141,68,13,10,5,x?3363419:6304066),o(p*25,149,71,7,7,4,gi,Qe),o(p*28,164,65,29,5,6,a),o(p*41,128,65,12,5,5,14846056),o(p*6,114,65,12,5,6,g(p)||v?10559802:8536884),(g(p)||v)&&(o(p*40,149,69,10,6,5,a),o(p*42,152,70,7,5,4,a),o(_,127,24,12,10,8,vt,B),h(_,116,29,7,vt)),g(p)&&(l(_,169,-8,25,85,87,3157056),o(p*64,167,44,13,52,18,8749972),o(p*55,174,55,12,32,22,KM),p<0))for(let b=0;b<6;b++){let S=-60+b*12;o(S,182+Math.sin(.4*b)*31,66,14,26,19,10920364),o(S,174+Math.sin(.4*b)*32,74,14,11,11,16314076),o(S,196+Math.sin(.4*b)*28,49,15,16,37,13618385)}if(u(p)){l(p*63,178,0,27,41,111,7762051),o(p*55,174,56,14,26,14,12235690),o(p*29,151,80,55,34,16,857123),o(p*29,147,88,47,24,5,3153199,Yt),o(p*29,167,87,57,4,5,vt,B),o(p*27,133,87,44,3,4,vt,B),o(p*57,151,87,4,31,4,12287825,B),o(p*68,152,46,7,7,81,vt,B);for(let b=0;b<3;b++)o(p*(40-b*6),155-b*3,92,7,4,4,11043965);for(let b=0;b<4;b++)o(p*(30-b*7),106-b*3,61,12,12,15,a);o(p*14,119,67,27,8,7,a),o(p*22,115,67,12,7,7,a),o(p*12,191,57,46,27,21,a),o(p*9,144,68,19,7,8,Mt)}v&&(l(p*70,148,0,26,111,129,a),o(p*65,106,13,36,24,112,a),o(p*60,151,63,21,81,18,a),o(p*52,125,68,8,41,11,4665412),o(p*77,162,54,7,94,26,p<0?12071241:3420227),f(p*60,121,78,9,2,vt,9))}if((t==="chief"||m)&&(l(-19,168,-72,80,73,53,a),l(-19,168,-99,62,51,16,4405063),o(-19,165,-106,70,6,9,vt,B),l(-13,227,-1,81,27,106,a),h(-16,165,-114,10,Or)),t==="boss"||m){let p=m?0:-2;for(let _=p;_<3;_++)l(_*23,216-_*4,21,31,28,82,a),o(_*23,206-_*4,64,26,8,9,5914181);if(o(0,154,86,18,5,8,vt,B),m)for(let _=0;_<5;_++)o(0,116+_*24,94,4,11,5,vt,B)}if(x){for(let p=0;p<7;p++){let _=-62+p*20,M=204+14*Math.sin(p*.96);l(_,M,39,27,63,62,a),o(_+4,M-23,70+p*.2,21,28,10,2828601),o(_-6,M+21,65,20,7,13,us),o(_,M-39,68,9,15,7,a)}l(-13,233,14,91,26,97,a),l(-29,244,28,61,21,69,2893104),o(39,195,63,28,6,7,6505290);for(let p of gt)for(let _=0;_<3;_++)l(p*(69+_*3),202-_*21,-8-_*10,21,25,75,a)}if(v){l(0,151,-48,164,114,63,a),l(0,99,-51,168,27,60,a),o(0,192,60,115,42,18,a);for(let p=0;p<6;p++)o(-49+p*19,176+Math.sin(p*1.6)*6,67,17,26,12,a);o(-39,199,69,10,30,9,9318472),o(-16,206,67,31,6,8,6175049),o(0,115,67,24,7,5,12262460),o(-78,162,-27,14,86,86,5709880)}})}function _d(e,t,i=0){if(e==="cipher")return Object.hasOwn(hs,t.roleKey)?t.roleKey:void 0;if(e==="avalon")return Yl[t.role]?.key}var ec=[...md.map((e,t)=>"guest"+t),...Object.keys(or),...Object.keys(hs),...ua.map((e,t)=>"mask"+t)],QM=new Set(ec),xd=new Map;function tc(e){if(!QM.has(e))return null;if(!xd.has(e)){let t=cs(e,i=>{or[e]?u0(i,e):e.startsWith("guest")?d0(i,Number(e.slice(5))):e.startsWith("mask")?f0(i,Number(e.slice(4))):m0(i,e)});xd.set(e,t)}return xd.get(e)}function g0(e){return or[e]?[.29,.102]:e==="mask2"?[-.65,.12]:e==="mask3"||e==="mask4"?[-.16,.09]:e==="mask8"||e==="mask9"?[-.31,.11]:e==="guest5"?[-.54,.12]:e==="double"?[.08,.14]:e==="chief"||e==="insider"?[.21,.12]:[.29,.145]}var Sr=["赤狐","墨猫","雪鸮","灰狼","白兔","夜鸦","棕熊","浣熊","白虎","雄狮"],v0=["新月","金狮","长喙","翠蝶","曜日","丑角","银鸮","蔷薇","霜鹿","朱羽"],lr=[...Sr,...v0],_o=e=>Number.isInteger(e)&&e>=0&&e<lr.length;function ui(e){let t=_o(e)?e:0,i=t>=Sr.length,r=i?t-Sr.length:t,n=i&&r>=8,a=n?r-8:r,s=n?2:i?4:5;return{i:t,masked:i,duo:n,index:r,name:lr[t],model:(i?"mask":"guest")+r,chapter:i?2:0,x:a%s*100,y:Math.floor(a/s)*(i?133.333333:100),photo:n?"cast-venice-duo.webp":i?"cast-venice.jpg":"guests.jpg"}}function ds(e,t){return!Number.isInteger(t)||t<0?-1:e===0&&t<Sr.length?t:e===2&&t<v0.length?Sr.length+t:-1}var Rt=Math.PI,Lt=2*Rt,wt=(e=0,t=0,i=0)=>new X(e,t,i),Gt=(e,t=0,i=1)=>Math.min(i,Math.max(t,e)),ht=(e,t,i)=>e+(t-e)*i;function Oe(e){return e=Gt(e),e*e*(3-2*e)}function ti(e){let t=e;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function kt(e,t){return new Ve(e).multiplyScalar(t)}var x0=new ho,e4=new Wm(1,0),yd=new Map,_0=wt(0,1,0);function y0(e,t){return yd.has(e)||yd.set(e,t()),yd.get(e)}var b0=new Ft,yo=wt(),t4=wt(),ic=new yr,Bn=new Ve,i4=new kr,ps=new po({vertexColors:!0,flatShading:!0,side:ci});ps.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vPatina;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPatina=position;`),e.fragmentShader=`varying vec3 vPatina;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 cells=floor(vPatina*12.0);
    float grain=fract(52.982*fract(dot(cells,vec3(.06711056,.00583715,.0281994))));
    vec3 grainCoarse=floor(vPatina*3.);
    float mottle=fract(50.12*fract(dot(grainCoarse,vec3(.01236,.074821,.036746))));
    diffuseColor.rgb*=.93+grain*.082+mottle*.066;
  `)};var wd=new hn({vertexColors:!0,side:ci});function Hn(e){if(!e.isMesh||e.material.map||e.material.isShaderMaterial)return;let t=e.material;(t===ps||t===wd)&&(e.material=t.clone(),e.material.onBeforeCompile=t.onBeforeCompile,t=e.material),e.userData.beamBlocker=!0,e.renderOrder=3,t.transparent=!0,t.blending=0,t.depthTest=t.depthWrite=t.forceSinglePass=!0}function rc(e,t,i,r=.84){let n=new yi({transparent:!0,depthTest:!1,depthWrite:!1,side:ci,uniforms:{power:{value:i},radii:{value:new ot(e,t)},fadeStart:{value:r},direct:{value:0}},vertexShader:`uniform vec2 radii;varying vec3 span;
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
    }`});n.forceSinglePass=!0;let a=new Ot(new Mr(2,1),n);return a.userData.harbour=!0,a.renderOrder=6,a.onBeforeRender=s=>{n.uniforms.direct.value=s.getRenderTarget()?0:1},a}function ft(e){let t=[[],[]],i=[[],[]];function r(f,x,v,m,g,u,y){t[f].push(x,v,m),i[f].push(g,u,y)}function n(f,x,v,m,g,u,y,p,_=0,M=!1){let b=+!!M,S=f.attributes.position,E=f.index,w=E?E.count:S.count;typeof _=="number"?ic.setFromAxisAngle(_0,_):_?.isQuaternion?ic.copy(_):ic.setFromEuler(i4.set(..._)),b0.compose(yo.set(x,v,m),ic,t4.set(g,u,y)),Bn.set(p);for(let T=0;T<w;T++)yo.fromBufferAttribute(S,E?E.getX(T):T).applyMatrix4(b0),r(b,yo.x,yo.y,yo.z,Bn.r,Bn.g,Bn.b)}function a(f,x,v=!1){Bn.set(x);for(let m=2;m<f.length;m++)for(let g of[f[0],f[m-1],f[m]])r(+v,...g,Bn.r,Bn.g,Bn.b)}function s(f,x,v,m,g,u,y,p=0,_=!1){n(x0,f,x+g*.5,v,m,g,u,y,p,_)}function o(f,x,v,m,g,u,y=12,p=m,_=!1,M=0){let b=p/m,S=y0("d"+y+"_"+b,()=>new od(b,1,1,y));n(S,f,x+g/2,v,m,g,m,u,M,_)}function l(f,x,v,m,g,u,y,p=0){n(e4,f,x,v,m,g,u,y,[.13+Math.sin(p*2)*.32,p,.14])}function c(f,x,v,m,g=!1,u=!1){let y=wt(...f),p=wt(...x),_=p.clone().sub(y),M=_.length();if(M<1e-4)return;let b=y.lerp(p,.5),S=new yr().setFromUnitVectors(_0,_.normalize()),E=u?x0:y0("beam",()=>new od(1,1,1,6));n(E,b.x,b.y,b.z,v,M,v,m,S,g)}function h(f,x,v,m,g,u,y,p,_,M=0){let b=Math.sin(M),S=Math.cos(M);function E(C,R,A){return[[-C,-R],[C,-R],[C,R],[-C,R]].map(([L,P])=>[f+.5*(L*S+P*b),A,v+.5*(P*S-L*b)])}let w=E(m,u,x),T=E(y,p,x+g);for(let C=0;C<4;C++){let R=(C+1)%4;a([w[R],w[C],T[C],T[R]],_)}a(T.slice().reverse(),_)}function d(f=!0){for(let x=0;x<2;x++){if(!t[x].length)continue;let v=new ei;v.setAttribute("position",new Vt(t[x],3)),v.setAttribute("color",new Vt(i[x],3)),v.computeVertexNormals();let m=new Ot(v,x?wd:ps);m.castShadow=f&&x===0,m.receiveShadow=x===0,e.add(m),t[x].length=i[x].length=0}}return{block:s,drum:o,beam:c,roof:h,stone:l,tri:a,geom:n,flush:d}}function et(e,t=0,i=0,r=0){let n=new Ya;return e.add(n),n.position.set(t,i,r),n}var bd=new Map;function nc(e,t,i=1,r=!1){let n=ui(t).model,a=et(e),s=et(a),o=.00558;if(!bd.has(n)){let x=Array.from({length:6},()=>({p:[],colors:[],origin:null}));for(let v of tc(n).faces){if(v.center[1]<-78)continue;let m=v.bone?.[3]||(v.center[1]<-36?v.center[0]<0?4:5:0),g=x[m];g.origin||(g.origin=v.bone?.slice(0,3)||(m>=4?[m===4?-23:23,-27,0]:[0,0,0]));let u=new Ve().setRGB(...v.rgb.map(y=>y/255),li).multiplyScalar(1.2);for(let y=2;y<v.vertices.length;y++)for(let p of[v.vertices[0],v.vertices[y-1],v.vertices[y]])g.p.push(...p.map((_,M)=>(_-g.origin[M])*o)),g.colors.push(u.r,u.g,u.b)}bd.set(n,x.map(v=>{let m=new ei;return m.setAttribute("position",new Vt(v.p,3)),m.setAttribute("color",new Vt(v.colors,3)),m.computeVertexNormals(),m.userData.player=!0,{g:m,origin:(v.origin||[0,0,0]).map(g=>g*o)}}))}let l=ps.clone(),c={value:1},h={value:r?1:0},d=new Ct(0,1,0,0);l.userData.keyLight=d,l.onBeforeCompile=x=>{ps.onBeforeCompile(x),x.uniforms.matte=c,x.uniforms.harbourRim=h,x.uniforms.pawnLight={value:d},x.fragmentShader=`uniform vec4 pawnLight; uniform float harbourRim;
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
      #include <dithering_fragment>`)};let f=bd.get(n).map(({g:x,origin:v})=>{let m=new Ot(x,l);return m.position.set(...v),m.position.y+=.432,m.castShadow=m.receiveShadow=!0,s.add(m),m});return a.scale.setScalar(i),l.userData.matte=c,{root:a,body:s,fade:x=>{c.value=x},head:f[1],left:f[2],right:f[3],footA:f[4],footB:f[5]}}function Sd(e=!1){let t=new Uint8Array(65536),i=e?[[0,1],[.48,.84],[.86,.26],[1,0]]:[[0,1],[.13,.76],[.38,.21],[.74,.043],[1,0]];for(let n=0;n<128;n++)for(let a=0;a<128;a++){let s=Math.min(1,Math.hypot(a-63.5,n-63.5)/64),o=(a+128*n)*4,l=Math.max(1,i.findIndex(d=>d[0]>=s)),c=i[l-1],h=i[l];t[o]=t[o+1]=t[o+2]=255,t[o+3]=Math.round(255*ht(c[1],h[1],(s-c[0])/(h[0]-c[0])))}let r=new Hm(t,128,128);return r.magFilter=r.minFilter=sr,r.needsUpdate=!0,r}var fs,Md,M0=new Mr;function qt(e,t,i,r,n,a,s=.6){fs||(fs=Sd());let o=new Bm(new ad({map:fs,color:a,transparent:!0,blending:Dr,depthWrite:!1,opacity:s,fog:!1}));return o.position.set(t,i,r),o.scale.set(n,n,1),e.add(o),o}function ii(e,t,i,r,n,a,s,o=.54,l=!1){fs||(fs=Sd()),Md||(Md=Sd(!0));let c=new hn({map:l?Md:fs,color:s,transparent:!0,blending:l?Pr:Dr,depthWrite:!1,opacity:o}),h=new Ot(M0,c);return h.rotation.x=-Rt/2,h.scale.set(n,a,1),h.position.set(t,i,r),e.add(h),h}function Vn(e,t,i,r,n,a=.6,s=16761968,o=!0,l=!1){let c=a;o&&(t.drum(i,r,n,.18*c,.18*c,3747640,6,.13*c),t.drum(i,r+.16*c,n,.064*c,1.16*c,4665913,6),r+=c*1.27),t.block(i,r,n,c*.3,.09*c,c*.3,4992032),t.block(i,r+.09*c,n,c*.22,.36*c,c*.22,s,0,!0);for(let d of[-1,1])t.block(i+.12*c*d,r+.04*c,n+.09*c,.025*c,.41*c,.03*c,6829354);return t.roof(i,r+.45*c,n,.39*c,.18*c,.39*c,.09*c,.09*c,11037490),t.drum(i,r+.59*c,n,.031*c,.09*c,16760158,6),qt(e,i,r+(l?.27:.24)*c,n+(l?0:.14*c),2.3*c,s,.84)}function ms(e,t,i,r,n=-.63,a=-11,s=!1,o=!1){let l=o,c=l?125:70,h=new Mr(110,c,8,14);h.rotateX(-Rt*.5);let d={time:{value:0},storm:{value:s?1:0},deep:{value:l?1:0},poolMoon:{value:new Ct},flash:{value:0},dark:{value:new Ve(t)},foam:{value:new Ve(i)},spec:{value:new Ve(r)}},f=new yi({transparent:!0,depthWrite:!0,uniforms:d,vertexShader:`
    varying vec3 pt;
    void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}
  `,fragmentShader:`
    varying vec3 pt;uniform float time,storm,flash,deep;uniform vec3 dark,foam,spec;
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    ${a0}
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
  `}),x=new Ot(h,f);return x.position.set(0,n,l?-4.2:a+35),x.renderOrder=-1,e.add(x),(v,m=0,g=null)=>{d.time.value=v,d.flash.value=m;let u=l&&g?n0(g.eye,g.w,g.h,g.header,n,g.shot):null;d.poolMoon.value.set(u?.x||0,u?.z||0,u?.r||1,u?.energy||0)}}function bo(e,t,i,r,n,a=.9,s=.42,o=1){let l=new Mr(a,s,9,3);l.translate(a*.5,-s*.5,0);let c=new Ot(l,new po({color:n,side:ci}));e.add(c),c.position.set(t,i,r),c.scale.x=o;let h=l.attributes.position,d=h.array.slice();return f=>{for(let x=0;x<h.count;x++){let v=d[x*3],m=v/a;h.setY(x,d[x*3+1]+m*.063*Math.sin(4*m+f*1.85)),h.setZ(x,.128*m*Math.cos(6*m+f*2.32+v+r))}h.needsUpdate=!0}}function gs(e,t,i,r,n,a,s,o,l=15){for(let c=0;c<l;c++){let h=c*Rt/l,d=(c+1)*Rt/l,f=(g,u,y)=>[t+Math.cos(g)*u,i+Math.sin(g)*u,r+y*s/2],x=f(d,n+a,1),v=f(h,n+a,1),m=kt(o,.84+c*17%5*.047);e.tri([f(h,n,1),v,x,f(d,n,1)],m),e.tri([f(h,n,-1),f(h,n,1),f(d,n,1),f(d,n,-1)],m),e.tri([v,f(h,n+a,-1),f(d,n+a,-1),x],m)}}function vs(e){e.traverse(t=>{!t.isMesh&&!t.isSprite&&!t.isLineSegments||(!t.isSprite&&t.geometry!==M0&&!t.geometry.userData.player&&t.geometry.dispose(),t.material!==ps&&t.material!==wd&&t.material.dispose())}),e.removeFromParent()}function Td(){let e=null;return function(i,r,n,a,s,o){if(r&&n){(!e||e.target!==n||e.exit!=null)&&(e={target:n,start:i,power:0});let l=i-e.start,c=s?1.92:3.03,h=s?.11:.34,d=a?1:Oe((l-h)/.47),f=a?1:Oe((l-h*.45)/.38)*(1-Oe((l-c)/.73));e.power=f,e.front=d,e.height=o}else e&&(e.exit==null&&(e.exit=i,e.strength=e.power),e.power=e.strength*(1-Oe((i-e.exit)/.31)),e.power<.001&&(e=null));return!e||e.power<=0?null:{point:e.target,power:e.power,front:e.front,fixed:s,height:e.height}}}var S0=`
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
`;function r4(e,t,i,r){let n=t.point.clone().project(e),a=t.point.clone().add(wt(0,t.height||2.15,0)).project(e),s=(n.x+1)*i/2,o=(1-n.y)*r/2,l=(a.x-n.x)*i*.5,c=Math.max(8,(a.y-n.y)*r*.5),h=Math.max(6,c*.54),d=t.fixed?Math.max(0,o-h*3.8):0,f=d+(o-d)*t.front;return{x:s,y:o,r:h,origin:d,height:f,topX:s+l*(o-d)/c,frontX:s+l*(o-f)/c,midX:s+l*.5,midY:o-c*.5}}function w0(e,t,i,r,n,a){if(!i?.power)return;let{x:s,y:o,r:l,origin:c,height:h,topX:d,frontX:f,midX:x,midY:v}=r4(t,i,r,n),m=i.power;e.save(),e.setTransform(1,0,0,1,0,0),e.scale(1,1.22);let g=e.createRadialGradient(x,v/1.22,l*.31,x,v/1.22,l*1.43);g.addColorStop(0,"rgba(20,22,37,0)"),g.addColorStop(.5,"rgba(20,22,37,.09)"),g.addColorStop(1,"rgba(3,8,24,.69)"),e.globalAlpha=m,e.fillStyle=g,e.fillRect(0,0,r,n/1.22),e.setTransform(1,0,0,1,0,0),a?.();let u=e.createLinearGradient(0,c,0,Math.max(c+1,h));u.addColorStop(0,i.fixed?"rgba(255,242,201,0)":"rgba(255,242,201,.43)"),i.fixed&&u.addColorStop(.42,"rgba(255,242,201,.17)"),u.addColorStop(1,"rgba(255,224,159,.024)"),e.globalAlpha=m,e.fillStyle=u,e.beginPath();let y=(.17+.73*i.front)*l;e.moveTo(d-.17*l,c),e.lineTo(d+.17*l,c),e.lineTo(f+y,h),e.lineTo(f-y,h),e.closePath(),e.fill(),e.globalAlpha=m*(i.fixed?1:i.front),e.beginPath(),e.ellipse(s,o,l,.31*l,0,0,2*Math.PI),e.fillStyle="rgba(255,221,142,.31)",e.fill(),e.restore()}function T0(e){let t=new Hl(2,2,ln),i=new cn(2,2,{depthTexture:t,depthBuffer:!0});i.texture.colorSpace=li;let r=new as,n=new zn(-1,1,1,-1,0,1),a={shaft:{value:new Ct},worldFromClip:{value:new Ft},fixedSpot:{value:0},groundY:{value:0},depthTerms:{value:new Ct},tex:{value:i.texture},depth:{value:t},metre:{value:new ot(.05,.05)},flash:{value:0},shade:{value:0},phase:{value:0},focusAmount:{value:0},sun:{value:new ot(.78,.9)}},s=new yi({depthWrite:!1,depthTest:!1,uniforms:a,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tex,depth;uniform vec4 depthTerms;varying vec2 v;uniform vec2 metre,sun;uniform float shade,phase,focusAmount,flash;
    ${S0}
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
    }`}),o=new Ot(new Mr(2,2),s);o.frustumCulled=!1,r.add(o);function l(c,h,d,f,x,v,m=0){a.flash.value=m,a.focusAmount.value=v||0,x?(a.fixedSpot.value=x.fixed?1:0,a.groundY.value=x.point.y,a.worldFromClip.value.multiplyMatrices(h.matrixWorld,h.projectionMatrixInverse),a.shaft.value.set(x.point.x,x.point.z,x.power,x.front)):a.shaft.value.set(0,0,0,0);let g=e.domElement;(g.width!==i.width||g.height!==i.height)&&i.setSize(g.width,g.height);let u=h.projectionMatrix.elements;a.depthTerms.value.set(u[10],u[14],u[11],u[15]),a.metre.value.set(h.zoom/(h.right-h.left),h.zoom/(h.top-h.bottom)),a.shade.value=d,a.phase.value=f,a.sun.value.set(d===0?.26:.65,.86),e.setRenderTarget(i),e.render(c,h),e.setRenderTarget(null),e.render(r,n)}return l.dispose=()=>{i.dispose(),s.dispose(),o.geometry.dispose()},l}var fn=e=>Math.max(0,Math.min(1,e)),Ed=Uint8Array.from({length:1025},(e,t)=>Math.round(255*Math.pow(t/1024,1/2.23))),n4=Uint8Array.of(0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21);function a4(e){let{userData:t,opacity:i}=e.material;if(t.atlasFade)return Math.round(64*fn(i));let r=t.matte?.value;if(r<1){for(let n=e;n;n=n.parent)if(n.userData.traveller)return Math.round(64*fn(r))}return 64}function Ad(e,t,i){return 255<<24|Ed[Math.floor(1024*fn(i))]<<16|Ed[Math.floor(1024*fn(t))]<<8|Ed[Math.floor(1024*fn(e))]}var s4=[["#232542","#ce8a74","#234655"],["#071d36","#24696e","#052e42"],["#050b1c","#15304f","#193955"]];function E0(e){let t=e.getContext("2d",{alpha:!1,willReadFrequently:!0}),i,r,n,a,s,o,l,c,h,d=new Ft,f=new Ft,x=new fo,v=new mt,m=new X,g=new X,u=new X,y=1,p,_,M={domElement:e,shadowMap:{},setClearColor(){},setPixelRatio(I){y=I},setSize(I,z){let V=Math.min(y,847/Math.max(I,z),Math.sqrt(34e4/(I*z)));i=Math.max(1,Math.round(I*V)),r=Math.max(1,Math.round(z*V)),e.width!==i&&(e.width=i),e.height!==r&&(e.height=r),n=new Float32Array(i*r),o=new Uint8Array(i*r),p=null}},b=new Float32Array(9),S=[];function E(I,z,V,$=64){let K=I[0],xe=I[1],ue=I[3],W=I[4],Q=I[6],se=I[7],pe=Math.max(0,Math.ceil(Math.min(K,ue,Q))),Z=Math.min(i-1,Math.floor(Math.max(K,ue,Q))),ee=Math.max(0,Math.ceil(Math.min(xe,W,se))),ie=Math.min(r-1,Math.floor(Math.max(xe,W,se)));if(pe>Z||ee>ie)return;let N=ue-K,me=W-xe,Ee=Q-K,Ge=se-xe,he=N*Ge-me*Ee;if(Math.abs(he)<.005)return;let Pe=Ge/he,we=-Ee/he,ve=-me/he,nt=N/he,Ce=I[2],it=I[5]-Ce,H=I[8]-Ce;for(let D=ee;D<=ie;D++){let q=(pe-K)*Pe+(D-xe)*we,ne=(pe-K)*ve+(D-xe)*nt,ce=D*i+pe;if($===64){for(let re=pe;re<=Z;re++,q+=Pe,ne+=ve,ce++){if(q<-2e-4||ne<-2e-4||q+ne>1.0002)continue;let Re=Ce+q*it+ne*H;Re>n[ce]||Re<-1||(n[ce]=Re,a[ce]=z,o[ce]=V)}continue}for(let re=pe;re<=Z;re++,q+=Pe,ne+=ve,ce++){if(n4[(D&7)*8+(re&7)]>=$||q<-2e-4||ne<-2e-4||q+ne>1.0002)continue;let Re=Ce+q*it+ne*H;Re>n[ce]||Re<-1||(n[ce]=Re,a[ce]=z,o[ce]=V)}}}function w(I,z){let V=I.material,$=I.geometry,K=V.uniforms;if(!V.visible||V.opacity===0||I.isSprite||K?.slope||K?.power||V.map||I.frustumCulled&&!x.intersectsObject(I))return;let xe=K?.foam;xe&&(l=K?.poolMoon?.value,c=K.solar?.value);let ue=$.attributes.position.array,W=$.attributes.normal?.array,Q=$.attributes.color?.array,se=I.userData.beamBlocker||$.userData.player;if(!Q&&!xe&&!(se&&V.color))return;let pe=xe?64:a4(I);if(!pe)return;let Z=v.getNormalMatrix(I.matrixWorld).elements,ee=f.multiplyMatrices(d,I.matrixWorld).elements,ie=$.index?.array,N=Math.min($.drawRange.count,ie?ie.length:ue.length/3),me=V.isMeshBasicMaterial;for(let Ee=0;Ee<N;Ee+=3){let Ge=ie?ie[Ee]*3:Ee*3,he=!0;for(let je=0;je<3;je++){let ye=ie?ie[Ee+je]*3:Ge+je*3,Me=ue[ye],ke=ue[ye+1],He=ue[ye+2],Le=Me*ee[3]+ke*ee[7]+He*ee[11]+ee[15];if(Le<.015){he=!1;break}b[je*3]=(1+(ee[0]*Me+ee[4]*ke+ee[8]*He+ee[12])/Le)*i*.5,b[je*3+1]=(1-(ee[1]*Me+ee[5]*ke+ee[9]*He+ee[13])/Le)*r*.5,b[je*3+2]=(ee[2]*Me+ee[6]*ke+ee[10]*He+ee[14])/Le}if(!he)continue;if(xe){E(b,z===0?4285026585:z===1?4283646227:4282855964,1);continue}if(b[0]<0&&b[3]<0&&b[6]<0||b[0]>i&&b[3]>i&&b[6]>i)continue;let Pe=W[Ge],we=W[Ge+1],ve=W[Ge+2],nt=Pe*Z[0]+we*Z[3]+ve*Z[6],Ce=Pe*Z[1]+we*Z[4]+ve*Z[7],it=Pe*Z[2]+we*Z[5]+ve*Z[8],H=h,D=me?1:.485+.49*Math.max(0,(H?H.x*nt+H.y*Ce+H.z*it:-.55*nt+.77*Ce+.31*it)/Math.max(1e-4,Math.hypot(nt,Ce,it))),q=V.color,ne=Q?Q[Ge]:q.r,ce=Q?Q[Ge+1]:q.g,re=Q?Q[Ge+2]:q.b,Re=V.userData?.keyLight,_e=Re?.w?Re.w*Math.max(0,(Re.x*nt+Re.y*Ce+Re.z*it)/Math.max(1e-4,Math.hypot(nt,Ce,it))):0,$e=Re?.w?.026*Re.w*(1-fn((ne+ce+re)*.88)):0;E(b,Ad(ne*D+.01+_e*(.084+ne*.53)+$e,ce*D+.012+_e*(.058+ce*.37)+$e*.695,re*D+.026+_e*(.026+re*.16)+$e*.31),se?2:0,pe)}}function T(I,z,V,$){let K=$.color.getHex(),xe=fn($.opacity*.72),ue=1-(K>>16)/255,W=1-(K>>8&255)/255,Q=1-(K&255)/255,se=Math.max(0,Math.floor(I-V)),pe=Math.min(i,Math.ceil(I+V)),Z=V*.54,ee=Math.min(r,Math.ceil(z+Z));for(let ie=Math.max(0,Math.floor(z-Z));ie<ee;ie++){let N=(ie+.5-z)/Z;for(let me=se,Ee=ie*i+me;me<pe;me++,Ee++){if(o[Ee]!==1)continue;let Ge=(me+.5-I)/V,he=Math.sqrt(Ge*Ge+N*N);if(he>=1)continue;let Pe=xe*(he<.34?1-2*he/(3*.34):(1-he)/(3*.66)),we=a[Ee];a[Ee]=4278190080|Math.round((we&255)*(1-ue*Pe))|Math.round((we>>8&255)*(1-W*Pe))<<8|Math.round((we>>16&255)*(1-Q*Pe))<<16}}}function C(I,z){if(!I.isSprite&&!I.material?.map||(I.getWorldPosition(u),g.copy(u).project(z),Math.abs(g.x)>1.05||Math.abs(g.y)>1.05||g.z>1||g.z<-1))return;let V=(g.x+1)*i/2,$=(1-g.y)*r/2,K=I.material.opacity;if(K<.016)return;let xe=Math.floor($)*i+Math.floor(V);if(I.isSprite&&g.z>n[xe]+.009&&!(I.userData.gateLamp&&o[xe]===2))return;let ue=u.clone().add(m).project(z),Q=Math.hypot(ue.x-g.x,(ue.y-g.y)*r/i)*i*.5*I.scale.x*.5;if(Q<.3||Q>i)return;if(I.userData.waterShadow)return T(V,$,Q,I.material);let se=I.material.blending===Dr,pe="#"+I.material.color.getHexString();t.save(),t.translate(V,$);let Z=I.userData.deckClip;if(Z){let ie=g.set(1,0,0).applyMatrix4(I.matrixWorld).project(z),N=(ie.x+1)*i/2-V,me=(1-ie.y)*r/2-$,Ee=g.set(0,1,0).applyMatrix4(I.matrixWorld).project(z),Ge=(Ee.x+1)*i/2-V,he=(1-Ee.y)*r/2-$;if(Math.abs(N*he-me*Ge)<.1){t.restore();return}t.transform(N/(2*Q),me/(2*Q),Ge/(2*Q),he/(2*Q),0,0),t.beginPath(),t.rect(Z.left*2*Q,Z.low*2*Q,(Z.right-Z.left)*2*Q,(Z.high-Z.low)*2*Q),t.clip()}else t.scale(1,I.isSprite?1:.54);t.globalCompositeOperation=se?"lighter":"multiply",t.globalAlpha=fn(K*(se?.38:.72));let ee=t.createRadialGradient(0,0,0,0,0,Q);ee.addColorStop(0,pe),ee.addColorStop(.34,pe+"55"),ee.addColorStop(1,pe+"00"),t.fillStyle=ee,t.fillRect(-Q,-Q,Q*2,Q*2),t.restore()}function R(I,z,V=!1){let $=(ie,N)=>{let me=g.set(ie,-.54,N).applyMatrix4(d);return{x:(me.x+1)*i/2,y:(1-me.y)*r/2}};if(!z||z.w<.03)return;let K=$(z.x,z.y),xe=$(z.x+z.z,z.y),ue=$(z.x,z.y+z.z/.81),W=xe.x-K.x,Q=xe.y-K.y,se=ue.x-K.x,pe=ue.y-K.y,Z=W*pe-Q*se;if(Math.abs(Z)<1)return;let ee=Math.ceil(Math.max(Math.hypot(W,Q),Math.hypot(se,pe))*1.5);for(let ie=Math.max(0,Math.floor(K.y-ee));ie<Math.min(r,K.y+ee);ie++){let N=.093*Math.sin(ie*.65+1.65*I);for(let me=Math.max(0,Math.floor(K.x-ee));me<Math.min(i,K.x+ee);me++){let Ee=ie*i+me;if(o[Ee]!==1)continue;let Ge=me-K.x,he=ie-K.y,Pe=(Ge*pe-he*se)/Z+N,we=(he*W-Ge*Q)/Z;if(Pe*Pe+we*we<1){let ve=(.59+.32*Math.sin(ie*1.75+I))*z.w;a[Ee]=V?Ad(ve,ve*.92,ve*.72):Ad(ve*(.37+N-we*.092),ve*(.62+.81*N),ve*(.57+.53*N))}}}}function A(I){if(!I.isLineSegments||!I.material.opacity)return;let z=I.geometry.attributes.position,V=f.multiplyMatrices(d,I.matrixWorld).elements,$=z.count<200;t.save(),t.globalAlpha=I.material.opacity*($?.86:.41),t.strokeStyle=$?"#deebff":"#85aadb",t.lineWidth=$?1.42:.84,t.beginPath();for(let K=0;K<z.count;K+=$?2:4){let xe=ue=>{let W=z.getX(ue),Q=z.getY(ue),se=z.getZ(ue),pe=W*V[3]+Q*V[7]+se*V[11]+V[15];if(pe<=0)return!1;let Z=(1+(V[0]*W+V[4]*Q+V[8]*se+V[12])/pe)*i*.5,ee=(1-(V[1]*W+V[5]*Q+V[9]*se+V[13])/pe)*r*.5;if(ue===K){if(Z<0||ee<0||Z>=i||ee>=r||(W*V[2]+Q*V[6]+se*V[10]+V[14])/pe>n[Math.floor(ee)*i+Math.floor(Z)])return!1;t.moveTo(Z,ee)}else t.lineTo(Z,ee);return!0};xe(K)&&xe(K+1)}t.stroke(),t.restore()}function L(I){if(!I.userData.harbour)return;let{radii:z,power:V,fadeStart:$}=I.material.uniforms;if(V.value<.001)return;let K=(Ee,Ge)=>{let he=g.set(0,Ee,0).applyMatrix4(I.matrixWorld),Pe=he.clone().applyMatrix4(d),we=he.addScaledVector(m,Ge).applyMatrix4(d);return{x:(1+Pe.x)*i*.5,y:(1-Pe.y)*r*.5,r:Math.max(1,Math.abs(we.x-Pe.x)*i*.5)}},xe=g.setFromMatrixColumn(I.matrixWorld,0).length(),ue=K(.5,z.value.x*xe),W=K(-.5,z.value.y*xe),Q=W.x-ue.x,se=W.y-ue.y,pe=Math.hypot(Q,se);if(pe<2)return;let Z=-se/pe,ee=Q/pe,ie=8,N=t.createLinearGradient(ue.x,ue.y,W.x,W.y),me=$.value;for(let Ee of[0,.25,.5,.75,me,(me+1)*.5,1]){let Ge=V.value*(.44+.56*(1-Ee)*(1-Ee))*(Ee<=me?1:Ee===1?0:.5);N.addColorStop(Ee,"rgba(255,222,160,"+(1-Math.pow(1-fn(Ge),1/ie))+")")}t.save(),t.globalAlpha=1,t.globalCompositeOperation="source-over",t.fillStyle=N;for(let Ee=0;Ee<ie;Ee++){let Ge=.5+.5*((Ee+.5)/ie),he=Z*Ge,Pe=ee*Ge;t.beginPath(),t.moveTo(ue.x+he*ue.r,ue.y+Pe*ue.r),t.lineTo(W.x+he*W.r,W.y+Pe*W.r),t.lineTo(W.x-he*W.r,W.y-Pe*W.r),t.lineTo(ue.x-he*ue.r,ue.y-Pe*ue.r),t.closePath(),t.fill()}t.restore()}function P(){let I=o.indexOf(2);if(!(I<0)){for(t.beginPath(),t.rect(0,0,i,r);I>=0;){let z=Math.floor(I/i),V=I+1;for(;V<(z+1)*i&&o[V]===2;)V++;t.rect(V-z*i,z,I-V,1),I=o.indexOf(2,V)}t.clip()}}function U(I,z,V,$,K,xe,ue=0){if(!p||_!==V){let W=t.createLinearGradient(0,0,0,r);s4[V].forEach((Q,se)=>W.addColorStop(se*.445,Q)),t.fillStyle=W,t.fillRect(0,0,i,r),s=t.getImageData(0,0,i,r),a=new Uint32Array(s.data.buffer),p=a.slice(),_=V}a.set(p),n.fill(2),o.fill(0),I.updateMatrixWorld(!0),c=l=null,h=I.getObjectByProperty("isDirectionalLight",!0)?.position.clone().normalize(),d.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),x.setFromProjectionMatrix(d),m.setFromMatrixColumn(z.matrixWorld,0).normalize(),S.length=0,I.traverseVisible(W=>{W.userData.waterShadow?S.push(W):W.isMesh&&w(W,V)});for(let W=1;W<r;W+=2){let Q=1.7*$+W*.411;for(let se=Math.abs(Math.floor(Math.sin(Q)*34));se<i;se+=61){let pe=W*i+se;o[pe]===1&&(a[pe]=4287788368),o[pe+1]===1&&(a[pe+1]=4287788368)}}V===1&&R($,l),c&&R($,c,!0);for(let W of S)C(W,z);t.putImageData(s,0,0),t.save(),P(),I.traverseVisible(W=>{(W.isMesh||W.isSprite)&&!W.userData.waterShadow&&C(W,z)}),V===2&&(I.traverseVisible(A),ue>0&&(t.fillStyle="rgba(115,167,245,"+ue*.29+")",t.fillRect(0,0,i,r))),t.restore(),(V===2||c)&&I.traverseVisible(L),w0(t,z,K,i,r,P)}function O(...I){t.save();try{t.setTransform(1,0,0,1,0,0),U(...I)}finally{t.restore()}}return[M,O]}function ha(e,t=""){if(!e?.seats||e.phase==="settlement")return[];let i=e.seats,r=e.duel,n=[];for(let a=0;a<i.length;a++){let s=i[a];if(s.out||!s.id)continue;let o=r?.from===s.id,l=o?r.to:s.markId;if(!l||l===s.id)continue;let c=i.findIndex(x=>x.id===l&&!x.out);if(c<0)continue;let h=t===s.id,d=t===l,f=o?ac(a+1,c+1):a+1+" 号指向 "+(c+1)+" 号";n.push({from:a+1,to:c+1,live:o,mine:h,incoming:d,label:f,priority:o?0:h?1:d?2:s.id===e.actorId?3:4})}return n.sort((a,s)=>a.priority-s.priority||a.from-s.from)}var Mo=e=>"向 "+e+" 号开枪",ac=(e,t)=>e+" 号"+Mo(t);function A0(e,t,i,r){if(!["take","aim","fire"].includes(i)||!e?.seats)return null;let n=e.seats.findIndex(h=>h.id===t&&!h.out)+1,a=e.seats.findIndex(h=>h.id===r&&!h.out)+1;if(!n||!a||n===a)return null;let s=ha(e,t).find(h=>h.mine)?.to||0,o=s===a,l=i==="fire",c=l?"开枪":i==="take"?"拿牌并指向":o?"保持指向":"改指";return{from:n,to:a,before:s,verb:c,caption:l?"开枪目标":i==="take"?"即将指向":o?"保持原指向":"即将改指",confirm:l?Mo(a):c+" "+a+" 号",text:n+" 号 → "+a+" 号"}}function sc(e){return!Array.isArray(e)||e.length!==3||!e.every(t=>["loyal","crooked","chief","boss"].includes(t))?"":e.includes("boss")?e.includes("chief")?"":"blocked":e.includes("chief")||e.filter(t=>t==="loyal").length>=2?"clear":"blocked"}var C0=["avalon","undercover","cipher"];function o4(e,t){let i=t?3.78:5.25,r=t?3.38:5.84,n=t?2.34:3.46,a=[{x:-i,z:-2.39},{x:i,z:-2.42}],s=(h,d)=>[{x:-h,z:d+.05},{x:h,z:d+.17}],o=(h,d,f=.4)=>[{x:-h,z:d+.08},{x:0,z:d+f},{x:h,z:d+.05}],l=t?8.13:7.39;return{5:[...o(r*.83,1.86,1.26),...s(n,l-.45)],6:[...a,...s(r*.81,2.39),...s(n,l-.48)],7:[...a,...o(r,2.52,-1.21),...s(n,l-.34)],8:[...a,...o(r,1.44,.49),...o(r*.82,l-.42,.58)],9:[...a,...s(n,1.02),...o(r,4.15,.13),...s(n,l)],10:[...a,...o(r,1.25,.39),...s(t?1.78:2.93,4.39),...o(r,l,.33)]}[e]}function l4(e,t,i){let r=Math.ceil(e/2),n=e-r;return Array.from({length:e},(a,s)=>{let o=s<r?-1:1,l=s<r?s:e-1-s,c=o<0?r:n,h=c===1?3:c===2?[-.04,5.22][l]:c===3?[-.87,2.94,6.63][l]:[-1.66,1.29,4.35,7.28][l];return{x:o*((t?i===1?2.36:2.85:i===1?3.64:4.63)+(i===1?l%2?.28:-.25:-.24*Math.sin(l*2.12))),z:h*(t?1.128:1.037),side:o}})}function R0(e,t,i){return e===0?o4(t,i):l4(t,i,e)}function L0(e,t){let i=e>=4?t?1.24:1.57:t?1.5:1.65;return Array.from({length:e},(r,n)=>{let a=n-(e-1)*.5;return{x:a*i,z:-2.55+Math.abs(a)*(e>=4?.21:.12)}})}var I0=(e,t)=>(e.z<0?2:1)*e.x-(t.z<0?2:1)*t.x,Cd=e=>e<0?.165+Math.min(3.4,-e)*.074:.154,P0=(e,t,i)=>i?t>8?.89:.965:e===0?1.12:1.019;function D0(e,t){let i=t<670,r=e/t<.815;return e/t>=.815&&e/t<1.22?Math.min(e/18,t/19.85):Math.min(e/(r?10.15:19.8),t/(r?i?25.3:23.35:i?21.3:20.1))}function oc(e,t=""){let i=e.game,r=e.settings.gameType,n=C0.indexOf(r),a=i?e.players.length:e.capacity,s=b=>b?e.players.findIndex(S=>S.id===b):-1,o=i?.phase||"waiting",l=b=>i?.seats?.[b],c=o==="speech"||o==="speaking"||o==="discussion",h=c?(i.spokenNumbers||i.speechNumbers||[]).map(b=>b-1):[],d=n===0&&["speech","vote","vote_result","mission","mission_result"].includes(o)?(i.selectedIds||[]).map(s).filter(b=>b>=0):[],f=o==="round_result"||o==="settlement",v=(n===1&&i?i.eliminated||[]:[]).filter(b=>b.alignment==="undercover").map(b=>s(b.playerId)),m=i?c?s(i.currentSpeakerId):n===2&&o!=="brief"?s(i.keeperId||i.actorId):n===0&&o==="select"?s(i.captainId):-1:-1,g=!i&&e.players.some(b=>b.id===t&&b.isHost),u=h.slice(),y=Array.from({length:a},(b,S)=>{let E=e.players[S],w=l(S);if(!E)return{name:"空位",avatar:-1,tag:"",out:!1};let T=!!w?.out||!!i?.aliveIds&&!i.aliveIds.includes(E.id);(i?o==="brief"&&w?.locked:E.ready)&&u.push(S);let R=E.disconnected?"离线":i?T?"出局":E.id===i.captainId&&o!=="assassination"?"队长":w?.wounded?"受伤":i.nextId===E.id?"下位":o==="vote"&&i.ballot>1&&i.eligibleVoteIds?.includes(E.id)?"候选":"":E.isHost?"房主":E.bot?"桌友":E.ready?"就绪":"",A=w&&o!=="settlement"?w.face.map(L=>({chief:"探",boss:"主",loyal:"忠",crooked:"变"})[L]||""):[];return{name:E.nickname,avatar:_o(E.avatar)?E.avatar:0,tag:R,out:T,me:E.id===t,remove:!!(g&&E.bot),face:A.some(Boolean)?A:[],confirmed:A.length?sc(w.face):""}}),p=ha(i).map(b=>({from:b.from-1,to:b.to-1})).sort((b,S)=>b.from-S.from),_=n===2&&i?.events?.[i.events.length-1],M=n===1&&f&&!i.lastVote?.tied?s(i.lastVote?.eliminatedId):-1;return{id:n,n:a,phase:o,round:i?.round||0,seq:i?.phaseSeq||0,ordered:e.settings.speechMode==="ordered"||!e.settings.speechMode&&n===1,seats:y,team:d,done:u,caught:v,focus:m,route:p,result:M,verdict:M>=0?v.includes(M)?"caught":"miss":o==="mission_result"?i.lastMission?.success?"win":"lose":"",departure:n===0&&(o==="mission"||o==="mission_result"||o==="vote_result"&&i.lastVote?.approved===!0),action:_?{no:_.number,kind:_.code,by:s(_.by)}:null,duel:o==="duel"?[s(i.duel.from),s(i.duel.to)]:null,total:i?.missionSubmittedCount&&o==="mission"?i.missionSubmittedCount:o==="vote"&&i.voteSubmittedCount||0}}function U0(e,t,i=0){let r=Array.from({length:t},(n,a)=>({id:String(a+1),nickname:a?"桌友":"本人",avatar:a?(i+a)%10:i}));return oc({capacity:t,settings:{gameType:e},players:r})}function k0(e,t,i){return["team","vote","target"].includes(i)?(t?.players||[]).map(r=>e.players.findIndex(n=>n.id===r)).filter(r=>r>=0):[]}function lc(e){return e.verdict?e.verdict:e.departure?"ready":["speech","speaking","discussion"].includes(e.phase)?"speak":e.phase==="vote"?"ballot":e.duel?"armed":e.phase}var N0=["#ffd579","#91f0d9","#ffb180"],cc="#fff1d4",c4="#242039",xs=(e,t,i)=>Math.max(t,Math.min(i,e));function z0(e,t,i){let r=null,n=1/0;for(let a of e){if(!a||!a.visible)continue;if(t>=a.left-2&&t<=a.right+2&&i>=a.top-3&&i<=a.bottom+3)return{index:a.i,label:!0};if(t<a.x||i<a.y||t>a.x+a.w||i>a.y+a.h)continue;let s=Math.abs((t-a.cx)/(a.w/2))+Math.abs((i-a.cy)/(a.h/2));s<n&&(n=s,r={index:a.i,label:!1})}return r}function F0(e,t,i,r,n,a){e.beginPath(),e.moveTo(t+a,i),e.lineTo(t+r-a,i),e.quadraticCurveTo(t+r,i,t+r,i+a),e.lineTo(t+r,i+n-a),e.quadraticCurveTo(t+r,i+n,t+r-a,i+n),e.lineTo(t+a,i+n),e.quadraticCurveTo(t,i+n,t,i+n-a),e.lineTo(t,i+a),e.quadraticCurveTo(t,i,t+a,i),e.closePath()}function O0(){let e=new Map;function t(n,a,s){let o=s+"-"+a;return e.has(o)||(e.size>280&&e.clear(),e.set(o,Math.ceil(n.measureText(a).width))),e.get(o)}function i(n,a,s,o,l,c){let{w:h,h:d,bottom:f,head:x,scale:v,zoom:m,narrow:g,id:u}=c,{foot:y,tip:p,down:_,alpha:M,close:b,hidden:S,compact:E,walk:w}=l,T=s.seats[a],C=T.avatar<0,R=xs(y.y-p.y,20,d*.6),A=f-x<315||g&&(d<700&&s.n>=7||h<368),L=b?14:A?10.5:g?11.6:h<700?11.5:13,P=Math.round(L*1.81),U=u?Math.sign(y.x-h/2):0,O=C?"":T.out?"出局":T.tag,I=!!T.face?.length,z=O==="桌友"?"":O,V=E&&!b?Math.max(25,v*1.15):A?Math.min(h*.27,84):g?Math.min(h*.27,104):Math.min(h*.16,120),$=E&&v<44&&!b,K=$?"":Array.from(T.name||"").slice(0,g?3:5).join(""),xe=String(a+1),ue=o.done||o.picked,W=$?"":T.remove?"×":[T.me?"我":"",z].filter(Boolean).join("·"),Q=$||T.remove?"":o.speaking?"voice":ue?"✓":o.eligible?"○":"",se=!$&&!b&&!C&&!T.out&&!T.remove&&s.phase!=="waiting",pe=Q||se?Math.ceil(L+3):0;n.font="bold "+L+"px sans-serif";let Z=Math.max(42,Math.min(R*.83,106)),ee=t(n,xe,L)+t(n,W,L)+14+(W?4:0)+pe;for(;K&&t(n,K,L)+ee>V;)K=Array.from(K).slice(0,-1).join("");T.me&&z&&K.length===1&&T.name.length>1&&(K="");let ie=Math.max(25,ee+t(n,K,L)-(K?0:4)),N=xs(R*.48,15,h*.3)+4,me=y.x+U*(N+ie*.5),Ee=me>ie/2+3&&me+ie/2<h-3,Ge=U&&!b&&m<.28&&Ee&&(A||!g||_||s.route.length||I||s.n>=7),he=I?10:0,Pe=ie/2,we=C?y.y-R*.43:y.y+3;Ge?we=y.y-R*.41-P/2:_&&p.y>x+P+he+8&&(we=p.y-P-he-5);let ve=(Ge?me:y.x)-Pe,nt=Math.round(xs(we,x+1,f-P-he-2)),Ce=Math.round(xs(ve,2,h-ie-2)),it=M>.04&&!S&&!w&&p.y>x-9&&y.y<f+1&&y.x>8&&y.x<h-8&&(!b||Math.abs(ve-Ce)<4);return{i:a,visible:it,left:Ce,right:Ce+ie,top:nt,bottom:nt+P+he,width:ie,height:P,x:y.x-Z*.5,y:p.y-4,w:Z,h:R+8,cx:y.x,cy:y.y-R*.5,size:L,number:xe,nick:K,suffix:W,symbol:Q,actionWidth:pe,minWidth:Math.max(25,ee-4),seat:T,mark:o,alpha:M,empty:C,files:I,accent:o.speaking?cc:N0[u]}}function r(n,a,s){if(!a.visible)return;let{left:o,top:l,width:c,height:h,mark:d,seat:f,size:x,accent:v}=a;n.save(),n.globalAlpha=a.alpha*(d.dim?.78:1)*(d.focus?1:1-.64*s),n.font="bold "+x+"px sans-serif",n.textBaseline="middle",n.textAlign="left";let m=(d.picked||d.focus||d.team)&&!f.out,g=d.eligible||!d.dim&&(f.me||d.done||d.candidate||d.team);F0(n,o+.5,l+.5,c-1,h-1,Math.min(7,h*.32)),n.fillStyle=d.speaking?c4:m?v:f.out?"rgba(13,21,36,.82)":"rgba(8,16,32,.93)",n.fill(),d.speaking&&d.team&&(n.save(),n.clip(),n.fillStyle=N0[0],n.fillRect(o,l,7+t(n,a.number,x),h),n.restore()),n.lineWidth=d.speaking?1.65:d.eligible?1.55:g?1.3:.83,n.strokeStyle=d.speaking?cc:m?"#ffeac5":g?v:"rgba(229,211,184,.56)",a.empty&&n.setLineDash([3,2]),n.stroke(),n.setLineDash([]);let u=l+h*.53,y=Math.round(u),p=d.speaking?cc:m?"#171927":f.out?"#bac7d2":"#fffbef",_=d.speaking?cc:m?"#292132":d.done?"#96f1d5":v;if(n.fillStyle=d.speaking&&d.team?"#292132":_,n.fillText(a.number,o+5,y),a.nick&&(n.fillStyle=p,n.fillText(a.nick,o+9+t(n,a.number,x),y)),a.suffix&&(n.textAlign="right",n.fillStyle=f.remove||!m&&f.confirmed==="blocked"?"#ffb29b":_,n.fillText(a.suffix,o+c-5-a.actionWidth,y)),a.symbol){let M=o+c-5-x*.5;if(a.symbol==="voice"){let b=c<a.minWidth?o+(7+t(n,a.number,x)+c)/2:M;n.strokeStyle=p,n.lineWidth=x*.136,n.lineCap="round",n.beginPath();for(let S=-2;S<=2;S++){let E=b+S*x*.235,w=x*(S===0?.43:Math.abs(S)===1?.27:.11);n.moveTo(E,y-w),n.lineTo(E,y+w)}n.stroke()}else a.symbol==="✓"?(n.textAlign="center",n.fillStyle=_,n.fillText("✓",M,y)):(n.strokeStyle=v,n.lineWidth=1.3,n.beginPath(),n.arc(M,y,x*.32,0,Math.PI*2),n.stroke())}if(a.files){n.textAlign="center",n.font="bold 9px sans-serif";let M=o+c/2,b=l+h+4;for(let S=0;S<3;S++){let E=f.face[S];n.fillStyle=E==="主"||E==="变"?"#fba88e":E?"#94edd9":"#243345",F0(n,M+(S-1)*14-6,b-5,12,11,2),n.fill(),n.fillStyle=E?"#0b1826":"#a0b6c7",n.fillText(E||"·",M+(S-1)*14,b+.5)}}n.restore()}return{block:i,draw:r}}function B0(e,t,i,r){let n=e.filter(l=>l&&!l.empty),a=[],s=(l,c)=>Math.max(0,Math.min(l.right,c.right)-Math.max(l.left,c.left))*Math.max(0,Math.min(l.bottom,c.bottom)-Math.max(l.top,c.top)),o=n.map(l=>{let c=(l.h-8)*.29+1;return{left:l.cx-c,right:l.cx+c,top:l.y+2,bottom:l.y+l.h-2}});for(let l of e){if(!l||!l.visible)continue;let c=l.bottom-l.top,h=l.cx>t/2?1:-1,d=l.y+l.h-4,f=l.y+4,x=(l.h-8)*.32+3,v,m=1/0,g=Math.max(26,Math.ceil(l.size*(l.actionWidth?3.2:2.25)));for(let u of[l.width,l.minWidth,Math.min(l.width,g)]){let y=x+u/2,p=[[l.left+l.width/2,l.top],[l.cx,d+3],[l.cx+h*y,l.cy-c/2],[l.cx-h*y,l.cy-c/2],[l.cx,f-c-3],[l.cx+h*y,d-c],[l.cx-h*y,d-c],[l.cx+h*y,f],[l.cx-h*y,f],[l.cx+u*.28,d+3],[l.cx-u*.28,d+3]];for(let[_,M]of p){let b=xs(Math.round(_-u*.5),2,t-u-2),S=xs(Math.round(M),Math.ceil(i+1),Math.floor(r-c-2)),E={left:b,top:S,right:b+u,bottom:S+c,width:u},w=0;for(let T of o)w+=s(E,T)*3;for(let T of a)w+=s(E,T)*2;if(w<m&&(v=E,m=w),!m)break}if(!m)break}v.width<l.width&&(l.nick="",v.width<l.minWidth&&(l.suffix="")),Object.assign(l,v),a.push({left:l.left-2,right:l.right+2,top:l.top-2,bottom:l.bottom+2})}}function Rd(e,t=!1){if(t&&(e*=1.45),e<0||e>=1.39)return null;let i=Oe(e/.296)*(1-Oe((e-.924)/.466)),r=Oe((e-.101)/.307)*(1-Oe((e-.804)/.391)),n=Oe((e-.301)/.59)*Math.PI*(t?2:2.8);return{look:i,arm:r,bend:r*((t?2.1:2.261)+.238*Math.sin(n-.66)),nod:i*(.049*Math.sin((e-.095)*6.4)),turn:r*(.29+.113*Math.cos(n))}}function Ld(e,t,i,r=1){let n=i.arm*r;e.rotation.z=e.rotation.z*(1-n)+t*i.bend*r,e.rotation.y=-t*i.turn*r,e.rotation.x=ht(e.rotation.x,.073,n)}function H0(e,t,i,r){let n=Rd(i-e.hello);if(!n)return;let a=e.root.position,s=t.tx-a.x+t.depth*Math.cos(t.pitch)*Math.sin(t.angle),o=t.ty-a.y-1.13+t.depth*Math.sin(t.pitch),l=t.tz-a.z+t.depth*Math.cos(t.pitch)*Math.cos(t.angle),c=ht(t.angle,Math.atan2(s,l),t.blend),h=ht(t.pitch,Math.atan2(o,Math.hypot(s,l)),t.blend),d=c-e.facing,x=Gt(Math.atan2(Math.sin(d),Math.cos(d)),-1.07,1.07)*n.look;if(e.body.rotation.y=x*.31,e.head.rotation.y=e.head.rotation.y*(1-n.look)+x*.69,e.head.rotation.x=ht(e.head.rotation.x,-Gt(h*.72,.04,.51),n.look)+n.nod,e.head.rotation.z=.052*n.look,r)return;let v=e.gun||a.x>0?-1:1;Ld(v===1?e.right:e.left,v,n)}function V0(e,t,i,r){let n=!!r&&r[0]===e&&r[1]===t,a=!!r&&r[0]===t&&r[1]===e;return i&&(a||!n&&e>t)?null:{both:i&&!n,weight:r&&!n?.56:1}}function G0(e,t,i,r=!1){let n=t.x-e.x,a=t.y-e.y,s=Math.hypot(n,a);if(s<.25)return null;let o=n/s,l=a/s,c=r?Math.min(3.25,s*.08):Math.min(.95,s*.06),h=r?c:Math.min(i,s*.56),d=f=>({x:e.x+f*o,y:e.y+f*l});return{start:d(c),end:d(s-h),ux:o,uy:l,length:s-c-h,angle:Math.atan2(a,n),mutual:r}}function u4(e,t){let{start:i,ux:r,uy:n,length:a}=e,s=[];for(let{left:c,right:h,top:d,bottom:f}of t){let x=0,v=a;if(Math.abs(r)<1e-6){if(i.x<c||i.x>h)continue}else{let m=(c-i.x)/r,g=(h-i.x)/r;x=Math.max(x,Math.min(m,g)),v=Math.min(v,Math.max(m,g))}if(Math.abs(n)<1e-6){if(i.y<d||i.y>f)continue}else{let m=(d-i.y)/n,g=(f-i.y)/n;x=Math.max(x,Math.min(m,g)),v=Math.min(v,Math.max(m,g))}v>x&&s.push([x,v])}let o=[],l=0;for(let[c,h]of s.sort((d,f)=>d[0]-f[0]))c>l+.25&&o.push([l,c]),l=Math.max(l,h);return l<a-.25&&o.push([l,a]),o}function $0(e,t,i,r,n){if(!t||r<.015)return;let{start:a,length:s,angle:o,mutual:l}=t,c=u4(t,i);if(!c.length)return;e.save(),e.globalAlpha=r,e.translate(a.x,a.y),e.rotate(o),e.lineCap="round",e.lineJoin="round";let h=Math.min(n?4.6:5.85,s*(l?.231:.47)),d=s<38?[2.5,3.3]:n?[4,5]:[6,7];function f(x,v){e.strokeStyle=v,e.lineWidth=x,e.setLineDash(d);for(let[y,p]of c)e.lineDashOffset=y,e.beginPath(),e.moveTo(y,0),e.lineTo(p,0),e.stroke();e.setLineDash([]),e.lineDashOffset=0;let m=(y,p,_)=>{let M=Math.min(h,_*.69);M<.65||(e.beginPath(),e.moveTo(y-p*M*1.2,M*.83),e.lineTo(y,0),e.lineTo(y-p*M*1.2,-M*.83),e.stroke())},[g,u]=c[c.length-1];u===s&&m(s,1,u-g),l&&c[0][0]===0&&m(0,-1,c[0][1])}f(n?3.6:4.2,"rgba(9,17,30,.85)"),f(n?1.8:2.04,"#cdd1d6"),e.restore()}function uc(e=new Date){let t=e.getHours()+(e.getMinutes()+e.getSeconds()/60)/60,i=(t-12.5)*Math.PI/12,r=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),n=r((t-4.9)/1.95)*r((20-t)/1.85),a=Math.max(0,Math.cos(i*.825)),s=n*r((a-.53)/.39);return{x:Math.sin(i-.565),altitude:a,day:n,warmth:(1-s)*n,white:s}}var Qi=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Br=(e,t,i)=>wt(e.x+(t.x-e.x)*i,0,e.z+(t.z-e.z)*i);function j0(e,t,i){let r=Math.abs(e);return t<-2.97||t>(i?9.68:8.72)?!1:t<-1.83?r<(i?4.42:6.12):t<.55?r<=2.1:r<(i?4.17:7.29)}function W0(e,t,i,r){let n=Qi(e,t),a=t.x-e.x,s=t.z-e.z;if(n<1e-4)return!1;for(let l of r){let c=Br(e,t,Gt(((l.x-e.x)*a+(l.z-e.z)*s)/(n*n)));if(Qi(l,c)<1.075)return!1}let o=Math.ceil(n/.068);for(let l=1;l<o;l++){let c=Br(e,t,l/o);if(!j0(c.x,c.z,i)||c.z<.64&&c.z>-1.95&&Math.abs(c.x)>1.94)return!1}return!0}function h4(e,t,i,r){if(W0(e,t,i,r))return[e,t];let n=[],a=h=>{j0(h.x,h.z,i)&&r.every(d=>Qi(d,h)>1.08)&&n.push(h)};for(let h of[-1.84,-1.22,0,1.22,1.84])for(let d of[-2.03,-1.23,.71,1.7])a(wt(h,0,d));for(let h of r)if(!(h.z<0))for(let d=0;d<12;d++){let f=2*Math.PI*d/12;a(wt(h.x+1.25*Math.cos(f),0,h.z+1.25*Math.sin(f)))}let s=[e,t,...n],o=new Map([[0,0]]),l=new Map,c=new Set;for(;o.size;){let h=-1,d=1/0;for(let[x,v]of o){let m=v+Qi(s[x],t);m<d&&(d=m,h=x)}if(h===1){let x=[t];for(;h!==0;)h=l.get(h),x.unshift(s[h]);return x}let f=o.get(h);o.delete(h),c.add(h);for(let x=1;x<s.length;x++){if(c.has(x))continue;let v=f+Qi(s[h],s[x])+.018;v>=(o.get(x)??1/0)||!W0(s[h],s[x],i,r)||(l.set(x,h),o.set(x,v))}}throw Error("No safe crossing")}function d4(e){let t=[e[0]];for(let a=1;a<e.length-1;a++){let s=e[a],o=Br(s,e[a-1],.088),l=Br(s,e[a+1],.088),c=.166;Qi(o,s)>c&&o.copy(Br(s,o,c/Qi(s,o))),Qi(l,s)>c&&l.copy(Br(s,l,c/Qi(s,l)));for(let h=0;h<=4;h++){let d=h/4;t.push(Br(Br(o,s,d),Br(s,l,d),d))}}t.push(e[e.length-1]);let i=0,r=[0];for(let a=1;a<t.length;a++)i+=Qi(t[a-1],t[a]),r.push(i);function n(a){let s=i*Gt(a),o=1;for(;o<r.length-1&&r[o]<s;)o++;return Br(t[o-1],t[o],(s-r[o-1])/(r[o]-r[o-1]||1))}return{sample:n,length:i}}function Id(e,t){return Oe((t-e.delay)/e.duration)}function So(e,t){return e.sample(Id(e,t))}function Pd(e,t,i,r){if(i.some(o=>o.z>-.33)&&t.every(o=>e[o].z<-.33)){let o=e.map((h,d)=>t.includes(d)?i[t.indexOf(d)]:h),l=Pd(o,t,t.map(h=>e[h]),r),c=Math.max(...[...l.values()].map(h=>h.duration+h.delay));return new Map([...l].map(([h,d])=>[h,{...d,delay:c-d.duration-d.delay,sample:f=>d.sample(1-f)}]))}let n=t.map((o,l)=>({i:o,start:e[o],end:i[l]}));n.sort((o,l)=>(t.length>3?Math.abs(l.end.x)-Math.abs(o.end.x):0)||Qi(o.start,o.end)-Qi(l.start,l.end));let a=new Map,s=(o,l)=>{for(let c=0;c<Math.max(o.delay+o.duration,l.delay+l.duration);c+=1/27)if(Qi(So(o,c),So(l,c))<1.02)return!0;return!1};for(let{i:o,start:l,end:c}of n){let h=e.map((f,x)=>a.has(x)?a.get(x).end:f).filter((f,x)=>x!==o),d=d4(h4(l,c,r,h));d.end=c,d.delay=.105*a.size,d.duration=.53+d.length*.149;for(let f of a.values()){let x=0;for(;s(d,f)&&x++<54;)d.delay+=.095}a.set(o,d)}return a}var f4=e=>Math.max(0,Math.min(1,e)),bi=(e,t,i)=>e+(t-e)*i,hc=e=>{let t=f4(e);return t*t*(3-2*t)*.35+.325*(1-Math.cos(Math.PI*t))};function q0(e,t,i,r,n,a,s,o){let l=e/t,c=t/i,h=r?.716:l>1.6?.69:.705,d=r?n?.505:.525:t<=490?.481:a===0?.536:.549,f=Math.min(.28,(r?132:85)/t),x=1-Math.min(.305,(r?n?150:168:t<=490?84:n?114:139)/t),v=Math.max(1.73,...s.map(S=>S.height)),m=Math.max(2,...s.map(S=>2*(Math.abs(S.x)+S.radius))),g=Math.max(m/(r?.804:.737),s.length===2?4.71:5.69),u=Math.max(g/l,(v+.14)/Math.min(.41,(x-f)*.69)),y=.365+v*.5,p=(f+x)*.5+(r?.084:.039),_=u*l,M=s.length===2?.085:.06,b=Math.max(6.38,_*.89,u*.62);return{w:e,h:t,ratio:l,scale:i,overhead:c,pitch:h,horizon:d,yaw:o,focusY:y,targetH:u,distance:b,screenFocus:p,shotAngle:M,top:f,bottom:x}}function Ud(e,t,i=0,r=0,n=0){let a=e,s=a.overhead*Math.pow(a.targetH/a.overhead,t)/(1+n),o=1-(1-t)**1.44,l=a.distance+(45-a.distance)*(1-t)**1.7,c=bi(a.yaw,a.shotAngle,t),h=bi(a.pitch,.086,t)+.036*Math.sin(Math.PI*t),d=-2.49*o+r;return{pitch:h,angle:c,depth:l,ratio:a.ratio,height:s,blend:t*.92,tx:i,ty:a.focusY*o,tz:d,offset:bi(a.horizon,a.screenFocus,t)}}function X0(e,t,i){return{yaw:(i?.134:.172)*Math.tanh(3.15*e),tilt:.079*Math.tanh(3.45*t)}}function Z0(e,t,i=!1,r=0,n=!0){let a=e.angle,s=(n?3.02:2.36)*Math.sin(t);e.tx-=s*Math.cos(a),e.tz+=s*Math.sin(a),e.height*=1+(n?i?2.25:1.22:.32)*t*t+.88*r*r;let o=e.pitch;return e.pitch+=r,e.offset-=3.45*(Math.sin(e.pitch)-Math.sin(o))/e.height,e}function Dd(e,t,i,r){let n=t-e.tx,a=i-e.ty,s=r-e.tz,o=Math.cos(e.angle),l=Math.sin(e.angle),c=Math.cos(e.pitch),h=Math.sin(e.pitch),d=n*l+s*o,f=a*h+d*c,x=1-e.blend*f/e.depth,v=x*e.height;return{x:.5+(n*o-s*l)/(v*e.ratio),y:e.offset-(a*c-d*h)/v,scale:x}}function Y0(e,t){let{tx:i,ty:r,tz:n,angle:a,pitch:s,offset:o,depth:l,ratio:c,height:h,blend:d}=t;e.position.set(i+Math.sin(a)*l*Math.cos(s),r+Math.sin(s)*l,n+Math.cos(a)*l*Math.cos(s)),e.lookAt(i,r,n),e.updateMatrixWorld(),e.left=-c*h*.5,e.right=-e.left,e.top=h*.5,e.bottom=-e.top;let f=.135,x=l+79,v=-d/l,m=1-d,g=1-2*o,u=m-v*f,y=m-v*x,p=-(u+y)/(x-f),_=p*f-u;e.projectionMatrix.set(2/(c*h),0,0,0,0,2/h,g*v,g*m,0,0,p,_,0,0,v,m),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function K0(e,t,i,r,n){let a=Math.max(1.5,Math.min(2.25,1.18+i*.37)),s=.17,o=()=>{for(let l=1;l<=48;l++){let c=l/48,h=s+a*c,d=Ud(e,hc(c));for(let f of t){let x=r(f,h),v=n(x.z,x.x),m=Dd(d,x.x,v,x.z),g=Dd(d,x.x,v+f.height+.065,x.z),u=f.radius/(d.height*d.ratio*g.scale);if(m.y>e.bottom-.009||g.y<e.top+.02||Math.min(g.x,m.x)<.045+u||Math.max(g.x,m.x)>.955-u)return!1}}return!0};for(;s<i&&!o();)s+=.0825;return{delay:s,span:a}}function J0(e,t,i){let r=i[0],n=i[i.length-1],a=i.length===1,s=t===1,o=e.ratio<.815,l=Math.sign(r.x),c=(r.x+n.x)*.5,h=(r.z+n.z)*.5,d=-l*[.235,.619,.37][t],f=n.x-r.x,x=n.z-r.z,v=!a&&Math.abs(x)>5.39;if(!a)if(Math.abs(f)<1.35)d=-l*(o?v?.484:1.14:1.115);else{let w=Math.atan2(x*Math.sign(f),Math.abs(f));if(o&&v){let T=Math.acos(Math.min(.89,4.22/Math.hypot(f,x)));d=Math.sign(w)*T-w}else d=-Math.max(-.94,Math.min(.94,w))*(o?.51:.84)}let m=a?[.279,.206,.289][t]:o?v?.708:.4:v?.369:.283,g=s?c+l*.09:c,u=s?h-.09:h,y=Math.max(...i.map(w=>w.height)),p=s?1.126:t===0?1.21:1.177,_=(e.top+e.bottom)/2+(o?v?.013:.046:.04),M=Math.hypot(n.x-r.x,n.z-r.z),b=a?5.33:Math.max(6.35,(o&&v?2.34:1.47)*M),S={pitch:m,angle:d,depth:b,ratio:e.ratio,height:1,blend:o&&v?.44:.76,tx:g,ty:p,tz:u,offset:_},E=a?Math.max(3.62/e.ratio,4.72):Math.max(y/.419,4.65);for(let w of i)for(let T of[.09,w.height+.27])for(let C of[-1,1]){let R=Math.max(w.radius,.51),A=Dd(S,w.x+R*C*Math.cos(d),T,w.z-R*C*Math.sin(d));E=Math.max(E,Math.abs(A.x-.5)/(o?.405:.383),(A.y-_)/Math.max(.128,e.bottom-_-.022),(_-A.y)/Math.max(.128,_-e.top-.018))}return S.height=E,S.ids=i.map(w=>w.i),S}function Q0(e,t){let i=Math.hypot(t.tx-e.tx,t.tz-e.tz);return Math.min(.89,.39+.028*i+.145*Math.abs(e.angle-t.angle)+.16*Math.abs(Math.log(t.height/e.height)))}function kd(e,t,i){let r=Math.max(0,Math.min(1,i)),n=Math.hypot(t.tx-e.tx,t.tz-e.tz),a=4*r*(1-r)*Math.min(1,n/7.7);return{pitch:bi(e.pitch,t.pitch,r)+.115*a,angle:bi(e.angle,t.angle,r),depth:bi(e.depth,t.depth,r)+1.45*a,ratio:t.ratio,height:e.height*Math.pow(t.height/e.height,r)*(1+.169*a),blend:bi(e.blend,t.blend,r)-.13*a,tx:bi(e.tx,t.tx,r),ty:bi(e.ty,t.ty,r),tz:bi(e.tz,t.tz,r),offset:bi(e.offset,t.offset,r)}}function e1(e,t,i){let r=1-(1-i)**2.03;return{pitch:bi(e.pitch,t.pitch,i),angle:bi(e.angle,t.angle,i),depth:t.depth+(e.depth-t.depth)*(1-i)**1.53,ratio:e.ratio,height:e.height*Math.pow(t.height/e.height,i),blend:bi(e.blend,t.blend,i),tx:bi(e.tx,t.tx,r),ty:bi(e.ty,t.ty,r),tz:bi(e.tz,t.tz,r),offset:bi(e.offset,t.offset,i)}}var p4=[[1185838,7891332,16427688],[332072,479339,4700339],[133148,729414,3691380]];function m4(e,t){let i=p4[t],r={top:{value:new Ve(i[0])},middle:{value:new Ve(i[1])},rim:{value:new Ve(i[2])},time:{value:0},storm:{value:0},slope:{value:.68},power:{value:t===0?1:t===1?0:2}},n=new yi({side:_i,depthWrite:!1,uniforms:r,vertexShader:`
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
      }`}),a=new Ot(new Vl(61,40,22),n);return a.renderOrder=-100,e.add(a),(s,o,l=0)=>{n.uniforms.time.value=s,n.uniforms.slope.value=o,n.uniforms.storm.value=l}}function g4(e,t){let i=et(e),r=ft(i),n=ti(183),{block:a,roof:s,drum:o}=r,l=t===2;for(let c=0;c<3;c++){let h=(l?[-10.43,-17.95,-28.52]:[-20.53,-25.92,-35.71])[c],d=l?[1.47,4.05,7.76]:[.75,2.72,4.65],f=c===2?1449275:c?1580599:l?1451580:1388868;a(0,-4.6,h,65,4.02,3.04,1513521);for(let x=-27;x<27;){let v=.82+n()*(.745+c*.39),m=h-n()*1.24,g=(.7+n()*.82)*d[c],u=kt(f,.73+n()*.61),y=l&&c>0&&n()>.53,p=1/(1+c*.2);if(a(x,-.69,m,v,g+.63,v*.78,u),l){a(x,g-.17,m,v*1.03,.127,v*.83,3752025);let M=y?g*.29:.24+n()*.42;if(a(x,g-.05,m,v*.71,M,v*.62,u),y){a(x,g+M-.08,m,v*.45,.47,v*.36,u),o(x,g+M+.35,m,.068,.86,5067623,5,.019),o(x,g+M+1.2,m,.052,.067,16738871,6,.03,!0);for(let b of[-1,1])a(x+b*v*.296,g-.01,m+v*.316,.04,M*.91,.036,16749906,0,!0)}}else s(x,g-.09,m,v+.11,.47,v*.85,v*.53,.091,2183786),c&&n()>.51&&o(x,g+.23,m,.19,.8,2314857,6,0);let _=Math.max(1,Math.floor(g/.39));for(let M of[0,1,-1]){if(!c&&M)continue;let b=(S,E,w,T,C,R,A=!1)=>{let L=M?x+M*(v*.501+w):x+S,P=M?m+S*.78:m+v*.391+w;a(L,E,P,M?.035:T,C,M?T*.74:.038,R,0,A)};for(let S=-1;S<=1;S++){let E=S*v*.255;b(E,.03,.015,v*.18,g-.18,989486);for(let w=0;w<_;w++)n()<(l?.62:.4)||b(E,.076+w*(g-.15)/_,.045,l?.099:.133,l?.088:.172,l&&n()>.23?7978205:n()>.33?16492650:16767620,!0);y&&S&&b(E+.126*v,.06,.032,.033,g-.2,7360595)}}x+=v+.12+n()*.42}}r.flush(!1),i.traverse(c=>{c.isMesh&&(c.material=c.material.clone(),c.material.fog=!1,c.material.isMeshBasicMaterial&&c.material.color.set(l?7508924:13411211))})}function t1(e,t,i){let r=et(e),n=m4(r,t);return t>0&&g4(r,t),n}function i1(e){let t=et(e.body,0,.736,.52);e.body.userData.seat=e.i,t.name="quest-map";let i=ft(t);i.block(0,-.203,0,.856,.418,.035,16764803);for(let l of[-.348,-.18,.064,.2]){let c=l<0?.073:-.15;i.tri([[l,c,.02],[l+.07,c+.103,.023],[l+.156,c,.026]],l>0?5011022:10384462)}i.block(.327,.089,.056,.052,.035,.023,11351600);for(let l of[-1,1])i.drum(l*.429,-.247,0,.041,.506,16767889,9),i.drum(l*.429,-.192,0,.046,.034,9517097,9),i.drum(l*.429,.168,0,.046,.034,9517097,9),i.block(0,.172*l,.024,.8,.012,.013,11430972);for(let l=0;l<11;l++){let c=-.35+l*.067,h=.074*Math.sin(l*.91);i.block(c,h,.034,.042,.024,.014,8861995)}i.block(.31,.012,.03,.075,.081,.025,6505536);for(let l of[-1,1])i.block(.31+.039*l,.07,.03,.034,.074,.034,6898232);i.flush(!1);let r=et(e.body);r.name="quest-torch";let n=ft(r);n.drum(0,-.165,0,.034,.63,6897706,8),n.drum(0,.22,0,.05,.041,14921045,8),n.drum(0,.34,0,.096,.116,11036990,8,.133),n.drum(0,.431,0,.124,.03,16764519,8,.166),n.flush(!1);let a=et(r,0,.46,0),s=ft(a);s.drum(0,0,0,.113,.122,16751650,6,.142,!0),s.drum(0,.122,0,.14,.233,16760115,6,.024,!0),s.drum(.014,.04,.074,.078,.217,16774576,6,.009,!0),s.flush(!1);let o=qt(a,0,.17,0,1.64,16753717,.66);for(let l of[t,r])for(let c of l.children)c.isMesh&&(c.userData.beamBlocker=!0);return t.visible=r.visible=!1,(l,c,h,d,f,x)=>{let v=h===Math.floor((d-1)*.5);if(t.visible=c>.01&&v,r.visible=c>.01&&!v&&(h===0||h===d-1),!r.visible&&!t.visible)return;let m=h<d/2?-1:1,g=v?[e.left,e.right]:[m<0?e.left:e.right];for(let u of g)u.rotation.z=ht(u.rotation.z,v?0:m*(.65+x*.1),c),u.rotation.x=ht(u.rotation.x,-1.32-x*.18+f*.69,c);e.head.rotation.x+=c*(.14+f*.17-x*.17),v?(t.scale.setScalar(c),t.rotation.x=-.22+.018*Math.cos(l*1.4)-f*.23,t.position.y=.64+.077*x-.194*f):(r.position.set(m*(.61+.038*x),.749+x*.06-.206*f,.34-.101*f),r.rotation.z=-m*(.195+.263*f),r.scale.setScalar(c),a.scale.y=(.91+.107*Math.cos(l*11.25+h))*(1-f),a.visible=f<.985,a.rotation.z=.109*Math.sin(l*5.53+h),o.material.opacity=(.73+.067*Math.cos(l*8.8))*(1-f))}}function v4(e,{period:t,offset:i,on:r,dusk:n,idle:a}){let s=(e+i)%t;return a+(1-a)*Oe(s/n)*(1-Oe((s-r)/n))}function Nd(e,t){let i=et(e),r=ft(i),n=[],a=ti(t);function s(l,c,h,d,f,x,v,m=0,g=!1){let u=10.7+a()*12.5,y={period:u,offset:a()*u,on:u*(.57+a()*.25),dusk:.78+a()*.85,idle:g?1:.009+a()*.016,last:-1};n.push(y),r.block(l,c,h,d,f,x,v,m,!0)}function o(){r.flush(!1);let l=i.children[0].geometry.getAttribute("color"),c=l.array.slice(),h=c.length/n.length;return d=>{let f=!1;for(let x=0;x<n.length;x++){let v=n[x],m=v4(d,v);if(Math.abs(v.last-m)<.0016)continue;let g=h*x;for(let u=g;u<g+h;u+=3)l.array[u]=.0028+c[u]*m,l.array[u+1]=.0051+c[u+1]*m,l.array[u+2]=.016+c[u+2]*m;f=!0,v.last=m}f&&(l.needsUpdate=!0)}}return{add:s,finish:o}}var s1=11098935,Ti=15181137,x4=1658214,_4=2329479,y4=16755782,wr=14333829,_s=1581369,r1=[12876883,13471837,10506832,12230789,9987429,13204575,13282705];function n1(e,t,i,r,n,a,s,o,l=0){let{block:c,roof:h,drum:d}=e;c(i,r,n,a,s,a*.69,o);let f=n+a*.345;c(i,r+s-.28,n,a+.13,.11,a*.69+.1,wr),c(i,r+s-.15,n,a+.21,.18,a*.69+.23,_s),h(i,r+s,n,a+.32,.64,a*.69+.29,a*.61,.13,l%3===0?_4:8404786),c(i,r+s+.59,n,a*.65,.11,.16,Ti);let x=Math.max(2,Math.floor(a/.62)),v=a/x,m=Math.max(1,Math.floor((s-.16)/1.03));for(let g=0;g<m;g++){let u=r+.31+(s-.15)*g/m;for(let y=0;y<x;y++){let p=i-a*.5+(y+.5)*v;c(p,u,f+.018,v*.57,.62,.056,_s),(g+2*y+l)%5!==0&&(t.add(p,u+.045,f+.052,v*.4,.51,.034,(y+g)%2===0?16758619:16765828,0,g===0&&y===1),c(p,u,f+.082,.032,.61,.025,5451561)),c(p,u-.093,f+.084,v*.72,.12,.14,wr),y%2&&g===m-1&&gs(e,p,u+.46,f+.06,v*.235,.06,.1,wr,7)}}l%2&&c(i+a*.32,r+s+.12,n,.33,.73,.42,10376249)}function b4(e,t,i,r){let{block:n,drum:a,beam:s}=t,o=1.2,l=-7.78,c=(v,m,g,u)=>{a(v,m,g,u*.92,.93*u,14396787,16),a(v,m+u*.91,g,u*1.03,.13,Ti,16);let y=[[0,1],[.23,.98],[.54,.81],[.73,.55],[.89,.18]];for(let p=0;p<y.length-1;p++){let[_,M]=y[p],[b,S]=y[p+1];a(v,m+u+.06+_*u,g,M*u,(b-_)*u,2128773,16,S*u);for(let E=0;E<16;E+=2){let w=(T,C)=>[v+Math.cos(Lt*E/16)*u*C,m+u+.065+T*u,g+Math.sin(Lt*E/16)*u*C];s(w(_,M),w(b,S),.023,14987367)}}a(v,m+1.88*u,g,.175*u,.21,Ti,8,.1*u),a(v,m+1.96*u,g,.061,.39,Ti,6,.02);for(let p=0;p<12;p++){let _=p*Lt/12,M=u*.92*Math.sin(_),b=u*.92*Math.cos(_);n(v+M,m+.16,g+b,u*.16,u*.46,.042,16761449,_,!0)}};n(o,.24,l,5.2,2.63,3.25,14855538),n(o,2.79,l,5.38,.21,3.47,Ti);for(let v=-3;v<=3;v++){let m=o+v*.712;n(m,.36,l+1.65,.53,1.94,.11,2701132),i.add(m,.56,l+1.72,.287,1.38,.08,v%2?16758886:16765580,0,v===0),n(m,1.41,l+1.772,.295,.04,.02,7817290),n(m+.32,.32,l+1.87,.112,2.24,.25,16179106),gs(t,m,2.08,l+1.79,.268,.074,.28,wr,9)}c(o,2.96,l,1.6),c(o-1.99,2.91,l-.06,.777),c(o+1.92,2.91,l-.09,.769);let h=-2.66,d=-7.65;n(h,.21,d,1.51,5.42,1.59,11298129);for(let v of[-1,1])n(h+v*.69,.32,d+.79,.17,4.43,.16,wr);for(let v=0;v<4;v++)n(h,.98+v*.78,d+.8,.24,.49,.063,_s),i.add(h,.99+v*.78,d+.84,.108,.43,.024,y4,0,v===3);n(h,4.33,d,1.7,.21,1.73,wr),n(h,4.54,d,1.51,1.17,1.69,x4);for(let v of[-1,1])for(let m=-1;m<2;m++)n(h+m*.61,4.58,d+v*.79,.116,1.17,.162,wr);n(h,5.61,d,1.66,.16,1.85,wr),t.roof(h,5.77,d,2.04,1.52,2.15,.087,.087,1143413),a(h,7.26,d,.035,.44,Ti,6);let f=et(e,h,5.5,d+.7),x=ft(f);x.drum(0,-.58,0,.298,.115,Ti,12,.28),x.drum(0,-.48,0,.267,.39,16760152,12,.135),x.drum(0,-.65,0,.075,.12,16764261,6),x.flush(),r.push((v,m)=>f.rotation.z=Math.sin(v*9)*m*.46)}function a1(e,t,i=!1){let{block:r}=e,n=i?11569775:14199160,a=i?.42:.13,s=i?10:7;for(let o=-s;o<=s;o++){let l=o*.215,c=a+Math.cos(o*Rt/(s*2+1))*(i?.522:.33);r(l,c-.34,t,.226,.34,1.32,kt(n,o%2?.96:.89));for(let h of[-1,1])r(l,c-.09,t+h*.6,.223,.146,.225,wr),!(!i&&Math.abs(o)>5)&&(o%2||r(l,c+.053,t+h*.6,.112,.33,.097,12290907),r(l,c+.367,t+h*.6,.217,.093,.155,Ti))}}function M4(e,t){let i=et(e,-.15,-.47,4.71),r=ft(i);for(let n=-8;n<=8;n++){let a=Math.abs(n)/8,s=Math.sin(n*.31)*.09;r.block(s,.11*a,0+n*.201,.87-.61*a*a,.19+.18*a**4,.21,_s);for(let o of[-1,1])r.block(s+o*(.397-.298*a*a),.19+.11*a+.18*a**4,n*.201,.07,.097,.205,Ti)}r.block(0,.26,0,.62,.099,.6,10237760),r.beam([-.24,.28,-.5],[.33,1,-.5],.039,Ti),r.beam([.34,1,-.5],[.36,-.19,1],.034,s1),r.beam([.05,.24,1.58],[.18,.83,1.71],.046,Ti),r.beam([.05,.24,-1.58],[-.18,.92,-1.71],.052,Ti),Vn(i,r,0,.32,-.89,.53,16762218,!0),r.flush(),t.push(n=>{i.rotation.y=.143+Math.cos(n*.29)*.074,i.rotation.z=.044*Math.sin(n*.89),i.position.y=-.53+.046*Math.sin(n*1.43),i.position.z=4.81+.37*Math.cos(n*.41)})}function S4(e,t,i,r,n,a){let s=[14189366,2918301,10046557,3507828,9716298,2396297,13994056,5596067][a],o=et(e,i,.124,r-.47);o.rotation.y=-n*.87;let l=ft(o);l.block(0,.03,-.27,1.76,2.01,.56,9326903),l.block(0,.14,.04,1.54,1.71,.06,5713206),l.block(0,.49,.074,1.45,1.17,.039,16758602,0,!0);for(let f=-2;f<=2;f++)l.block(.263*f,.39,.124,.055,1.39,.079,_s);for(let f=0;f<4;f++)l.block(0,.41+.29*f,.113,1.44,.043,.07,s1);for(let f of[-1,1])l.block(f*.83,.04,.12,.117,1.97,.18,5647409);l.block(0,.18,.29,1.84,.54,.59,7026480),l.block(0,.67,.36,1.96,.11,.72,wr);for(let f=-3;f<=3;f++){let x=f%2?s:16764816;l.block(f*.296,1.91,.28,.296,.086,1.33,x,[.34,0,0]),l.block(f*.296,1.54,.89,.298,.25,.093,x),l.stone(f*.22,.87,.42,.125,.128,.13,15897385,f)}for(let f of[-1,0,1]){let x=f*.426;a%4===1?(l.block(x,.75,.51,.379,.118,.34,9521220),l.block(x,.875,.52,.334,.129,.31,15978644),l.block(x,.998,.5,.355,.09,.355,3552333)):a%4===2?(l.drum(x,.789,.417,.14,.209,10044458,6,.172),l.stone(x,.971,.4,.153,.21,.141,4626798,f),l.stone(x+.055,1.087,.415,.075,.111,.091,15716699,f)):a%4===3&&(l.block(x,.792,.411,.272,.31,.25,11826492),l.block(x,.8,.54,.055,.31,.019,16765044))}l.flush();let c=et(o,0,1.81,.178),h=ft(c);for(let f=0;f<9;f++)h.block(0,-.121*(f+1),0,1.51,.108,.053,f%2?9064505:5779770);for(let f of[-1,1])h.block(f*.54,-1.04,.067,.09,.97,.08,Ti);h.block(0,-.68,.08,1.54,.113,.08,15381094),h.block(0,-.69,.159,.221,.266,.06,15313987),h.block(0,-.685,.194,.071,.115,.023,4993076),h.flush(!1);let d=qt(o,0,1.22,.39,2.6,16757592,.46);return f=>{c.scale.y=Math.max(.011,f),d.material.opacity=.44*(1-f)}}function o1(e,t,i){let r=ft(e),n=ti(293),a=[],s=ms(e,405575,1277569,16759371,-.54,-14,!1,!0),o=t?4.77:6.74,{block:l,beam:c}=r,h=et(e,0,.135,-1.03);h.scale.set(1,.61,.766);let d=ft(h),f=Nd(h,248),x=Nd(e,895);b4(h,d,f,a);for(let m of[-1,1]){for(let y=0;y<7;y++){let p=m*(4.56+y*2.31),_=-7.44-n()*1.27;n1(d,f,p,.21,_,2.26,1.94+n()*2.82,r1[(y+(m>0?1:3))%7],y+3)}d.block(m*9,-1,-7.38,18,1.22,3.8,5388106);for(let y=0;y<23;y++)d.block(m*(.4+y*.81),-.49,-5.45,.79,.75,.31,y%2?7889240:9990753),y%3===0&&Vn(h,d,m*(.4+y*.81),.24,-5.45,.72,16757581);for(let y=0;y<10;y++){let p=m*(o+1.55+.23*Math.sin(y)),_=-4.58+y*2.19,M=2+n()*.54;n1(r,x,p,.09,_,M,1.88+n()*2.06,r1[(y+(m>0?5:2))%7],y+2)}let g=1.135,u=o+1.55;l(m*(g+u)*.5,-1.3,4.33,u-g,1.38,17.6,7689050);for(let y=0;y<36;y++){let p=-4.17+y*.495,_=m*1.23;l(_,-.36,p,.23,.54,.495,y%2?wr:12423788);for(let M=0;M<9;M++){let b=1.67+.6*M;if(b>u-.25)continue;let S=b<o-.32;l(b*m,.074,p,.598,.052,.49,kt(S?4351095:6569289,.75+.39*n())),M===0&&l(b*m,.129,p,.058,.01,.49,12682825),M===4&&y%2===0&&l(b*m,.13,p,.12,.01,.12,13474402,.78)}y%6===1&&(r.drum(_,-.81,p,.086,1.21,_s,8),r.drum(_,.31,p,.1,.083,Ti,8))}}a.push(f.finish(),x.finish()),d.flush(),a1(r,-3.82,!0),a1(r,i.length<7?2.24:1.42),M4(e,a);for(let m of[-1,1]){for(let g=0;g<4;g++){let u=m*(4.78+g*2.26);qt(e,u,1.08,-5.52,2.9,16756810,.45)}for(let g=0;g<13;g++){let u=m*(o+.2),y=-3.2+g*1.13;r.drum(u,.12,y,.24,.34,11362120,7,.29);for(let p=0;p<5;p++)r.stone(u+(n()-.5)*.54,.54+n()*.29,y+(n()-.5)*.52,.22,.24,.18,p%2?5150310:3636572,p)}}let v=i.map(({x:m,z:g,side:u},y)=>{let p=u*(t?4.42:5.98),_=S4(e,r,p,g,u,y);ii(e,p-u*.95,.161,g,3.1,2.71,16750142,.55);let M=m-u*(t?.79:1.18),b=g-.51,S=et(e,M,.11,b),E=ft(S);E.drum(0,0,0,.055,1.51,4271153,6),E.beam([0,1.51,0],[-u*.41,1.51,0],.041,Ti),E.flush(!1);let w=et(S,-u*.31,1.5,0),T=ft(w);T.drum(0,-.623,0,.165,.082,8474928,8),T.drum(0,-.546,0,.194,.331,y%2?16760153:16750918,8,.2,!0),T.drum(0,-.212,0,.16,.055,Ti,8),T.drum(0,-.16,0,.026,.16,Ti);for(let U=0;U<3;U++)T.drum(0,-.51+U*.124,0,.202,.018,13327134,8);T.drum(0,-.695,0,.032,.098,9317422,6),T.flush();let C=qt(w,0,-.36,.15,1.99,16756808,.42),R=ii(e,m,.155,g,3.28,3.82,16695139,.11),A=qt(e,m,.78,g,2.72,7798753,0),L=0,P=.24;return(U,O)=>{let I=O.focus===y&&O.state==="speak",z=O.gone.has(y),V=z&&O.history.includes(y),$=O.active===y&&["caught","miss"].includes(O.state),K=O.still||O.snapLights,xe=I?.68+(K?0:.26*(1-Oe(O.age/1.3))):0;L=K?xe:ht(L,xe,1-Math.exp(-(I?32:12)*O.dt));let ue=z?.05:O.spoken.has(y)?.42:.24;P=K?ue:ht(P,ue,1-Math.exp(-6*O.dt));let W=L,Q=O.subjects.length&&!O.subjects.includes(y)?Oe((O.shot-.17)/.55):0;S.position.y=.11-Q*1.89,w.rotation.z=.112*Math.sin(U*1.8+1.1*y),C.material.opacity=Math.min(1,P+W+(z?0:.07*Math.sin(U*2+y))),C.scale.setScalar(1.5+W*1.9),R.material.opacity=z?.09:.12+W,A.material.opacity=W*.44,_(V?$?Oe((O.age-(O.fixed?.23:1.51))/.42):1:0)}});for(let m=0;m<19;m++){let g=m/18,u=(m+1)/18,y=E=>[(E-.5)*14,2.26+5.34*(E-.5)**2,-4.72-.2*Math.cos(E*Lt)];if(r.beam(y(g),y(u),.017,3680056),m%2!==1)continue;let[p,_,M]=y(g),b=et(e,p,_,M),S=ft(b);Vn(b,S,0,-.49,0,.76,16757590,!1),S.flush(!1),a.push(E=>b.rotation.z=.133*Math.sin(E*1.59+m))}return r.flush(),{floor:()=>.149,step(m,g){s(m,0,g),a.forEach(u=>u(m,g.state==="speak"?1-Oe(g.age):0)),v.forEach(u=>u(m,g))}}}var dc=[6.08,26.76,52.55,75.22,96.15];function w4(e,t=!1){if(t)return{power:0,rumble:-1};let i=Math.floor(e/119),r=e-i*119,n=dc.length-1;for(;n>=0&&dc[n]>r;)n--;if(n<0)return{power:0,rumble:-1};let a=r-dc[n],s=i*dc.length+n;return{power:a>=1.37?0:Oe(a/.17)*(1-Oe((a-.17)/1.2))**2,age:a,event:s,rumble:a>.83&&a<1.58?s:-1}}function T4(e){let t=ti(1204),i=[0,1,2].map(r=>{let n=[],a=(h,d,f,x,v)=>{let m=[[h,d,f]];for(let g=0;g<x;g++){let u=m[m.length-1];m.push([u[0]+(t()-.5)*v+.097,u[1]-.27-.36*t(),u[2]+t()*.072]),n.push(...u,...m[m.length-1])}return m},s=a(0,8,0,16,1.22);for(let h of[4,8,11])a(...s[h],4,1.54);let o=new ei;o.setAttribute("position",new Vt(n,3));let l=new Bl({color:12970751,transparent:!0,opacity:0,depthWrite:!1,blending:Dr,fog:!1}),c=new sd(o,l);return c.position.set([1.73,-3.76,.06][r],.05,-9.07),e.add(c),c});return r=>{i.forEach((n,a)=>{n.visible=r.power>.01&&r.event%3===a,n.visible&&(n.material.opacity=r.power*.84*(1-Oe((r.age-.23)/.35)))})}}function E4(e,t,i,r,n,a){let l=[],c=[],h=[],d=et(e,t,r,i),f=new Ve(15058069),x=new Ve(n),v=new ei;for(let u=0;u<=5;u++)for(let y=0;y<=11;y++){let p=y/11,_=u/5;l.push(0,0,0);let M=y<1||y===3||y===4&&u===2?f:x;if(c.push(M.r,M.g,M.b),y&&u){let b=u*12+y,S=b-1,E=S-11-1,w=E+1;h.push(b,S,E,b,E,w)}}v.setIndex(h);let m=new Vt(l,3);m.setUsage(un),v.setAttribute("position",m),v.setAttribute("color",new Vt(c,3));let g=new Ot(v,new po({side:ci,vertexColors:!0,flatShading:!0}));return g.frustumCulled=!1,d.add(g),u=>{let y=.54+.22*Math.sin(.93*u+a)+.19*Math.sin(1.85*u-.4*a);for(let p=0;p<=5;p++)for(let _=0;_<=11;_++){let M=_/11,b=p/5,S=1.47-.32*Math.sin(Math.PI*b),E=6.9*M-4.9*u+.33*b+a+.86*Math.sin(1.1*u);m.setXYZ(p*12+_,-M*(S-.079*Math.sin(E)-.04*b),-.633*b-.23*M*(.98-y)+M*.066*Math.cos(E),M*(.07+Math.sin(E)*.23+y*Math.cos(E*1.42)*.049))}m.needsUpdate=!0,v.computeVertexNormals()}}function l1(e,t,i){let r=[];for(let n of[-1,1]){let a=n*(i+1.04),s=-4.16+(n>0?.26:.05),o=n>0?2.72:2.51;t.drum(a,.14,s,.101,.29,1057075,8),t.drum(a,.41,s,.032,o-.29,11637090,7,.023),t.drum(a,o+.08,s,.063,.096,16767866,7,.039,!0),r.push(E4(e,a,s,o,n>0?14242109:13519422,n*3.66))}return n=>r.forEach(a=>a(n))}function A4(e,t){let i=ti(1326),r=t?910:1420,n=t?19:33,a=Array.from({length:r},()=>[(i()-.5)*n,i()*26-12.26,i()*13.4,8.1+3.7*i(),.082+i()*.257,i()]),s=new ei,o=new Qt(new Float32Array(r*6),3).setUsage(un);s.setAttribute("position",o);let l=[];for(let d of a){let f=.11+.69*d[5];l.push(f*.31,f*.49,f*.7,f*.07,f*.11,f*.19)}s.setAttribute("color",new Vt(l,3));let c=new Bl({vertexColors:!0,transparent:!0,opacity:.54,blending:Dr,fog:!1,depthWrite:!1}),h=new sd(s,c);return h.frustumCulled=!1,h.renderOrder=5,e.add(h),(d,f,x)=>{if(h.visible=!f.still,!h.visible)return;let v=.24+.063*Math.sin(d*.91)+.031*Math.cos(d*.43);for(let m=0;m<r;m++){let[g,u,y,p,_]=a[m],M=(y+d*p)%13.4,b=12.64-M,S=g-v*(M-7),E=u+M*.047;o.setXYZ(m*2,S,b,E),o.setXYZ(m*2+1,S+v*_,b+_,E-.047*_)}o.needsUpdate=!0,c.opacity=(.53+x.power*.14)*(1-.34*f.shot)}}function c1(e,t){let i=A4(e,t),r=T4(e),n=null,a=-1;return(s,o)=>{n===null&&(n=s);let l=w4(s-n,o.still);return i(s,o,l),r(l),l.rumble>=0&&l.rumble!==a&&(a=l.rumble,o.onThunder?.()),l.power}}var Ii=1515573,da=3359573,pc=9978426,pn=13469516;var ys=16762216,u1=12749918,d1=.001,f1=.156,mc=d1+f1,zd=1.27,Od=-4.65,p1=.36,m1=47,Bd=.177;function C4(e,t,i,r,n){let a=i*r,s=a+i*1.09,o=Vn(e,t,s,mc,n,.87,ys,!0,!0),l=ii(e,o.position.x,mc+.006,o.position.z,3.18,3.18,16756050,.43),c={left:Math.max(-.5,(a-zd-s)/l.scale.x),right:Math.min(.5,(a+zd-s)/l.scale.x),low:Math.max(-.5,(n-Od-(m1-1)*p1-Bd)/l.scale.y),high:Math.min(.5,(n-Od+Bd)/l.scale.y)},h=l.geometry=l.geometry.clone(),{position:d,uv:f}=h.attributes;for(let x=0;x<d.count;x++){let v=d.getX(x)<0?c.left:c.right,m=d.getY(x)<0?c.low:c.high;d.setXY(x,v,m),f.setXY(x,v+.5,m+.5)}l.userData.deckClip=c}function h1(e,t,i,r=1){let{beam:n,block:a}=e;for(let o of[-1,1]){let l=t+1.06*o;n([l,.27,i],[t+.31*o,3.05,i],.14,12278070,!1,!0),n([l,.27,i-.7],[t+.31*o,3.05,i-.7],.14,12278070,!1,!0),n([t-.9,.8,i],[t+.42,2.64,i],.055,da)}a(t,3,i-.36,1.95,.18,1.46,Ii),a(t-.64*r,3.18,i-.41,.61,.74,1.1,10240303),a(t-.64*r,3.37,i+.17,.37,.35,.05,16758602,0,!0);let s=(o,l=0)=>[t+r*(o*5.41-.62),3.38+o*2.4+l,i];for(let o of[0,.36])n(s(0,o),s(1,o),.071,pn,!1,!0);for(let o=0;o<11;o++)n(s(o/11,o%2?.36:0),s((o+1)/11,o%2?0:.36),.046,pc);n(s(.08,.33),[t,5.6,i],.091,pc),n([t,5.6,i],s(.9,.38),.018,Ii),n(s(.98,.25),[t+r*4.68,4.1,i],.018,Ii),a(t+r*4.68,3.86,i,.19,.27,.16,pn)}function R4(e,t){let{drum:n,block:a,beam:s}=t;n(-1.18,0,-6.23,1.7,.36,da,14),n(-1.18,.36,-6.23,1.32,.52,7693157,12,1.22);for(let v=0;v<4;v++){let m=1.13-v*.102;n(-1.18,.88+v*.86,-6.23,m,.86,v%2?11877171:13686483,14,m-.1);let g=.91+v*.86;for(let u of[.05,1.28,-1.27]){let y=-1.18+m*Math.sin(u),p=-6.23+m*Math.cos(u);a(y,g+.18,p,.18,.45,.064,Ii,u),a(y+.04*Math.sin(u),g+.23,p+.04*Math.cos(u),.095,.31,.03,ys,u,!0)}}n(-1.18,4.32,-6.23,.77,.26,Ii,14,1.27),n(-1.18,4.58,-6.23,1.27,.09,14787412,14),n(-1.18,4.67,-6.23,.768,.89,15308343,16,.768,!0);for(let v=0;v<14;v++){let m=Lt*v/14,g=Lt*(v+1)/14,u=(y,p,_)=>[-1.18+_*Math.sin(y),p,-6.23+_*Math.cos(y)];s(u(m,4.88,1.13),u(g,4.88,1.13),.018,Ii),s(u(m,4.64,1.13),u(m,4.88,1.13),.023,Ii),v%2||s(u(m,4.68,.79),u(m,5.63,.79),.063,Ii)}n(-1.18,5.55,-6.23,1.06,.16,Ii,14),n(-1.18,5.71,-6.23,1.07,.82,pc,14,.16),n(-1.18,6.48,-6.23,.091,.4,pn,7,.03);let o=et(e,-1.18,5.135,-6.23),l=et(o,0,0,.969),c=ft(l);c.block(0,-.247,-.085,.644,.49,.335,da),c.block(0,-.216,.094,.526,.43,.047,pn),c.block(0,-.164,.13,.432,.328,.029,16775116,0,!0),c.flush(!1);let h=et(l,0,0,.15),d=qt(h,0,0,.017,3.83,16767124,.96),f=wt(),x=wt();return{source:f,halo:d,aim(v){e.worldToLocal(x.copy(v)),o.rotation.y=Math.atan2(x.x- -1.18,x.z- -6.23);let m=Math.hypot(x.x- -1.18,x.z- -6.23)-l.position.z;return l.rotation.x=Math.atan2(o.position.y-x.y,m),h.getWorldPosition(f),f}}}function Fd(e,t,i,r,n,a){let{block:s,roof:o,beam:l}=e;s(t,0,i,r,n,2.75,a);for(let c=-2;c<=2;c++){let h=t+c*.17*r;s(h,.09,i+1.38,.058,n*.91,.096,7943983),s(h+.03,n+.03,i+.84,.039,.47,1.35,5465210,[.53,0,0])}s(t,.24,i+1.53,r+.12,.16,.17,7816515),s(t,.15,i+1.38,r+.07,.27,.14,da),s(t,n-.2,i,r+.05,.21,2.83,Ii);for(let c=0;c<5;c++){let h=t+(c-2)*r*.19;s(h,.59,i+1.422,r*.138,n-.97,.094,Ii),c%3!==0&&(s(h,.73,i+1.478,r*.094,n-1.24,.039,ys,0,!0),s(h,n*.52,i+1.517,r*.097,.082,.037,da))}o(t,n,i,r+.31,.85,3.19,r+.29,.21,3621979),s(t,n+.81,i,r+.43,.12,.26,pn);for(let c=0;c<8;c++){let h=t+r*(c-3.5)/8;l([h,n,i+1.59],[h,n+.83,i+.11],.026,da)}s(t+.23*r,n+.39,i-.2,.36,.94,.41,6895928)}function L4(e,t,i){let r=et(e,t,-.61,i),n=ft(r);for(let a=-7;a<=7;a++){let s=Math.abs(a)/7,o=1.59-s**3*.89;n.block(0,0,.296*a,o,.43+.28*s,.302,Ii),n.block(0,.4+.28*s,.296*a,o,.12,.304,11817520),n.block(0,.52+.28*s,.296*a,o,.07,.304,13276506)}return n.block(0,.54,0,1.23,.76,1.46,8933444),n.block(0,.87,0,1.25,.31,1.48,ys,0,!0),n.block(0,1.19,0,1.43,.17,1.71,da),n.block(.12,1.35,-.18,.43,.45,.47,11875636),n.beam([0,.64,1.06],[0,2.3,1.06],.039,13737570),n.beam([0,2.21,1.08],[0,.79,-1.83],.014,Ii),Vn(r,n,0,1.95,1.08,.44,ys,!1),n.flush(),a=>{r.rotation.y=-.46+Math.cos(a*.32)*.046,r.rotation.z=Math.sin(a*1.42)*.043,r.position.y=-.62+.049*Math.sin(a*1.84)}}function fc(e,t,i,r,n){e.block(t,i,r,n,n,n,10048306);for(let a of[-1,1])e.block(t+a*n*.41,i,r+n*.52,.081,n,.07,13079383),e.block(t,i+n*(.5+.39*a),r+n*.52,n,.089,.07,13603412);e.beam([t-n*.34,i+.07,r+n*.54],[t+n*.34,i+n-.07,r+n*.54],.071,15510883,!1,!0);for(let a=-1;a<2;a++)e.block(t+a*n*.33,i+n,r,n*.302,.023,n*.98,11892040)}function I4(e,t){let i=rc(.115,1.12,.44,.92),r=wt(0,1,0),n=wt();return e.add(i),(a,s,o)=>{n.subVectors(t,a),i.scale.y=n.length()+o,i.quaternion.setFromUnitVectors(r,n.normalize()),i.position.copy(t).addScaledVector(n,-i.scale.y*.5),i.material.uniforms.power.value=s,i.visible=s>.001}}function g1(e,t,i){let r=ti(901),n=ft(e),a=ms(e,464171,2711685,16756582,-.56,-13.5,!0),s=c1(e,t),o=t?2.89:4.69,{beam:l,block:c,drum:h}=n,d=et(e),f=ft(d),x=l1(d,f,o);f.flush(),d.traverse(Hn),c(0,-1,-6.8,36,1.15,4.44,1976634),c(0,.09,-6.8,36,.18,4.56,3293261);for(let E=0;E<45;E++)c(E*.8-17.6,0,-4.52,.49,.23,.18,E%2?pn:Ii);let v=et(e,0,.08,-1.91);v.scale.set(1,.798,.652);let m=ft(v),g=R4(v,m);Fd(m,1.96,-6.78,3.78,1.99,pc),Fd(m,-5.51,-6.86,4.44,2.25,6374231),Fd(m,10.08,-7.47,4.8,1.75,5325139),h1(m,6,-6.46,-1),h1(m,-9.36,-6.4,1);for(let E=-7;E<=7;E++){let w=E*1.77;E%3===0&&Vn(v,m,w,(.27-v.position.y)/v.scale.y,-4.69,.81,16763494,!0,!0),Math.abs(E)>3&&(fc(m,w,.269,-5.05,.81),E%3===0&&fc(m,w,1.08,-5.05,.71))}m.flush();let u=[];for(let E of[-1,1]){c(E*o,-.254,3.62,2.47,.29,16.95,4074293);for(let w=0;w<m1;w++){let T=Od+p1*w;c(E*o,d1,T,2*zd,f1,Bd*2,kt(w%2?7164512:8610134,.82+r()*.24));for(let C of[-1,1]){let R=E*o+C*1.11;c(R,.156,T,.028,.011,.041,pn),w%5===1&&(h(R,-.9,T,.128,1.51,4730422,9),h(R,.44,T,.142,.097,12552791,9),h(R,.56,T,.133,.06,13146986,9))}if(w%5===1&&w<46){let C=E*(o+1.11),R=.459,A=[C,R-.26,T+.9];l([C,R,T],A,.029,u1),l(A,[C,R,T+1.8],.029,u1)}}for(let w=0;w<7;w++){let T=E*(o+1.62+r()*.45),C=1.4*w-1.45;w===3||w===4||(c(T,-.34,C,1.44,.46,1.35,7818040),fc(n,T,.13,C,.88),w===2&&fc(n,T,1.04,C,.64))}for(let w of[-3.7,3.32,9.31])C4(e,n,E,o,w);t||u.push(L4(e,8.9*E,2.25+E*1.3))}for(let E of[-2.79,9.37]){c(0,-.315,E,o*2,.36,1.48,5388354);let w=2*o-2.61,T=Math.round(w/.36);for(let C=0;C<T;C++)c((C-(T-1)/2)*w/T,.041,E,w/T-.009,.117,1.52,C%2?7492966:5588054);for(let C of[-1,1])for(let R=0;R<10;R++){let A=(R-4.5)*w/10;c(A,.167,E+C*.69,w/10,.048,.1,R%2?15643481:3880768)}}let y=i.map(E=>{let w=E.x-.89*E.side,T=E.z+.22;n.block(w,.16,T,.169,.24,.28,Ii);let C=et(e,w,.4,T),R=ft(C);return R.block(0,0,0,.14,.16,.24,ys,0,!0),R.flush(!1),qt(C,0,.08,0,1.16,16763248,.5)});n.flush();let p=wt(0,.38,1),_=I4(e,g.source),M=qt(e,0,0,0,1.25,16762734,.17),b=ii(e,0,mc+.007,0,2.38,2.38,16764549,0),S=0;return{floor:()=>.188,step(E,w){let T=s(E,w);x(E),a(E,T,w),u.forEach(z=>z(E));let C=i[w.focus],R=!C&&!w.still&&w.state==="waiting",A=R?Math.sin(E*.42):0,L=C||{x:A*(o+1.04)-.7*A*A,z:1-5.04*A*A+.13*A},P=w.height||1.94,U=wt(L.x,C?.188+P*.58:.38+1.9*A*A,L.z),O=w.still||w.snapLights?1:1-Math.exp(-6.6*w.dt);p.lerp(U,O),g.aim(p);let I=Math.hypot(p.x-L.x,p.z-L.z);if(S=ht(S,C?.45:R?.36:.21,O),_(p,S*(1-w.shot*.31),C?P*.54:1),w.cast)for(let z of w.cast){let V=z.head.material.userData.keyLight;if(V.w=0,z.i!==w.focus||z.vacant)continue;let $=g.source.clone().sub(U).normalize();V.set($.x,$.y,$.z,(1-Oe(I/1.45))*.82)}return M.position.copy(p),M.material.opacity=C?.1*(1-Oe(I/1.5)):0,g.halo.material.opacity=(.63+.066*Math.sin(E*1.22))*(1-w.shot*.54),b.position.set(p.x,mc+.007,p.z),b.material.opacity=C?.48*(1-Oe(I/.67)):0,y.forEach((z,V)=>{z.material.opacity=ht(z.material.opacity,V===w.focus?.65:.05,O)}),T}}}function v1(e){let t=et(e.right,0,-.427,.028),i=et(t),r=ft(i);r.block(0,-.087,.12,.148,.151,.52,3158335),r.block(0,.044,.166,.164,.125,.69,14082787),r.block(0,.072,.49,.142,.084,.134,5595770),r.block(0,.079,.57,.087,.072,.025,2303546),r.block(0,-.241,-.02,.118,.25,.151,6895149),r.block(0,-.153,.177,.063,.082,.11,pn),r.block(0,.17,.426,.053,.036,.035,Ii),r.block(0,-.011,.055,.17,.061,.381,pn),r.flush();for(let a of i.children)a.material=e.right.material;i.scale.setScalar(1.23),t.visible=!1;let n=et(i,0,.084,.61);return{wrist:t,hand:i,tip:n}}function x1(e,t){let i=[];function s(p){t.block(p,.464+1.02,-3.13,.195,.55,.076,3351347);for(let w of[.464+1.071,.464+1.49])t.block(p,w,-3.13+.046,.091,.046,.027,12880970);t.beam([p,.464+1.16,-3.13],[p,.464+1.35,-3.13+.3],.046,3351347),t.beam([p,.464+1.31,-3.13],[p,.464+1.35,-3.13+.3],.037,3351347),t.beam([p,.464+.94,-3.13+.19],[p,.464+1.73,-3.13+.378],.058,7880755,!1,!0),t.drum(p,.464+1.285,-3.13+.272,.096,.106,3351347,8),t.drum(p,.464+1.58,-3.13+.353,.085,.197,3351347,8,.161),t.drum(p,.464+1.636,-3.13+.354,.126,.046,12880970,8,.142),t.drum(p,.464+1.764,-3.13+.365,.162,.069,3351347,8,.176);for(let w=0;w<5;w++){let T=w*Lt/5,C=.133*Math.cos(T),R=.133*Math.sin(T);t.drum(p+C,.464+1.791,-3.13+.36+R,.026,.109,12880970,5,.011)}let b=1.809+.464,S=qt(e,p,b+.239,-3.13+.418,2.52,16747301,.68),E=qt(e,p,b+.03,-3.13+.246,2.94,16349212,.31);i.push({x:p,y:b,z:-3.13+.356,halo:S,light:E,seed:i.length*2.37,power:1})}let o=new ei,l=new Qt(new Float32Array(1080),3).setUsage(un),c=new Qt(new Float32Array(l.array.length),3).setUsage(un);o.setAttribute("position",l),o.setAttribute("color",c),o.setAttribute("normal",new Qt(new Float32Array(l.array.length),3));let h=new Ot(o,new hn({vertexColors:!0,side:ci}));h.frustumCulled=!1,e.add(h);let d=new Ve(16732950),f=new Ve(16755995),x=new Ve(16766023),v=new Ve(16774318),m=0,g=(p,_,M,b)=>{l.setXYZ(m,p,_,M),c.setXYZ(m,b.r,b.g,b.b),m++};function u(p,_,M,b,S,E,w,T){for(let R=0;R<5;R++){let A=Lt*R/5,L=Lt*(R+1)/5,P=p+S*Math.sin(A),U=M+S*Math.cos(A),O=p+S*Math.sin(L),I=M+S*Math.cos(L),z=_+.32*b,V=E*.23;g(P,_,U,w),g(O,_,I,w),g(P+V,z,U,w),g(P+V,z,U,w),g(O,_,I,w),g(O+V,z,I,w),g(P+V,z,U,w),g(O+V,z,I,w),g(p+E,_+b,M-.031,T)}}function y(p,_){m=0;for(let M of i){let{x:b,y:S,z:E,seed:w}=M,T=_.still?1:Oe((_.age-.118)/.315);_.state==="lose"?M.power=1-T:_.still||_.dt===0?M.power=1-_.loss:M.power+=(1-M.power)*(1-Math.exp(-7*_.dt));let C=.082*Math.sin(p*9.22+w)+.064*Math.sin(p*14.7+.71*w),R=Math.sin(2.36*p+.37*E)*.071+.049*Math.sin(p*6.34+w),A=M.power*1.055,L=A*(.558+C+_.march*.081),P=A*.129;M.halo.material.opacity=M.power*(.72+C+_.march*.15),M.light.material.opacity=M.power*(.29+C*.39),!(A<.008)&&(u(b,S,E,L,P,A*(.084+R),d,f),u(b-P*.695,S,E+.018,L*(.67-.96*C),P*.56,A*(-.071+R),f,d),u(b+P*.792,S,E+.041,L*(.49+.81*C),P*.47,A*(.086+R),x,f),u(b,S+.013,E+P*.74,L*.682,P*.608,A*(.032+R*.61),v,x))}h.visible=m>0,o.setDrawRange(0,m),m&&(l.needsUpdate=!0,c.needsUpdate=!0)}return{sconce:s,update:y}}function _1(e,t,i){let r=new ei,n=new Float32Array(t*56*9),a=new Float32Array(n.length),s=new Qt(n,3).setUsage(un),o=new Qt(a,3).setUsage(un),l=new Qt(new Float32Array(n.length),3);r.setAttribute("position",s),r.setAttribute("color",o),r.setAttribute("normal",l);let c=new Ot(r,new hn({vertexColors:!0,side:ci}));c.frustumCulled=!1,e.add(c);let h=(i?[1183266,3019819,4594486,8793155,2496565,12272208]:[3156803,16048036,16773327,12695731,6842757,16755516]).map(v=>new Ve(v)),d=0;function f(v,m,g,u){let y=h[u];for(let p of[v,m,g])s.setXYZ(d,p.x,p.y,p.z),o.setXYZ(d,y.r,y.g,y.b),d++}function x({x:v,y:m,z:g,yaw:u,bank:y,scale:p,beat:_,fold:M}){let b=Math.cos(u),S=Math.sin(u),E=Math.cos(y),w=Math.sin(y),T=(I,z,V)=>{let $=E*I-w*z;return{x:v+p*(b*$+S*V),y:m+p*(w*I+E*z),z:g+p*(b*V-S*$)}},C=T(0,.099,.241),R=T(0,-.141,.034),A=T(0,.129,-.073),L=T(0,.016,-.412),P=Math.sin(_),U=Math.cos(_-.43),O=1-M;for(let I of[-1,1]){let z=(N,me,Ee)=>T(I*N,me,Ee),V=z(.129,.01,.035),$=z(i?.125:.188,-.064,i?-.4:-.57);f(R,C,V,0),f(V,C,A,1),f(R,V,$,i?0:3),f(A,V,$,i?4:1),f(L,$,A,0),i?(f(z(.101,.048,.132),C,z(.119,.259,.092),0),f(z(.101,.052,.119),z(.115,.231,.106),A,2)):(f(z(.065,.066,.19),C,T(0,.046,.39),5),f(R,z(.061,-.205,0),z(.108,-.207,.065),0));let K=(N,me,Ee)=>z(ht(.09+(N-.1)*.086,N,O),ht(.05-N*.106,me+(.26+.71*N)*P*N*.64,O),ht(.08-N*.546,Ee+.11*N*U,O)),xe=K(.36,.204,.065),ue=K(.596,.29,.179),W=K(1.04,i?.051:.172,-.269),Q=K(.824,i?.033:.08,-.195),se=K(.72,i?-.123:.043,-.348),pe=K(.534,i?-.039:.013,-.213),Z=K(.421,i?-.174:.014,-.357),ee=K(.285,-.091,-.224);f(V,xe,ee,1),f(ee,xe,ue,i?1:2),f(ee,ue,Z,i?0:3),f(Z,ue,pe,i?1:3),f(ue,pe,se,i?2:4),f(ue,se,Q,i?1:0),f(ue,Q,W,i?0:4);let ie=K(.592,.248,.126);f(V,xe,ie,2),f(xe,ue,ie,i?3:1),f(ue,W,ie,i?3:4)}}return v=>{d=0;for(let m of v)m&&m.scale>.003&&x(m);c.visible=d>0,r.setDrawRange(0,d),d&&(s.needsUpdate=!0,o.needsUpdate=!0)}}var Tr=ti(143705),b1=Array.from({length:32},(e,t)=>({start:.46+t*.047+Tr()*.109,life:1.14+.41*Tr(),x:(Tr()-.5)*.51,y:1.886+.193*Tr(),z:-3.98-.14*Tr(),arc:2.81+Tr()*4.97,rise:.61+Tr()*2.48,side:t%2?-1:1,depth:4.38+Tr()*1.31,seed:Tr()*Lt,speed:21+Tr()*10,size:.167+Tr()*.119+(t%7===4?.076:0)}));function P4(e){let t=[];for(let i of b1){let r=(e-i.start)/i.life;if(r<0||r>1)continue;let n=Math.sin(r*9+i.seed),a=Oe((r-.06)/.69),s=i.size*(.68+.81*a)*Oe(r/.09)*(1-Oe((r-.813)/.187)),o=i.x+i.side*(i.arc*r**1.62+n*.17*a),l=i.y+1.39*r+i.rise*r**1.71+.133*a*Math.sin(14*r+i.seed),c=i.z+r*i.depth;t.push({x:o,y:l,z:c,scale:s,beat:r*i.speed+i.seed,fold:0,yaw:i.side*(.078+.47*a),bank:i.side*(.14+.29*n)})}return t}var y1=[[-1.65,3.32,-3.65],[1.65,3.32,-3.65],[-3.55,2.65,-5.61],[3.55,2.65,-5.61],[-.55,3.32,-3.65],[1.1,3.32,-3.65]];function D4(e){return[0,1,2,3].map(t=>{let i=11.6+t*.95,r=e/i+[.095,.017,.578,.857][t],n=Math.floor(r),a=(r-n)*i,s=t<2?t:4+t%2,o=t<2?3-t:2+t%2,l=y1[n%2?o:s],c=y1[n%2?s:o],h=3.11+t*.18,d=Math.min(1,a/h),f=Oe(d),x=Math.sin(d*Rt),v=Oe(d*8)*(1-Oe((d-.81)/.19)),m=x*(1.35+t*.22)+v*.072*Math.sin(e*10.4+t),g=Math.sign(c[0]-l[0]);return{x:ht(l[0],c[0],f),y:ht(l[1],c[1],f)+m+.075,z:ht(l[2],c[2],f)+x*(1.69+.22*t),yaw:g*(.72+v*.52)+.13*Math.sin(e*1.84+t),bank:v*Math.cos(Rt*d)*.246,scale:.368+t*.021,beat:e*(11.38+t*.47)+t*.531,fold:1-v}})}function M1(e){let t=_1(e,b1.length,!0),i=_1(e,4,!1);return(r,n)=>{let s=(n.still?0:1-Oe(n.shot*2.2))*(1-Oe(n.loss*2));i(s>0?D4(r).map(o=>({...o,scale:o.scale*s})):[]),t(!n.still&&n.state==="lose"?P4(n.age):[])}}function S1(e,t){let i=-t-8;return-.28+Math.min(4,i*.206)+.56*Math.sin(e*.39+t*.33)+.26*Math.sin(e*.82-t*.27)+.33*Math.cos(e*.24-t*.69)}function w1(e){let t=et(e),i=ti(2702),r=ft(t),{drum:n,beam:a,stone:s,tri:o}=r,l=(d,f,x,v,m)=>{n(d,f-.38*v,x,.081*v,1.19*v,3157303,5,.047*v);let g=4;for(let u=0;u<g;u++){let y=(.56-.083*u)*v,p=f+(.18+.38*u)*v,_=i()*Rt;n(d,p,x,y,v*(.81-.031*u),kt(m,.82+u*.136),7,y*.09,!1,_),n(d,p-.07*v,x,y*.65,v*.11,kt(m,.57),7,y*.97,!1,_)}},c=(d,f,x,v,m)=>{n(d,f-.37,x,.136*v,1.48*v,4928561,5,.073*v);for(let g=0;g<5;g++){let u=g*Lt/5,y=d+Math.cos(u)*v*.41,p=x+Math.sin(u)*v*.44;a([d,f+.36*v,x],[y,f+.87*v,p],.041*v,3681589),s(y,f+(1.06+i()*.31)*v,p,.54*v,.65*v,.61*v,kt(m,.82+i()*.42),u)}s(d,f+1.52*v,x,.724*v,.72*v,.71*v,kt(m,1.38),.29)};for(let d=-30;d<30;d++)for(let f=0;f<21;f++){let x=(m,g)=>[m*1.55,S1(m*1.55,-7.3-g*1.36),-7.3-g*1.36],v=kt(f<3?4607285:1851205,.8+i()*.4);o([x(d,f),x(d+1,f),x(d+1,f+1)],v),o([x(d+1,f+1),x(d,f+1),x(d,f)],v)}let h=[{z:-22,h:2.19,t:[2504275,2570581,3230050],step:2.25},{z:-18.4,h:2.08,t:[2374222,2048075,3560298],step:1.87},{z:-15.45,h:1.85,t:[1786184,1261123,2511708],step:1.37},{z:-13.12,h:1.72,t:[2115396,3434078,1851717],step:1.14},{z:-11.28,h:1.51,t:[2318667,2314572,2643027],step:1.05},{z:-9.55,h:1.23,t:[3428161,4285255,6321990],step:1.18}];for(let[d,f]of h.entries())for(let x=-28;x<28;x+=f.step*(i()*.43+.78)){let v=f.z+i()*1.33-.5,m=S1(x,v)-.15,g=f.h*(.54+i()*.58+Math.abs(Math.sin(x*.47))*.3),u=f.t[Math.floor(i()*3)];d>2&&i()<.23&&Math.abs(x)>3.8?c(x,m,v,g*.92,i()>.5?10764330:11363113):l(x,m,v,g,u)}for(let d of[-1,1])for(let f=0;f<42;f++){let x=d*(11+i()*13),v=-7.5+i()*5.4,m=.69+i()*1.78;s(x,-.44,v,m*1.31,m*.96,m*1.34,4542794,f),f%6===0?c(x,.31,v,m*.72,12609585):l(x,.12,v,m*.78,f%2?2311236:3366226)}r.flush(!1)}var vc=11569266,bs=16768930,E1=16761699,cr=14660708,U4=2574195,A1=2303044,k4=3746881,N4=7970130,wo=[6247523,5785172,7953764,7692139,9663331];function fa(e,t,i,r,n,a,s,o=!1){let{drum:l,box:c,block:h,beam:d}=e,f=10,x=i+a;l(t,i,r,n*1.12,.41,8938588,f,n),l(t,i+.4,r,n,a-.38,13872518,f,n*.91),l(t,x-.32,r,n*.96,.095,14922603,f,n*1.04),l(t,x-.1,r,n*1.05,.16,bs,f,n*1.18),l(t,x+.06,r,n*1.19,.14,A1,f,n*1.26),l(t,x+.18,r,n*1.26,.09,cr,f,n*1.25);for(let m=0;m<f;m++){let g=(m+.5)*Lt/f,u=Math.cos(g),y=Math.sin(g),p=t+n*.9*y,_=r+n*.9*u;h(p,x-n*1.38,_,n*.25,n*.88,n*.05,k4,g),(m%3||o)&&h(p+y*.027,x-n*1.29,_+u*.027,n*.13,n*.65,n*.052,E1,g,!0),a>2.55&&(h(p,x-n*2.5,_,n*.21,n*.47,n*.11,6047829,g),h(p+y*.065,x-n*2.5,_+u*.065,n*.08,n*.4,n*.03,16760938,g,!0))}for(let m=0;m<3;m++)l(t,i+.5+m*.27,r,n*(1.01-m*.008),.038,11831657,f);for(let m=0;m<f;m+=2){let g=Lt*m/f;h(t+n*.977*Math.sin(g),i+.06,r+n*.977*Math.cos(g),.12,a-.37,.16,14335125,g)}let v=x+.27;l(t,v,r,n*1.25,s*.26,U4,f,n*.77),l(t,v+.26*s,r,n*.79,s*.68,3101827,f,n*.11);for(let m=0;m<4;m++){let g=.29+m*.143,u=n*(.8-(g-.26)*1.016);l(t,v+g*s,r,u+.025,.057,4612487,f,u+.015)}l(t,v+.94*s,r,n*.145,.2,cr,f,.01);for(let m=0;m<f;m+=2){let g=m*Lt/f,u=(y,p)=>[t+Math.sin(g)*n*p,y,r+Math.cos(g)*n*p];d(u(v,1.252),u(v+s*.26,.795),.018,cr),d(u(v+s*.26,.795),u(v+s*.94,.11),.016,cr)}return l(t,v+s,r,.025,o?.72:.29,16170337,6,.018),v+s}function F4(e,t,i,r,n,a){let{block:s}=e;s(t,r,a,i,n,1.44,vc),s(t,r+n-.18,a,i+.1,.15,1.54,bs),s(t,r+n-.4,a,i+.11,.12,1.58,9267029);for(let l=0;l<6;l++)for(let c=0;c<12;c++){if((l+5)*(c+11)%4===0)continue;let h=t-i/2+(c+.5+l%2*.38)*i/12;s(h,r+.12+l*.34,a+.721,.46,.31,.022,kt(11834240,.81+(c+36)*l%13*.028))}let o=Math.max(1,Math.round(i/.64));for(let l=0;l<o;l++){let c=t-i/2+(l+.5)*i/o;s(c,r+n,a+.54,.36,.42,.46,14859405),l%2===1&&(s(c,r+.55,a+.735,.14,.68,.06,4666440),s(c,r+.68,a+.77,.066,.45,.04,16495441,0,!0),s(c-.54,r,a+.81,.18,n-.45,.29,13411451))}}function T1(e,t,i,r,n,a,s){e.block(t,i-a,r,n,a,.044,s),e.tri([[t-n*.5,i-a,r+.001],[t+n*.5,i-a,r+.001],[t,i-a-.35,r+.001]],s),e.block(t,i,r,n+.24,.08,.12,cr);for(let l of[-1,1])e.block(t+l*(n*.5-.04),i-a,r+.031,.033,a,.023,cr);let o=i-a*.49;e.tri([[t,o+.28,r+.034],[t-.129,o,r+.034],[t,o-.28,r+.034],[t+.129,o,r+.034]],bs,!0),e.block(t,o-.02,r+.04,.43,.04,.025,cr)}function z4(e,t,i){let{block:n,drum:a,beam:s}=t;for(let b of[-1,1]){F4(t,5.8*b,6,.33,2.66,-4.65-1.5),fa(t,5.72*b,.24,-4.65-1.33,.88,3.26,1.46),fa(t,9.83*b,.09,-4.65-1.98,1.1,3.14,2),fa(t,3.5*b,.37,-4.65-2.37,.62,3.65,1.83),n(1.96*b,.31,-4.65,1.16,3.25,2.35,12884597),n(1.7*b,.33,-4.65+1.26,.32,2.14,.44,15710845),n(1.7*b,2.28,-4.65+1.25,.48,.18,.62,bs),n(1.64*b,.28,-4.65+1.3,.47,.35,.61,vc);let S=fa(t,2.58*b,.34,-4.65+.05,.72,3.12,1.67);i.push(bo(e,2.58*b,S+.32,-4.65,11872056,.76,.32,b)),T1(t,b*2.58,3.02,-4.65+.82,.65,1.17,9450308)}n(0,3.15,-4.65,3.8,.6,2.84,11831141),n(0,3.74,-4.65,4.52,.19,2.45,12292202),t.roof(0,3.92,-4.65-.1,4.19,1.21,1.85,3.51,.16,2111589),n(0,5.13,-4.65-.12,3.77,.08,.19,cr);for(let b=-2;b<=2;b++){let S=b*.73;n(S,4.02,-4.65+.71,.38,.52,.21,13078627),n(S,4.14,-4.65+.84,.18,.29,.065,E1,0,!0),t.roof(S,4.54,-4.65+.68,.52,.26,.61,.12,.18,3161438)}for(let b of[-1,1])T1(t,b*1.85,3.78,-4.65+1.32,.54,1.31,10039602);t.tri([[-.25,3.55,-4.65+1.57],[0,3.81,-4.65+1.57],[.25,3.55,-4.65+1.57],[0,3.26,-4.65+1.57]],16764785,!0);for(let b=-3;b<=3;b++)n(b*.55,3.91,-4.65+1,.33,.32,.52,13014897);n(0,3.385,-4.65,3.04,.2,2.27,12028529);for(let b=0;b<21;b++){let S=Rt*b/21,E=Rt*(b+1)/21,w=(T,C)=>[C*Math.cos(T),2.02+C*Math.sin(T),-4.65+1.465];t.tri([w(S,1.36),w(S,1.6),w(E,1.6),w(E,1.36)],b%2?16305807:13931367)}gs(t,0,1.99,-4.65+1.175,1.36,.28,.5,16306331,17);let o=et(e),l=ft(o),c=-4.65-.5;l.block(0,.21,c,2.78,3.09,.12,13525293,0,!0);for(let b=0;b<8;b++)l.block(0,.293+b*.075,-4.65+.82-b*.175,2.67,.091,.191,kt(16762485,.74+b*.045),0,!0),l.block(0,.369+b*.075,-4.65+.921-b*.175,2.5,.016,.015,16768920,0,!0);let h=[];for(let b=0;b<25;b++){let S=Rt*b/24;h.push([1.12*Math.cos(S),1.96+1.12*Math.sin(S),c+.08])}l.tri(h,16764006,!0),l.block(0,.86,c+.063,2.23,1.11,.04,16762213,0,!0);let d=[];for(let b of[-1,1]){for(let T=0;T<3;T++){let C=b*(.69+.237*T);l.block(C,.865,c+.147,.11,1.24-.053*T,.099,11818795),l.block(C,.87,c+.204,.027,1.18,.021,16771730,0,!0)}let S=et(e,b*1.332,.285,-4.65+1.112);d.push({leaf:S,sign:b});let E=ft(S),w=-b;for(let T=0;T<7;T++){let C=(T+.5)*.19,R=1.77+Math.sqrt(Math.max(.025,1.355**2-(1.332-C)**2));E.block(w*C,0,0,.19,R,.115,T%2?6896948:7685688),E.block(w*(C-.092),.002,.06,.009,R-.004,.011,4926514)}for(let T=0;T<3;T++){E.block(w*.664,.22+T*.72,.082,1.328,.103,.078,3220787);for(let C of[.185,.53,.89,1.18])E.block(w*C,.238+T*.72,.131,.064,.064,.035,cr)}E.block(w*1.301,0,.08,.058,3.08,.071,cr),E.drum(w*1.1,.897,.156,.086,.155,cr,6),E.flush()}for(let b=0;b<8;b++){let S=b*Rt/4,E=(w,T)=>[T*Math.cos(w),1.95+T*Math.sin(w),c+.177];l.tri([E(S,0),E(S-.28,.253),E(S,b%2?.39:.606),E(S+.28,.253)],16773045,!0)}l.flush(!1);let f=o.children.map(({geometry:b,material:S})=>{let E=b.getAttribute("color"),w=E.array.slice(),T=new Float32Array(w.length);for(let C=0;C<w.length;C+=3){let R=w[C+1],A=b.getAttribute("position"),L=A.getY(C/3),P=A.getX(C/3),U=(1-.49*Math.min(1,Math.abs(P)/1.2))*(1-.21*Math.min(1,Math.abs(L-1.65))),O=R>.79,I=R>.68;T[C]=S.isMeshBasicMaterial?O?.045:I?.97:(.082+1.43*R*R)*U:.078,T[C+1]=O?.002:I?.089:.006+.016*R,T[C+2]=O?.018:I?.052:.031+.033*R}return{paint:E,gold:w,crimson:T}}),x=-1,v=new Ve(16719941),m=new Ve(16749363),g=qt(e,0,2.52,-4.65+1.61,5.38,16713254,0),u=[-1,1].map(b=>qt(e,b*1.17,1.77,-4.65+1.57,2.14,16714274,0));for(let b=0;b<11;b++){let S=Lt*b/11,E=Lt*(b+1)/11,w=(T,C)=>[Math.cos(T)*C,4.59+Math.sin(T)*C,-4.65+.98];t.tri([w(S,0),w(S,.42),w(E,.42)],b%2?14977848:16768124,!0),s(w(S,.43),w(E,.43),.047,cr),s(w(S,.05),w(S,.4),.022,A1)}for(let b of[-1,1]){for(let S=0;S<4;S++){let E=b*(3.21+S*.62);n(E,.33,-4.65-.68,.42,1.71,.21,6768199),n(E,.58,-4.65-.56,.28,1.27,.1,3745081),n(E,.66,-4.65-.503,.17,1.07,.04,16757580,0,!0),n(E,1.15,-4.65-.473,.19,.061,.03,7422516),gs(t,E,2.05,-4.65-.67,.18,.057,.25,bs,7)}for(let S=0;S<23;S++){let E=b*(2.92+S*.19),w=1.81+.3*Math.sin(S*.73);S%4&&t.stone(E,w,-4.65-.71,.17,.42+.14*(S%3),.17,S%3?4544306:8623432,S*.41)}}let y=qt(e,0,1.58,-4.65+1.63,5.1,16753203,.1),p=ii(e,0,.39,-4.65+2.38,5,4,16756304,.24),_=new Km(16749363,4.5,6,1.35);e.add(_),_.position.set(0,1.9,-4.65+2.35),n(-.44,.44,-4.65-2.22,4.75,3.83,2.29,vc),t.roof(-.44,4.23,-4.65-2.22,4.92,.68,2.4,4.49,.1,3425643),fa(t,1.22,.54,-4.65-2.57,.74,3.72,1.87);let M=fa(t,-.74,.32,-4.65-1.8,.96,4.98,1.96,!0);return i.push(bo(e,-.74,M+.72,-4.65-1.8,12595768,1.27,.5)),fa(t,-1.23,.31,-4.65-3.22,.52,3.8,1.24),(b,S,E,w,T)=>{if(E!==x){for(let{paint:A,gold:L,crimson:P}of f){for(let U=0;U<L.length;U++)A.array[U]=ht(L[U],P[U],E);A.needsUpdate=!0}x=E,_.color.copy(m).lerp(v,E),y.material.color.copy(_.color),p.material.color.copy(_.color)}for(let{leaf:A,sign:L}of d)A.rotation.y=-L*S*1.448;let C=T?0:Oe((w-.14)/.61)*(1-Oe((w-1.13)/1.47)),R=E*S*(.63+.33*C+(T?0:.04*Math.sin(b*5.4)));y.material.opacity=(.111+.37*S)*(1-.7*E),p.material.opacity=.16+S*.68,g.material.opacity=R*.35,u.forEach(A=>A.material.opacity=R*.3),_.intensity=2+S*(8.15-3.1*E)+R*4.4}}function gc(e,t,i,r,n,a){e.drum(t,i,r,.12*n,n*.7,4664628,6);let s=a(),o=s>.72?[1453628,1593420,2650196]:s>.26?[1455672,2122583,5870940]:[2702660,3234640,5864257];for(let l=0;l<3;l++)e.drum(t,i+(.29+l*.46)*n,r,(.65-.12*l)*n,(.99-.07*l)*n,o[l],7,0,!1,a()*.82)}function O4(e,t,i,r,n,a){e.drum(t,i,r,.19*n,n*1.46,7355698,6,.12*n);for(let s=0;s<5;s++){let o=s*Lt/5,l=Math.cos(o)*.51*n,c=Math.sin(o)*.52*n;e.beam([t,i+.66*n,r],[t+l,i+1.32*n,r+c],.074*n,6108463),e.stone(t+l,i+1.45*n,r+c,.71*n,.7*n,.74*n,s%2?12143661:14709293,o)}e.stone(t,i+1.94*n,r,n*.91,.79*n,n*.9,15834425,.22);for(let s=0;s<5;s++)e.stone(t+(a()-.5)*n*1.55,i+(1.82+a()*.4)*n,r+(a()-.5)*n*1.6,n*.39,n*.31,n*.45,16760149,s)}function C1(e,t){w1(e);let i=ft(e),r=ti(181),n=[],a=x1(e,i),{block:s,drum:o,beam:l}=i,c=ms(e,869984,4230297,16562544,-.77,-9.95),h=et(e,0,.07,0),d=ft(h),f=z4(h,d,n),x=M1(e);for(let p of[-1,1])a.sconce(p*2.054);d.flush(),h.scale.set(1,.766,1),s(0,-2.3,-6.24,22,2.61,5.54,7821413),s(0,.24,-5.15,20,.09,4.2,10912103);for(let p=0;p<11;p++){let _=.34-p*.026;for(let M=-2;M<=2;M++)s(M*1.01,_-.15,-3.18+.34*p,.995,.15,.33,kt(14923136,.83+r()*.21));s(0,_+.012,-3.18+.34*p,2.69,.012,.338,8991549);for(let M of[-1,1])s(1.178*M,_+.026,-3.18+.34*p,.053,.012,.336,14987105);for(let M of[-1,1])p===2||p===3||(s(M*2.61,_-.38,-3.18+p*.34,.32,.63,.35,9925471),s(M*2.61,_+.23,-3.18+p*.34,.39,.12,.35,15118464))}for(let p of[-1,1]){let _=t?4.82:6.52,M=.5*(_+2.45);s(M*p,-.74,-2.55,_-2.4,.95,2.13,7229522);for(let b=0;b<5;b++){let S=-3.41+b*.416;s(p*M,.143,S,_-2.45,.14+(4-b)*.02,.403,b%2?11637880:11438196)}s(p*M,.126,-1.39,_-2.45,.27,.22,14267261);for(let b=0;b<5;b++){let S=p*(2.86+b*(_-3.26)/4);s(S,.32,-1.38,.22,.26,.21,13410418)}ii(e,p*(_-.9),.357,-2.4,2.82,2.16,16760648,.22)}let v=t?4.94:8.44,m=t?11.35:9.3;s(0,-1.43,(m+.02)*.5,v*2,1.48,m+.18,7498072),s(0,.033,(m+.02)*.5,v*2,.046,m+.18,6516300);let g=Math.ceil(m/.58);for(let p=0;p<g;p++){let _=.18+p*.58;for(let M=-11;M<=11;M++){let b=(M+(p%2?.5:0))*.805;if(Math.abs(b)>v-.31)continue;let S=Math.abs(b),E=S<2.09||[.8,4.45,7.86].some(C=>Math.abs(_-C)<1.15),w=E?10649712:6709611,T=Math.abs(S-2.13)<.29;S>v-1.3&&!E&&r()<.43||s(b,.076,_,.804,.04+r()*.013,.578,kt(T?11769461:w,.86+r()*.24))}}for(let p=0;p<18;p++)for(let _ of[-1,1]){let M=.34+p*.523;if(M>m)continue;let b=_*1.62;s(b,.132,M,.038,.008,.52,12883552),p%3===0&&s(b,.137,M,.144,.01,.144,14922852,.78539)}let u=t?4.3:3.83;for(let p=0;p<8;p++){let _=p*Rt/4,M=(S,E,w)=>[S*Math.sin(_+E),w,u+S*Math.cos(_+E)],b=p%2?1.31:1.89;i.tri([M(.09,0,.14),M(.62,-.4,.14),M(b,0,.14)],11175783),i.tri([M(.09,0,.14),M(b,0,.14),M(.62,.4,.14)],7624536)}for(let p of[-1,1]){for(let _=0;_<21;_++){let M=-6.95+_*.93,b=p*((M<-.4?10.4:v)+r()*.9),S=M<-.4?1.23:r()*.53;i.stone(b,S-1.7,M,1.6,1.82,1.9,wo[_%5],r()*Rt),i.stone(b,S-.06,M,1.15,.34,1.62,kt(N4,.77+r()*.28),_),(_+(p<0?1:0))%6===1?O4(i,b+p*.37,S,M,.89+r()*.46,r):_%4!==2&&gc(i,b+p*.31,S,M,.75+r()*.72,r)}for(let _=0;_<13;_++){let M=p*(3.3+_*.8);i.stone(M,-.58,-4.18,1.04,1.26,1.09,wo[_%wo.length],r()*3),_%3===1&&M*p>6&&gc(i,M,.49,-4.12,.6+r()*.48,r)}for(let _=0;_<11;_++){let M=.62+_*.89;if(M>m)continue;let b=p*(v-.19);if(s(b,.09,M,.31,.25,.83,8480340),s(b,.34,M,.36,.06,.85,13019e3),_%3===1)for(let S=0;S<8;S++){let E=r()*6.28,w=r()*.63;i.stone(b+Math.sin(E)*w,.26,M+Math.cos(E)*w,.24,.24,.2,kt(6920536,.7+r()*.5),E)}}for(let _ of[.35,3.62,6.93,9.9]){if(_>m)continue;let M=p*(v-.38);s(M,.1,_,.47,.7,.48,vc),s(M,.8,_,.56,.11,.58,bs)}for(let _=0;_<80;_++){let M=p*(v-1.07+r()*1.35),b=r()*m,S=.12+r()*.19;i.stone(M,.126,b,.085,S,.1,r()<.25?16169030:6782542,r()*Lt)}for(let _=0;_<24;_++){let M=p*(1+r()*12);if(i.stone(M,-.99,m+.1+r()*1.8,1.4,1.06+r(),1.79,wo[_%5],r()*Lt),_%6===0){let b=r()+.74,S=!t&&Math.abs(M)<v;gc(i,M,.06,m+1.22,S?.26*b:b,r)}}}for(let p=0;p<27;p++){let _=(r()>.5?1:-1)*(10.8+r()*11),M=r()*13-7;i.stone(_,-.59,M,2,1.3+r()*2,2.8,wo[p%4],r()*Lt),gc(i,_,1.4,M,.77+r()*1.1,r)}i.flush();let y=[];for(let p=0;p<10;p++){let _=(p%2?1:-1)*(.68+r()*.39);ii(e,_,.27,-1.7+r()*.47,.49,.36,16764015,.14)}for(let p=0;p<8;p++){let _=-.16-p*.365,M=Cd(_)+.048,b=ii(e,0,M,_,1.5,.42,16760656,0);y.push(b)}return{floor:Cd,step(p,_){c(p);let M=_.gate||0;f(p,M,_.loss,_.age,_.still),x(p,_),a.update(p,_),n.forEach(b=>b(p)),y.forEach((b,S)=>b.material.opacity=Oe(_.march*1.6-S*.085)*(.46+M*.42)*(1-_.loss))}}}var pa=[{sky:12111615,bounce:12940649,key:16765847,fog:12287364,accent:16761417,light:2.49,ambient:1.03},{sky:7916287,bounce:16755826,key:16766098,fog:480106,accent:6422495,light:1.91,ambient:1.27},{sky:9484525,bounce:6314640,key:10076668,fog:1585738,accent:16758113,light:1.31,ambient:1.08}];function R1(e,t){let i=new as,r=new zn(-12,12,8,-8,.05,120),n=new ss(16770748,2.2),a=wt(),s=new Ve,o=new Ve,l=null;n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:48}),n.shadow.bias=-36e-5,n.shadow.normalBias=.022;let c=new $l(14939391,15438952,1.9),h=new ss(9364223,1.63);h.position.set(4,8,11),i.add(n,c,h);let d=0,f=0,x=0,v=0,m=1,g=!1,u=!1,y=0,p=null,_=0,M=0,b=null,S="",E,w,T,C,R=[],A=[],L=[],P="",U=0,O=-1,I=new Set,z=[],V=[],$=new Set,K=[],xe=0,ue=0,W=0,Q=0,se=!1,pe=0,Z=null,ee=null,ie=!1,N=0,me=null,Ee=!1,Ge=0,he=0,Pe=0,we=0,ve,nt=[],Ce=null,it=0,H=null,D=-1,q=[],ne=null,ce,re=!1,Re=!0,_e=1,$e=0,je=O0(),ye=()=>g?.012:_===0?.097:.038,Me=[C1,o1,g1];function ke(k){let G=k.clone().project(r);return{x:(G.x+1)*d*.5,y:(1-G.y)*f*.5}}function He(){se=!1,ue=ye(),Q=0}function Le(){nt=L.map(le=>({i:le,x:R[le].target.x,height:R[le].height,radius:R[le].radius})),ve=q0(d,f,m,g,u,_,nt,xe);let k=(x+7)/f,G=(v-24)/f,J=Math.max(...A.map(le=>le.z)),te=Math.sin(ve.pitch)*J*m/f;ve.horizon=Math.min(ve.horizon+.038,G-te-.012),ve.top=k,ve.bottom=G,ve.screenFocus=(k+G)*.5+.034,ve.targetH=Math.max(ve.targetH,2.55/Math.max(.36,(G-k)*.75)),Ce&&(Ce.eye=j(Ce.ids))}function st(k,G,J=0){if(ie||Ee){me=null,N=0;return}if(Math.abs(k-N)<1e-4){me=null,N=k;return}me={from:N,to:k,span:G,start:y+J}}function j(k){return J0(ve,_,k.map(G=>({i:G,...A[G],height:R[G].height,radius:R[G].radius})))}function De(k){if(ie||Ee)return;if(!k){if(!Ce)return;if(N<.001){N=0,Ce=me=null;return}(me?.to!==0||me.start>y)&&(st(0,Math.max(.24,.48*N)),me&&(me.eye=Z));return}He();let G=j(k.ids),J=!!(Ce&&Z&&N>5e-4),te=k.action==="speech",le=J?Q0(Z,G):te?.92:Math.max(1.14,1.02+Math.abs(G.angle-ve.yaw)*.49);Ce={...k,eye:G,span:te?1.02:le},J?me={from:N,to:1,start:y,span:le,eye:Z}:(N=0,st(1,le,te?.045:.09))}function Ue(){if(!me||y<me.start)return;let k=Gt((y-me.start)/me.span);me.progress=hc(k),N=ht(me.from,me.to,me.progress),!(k<1)&&(me=null,N===0?Ce=null:Ce&&st(0,Ce.span+.135,Ce.hold))}function Ye(){ve.yaw=xe;let k=Ud(ve,_===0&&!Ce?N:0);if(Z0(k,(xe-ye())*(1-N),_===0&&M>=6,W*(1-N),g),_===0&&!Ce&&he>0){let le=he*Ge*N;k.height*=1+(g?.047:.236)*le,k.ty+=(g?.19:.405)*le}let G=me?.eye,J=me?.recover,te=J&&y<J.start+.44?kd(J.eye,k,hc((y-J.start)/.44)):G?kd(G,me.to===1&&Ce?Ce.eye:k,me.progress||0):Ce?e1(k,Ce.eye,N):k;Z=te,Y0(r,te),i.fog&&(i.fog.color.set(_===0?7828106:pa[_].fog),i.fog.near=te.depth+(_===0?1.7:1.84),i.fog.far=te.depth+(_===0?17:20))}function Se(k,G,J=!0){let te=T.floor(G.z,G.x);k.root.position.set(G.x,te,G.z),k.home=wt(G.x,te,G.z),k.face=-Math.atan2(G.x,8)*.74,k.facing=k.root.rotation.y=k.face,k.target=k.home.clone(),k.start=k.home.clone(),k.mark.position.set(0,.015,0),k.motion=null}function ge(){w&&vs(w),w=et(i),E=Td();let k=pa[_];c.color.set(k.sky),c.groundColor.set(k.bounce),c.intensity=k.ambient,n.intensity=k.light,l=null,h.intensity=_===0?1.91:1.68,h.color.set(_===0?10220031:_===1?8899071:16765081),i.fog=new Nm(k.fog,47.7,69.5),C=t1(w,_,g),A=R0(_,M,g),T=Me[_](w,g,A),R=A.map((G,J)=>{let te=b.seats[J].avatar>=0,le=nc(w,b.seats[J].avatar,P0(_,M,g),_===2);le.i=J,le.vacant=!te;let be=new sa().setFromObject(le.body,!0);return le.height=be.max.y,le.radius=Math.max(.526,(be.max.x-be.min.x)*.55),_===0&&(le.props=i1(le)),_===2&&(le.gun=v1(le),le.body.traverse(Hn)),le.shadow=ii(le.root,0,.012,0,1.34,.89,1839653,.64,!0),le.mark=ii(le.root,0,.03,0,2.9,2.46,k.accent,0),Se(le,G),le}),q=[]}function Xe(k,G,J,te,le=!1){if(!(k>0&&G>0))return;let be=g;d=k,f=G,x=Math.max(0,J),v=f-Math.max(0,te);let Te=le?f+Math.min(214,d*.54):f;g=d/Te<.815||d<535&&d<Te*1.03,u=f<665,m=Math.min(D0(d,Te),(v-x-29)/12.8),m=Math.max(8,m),b&&(be!==g?(ge(),Wi()):Le())}let Je=k=>-k.target.x*.27;function jt(k,G=!1){let J=k?L0(L.length,g):L.map(Te=>R[Te].home),te=R.map(Te=>Te.root.position.clone()),le=J.map(Te=>wt(Te.x,T.floor(Te.z,Te.x),Te.z)),be=G||ie?null:Pd(te,L,le,g);pe=0,L.forEach((Te,Ie)=>{let Fe=R[Te];if(Fe.start.copy(te[Te]),Fe.target.copy(le[Ie]),Fe.motion=null,Fe.hello=null,!be)Fe.root.position.copy(Fe.target),Fe.facing=Fe.root.rotation.y=k?Je(Fe):Fe.face;else{let Ke=be.get(Te);Fe.motion={trip:Ke,at:y},pe=Math.max(pe,Ke.delay+Ke.duration)}})}function bt(k=!1){jt(!0,k)}function Ui(){He(),xe=ye(),W=N=0,me=Ce=Z=null,p=null,$e=0}function Wi(){Ui(),Re=!0,_e=1,re=!1,U=y-12,pe=it=0,H=null;for(let k of R)Se(k,A[k.i]),k.hello=k.ping=null,k.fadeLevel=0;E=Td(),P=lc(b),b.departure&&!b.verdict&&bt(!0),b.verdict&&(re=!0),Ge=Pe=["win","lose"].includes(P)?1:0,he=we=P==="lose"?1:0,Le()}function ji(k){P=k,we=he,Pe=Ge,U=y}function js(){He();let k=!!Ce&&N>.001;if(bt(ie),Le(),ji("march"),Ce=null,ie||Ee)return;if(k){for(let J of L)R[J].motion.at+=.46;pe+=.46}let G=K0(ve,nt,pe,(J,te)=>{let le=R[J.i];return le.motion?So(le.motion.trip,Math.max(0,te+y-le.motion.at)):le.target},T.floor);k&&(N=0,me=null),st(1,G.span,Math.max(k?.48:0,G.delay)),k&&(me.recover={eye:Z,start:y}),pe=Math.max(pe,G.span+G.delay)+.08}let qs=1.1,Xo=1.14;function Ta(){re=!0;let k=L;if(!k.length)return;try{jt(!1,ie)}catch{for(let J of k)Se(R[J],A[J]);return}let G=Math.max(1,pe/Xo);for(let J of k)if(R[J].motion){R[J].motion.at=U+qs;let te=R[J].motion.trip;te.duration/=G,te.delay/=G}}function Ea(){(N||Ce||me)&&Ui();for(let k of R)(k.motion||k.root.position.distanceToSquared(k.home)>1e-4)&&Se(k,A[k.i]),k.fadeLevel=0}let qn=.56;function Xs(k){!ie&&(k.ping==null||_===0||y-k.ping>=qn)&&(k.ping=y)}function Zo(k,G={}){if(!k||k.n<1||k.id<0||k.id>2)return;let J=b,te=k.id+"|"+k.n+"|"+k.seats.map(qe=>qe.avatar).join("."),le=S!==te;if(!le&&!G.restore&&J&&k.seq<J.seq)return;let Te=le||!J||J.phase==="waiting"&&k.phase!=="waiting"||G.restore;S=te,b=k,_=k.id,M=k.n;let Ie=K,Fe=!!ne;K=G.chosen||[],ne=G.interactive||null;let Ke=!!G.still,at=!!G.lock,_t=Ke&&!ie||at&&!Ee;if(ie=Ke,Ee=at,O=k.focus,I=new Set(k.seats.map((qe,Et)=>qe.out?Et:-1).filter(qe=>qe>=0)),V=k.route,$=new Set(k.done),z=k.caught,L=k.team.slice(),ee=k.result<0?null:k.result,le&&ge(),_===0&&L.sort((qe,Et)=>I0(A[qe],A[Et])||qe-Et),Te){Wi();return}if(_t){if(Ui(),ie)for(let qe of R)qe.ping=null;ie&&k.departure&&(re?Ea():bt(!0))}let ct=J.phase!==k.phase||k.seq!==J.seq;ne&&(!Fe||ct)&&Ea();let St=lc(k)==="speak",We=k.done.filter(qe=>!J.done.includes(qe));for(let qe of We)(_!==0||!St)&&Xs(R[qe]),St&&!k.ordered&&!ie&&(R[qe].hello=y);if(k.phase==="select")for(let qe of K)Ie.includes(qe)||(R[qe].ping=y,Yo(qe));let Tt=k.action&&k.action.no!==J.action?.no;if(!ct&&!Tt&&k.focus===J.focus)return;if(Le(),k.departure){if(k.verdict)re=!1,(!J.departure||P==="march")&&bt(!0),Ce=null,Le(),ji(k.verdict),!ie&&!Ee&&(N<.95?st(1,.55):me=null);else if(!J.departure)try{js()}catch{bt(!0),ji("ready"),Ui()}return}J.departure&&(Ea(),re=!1);let ai=lc(k);if(ji(ai),ne)return;if(_===1&&St&&k.ordered&&k.done.length+1>=M-I.size)De(null);else if(St&&k.ordered&&O>=0&&!G.aiming)De({ids:[O],hold:1.72,action:"speech"});else if(_===1&&k.verdict&&ee!=null)De({ids:[ee],hold:1.3,action:k.verdict});else if(_===2&&k.duel&&k.duel.every(qe=>qe>=0))(!J.duel||k.duel.join()!=J.duel.join())&&De({ids:k.duel,hold:1.25,action:"pair"});else if(_===2&&Tt){let qe=k.action.by;qe>=0&&k.action.kind!=="start"&&Xs(R[qe]);let Et=V.find(Gi=>Gi.from===qe);D=qe,H=null,it=y+1.04,Et&&["take","aim","taser"].includes(k.action.kind)?(H=Et.to,it=y+2.32,De({ids:[Et.from,Et.to],hold:.86,action:"pair"})):De(null)}else De(null)}function Yo(k){let G=R[k];G&&!G.vacant&&!ie&&!I.has(k)&&!G.motion&&(G.hello==null||y-G.hello>=1.36)&&(G.hello=y)}function mu(k,G){if(Ee||ie||P==="march")return;if(N>.001||Ce){De(null);return}se=!0;let J=X0(k,G,g);ue=ye()+J.yaw,Q=J.tilt}function gu(){(Ce||N>0)&&De(null)}function vu(k){if(!Ce)return!1;if(k.gun&&V.some(Ie=>Ie.from===k.i))return!0;let G=r.top-r.bottom,J=Ie=>ke(Ie.root.position.clone().add(wt(0,Ie.height*.55,0))),te=J(k),le=f/G,be=ke(k.root.position).y-ke(k.root.position.clone().add(wt(0,k.height,0))).y,Te=Ce.ids.map(Ie=>J(R[Ie]));if(Ce.action==="speech"){let Ie=R[Ce.ids[0]],Fe=ke(Ie.root.position),Ke=ke(Ie.root.position.clone().add(wt(0,Ie.height,0)));if((te.x<be*.33||te.x>d-be*.33)&&be>(Fe.y-Ke.y)*.865)return!0}if(Te.length===2){let[Ie,Fe]=Te,Ke=Fe.x-Ie.x,at=Fe.y-Ie.y,_t=Gt(((te.x-Ie.x)*Ke+(te.y-Ie.y)*at)/(Ke*Ke+at*at||1)),ct=Math.hypot(te.x-Ie.x-_t*Ke,te.y-Ie.y-_t*at),St=A[Ce.ids[0]].side===A[Ce.ids[1]].side,We=A[Ce.ids[0]].z,Tt=A[Ce.ids[1]].z;if(St&&A[k.i].side===A[Ce.ids[0]].side&&A[k.i].z>Math.min(We,Tt)&&A[k.i].z<Math.max(We,Tt)||ct<Math.max(le*1.43,be*.76+10)||be>le*1.98||te.y>f*.63||Math.abs(We-Tt)>5.5)return!0}return te.y+be*.45>f*.78||be>f*.52?!0:Te.some(Ie=>Math.abs(Ie.x-te.x)<le*1.61&&Math.abs(Ie.y-te.y)<le*2.16)}function xu(k,G,J){let te=k.i,le=k.root.position,be=!ne&&L.includes(te)||_===0&&P==="select"&&K.includes(te),Te=te===O&&!ne,Ie=_===0&&!Ce&&["march","ready","win","lose","back"].includes(P),Fe=Ie?be:!!Ce?.ids.includes(te),Ke=Fe?0:Oe((N-.18)/.46),at=N>.055&&Ce,_t=!Fe&&at&&vu(k),ct=Ie||_t?Ke:0,We=Ce?.action==="speech"&&N>.18&&!ie?ht(k.fadeLevel||0,ct,1-Math.exp(-J*(Fe?27:19))):ct,Tt=k.fadeLevel=We>.994?1:We<.006?0:We,ai=Tt>=1;k.root.visible=!ai&&!k.vacant;let si=Fe?0:Math.max(Te?0:$e,Oe((N-.024)/.164));if(k.shadow.material.opacity=.64*(1-Tt),k.fade&&k.fade(1-Tt),ai){q[te]=null,k.cover=null;return}let qe=_===2&&V.find(Xi=>Xi.from===te),Et=qe&&R[qe.to].root.position,Gi=0,Pt=k.face;if(k.motion){let{trip:Xi,at:yu}=k.motion,bu=G-yu,Ca=Id(Xi,bu);if(le.copy(So(Xi,bu)),bu>=Xi.delay&&Ca<1){Gi=Math.sin(Ca*Xi.length*5.17)*Math.min(1,Math.sin(Rt*Ca)*4);let Qf=Xi.sample(Ca-.018),ep=Xi.sample(Ca+.018);Pt=Math.atan2(ep.x-Qf.x,ep.z-Qf.z)}le.y=T.floor(le.z,le.x)+.069*Math.abs(Gi),(Ca>=1||ie)&&(k.motion=null,le.copy(k.target),Ie&&be&&!re&&(Pt=Je(k)))}else Ie&&be&&!re&&(Pt=Je(k));_===1&&(Pt=k.face*1.6,Fe&&(Pt=ht(Pt,-Math.sign(le.x)*.92,N))),_!==1&&Ce?.action==="speech"&&Fe&&(Pt=ht(k.face,Ce.eye.angle,N)),qe&&(Pt=Math.atan2(Et.x-le.x,Et.z-le.z));let ki=Pt-k.facing;k.facing+=Math.atan2(Math.sin(ki),Math.cos(ki))*(ie?1:1-Math.exp(-11*J)),k.root.rotation.y=k.facing;let Ci=ie?0:Math.sin(G*1.59+te*1.72),Jt=k.ping==null?1:G-k.ping,qi=ie?0:_===0?.43*Gt(1-Jt/.89)**2:.2*Oe(Jt/.11)*(1-Oe((Jt-.11)/(qn-.11))),Jr=I.has(te);if(k.head.rotation.z=k.body.rotation.y=k.left.rotation.y=k.right.rotation.y=0,k.head.rotation.y=Jr?-.42:Ci*.065,k.head.rotation.x=Jr?.29:Ci*.025,k.body.position.y=Jr?-.028:Ci*.009,k.left.rotation.z=-.115-(P==="speak"&&Te?.19:0),P==="speak"&&Te&&!ie&&(k.left.rotation.z-=N*(.216+.082*Math.sin(3.8*G))),k.right.rotation.z=.13,k.left.rotation.x=Gi*.62,k.right.rotation.x=-Gi*.62,k.gun){let Xi=qe?1:0;k.cock=ie?Xi:ht(k.cock||0,Xi,1-Math.exp(-11*J)),k.right.rotation.z=.15*(1-k.cock),k.right.rotation.x=-k.cock*Rt*.492,k.gun.wrist.visible=!!qe}if(!ie&&!Jr&&k.hello!=null&&!k.motion&&(G-k.hello>=1.39?k.hello=null:H0(k,Z,G,be&&Ie)),k.props){let Xi=P==="march"&&!Ee&&!ie?Oe((N-.62)/.29):1,yu=Ie&&be&&!k.motion&&!re?Xi:0;k.props(ie?0:G,yu,L.indexOf(te),L.length,he,Ge*(1-he))}k.footA.rotation.x=-Gi*.71,k.footB.rotation.x=Gi*.71;let mr=!!ne&&ne.includes(te),Kf=_===0&&P==="speak"&&Te,mv=be||Te&&_!==2&&!Kf;k.mark.material.opacity=Jr?0:(mv?.71:mr?.22:0)+qi;let Aa=ke(le),_u=ke(le.clone().add(wt(0,k.height+.03,0))),gv=qe&&ke(Et.clone().add(wt(0,.86,0))).y>Aa.y-2,Jf=Math.max(9,(Aa.y-_u.y)*.395)+2;k.cover=k.root.visible?{left:Aa.x-Jf,right:Aa.x+Jf,top:_u.y-3,bottom:Aa.y+2}:null;let vv=Fe&&N>.81&&!(_===0&&Ce?.action==="speech"),xv={picked:K.includes(te),team:!ne&&L.includes(te),focus:Te||vv,speaking:Kf,candidate:b.seats[te].tag==="候选",done:$.has(te),eligible:mr,dim:!!ne&&!mr},_v=N>.82&&Fe;q[te]=je.block(ce,te,b,xv,{foot:Aa,tip:_u,down:gv,alpha:(1-si)*_e,close:_v,hidden:si>=1,compact:Ie&&be&&!re,walk:!!k.motion},{w:d,h:f,bottom:v,head:x,scale:m,zoom:N,narrow:g,id:_})}function Ko(k=!1){if(_!==2||!V.length)return;w.updateMatrixWorld(!0);let G=new Map;for(let te of V){let le=R[te.from],be=R[te.to],Te=le.gun;if(!le?.root.visible||!be)continue;let Ie=V.some(qe=>qe.to===te.from&&qe.from===te.to),Fe=Te.wrist.getWorldPosition(wt()),Ke=Ie?be.gun.wrist.getWorldPosition(wt()):be.root.position.clone().add(wt(0,.873,0)),at=Ke.clone().sub(Fe).normalize(),_t=wt(0,1,0).cross(at).normalize(),ct=at.clone().cross(_t),St=new Ft().makeBasis(_t,ct,at);if(Te.hand.quaternion.setFromRotationMatrix(St).premultiply(Te.wrist.getWorldQuaternion(new yr).invert()),Te.hand.updateMatrixWorld(!0),!be.root.visible)continue;let We=ke(Te.tip.getWorldPosition(wt())),Tt=ke(Ke),ai=wt().setFromMatrixColumn(r.matrixWorld,0).multiplyScalar(.56),si=ke(Ke.clone().add(ai));G.set(te.from,{a:We,b:Tt,reciprocal:Ie,inset:Math.hypot(Tt.x-si.x,Tt.y-si.y)+1.4})}if(k)return;let J=q.map(te=>te?.visible?{left:te.left-2,right:te.right+2,top:te.top-2,bottom:te.bottom+2}:null);for(let te of V){let le=G.get(te.from);if(!le)continue;let be=V0(te.from,te.to,le.reciprocal,b.duel);if(!be)continue;let Te=Ce&&Ce.ids.includes(te.from)&&Ce.ids.includes(te.to),Ie=te.from===O||le.reciprocal&&te.to===O,Fe=(Te?1:1-Oe(N/.44))*(V.length>2&&!Ie?.75:1);if(Fe<.015)continue;let Ke=le.reciprocal?G.get(te.to)?.a:le.b;if(!Ke)continue;let at=[];for(let ct of R)ct.i!==te.from&&ct.i!==te.to&&ct.root.visible&&ct.cover&&at.push(ct.cover),J[ct.i]&&at.push(J[ct.i]);let _t=le.reciprocal?3:le.inset;$0(ce,G0(le.a,Ke,_t,be.both),at,Fe*be.weight,g)}}function F(k,G){if(!b||!G||!d||!f)return[];ce=G;let J=p==null?0:Gt((k-p)/1e3,0,.175),te=l==null;if(te||p==null||Math.abs(k-l)>=15e3){let qe=uc(),Et=_===0?.62:_===1?.29:.13;l=k,a.set(12*qe.x,12+8*qe.altitude,4),s.set(pa[_].key).lerp(o.set(11323903),Et*(1-qe.day)).lerp(o.set(16755817),Et*qe.warmth).lerp(o.set(16775665),Et*qe.white)}let le=te||ie?1:1-Math.exp(-J*1.8);n.position.lerp(a,le),n.color.lerp(s,le),y+=J,p=k;let be=y,Te=y-U;Ue(),P==="march"&&Te>=pe&&(ji("ready"),Te=0),_===0&&(P==="win"||P==="lose")&&!re&&(Te>=.99&&N>.001&&!me&&st(0,1.02),Te>=qs&&Ta());let Ie=1-Math.exp(-(se?13:8.4)*J);if(xe+=Ie*(ue-xe),W+=Ie*(Q-W),_===0){let qe=P==="win"||P==="lose";Ge=ht(Pe,qe?1:0,ie?1:Oe(Te/(qe?1.06:.66))),he=ht(we,P==="lose"?1:0,ie?1:Oe(Te/(qe?.46:.73)))}if(_===0){let qe=he*Ge;c.intensity=pa[0].ambient*(1-.49*qe),n.intensity=pa[0].light*(1-.42*qe),h.intensity=1.91*(1-.17*qe)}Ye();let Fe=P==="march"?Oe(Te/Math.max(.1,pe)):["ready","win","lose"].includes(P)?1:0,Ke=!ie&&_===2&&y<it,at=T.step(ie?0:y,{shot:N,eye:Z,w:d,h:f,header:x,gate:Ge,publicAim:Ke?H:null,march:Fe,loss:he,focus:Ke?D:O,selected:L,gone:I,state:Ke?H==null?"noted":"armed":P,history:z,age:Te,active:ee,spoken:$,still:ie,snapLights:Re,dt:J,subjects:Ce?.ids||[],fixed:ie||Ee,onThunder:t,cast:_===2?R:null,height:R[Ke?D:O]?.height});Re=!1,C&&C(ie?0:y,Z.pitch,at);let _t=_===2?at*.48:0;if(_===2){let qe=_t*(1-.33*N);c.intensity=pa[2].ambient+qe*.87,n.intensity=pa[2].light+qe*1.51,h.intensity=1.044+qe*.067}let ct=_===0&&b.departure&&!ie,St=ct&&(P==="march"||me||b.verdict&&!re||L.some(qe=>{let Et=R[qe];return Et.motion||Math.cos(Et.facing-(re?Et.face:Je(Et)))<.996}));_e=ct?St?0:Gt(_e+J*7):1,$e=_!==0||ie||Ee||ne||ct?0:Ce?.action==="speech"?Gt($e+J*13):P==="speak"?Gt($e-J*7):0;for(let qe of R)xu(qe,be,J);B0(q,d,x,v);let Tt=_===1&&Te<4.4&&ee!=null&&(P==="caught"||P==="miss")?R[ee]:null,ai=E(be,!!Tt,Tt?.root.position,ie,Ee||ie,Tt?.height),si=()=>{Ko();for(let qe of q)qe&&je.draw(ce,qe,ai?.power||0)};return _===2&&V.length&&Ko(!0),e(i,r,_,be,ai,N,_t),si(),q}function Y(){p=null,He()}function oe(){w&&vs(w),w=null,R=[],b=null,q=[],ce=null,n.shadow.dispose?.()}return{accept:Zo,resize:Xe,frame:F,wave:Yo,pan:mu,release:He,pause:Y,overview:gu,dispose:oe,hit:(k,G)=>z0(q,k,G),zoom:()=>N,active:()=>!ie&&(!!me||!!Ce||$e>0||P==="march"||!!se||R.some(k=>k.motion||k.hello!=null)||y-U<2.5),view:()=>({phase:P,zoom:N,focus:O,gate:Ge,loss:he,actors:R.map(k=>[k.root.position.x,k.root.position.z])})}}function xc(e,t=!1){if(t)return E0(e);let i={alpha:!0,antialias:!0,powerPreference:"high-performance"},r=e.getContext("webgl2",i);if(!r)throw Error("Use software surface");let n=new r0({canvas:e,context:r,...i});return n.shadowMap.enabled=!0,n.shadowMap.type=Yh,n.outputColorSpace=li,n.setClearColor(0,0),[n,T0(n)]}function Hd(e,{paused:t,thunder:i,preview:r=!1}={}){let n=e.parentElement,a=e.closest(".parlor"),s=document.createElement("canvas"),o=document.createElement("canvas"),l=o.getContext("2d");e.replaceChildren(s,o);let c=null,h,d,f,x=!0,v=!1,m=0,g=0,u=!0,y=null,p=null,_=[],M,b=0,S=0,E=0,w=0,T=0,C=!0,R=!1,A=1,L=[];function P(Z,ee,ie,N){Z.addEventListener(ee,ie,N),L.push(()=>Z.removeEventListener(ee,ie,N))}function U(Z){if(c){try{h.dispose?.(),c.dispose()}catch{}c=null}if(Z){let ee=document.createElement("canvas");e.replaceChildren(ee,o),[d,h]=xc(ee,!0)}else[c,h]=xc(s),d=c;e.dataset.surface=c?"gl":"cpu",S=0,E=0,u=!0}try{U(!1)}catch{U(!0)}f=R1((...Z)=>h(...Z),i);function O(){let Z=e.getBoundingClientRect(),ee=Math.round(Z.width),ie=Math.round(Z.height);if(!ie||!ee)return!1;let N=r?null:n.querySelector(".board-inner");if(!r&&!N)return!1;let me=N?.getBoundingClientRect()||Z;return w=Math.max(0,me.top-Z.top),T=Math.max(0,Z.bottom-me.bottom),A=Math.min(devicePixelRatio||1,2,1700/Math.max(ee,ie)),(S!==ee||E!==ie)&&(S=ee,E=ie,d.setPixelRatio(c?Math.min(A,1.75):A),d.setSize(ee,ie,!1),o.width=Math.round(A*ee),o.height=Math.round(A*ie)),f.resize(ee,ie,w,T),p&&(p.style.cssText="left:"+(Z.left-me.left)+"px;top:"+(Z.top-me.top)+"px;width:"+ee+"px;height:"+ie+"px"),u=!1,!0}function I(Z){for(let[ee,ie]of _.entries()){let N=Z[ee],me=!!N?.visible;if(ie.hidden===me&&(ie.hidden=!me),!me)continue;let Ee=Math.floor(Math.min(N.left,N.x)),Ge=Math.floor(Math.min(N.top,N.y)),he=Math.ceil(Math.max(N.right,N.x+N.w)),Pe=Math.ceil(Math.max(N.bottom,N.y+N.h)),we="left:"+Ee+"px;top:"+Ge+"px;width:"+(he-Ee)+"px;height:"+(Pe-Ge)+"px";ie._bounds!==we&&(ie._bounds=we,ie.style.cssText=we)}}function z(){m&&cancelAnimationFrame(m),m=0,C=!1,f.pause(),M=null}function V(){return document.hidden||t?.()||!e.isConnected}function $(){if(x){if(c)try{U(!0),K(performance.now());return}catch{}z(),v=!0,e.hidden=!0,n.classList.remove("painted");for(let Z of _)Z.hidden=!1,Z.style.cssText=""}}function K(Z){if(u&&!O())return;l.setTransform(A,0,0,A,0,0),l.clearRect(0,0,S,E);let ee=f.frame(Z,l);r||I(ee),n.classList.add("painted"),e.dataset.camera=f.zoom()>.06?"focus":"overview",g=Z}function xe(Z){if(m=0,!x||v)return;if(V())return z();let ee=y?.options.still?6:c?f.active()?40:24:12;if(u||Z-g>=1e3/ee)try{K(Z)}catch(ie){console.warn("Scene fallback",ie.name),$()}!v&&!y?.options.still&&ue()}function ue(){!x||v||!y||V()||(C||(C=!0,u=!0),m||(m=requestAnimationFrame(xe)))}let W=typeof ResizeObserver<"u"?new ResizeObserver(()=>{u=!0,ue()}):null;W?.observe(e);function Q(Z,ee={}){if(!x)return;let ie=n.querySelector(".scene-keys");if(p!==ie&&(W?.disconnect(),W?.observe(e),p=ie,p&&W?.observe(p.parentElement),_=p?[...p.children]:[],u=!0),!v){y?.options.chosen?.length&&!ee.chosen?.length&&V()&&l.clearRect(0,0,o.width,o.height),y={view:Z,options:ee};try{if(u&&!O())return;f.accept(Z,{...ee,restore:ee.restore||R}),R=!1,V()||K(performance.now())}catch(N){console.warn("Scene update fallback",N.name),$()}ue()}}function se(Z){let ee=e.getBoundingClientRect();return[Z.clientX-ee.left,Z.clientY-ee.top]}P(n,"pointerdown",Z=>{!Z.isPrimary||Z.button!==0||Z.target.closest(".seat")||!r&&!Z.target.closest(".board-inner")||(M={x:Z.clientX,y:Z.clientY,k:Z.pointerId})}),P(n,"pointermove",Z=>{if(!M||Z.pointerId!==M.k)return;let ee=Z.clientX-M.x,ie=Z.clientY-M.y;Math.hypot(ee,ie)<5&&!M.gesture||(M.gesture||n.setPointerCapture?.(Z.pointerId),M.gesture=!0,f.pan(ee/S,ie/E))});let pe=()=>{M&&(M.gesture&&(b=performance.now()+308),M=null,f.release())};return P(n,"pointercancel",pe),P(n,"pointerup",pe),P(n,"lostpointercapture",pe),P(n,"click",Z=>{if(v||V()||Z.detail===0||!r&&!Z.target.closest(".board-inner"))return;if(performance.now()<b){Z.stopPropagation();return}let ee=_.indexOf(Z.target.closest(".seat")),ie=f.hit(...se(Z))||(ee<0?null:{index:ee,label:!1});if(!ie){f.zoom()>.01&&f.overview(),Z.stopPropagation();return}let N=_[ie.index];if(r||!ie.label&&!y.options.aiming&&(N?.dataset.act==="guestInfo"||N?.dataset.act==="seat"||N?.dataset.act==="removeBot"||!N?.dataset.act)){f.wave(ie.index),Z.stopPropagation(),ue();return}if(!N||N.tagName!=="BUTTON"||N.disabled){Z.stopPropagation();return}Z.target.closest(".seat")!==N&&(Z.stopPropagation(),N.click())},!0),P(s,"webglcontextlost",Z=>{Z.preventDefault(),x&&c&&$()}),P(document,"visibilitychange",()=>{document.hidden?(R=!0,z()):(y&&Q(y.view,{...y.options,restore:!0}),ue())}),P(window,"resize",()=>{u=!0,ue()}),{update:Q,overview:f.overview,refresh(){V()?z():ue()},dispose(){x&&(x=!1,z(),W?.disconnect(),L.forEach(Z=>Z()),f.dispose(),h.dispose?.(),c&&(c.dispose(),c.forceContextLoss?.()),e.replaceChildren(),n.classList.remove("painted"))}}}var yc=10380867,ur=15841890,Pi=16767627,Eo=1842476,$i=16764530,ma=8384228,_c=16734012,B4={avalon:{rock:5588545,stone:15055475,base:3616836,edge:16300370,water:4032143,bright:16767866},undercover:{rock:2114635,stone:7391930,base:1125434,edge:14791533,water:1402741,bright:9764850},cipher:{rock:2434619,stone:13396818,base:2236727,edge:13533271,water:3159628,bright:16740430}},Gn={avalon:{title:"日蚀王庭",name:"阿瓦隆",yaw:-.42,pitch:.4,sky:"#ffb44b",light:"#ffdc85",dark:"#54251b"},undercover:{title:"假面之夜",name:"谁是卧底",yaw:-.35,pitch:.37,sky:"#46dfd3",light:"#b2fff5",dark:"#0a464e"},cipher:{title:"雾港警署",name:"无间风云",yaw:.38,pitch:.38,sky:"#ff5049",light:"#ffd7a2",dark:"#641525"}};function H4(e,t){let{drum:i,at:r,box:n}=e,a=B4[t];i(0,-57,0,123,13,yc,24,153,B),i(0,-44,0,156,7,a.base,24,158),i(0,-37,0,160,4,ur,32,171,B),i(0,-33,0,171,20,a.base,32,187),i(0,-16,0,185,4,a.edge,32,190,B),i(0,-12,0,189,10,Eo,40,189),i(0,-3,0,190,3,Pi,48,188,B),i(0,0,0,184,1,a.water,48,184,vo);let s=On(208),o={avalon:[8436653,2910580,3571856,16109193],undercover:[3185049,1261399,1997184,16502149],cipher:[6699077,1910585,8533048,16747097]}[t];for(let l=0;l<320;l++){let c=s()*ut,h=60+s()*112,d=Math.cos(c)*h,f=Math.sin(c)*h,x=2+s()*14,v=.5+s()*1.6,m=o[l%13===0?3:l%3];e.face([[d-x,1.2,f],[d,1.2,f+v],[d+x,1.2,f],[d,1.2,f-v]],m,l%13===0?Qe:0)}for(let l=0;l<36;l++)r(0,0,0,ut*l/36,()=>{let c=l%3===0;n(0,c?-11:-9,189,c?5:2,c?7:3,2,c?a.bright:a.edge,c?Qe:B),c&&n(0,-29,180,17,8,3,a.edge,B)})}function Ms(e,t,i,r,n,a=3233600){let{drum:s}=e;s(t,i,r,n*.05,n*.45,5718832,5);for(let o=0;o<3;o++)s(t,i+n*(.18+o*.2),r,n*(.23-o*.035),n*.42,o===2?a+791046:a,7,0)}function mn(e,t,i,r,n=1,a=$i){let{drum:s,glow:o}=e;s(t,i,r,3*n,20*n,yc,6,1.4*n,B),s(t,i+18*n,r,3*n,8*n,a,6,4*n,Qe),s(t,i+26*n,r,5*n,5*n,ur,6,0,B),o(t,i+22*n,r,24*n,a,.77)}function To(e,t,i,r,n,a,s,o,l=!1){for(let c=0;c<n;c++)e.at(0,0,0,ut*c/n,()=>{e.pane(0,t,i,a+3,s+2,Eo,0),e.pane(0,t+1,i+.6,a,s,o),l&&e.face([[-a/2,t+s,i+.6],[a/2,t+s,i+.6],[0,t+s+6,i+.6]],o,Qe),c%2===0&&e.glow(0,t+s*.5,r,a*2.3,o,.42)})}function V4(e,t){let{at:i,drum:r,box:n,glow:a,beam:s,flag:o,accent:l}=e,c=On(781),h=3360090,d=14069369,f=15648130;r(0,1,-13,127,43,6837579,14,114,0,9275991);for(let v=0;v<18;v++){let m=v*ut/18,g=112+c()*19,u=15+c()*28,y=Math.cos(m)*g,p=Math.sin(m)*g-13;p>58&&Math.abs(y)<42||(r(y,1,p,24+c()*10,u,c()>.4?10188628:7561547,6,18+c()*11,0,8881736,m),v%3!==1&&Ms(e,y,u,p,27+c()*24))}r(0,42,-14,108,5,f,12,106,B),r(0,47,-14,100,4,8546379,12,99,0,13738352);function x(v,m,g,u,y,p,_=$i,M=!1){i(v,g,m,0,()=>{let b=u>=20?10:8;r(0,0,0,u+4,7,yc,b,u+2,B),r(0,7,0,u,y-7,d,b,u*.88),r(0,y-8,0,u,4,Pi,b,u,B),r(0,y-4,0,u,5,6638404,b,u+3),r(0,y,0,u+4,4,f,b,u+3,B),To(e,y-27,u*.93,u,b,u*.19,12,_,!0),y>80&&(r(0,y-50,0,u,3,ur,b,u,B),To(e,y-81,u*.94,u,b,u*.17,17,16689225,!0)),r(0,y+4,0,u+6,p*.78,h,b,u*.21),r(0,y+4+p*.78,0,u*.27,p*.22,ur,b,0,B);for(let S=0;S<b;S+=2){let E=ut*S/b;s([Math.sin(E)*(u+5),y+5,Math.cos(E)*(u+5)],[0,y+p+5,0],.95,Pi,3,B)}r(0,y+p+3,0,1.3,M?24:8,Pi,5,1,B),M?o(0,y+p+26,0,36,"#c23c28"):a(0,y+p+11,0,8,Pi,.53)})}r(-7,50,-34,56,56,9855821,8,51),r(-7,106,-34,54,6,Pi,8,55,B),x(-7,-34,109,30,75,59,$i,!0);for(let v=0;v<10;v++)i(-7,0,-34,v*ut/10,()=>{n(0,109,28,4,46,4,15122291,B),n(0,51,54,6,58,6,14724200),e.pane(7,65,54,4,25,16767857)});x(46,-48,52,16,92,44),x(-58,-31,50,19,77,48),x(12,-80,52,15,85,46),x(-87,10,42,14,53,36),x(76,16,47,20,63,54);for(let v=-3;v<=3;v++)v&&i(0,0,-11,v*.355,()=>{n(0,49,82,30,26,12,d),n(0,74,82,32,3,15,ur,B);for(let m=-1;m<=1;m++)n(m*10,77,83,5,6,11,f);e.pane(0,56,88.4,4,12,16752190)});for(let v of[-1,1])x(25*v,61,49,14,45,31);n(0,50,55,29,40,17,10972479),n(0,87,55,30,4,19,ur,B),e.pane(0,50,64,17,25,16756032),e.face([[-8.5,75,64],[8.5,75,64],[0,83,64]],$i,Qe),a(0,65,68,47,16757572,.92),t?.gate&&t.gate(e);for(let v=0;v<11;v++)n(0,42-v*3.5,76+8.4*v,28,7,9,10519392,0,15715205);for(let v of[-17,17])if(s([v,55,75],[v,20,163],2.4,ur,5,B),!t?.gate)for(let m=0;m<4;m++)mn(e,v,48-m*11,81+25*m,.64);for(let[v,m,g]of[[-99,47,41],[85,57,42],[-58,62,50],[26,84,34],[-95,-60,45]])Ms(e,v,43,m,g),Ms(e,v-12,44,m+4,g*.7,4744522);for(let v=0;v<8;v++){let m=v*2.41;r(160*Math.cos(m),.8,160*Math.sin(m),9+v%3,7,6447187,5,4)}l("birds",0,0,0,{count:5})}function G4(e,t){let{at:i,drum:r,box:n,roof:a,beam:s,pane:o,flag:l,glow:c,accent:h}=e,d=15190943,f=3310983,x=9684910,v=1324617;function m(y,p,_,M,b,S){n(y,p,_,M,b,S,v),n(y,p+b,_,M+4,4,S+5,ur,B,x)}function g(y,p,_,M){let b=0;for(let S=1;S<=5;S++){let E=S*Math.PI/10,w=M*(Math.sin(E)-Math.sin(b));r(y,p+M*Math.sin(b),_,M*Math.cos(b),w,f,16,S===5?0:M*Math.cos(E),Yt);for(let T=0;T<8;T++){let C=T*ut/8,R=A=>[y+(M+1)*Math.cos(C)*Math.cos(A),p+(M+1)*Math.sin(A),_+(M+1)*Math.sin(C)*Math.cos(A)];s(R(b),R(E),1.15,Pi,4,B)}b=E}r(y,p+M,_,M*.22,4,ur,10,M*.24,B),r(y,p+M+4,_,M*.15,10,ma,8,M*.13,Qe),r(y,p+M+14,_,M*.18,13,Pi,8,0,B),c(y,p+M+10,_,22,ma,.75)}function u(y,p,_,M,b,S){for(let E=0;E<=M;E++){let w=y+b*E;r(w,p,_,3,S,d,8,2.7),n(w,p+S-6,_,8,6,8,Pi,B),E<M&&(s([w,p+S-6,_],[w+b*.5,p+S+1,_],2,d),s([w+b*.5,p+S+1,_],[w+b,p+S-6,_],2,d),o(w+b/2,p+4,_-5,7,S*.54,$i),c(w+b/2,p+11,_,17,$i,.64))}n(y+M*b/2,p+S,_,M*b+8,5,8,d,B)}m(0,1,-36,209,15,131),m(-74,1,11,88,9,74),m(93,1,5,58,9,61),r(8,20,-42,64,65,v,12,62),r(8,82,-42,65,6,d,16,65,B),r(8,88,-42,58,29,6068114,16,57),i(8,88,-42,0,()=>To(e,4,58,58,16,7,17,ma,!0)),r(8,115,-42,61,6,Pi,16,61,B),g(8,121,-42,57),n(2,19,6,118,46,54,v),n(2,63,6,128,7,61,d),a(2,70,6,122,25,59,27,8,f,Yt),u(-50,20,42,6,18,38);for(let y of[-46,54])r(y,62,16,22,31,v,12,21),i(y,62,16,0,()=>To(e,7,22,22,8,5,15,$i)),r(y,90,16,24,5,Pi,12,24,B),g(y,95,16,22);i(-81,13,4,0,()=>{n(0,0,0,31,138,31,10450519);for(let y of[-15,15])for(let p of[-15,15])n(y,0,p,4,140,4,d);for(let y=0;y<4;y++)i(0,0,0,y*ut/4,()=>{for(let p=0;p<3;p++)o(0,35+27*p,15.7,5,12,3288120,0);o(0,109,15.7,14,14,ma)});n(0,135,0,40,7,40,Pi,B),t?.bell?t.bell(e):n(0,142,0,22,37,22,$i,Qe);for(let y of[-13,13])for(let p of[-13,13])n(y,141,p,5,34,5,d);n(0,174,0,38,6,38,Pi,B),a(0,180,0,43,56,43,0,0,2653053,Yt),s([0,236,0],[0,254,0],1.5,Pi,5,B),l(0,253,0,27,"#50dfbc"),c(0,156,0,54,$i,.86)}),i(83,19,-39,0,()=>{n(0,0,0,36,58,55,v),u(-14,0,33,2,14,34),g(0,58,0,27)}),i(8,0,-42,Math.PI,()=>{To(e,33,63,64,16,7,27,$i,!0);for(let y=0;y<16;y++)i(0,0,0,(y+.5)*ut/16,()=>{n(0,20,63,4,62,4,d),n(0,66,63,7,9,7,ur,B)})});for(let y of[-112,-124,-135])mn(e,-42,1,y,.95,ma);for(let y of[-77,-50,32,58])Ms(e,y,9,-99,31+Math.abs(y)/4,1527372);for(let y=-6;y<=6;y++){let p=14+28*Math.cos(y/6*Math.PI/2),_=y*15;n(_,p-5,75,15.5,6,28,7180162,0,d),y%3===0&&n(_,1,75,11,p-5,22,4681841);for(let M of[62,88])n(_,p,M,2.7,9,2.7,ur,B),y<6&&s([_,p+9,M],[_+15,23+28*Math.cos((y+1)/6*Math.PI/2),M],1.7,ur,4,B);y%4===0&&mn(e,_,p,88,.72,ma)}for(let y=0;y<5;y++)Ms(e,115+y*6,1,45-y*20,37+y%2*17,1267546),Ms(e,-128+y*5,1,-45-y*13,28+y*4,2313549);for(let y of[-120,125]){let p=()=>{let _=[[-48,20,0],[-38,7,0],[-19,5,0],[19,5,0],[38,8,0],[47,19,0]];for(let M=0;M<_.length-1;M++){let[b,S]=_[M],[E,w]=_[M+1];n((b+E)/2,0,0,E-b,Math.min(S,w),10,Eo);for(let T of[-1,1])s([b,S,T*5],[E,w,T*5],1.4,Pi,4,B)}n(0,5,0,18,6,12,10631232),mn(e,27,8,0,.62)};y===125&&t?.gondola?t.gondola(e,p):i(y===125?10:0,1,y,.12,p)}for(let y=0;y<5;y++)mn(e,Math.cos(y*1.25)*149,2,Math.sin(y*1.25)*147,.77,y%2?$i:ma);h("lanterns",0,0,0,{count:12})}function $4(e,t){let{at:i,drum:r,box:n,beam:a,roof:s,pane:o,face:l,glow:c,accent:h}=e,d=4666949,f=2639448,x=2368314,v=On(218),m=16733006;function g(u,y,p,_,M,b,S,E=0){i(u,0,y,0,()=>{if(n(0,6,0,p,M-6,_,b,0,6636372),n(0,M-5,0,p+1.6,4,_+1.6,Eo),n(0,M,0,p*.74,5,_*.78,4999256),E===1){for(let w=0;w<3;w++)n(0,M+w*8,0,p*(.8-.18*w),9,_*(.8-.18*w),8606036);a([0,M+20,0],[0,M+48,0],1.1,yc,5,B),r(0,M+45,0,2.3,4,m,5,1,Qe),c(0,M+47,0,19,_c,.85)}else if(E===2){n(0,M-.4,0,p+1.2,2,_+1.2,m,Qe);for(let w of[-1,1])n(w*p*.47,13,_*.501,1.5,M-12,2,m,Qe)}for(let w=0;w<4;w++)i(0,0,0,ut*w/4,()=>{let T=w%2===0?p:_,C=(w%2===0?_:p)/2+.28;for(let R=0;R<S;R++){let A=(R-(S-1)/2)*(T-6)/S;o(A,12,C-.18,(T-8)/S*.76,M-18,1515055,0);for(let L=19;L<M-9;L+=11){if(v()<.51)continue;let P=v();o(A,L,C,(T-6)/S*.59,4.5,P<.56?16757607:P<.8?m:7061217,Qe)}}if(E===3)for(let R=0;R<2;R++){let A=R*M*.41+11,L=(R+1)*M*.41+11;for(let P of[-1,1])a([-P*T*.49,A,C+1],[P*T*.49,L,C+1],1.17,16762020,4,Qe)}})})}r(0,1,-52,112,9,d,14,111),n(0,1,-9,254,12,84,f),n(0,11,-9,253,2.6,84,15114861,B);for(let u of[[-101,-42,28,33,107,f,3,1],[-68,-82,31,30,161,d,4,2],[-31,-56,37,37,210,x,4,3],[7,-95,24,28,134,f,3,0],[51,-64,46,43,221,d,5,1],[94,-42,29,32,150,x,3,2],[2,-38,33,39,103,d,4,0],[-75,-20,34,30,72,d,3,0],[61,-14,35,36,94,f,4,2],[112,-11,26,35,63,d,3,0],[-100,15,22,21,44,f,3,2],[22,1,33,28,61,Eo,3,1]])g(...u);for(let u=-5;u<=5;u+=2)mn(e,u*22,13,33,.69,16760691);n(0,13,28,247,3,3,m,Qe),i(t?.landscape?62:-33,13,t?.landscape?24:8,0,()=>{r(0,0,0,16,63,11301203,8,11);for(let u=0;u<3;u++)r(0,15+u*17,0,15-u,4,_c,8,14-u,Qe);r(0,61,0,15,6,x,10),r(0,67,0,9,14,16768151,10,10,Qe),r(0,81,0,15,17,8731445,8,0),c(0,74,0,50,16760696,.96),h("beacon",0,75,0),t?.lens&&t.lens(e)}),t?.landscape||i(-16,1,98,-.09,()=>{let u=[[-55,0,-9],[46,0,-9],[51,0,0],[46,0,9],[-55,0,9],[-58,0,0]],y=[[-72,15,-15],[58,15,-15],[71,15,0],[58,15,15],[-72,15,15],[-78,15,0]];e.loft(u,y,5317677,0,13398336),n(26,15,0,38,13,21,8860466),n(26,28,0,46,4,25,2367795);for(let _=0;_<6;_++)o(_*6+11,19,11,3.8,5,$i,Qe);function p(_,M,b,S){a([_,14,0],[_,M+7,0],1.8,3941669,6);let E=6;for(let w=0;w<E;w++){let T=(P,U)=>{let O=P/E;return[_+(U?1:-.21)*b*(1-.62*O)+Math.sin(O*3.14)*6,S+O*(M-S)+(U?-10:2),5+Math.sin(O*3.14)*4]},C=T(w,!1),R=T(w,!0),A=T(w+1,!0),L=T(w+1,!1);l([C,R,A,L],w%2?15418932:16738112,Xl),a(C,R,1.25,8267811,4),a(C,L,1,Pi,4,B),a(R,A,.9,$i,4,B)}c(_,M+5,0,12,$i,.72)}p(-45,94,24,34),p(-13,131,35,38),mn(e,-62,16,4,.72,_c),mn(e,51,16,1,.68)});for(let u=0;u<4;u++){let y=121+u*10,p=77-u*16;t?.dock?t.dock(e,y,p,u):mn(e,y,1,p,.67,_c)}h("storm",0,0,0)}var L1={avalon:V4,undercover:G4,cipher:$4},Vd=new Map;function I1(e,t){if(!Object.hasOwn(L1,e))throw Error("Unknown miniature");return cs(e,i=>{t?.landscape||H4(i,e),L1[e](i,t)})}function bc(e,t=!1){return t?I1(e,{landscape:!0}):(Vd.has(e)||Vd.set(e,I1(e)),Vd.get(e))}var Ao=["avalon","undercover","cipher"];function Mc(e,t,i=0,r=0){let n=Math.max(120,t-i-r),a=e/n>1.18,s=Math.max(1,Math.min(e/(a?17.6:10),n/(a?10.2:14.9))),o=Math.min(e,s*(a?23:12.25)),l=a?o*.313:o*.266,c=Math.max(0,520-n)*.039;return{zones:Ao.map((d,f)=>{let x=e*.5+(f===1?-l:f===2?l:0),v=i+n*(a?f?.49:.346:f?.566:.253),m=i+n*(a?f?.685:.536:f?.706:.38)+c,g=i+n*(a?f?.153:0:f?.384:0)+(!a&&f?c:0),u=Math.floor(Math.min(e*(a?.303:f?.462:.654),a?l-4:f?l*2-4:e,Math.max(138,s*(a?6.33:f?5.33:6.3)))),y=Math.round(x-u/2);return{id:d,left:y,top:Math.round(g),width:u,height:Math.round(m)-Math.round(g),x,y:v}}),wide:a,unit:s,hub:i+n*(a?.857:.865),area:n,top:i,bottom:r,w:e,h:t}}var Sc=[16763496,7667686,16744544],Co=2502727,Gd=11893828,D1=16768914,ga=12619089,P1=[4732997,1459802,2439253],W4=[6848845,2722424,4547703],j4=new Ve;function q4(e,t,i,r,n,a){e.drum(t,i,r,n*.048,n*.47,5652552,5);for(let s=0;s<3;s++)e.drum(t,i+n*(.13+.213*s),r,n*(.266-s*.046),n*.46,kt(a,.67+.22*s),6,0,!1,s*.42)}function U1(e,t,i,r,n,a,s=.9){return t.drum(i,.035,r,.106,n,Co,6,.076),t.drum(i,.035+n-.06,r,.1,.046,ga,6),t.drum(i,.035+n,r,.074,.165*s,a,6,.085,!0),t.drum(i,.035+n+.165*s,r,.105,.082,Gd,6,.019),qt(e,i,.035+n+.084,r,.95,a,.81)}function Ro(e){let t=new Map,i=[],r=[];e.traverse(a=>{let s=a.material;if(s){if(a.userData.beamBlocker){s.userData.atlasFade=!0,r.push(s);return}if(s.transparent){i.push([s,s.opacity,s.uniforms?.power?.value]);return}if(!t.has(s)){let o=s.clone();o.userData.atlasFade=!0,o.onBeforeCompile=s.onBeforeCompile,t.set(s,o)}a.material=t.get(s)}});let n=-1;return a=>{if(n!==a){n=a,e.visible=a>0;for(let s of t.values())s.opacity=a,s.transparent!==a<1&&(s.transparent=a<1,s.needsUpdate=!0);for(let s of r)s.opacity=a,s.blending=a<1?Pr:0;for(let[s,o,l]of i)s.opacity=o*a,l!=null&&(s.uniforms.power.value=l*a)}}}function X4(e,t,i,r){let n=[],a=r.end,s=Math.hypot(r.x-a.x,r.z-a.z),o=[76,75,38][t]*i;function l(h,d,f,x,v){let m=(h+d)*i*.5,g=(h-d)*i;e.block(0,-.036,m,x*i,f*i+.036,g,v),n.push([h*i,f*i])}if(t===0){l(181,173,7,28,12293734),l(173,164.5,10.5,28,13346929);for(let h=0;h<7;h++)n.push([(164.5-h*8.4)*i,(14+h*3.5)*i]);l(109.4,104.9,38.7,28,14728577),l(104.9,100.5,41.5,28,13609584),l(100.5,94,44.3,28,14728577),l(94,87,47.4,28,13609584),l(87,70,51.4,28,14728577)}else if(t===1){for(let h=0;h<7;h++)l(138-h*7,131-h*7,10+h*4.75,28,h%2?12957586:15190943);n.push([89*i,43*i])}else for(let h=0;h<9;h++)l(132-h*11,121-h*11,Math.min(13.6,7+h*1.1),42,h%2?7951434:9069394);function c(h,d=.088){let f=.065;for(let[x,v]of n){if(h>=x+d)break;f+=(v-f)*Oe((x+d-h)/d)}return f}return h=>{let d=h*(1-o/s),f=s*(1-d);return{x:a.x+(r.x-a.x)*d,y:c(f),z:a.z+(r.z-a.z)*d,depth:f,heightAt:c}}}function k1(e,t,i,r,n,a,s){let o=et(e),l=et(o);l.rotation.y=a,l.userData.atlasPort=i;let c=ft(l),h=ft(l),d=[],f=t(i,!0),x=n*(r===0?.0158:.0133),v=ti(113+r);for(let y of f.faces){let[p,_,M]=y.center;if(r===1&&Math.abs(p)<12&&M>84&&M<93&&_>=42)continue;let b=r===1&&Math.abs(p)<61&&M>110&&M<136,S=y.vertices.map(R=>b?[((R[0]-10)*.67-58)*x,R[1]*.67*x,((R[2]-125)*.67+103)*x]:[R[0]*x,R[1]*x,R[2]*x]),[E,w,T]=y.rgb,C=j4.setRGB(E/255,w/255,T/255,li);y.material===2&&C.multiplyScalar(1.03),y.material===1&&C.multiplyScalar(.83),y.material===4&&C.multiplyScalar(1.15),c.tri(S,C,y.material===1)}c.flush();for(let{at:y,color:p,r:_,strength:M}of f.glows){if(_<19)continue;let b=qt(l,y[0]*x,y[1]*x,y[2]*x,x*_*2.04,p,M*(r===0?.5:.82));r===0&&(b.userData.gateLamp=!0)}for(let{at:y,color:p,length:_}of f.flags)d.push(bo(l,y[0]*x,y[1]*x,y[2]*x,p,_*x*1.45,_*x*.66)),Hn(l.children[l.children.length-1]);let m=n*(r?1.79:2.2),g=r===0?7631705:r===1?5605762:5268859;h.drum(0,-.94,0,m*.93,.89,P1[r],14,m),h.drum(0,-.13,0,m+.016,.103,g,14,m),r===1&&h.drum(0,-.07,0,m,.085,1469817,16,m);for(let y=0;y<21;y++){let p=y*Lt/21,_=Math.cos(p),M=Math.sin(p);if(M>.55&&Math.abs(_)<.58)continue;let b=.26+v()*.42,S=_*m,E=M*m;h.stone(S,-.35,E,.19+v()*.26,b,.32,kt(P1[r],1+v()*.45),p),y%3!==2&&r!==2&&(h.stone(S,b-.41,E,.24,.17,.23,kt(W4[r],.88+v()*.33),p+.3),M<.28&&q4(h,S,b-.31,E,.52+v()*.93,r?1532513:2382935))}if(r===2){for(let p of[-1,1]){h.block(.97*p,0,.62,1.07,.09,.19,9919822);for(let _=0;_<6;_++)h.block((.56+_*.157)*p,.089,.62,.105,.025,.09,16755815,0,!0)}let y=f.accents.find(p=>p.type==="beacon");if(y){let[p,_,M]=y.at,b=et(l,p*x,(_-1)*x,M*x),S=et(b,0,0,10*x),E=-p*x,w=Math.hypot(s.end.x-s.x,s.end.z-s.z)-M*x,T=Math.atan2(E,w),C=rc(.022,.3,.59),R=b.position.y-(.065+.515*.36);C.rotation.x=-Math.atan2(Math.hypot(E,w)-S.position.z,R),C.scale.y=(b.position.y+.514)/Math.cos(C.rotation.x),C.position.set(0,-C.scale.y/2,0).applyQuaternion(C.quaternion),S.add(C),qt(S,0,0,.004,.53,16772530,.81),d.push(A=>{b.rotation.y=T+(.75-T)*(.5+.5*Math.sin(A*.55))})}}let u=X4(h,r,x,s);return h.flush(),ii(o,0,-.505,0,m*3.5,m*3.25,464425,.83,!0).userData.waterShadow=!0,{root:o,radius:m,gate:u,dim:Ro(o),update(y){for(let p of d)p(y)}}}function N1(e,t,i,r){let n=et(e,t,0,i),a=ft(n);n.scale.setScalar(r);let s=(o,l,c,h,d=36,f=!1)=>a.drum(0,l,0,o,c,h,d,o,f);s(1.94,-.84,.53,Co),s(2.03,-.33,.09,Gd),s(2.08,-.25,.12,2371914),s(2.075,-.134,.065,ga),s(2.025,-.074,.07,3621206),s(1.8,-.003,.017,ga),s(1.765,.014,.009,2175048),s(1.48,.023,.008,9856063),s(1.45,.031,.008,2306894);for(let o=0;o<24;o++){let l=o*Lt/24,c=Math.sin(l),h=Math.cos(l);if(a.block(c*1.912,.002,h*1.912,o%3?.036:.09,.018,o%3?.095:.135,o%3?ga:D1,l,o%3===0),o%3)continue;let d=(x,v)=>[h*x+c*v,.045,-c*x+h*v],f=d(0,o%2?1.04:1.42);a.tri([d(-.31,.43),f,d(0,.256)],9922111),a.tri([d(0,.256),f,d(.31,.43)],14921065)}s(.6,.046,.016,ga,16),s(.536,.062,.01,Co,16);for(let o of[-1,1]){U1(n,a,o*1.76,.79,.34,16761434);for(let l=0;l<4;l++){let c=.72+l*.161;a.block(Math.sin(c)*o*1.97,0,Math.cos(c)*1.97,.27,.18,.105,5325137,o*c),a.block(Math.sin(c)*o*1.97,.18,Math.cos(c)*1.97,.28,.038,.118,ga,o*c)}}return a.flush(),ii(n,0,-.51,0,6,5.82,398374,.9,!0).userData.waterShadow=!0,n.dim=Ro(n),n}var F1=[6180945,7100243,7494740,6312022];function Z4(e,t,i,r){let n=et(e),a=et(e),s=ft(n),o=ft(a),l=34,c=(i-.1)*.5,h=t;for(let m=0,g=0;g<l;m++){let u=Math.min(l,g+r*(1+1.5*Oe(g/20))),y=t-g,p=t-u+Math.min(.012,(u-g)*.5),_=t-u>=-1.6?s:o;_===s&&(h=t-u);let M=kt(F1[3-m%4],1-.76*Oe(g/14));_.tri([[-c,.009,y],[c,.009,y],[c,.009,p],[-c,.009,p]],M),g=u}function d(m,g,u){let y=(g+u)*.5,p=g-u;m.block(0,-.233,y,i,.233,p,2629943);for(let _ of[-1,1])m.block(_*i*.5,-.07,y,.096,.081,p,8542264);m.flush(!1)}d(s,t,h),d(o,h,t-l);let f=Ro(n),x=Ro(a);function v(m,g=m){f(m),x(g),a.renderOrder=g>.7&&g<1?-1:0}return v(0),v}function z1(e,t,i,r,n,a){let s=i.x-t.x,o=i.z-t.z,l=Math.hypot(s,o),c=et(e,t.x,0,t.z),h=ft(c);c.userData.atlasRoad=Ao[a],c.rotation.y=Math.atan2(s,o);let d=Math.min(l*.36,r*.96),f=Math.max(d+.42,l-n),x=f-d,v=a?.919:1.04,m=(f+d)/2,g=Math.ceil(x/.312),u=x/g;h.block(0,-.233,m,v,.235,x+.11,2629943),h.block(0,-.182,m,v+.026,.05,x+.08,11301185);for(let S=0;S<g;S++){let E=d+(S+.5)*u;h.block(0,.005,E,v-.1,.037,u*.956,F1[S%4]),S%3===1&&h.block(0,.043,E,.068,.012,.068,16764281,Rt/4,!0)}let y=f-.87,p=Math.min(y,a?Math.max(2.43,1.32*l/Math.abs(s)):4.1),_=Math.round((y-p)/2.8);for(let S of[-1,1]){let E=S*v*.5;h.block(E,.008,m,.096,.069,x+.039,Gd),h.block(E,.078,m,.025,.012,x,16764281,0,!0);for(let w=0;w<=_;w++){let T=_?p+w*(y-p)/_:(p+y)/2;h.block(E,-.92,T,.18,.997,.192,Co),U1(c,h,E,T,.22,Sc[a],.9)}}h.drum(0,-.55,f,.67,.56,Co,12,.715),h.drum(0,.009,f,.733,.036,ga,12),h.drum(0,.046,f,.664,.019,7493446,12);for(let S of[-1,1])h.drum(S*.523,.065,f,.068,.014,D1,8,.068,!0);h.flush(),ii(c,0,-.506,m,v*2.36,x+1.1,331294,.68,!0).userData.waterShadow=!0;let M=Ro(c),b=ii(c,0,.068,0,1.38,1.87,Sc[a],0);return{dim:M,extend:Z4(c,d,v,u),focus(S,E){b.position.z=Math.min(f,Math.max(d,S*(l-n+.047)+.16)),b.material.opacity=E*.74}}}var $d={dawn:[2434643,16757654,1586523,5277088,6444413,16767428],day:[1059157,10216427,735590,2394513,3235449,16773071],dusk:[2366280,16749146,2105418,5455475,6437203,16761991],night:[527910,4282763,464942,737618,1518920,16768416]};function B1(e,t){return(t===1?[268842,5622713,333609,942439,1065554,16771001]:t===2?[658724,14576216,725032,2701136,2369340,16764598]:t===0?$d.dusk:$d[e]||$d.night).map(r=>new Ve(r))}var O1=`
 varying vec3 pt;varying vec2 clip;
 void main(){
    pt=(modelMatrix*vec4(position,1.)).xyz;
    vec4 p=projectionMatrix*viewMatrix*vec4(pt,1.);
    clip=p.xy/p.w*.5+.5;
    gl_Position=p;
 }`,H1=`
 varying vec3 pt;varying vec2 clip;
 uniform vec3 zenith,rim,deep,lagoon;
 uniform float time,night;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float noise2(vec2 p){
    vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y);
 }`,Y4=H1+`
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
 }`,K4=H1+`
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
 }`;function V1(e,t,i,r,n,a,s){let[o,l,c,h,d]=r,f=et(e),x={time:{value:0},night:{value:+n},zenith:{value:o},rim:{value:l},deep:{value:c},lagoon:{value:h},ports:{value:i.map(R=>new X(R.x,R.z,R.radius))},neon:{value:Sc.map(R=>new Ve(R))}},v={value:new Ct},m={value:new Ve},g=new Ot(new Vl(102,24,12),new yi({vertexShader:O1,fragmentShader:Y4,depthWrite:!1,side:_i,uniforms:{...x,slope:{value:0}}}));g.renderOrder=-4,f.add(g);let u=(a>=0?i[a].z:i[0].z)-(t.wide?4.25:5.55),y=new Ot(new Mr(112,88,6,4),new yi({vertexShader:O1,fragmentShader:K4,uniforms:{...x,solar:v,shine:m,foam:{value:1}}}));y.rotation.x=-Math.PI/2,y.position.set(0,-.514,u+43.6),y.renderOrder=-2,f.add(y);let p=ft(f),_=ti(1240);for(let R=0;R<3;R++)for(let A=-33;A<34;){let L=u-R*1.72-(.6+_()*1.67),P=1+_()*2.33,U=(.32+R*.417+_()*1.51)*(.44+.56*Math.min(1,Math.abs(A)/6)),O=kt(d,.52+R*.14+_()*.28).lerp(l,.045+.054*R*R);if(p.stone(A,-1.31,L,P,U+1.08,2.08,O,_()*Lt),R===0&&a!==2)for(let I=0;I<6;I++){let z=U*.54+.35+_()*1.1,V=A+_()*2.52-1.27,$=L+1.58+_()*.65;for(let K=0;K<3;K++)p.drum(V,-.62+K*z*.24,$,z*(.315-K*.06),z*.614,kt(d,.42+K*.22).lerp(l,.025),6,0)}R===0&&a===2&&p.block(A,-1,L,1,.62+_()*3.5,2,O),A+=P*.73}let M=Math.min(19,t.w/t.unit),b=t.h/t.unit,S=a<0?.72+Math.abs(i[1].x)/(s-i[1].z):0;for(let R of[-1,1])for(let A=0;A<28;A++){let L=u+A*(b*1.62+7)/28,P=.4+.6*Math.cos(A*1.11),U=.5*M+.91+.61*P+Math.max(0,L-s-1)*S,O=R*(U+_()*.52),I=.52+_()*1.35,z=kt(d,.3+_()*.44);if(p.stone(O,-.54,L,1.55,I,1.81,z,L),A%3){let V=I-.6,$=.64+_(),K=R*(U-.39);for(let xe=0;xe<3;xe++)p.drum(K,V+xe*.31*$,L,$*(.54-.102*xe),$*.95,kt(z,.87+xe*.32),6,0)}}p.flush(!1);let E=Array.from({length:17},(R,A)=>{let L=(1+A%2*.36)*(.39*M)*(A%2?-1:1),P=u+_()*b*1.5,U=_()*2;return{point:qt(f,L,U,P,.11+_()*.16,16765842),y:U,x:L}}),w=i[a<0?0:a],T=new Ve(16750386),C=new Ve(16776171);return(R,A)=>{x.time.value=R;let L=w.x+.358*M*A.x,P=w.z-1.6-1.42*A.altitude;v.value.set(L,P,.427+.13*(1-A.altitude),A.day*(a===2?.38:1)),m.value.copy(T).lerp(C,A.white);for(let[U,{point:O,x:I,y:z}]of E.entries())O.position.x=I+.72*Math.sin(R*.27+U),O.position.y=z+.255*Math.cos(R*.53+U*.8),O.material.opacity=.48+.39*Math.sin(R*.92+U*4)}}var Wd=.667,jd=e=>Math.atan2(Math.sin(e),Math.cos(e)),Io=-.22,Lo=.84,j1=e=>Oe(e/.21),G1=(e,t)=>Io+jd(e-Io)*j1(t),$1=(e,t)=>(e-t.h*.5)/t.unit/Math.sin(Wd);function J4(e,t,i){let r=new ss(t[5],i?2.13:2.42);r.position.set(-11,18,6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:58}),r.shadow.bias=-38e-5,r.shadow.normalBias=.014;let n=new $l(i?12046847:16186367,12681829,i?1.46:1.76),a=new ss(9953279,1.46);return a.position.set(7,6,-9),e.add(r,n,a),r}function W1(e){let t=e.geometry.attributes.position,i=[],r=1/0;for(let n=0;n<t.count;n++){let a=t.getY(n);if(a>r)continue;a<r&&(r=a,i.length=0);let s=wt().fromBufferAttribute(t,n);i.some(o=>o.equals(s))||i.push(s)}return i}function Q4(e,t,i){let r=nc(e,t,i,!0),{root:n,body:a,left:s,right:o,head:l,footA:c,footB:h}=r;n.userData.traveller=!0,a.children[0].material.color.setScalar(.83);let d=a.children[0].material.userData.keyLight;a.traverse(Hn);let f=c.position.y,x=h.position.y,v=W1(c),m=W1(h),g=wt();function u(_,M,b){_.updateMatrix();let S=n.scale.y,E=0;for(let w of M){g.copy(w).applyMatrix4(_.matrix).applyMatrix4(a.matrix);let T=b.heightAt?(b.heightAt(b.depth-g.z*S,.04)-b.y)/S:0;E=Math.max(E,T-g.y)}_.position.y+=E}a.position.z=-6*.00558;let y=ii(n,0,.004,0,1.48,1.08,593187,.91,!0);function p(_,M,b,S,E,w,T,C,R,A){n.scale.setScalar(i*(1-.5*T));let L=1-Oe((C-.76)/.21);n.visible=L>0,r.fade(L),n.position.set(_.x,_.y,_.z),n.rotation.y=M,d.set(-Math.sin(M)*.84,.54,-Math.cos(M)*.84,.47*T);let P=Math.sin(b)*S,U=Math.cos(b)*S;a.position.y=82*.00558-.432+.043*Math.abs(U),a.rotation.x=S*.084,a.rotation.z=P*.032,l.rotation.y=w+Math.sin(E*.63)*.126*(1-S)*(1-R*.84),l.rotation.x=-.067+.032*U-.13*R,c.rotation.x=P*.7,h.rotation.x=-P*.7;let O=.042*P*P;if(c.position.y=f+O+.158*Math.max(0,U),h.position.y=x+O+.158*Math.max(0,-U),S&&(a.updateMatrix(),u(c,v,_),u(h,m,_)),s.rotation.x=-P*.82,o.rotation.x=P*.82,s.rotation.z=-.078,o.rotation.z=.078,o.rotation.y=0,A?.pose){let I=1-Oe(A.release);Ld(o,1,A.pose,I),l.rotation.x+=A.pose.nod*.55*I}y.material.opacity=(.81-.19*Math.abs(U))*L}return{walk:p,root:n,head:l}}function q1(e,t,i){let r=new zn(-1,1,1,-1,.1,195),n=new as,a=new Ve(16776693),s=new Ve(16310723),o,l,c,h,d,f,x,v,m=-1,g=!0,u="night",y=0,p=!1,_=!1,M=0,b,S=-1/0,E=!1,w=null,T=1.67,C=-1,R=-1,A=0,L=0,P=0,U=0,O=!1,I,z=!1,V=!1,$=null,K=1,xe={yaw:Io,look:0,glance:0,stride:0,phase:0},ue=null;function W(){I?.resolve(),I=null}function Q(){return!l||R<0||p||_?Promise.resolve():O?I?.ready||Promise.resolve():(Ge()||(z=!0),O=!0,I={},I.ready=new Promise(he=>{I.resolve=he}),I.ready)}function se(){O&&P&&(z=!0),O=!1,W()}function pe(){se(),ue=null,P=0,A===1&&(U=1)}function Z(he,Pe,we=0,ve=0){!he||!Pe||o&&o.w===he&&o.h===Pe&&o.top===we&&o.bottom===ve||(o=Mc(he,Pe,we,ve),g=!0)}function ee(he){let Pe=Ao.indexOf(he.focus),we=he.result&&Pe>=0;(we||he.still||Pe!==R)&&se();let ve=he.sky||"night",nt=Number(he.avatar)||0;(u!==ve||_!==!!we||we&&Pe!==R)&&(g=!0),d&&y!==nt&&(vs(d.root),d=null),R!==Pe&&(z=!0,E=!!l&&Pe>=0&&!we&&!he.still),u=ve,y=nt,_=!!we,R=Pe,p=!!he.still,(Pe>=0||C<0||!A||p||M>=o?.w)&&(M=he.aside||0),(p||_||!l)&&(ue=null,$=null,V=!1,K=1,P=0,C=R,A=C===-1?0:1,U=A,L=0),C===-1&&R>=0&&(C=R)}function ie(){l&&(vs(l),f.shadow.dispose?.(),l=d=x=null)}function N(){ie(),m=_?R:-1,l=et(n);let he=B1(u,m),Pe=u==="night"||m===2;f=J4(l,he,Pe);let we=o.wide;c={x:0,y:.072,z:$1(o.hub,o)};let ve=we?1.06:1;x=o.zones.map(({id:nt,x:Ce,y:it},H)=>{let D=(H?1.77:2.16)*ve,q={x:(Ce-o.w/2)/o.unit,z:$1(it,o),radius:D};if(_&&H!==R)return q;let ne=[3.03,2,1.97][H]*ve,ce=q.z-c.z,re=Math.hypot(q.x,ce);q.yaw=Math.atan2(-q.x,-ce);let Re=_?H===1?.33:H===2?-.36:0:q.yaw,_e=Gt(1-ne/re);return q.end={x:q.x*_e,z:c.z+ce*_e},q.length=re*_e,q.bearing=Math.atan2(q.x,ce),q.city=k1(l,t,nt,H,ve,Re,q),q.city.root.position.set(q.x,0,q.z),_||(q.road=z1(l,c,q,1.97,ne,H)),q}),h=_?null:N1(l,0,c.z,1),v=V1(l,o,x,he,Pe,m,c.z),g=!1}function me(he){if(L=0,C<0||p||_)return;let Pe=R===C;if(ue&&(O||!Pe||ue.release>0?(ue.release+=he/.16,(!ue.pose||ue.release>=1)&&(ue=null)):U===1&&(ue.age+=he,ue.pose=Rd(ue.age,!0),ue.pose||(ue=null))),P&&(!O||!Pe)){P=Gt(P-he/.48);return}if(V===Pe){V=!Pe;let nt=x[C],Ce=G1(V?nt.yaw:nt.bearing,A),it=jd(Ce-xe.yaw);$=Math.abs(it)>.035?{from:xe,delta:it,u:0,duration:.09+.17*Math.abs(it)/Rt}:null,$&&(K=0),U=0}if($){if($.u=Gt($.u+he/$.duration),$.u<1)return;$=null;return}if(K=Gt(K+he/.12),Pe&&A===1){O?U>0?U=Gt(U-he/.26):P=Gt(P+he/.89):U=Gt(U+he/.31);return}U=0;let we=Pe?C===0?.93:.8:R>=0?.63:C===0?1.38:1.26,ve=Gt(A+(Pe?1:-1)*he/we);Pe&&ve===1&&!O&&(ue={age:0,release:0,pose:null}),L=Math.sign(ve-A),E&&Pe&&A<Lo&&ve>=Lo&&(E=!1,i?.()),A=ve,!A&&!Pe&&(C=R,L=0,V=!1,K=1)}function Ee(he){if(!o)return;let Pe=w==null?0:Gt((he-w)/1e3,0,z?.033:.144);z=!1,w=he,g&&N(),p||(T+=Pe,me(Pe));let we=p?2:T,ve=Oe(A),nt=Oe(P),Ce=Gt((A-.09)/.87),it=Oe(Ce),H=Oe((A-.3)/.25),D={x:0,z:0},q=0,ne=Wd,ce=o.unit,re=.5,Re=.5,_e={...c};if(C>=0){let Me=x[C],ke=M>0&&!_,Le=Math.min((o.w-M)*.75/(C===0?5.28:4.74),o.h*(_?.046:ke?.103:C===0?.052:.059))/o.unit;ce=o.unit*Math.pow(Le,ve),_e.x=Me.end.x*it,_e.z=ht(c.z,Me.end.z,it),_e.y=.042+.03*(1-Oe((it*Me.length-.46)/.27))+.023*Oe((.8-(1-it)*Me.length)/.25),D={x:Me.x*ve,z:Me.z*ve},ne=ht(Wd,_?.412:C===0?.5:.41,ve),q=(_?[0,-.23,.23][C]:Me.yaw)*ve,re=ht(.5,.5-M*.5/o.w,ve),Re=ht(.5,_?.262:ke?.553:.294,ve)-(!_&&!ke?.054*Math.sin(Rt*ve):0),_||Me.road.focus(it,Math.sin(it*Rt)),P&&(Object.assign(_e,Me.city.gate(nt)),D.x=ht(Me.x,_e.x,nt),D.z=ht(Me.z,_e.z,nt),ne=ht(ne,.285,nt),re=ht(re,.5,nt),Re=ht(Re,.59,nt),ce*=1+(ke?.82:1.26)*nt)}if(!_){d||(d=Q4(l,y,1.03));let Me=x[C],ke=Oe(U),He=Math.sin(Rt*ke),Le=P?Gt(Math.min(P,1-P)*6):He>.001?.34*He:L?Gt(Math.min(A,1-A)*8)*K:0,st=Me?G1(V?Me.yaw:Me.bearing+(C===1?Rt:-Rt)*ke,A):Io,j=ke,De=C===0?2.5:2,Ue=ht(Ce,it,.2)*De,Ye=ht(P,nt,.2)*(C===0?2:1.5),Se=-(Ue+ke+Ye)*Lt;if(V?(j=Math.max(0,xe.look-Pe/.36),Se=it*De*Lt,Le*=.87*Oe((A-.07)/.15)*Oe((1-A)/.16)):L&&(Le*=.9*Oe(Ce/.16)*Oe((1-Ce)/.16)),$){let{from:Xe,delta:Je,u:jt}=$,bt=Oe(jt);st=Xe.yaw+Je*bt,j=Xe.look*(1-bt),Se=Xe.phase-Rt*bt,Le=Xe.stride*(1-Oe(jt*2))+.23*Math.sin(bt*Rt)}let ge=Me&&!V?.09*jd(Me.bearing-Io)*Math.sin(Rt*j1(A)):0;d.walk(_e,st,Se,Le,we,ge,ve,P,j,ue),$&&(d.head.rotation.y=ht($.from.glance,d.head.rotation.y,Oe($.u))),xe={yaw:d.root.rotation.y,look:j,glance:d.head.rotation.y,stride:Le,phase:Se},h.dim(1-Oe((A-.55)/(Lo-.55)))}for(let[Me,ke]of x.entries()){if(!ke.city||(ke.city.update(we),_))continue;let He=Me===C||C<0?1:1-Oe((A-.32)/.57);ke.city.dim(He),Me!==C&&ke.road.focus(0,0),ke.road.dim(He),ke.road.extend(Me===C?H:0,Me===C?Oe((A-.65)/(Lo-.65)):0)}(!b||he-S>=15e3)&&(b=uc(),S=he),f.position.set(14*b.x,12+10*b.altitude,6),f.color.set(16753764).lerp(a,b.white).lerp(s,1-b.day),f.intensity=1.81+.28*b.day,v(we,b);let $e=o.w/ce,je=o.h/ce;r.left=-re*$e,r.right=$e*(1-re),r.top=Re*je,r.bottom=-(1-Re)*je;let ye=wt(D.x,0,D.z);r.position.set(ye.x+42*Math.sin(q)*Math.cos(ne),42*Math.sin(ne),ye.z+42*Math.cos(q)*Math.cos(ne)),r.lookAt(ye),r.updateProjectionMatrix(),r.updateMatrixWorld(!0),e(n,r,m<0?u==="dusk"?0:1:m,we,null,0,0),O&&P===1&&W()}function Ge(){return p||_?!1:ue||$||R!==C||P!==(O?1:0)?!0:C>=0&&(A<1||U!==(O?0:1))}return{resize:Z,accept:ee,frame:Ee,active:Ge,enter:Q,cancelEntry:se,progress:()=>A,atLanding:()=>C===R&&A>=Lo,pause(){pe(),E=!1,w=null,S=-1/0},dispose(){pe(),ie()}}}function X1(e,t,i){let r=e.parentElement,n=r.querySelector(".lobby-foot"),a=r.querySelector(".welcome"),s=Array.from(r.querySelectorAll('.gateways [data-act="choose"]')),o=q1((...I)=>h(...I),bc,t),l,c,h,d,f=0,x=0,v="",m=!1,g=!1,u=!1,y,p=()=>u||g||document.hidden||!e.isConnected;function _(I){if(y)return y.ready;if(p()||!c||l.still||l.result||l.focus!==I)return null;let z=y={};z.ready=new Promise(V=>{z.finish=()=>{y===z&&(y=null,clearTimeout(z.timer),V())}}),z.timer=setTimeout(z.finish,2500);try{Promise.resolve(o.enter()).then(z.finish,z.finish),f||(f=requestAnimationFrame(A))}catch{z.finish()}return z.ready}function M(){y?.finish(),u||o.cancelEntry()}function b(){f&&cancelAnimationFrame(f),f=0}function S(){y?.finish(),b(),o.pause()}function E(){d?.removeEventListener("webglcontextlost",w),h?.dispose?.(),c?.dispose?.(),c?.forceContextLoss?.(),c=h=null,v=""}function w(I){I.preventDefault(),u||(E(),m=!0,L(l))}function T(){let I=e.getBoundingClientRect(),z=Math.round(I.width),V=Math.round(I.height);if(!z||!V)return!1;let $=a?Math.round(a.getBoundingClientRect().bottom-I.top)+7:0,K=n?Math.round(I.bottom-n.getBoundingClientRect().top)+8:0,xe=Mc(z,V,$,K);s.forEach((se,pe)=>{let{left:Z,top:ee,width:ie,height:N}=xe.zones[pe],me="left:"+Z+"px;top:"+ee+"px;width:"+ie+"px;height:"+N+"px";se.getAttribute("style")!==me&&se.setAttribute("style",me)});let ue=0;if(l.result){let se=r.querySelector(".play-surface")?.getBoundingClientRect();se&&(ue=Math.max(0,z-se.width-2*(se.left-I.left)))}else if(l.focus&&(z>=850||z>V&&V<=470)){let se=document.querySelector("dialog[open][data-kind=config]");se&&(ue=se.offsetWidth+Math.min(z*.062,84))}o.resize(z,V,$,K),o.accept({...l,aside:ue}),c||(d=document.createElement("canvas"),[c,h]=xc(d,m),m||d.addEventListener("webglcontextlost",w),e.dataset.surface=m?"cpu":"gl");let W=Math.min(devicePixelRatio||1,1.75,1640/Math.max(z,V)),Q=[z,V,W].join("/");return Q!==v&&(c.setPixelRatio(W),c.setSize(z,V,!1),v=Q),!0}function C(I){o.frame(I),d.parentElement!==e&&e.replaceChildren(d);let z=o.active()?"walking":"rest";e.dataset.motion!==z&&(e.dataset.motion=z);let V=!l.focus&&o.progress()>.18;e.classList.contains("returning")!==V&&e.classList.toggle("returning",V),l.focus&&!l.result&&o.atLanding?.()&&i?.(l.focus),x=I}function R(){if(S(),E(),!m)return m=!0,L(l);e.dataset.surface="unavailable",e.classList.remove("returning"),l.focus&&!l.result&&i?.(l.focus)}function A(I){if(f=0,p())return S();let z=o.active()?m?20:60:m?6:20;if(I-x>1e3/z-1)try{C(I)}catch{return R()}l.still||(f=requestAnimationFrame(A))}function L(I,z=g){if(l=I,g=z,!I||p())return S();(l.still||l.result)&&y?.finish();try{if(!T())return;C(performance.now())}catch{return R()}!f&&!l.still&&(f=requestAnimationFrame(A))}let P=()=>L(l),U=typeof ResizeObserver<"u"?new ResizeObserver(P):null;for(let I of[e,a,n])I&&U?.observe(I);document.addEventListener("visibilitychange",P),window.addEventListener("resize",P),window.addEventListener("pagehide",S),window.addEventListener("pageshow",P);function O(){u=!0,S(),U?.disconnect(),document.removeEventListener("visibilitychange",P),window.removeEventListener("resize",P),window.removeEventListener("pagehide",S),window.removeEventListener("pageshow",P),o.dispose(),E(),e.replaceChildren(),e.removeAttribute("data-motion"),e.classList.remove("returning")}return{host:e,update:L,enter:_,cancelEntry:M,deferDraw:b,dispose:O}}var wc=[[0,"night","今夜玩哪一局？"],[5,"dawn","早安，开一局？"],[10,"day","今天玩哪一局？"],[17,"dusk","傍晚，来一局？"],[20,"night","今晚玩哪一局？"]];function Po(e=new Date){let t=e.getHours(),i=wc.length-1;for(;i&&t<wc[i][0];)i--;let[,r,n]=wc[i];return{id:r,title:n,file:(r==="night"?"wintergarden":r)+".webp"}}function Z1(e,t=()=>new Date){let i=null;function r(){i!==null&&clearTimeout(i),i=null}function n(){r();let a=t(),s=new Date(a.getTime()),o=wc.find(([l])=>l>a.getHours());s.setHours(o?o[0]:24,0,0,0),i=setTimeout(n,Math.max(50,s.getTime()-a.getTime()+25)),typeof i?.unref=="function"&&i.unref(),e(Po(a))}return{start:n,stop:r}}var Y1={pawn:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zM8 4h4v4H8zM4 8h4v4H4zm4 4h4v4H8zm-4 4h4v4H4zM16 4h4v4h-4zm-4 4h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4z"/>',cube:'<path d="M14 4h4v2h-4zm-4-2h4v2h-4zM6 8h4v2H6zm0 10h4v2H6zm4-8h4v2h-4zm0 10h4v2h-4zm4-12h4v2h-4zm0 10h4v2h-4zM6 4h4v2H6zM2 6h4v2H2zm0 10h4v2H2zM18 6h4v2h-4zm0 10h4v2h-4z"/>  <path d="M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2z"/>',photo:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-4 8h2v2h-2zm-2 2h2v2h-2zm4 0h2v2h-2zm-8 0h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z"/>  <path d="M20 16h2v2h-2zM8 16h2v2H8zm-2 2h2v2H6zM8 6h2v2H8zM6 8h2v2H6zm2 2h2v2H8zm2-2h2v2h-2z"/>',expand:'<path d="M4 13h16v-2H4zm7-8h2V3h-2zM9 7h4V5H9zm4 0h2V5h-2zm2 2h2V7h-2zM7 9h8V7H7zm4 10h2v2h-2zm-2-2h4v2H9zm4 0h2v2h-2zm2-2h2v2h-2zm-8 0h8v2H7z"/>',pivot:'<path d="M17 5h2v2h-2zM5 17h2v2H5zm6-14h2v6h-2zM9 1h2v8H9zm0 8h2v2H9zm10 8H9v2h10zM5 7H3v10h2z"/>  <path d="M13 15h-2v6h2zm2-2h-2v8h2zm0 8h-2v2h2zM5 5h10v2H5zm14 12h2V7h-2z"/>',people:'<path d="M5 2h6v2H5zm10 0h4v2h-4zM5 10h6v2H5zm10 0h4v2h-4zm4-6h2v6h-2zm-8 0h2v6h-2zM3 4h2v6H3zM0 18h2v4H0zm14 0h2v4h-2zm8 0h2v4h-2zM4 14h8v2H4zm12 0h4v2h-4zM2 16h2v2H2zm10 0h2v2h-2zm8 0h2v2h-2z"/>',clock:'<path d="M6 2h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zm-2-2h2v2h-2zM4 4h2v2H4zm2 18h12v-2H6zm12-2h2v-2h-2zM4 20h2v-2H4zm7-14h2v7h-2zm2 7h2v2h-2zm2 2h2v2h-2z"/>',history:'<path d="M6 2h14v2H6zm0 18h14v2H6zM20 4h2v16h-2zM4 4h2v16H4z"/>  <path d="M2 7h6v2H2zm0 4h6v2H2zm0 4h6v2H2zM16 4h2v16h-2z"/>',speaker:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm10 0h-4v-2h4v2ZM7 10H5v4h2v2H3V8h4v2Zm14 6h-2V8h2v8Zm-4-2h-2v-4h2v4ZM9 8H7V6h2v2Zm10 0h-4V6h4v2Z"/>',mute:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm-2-8H5v4h2v2H3V8h4v2Zm10.001 5.224h-2v-2H17v-2h-1.999v-2h2v2H19v2h-1.999v2Zm3.999 0h-2v-2h2v2Zm0-4h-2v-2h2v2ZM9 8H7V6h2v2Z"/>',book:'<path d="M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z"/>',arrow:'<path d="M4 11v2h16v-2zm12 2v2h2v-2zm-2 2v2h2v-2zm-2 2v2h2v-2zm4-6V9h2v2z"/>  <path d="M14 15V7h2v8zm-2 2V5h2v12z"/>',right:'<path d="M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z"/>',down:'<path d="M13 16h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 10H5V8h2v2Zm12 0h-2V8h2v2Z"/>',back:'<path d="M20 11v2H4v-2zM8 13v2H6v-2zm2 2v2H8v-2zm2 2v2h-2v-2zm-4-6V9H6v2z"/>  <path d="M10 15V7H8v8zm2 2V5h-2v12z"/>',close:'<path d="M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z"/>',key:'<path d="M11 18H3V16H11V18ZM23 15H21V18H17V16H19V13H21V11H11V8H13V9H23V15ZM3 16H1V8H3V16ZM17 16H15V15H13V16H11V13H17V16ZM9 14H5V10H9V14ZM11 8H3V6H11V8Z"/>',ticket:'<path d="M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM4 8h16v4H4zm2 6h6v2H6z"/>',check:'<path d="M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z"/>',plus:'<path d="M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z"/>',copy:'<path d="M8 6h12v2H8zM4 2h12v2H4zm2 6h2v12H6zM2 4h2v12H2zm6 16h12v2H8zM20 8h2v12h-2zm-4-4h2v2h-2zM4 16h2v2H4z"/>',chat:'<path d="M20 2H4v2h16zm0 14H6v2h14zm2-12h-2v12h2zM4 4H2v18h2zm2 14H4v2h2zm0-6h4v2H6zm0-4h8v2H6z"/>',send:'<path d="M4 19h4v2H2v-8h2v6Zm8 0H8v-2h4v2Zm4-2h-4v-2h4v2Zm4-2h-4v-2h4v2Zm-10-2H4v-2h6v2Zm12 0h-2v-2h2v2ZM8 5H4v6H2V3h6v2Zm12 6h-4V9h4v2Zm-4-2h-4V7h4v2Zm-4-2H8V5h4v2Z"/>',star:'<path d="M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4z"/>',cards:'<path d="M6 8h12v2H6zm0 4h8v2H6zM4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2z"/>',eye:'<path d="M16 20H8v-2h8v2Zm-8-2H4v-2h4v2Zm12 0h-4v-2h4v2ZM4 16H2v-2h2v2Zm10-6h-2v2h2v-2h2v4h-2v2h-4v-2H8v-4h2V8h4v2Zm8 6h-2v-2h2v2ZM2 14H0v-4h2v4Zm22 0h-2v-4h2v4ZM4 10H2V8h2v2Zm18 0h-2V8h2v2ZM8 8H4V6h4v2Zm12 0h-4V6h4v2Zm-4-2H8V4h8v2Z"/>',lock:'<path d="M5 8h14v2H5zm0 12h14v2H5zM3 10h2v10H3zm16 0h2v10h-2zM7 4h2v4H7zm2-2h6v2H9zm6 2h2v4h-2z"/>',replay:'<path d="M13 20H9V18H13V20ZM19 16H21V18H19V20H17V18H15V16H17V8H19V16ZM9 18H7V16H9V18ZM7 6H9V8H7V16H5V8H3V6H5V4H7V6ZM15 16H13V14H15V16ZM23 16H21V14H23V16ZM3 10H1V8H3V10ZM11 10H9V8H11V10ZM17 8H15V6H17V8ZM15 6H11V4H15V6Z"/>',flag:'<path d="M4 2h2v20H4z"/>  <path d="M4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z"/>',play:'<path d="M15 11h-2V9h2zm0 4h-2v-2h2zm-2 2h-2v-2h2zm0-8h-2V7h2zm-2-2H9V5h2zM9 21H7V3h2zm6-8h2v-2h-2zm-6 4h2v2H9z"/>',crown:'<path d="M3 3h2v12H3zm16 0h2v12h-2zm-8 0h2v2h-2zM9 5h2v2H9zM5 5h2v2H5z"/>  <path d="M3 3h2v2H3zm4 4h2v2H7zm6-2h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2zM5 15h14v2H5zm-2 4h18v2H3z"/>',shuffle:'<path d="M10 19H2v-2h8v2Zm12 0h-8v-2h8v2Zm-10-2h-2v-6h2v6Zm6-10h2v2h2v2h-2v2h-2v2h-2v-4h-4V9h4V5h2v2ZM8 11H2V9h6v2Z"/>',spy:'<path d="M15 10h5v2h-5zM4 10h5v2H4zm16 2h2v5h-2zM9 12h2v5H9zm4 0h2v5h-2zM2 12h2v5H2zm13 5h5v2h-5zM4 17h5v2H4zm7-5h2v2h-2zM2 6h2v6H2zm18 0h2v6h-2zM4 4h2v2H4zm14 0h2v2h-2zM6 12h3v2H6zm11 0h3v2h-3zM4 14h2v3H4zm11 0h2v3h-2zm-9 2h3v1H6zm11 0h3v1h-3zm-9-2h1v2H8zm11 0h1v2h-1z"/>',shield:'<path d="M4 2h16v2H4zM2 4h2v10H2zm18 0h2v10h-2zM4 14h2v2H4zm2 2h2v2H6zm4 4h4v2h-4zm10-6h-2v2h2zm-2 2h-2v2h2zm-2 2h-2v2h2zm-6 0H8v2h2z"/>',mask:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',dossier:'<path d="M4 4h6v2H4zm0 14h16v2H4zM20 8h2v10h-2zM2 6h2v12H2zm8 0h10v2H10z"/>',case:'<path d="M2 8h2v12H2zm18 0h2v12h-2zM4 6h16v2H4zm0 14h16v2H4zM8 4h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2z"/>',focus:'<path d="M5 1h14v2H5zM3 3h2v2H3zm0 16h2v2H3zm16 0h2v2h-2zm0-16h2v2h-2zm2 2h2v14h-2zM5 21h14v2H5zM1 5h2v14H1zm8 0h6v2H9zM5 9h2v6H5zm4 8h6v2H9zm8-8h2v6h-2zm-6 0h2v2h-2zM7 7h2v2H7zm0 8h2v2H7zm8 0h2v2h-2zm0-8h2v2h-2zm-6 4h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2z"/>',menu:'<path d="M20 18H4v-2h16v2Zm0-5H4v-2h16v2Zm0-5H4V6h16v2Z"/>',pair:'<path d="M7 2h14v2H7zm0 14h14v2H7zm-4 4h14v2H3zM5 4h2v12H5zM1 8h2v12H1zm20-4h2v12h-2zm-4 6h2v2h-2zm2 2h2v2h-2zm-4 0h2v2h-2zm-2 2h2v2h-2zm-2-8h2v2h-2zM9 8h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2zM3 6h2v2H3zm14 12h2v2h-2z"/>',moon:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',undo:'<path d="M18 20h-6v-2h6v2Zm2-2h-2v-8h2v8Zm-10-4H8v-2H6v-2H4V8h2V6h2V4h2v4h8v2h-8v4Z"/>',trophy:'<path d="M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z"/>'};var It={avalon:{name:"阿瓦隆",type:"阵营推理",time:"30–60",min:5,max:10,intro:"三次远征成功，守住梅林。",steps:[["秘密身份","好人要完成三次任务，邪恶阵营要破坏三次。梅林认得大部分坏人，却不能暴露自己。"],["组队与投票","队长点棋子选人，讨论后分别点「发言完毕」，再投票。同意过半才出发。连续三次否决后，下一支队伍讨论完直接出发。"],["执行任务","队员秘密出牌。好人只能出成功，坏人可选失败。通常有一张失败牌就失败，7 人及以上的第四轮需要两张。"],["最后的机会","好人完成三次任务后，刺客还有一次机会指出梅林。命中则邪恶阵营翻盘，猜错则好人获胜。"]],hint:"第一次玩？当好人就观察投票，当坏人也可以先帮忙完成任务。"},undercover:{name:"谁是卧底",type:"语言推理",time:"10–20",min:3,max:8,intro:"说出线索，找出拿到不同词的人。",steps:[["看自己的暗号","多数人拿到同一个词，卧底拿到另一个相近的词。只有暗号是确定的，谁都可能是卧底。"],["描述暗号","每人说一个特征，不要直接说出暗号。说完请点「发言完毕」。线上依次发言，线下自行决定先后。"],["投出怀疑对象","点一位玩家，再确认投票。最高票出局，平票时只在并列玩家中重投。出局后可以旁观。"],["揭晓胜负","找出所有卧底，平民获胜。场上卧底人数达到平民人数，卧底获胜。"]],hint:"第一句可以从使用场景说起，给自己留一点余地。"},cipher:{name:"无间风云",type:"警匪推理",time:"15–30",min:4,max:8,intro:"查清身份，保住己方首领。",steps:[["确认阵营","每人三张底牌。探长带领忠警，主谋带领黑警，首领牌优先。没有首领牌，就看忠诚与变节哪种更多。"],["每回合选一项行动","调查一张暗牌、领装备、拿枪牌或开枪。领装备和拿枪牌都要亮一张自己的暗牌，全部已亮则免。"],["瞄准与开枪","拿枪时先选目标，下次轮到你才能开枪。持枪时若调查或领装备，行动后可以改指。开枪后 24 秒自动结算，全员表态可提前结算。开枪者可在结算前撤回。"],["保护首领","没有人阻止时，目标亮出全部底牌。普通成员出局，首领第一次受伤并补装备，第二次出局。对方首领出局即胜。一人集齐两张首领牌则独赢。"],["使用装备","共 16 种装备，每人只留一件。有人开枪时，「证人保护」能阻止开枪，旁观者可用「替身通行证」代替目标。选「不干预」后就不能再用装备。"],["咖啡接手","在别人的回合打出咖啡，等对方结束后轮到你，再从你的位置继续。"]],hint:"初次试玩先查一张牌。只看到一张忠诚，还不能确定对方是忠警。"}},Mi={good:"好人",evil:"邪恶",civilian:"平民",undercover:"卧底",honest:"忠警",crooked:"黑警",solo:"双面人"},fe=(e,t=20)=>`<svg class="glyph" aria-hidden="true" width="${t}" height="${t}" fill="currentColor" viewBox="0 0 24 24">${Y1[e]||""}</svg>`,Ne=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function Si(e,t=""){let i=ui(e);return`<span aria-hidden="true" class="portrait ${t}" data-animal="${i.name}"><img class="portrait-strip${i.duo?" duo-strip":i.masked?" masked-strip":""}" alt="" draggable="false" src="./art/${i.photo}" style="left:-${i.x}%;top:-${i.y}%"></span>`}var Ss=e=>`<span aria-hidden="true" class="illustration ${e}"></span>`,qd=e=>`<span class="metadata">${fe("people",17)} ${e.min}–${e.max} 人<i></i>${fe("clock",16)} ${e.time} 分钟</span>`,Xd=()=>'<span class="trim" aria-hidden="true"></span>';function K1(e){let t=It[e];return`<div class="guide ${e}"><div class="guide-banner"><div class="minor-heading">${fe("book")} 游戏规则</div>
    <h2 id="dialog-title">${t.name}${e==="cipher"?" · 雾港对峙":""}</h2>${qd(t)}
    <p>${t.intro}</p></div>
    <ol>${t.steps.map(([i,r])=>`<li><div><strong>${i}</strong><p>${r}</p></div></li>`).join("")}</ol>
    <aside>${fe("star",16)}${t.hint}</aside></div>`}var ae=(e,t,i="plain",r=!1,n="")=>`<button type="button" class="${i}" data-act="${e}" ${r?"disabled":""} ${n}>${t}</button>`,va=(e,t,i,r="")=>ae(e,fe(t),"tool",!1,`aria-label="${i}" title="${i}" ${r}`);function J1(e){return`<canvas width="640" height="548" data-realm="${e}" class="miniature" aria-hidden="true"></canvas>`}var e5=(e,t)=>typeof e=="string"&&e.startsWith(t)&&/^[A-Za-z0-9_-]{32}$/.test(e.slice(t.length));function t5(e){let t=crypto.getRandomValues(new Uint8Array(24));return e+btoa(String.fromCharCode(...t)).replace(/\+/g,"-").replace(/\//g,"_")}function Zd(e,t,i){let r=["avalon","undercover","cipher"].includes(i)?"invite-"+i+".html":"",n=new URL("./"+r,e);return n.searchParams.set("room",String(t)),n.href}async function Tc(e,t,i=""){let r=new AbortController,n=setTimeout(()=>r.abort(),i?15e3:8500);try{let a={"Content-Type":"application/json"};i&&(a["X-Roundtable-Book"]=i);let s=await fetch(e,{method:"POST",headers:a,body:JSON.stringify(i?{...t,avatar20:!0}:t),signal:r.signal,credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer"}),o=await s.json();if(s.status>=500)throw Error("暂时无法连接房间服务。");if(!s.ok||!o.ok)throw Object.assign(new Error(o.error||"操作没有完成，请重试"),{code:o.errorCode||"REQUEST",active:o.active});return o}finally{clearTimeout(n)}}function ws(e){return Object.assign(new Error(e),{code:"STORAGE"})}function Q1(e,t){if(!e)return null;let i=new URL(e),r=["127.0.0.1","localhost"].includes(i.hostname);if(i.protocol!=="https:"&&!r)throw Error("请使用安全的连接。");let n="WX1.",a=g=>e5(g,n),s=i.href,o="roundtable.wechat.v1";function l(){try{let g=t().getItem(o);return a(g)?g:null}catch{return null}}function c(g){if(!a(g))throw ws("存档码格式不正确。");try{if(t().setItem(o,g),l()===g)return}catch{}throw ws("请允许当前浏览器保存网站数据，再使用云存档。")}let h=l();function d(){if(!h){let g=l()||t5(n);c(g),h=g}if(l()!==h)throw ws("此设备已切换存档，请刷新页面。");return h}async function f(g){let u=d(),y=await Tc(s,g,u);if(h!==u||l()!==u)throw ws("此设备已切换存档，请刷新页面。");return y}async function x(g){let u=g.trim();if(!a(u))throw ws("请输入以 "+n+" 开头的完整个人存档码。");let y=await Tc(s,{op:"book"},u);if(!y.profile)throw ws("找不到这份存档，请核对后重试。");return{key:u,profile:y.profile,active:y.active}}function v(g){c(g),h=g}function m(){h&&h===l()&&t().removeItem(o),h=null}return{call:f,preview:x,use:v,forget:m,storageName:o,exists:()=>!!h,key:()=>h&&l()===h?h:null}}function Ec(){let e=crypto.getRandomValues(new Uint8Array(1))[0]%Sr.length;return{avatar:e,nickname:Sr[e]}}function eg(){return'<span class="edition" title="微信和网页共用同一张桌">微信同桌</span>'}function Yd(e){return!e||!It[e.id]?"":ae("resume",fe("replay",16)+"继续"+It[e.id].name+" · "+Ne(e.code),"resume-room")}function tg(e){return`<div class="archive-bar"><div class="archive-note">${fe(e?"check":"key",17)}
    <span>${e?"已连接云存档":"保存名片或开局时建立云存档"}</span></div>
    ${ae("archive",e?"备份与恢复":"找回存档","inline")}</div>`}function ig(e,t){return`<div class="sheet archive">
    <div class="minor-heading">${fe("lock",17)} 仅自己可见</div><h2 id="dialog-title">个人云存档</h2>
    <p class="note">微信与网页共用同一份 WX1 存档。</p>
    ${t?`<div class="archive-person">${Si(e.avatar)}
      <div><b>${Ne(e.nickname)}</b><small>个人资料和已结束的对局自动保存</small></div></div>
      <p>换设备前请备份个人存档码。凭它就能找回名片和战绩，这也是唯一的恢复凭证。</p>
      <div class="archive-warning">${fe("lock",18)}<span>请保存在安全的地方。邀请朋友只需要房间号，别把存档码发给任何人。</span></div>
      ${ae("copyBook",fe("copy",18)+"复制个人存档码","primary")}
      ${ae("revealBook",fe("eye",16)+"显示存档码","secondary",!1,'aria-pressed="false"')}
      <div class="secret-output" hidden><input id="backup-value" aria-label="我的个人存档码" readonly autocomplete="off" spellcheck="false"></div>`:"<p>已经玩过？输入之前备份的个人存档码，在这里继续使用自己的头像、昵称和对局记录。</p>"}
    ${ae("restoreBook",fe("key",17)+(t?"使用其他存档":"输入个人存档码"),t?"secondary":"primary")}
    <p class="privacy-note">无需注册。昵称和头像会显示给同桌玩家。个人记录保存游戏、时间、人数、自己的身份和赛果，不保存聊天内容与他人身份。房间闲置约四小时后失效。</p>
    <div class="archive-actions">
       ${ae("editCard","返回名片","inline")}
       ${t?ae("bookOptions","存档管理","inline"):""}
    </div></div>`}function rg(e){return`<form class="sheet archive" id="restore-book">
    <div class="minor-heading">${fe("key",17)} 跨设备恢复</div><h2 id="dialog-title">找回个人存档</h2>
    <p>请在原设备上点右上角头像，打开「备份与恢复」并复制存档码。</p>
    <label for="restore-value">个人存档码</label>
    <input id="restore-value" type="password" class="field" name="pass" maxlength="90" placeholder="WX1. …" autocomplete="off" autocapitalize="none" spellcheck="false" required>
    ${e?"<small>这会切换本机的存档。请先备份当前存档码，原记录会保留在云端。</small>":""}
    <button class="primary">核对存档</button>${ae("archive","返回","secondary")}</form>`}function ng(e){return`<div class="sheet archive"><h2 id="dialog-title">使用这份存档？</h2>
    <div class="archive-person">${Si(e.avatar)}<strong>${Ne(e.nickname)}</strong></div>
    <p>确认后，本设备将同步这份名片和对局记录。</p>
    ${ae("useBook","确认使用","primary")}${ae("archive","取消","secondary")}</div>`}function ag(){return`<div class="sheet archive"><h2 id="dialog-title">存档管理</h2>
    <p>退出后本机将不再关联这份云存档。请先备份存档码，否则无法找回。</p>
    ${ae("archive","返回备份","primary")}
    ${ae("forgetBook","仅在本机退出","secondary")}
    ${ae("erasePrompt","删除我的云存档","danger")}</div>`}function sg(){return`<form class="sheet archive" id="erase-book">
    <h2 id="dialog-title">删除云存档？</h2>
    <p>删除后，所有设备上的这份名片、战绩和存档码都将失效。此操作无法撤销。</p>
    <label for="confirm-erase">请输入「删除」以确认</label>
    <input id="confirm-erase" name="confirm" class="field" required autocomplete="off" pattern="删除" maxlength="2">
    <button class="danger" disabled>永久删除</button>
    ${ae("archive","取消","secondary")}</form>`}function og(e){return`<div class="sheet archive"><h2 id="dialog-title">已在另一张桌边</h2>
    <p>${Ne(It[e.id]?.name)} · ${Ne(e.code)}。一份存档只能占一个座位，回到原桌后可以继续或离开。</p>
    ${ae("resume","回到原桌","primary")}${ae("close","返回大厅","secondary")}</div>`}var i5=e=>new Date(e).toLocaleString("zh-CN",{year:"numeric",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1});function Kd(e,t,i=1){let{wins:r,total:n,entries:a,before:s}=t,o=a.map(l=>{let c=It[l.id],h=l.role||Mi[l.side];if(!c)return"";let d=Ne(l.count)+" 人",f=l.seconds<60?"不到 1 分钟":Math.max(1,Math.round(l.seconds/60))+" 分钟",x=l.id==="avalon"?"任务 "+l.trace.filter(v=>v==="win").length+" 成 "+l.trace.filter(v=>v==="loss").length+" 败":"共 "+l.rounds+(l.id==="cipher"?" 回合":" 轮");return`<details class="past-game ${l.id}">
      <summary>
        <span class="mini-art">${Ss(l.id)}</span>
        <span class="past-name"><b>${c.name}</b><small>${i5(l.at)} · ${d}</small></span>
        <span class="past-label ${l.won?"victory":""}">${l.won?"胜利":"落败"}<small>${Ne(h)}</small></span>
        ${fe("down",15)}
      </summary>
      <div class="past-result">${Ne(Mi[l.winner])}胜利 · ${x}<small>${f}${l.practice?" · 单人试玩":""}${l.reason?" · "+Ne(l.reason):""}</small></div>
    </details>`}).join("");return`<div class="sheet archive results">
    <h2 id="dialog-title">对局记录</h2>
    <div class="stats">
      ${Si(e.avatar)}
      <div><b>${Ne(e.nickname)}</b><small>${n?"云端记录":"个人名片"}</small></div>
      <span><strong>${n}</strong>总局数</span><span><strong>${r}</strong>获胜</span>
    </div>
    ${n?`<div class="past-list">${o}</div>`:`<div class="empty">${fe("history",37)}<p>还没有完成的对局</p><small>每次结算都会自动记录你的身份和赛果。</small>${ae("close","去选一局","secondary")}</div>`}
    ${i>1||s?`<div class="book-pages">${ae("newer","上一页","inline",i===1)}<span>${i}</span>${ae("older","下一页","inline",!s)}</div>`:""}
    ${ae("archive",fe("key",16)+"存档备份与恢复","inline archive-link")}</div>`}function Ac(e=0){let t=null,i=e;return{advance(r){return t!==null&&(i+=Math.max(0,Math.min(160,r-t))),t=r,i},read(){return i},pause(){t=null}}}function Er(e,t){let i=Math.min(1,Math.max(0,e/t));return i*i*(3-2*i)}function Cc(e=0){let t=Ac(e),i=Ac(e),r=t;return{focus(n){let a=n?i:t;return a===r?!1:(r.pause(),r=a,r.pause(),!0)},read:()=>r.read(),pause:()=>r.pause(),advance:n=>r.advance(n)}}function lg(e,t,i="",r=!1){if(e&&e.posture===t&&e.mark===i)return e;let n={posture:t,mark:i,pose:null,lighting:[0,0,0,0],move:null};if(!e?.pose||r||i==="private"||e.mark==="private"||e.mark==="nominated"&&i!=="voting"||e.mark==="voting"&&!i)return n;let a=i==="joining"||i==="nominated",s=i==="runoff"&&e.mark!=="runoff";return!a&&!s&&e.posture===t&&!e.move||(n.move={from:e.pose.slice(),glow:e.lighting[3],raised:a,candidate:s,start:null}),n}function cg(e,t,i,r){let n=e.move;n&&n.start==null&&(n.start=i);let a=n?Math.max(0,i-n.start):0;if(!n||r||a>=(n.raised||n.candidate?660:230))return e.pose=t,e.move=null,e.lighting[3]=0,t;let s=Er(a,220),o=t.map((h,d)=>n.from[d]+(h-n.from[d])*s),l=n.raised?.92:n.candidate?.48:0,c=a<85?n.glow+(l-n.glow)*Er(a,85):l*(1-Er(a-85,575));return e.lighting[3]=c,n.raised&&(o[2]+=.32*Math.sin(Math.PI*Er(a,395))),e.pose=o,o}var Ts=[{id:"lens",title:"显影镜",effect:"查验另一人的一张暗牌，不消耗本轮行动。",when:"任意行动阶段"},{id:"press",title:"记者证",effect:"选一张你亲自查过、仍然有效的暗牌，向全桌公开。",when:"任意行动阶段"},{id:"veil",title:"化名册",effect:"收回你的一张普通明牌，重新混排自己的暗牌。已受伤时不可用。",when:"任意行动阶段"},{id:"swap",title:"调包信",effect:"交换自己与另一人各一张暗牌。可能更换阵营，集齐两张首领牌可独赢。",when:"任意行动阶段"},{id:"seal",title:"封存令",effect:"让另一位持牌者交回枪牌，解除其指向。",when:"任意行动阶段"},{id:"witness",title:"证人保护",effect:"阻止本次开枪，开枪者交回枪牌。已表态后不能再用。",when:"开枪后、结算前"},{id:"shift",title:"换班表",effect:"改变轮转方向，此后按新方向行动。",when:"任意行动阶段"},{id:"aid",title:"急救箱",effect:"移除一名在场首领的受伤标记。已经亮出的牌仍然公开。",when:"任意行动阶段"},{id:"return",title:"接应车",effect:"令一名出局的普通成员以公开身份回到桌边。",when:"任意行动阶段"},{id:"mirror",title:"替身通行证",effect:"仅旁观者可在表态前替代目标。每次开枪限改一次，倒计时继续。",when:"开枪后、结算前"},{id:"split",title:"密令改签",effect:"把自己的一张普通暗牌在忠诚与变节间翻转，可能换队。首领牌不能改签。",when:"任意行动阶段"},{id:"coffee",title:"咖啡",effect:"当前回合结束后由你行动，再从你的位置按当前方向轮转。已有接手人时不能用。",when:"其他玩家的回合"},{id:"bag",title:"证物袋",effect:"把一位桌友的装备交给另一位桌友，不能交给自己。收到第二件时由接收者选留一件。",when:"任意行动阶段"},{id:"polygraph",title:"测谎仪",effect:"与另一人互查全部暗牌。双方只在各自的私人笔记里看到结果。",when:"任意行动阶段"},{id:"serum",title:"吐真剂",effect:"指定一位还有暗牌的玩家，由对方自己选一张公开。可以指定自己。",when:"任意行动阶段"},{id:"taser",title:"电击器",effect:"自己行动且没有枪牌时，从另一人接手枪牌并立即选定指向。本回合不能开枪。",when:"自己的行动阶段"}];var Uo=Ts.map(e=>e.id),ko=["quest","sunstone","bloodstone","approve","reject","mark","chest","crown","ballot","lantern"],r5=new Set(Uo.concat(ko)),Jd=new Map,rt=14723153,Xt=11366206,ri=16771258,Zt=1974580,Do=4605272,Rc=7484711,As=1209198,Qd=7662559,Cs=16742739,xa=9644353,Es=2181233,n5=5517387;function dg(e){return r5.has(e)?(Jd.has(e)||Jd.set(e,cs(e,t=>a5(t,e))),Jd.get(e)):null}function a5(e,t){let{drum:i,box:r,beam:n,face:a,joint:s,at:o}=e,l=(v,m,g,u,y,p,_,M=0)=>r(v,m-y*.5,g,u,y,p,_,M),c=(v,m,g,u,y=0)=>n(v,m,g,u,8,y),h=(v,m,g,u,y,p,_=0,M=24)=>n([v,m,g],[v,m,g+y],u,p,M,_),d=(v,m,g,u,y,p)=>{let _=[[v-u,m,g],[v,m+y,g],[v+u,m,g],[v,m-y,g]];for(let M=0;M<4;M++)a([_[M],_[(M+1)%4],[v,m,g+u*.6]],p,M===0?Qe:Yt)};function f(v,m,g,u){for(let y of[-1,1])for(let p of[-1,1])l(y*(v-12),m+p*(u-6),g,25,9,9,rt,B),l(y*(v-6),m+p*(u-13),g,9,25,9,rt,B)}function x(v,m,g,u=rt){l(v,m,g,26,35,10,u,B),l(v,m,g+6,13,16,4,Zt),l(v,m+5,g+10,7,17,4,rt)}if(t==="lens"){c([-134,-80,0],[-15,68,0],21,Xt,B),c([-133,-81,0],[-64,6,0],23,Rc),c([-144,-95,0],[-133,-81,0],26,rt,B),c([-71,-3,0],[-61,10,0],28,rt,B),h(41,119,-19,107,37,rt,B),h(41,119,18,95,5,Zt),h(41,119,23,85,6,2777963,Yt),h(41,119,29,77,4,4697780,Yt),h(41,119,-23,89,6,3843763,Yt);for(let v=0;v<3;v++)c([8+v*18,171-v*6,36],[-11+v*16,143-v*11,36],5-v,12386292,Qe);d(93,69,32,7,11,ri)}else if(t==="press"){l(0,56,0,254,166,97,Zt),l(0,129,1,258,36,100,9603207,B),l(0,-24,0,256,16,100,Xt,B),l(-61,169,4,78,63,58,Do),l(-61,173,34,54,26,7,ri,Qe),l(61,129,52,42,26,12,Es,Yt),i(87,146,2,19,18,xa,12,19,B);for(let v=0;v<4;v++)h(10,49,40+v*21,76-v*5,22,[Xt,Do,rt,Zt][v],B);h(10,49,126,44,7,Es,Yt),h(10,49,135,32,4,2700627,Yt),h(-2,66,139,10,2,9556450,Qe);for(let v=0;v<3;v++)l(-97+v*9,36,52,4,91,6,5327186);for(let v=0;v<4;v++)l(-68+v*39,44,-51,25,37,9,Do)}else if(t==="veil"){l(0,67,0,191,254,51,Zt),l(4,70,0,192,243,44,ri);for(let v of[-27,27])l(0,70,v,208,262,13,Es);l(-89,70,0,31,260,74,4470098);for(let v of[-40,-18,155,176])l(-89,v,0,34,8,77,rt,B);f(98,70,36,125);for(let v of[-1,1]){c([8,44,38],[v*67,112,38],11,rt,B);for(let m=0;m<3;m++)l(7+v*(35+12*m),83-m*17,39,28,7,9,rt,B)}d(8,66,48,19,40,ri),l(27,-56,1,19,49,6,xa)}else if(t==="swap"){l(0,60,0,299,187,28,14067058),l(0,61,10,288,180,20,ri),a([[-146,149,25],[146,149,25],[0,34,32]],16500621);for(let v of[-1,1])c([v*143,151,26],[0,34,34],3,Xt),c([v*141,-24,26],[v*36,57,25],2,Xt);h(0,43,27,39,12,xa,0,13),h(0,43,40,30,8,12399928,B,12),d(0,43,50,13,21,ri),l(0,60,-18,266,159,4,13469532),l(0,61,-22,255,149,4,ri)}else if(t==="seal")l(0,-42,0,211,55,138,Xt,B),l(0,-60,0,218,15,146,5317420),l(0,-12,0,196,17,129,rt,B),i(0,-5,0,60,27,rt,12,39,B),i(0,22,0,43,42,Rc,12,27),i(0,64,0,27,64,9650476,12,60),i(0,127,0,60,45,10570036,12,48),i(0,172,0,48,15,rt,12,33,B),i(0,59,0,34,8,rt,12,33,B),d(0,-37,71,16,22,ri);else if(t==="witness"){for(let v=0;v<3;v++){let m=126-14*v,g=v*13;l(0,120,g,2*m,129-v*15,19,[Xt,ri,Es][v],v<2?B:0),a([[-m,66+v*2,g+10],[m,66+v*2,g+10],[0,-86+14*v,g+10]],[Xt,ri,Es][v])}h(0,82,37,54,13,1583428);for(let v=0;v<5;v++){let m=ut*v/5,g=u=>[Math.sin(u)*77,82+Math.cos(u)*77,54];a([[0,82,64],g(m),g(m+2*ut/5)],v%2?rt:ri,B)}d(0,82,63,25,30,rt);for(let v of[-1,1])for(let m=0;m<3;m++)l(v*(84-m*12),96-m*26,41,8,21,6,rt,B)}else if(t==="shift"){h(0,207,-10,28,17,rt,B),h(0,207,8,15,4,Zt),l(0,176,1,36,26,41,Xt,B),h(0,55,-22,124,48,Xt,B),h(0,55,27,121,9,rt,B),h(0,55,37,107,8,1452089);for(let v=0;v<12;v++){let m=Math.sin(v*ut/12),g=Math.cos(v*ut/12);c([m*80,55+g*80,49],[m*97,55+g*97,49],4,ri,B)}s(4,0,55,57,()=>c([0,55,57],[4,120,57],4,16412756,Qe)),c([4,55,54],[-42,78,54],5,rt,B),h(0,55,58,13,8,rt,B)}else if(t==="bag"){l(0,43,0,218,204,64,7553066),l(0,54,5,228,173,69,13210712),l(0,85,40,222,116,9,9786423),a([[-111,134,47],[111,134,47],[94,87,47],[0,31,48],[-94,87,47]],15910797);for(let v of[-1,1])c([0,33,50],[v*96,90,50],3,Xt,B),l(v*79,39,1,15,198,79,6173994),x(v*79,12,45),l(v*50,161,0,14,52,20,Zt),l(v*50,144,0,24,18,24,rt,B);l(0,188,0,110,18,22,Rc),l(0,192,0,74,18,26,6765610),h(0,43,48,36,9,8659254,0,12),h(0,43,58,29,5,13579584,0,12),d(0,43,64,12,16,rt)}else if(t==="polygraph"){l(0,56,-5,262,220,94,Zt),l(0,56,42,245,200,12,Xt,B),l(0,56,50,237,192,11,4281957),l(0,86,55,211,111,13,Zt),l(0,86,63,194,96,5,931899);for(let m=-3;m<=3;m++)l(m*24,86,67,1.6,93,2,2909027);for(let m=-1;m<=1;m++)l(0,86+m*25,67,192,1.6,2,2909027);let v=[[-95,80],[-64,80],[-47,103],[-31,80],[-15,80],[2,125],[20,49],[36,94],[52,80],[93,80]];v.slice(1).forEach(([m,g],u)=>c([...v[u],71],[m,g,71],3.4,8323019,Qe));for(let m of[-80,80])h(m,-4,56,21,16,Zt,B),h(m,-4,72,16,3,rt,B),l(m,-4,77,4,16,3,Zt);for(let m of[-1,0,1])l(m*23,-5,60,14,11,6,m?As:Cs,Qe);for(let m of[-89,89])l(m,-61,0,41,14,71,Xt,B)}else if(t==="serum"){i(0,-74,0,66,17,Xt,12,77,B),i(0,-57,0,76,127,3771804,12,83,Yt),i(0,70,0,83,49,9629413,12,35,Yt),i(0,119,0,34,48,3771804,12,34,Yt),i(0,160,0,43,17,rt,12,43,B),i(0,177,0,27,31,11890492,10,33),i(0,207,0,34,5,15316860,10),i(0,-19,0,81,61,16768949,12,84),d(0,10,86,18,25,1794662);for(let g of[-36,-22])c([g,58,74],[g,72,74],3,ri,Qe);for(let g of[-.4,2.9])o(0,0,0,g,()=>l(-52,-39,58,6,17,6,9629413,Qe))}else if(t==="taser"){l(0,53,0,168,268,67,Zt),l(0,60,0,184,220,79,13991465),l(0,69,41,152,172,13,3419448);for(let v of[-1,1])l(84*v,70,45,9,180,6,rt,B),l(53*v,188,0,33,25,45,Xt,B),l(53*v,205,0,22,12,33,9761773,Qe);for(let v=-2;v<=2;v++)l(v*22,-50,37,10,28,7,Do);a([[6,144,50],[-51,55,50],[-6,55,50],[41,144,50]],16764214,Qe),a([[-8,83,51],[50,83,51],[-26,-5,51]],16771695,Qe),l(0,72,-43,111,120,8,Do);for(let v=-2;v<=2;v++)l(0,72+v*18,-49,90,6,6,Zt)}else if(t==="coffee"){for(let[u,y,p,_,M]of[[-92,119,10,2311766,139],[-82,139,9,rt,141],[-73,141,5,16770490,134]])i(-13,u,0,y,p,_,24,M,_===rt?B:0);i(-19,-68,0,58,13,Xt,16,63,B),i(-19,-55,0,63,107,16770490,16,91),i(-19,-29,0,71,51,2311766,16,84);for(let[u,y]of[[-31,71],[22,85]])i(-19,u,0,y,5,rt,16,y+1,B);i(-19,52,0,93,10,Xt,16,93,B),i(-19,62,0,93,4,ri,16,91),i(-19,66,0,79,1,4858905,20),i(-19,67,0,71,1,9585442,20),i(-21,68,-3,61,1,4857877,20);let g=[[61,42,0],[111,44,0],[127,24,0],[126,-6,0],[105,-25,0],[45,-38,0]];g.slice(1).forEach((u,y)=>c(g[y],u,12,16770490,B)),e.at(-19,-2,80,0,()=>d(0,0,0,17,20,rt));for(let[u,y]of[[-46,118],[10,159]]){let p=[[u,82,2],[u-10,99,2],[u+10,116,1],[u+11,y+6,1],[u-8,y+23,0]];p.slice(1).forEach((_,M)=>c(p[M],_,5-M*.65,16768949,Qe))}}else if(t==="aid"||t==="chest"){let v=t==="aid";l(0,46,0,242,177,125,v?As:Rc),l(0,93,0,245,8,127,Zt),l(0,-42,0,242,12,125,Xt,B);for(let g of[-1,1])l(g*46,147,0,13,36,26,rt,B),l(g*95,49,0,13,185,132,v?8830130:s5),x(g*79,87,68);l(0,169,0,103,23,28,Zt),v?(l(0,25,68,115,32,9,ug),l(0,25,68,32,115,9,ug)):(l(0,30,66,90,73,12,Xt,B),l(0,30,73,71,53,6,Zt),d(0,30,77,16,22,rt))}else if(t==="return"){l(0,24,0,320,88,146,15635526,B),l(0,1,0,326,25,156,Zt),l(-8,96,0,185,71,118,3560040,Yt),l(-8,135,0,201,13,127,rt,B),l(-8,152,0,51,21,27,fg,Qe);for(let v of[-1,1]){for(let m of[-1,1])h(m*99,0,v===1?72:-93,45,21,Zt),h(m*99,0,v===1?94:-101,28,9,Xt,B),h(m*99,0,v===1?103:-106,12,4,9082531,B),l(v*160,39,m*49,7,21,28,v>0?ri:Cs,Qe);l(-6,103,v*60,11,62,8,rt,B);for(let m=0;m<9;m++)l(m*17-74,51+m%2*10,v*73,16,10,5,Zt)}}else if(t==="mirror"){h(0,62,-18,121,36,Xt,B,12),h(0,62,20,114,7,Es,Yt,12);for(let v of[-1,1])l(v*53,86,36,90,87,20,ri),l(v*48,81,49,48,26,9,Zt),l(v*72,136,43,63,17,14,rt,B),l(v*40,37,42,47,23,15,hg),l(v*83,158,40,14,51,13,rt,B);l(0,60,45,36,112,33,hg),d(0,118,55,18,31,Qd),l(0,-64,-8,26,56,26,rt,B)}else if(t==="split")for(let v of[-1,1])o(v*53,v*18,v*29,v*.32,()=>{l(0,67,0,156,232,18,rt,B),l(0,67,0,140,216,21,v===1?xa:As),d(0,67,14,37,57,v===1?Cs:Qd),f(65,67,14,97)});else o5(e,t,l,h,d,c)}var s5=5385522,ug=15988970,fg=16768642,hg=14259532;function o5(e,t,i,r,n,a){let{drum:s,at:o,beam:l}=e;if(t==="quest"){i(0,60,0,191,210,12,15911303);for(let c of[-1,1]){a([-114,63+c*110,0],[114,63+c*110,0],22,15314284);for(let h of[-1,1])a([h*108,63+c*110,0],[h*129,63+c*110,0],27,rt,B)}for(let c=0;c<3;c++)i(-11,139-c*17,8,122-c*31,6,7,11627078);r(10,28,9,40,13,xa),n(10,28,24,18,26,rt)}else if(t==="sunstone"||t==="bloodstone"){let c=t==="sunstone",h=c?4514765:16734277;s(0,-74,0,110,22,Zt,10,113),s(0,-52,0,115,14,rt,10,103,B),s(0,-38,0,95,17,c?As:xa,10,80,B),s(0,-26,0,36,104,c?2139034:13186881,6,83,Yt),s(0,78,0,83,148,h,6,0,Yt);for(let d=0;d<5;d++)o(0,0,0,d*ut/5,()=>{s(0,-26,86,26,69,rt,4,0,B),n(0,-40,108,10,13,h)})}else if(["approve","reject","mark"].includes(t)){let c=t==="approve"?As:t==="reject"?xa:n5;if(r(0,62,-22,131,47,Xt,B),r(0,62,25,132,8,rt,B),r(0,62,34,115,6,c),t==="approve")a([-64,63,52],[-15,12,52],15,ri,B),a([-15,12,52],[71,112,52],15,ri,B);else if(t==="reject")for(let h of[-1,1])a([-59*h,124,51],[59*h,1,51],15,ri,B);else{r(0,62,41,76,6,Cs,Qe),r(0,62,47,61,6,c),n(0,62,55,18,22,Cs);for(let h=0;h<4;h++){let d=ut*h/4;a([Math.cos(d)*49,62+Math.sin(d)*49,57],[Math.cos(d)*95,62+Math.sin(d)*95,57],6,rt,B)}}}else if(t==="crown"){s(0,-33,0,112,61,Xt,12,121,B),s(0,-20,0,121,33,rt,12,121,B);for(let c=0;c<8;c++)o(0,0,0,ut*c/8,()=>{e.roof(0,20,107,96,c%2?100:146,39,9,13,rt,B),s(0,c%2?115:160,107,13,18,ri,6,9,B),n(0,56,127,16,22,c%2?Qd:Cs)})}else if(t==="ballot")i(0,23,0,211,133,146,As),i(0,82,0,227,23,159,Xt,B),i(0,94,0,139,7,22,Zt),i(0,129,0,109,111,9,ri),i(0,171,0,114,9,10,rt),n(0,18,75,20,27,rt);else if(t==="lantern"){s(0,-64,0,91,33,Zt,8,79),s(0,-33,0,84,14,rt,8,85,B),s(0,-17,0,62,146,fg,8,61,Qe);for(let c=0;c<8;c++)o(0,0,0,c*ut/8,()=>i(0,48,67,10,171,10,Xt,B));s(0,122,0,95,52,rt,8,41,B),s(0,174,0,42,16,Zt,8,38),r(0,209,-6,26,13,rt,B),r(0,209,7,16,4,Zt)}}function No(e){let t=e[0],i=e[1],r=e[2];return Math.sqrt(t*t+i*i+r*r)}function af(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function l5(e,t,i,r){return e[0]=t,e[1]=i,e[2]=r,e}function pg(e,t,i){return e[0]=t[0]+i[0],e[1]=t[1]+i[1],e[2]=t[2]+i[2],e}function mg(e,t,i){return e[0]=t[0]-i[0],e[1]=t[1]-i[1],e[2]=t[2]-i[2],e}function c5(e,t,i){return e[0]=t[0]*i[0],e[1]=t[1]*i[1],e[2]=t[2]*i[2],e}function u5(e,t,i){return e[0]=t[0]/i[0],e[1]=t[1]/i[1],e[2]=t[2]/i[2],e}function ef(e,t,i){return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e}function h5(e,t){let i=t[0]-e[0],r=t[1]-e[1],n=t[2]-e[2];return Math.sqrt(i*i+r*r+n*n)}function d5(e,t){let i=t[0]-e[0],r=t[1]-e[1],n=t[2]-e[2];return i*i+r*r+n*n}function gg(e){let t=e[0],i=e[1],r=e[2];return t*t+i*i+r*r}function f5(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}function p5(e,t){return e[0]=1/t[0],e[1]=1/t[1],e[2]=1/t[2],e}function sf(e,t){let i=t[0],r=t[1],n=t[2],a=i*i+r*r+n*n;return a>0&&(a=1/Math.sqrt(a)),e[0]=t[0]*a,e[1]=t[1]*a,e[2]=t[2]*a,e}function Rg(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function vg(e,t,i){let r=t[0],n=t[1],a=t[2],s=i[0],o=i[1],l=i[2];return e[0]=n*l-a*o,e[1]=a*s-r*l,e[2]=r*o-n*s,e}function m5(e,t,i,r){let n=t[0],a=t[1],s=t[2];return e[0]=n+r*(i[0]-n),e[1]=a+r*(i[1]-a),e[2]=s+r*(i[2]-s),e}function g5(e,t,i,r,n){let a=Math.exp(-r*n),s=t[0],o=t[1],l=t[2];return e[0]=i[0]+(s-i[0])*a,e[1]=i[1]+(o-i[1])*a,e[2]=i[2]+(l-i[2])*a,e}function v5(e,t,i){let r=t[0],n=t[1],a=t[2],s=i[3]*r+i[7]*n+i[11]*a+i[15];return s=s||1,e[0]=(i[0]*r+i[4]*n+i[8]*a+i[12])/s,e[1]=(i[1]*r+i[5]*n+i[9]*a+i[13])/s,e[2]=(i[2]*r+i[6]*n+i[10]*a+i[14])/s,e}function x5(e,t,i){let r=t[0],n=t[1],a=t[2],s=i[3]*r+i[7]*n+i[11]*a+i[15];return s=s||1,e[0]=(i[0]*r+i[4]*n+i[8]*a)/s,e[1]=(i[1]*r+i[5]*n+i[9]*a)/s,e[2]=(i[2]*r+i[6]*n+i[10]*a)/s,e}function _5(e,t,i){let r=t[0],n=t[1],a=t[2];return e[0]=r*i[0]+n*i[3]+a*i[6],e[1]=r*i[1]+n*i[4]+a*i[7],e[2]=r*i[2]+n*i[5]+a*i[8],e}function y5(e,t,i){let r=t[0],n=t[1],a=t[2],s=i[0],o=i[1],l=i[2],c=i[3],h=o*a-l*n,d=l*r-s*a,f=s*n-o*r,x=o*f-l*d,v=l*h-s*f,m=s*d-o*h,g=c*2;return h*=g,d*=g,f*=g,x*=2,v*=2,m*=2,e[0]=r+h+x,e[1]=n+d+v,e[2]=a+f+m,e}var b5=(function(){let e=[0,0,0],t=[0,0,0];return function(i,r){af(e,i),af(t,r),sf(e,e),sf(t,t);let n=Rg(e,t);return n>1?0:n<-1?Math.PI:Math.acos(n)}})();function M5(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}var gn=class Lg extends Array{constructor(t=0,i=t,r=t){return super(t,i,r),this}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(t){this[0]=t}set y(t){this[1]=t}set z(t){this[2]=t}set(t,i=t,r=t){return t.length?this.copy(t):(l5(this,t,i,r),this)}copy(t){return af(this,t),this}add(t,i){return i?pg(this,t,i):pg(this,this,t),this}sub(t,i){return i?mg(this,t,i):mg(this,this,t),this}multiply(t){return t.length?c5(this,this,t):ef(this,this,t),this}divide(t){return t.length?u5(this,this,t):ef(this,this,1/t),this}inverse(t=this){return p5(this,t),this}len(){return No(this)}distance(t){return t?h5(this,t):No(this)}squaredLen(){return gg(this)}squaredDistance(t){return t?d5(this,t):gg(this)}negate(t=this){return f5(this,t),this}cross(t,i){return i?vg(this,t,i):vg(this,this,t),this}scale(t){return ef(this,this,t),this}normalize(){return sf(this,this),this}dot(t){return Rg(this,t)}equals(t){return M5(this,t)}applyMatrix3(t){return _5(this,this,t),this}applyMatrix4(t){return v5(this,this,t),this}scaleRotateMatrix4(t){return x5(this,this,t),this}applyQuaternion(t){return y5(this,this,t),this}angle(t){return b5(this,t)}lerp(t,i){return m5(this,this,t,i),this}smoothLerp(t,i,r){return g5(this,this,t,i,r),this}clone(){return new Lg(this[0],this[1],this[2])}fromArray(t,i=0){return this[0]=t[i],this[1]=t[i+1],this[2]=t[i+2],this}toArray(t=[],i=0){return t[i]=this[0],t[i+1]=this[1],t[i+2]=this[2],t}transformDirection(t){let i=this[0],r=this[1],n=this[2];return this[0]=t[0]*i+t[4]*r+t[8]*n,this[1]=t[1]*i+t[5]*r+t[9]*n,this[2]=t[2]*i+t[6]*r+t[10]*n,this.normalize()}},xg=new gn,S5=1,w5=1,_g=!1,Ig=class{constructor(e,t={}){e.canvas||console.error("gl not passed as first argument to Geometry"),this.gl=e,this.attributes=t,this.id=S5++,this.VAOs={},this.drawRange={start:0,count:0},this.instancedCount=0,this.gl.renderer.bindVertexArray(null),this.gl.renderer.currentGeometry=null,this.glState=this.gl.renderer.state;for(let i in t)this.addAttribute(i,t[i])}addAttribute(e,t){if(this.attributes[e]=t,t.id=w5++,t.size=t.size||1,t.type=t.type||(t.data.constructor===Float32Array?this.gl.FLOAT:t.data.constructor===Uint16Array?this.gl.UNSIGNED_SHORT:this.gl.UNSIGNED_INT),t.target=e==="index"?this.gl.ELEMENT_ARRAY_BUFFER:this.gl.ARRAY_BUFFER,t.normalized=t.normalized||!1,t.stride=t.stride||0,t.offset=t.offset||0,t.count=t.count||(t.stride?t.data.byteLength/t.stride:t.data.length/t.size),t.divisor=t.instanced||0,t.needsUpdate=!1,t.usage=t.usage||this.gl.STATIC_DRAW,t.buffer||this.updateAttribute(t),t.divisor){if(this.isInstanced=!0,this.instancedCount&&this.instancedCount!==t.count*t.divisor)return console.warn("geometry has multiple instanced buffers of different length"),this.instancedCount=Math.min(this.instancedCount,t.count*t.divisor);this.instancedCount=t.count*t.divisor}else e==="index"?this.drawRange.count=t.count:this.attributes.index||(this.drawRange.count=Math.max(this.drawRange.count,t.count))}updateAttribute(e){let t=!e.buffer;t&&(e.buffer=this.gl.createBuffer()),this.glState.boundBuffer!==e.buffer&&(this.gl.bindBuffer(e.target,e.buffer),this.glState.boundBuffer=e.buffer),t?this.gl.bufferData(e.target,e.data,e.usage):this.gl.bufferSubData(e.target,0,e.data),e.needsUpdate=!1}setIndex(e){this.addAttribute("index",e)}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}setInstancedCount(e){this.instancedCount=e}createVAO(e){this.VAOs[e.attributeOrder]=this.gl.renderer.createVertexArray(),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.bindAttributes(e)}bindAttributes(e){e.attributeLocations.forEach((t,{name:i,type:r})=>{if(!this.attributes[i]){console.warn(`active attribute ${i} not being supplied`);return}let n=this.attributes[i];this.gl.bindBuffer(n.target,n.buffer),this.glState.boundBuffer=n.buffer;let a=1;r===35674&&(a=2),r===35675&&(a=3),r===35676&&(a=4);let s=n.size/a,o=a===1?0:a*a*4,l=a===1?0:a*4;for(let c=0;c<a;c++)this.gl.vertexAttribPointer(t+c,s,n.type,n.normalized,n.stride+o,n.offset+c*l),this.gl.enableVertexAttribArray(t+c),this.gl.renderer.vertexAttribDivisor(t+c,n.divisor)}),this.attributes.index&&this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.attributes.index.buffer)}draw({program:e,mode:t=this.gl.TRIANGLES}){this.gl.renderer.currentGeometry!==`${this.id}_${e.attributeOrder}`&&(this.VAOs[e.attributeOrder]||this.createVAO(e),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.gl.renderer.currentGeometry=`${this.id}_${e.attributeOrder}`),e.attributeLocations.forEach((r,{name:n})=>{let a=this.attributes[n];a.needsUpdate&&this.updateAttribute(a)});let i=2;this.attributes.index?.type===this.gl.UNSIGNED_INT&&(i=4),this.isInstanced?this.attributes.index?this.gl.renderer.drawElementsInstanced(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i,this.instancedCount):this.gl.renderer.drawArraysInstanced(t,this.drawRange.start,this.drawRange.count,this.instancedCount):this.attributes.index?this.gl.drawElements(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i):this.gl.drawArrays(t,this.drawRange.start,this.drawRange.count)}getPosition(){let e=this.attributes.position;if(e.data)return e;if(!_g)return console.warn("No position buffer data found to compute bounds"),_g=!0}computeBoundingBox(e){e||(e=this.getPosition());let t=e.data,i=e.size;this.bounds||(this.bounds={min:new gn,max:new gn,center:new gn,scale:new gn,radius:1/0});let r=this.bounds.min,n=this.bounds.max,a=this.bounds.center,s=this.bounds.scale;r.set(1/0),n.set(-1/0);for(let o=0,l=t.length;o<l;o+=i){let c=t[o],h=t[o+1],d=t[o+2];r.x=Math.min(c,r.x),r.y=Math.min(h,r.y),r.z=Math.min(d,r.z),n.x=Math.max(c,n.x),n.y=Math.max(h,n.y),n.z=Math.max(d,n.z)}s.sub(n,r),a.add(r,n).divide(2)}computeBoundingSphere(e){e||(e=this.getPosition());let t=e.data,i=e.size;this.bounds||this.computeBoundingBox(e);let r=0;for(let n=0,a=t.length;n<a;n+=i)xg.fromArray(t,n),r=Math.max(r,this.bounds.center.squaredDistance(xg));this.bounds.radius=Math.sqrt(r)}remove(){for(let e in this.VAOs)this.gl.renderer.deleteVertexArray(this.VAOs[e]),delete this.VAOs[e];for(let e in this.attributes)this.gl.deleteBuffer(this.attributes[e].buffer),delete this.attributes[e]}},T5=1,yg={},Pg=class{constructor(e,{vertex:t,fragment:i,uniforms:r={},transparent:n=!1,cullFace:a=e.BACK,frontFace:s=e.CCW,depthTest:o=!0,depthWrite:l=!0,depthFunc:c=e.LEQUAL}={}){e.canvas||console.error("gl not passed as first argument to Program"),this.gl=e,this.uniforms=r,this.id=T5++,t||console.warn("vertex shader not supplied"),i||console.warn("fragment shader not supplied"),this.transparent=n,this.cullFace=a,this.frontFace=s,this.depthTest=o,this.depthWrite=l,this.depthFunc=c,this.blendFunc={},this.blendEquation={},this.stencilFunc={},this.stencilOp={},this.transparent&&!this.blendFunc.src&&(this.gl.renderer.premultipliedAlpha?this.setBlendFunc(this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA):this.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA)),this.vertexShader=e.createShader(e.VERTEX_SHADER),this.fragmentShader=e.createShader(e.FRAGMENT_SHADER),this.program=e.createProgram(),e.attachShader(this.program,this.vertexShader),e.attachShader(this.program,this.fragmentShader),this.setShaders({vertex:t,fragment:i})}setShaders({vertex:e,fragment:t}){if(e&&(this.gl.shaderSource(this.vertexShader,e),this.gl.compileShader(this.vertexShader),this.gl.getShaderInfoLog(this.vertexShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${bg(e)}`)),t&&(this.gl.shaderSource(this.fragmentShader,t),this.gl.compileShader(this.fragmentShader),this.gl.getShaderInfoLog(this.fragmentShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${bg(t)}`)),this.gl.linkProgram(this.program),!this.gl.getProgramParameter(this.program,this.gl.LINK_STATUS))return console.warn(this.gl.getProgramInfoLog(this.program));this.uniformLocations=new Map;let i=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_UNIFORMS);for(let a=0;a<i;a++){let s=this.gl.getActiveUniform(this.program,a);this.uniformLocations.set(s,this.gl.getUniformLocation(this.program,s.name));let o=s.name.match(/(\w+)/g);s.uniformName=o[0],s.nameComponents=o.slice(1)}this.attributeLocations=new Map;let r=[],n=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let s=this.gl.getActiveAttrib(this.program,a),o=this.gl.getAttribLocation(this.program,s.name);o!==-1&&(r[o]=s.name,this.attributeLocations.set(s,o))}this.attributeOrder=r.join("")}setBlendFunc(e,t,i,r){this.blendFunc.src=e,this.blendFunc.dst=t,this.blendFunc.srcAlpha=i,this.blendFunc.dstAlpha=r,e&&(this.transparent=!0)}setBlendEquation(e,t){this.blendEquation.modeRGB=e,this.blendEquation.modeAlpha=t}setStencilFunc(e,t,i){this.stencilRef=t,this.stencilFunc.func=e,this.stencilFunc.ref=t,this.stencilFunc.mask=i}setStencilOp(e,t,i){this.stencilOp.stencilFail=e,this.stencilOp.depthFail=t,this.stencilOp.depthPass=i}applyState(){this.depthTest?this.gl.renderer.enable(this.gl.DEPTH_TEST):this.gl.renderer.disable(this.gl.DEPTH_TEST),this.cullFace?this.gl.renderer.enable(this.gl.CULL_FACE):this.gl.renderer.disable(this.gl.CULL_FACE),this.blendFunc.src?this.gl.renderer.enable(this.gl.BLEND):this.gl.renderer.disable(this.gl.BLEND),this.cullFace&&this.gl.renderer.setCullFace(this.cullFace),this.gl.renderer.setFrontFace(this.frontFace),this.gl.renderer.setDepthMask(this.depthWrite),this.gl.renderer.setDepthFunc(this.depthFunc),this.blendFunc.src&&this.gl.renderer.setBlendFunc(this.blendFunc.src,this.blendFunc.dst,this.blendFunc.srcAlpha,this.blendFunc.dstAlpha),this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB,this.blendEquation.modeAlpha),this.stencilFunc.func||this.stencilOp.stencilFail?this.gl.renderer.enable(this.gl.STENCIL_TEST):this.gl.renderer.disable(this.gl.STENCIL_TEST),this.gl.renderer.setStencilFunc(this.stencilFunc.func,this.stencilFunc.ref,this.stencilFunc.mask),this.gl.renderer.setStencilOp(this.stencilOp.stencilFail,this.stencilOp.depthFail,this.stencilOp.depthPass)}use({flipFaces:e=!1}={}){let t=-1;this.gl.renderer.state.currentProgram===this.id||(this.gl.useProgram(this.program),this.gl.renderer.state.currentProgram=this.id),this.uniformLocations.forEach((i,r)=>{let n=this.uniforms[r.uniformName];for(let a of r.nameComponents){if(!n)break;if(a in n)n=n[a];else{if(Array.isArray(n.value))break;n=void 0;break}}if(!n)return Mg(`Active uniform ${r.name} has not been supplied`);if(n&&n.value===void 0)return Mg(`${r.name} uniform is missing a value parameter`);if(n.value.texture)return t=t+1,n.value.update(t),tf(this.gl,r.type,i,t);if(n.value.length&&n.value[0].texture){let a=[];return n.value.forEach(s=>{t=t+1,s.update(t),a.push(t)}),tf(this.gl,r.type,i,a)}tf(this.gl,r.type,i,n.value)}),this.applyState(),e&&this.gl.renderer.setFrontFace(this.frontFace===this.gl.CCW?this.gl.CW:this.gl.CCW)}remove(){this.gl.deleteProgram(this.program)}};function tf(e,t,i,r){r=r.length?E5(r):r;let n=e.renderer.state.uniformLocations.get(i);if(r.length)if(n===void 0||n.length!==r.length)e.renderer.state.uniformLocations.set(i,r.slice(0));else{if(A5(n,r))return;n.set?n.set(r):C5(n,r),e.renderer.state.uniformLocations.set(i,n)}else{if(n===r)return;e.renderer.state.uniformLocations.set(i,r)}switch(t){case 5126:return r.length?e.uniform1fv(i,r):e.uniform1f(i,r);case 35664:return e.uniform2fv(i,r);case 35665:return e.uniform3fv(i,r);case 35666:return e.uniform4fv(i,r);case 35670:case 5124:case 35678:case 36306:case 35680:case 36289:return r.length?e.uniform1iv(i,r):e.uniform1i(i,r);case 35671:case 35667:return e.uniform2iv(i,r);case 35672:case 35668:return e.uniform3iv(i,r);case 35673:case 35669:return e.uniform4iv(i,r);case 35674:return e.uniformMatrix2fv(i,!1,r);case 35675:return e.uniformMatrix3fv(i,!1,r);case 35676:return e.uniformMatrix4fv(i,!1,r)}}function bg(e){let t=e.split(`
`);for(let i=0;i<t.length;i++)t[i]=i+1+": "+t[i];return t.join(`
`)}function E5(e){let t=e.length,i=e[0].length;if(i===void 0)return e;let r=t*i,n=yg[r];n||(yg[r]=n=new Float32Array(r));for(let a=0;a<t;a++)n.set(e[a],a*i);return n}function A5(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function C5(e,t){for(let i=0,r=e.length;i<r;i++)e[i]=t[i]}var rf=0;function Mg(e){rf>100||(console.warn(e),rf++,rf>100&&console.warn("More than 100 program warnings - stopping logs."))}var nf=new gn,R5=1,Dg=class{constructor({canvas:e=document.createElement("canvas"),width:t=300,height:i=150,dpr:r=1,alpha:n=!1,depth:a=!0,stencil:s=!1,antialias:o=!1,premultipliedAlpha:l=!1,preserveDrawingBuffer:c=!1,powerPreference:h="default",autoClear:d=!0,webgl:f=2}={}){let x={alpha:n,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h};this.dpr=r,this.alpha=n,this.color=!0,this.depth=a,this.stencil=s,this.premultipliedAlpha=l,this.autoClear=d,this.id=R5++,f===2&&(this.gl=e.getContext("webgl2",x)),this.isWebgl2=!!this.gl,this.gl||(this.gl=e.getContext("webgl",x)),this.gl||console.error("unable to create webgl context"),this.gl.renderer=this,this.setSize(t,i),this.state={},this.state.blendFunc={src:this.gl.ONE,dst:this.gl.ZERO},this.state.blendEquation={modeRGB:this.gl.FUNC_ADD},this.state.cullFace=!1,this.state.frontFace=this.gl.CCW,this.state.depthMask=!0,this.state.depthFunc=this.gl.LEQUAL,this.state.premultiplyAlpha=!1,this.state.flipY=!1,this.state.unpackAlignment=4,this.state.framebuffer=null,this.state.viewport={x:0,y:0,width:null,height:null},this.state.textureUnits=[],this.state.activeTextureUnit=0,this.state.boundBuffer=null,this.state.uniformLocations=new Map,this.state.currentProgram=null,this.extensions={},this.isWebgl2?(this.getExtension("EXT_color_buffer_float"),this.getExtension("OES_texture_float_linear")):(this.getExtension("OES_texture_float"),this.getExtension("OES_texture_float_linear"),this.getExtension("OES_texture_half_float"),this.getExtension("OES_texture_half_float_linear"),this.getExtension("OES_element_index_uint"),this.getExtension("OES_standard_derivatives"),this.getExtension("EXT_sRGB"),this.getExtension("WEBGL_depth_texture"),this.getExtension("WEBGL_draw_buffers")),this.getExtension("WEBGL_compressed_texture_astc"),this.getExtension("EXT_texture_compression_bptc"),this.getExtension("WEBGL_compressed_texture_s3tc"),this.getExtension("WEBGL_compressed_texture_etc1"),this.getExtension("WEBGL_compressed_texture_pvrtc"),this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),this.vertexAttribDivisor=this.getExtension("ANGLE_instanced_arrays","vertexAttribDivisor","vertexAttribDivisorANGLE"),this.drawArraysInstanced=this.getExtension("ANGLE_instanced_arrays","drawArraysInstanced","drawArraysInstancedANGLE"),this.drawElementsInstanced=this.getExtension("ANGLE_instanced_arrays","drawElementsInstanced","drawElementsInstancedANGLE"),this.createVertexArray=this.getExtension("OES_vertex_array_object","createVertexArray","createVertexArrayOES"),this.bindVertexArray=this.getExtension("OES_vertex_array_object","bindVertexArray","bindVertexArrayOES"),this.deleteVertexArray=this.getExtension("OES_vertex_array_object","deleteVertexArray","deleteVertexArrayOES"),this.drawBuffers=this.getExtension("WEBGL_draw_buffers","drawBuffers","drawBuffersWEBGL"),this.parameters={},this.parameters.maxTextureUnits=this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),this.parameters.maxAnisotropy=this.getExtension("EXT_texture_filter_anisotropic")?this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0}setSize(e,t){this.width=e,this.height=t,this.gl.canvas.width=e*this.dpr,this.gl.canvas.height=t*this.dpr,this.gl.canvas.style&&Object.assign(this.gl.canvas.style,{width:e+"px",height:t+"px"})}setViewport(e,t,i=0,r=0){this.state.viewport.width===e&&this.state.viewport.height===t||(this.state.viewport.width=e,this.state.viewport.height=t,this.state.viewport.x=i,this.state.viewport.y=r,this.gl.viewport(i,r,e,t))}setScissor(e,t,i=0,r=0){this.gl.scissor(i,r,e,t)}enable(e){this.state[e]!==!0&&(this.gl.enable(e),this.state[e]=!0)}disable(e){this.state[e]!==!1&&(this.gl.disable(e),this.state[e]=!1)}setBlendFunc(e,t,i,r){this.state.blendFunc.src===e&&this.state.blendFunc.dst===t&&this.state.blendFunc.srcAlpha===i&&this.state.blendFunc.dstAlpha===r||(this.state.blendFunc.src=e,this.state.blendFunc.dst=t,this.state.blendFunc.srcAlpha=i,this.state.blendFunc.dstAlpha=r,i!==void 0?this.gl.blendFuncSeparate(e,t,i,r):this.gl.blendFunc(e,t))}setBlendEquation(e,t){e=e||this.gl.FUNC_ADD,!(this.state.blendEquation.modeRGB===e&&this.state.blendEquation.modeAlpha===t)&&(this.state.blendEquation.modeRGB=e,this.state.blendEquation.modeAlpha=t,t!==void 0?this.gl.blendEquationSeparate(e,t):this.gl.blendEquation(e))}setCullFace(e){this.state.cullFace!==e&&(this.state.cullFace=e,this.gl.cullFace(e))}setFrontFace(e){this.state.frontFace!==e&&(this.state.frontFace=e,this.gl.frontFace(e))}setDepthMask(e){this.state.depthMask!==e&&(this.state.depthMask=e,this.gl.depthMask(e))}setDepthFunc(e){this.state.depthFunc!==e&&(this.state.depthFunc=e,this.gl.depthFunc(e))}setStencilMask(e){this.state.stencilMask!==e&&(this.state.stencilMask=e,this.gl.stencilMask(e))}setStencilFunc(e,t,i){this.state.stencilFunc===e&&this.state.stencilRef===t&&this.state.stencilFuncMask===i||(this.state.stencilFunc=e||this.gl.ALWAYS,this.state.stencilRef=t||0,this.state.stencilFuncMask=i||0,this.gl.stencilFunc(e||this.gl.ALWAYS,t||0,i||0))}setStencilOp(e,t,i){this.state.stencilFail===e&&this.state.stencilDepthFail===t&&this.state.stencilDepthPass===i||(this.state.stencilFail=e,this.state.stencilDepthFail=t,this.state.stencilDepthPass=i,this.gl.stencilOp(e,t,i))}activeTexture(e){this.state.activeTextureUnit!==e&&(this.state.activeTextureUnit=e,this.gl.activeTexture(this.gl.TEXTURE0+e))}bindFramebuffer({target:e=this.gl.FRAMEBUFFER,buffer:t=null}={}){this.state.framebuffer!==t&&(this.state.framebuffer=t,this.gl.bindFramebuffer(e,t))}getExtension(e,t,i){return t&&this.gl[t]?this.gl[t].bind(this.gl):(this.extensions[e]||(this.extensions[e]=this.gl.getExtension(e)),t?this.extensions[e]?this.extensions[e][i].bind(this.extensions[e]):null:this.extensions[e])}sortOpaque(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:e.zDepth!==t.zDepth?e.zDepth-t.zDepth:t.id-e.id}sortTransparent(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.zDepth!==t.zDepth?t.zDepth-e.zDepth:t.id-e.id}sortUI(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:t.id-e.id}getRenderList({scene:e,camera:t,frustumCull:i,sort:r}){let n=[];if(t&&i&&t.updateFrustum(),e.traverse(a=>{if(!a.visible)return!0;a.draw&&(i&&a.frustumCulled&&t&&!t.frustumIntersectsMesh(a)||n.push(a))}),r){let a=[],s=[],o=[];n.forEach(l=>{l.program.transparent?l.program.depthTest?s.push(l):o.push(l):a.push(l),l.zDepth=0,!(l.renderOrder!==0||!l.program.depthTest||!t)&&(l.worldMatrix.getTranslation(nf),nf.applyMatrix4(t.projectionViewMatrix),l.zDepth=nf.z)}),a.sort(this.sortOpaque),s.sort(this.sortTransparent),o.sort(this.sortUI),n=a.concat(s,o)}return n}render({scene:e,camera:t,target:i=null,update:r=!0,sort:n=!0,frustumCull:a=!0,clear:s}){i===null?(this.bindFramebuffer(),this.setViewport(this.width*this.dpr,this.height*this.dpr)):(this.bindFramebuffer(i),this.setViewport(i.width,i.height)),(s||this.autoClear&&s!==!1)&&(this.depth&&(!i||i.depth)&&(this.enable(this.gl.DEPTH_TEST),this.setDepthMask(!0)),(this.stencil||!i||i.stencil)&&(this.enable(this.gl.STENCIL_TEST),this.setStencilMask(255)),this.gl.clear((this.color?this.gl.COLOR_BUFFER_BIT:0)|(this.depth?this.gl.DEPTH_BUFFER_BIT:0)|(this.stencil?this.gl.STENCIL_BUFFER_BIT:0))),r&&e.updateMatrixWorld(),t&&t.updateMatrixWorld(),this.getRenderList({scene:e,camera:t,frustumCull:a,sort:n}).forEach(o=>{o.draw({camera:t})})}};function L5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}function I5(e,t,i,r,n){return e[0]=t,e[1]=i,e[2]=r,e[3]=n,e}function P5(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=i*i+r*r+n*n+a*a;return s>0&&(s=1/Math.sqrt(s)),e[0]=i*s,e[1]=r*s,e[2]=n*s,e[3]=a*s,e}function D5(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function U5(e){return e[0]=0,e[1]=0,e[2]=0,e[3]=1,e}function k5(e,t,i){i=i*.5;let r=Math.sin(i);return e[0]=r*t[0],e[1]=r*t[1],e[2]=r*t[2],e[3]=Math.cos(i),e}function Sg(e,t,i){let r=t[0],n=t[1],a=t[2],s=t[3],o=i[0],l=i[1],c=i[2],h=i[3];return e[0]=r*h+s*o+n*c-a*l,e[1]=n*h+s*l+a*o-r*c,e[2]=a*h+s*c+r*l-n*o,e[3]=s*h-r*o-n*l-a*c,e}function N5(e,t,i){i*=.5;let r=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l+s*o,e[1]=n*l+a*o,e[2]=a*l-n*o,e[3]=s*l-r*o,e}function F5(e,t,i){i*=.5;let r=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l-a*o,e[1]=n*l+s*o,e[2]=a*l+r*o,e[3]=s*l-n*o,e}function z5(e,t,i){i*=.5;let r=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l+n*o,e[1]=n*l-r*o,e[2]=a*l+s*o,e[3]=s*l-a*o,e}function O5(e,t,i,r){let n=t[0],a=t[1],s=t[2],o=t[3],l=i[0],c=i[1],h=i[2],d=i[3],f,x,v,m,g;return x=n*l+a*c+s*h+o*d,x<0&&(x=-x,l=-l,c=-c,h=-h,d=-d),1-x>1e-6?(f=Math.acos(x),v=Math.sin(f),m=Math.sin((1-r)*f)/v,g=Math.sin(r*f)/v):(m=1-r,g=r),e[0]=m*n+g*l,e[1]=m*a+g*c,e[2]=m*s+g*h,e[3]=m*o+g*d,e}function B5(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=i*i+r*r+n*n+a*a,o=s?1/s:0;return e[0]=-i*o,e[1]=-r*o,e[2]=-n*o,e[3]=a*o,e}function H5(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e[3]=t[3],e}function V5(e,t){let i=t[0]+t[4]+t[8],r;if(i>0)r=Math.sqrt(i+1),e[3]=.5*r,r=.5/r,e[0]=(t[5]-t[7])*r,e[1]=(t[6]-t[2])*r,e[2]=(t[1]-t[3])*r;else{let n=0;t[4]>t[0]&&(n=1),t[8]>t[n*3+n]&&(n=2);let a=(n+1)%3,s=(n+2)%3;r=Math.sqrt(t[n*3+n]-t[a*3+a]-t[s*3+s]+1),e[n]=.5*r,r=.5/r,e[3]=(t[a*3+s]-t[s*3+a])*r,e[a]=(t[a*3+n]+t[n*3+a])*r,e[s]=(t[s*3+n]+t[n*3+s])*r}return e}function G5(e,t,i="YXZ"){let r=Math.sin(t[0]*.5),n=Math.cos(t[0]*.5),a=Math.sin(t[1]*.5),s=Math.cos(t[1]*.5),o=Math.sin(t[2]*.5),l=Math.cos(t[2]*.5);return i==="XYZ"?(e[0]=r*s*l+n*a*o,e[1]=n*a*l-r*s*o,e[2]=n*s*o+r*a*l,e[3]=n*s*l-r*a*o):i==="YXZ"?(e[0]=r*s*l+n*a*o,e[1]=n*a*l-r*s*o,e[2]=n*s*o-r*a*l,e[3]=n*s*l+r*a*o):i==="ZXY"?(e[0]=r*s*l-n*a*o,e[1]=n*a*l+r*s*o,e[2]=n*s*o+r*a*l,e[3]=n*s*l-r*a*o):i==="ZYX"?(e[0]=r*s*l-n*a*o,e[1]=n*a*l+r*s*o,e[2]=n*s*o-r*a*l,e[3]=n*s*l+r*a*o):i==="YZX"?(e[0]=r*s*l+n*a*o,e[1]=n*a*l+r*s*o,e[2]=n*s*o-r*a*l,e[3]=n*s*l-r*a*o):i==="XZY"&&(e[0]=r*s*l-n*a*o,e[1]=n*a*l-r*s*o,e[2]=n*s*o+r*a*l,e[3]=n*s*l+r*a*o),e}var $5=L5,W5=I5,j5=D5,q5=P5,X5=class extends Array{constructor(e=0,t=0,i=0,r=1){super(e,t,i,r),this.onChange=()=>{},this._target=this;let n=["0","1","2","3"];return new Proxy(this,{set(a,s){let o=Reflect.set(...arguments);return o&&n.includes(s)&&a.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}get w(){return this[3]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set w(e){this._target[3]=e,this.onChange()}identity(){return U5(this._target),this.onChange(),this}set(e,t,i,r){return e.length?this.copy(e):(W5(this._target,e,t,i,r),this.onChange(),this)}rotateX(e){return N5(this._target,this._target,e),this.onChange(),this}rotateY(e){return F5(this._target,this._target,e),this.onChange(),this}rotateZ(e){return z5(this._target,this._target,e),this.onChange(),this}inverse(e=this._target){return B5(this._target,e),this.onChange(),this}conjugate(e=this._target){return H5(this._target,e),this.onChange(),this}copy(e){return $5(this._target,e),this.onChange(),this}normalize(e=this._target){return q5(this._target,e),this.onChange(),this}multiply(e,t){return t?Sg(this._target,e,t):Sg(this._target,this._target,e),this.onChange(),this}dot(e){return j5(this._target,e)}fromMatrix3(e){return V5(this._target,e),this.onChange(),this}fromEuler(e,t){return G5(this._target,e,e.order),t||this.onChange(),this}fromAxisAngle(e,t){return k5(this._target,e,t),this.onChange(),this}slerp(e,t){return O5(this._target,this._target,e,t),this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this._target[3]=e[t+3],this.onChange(),this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e}},Z5=1e-6;function Y5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function K5(e,t,i,r,n,a,s,o,l,c,h,d,f,x,v,m,g){return e[0]=t,e[1]=i,e[2]=r,e[3]=n,e[4]=a,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e[9]=h,e[10]=d,e[11]=f,e[12]=x,e[13]=v,e[14]=m,e[15]=g,e}function J5(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function Q5(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],x=t[11],v=t[12],m=t[13],g=t[14],u=t[15],y=i*o-r*s,p=i*l-n*s,_=i*c-a*s,M=r*l-n*o,b=r*c-a*o,S=n*c-a*l,E=h*m-d*v,w=h*g-f*v,T=h*u-x*v,C=d*g-f*m,R=d*u-x*m,A=f*u-x*g,L=y*A-p*R+_*C+M*T-b*w+S*E;return L?(L=1/L,e[0]=(o*A-l*R+c*C)*L,e[1]=(n*R-r*A-a*C)*L,e[2]=(m*S-g*b+u*M)*L,e[3]=(f*b-d*S-x*M)*L,e[4]=(l*T-s*A-c*w)*L,e[5]=(i*A-n*T+a*w)*L,e[6]=(g*_-v*S-u*p)*L,e[7]=(h*S-f*_+x*p)*L,e[8]=(s*R-o*T+c*E)*L,e[9]=(r*T-i*R-a*E)*L,e[10]=(v*b-m*_+u*y)*L,e[11]=(d*_-h*b-x*y)*L,e[12]=(o*w-s*C-l*E)*L,e[13]=(i*C-r*w+n*E)*L,e[14]=(m*p-v*M-g*y)*L,e[15]=(h*M-d*p+f*y)*L,e):null}function Ug(e){let t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=e[9],d=e[10],f=e[11],x=e[12],v=e[13],m=e[14],g=e[15],u=t*s-i*a,y=t*o-r*a,p=t*l-n*a,_=i*o-r*s,M=i*l-n*s,b=r*l-n*o,S=c*v-h*x,E=c*m-d*x,w=c*g-f*x,T=h*m-d*v,C=h*g-f*v,R=d*g-f*m;return u*R-y*C+p*T+_*w-M*E+b*S}function wg(e,t,i){let r=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],f=t[9],x=t[10],v=t[11],m=t[12],g=t[13],u=t[14],y=t[15],p=i[0],_=i[1],M=i[2],b=i[3];return e[0]=p*r+_*o+M*d+b*m,e[1]=p*n+_*l+M*f+b*g,e[2]=p*a+_*c+M*x+b*u,e[3]=p*s+_*h+M*v+b*y,p=i[4],_=i[5],M=i[6],b=i[7],e[4]=p*r+_*o+M*d+b*m,e[5]=p*n+_*l+M*f+b*g,e[6]=p*a+_*c+M*x+b*u,e[7]=p*s+_*h+M*v+b*y,p=i[8],_=i[9],M=i[10],b=i[11],e[8]=p*r+_*o+M*d+b*m,e[9]=p*n+_*l+M*f+b*g,e[10]=p*a+_*c+M*x+b*u,e[11]=p*s+_*h+M*v+b*y,p=i[12],_=i[13],M=i[14],b=i[15],e[12]=p*r+_*o+M*d+b*m,e[13]=p*n+_*l+M*f+b*g,e[14]=p*a+_*c+M*x+b*u,e[15]=p*s+_*h+M*v+b*y,e}function eS(e,t,i){let r=i[0],n=i[1],a=i[2],s,o,l,c,h,d,f,x,v,m,g,u;return t===e?(e[12]=t[0]*r+t[4]*n+t[8]*a+t[12],e[13]=t[1]*r+t[5]*n+t[9]*a+t[13],e[14]=t[2]*r+t[6]*n+t[10]*a+t[14],e[15]=t[3]*r+t[7]*n+t[11]*a+t[15]):(s=t[0],o=t[1],l=t[2],c=t[3],h=t[4],d=t[5],f=t[6],x=t[7],v=t[8],m=t[9],g=t[10],u=t[11],e[0]=s,e[1]=o,e[2]=l,e[3]=c,e[4]=h,e[5]=d,e[6]=f,e[7]=x,e[8]=v,e[9]=m,e[10]=g,e[11]=u,e[12]=s*r+h*n+v*a+t[12],e[13]=o*r+d*n+m*a+t[13],e[14]=l*r+f*n+g*a+t[14],e[15]=c*r+x*n+u*a+t[15]),e}function tS(e,t,i){let r=i[0],n=i[1],a=i[2];return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*n,e[5]=t[5]*n,e[6]=t[6]*n,e[7]=t[7]*n,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function iS(e,t,i,r){let n=r[0],a=r[1],s=r[2],o=Math.hypot(n,a,s),l,c,h,d,f,x,v,m,g,u,y,p,_,M,b,S,E,w,T,C,R,A,L,P;return Math.abs(o)<Z5?null:(o=1/o,n*=o,a*=o,s*=o,l=Math.sin(i),c=Math.cos(i),h=1-c,d=t[0],f=t[1],x=t[2],v=t[3],m=t[4],g=t[5],u=t[6],y=t[7],p=t[8],_=t[9],M=t[10],b=t[11],S=n*n*h+c,E=a*n*h+s*l,w=s*n*h-a*l,T=n*a*h-s*l,C=a*a*h+c,R=s*a*h+n*l,A=n*s*h+a*l,L=a*s*h-n*l,P=s*s*h+c,e[0]=d*S+m*E+p*w,e[1]=f*S+g*E+_*w,e[2]=x*S+u*E+M*w,e[3]=v*S+y*E+b*w,e[4]=d*T+m*C+p*R,e[5]=f*T+g*C+_*R,e[6]=x*T+u*C+M*R,e[7]=v*T+y*C+b*R,e[8]=d*A+m*L+p*P,e[9]=f*A+g*L+_*P,e[10]=x*A+u*L+M*P,e[11]=v*A+y*L+b*P,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}function rS(e,t){return e[0]=t[12],e[1]=t[13],e[2]=t[14],e}function kg(e,t){let i=t[0],r=t[1],n=t[2],a=t[4],s=t[5],o=t[6],l=t[8],c=t[9],h=t[10];return e[0]=Math.hypot(i,r,n),e[1]=Math.hypot(a,s,o),e[2]=Math.hypot(l,c,h),e}function nS(e){let t=e[0],i=e[1],r=e[2],n=e[4],a=e[5],s=e[6],o=e[8],l=e[9],c=e[10],h=t*t+i*i+r*r,d=n*n+a*a+s*s,f=o*o+l*l+c*c;return Math.sqrt(Math.max(h,d,f))}var Ng=(function(){let e=[1,1,1];return function(t,i){let r=e;kg(r,i);let n=1/r[0],a=1/r[1],s=1/r[2],o=i[0]*n,l=i[1]*a,c=i[2]*s,h=i[4]*n,d=i[5]*a,f=i[6]*s,x=i[8]*n,v=i[9]*a,m=i[10]*s,g=o+d+m,u=0;return g>0?(u=Math.sqrt(g+1)*2,t[3]=.25*u,t[0]=(f-v)/u,t[1]=(x-c)/u,t[2]=(l-h)/u):o>d&&o>m?(u=Math.sqrt(1+o-d-m)*2,t[3]=(f-v)/u,t[0]=.25*u,t[1]=(l+h)/u,t[2]=(x+c)/u):d>m?(u=Math.sqrt(1+d-o-m)*2,t[3]=(x-c)/u,t[0]=(l+h)/u,t[1]=.25*u,t[2]=(f+v)/u):(u=Math.sqrt(1+m-o-d)*2,t[3]=(l-h)/u,t[0]=(x+c)/u,t[1]=(f+v)/u,t[2]=.25*u),t}})();function aS(e,t,i,r){let n=No([e[0],e[1],e[2]]),a=No([e[4],e[5],e[6]]),s=No([e[8],e[9],e[10]]);Ug(e)<0&&(n=-n),i[0]=e[12],i[1]=e[13],i[2]=e[14];let o=e.slice(),l=1/n,c=1/a,h=1/s;o[0]*=l,o[1]*=l,o[2]*=l,o[4]*=c,o[5]*=c,o[6]*=c,o[8]*=h,o[9]*=h,o[10]*=h,Ng(t,o),r[0]=n,r[1]=a,r[2]=s}function sS(e,t,i,r){let n=e,a=t[0],s=t[1],o=t[2],l=t[3],c=a+a,h=s+s,d=o+o,f=a*c,x=a*h,v=a*d,m=s*h,g=s*d,u=o*d,y=l*c,p=l*h,_=l*d,M=r[0],b=r[1],S=r[2];return n[0]=(1-(m+u))*M,n[1]=(x+_)*M,n[2]=(v-p)*M,n[3]=0,n[4]=(x-_)*b,n[5]=(1-(f+u))*b,n[6]=(g+y)*b,n[7]=0,n[8]=(v+p)*S,n[9]=(g-y)*S,n[10]=(1-(f+m))*S,n[11]=0,n[12]=i[0],n[13]=i[1],n[14]=i[2],n[15]=1,n}function oS(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=i+i,o=r+r,l=n+n,c=i*s,h=r*s,d=r*o,f=n*s,x=n*o,v=n*l,m=a*s,g=a*o,u=a*l;return e[0]=1-d-v,e[1]=h+u,e[2]=f-g,e[3]=0,e[4]=h-u,e[5]=1-c-v,e[6]=x+m,e[7]=0,e[8]=f+g,e[9]=x-m,e[10]=1-c-d,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function lS(e,t,i,r,n){let a=1/Math.tan(t/2),s=1/(r-n);return e[0]=a/i,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=(n+r)*s,e[11]=-1,e[12]=0,e[13]=0,e[14]=2*n*r*s,e[15]=0,e}function cS(e,t,i,r,n,a,s){let o=1/(t-i),l=1/(r-n),c=1/(a-s);return e[0]=-2*o,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*l,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*c,e[11]=0,e[12]=(t+i)*o,e[13]=(n+r)*l,e[14]=(s+a)*c,e[15]=1,e}function uS(e,t,i,r){let n=t[0],a=t[1],s=t[2],o=r[0],l=r[1],c=r[2],h=n-i[0],d=a-i[1],f=s-i[2],x=h*h+d*d+f*f;x===0?f=1:(x=1/Math.sqrt(x),h*=x,d*=x,f*=x);let v=l*f-c*d,m=c*h-o*f,g=o*d-l*h;return x=v*v+m*m+g*g,x===0&&(c?o+=1e-6:l?c+=1e-6:l+=1e-6,v=l*f-c*d,m=c*h-o*f,g=o*d-l*h,x=v*v+m*m+g*g),x=1/Math.sqrt(x),v*=x,m*=x,g*=x,e[0]=v,e[1]=m,e[2]=g,e[3]=0,e[4]=d*g-f*m,e[5]=f*v-h*g,e[6]=h*m-d*v,e[7]=0,e[8]=h,e[9]=d,e[10]=f,e[11]=0,e[12]=n,e[13]=a,e[14]=s,e[15]=1,e}function Tg(e,t,i){return e[0]=t[0]+i[0],e[1]=t[1]+i[1],e[2]=t[2]+i[2],e[3]=t[3]+i[3],e[4]=t[4]+i[4],e[5]=t[5]+i[5],e[6]=t[6]+i[6],e[7]=t[7]+i[7],e[8]=t[8]+i[8],e[9]=t[9]+i[9],e[10]=t[10]+i[10],e[11]=t[11]+i[11],e[12]=t[12]+i[12],e[13]=t[13]+i[13],e[14]=t[14]+i[14],e[15]=t[15]+i[15],e}function Eg(e,t,i){return e[0]=t[0]-i[0],e[1]=t[1]-i[1],e[2]=t[2]-i[2],e[3]=t[3]-i[3],e[4]=t[4]-i[4],e[5]=t[5]-i[5],e[6]=t[6]-i[6],e[7]=t[7]-i[7],e[8]=t[8]-i[8],e[9]=t[9]-i[9],e[10]=t[10]-i[10],e[11]=t[11]-i[11],e[12]=t[12]-i[12],e[13]=t[13]-i[13],e[14]=t[14]-i[14],e[15]=t[15]-i[15],e}function hS(e,t,i){return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=t[3]*i,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*i,e[9]=t[9]*i,e[10]=t[10]*i,e[11]=t[11]*i,e[12]=t[12]*i,e[13]=t[13]*i,e[14]=t[14]*i,e[15]=t[15]*i,e}var Lc=class extends Array{constructor(e=1,t=0,i=0,r=0,n=0,a=1,s=0,o=0,l=0,c=0,h=1,d=0,f=0,x=0,v=0,m=1){return super(e,t,i,r,n,a,s,o,l,c,h,d,f,x,v,m),this}get x(){return this[12]}get y(){return this[13]}get z(){return this[14]}get w(){return this[15]}set x(e){this[12]=e}set y(e){this[13]=e}set z(e){this[14]=e}set w(e){this[15]=e}set(e,t,i,r,n,a,s,o,l,c,h,d,f,x,v,m){return e.length?this.copy(e):(K5(this,e,t,i,r,n,a,s,o,l,c,h,d,f,x,v,m),this)}translate(e,t=this){return eS(this,t,e),this}rotate(e,t,i=this){return iS(this,i,e,t),this}scale(e,t=this){return tS(this,t,typeof e=="number"?[e,e,e]:e),this}add(e,t){return t?Tg(this,e,t):Tg(this,this,e),this}sub(e,t){return t?Eg(this,e,t):Eg(this,this,e),this}multiply(e,t){return e.length?t?wg(this,e,t):wg(this,this,e):hS(this,this,e),this}identity(){return J5(this),this}copy(e){return Y5(this,e),this}fromPerspective({fov:e,aspect:t,near:i,far:r}={}){return lS(this,e,t,i,r),this}fromOrthogonal({left:e,right:t,bottom:i,top:r,near:n,far:a}){return cS(this,e,t,i,r,n,a),this}fromQuaternion(e){return oS(this,e),this}setPosition(e){return this.x=e[0],this.y=e[1],this.z=e[2],this}inverse(e=this){return Q5(this,e),this}compose(e,t,i){return sS(this,e,t,i),this}decompose(e,t,i){return aS(this,e,t,i),this}getRotation(e){return Ng(e,this),this}getTranslation(e){return rS(e,this),this}getScaling(e){return kg(e,this),this}getMaxScaleOnAxis(){return nS(this)}lookAt(e,t,i){return uS(this,e,t,i),this}determinant(){return Ug(this)}fromArray(e,t=0){return this[0]=e[t],this[1]=e[t+1],this[2]=e[t+2],this[3]=e[t+3],this[4]=e[t+4],this[5]=e[t+5],this[6]=e[t+6],this[7]=e[t+7],this[8]=e[t+8],this[9]=e[t+9],this[10]=e[t+10],this[11]=e[t+11],this[12]=e[t+12],this[13]=e[t+13],this[14]=e[t+14],this[15]=e[t+15],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e[t+4]=this[4],e[t+5]=this[5],e[t+6]=this[6],e[t+7]=this[7],e[t+8]=this[8],e[t+9]=this[9],e[t+10]=this[10],e[t+11]=this[11],e[t+12]=this[12],e[t+13]=this[13],e[t+14]=this[14],e[t+15]=this[15],e}};function dS(e,t,i="YXZ"){return i==="XYZ"?(e[1]=Math.asin(Math.min(Math.max(t[8],-1),1)),Math.abs(t[8])<.99999?(e[0]=Math.atan2(-t[9],t[10]),e[2]=Math.atan2(-t[4],t[0])):(e[0]=Math.atan2(t[6],t[5]),e[2]=0)):i==="YXZ"?(e[0]=Math.asin(-Math.min(Math.max(t[9],-1),1)),Math.abs(t[9])<.99999?(e[1]=Math.atan2(t[8],t[10]),e[2]=Math.atan2(t[1],t[5])):(e[1]=Math.atan2(-t[2],t[0]),e[2]=0)):i==="ZXY"?(e[0]=Math.asin(Math.min(Math.max(t[6],-1),1)),Math.abs(t[6])<.99999?(e[1]=Math.atan2(-t[2],t[10]),e[2]=Math.atan2(-t[4],t[5])):(e[1]=0,e[2]=Math.atan2(t[1],t[0]))):i==="ZYX"?(e[1]=Math.asin(-Math.min(Math.max(t[2],-1),1)),Math.abs(t[2])<.99999?(e[0]=Math.atan2(t[6],t[10]),e[2]=Math.atan2(t[1],t[0])):(e[0]=0,e[2]=Math.atan2(-t[4],t[5]))):i==="YZX"?(e[2]=Math.asin(Math.min(Math.max(t[1],-1),1)),Math.abs(t[1])<.99999?(e[0]=Math.atan2(-t[9],t[5]),e[1]=Math.atan2(-t[2],t[0])):(e[0]=0,e[1]=Math.atan2(t[8],t[10]))):i==="XZY"&&(e[2]=Math.asin(-Math.min(Math.max(t[4],-1),1)),Math.abs(t[4])<.99999?(e[0]=Math.atan2(t[6],t[5]),e[1]=Math.atan2(t[8],t[0])):(e[0]=Math.atan2(-t[9],t[10]),e[1]=0)),e}var Ag=new Lc,fS=class extends Array{constructor(e=0,t=e,i=e,r="YXZ"){super(e,t,i),this.order=r,this.onChange=()=>{},this._target=this;let n=["0","1","2"];return new Proxy(this,{set(a,s){let o=Reflect.set(...arguments);return o&&n.includes(s)&&a.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set(e,t=e,i=e){return e.length?this.copy(e):(this._target[0]=e,this._target[1]=t,this._target[2]=i,this.onChange(),this)}copy(e){return this._target[0]=e[0],this._target[1]=e[1],this._target[2]=e[2],this.onChange(),this}reorder(e){return this._target.order=e,this.onChange(),this}fromRotationMatrix(e,t=this.order){return dS(this._target,e,t),this.onChange(),this}fromQuaternion(e,t=this.order,i){return Ag.fromQuaternion(e),this._target.fromRotationMatrix(Ag,t),i||this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e}},pS=class{constructor(){this.parent=null,this.children=[],this.visible=!0,this.matrix=new Lc,this.worldMatrix=new Lc,this.matrixAutoUpdate=!0,this.worldMatrixNeedsUpdate=!1,this.position=new gn,this.quaternion=new X5,this.scale=new gn(1),this.rotation=new fS,this.up=new gn(0,1,0),this.rotation._target.onChange=()=>this.quaternion.fromEuler(this.rotation,!0),this.quaternion._target.onChange=()=>this.rotation.fromQuaternion(this.quaternion,void 0,!0)}setParent(e,t=!0){this.parent&&e!==this.parent&&this.parent.removeChild(this,!1),this.parent=e,t&&e&&e.addChild(this,!1)}addChild(e,t=!0){~this.children.indexOf(e)||this.children.push(e),t&&e.setParent(this,!1)}removeChild(e,t=!0){~this.children.indexOf(e)&&this.children.splice(this.children.indexOf(e),1),t&&e.setParent(null,!1)}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.worldMatrixNeedsUpdate||e)&&(this.parent===null?this.worldMatrix.copy(this.matrix):this.worldMatrix.multiply(this.parent.worldMatrix,this.matrix),this.worldMatrixNeedsUpdate=!1,e=!0);for(let t=0,i=this.children.length;t<i;t++)this.children[t].updateMatrixWorld(e)}updateMatrix(){this.matrix.compose(this.quaternion,this.position,this.scale),this.worldMatrixNeedsUpdate=!0}traverse(e){if(!e(this))for(let t=0,i=this.children.length;t<i;t++)this.children[t].traverse(e)}decompose(){this.matrix.decompose(this.quaternion._target,this.position,this.scale),this.rotation.fromQuaternion(this.quaternion)}lookAt(e,t=!1){t?this.matrix.lookAt(this.position,e,this.up):this.matrix.lookAt(e,this.position,this.up),this.matrix.getRotation(this.quaternion._target),this.rotation.fromQuaternion(this.quaternion)}};function mS(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[4],e[4]=t[5],e[5]=t[6],e[6]=t[8],e[7]=t[9],e[8]=t[10],e}function gS(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=i+i,o=r+r,l=n+n,c=i*s,h=r*s,d=r*o,f=n*s,x=n*o,v=n*l,m=a*s,g=a*o,u=a*l;return e[0]=1-d-v,e[3]=h-u,e[6]=f+g,e[1]=h+u,e[4]=1-c-v,e[7]=x-m,e[2]=f-g,e[5]=x+m,e[8]=1-c-d,e}function vS(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function xS(e,t,i,r,n,a,s,o,l,c){return e[0]=t,e[1]=i,e[2]=r,e[3]=n,e[4]=a,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e}function _S(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1,e}function yS(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,f=-h*a+o*l,x=c*a-s*l,v=i*d+r*f+n*x;return v?(v=1/v,e[0]=d*v,e[1]=(-h*r+n*c)*v,e[2]=(o*r-n*s)*v,e[3]=f*v,e[4]=(h*i-n*l)*v,e[5]=(-o*i+n*a)*v,e[6]=x*v,e[7]=(-c*i+r*l)*v,e[8]=(s*i-r*a)*v,e):null}function Cg(e,t,i){let r=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],f=i[0],x=i[1],v=i[2],m=i[3],g=i[4],u=i[5],y=i[6],p=i[7],_=i[8];return e[0]=f*r+x*s+v*c,e[1]=f*n+x*o+v*h,e[2]=f*a+x*l+v*d,e[3]=m*r+g*s+u*c,e[4]=m*n+g*o+u*h,e[5]=m*a+g*l+u*d,e[6]=y*r+p*s+_*c,e[7]=y*n+p*o+_*h,e[8]=y*a+p*l+_*d,e}function bS(e,t,i){let r=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],f=i[0],x=i[1];return e[0]=r,e[1]=n,e[2]=a,e[3]=s,e[4]=o,e[5]=l,e[6]=f*r+x*s+c,e[7]=f*n+x*o+h,e[8]=f*a+x*l+d,e}function MS(e,t,i){let r=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],d=t[8],f=Math.sin(i),x=Math.cos(i);return e[0]=x*r+f*s,e[1]=x*n+f*o,e[2]=x*a+f*l,e[3]=x*s-f*r,e[4]=x*o-f*n,e[5]=x*l-f*a,e[6]=c,e[7]=h,e[8]=d,e}function SS(e,t,i){let r=i[0],n=i[1];return e[0]=r*t[0],e[1]=r*t[1],e[2]=r*t[2],e[3]=n*t[3],e[4]=n*t[4],e[5]=n*t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function wS(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],x=t[11],v=t[12],m=t[13],g=t[14],u=t[15],y=i*o-r*s,p=i*l-n*s,_=i*c-a*s,M=r*l-n*o,b=r*c-a*o,S=n*c-a*l,E=h*m-d*v,w=h*g-f*v,T=h*u-x*v,C=d*g-f*m,R=d*u-x*m,A=f*u-x*g,L=y*A-p*R+_*C+M*T-b*w+S*E;return L?(L=1/L,e[0]=(o*A-l*R+c*C)*L,e[1]=(l*T-s*A-c*w)*L,e[2]=(s*R-o*T+c*E)*L,e[3]=(n*R-r*A-a*C)*L,e[4]=(i*A-n*T+a*w)*L,e[5]=(r*T-i*R-a*E)*L,e[6]=(m*S-g*b+u*M)*L,e[7]=(g*_-v*S-u*p)*L,e[8]=(v*b-m*_+u*y)*L,e):null}var TS=class extends Array{constructor(e=1,t=0,i=0,r=0,n=1,a=0,s=0,o=0,l=1){return super(e,t,i,r,n,a,s,o,l),this}set(e,t,i,r,n,a,s,o,l){return e.length?this.copy(e):(xS(this,e,t,i,r,n,a,s,o,l),this)}translate(e,t=this){return bS(this,t,e),this}rotate(e,t=this){return MS(this,t,e),this}scale(e,t=this){return SS(this,t,e),this}multiply(e,t){return t?Cg(this,e,t):Cg(this,this,e),this}identity(){return _S(this),this}copy(e){return vS(this,e),this}fromMatrix4(e){return mS(this,e),this}fromQuaternion(e){return gS(this,e),this}fromBasis(e,t,i){return this.set(e[0],e[1],e[2],t[0],t[1],t[2],i[0],i[1],i[2]),this}inverse(e=this){return yS(this,e),this}getNormalMatrix(e){return wS(this,e),this}},ES=0,Fg=class extends pS{constructor(e,{geometry:t,program:i,mode:r=e.TRIANGLES,frustumCulled:n=!0,renderOrder:a=0}={}){super(),e.canvas||console.error("gl not passed as first argument to Mesh"),this.gl=e,this.id=ES++,this.geometry=t,this.program=i,this.mode=r,this.frustumCulled=n,this.renderOrder=a,this.modelViewMatrix=new Lc,this.normalMatrix=new TS,this.beforeRenderCallbacks=[],this.afterRenderCallbacks=[]}onBeforeRender(e){return this.beforeRenderCallbacks.push(e),this}onAfterRender(e){return this.afterRenderCallbacks.push(e),this}draw({camera:e}={}){e&&(this.program.uniforms.modelMatrix||Object.assign(this.program.uniforms,{modelMatrix:{value:null},viewMatrix:{value:null},modelViewMatrix:{value:null},normalMatrix:{value:null},projectionMatrix:{value:null},cameraPosition:{value:null}}),this.program.uniforms.projectionMatrix.value=e.projectionMatrix,this.program.uniforms.cameraPosition.value=e.worldPosition,this.program.uniforms.viewMatrix.value=e.viewMatrix,this.modelViewMatrix.multiply(e.viewMatrix,this.worldMatrix),this.normalMatrix.getNormalMatrix(this.modelViewMatrix),this.program.uniforms.modelMatrix.value=this.worldMatrix,this.program.uniforms.modelViewMatrix.value=this.modelViewMatrix,this.program.uniforms.normalMatrix.value=this.normalMatrix),this.beforeRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}));let t=this.program.cullFace&&this.worldMatrix.determinant()<0;this.program.use({flipFaces:t}),this.geometry.draw({mode:this.mode,program:this.program}),this.afterRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}))}};var ni=640,Oi=548,Pc=360,Ic=1.21;function Dc(e,t){return[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t)]}function Ls([e,t,i],[r,n,a,s]){let o=e*n+i*r;return[ni/2+(e*r-i*n)*Ic,Pc-(t*a-o*s)*Ic,t*s+o*a]}var AS=`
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
}`,CS=`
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
}`;function Og(e,t){let i={alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"low-power"},r=e.getContext("webgl2",i)||e.getContext("webgl",i);if(!r)return null;let n=new Dg({...i,canvas:e,width:ni,height:Oi}),a=new Pg(r,{vertex:AS,fragment:CS,cullFace:null,uniforms:{orbit:{value:[1,0,1,0]},pose:{value:la},lighting:{value:la}}});if(!r.getProgramParameter(a.program,r.LINK_STATUS))return null;let s=new Map;function o(l){s.get(l).geometry.remove(),s.delete(l)}return e.addEventListener("webglcontextlost",l=>{l.preventDefault(),t()},{once:!0}),(l,c,h=la,d=la)=>{if(r.isContextLost())return null;if(!s.has(l)){if(l.transient)for(let x of s.keys())x.transient&&o(x);s.size>=24&&o(s.keys().next().value);let f=new Ig(r,l0(l));s.set(l,new Fg(r,{geometry:f,program:a,frustumCulled:!1}))}return a.uniforms.orbit.value=c,a.uniforms.pose.value=h,a.uniforms.lighting.value=d,n.render({scene:s.get(l),sort:!1,frustumCull:!1,update:!1}),e}}var Rs=e=>Math.max(0,Math.min(255,e+.5))|0,RS=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;function zg(e,t,i){return RS?4278190080|Rs(i)<<16|Rs(t)<<8|Rs(e):Rs(e)<<24|Rs(t)<<16|Rs(i)<<8|255}function LS(e,t,i,r){let[n,a,s]=i,[o,l,c,h]=t,d=n*l+s*o,f=n*o-s*l,x=a*c-d*h,v=a*h+d*c,m=Math.max(0,-f*.56+x*.74+v*.36),g=.53+.45*m+.16*Math.max(a,0),u=9*(1-m),y=u,p=u*1.48,[_,M,b]=e.rgb,S=e.material;if(r&&(!e.bone||e.bone[3]<3)){let[E,w,T,C]=r,R=S===Qe;_+=E*(R?255-_:.1*_+22)+w*(R?255-_:12-.4*_)+T*(R?147-_:-.34*_),M+=E*(R?244-M:17)+w*(R?87-M:3-.52*M)+T*(R?221-M:-.19*M),b+=E*(R?162-b:-.1*b)+w*(R?53-b:26-.28*b)+T*(R?242-b:37);let A=C*(R?.64:S===vo?.2:.36);_+=A*(_+66),M+=A*(M+48),b+=A*(b+24)}if(S===Qe||S===vo)return zg(_,M,b);if(S===Xl&&(g=.87+.2*m,u=y=p=0),S===B||S===Yt){let E=Math.pow(Math.max(0,-f*.29+x*.39+v*.875),14);if(S===B)g*=1.12,u+=173*E,y+=117*E,p+=79*E;else{let w=E+.12*Math.max(0,1-v);u+=76*w,y+=161*w,p+=178*w}}if(e.bone){let E=Math.max(0,f*.83+x*.55+v*.03)*(1-Math.max(_,M,b)/255);u+=18*E,y+=23.5*E,p+=35*E}return zg(_*g+u,M*g+y,b*g+p)}function Bg(e,t=.8){let i=e.width=Math.round(ni*t),r=e.height=Math.round(Oi*t),n=e.getContext("2d"),a=n.createImageData(i,r),s=new Uint32Array(a.data.buffer),o=new Float32Array(i*r);function l(h,d,f,x){let v=h[0],m=d[0],g=f[0],u=h[1],y=d[1],p=f[1],_=Math.max(0,Math.ceil(Math.min(v,m,g))),M=Math.min(i-1,Math.floor(Math.max(v,m,g))),b=Math.max(0,Math.ceil(Math.min(u,y,p))),S=Math.min(r-1,Math.floor(Math.max(u,y,p)));if(_>M||b>S)return;let E=(m-v)*(p-u)-(y-u)*(g-v);if(Math.abs(E)<.001)return;let w=(p-u)/E,T=(v-g)/E,C=(u-y)/E,R=(m-v)/E,A=d[2]-h[2],L=f[2]-h[2];for(let P=b;P<=S;P++){let U=(_-v)*w+(P-u)*T,O=(_-v)*C+(P-u)*R,I=P*i+_;for(let z=_;z<=M;z++,U+=w,O+=C,I++){if(U<-1e-5||O<-1e-5||U+O>1.00001)continue;let V=h[2]+U*A+O*L;V>=o[I]&&(o[I]=V,s[I]=x)}}}let c=[];return(h,d,f=la,x=null)=>{let[v,m,g,u]=d;s.fill(0),o.fill(-1e5);for(let y of h.faces){let p=ls(y.normal,y.bone,f,!0);if(!y.double&&p[1]*u+(p[0]*m+p[2]*v)*g<-1e-4)continue;let _=LS(y,d,p,x);for(let M=0;M<y.vertices.length;M++){let[b,S,E]=ls(y.vertices[M],y.bone,f),w=b*m+E*v,T=c[M]||(c[M]=[0,0,0]);T[0]=(ni/2+(b*v-E*m)*Ic)*t,T[1]=(Pc-(S*g-w*u)*Ic)*t,T[2]=S*u+w*g}for(let M=1;M<y.vertices.length-1;M++)l(c[0],c[M],c[M+1],_)}return n.putImageData(a,0,0),e}}var IS=new Set([...ec,...Uo,...ko]);function wi(e,t="still",i=0,r="idle",n=""){return IS.has(e)?`<span class="piece-body ${t==="spin"?"portable":""}" aria-hidden="true" style="--still:url('./art/pieces/${e}.webp')">
    <canvas width="256" height="219" class="piece-mesh" data-piece="${e}" data-mode="${t}" data-side="${i}" data-pose="${r}"${n?' data-mark="'+n+'"':""}></canvas>
  </span>`:""}var Uc=(e,t,i)=>Math.max(t,Math.min(e,i)),PS=e=>e==="sunstone"||e==="bloodstone",DS=new Set(ec);function US(e,t,i){let r=Math.sin(t);return e==="cheer"?[r*.19,-1.95+r*.18,2.1+r*.3,0]:e==="signal"?[r*.2,-.17,2.21+r*.27,0]:e==="ready"?[r*.14,-.18,1.36+r*.15,0]:e==="quiet"?[-.42,0,0,0]:[i?.18*r:0,-.12,.14+(i?.036*r:0),0]}function Hg(e,t){let i=Cc(),r=[],n=0,a=null,s=0,o=!1,l=new Map,c=new WeakMap;function h(p){let{canvas:_,mode:M}=p,S=M==="spin"?640:M==="moment"?410:M==="token"?244:M==="seat"?190:138;return _.width!==S&&(_.width=S,_.height=Math.round(S*Oi/ni)),p}function d(p){let _=p.dataset.piece,M=p.dataset.mode,b=Number(p.dataset.side),S=DS.has(_),E=M==="spin",w=M==="seat",[T,C]=S?g0(_):[0,PS(_)?.22:.13],R=w?b*.44:S?T:b||(["lens","press","return"].includes(_)?-.37:.29),A={canvas:p,ctx:p.getContext("2d"),id:_,mode:M,key:"",free:E,human:S,isSeat:w,posture:p.dataset.pose,begin:i.read(),home:R,restPitch:C,yaw:R,goal:R,pitch:C,tilt:C,hover:0,over:!1,velocity:0,model:S?tc(_):dg(_)};return c.set(p,A),h(A)}function f(p,_,M){let{canvas:b,id:S,human:E,mode:w,posture:T,free:C,model:R,ctx:A}=p,L=p===a?.slot;if(!R||!b.isConnected)return!1;let P=!t.matches;C&&o&&!L&&P&&(p.goal-=M*.53),!L&&Math.abs(p.velocity)>.01&&(p.goal+=p.velocity*M,p.velocity*=Math.exp(-5*M));let U=L||!P?1:1-Math.exp(-15*M);p.yaw+=(p.goal+p.hover-p.yaw)*U,p.pitch+=(p.tilt-p.pitch)*U;let O=Math.abs(p.goal+p.hover-p.yaw)>.002||Math.abs(p.tilt-p.pitch)>.002||Math.abs(p.velocity)>.01||L,I=w==="moment"&&P,z=P&&(I||p.over||C||T==="signal"||T==="cheer"),V=z?_*.0033:0,$=Uc((_-p.begin)/1480,0,1),K=p.yaw+(I?Math.PI*2*(1-Math.pow(1-$,3)):0),xe=Dc(K,p.pitch),ue=E?US(p.over&&p.isSeat?"signal":T,V,C):[0,0,0,S==="shift"?-V*.62:0];p.hand&&(ue=cg(p.hand,ue,_,!P)),or[S]&&(ue[0]*=.55,ue[1]*=.27,ue[2]*=.27);let W=[S,w,K.toFixed(3),p.pitch.toFixed(3),...ue.map(Z=>Z.toFixed(2)),p.hand?.lighting[3].toFixed(3)].join("|");if(W===p.key)return O||!!p.hand?.move;p.key=W;let Q=!z&&!O&&!C&&!p.hand?.move,se=Q&&l.get(W),pe=se||e(R,xe,ue,p.hand?.lighting);if(A.clearRect(0,0,b.width,b.height),A.drawImage(pe,0,0,b.width,b.height),!se&&or[S]&&xe[0]>.45)for(let Z of R.glows){let[ee,ie]=Ls(Z.at,xe),N=b.width/ni,me=A.createRadialGradient(ee*N,ie*N,0,ee*N,ie*N,Z.r*N*1.6),Ee="#"+Z.color.toString(16).padStart(6,"0");me.addColorStop(0,Ee+"a6"),me.addColorStop(1,Ee+"00"),A.save(),A.globalCompositeOperation="screen",A.fillStyle=me,A.fillRect(ee*N-Z.r*2*N,ie*N-Z.r*2*N,4*Z.r*N,4*Z.r*N),A.restore()}if(Q&&!se){let Z=document.createElement("canvas");Z.width=b.width,Z.height=b.height,Z.getContext("2d").drawImage(b,0,0),l.size>=52&&l.delete(l.keys().next().value),l.set(W,Z)}return b.classList.remove("unavailable"),b.classList.add("sculpted"),O||!!p.hand?.move}function x(p){if(n=0,document.hidden||!r.length)return;let _=a||o?17:33;if(s&&p-s<_-1){n=requestAnimationFrame(x);return}let M=Uc(s?(p-s)/1e3:.016,.001,.12),b=t.matches?i.read():i.advance(p),S=!1;s=p;for(let w of r)try{f(w,b,M)&&(S=!0)}catch{w.key="",w.canvas.classList.remove("sculpted"),w.canvas.classList.add("unavailable")}let E=r.some(w=>w.canvas.isConnected&&(w.human&&(w.free||w.over||w.posture==="signal"||w.posture==="cheer")||w.id==="shift"&&(w.free||w.over)||w.mode==="moment"&&b-w.begin<1520));!t.matches&&(S||o||a||E)?n=requestAnimationFrame(x):i.pause()}function v(){!n&&r.length&&!document.hidden&&(n=requestAnimationFrame(x))}function m(p,_=!1){i.focus(_),n&&cancelAnimationFrame(n),n=0;let M=Array.from(p.querySelectorAll("canvas[data-piece]")).filter(b=>b.getClientRects().length);r=M.map(b=>{let S=c.get(b)||d(b);return S.isSeat&&(S.posture=b.dataset.pose,S.hand=lg(S.hand,S.posture,b.dataset.mark,t.matches||document.hidden)),S}),a&&!M.includes(a.canvas)&&(a=null),(t.matches||!r.some(b=>b.free))&&(o=!1),s=0,r.length?x(performance.now()):i.pause()}function g(p=0){for(let _ of r.filter(M=>M.free))_.velocity=0,p?_.goal+=p:(_.goal=_.home+Math.round((_.yaw-_.home)/(Math.PI*2))*Math.PI*2,_.tilt=_.restPitch);v()}function u(p){return o=p&&!t.matches&&r.some(_=>_.free),v(),o}document.addEventListener("pointerdown",p=>{if(!p.isPrimary||p.button!==0||a)return;let _=p.target.closest("canvas[data-piece]"),M=c.get(_);if(!M?.free)return;let b=Math.max(100,_.getBoundingClientRect().width);a={slot:M,canvas:_,pointer:p.pointerId,x:p.clientX,y:p.clientY,angle:M.yaw,pitch:M.pitch,width:b,time:performance.now(),last:p.clientX,moved:!1,speed:0},M.velocity=0,M.goal=M.yaw}),document.addEventListener("pointermove",p=>{let _=a;if(!_||p.pointerId!==_.pointer){if(t.matches||p.pointerType!=="mouse")return;let S=p.target.closest(".seat,.cast-seat,.avatar-option,.actions button");for(let E of r){if(E.free)continue;let w=S&&S.contains(E.canvas);!!w!==E.over&&(E.over=!!w,E.hover=w?.37:0,v())}return}let M=p.clientX-_.x;if(Math.abs(M)<4&&!_.moved)return;if(!_.moved){try{_.canvas.setPointerCapture(_.pointer)}catch{a=null;return}_.canvas.classList.add("held"),_.moved=!0}let b=performance.now();_.speed=(p.clientX-_.last)*5500/(_.width*Math.max(8,b-_.time)),_.last=p.clientX,_.time=b,_.slot.goal=_.angle-M*5.5/_.width,_.slot.tilt=Uc(_.pitch+(p.clientY-_.y)*.8/_.width,-.14,.52),t.matches&&(s=0),v()},{passive:!0});function y(p){if(!a||p.pointerId!==a.pointer)return;let{slot:_,canvas:M,speed:b,moved:S}=a;a=null,M.classList.remove("held"),M.hasPointerCapture(p.pointerId)&&M.releasePointerCapture(p.pointerId),S&&p.type==="pointerup"&&!t.matches&&(_.velocity=Uc(-b,-5,5)),v()}for(let p of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(p,y);return document.addEventListener("visibilitychange",()=>{document.hidden&&(n&&cancelAnimationFrame(n),n=s=0,i.pause(),a?.canvas.classList.remove("held"),a=null)}),{sync:m,auto:u,turn:g}}var kS='<span class="brand"><img alt="" width="43" height="43" src="./art/mark.svg">圆桌密令</span>',Nc=e=>va("sound",e?"speaker":"mute",e?"关闭音效":"开启音效",`aria-pressed="${e}"`);function Vg(e,t){let i=t?"<small>"+(t.linked?"云存档":"我的名片")+"</small>":"";return Si(e.avatar)+"<span>"+Ne(e.nickname)+i+"</span>"+fe("down",16)}function Gg(e,t,i){let r=e.querySelector("main.lobby.theatre");if(!r||!r.classList.contains("miniatures"))return!1;let n=e.querySelector(".masthead .profile"),a=r.querySelector(".lobby-foot");if(!n||!a)return!1;let s=Vg(t,i);n.dataset.identity!==s&&(n.innerHTML=s,n.dataset.identity=s);let o=a.querySelector(".resume-room"),l=i?.active;return l?(!o||!o.textContent.includes(l.code)||!o.textContent.includes(It[l.id]?.name))&&(o?.remove(),a.insertAdjacentHTML("afterbegin",Yd(l))):o?.remove(),!0}function of(e){return`<section class="sheet hall-options"><h2 id="dialog-title">更多</h2>
    ${ae("history",fe("history",20)+"对局记录","secondary")}
    ${ae("models",fe("pawn",20)+"模型馆","secondary")}
    ${ae("sound",fe(e?"speaker":"mute",19)+(e?"关闭音效":"开启音效"),"secondary")}</section>`}function $g(e,t=null,i=Po()){return`<div class="atlas-host" aria-hidden="true" data-sky="${i.id}"></div><header class="masthead${t?" is-online":""}"><div class="bar"><div class="logo-line">${kS}${t?eg():""}</div>
    <nav aria-label="桌游工具">
      ${ae("toolbox",fe("menu",20)+"更多","hall-more",!1,'aria-label="更多" title="对局记录、模型馆与音效" aria-haspopup="dialog"')}
      ${ae("profile",Vg(e,t),"profile",!1,'aria-label="编辑头像和昵称" title="编辑头像和昵称"')}
    </nav></div></header>
    <main class="lobby theatre miniatures">
      <div class="welcome"><span class="flourish"></span><h1>${i.title}</h1><span class="flourish"></span></div>
      <div class="gateways">${Object.entries(It).map(([r,n])=>`
        <button type="button" class="destination ${r}" data-act="choose" data-id="${r}" aria-label="选择${n.name}" aria-describedby="details-${r}">
          <span class="gate-title">
            <strong>${n.name}${fe("right",15)}</strong>
            <span id="details-${r}">${n.min}–${n.max} 人 <i>·</i> ${n.time} 分钟</span>
          </span>
        </button>`).join("")}
      </div>
      <div class="lobby-foot">${t?.active?Yd(t.active):""}${ae("join",fe("ticket",21)+"输入房间号加入"+fe("arrow",18),"join-entry")}</div>
    </main>`}function kc(e,t,i,r){return`<label class="choice-row"><span><strong>${t}</strong><small>${i}</small></span>
    <input data-opt="${e}" type="checkbox" role="switch" ${r?"checked":""}></label>`}function lf({id:e,count:t,options:i}){if(e==="avalon"){let r=t===10?4:t>=7?3:2,n=i.advanced&&r>2?r===4?"含莫德雷德和奥伯伦":"含莫德雷德":"经典阵容";return`好人 ${t-r} 人　邪恶 ${r} 人 <span>${n}</span>`}if(e==="undercover"){let r=t>=7&&i.double?2:1;return`平民 ${t-r} 人　卧底 ${r} 人 <span>${t>=7?"可选双卧底":"7 人起可选双卧底"}</span>`}return"每人 3 张底牌 <span>探长与主谋各 1 人</span>"}function Fc(e,t=5){return{id:e,count:t,options:{free:!0},expanded:!1}}function cf({count:e,options:t}){return{speechMode:t.free===!1?"ordered":"free",rolePreset:e>=7&&t.advanced?"advanced":"classic",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,undercoverCount:e>=7&&t.double?2:1}}function uf(e){let t=e?.gameType,i=e?.playerCount;if(!Object.hasOwn(It,t)||!Number.isInteger(i)||i<It[t].min||i>It[t].max)return null;let r=e.speechMode==="free"||e.speechMode==="ordered"?{speechMode:e.speechMode}:{};return t==="avalon"?{...r,gameType:t,playerCount:i,rolePreset:i>=7&&e.rolePreset==="advanced"?"advanced":"classic",hiddenVote:e.hiddenVote===!0,earlyAssassin:e.earlyAssassin===!0}:t==="undercover"?{...r,gameType:t,playerCount:i,undercoverCount:i>=7&&e.undercoverCount===2?2:1}:{...r,gameType:t,playerCount:i}}function Wg(e){let t=uf(e);if(!t)return null;let{gameType:i,playerCount:r}=t;return{id:i,count:r,options:{free:t.speechMode!=="ordered",advanced:t.rolePreset==="advanced",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,double:t.undercoverCount===2},expanded:!1}}function jg(e){let t=e?It[e.id].name+" · "+e.count+" 人":"";return`<div class="sheet expired ${e?.id||""}">
    <div class="minor-heading">${fe("clock",16)} ${t||"重新入座"}</div>
    <h2 id="dialog-title">座位已失效</h2>
    <p>房间已关闭或座位已被替换。若朋友还在桌边，可以向房主确认最新房间号。</p>
    ${e?ae("restoreTable",fe("cards",19)+"沿用设置开新桌","primary"):""}
    ${ae("join",fe("ticket",19)+"输入房间号加入",e?"secondary":"primary")}
    ${ae("close","返回大厅","inline")}
  </div>`}function vn(e,t){let{id:i,count:r,options:n}=e,a=It[i],s=cf(e).speechMode==="free",o=Array.from({length:a.max-a.min+1},(d,f)=>f+a.min),l={avalon:1,cipher:4}[i],c={avalon:"角色图鉴",cipher:"雾港装备 · 16"}[i],h=l==null?"":ae("browse",fe(l===4?"case":"pair",17)+c,"inline",!1,'data-i="'+l+'"');return`<div class="configuration ${i}">
    <div class="setup-scroll">
    <div class="gateway-head">
      <div class="setting"><h2 id="dialog-title">${a.name}</h2>${qd(a)}</div>
      ${ae("world",fe("expand",16)+"看棋盘","inline",!1,'aria-label="放大场景" data-id="'+i+'"')}
      ${ae("rules",fe("book",16)+"玩法","inline")}
    </div>
    <div class="config-main">
      <h3>${a.intro}</h3>
      <div class="roster">
        <div class="between"><strong>本桌人数 <small>含自己</small></strong>${h}</div>
        <div class="count-chooser" role="group" aria-label="选择人数">
          ${o.map(d=>ae("setCount",String(d),"",!1,`data-i="${d}" aria-label="${d} 人" aria-pressed="${d===r}"`)).join("")}
        </div>
        <small class="lineup" aria-live="polite">${lf(e)}</small>
      </div>
      ${i==="cipher"?"":`<div class="speech-options" role="group" aria-label="发言方式">
        ${ae("speechMode","线下·自由发言","",!1,'data-id="free" aria-pressed="'+s+'"')}
        ${ae("speechMode","线上·依次发言","",!1,'data-id="ordered" aria-pressed="'+!s+'"')}
      </div>`}
      ${i==="avalon"?`<details ${e.expanded?"open":""}><summary>进阶设置 ${fe("down",17)}</summary>
        ${r>=7?kc("advanced","进阶角色","7 人起加入莫德雷德，10 人再加入奥伯伦",n.advanced):""}
        ${kc("hiddenVote","隐藏投票","只显示票数，不公布个人选择",n.hiddenVote)}
        ${kc("earlyAssassin","提前刺杀","猜错梅林则好人立即获胜",n.earlyAssassin)}
        </details>`:i==="undercover"&&r>=7?kc("double","两名卧底","平民需找出两名卧底",n.double):""}

        ${i==="cipher"?`<div class="guide-entry"><span>Good Cop Bad Cop 实体版</span>
          <div>${ae("manual",fe("people",16)+"实体桌助手","inline")}${ae("library",fe("book",15)+"16 张装备","inline")}</div></div>`:""}
    </div></div>
      <div class="config-buttons">
        ${ae("create",fe("people",19)+"和朋友开桌","primary")}
        ${ae("quick",fe("play",18)+"单人试玩","secondary")}
        <p class="note">试玩将自动加入 ${r-1} 位虚拟桌友</p>
      </div>
    </div>`}function hf(e){return`<div class="pawn-preview">${wi(ui(e).model,"spin",-.28)}</div>
    <span class="pawn-name">${lr[e]} · 左右拖动可旋转</span>`}function df(e,t){return lr.map((i,r)=>ui(r).masked===t?ae("avatar",Si(r),"avatar-option",!1,`title="${i}" aria-label="${i}" aria-pressed="${r===e}" data-i="${r}"`):"").join("")}function qg(e,t=null){return`<form id="profile" class="sheet">
    <h2 id="dialog-title">你的桌边名片</h2>
    <div id="pawn-choice">${hf(e.avatar)}</div>
    <div class="look-tabs" role="group" aria-label="头像系列">
      ${["动物","面具"].map((i,r)=>ae("avatarGroup",i,"look-tab",!1,'data-i="'+r+'" aria-pressed="'+(Number(ui(e.avatar).masked)===r)+'"')).join("")}
    </div>
    <div class="avatars" id="looks">${df(e.avatar,ui(e.avatar).masked)}</div>
    <label for="nickname">昵称</label>
    <input class="field" id="nickname" name="nickname" maxlength="10" autocomplete="nickname" placeholder="输入昵称" value="${Ne(e.nickname)}" required>
    <button class="primary">保存名片</button>${t?tg(t.linked):""}</form>`}function zc(e,t,i=!1){return`<form id="join" class="sheet"><div class="minor-heading">${fe("ticket")} 好友邀请</div>
    <h2 id="dialog-title">加入房间</h2>

    <p class="note">${i?t?"收到好友邀请。确认昵称后就能入座。":"输入朋友分享的六位房间号。微信和网页都能加入。":"请向房主索取这个网页版的 6 位房间号。"}</p>
    <input id="room-number" name="code" required pattern="[0-9]{6}" maxlength="6" inputmode="numeric" class="field code" placeholder="000000" aria-label="6 位房间号" autocomplete="off" value="${Ne(t)}">
    <label for="nickname">我的昵称</label>
    <div class="identity-edit">${Si(e.avatar)}<input class="field" name="nickname" id="nickname" value="${Ne(e.nickname)}" required maxlength="10"></div>
    <button class="primary" ${t.length===6?"":"disabled"}>加入房间 ${fe("arrow",18)}</button>
  </form>`}function Xg(e){return`<div class="sheet"><h2 id="dialog-title">对局记录</h2><p class="note">仅保留本机最近 30 局的公开结果。</p>
    ${e.length?`<div class="history-list">${e.map(({id:t,at:i,score:r,count:n,winner:a,trace:s})=>`<div class="history-card ${t}">
       <span class="mini-art">${Ss(t)}</span>
       <div><strong>${It[t].name}</strong><small>${Ne(i)}　${Ne(n)} 人</small></div>
       <div><strong>${Ne(a)}</strong><small>${Ne(r)}</small>
         ${Array.isArray(s)&&s.length?'<div class="history-trace" aria-label="历轮任务">'+s.slice(0,5).map(o=>o==="win"?'<i title="成功">'+fe("check",12)+"</i>":'<i class="lost" title="失败">'+fe("close",12)+"</i>").join("")+"</div>":""}
       </div></div>`).join("")}</div>`:`<div class="empty">${fe("history",39)}<p>还没有完成的对局</p>${ae("close","去选一局","secondary")}</div>`}
  </div>`}var Ei=Object.freeze({done:"发言完毕",end:"结束讨论",undo:"撤销确认",again:"再次点击可撤销选择",vote:"确认投票",revote:"重新投票",voted:"你已投票",free:"自由发言",ordered:"依次发言",turn:"轮到你发言",out:"你已出局"}),ff="说完请点「"+Ei.done+"」",Oc=Object.freeze({sending:"正在提交选票",checking:"正在核对投票状态",retry:"未收到选票，请重新选择"});function Bc(e){return!!e&&(typeof e.approved=="boolean"||!!e.players?.length||!!e.mode||!!e.early)}function Hc(e,t){let i=e?.room.game;return!!i&&i.phase==="vote"&&i.phaseId===t&&e.room.status==="playing"&&!!e.privateView&&e.privateView.alive!==!1&&!e.privateView.voted}var NS=e=>e==="speech"||e==="speaking"||e==="discussion";function Zg(e,t){let i=e?.room,r=t?.room,n=r?.game,a=n?.lastVote;if(i?.status!=="playing"||r?.status!=="settled"||n?.gameType!=="undercover"||i.game?.gameId!==n.gameId||!a?.eliminatedId||a.tied)return null;let s=r.players.findIndex(l=>l.id===a.eliminatedId);if(s<0||!["undercover","civilian"].includes(a.eliminatedAlignment))return null;let o=a.eliminatedAlignment==="undercover";return{title:o?"抓到卧底":"未抓到卧底",detail:s+1+" 号 "+r.players[s].nickname+" 出局",type:"result",finding:o?"caught":"miss",label:"查看结果"}}function Is(e){let{room:t,privateView:i,me:r}=e,n=t.game;if(!n||!NS(n.phase)||!i)return null;let a=i.alive!==!1&&(!n.aliveIds||n.aliveIds.includes(r)),s=!!i.speechDone,o=t.settings.speechMode==="free"||!t.settings.speechMode&&n.phase==="speech",c=(n.aliveIds?.length??n.seats?.filter(f=>!f.out).length??t.players.length)-(n.spokenCount??n.speechDoneCount??0),h=a&&!s&&(o||n.currentSpeakerId===r),d="还差 "+c+" 人发言";return{can:h,free:o,progress:d,undo:a&&s&&t.settings.speechMode==="free",finish:a&&n.phase==="discussion"&&!!i.actions?.endTalk,detail:a?h?ff+" · "+d:s&&n.phase==="discussion"&&i.actions?.endTalk?"已确认 · "+d+"，结束将跳过其余发言":s?"已确认 · "+d:d:Ei.out+" · "+d}}var Yg={select:"正在组队",speech:"队伍讨论",vote:"投票中",mission:"执行中",vote_result:"投票结束"};function Kg(e,t=0,i=""){let r=e.game;if(r?.gameType!=="avalon"||!Number.isInteger(t)||t<0||t>5)return null;let n=e.players.length,a=e.status==="playing"&&!r.winner,s=d=>e.players.findIndex(f=>f.id===d)+1,o=d=>(d||[]).map(s).filter(Boolean).map(f=>({n:f,name:e.players[f-1].nickname})),l=r.missionResults||[],c=l.filter(d=>d.success).length,h=[];for(let d=5;d>0;d--){if(t?t!==d:d>r.round)continue;let f=l.find(T=>T.round===d),x=a&&d===r.round&&!!Yg[r.phase]&&!f,v=(r.voteResults||[]).filter(T=>T.round===d),m=v.find(T=>T.approved),g=x&&["speech","vote","mission"].includes(r.phase),u=o(f?.teamIds||m?.teamIds||(g?r.selectedIds:[])),y=s(f?.captainId||m?.captainId||(x?r.captainId:null)),p=f?!!f.direct:!!(g&&r.forceNext),_=r.missionSizes[d-1],M=f?.threshold||(d===4&&n>=7?2:1),b=f?f.success?"won":"lost":x?"live":"future",S=f?f.success?"任务成功":"任务失败":x?Yg[r.phase]:a&&r.phase!=="assassination"?"尚未开始":"未执行",E="";x&&(r.phase==="select"&&(E=r.forceNext?"本次直接出发":"已否决 "+(r.rejectCount||0)+" / 3"),r.phase==="speech"&&(E="已发言 "+r.speechDoneCount+" / "+n),r.phase==="vote"&&(E="已投票 "+r.voteSubmittedCount+" / "+n),r.phase==="mission"&&(E="已出牌 "+r.missionSubmittedCount+" / "+_),r.phase==="vote_result"&&v.length&&(S=m?"提名通过":"提名未通过"));let w=v.map((T,C)=>{let R=d+"-"+(C+1),A=!e.settings.hiddenVote&&Array.isArray(T.choices)&&T.choices.length>0,L=U=>A?o(T.choices.filter(O=>O.approved===U).map(O=>O.playerId)):[],P=T.approve+T.reject;return{key:R,number:C+1,approved:T.approved,approve:T.approve,reject:T.reject,captain:s(T.captainId),width:P?Math.round(100*T.approve/P):0,team:T.approved&&u.length?[]:o(T.teamIds),visible:A,yes:L(!0),no:L(!1),open:A&&i===R}}).reverse();h.push({k:d,round:d,title:S,state:b,current:x,progress:E,team:u,captain:y,direct:p,required:_,threshold:M,rule:M===2?"两张失败牌才会失败":"一张失败牌即失败",teamLabel:g&&!m&&!p?"提名队员":"出发队员",missing:!!f&&!u.length,completed:!!f,failCards:f?.failCards??0,reports:w})}return{expedition:!0,round:t,items:h,won:c,lost:l.length-c,opened:i,heading:r.winner?"本局结束":r.phase==="assassination"?"终局 · 寻找梅林":""}}var mf={select:"组队",speech:"讨论",discussion:"讨论",vote:"投票",vote_result:"投票结果",mission:"任务",mission_result:"任务结果",assassination:"终局",speaking:"描述",round_result:"揭晓",brief:"确认底牌",turn:"行动",aim:"调整指向",keep:"选择装备",disclose:"公开底牌",duel:"开枪",settlement:"终局"},Qg=(e,t)=>e.players.findIndex(i=>i.id===t)+1;function Ai(e,t){let i=Qg(e,t);return i?i+" 号 "+Ne(e.players[i-1].nickname):"桌友"}var FS=(e,t)=>t.map(i=>Ai(e,i)).join("、");function e2(e,t=null){let i=e.game;if(!i||i.gameType!=="avalon")return"";let r=i.phase==="select"&&Array.isArray(t);if(i.phase==="select"&&!r)return`<div class="crew" aria-hidden="true" data-slots="${i.required}">${'<span class="crew-open">—</span>'.repeat(i.required)}</div>`;if(!r&&!["speech","vote","vote_result","mission","mission_result"].includes(i.phase))return"";let n=r?t:i.selectedIds;if(!n.length&&!r)return"";let a=Array.from({length:i.required},(s,o)=>{let l=n[o],c=Qg(e,l);return c?`<span class="crew-seat" title="${Ai(e,l)}"><i>${c}</i><b>${Ne(e.players[c-1].nickname)}</b></span>`:'<span class="slot-empty" aria-label="待选">'+fe("plus",14)+"</span>"});return`<div class="crew" aria-label="${r?"正在选择":"本轮队伍"}" data-slots="${i.required}">
    ${a.join("")}${r&&n.length?ae("clearTeam",fe("undo",15)+"重选","redo-pick",!1,'aria-label="重新选择队员"'):""}</div>`}function Jg(e){let t=e.game;if(!t)return"已有 "+e.players.length+" 人入座";let i=(r,n,a)=>r+" "+n+" / "+a;switch(t.phase){case"select":return Ai(e,t.captainId)+" 选择 "+t.required+" 名队员";case"speech":case"discussion":return i("已发言",t.speechDoneCount,t.seats?.filter(r=>!r.out).length??e.players.length);case"vote":return i("已投票",t.voteSubmittedCount,t.aliveIds?.length||e.players.length);case"mission":return i("已出牌",t.missionSubmittedCount,t.required);case"speaking":return t.currentSpeakerId?Ai(e,t.currentSpeakerId)+" 发言中":i("已发言",t.spokenCount,t.aliveIds.length);case"assassination":return"等待刺客指出梅林";case"vote_result":return t.lastVote.approved?"提名通过":"提名未通过";case"mission_result":return t.lastMission.success?"远征成功":"远征失败";case"round_result":return t.lastVote.tied?"最高票并列":Ai(e,t.lastVote.eliminatedId)+" 出局";case"settlement":return Mi[t.winner]+"胜利";case"duel":return Ai(e,t.duel.from)+" 向 "+Ai(e,t.duel.to)+" 开枪";case"disclose":return"等待"+Ai(e,t.keeperId)+"选择公开牌";case"keep":return"等待"+Ai(e,t.keeperId)+"保留装备";case"turn":case"aim":return"轮到 "+Ai(e,t.actorId);default:return mf[t.phase]||"正在进行"}}function Gc(e,t=0){return e?.gameType!=="avalon"?"":`<div class="rounds" role="group" aria-label="远征记录">${e.missionSizes.map((i,r)=>{let n=e.missionResults[r],a=n?n.success?"sunstone":"bloodstone":"quest",s=!e.winner&&e.phase!=="assassination"&&e.round===r+1,o=n?n.success?"good":"bad":s?"current":"",l="第 "+(r+1)+" 轮 · "+i+" 人"+(n?n.success?" · 成功":" · 失败":s?" · 本轮":"");return ae("round",wi(a,"icon")+"<b>"+(n?fe(n.success?"check":"close",14):i)+"</b>","stamp "+o,!1,`data-i="${r+1}" title="${l}" aria-label="查看${l}"${t?' aria-pressed="'+(t===r+1)+'"':s?' aria-current="step"':""}`)}).join("")}</div>`}function gf(e){if(!e)return"";let t=e.gameType==="cipher",i=`<span class="progress-title">第<b>${t?e.turn:e.round}</b>${t?"回合":"轮"}<em>${mf[e.phase]||"揭晓"}</em></span>`,r=e.gameType==="avalon"?Gc(e):`<div class="score">${t&&e.phase!=="brief"&&!e.duel?`<span>${e.direction===1?"顺":"逆"}时针 · 公池 ${e.supply} / ${e.capacity}</span>`:fe("people",16)+" 在场 "+(t?e.seats.filter(n=>!n.out).length:e.aliveIds.length)+" 人"}</div>`;return`<div class="timeline">${i}${r}</div>`}var Vc=(e,t,i="")=>`<div class="record ${i}"><b>${e}</b><p>${t}</p></div>`;function pf(e,t){let i=e.map(r=>r.n+" 号 "+Ne(r.name)).join("、");return`<div class="quest-people" aria-label="${t}　${i}">${e.map(r=>`<span title="${r.n} 号 ${Ne(r.name)}"><i>${r.n}</i><b>${Ne(r.name)}</b></span>`).join("")}</div>`}function zS(e){let t=`<span class="vote-count" aria-label="同意 ${e.approve}　反对 ${e.reject}"><span class="agree">同意 <b>${e.approve}</b></span><span class="oppose">反对 <b>${e.reject}</b></span></span>`,r=`<span class="totals">${`<span class="balance" aria-hidden="true"><i style="width:${e.width}%"></i></span>`}${t}</span>`,n=(a,s)=>s.length?`<div class="ballot-side"><small>${a}</small>${pf(s,a)}</div>`:"";return`<section class="vote-line">
    <div class="report-heading"><strong>提名 ${e.number}</strong>${e.captain?`<small>${e.captain} 号队长</small>`:""}<span class="verdict ${e.approved?"agree":"oppose"}">${e.approved?"通过":"否决"}</span></div>
    ${e.team.length?pf(e.team,"提名"):""}
    ${e.visible?`<details data-report="${e.key}"><summary>${r}<span class="fold-votes">票型 ${fe("down",13)}</span></summary>
    ${n("同意",e.yes)}${n("反对",e.no)}</details>`:`<div class="hidden-tally">${r}<small>隐藏投票</small></div>`}
  </section>`}function t2(e,t){let i=Kg(e,t);if(!i)return"";let r=n=>n.team.length?`<div class="quest-team"><small>${n.teamLabel}</small>${pf(n.team,"队员")}</div>`:n.missing?'<small class="roster-gap">这轮未留存出发名单</small>':"";return`<div class="sheet journal avalon quest-log">
    <div class="minor-heading">${fe("flag",16)} 阿瓦隆 · ${e.players.length} 人</div>
    <div class="quest-heading"><h2 id="dialog-title">远征记录</h2><div class="quest-score"><span class="agree">成功 <b>${i.won}</b></span><span class="oppose">失败 <b>${i.lost}</b></span></div></div>
    <div class="quest-nav">${ae("log","全部","all-rounds",!1,'aria-pressed="'+!t+'"')}${Gc(e.game,t)}</div>
    ${!t&&i.heading?`<p class="end-caption">${i.heading}</p>`:""}
    ${i.items.map(n=>`<article class="quest-block ${n.state}">
      <div class="quest-title"><small>第 ${n.round} 轮</small><strong>${n.title}</strong>
        ${n.completed?`<span class="quest-fails">失败牌 <b>${n.failCards}</b> 张</span>`:`<small class="quest-live">${n.progress}</small>`}</div>
      <div class="quest-rule">${n.captain?n.captain+" 号队长 · ":""}${n.required} 人 · ${n.rule}${n.direct?" · 直接出发":""}</div>
      ${r(n)}${n.reports.map(zS).join("")}
    </article>`).join("")}
    ${ae("close",e.game.winner?"回到结算":"回到桌面","secondary")}
  </div>`}function OS(e){let t=e.game;if(!t)return Vc("等待开桌",Jg(e),"live");let i=t.gameType,r=e.status==="settled"?"本局结束":(i==="cipher"?"第 "+t.turn+" 回合":"第 "+t.round+" 轮")+" · "+mf[t.phase],n=i==="avalon"&&t.selectedIds.length&&["speech","vote","vote_result","mission","mission_result"].includes(t.phase)?"<br>队员　"+FS(e,t.selectedIds):"";return Vc(r,Jg(e)+n,"live")}function $c({room:e},t){return t?t2(e,t):""}function Wc({room:e}){let t=e.game,i=e.settings.gameType,r=[];return t?.gameType==="avalon"?t2(e,0):(t?.gameType==="cipher"?t.events.forEach(n=>r.push(Vc("第 "+n.turn+" 回合",Ne(n.text)))):t&&t.voteResults.forEach(n=>r.push(Vc(`第 ${n.round} 轮${n.ballot>1?" · 重投":""} · ${n.tied?"平票重投":Ai(e,n.eliminatedId)+" 出局"+(n.eliminatedAlignment?" · "+Mi[n.eliminatedAlignment]:"")}`,n.tally.map(a=>Ai(e,a.playerId)+"　"+a.count+" 票").join("<br>")))),`<div class="sheet journal ${i}"><h2 id="dialog-title">本局记录</h2><p>${It[i].name} · ${e.players.length} 人在座</p>
    ${OS(e)}${r.reverse().join("")}${ae("close",t?.winner?"回到结算":"回到桌面","secondary")}</div>`)}var BS={9:[[50,13.5],[71,18],[90.5,40],[84,70],[62,86],[38,86],[16,70],[9.5,40],[29,18]],10:[[50,13.5],[71,18],[90.5,35],[90.5,65],[71,82],[50,86.5],[29,82],[9.5,65],[9.5,35],[29,18]]},HS={7:[[50,14],[75,18],[90,51],[67,84],[33,84],[10,51],[25,18]],8:[[50,14],[72,17],[90.5,50],[72,83],[50,86],[28,83],[9.5,50],[28,17]]};function vf(e,t,i=!1){let r=i?HS[t]:BS[t];if(r)return r[e];let n=2*Math.PI*e/t;return[50+41*Math.sin(n),50-(i?37:38)*Math.cos(n)]}var _a={chief:"探长",boss:"主谋",loyal:"忠诚",crooked:"变节"},Hr="ABC",VS={chief:"你是忠警首领。让同伴信任你，一起找出主谋。",boss:"你是黑警首领。隐藏身份，找出对面的探长。",officer:"保护探长。查出主谋，让主谋出局。",insider:"保护主谋。找出探长，让探长出局。"};function jc(e,t="spin"){return Uo.indexOf(e)<0?"":`<span aria-hidden="true" class="prop-art">${wi(e,t)}</span>`}function xf(e,t=""){return`<span class="actor actor-avalon" data-art="${e.key}"><img class="figure" draggable="false" alt="${Ne(t)}" src="${e.painting}"></span>`}function _f(e){return`<span class="court-seal" aria-hidden="true">
    <img class="personal-seal" draggable="false" alt="" src="${e.seal}">
    <svg viewBox="-60 -60 120 120" fill="none" stroke="currentColor" focusable="false">
      <path d="M-7-48a48.5 48.5 0 0 0-41 41m0 14a48.5 48.5 0 0 0 41 41m14 0a48.5 48.5 0 0 0 41-41m0-14a48.5 48.5 0 0 0-41-41"/>
      <path fill="currentColor" stroke="none" d="M0-59l3 10-3 6-3-6zM0 59l3-10-3-6-3 6zM-55 0l6-2 4 2-4 2zM55 0l-6-2-4 2 4 2z"/>
    </svg>
  </span>`}function i2(e,t){if(e!=="avalon")return"";let i=Yl[t.role];return i?`<span class="print" aria-hidden="true">${xf(i)}</span>
      <span class="crest-light" aria-hidden="true">${_f(i)}</span>`:""}function r2(e){let t=ui(ds(2,e));return t.masked?'<span class="actor mask-art'+(t.duo?" duo-art":"")+'" aria-hidden="true" style="--x:'+t.x/(t.duo?1:3)+"%;--y:"+(t.y?100:0)+'%"></span>':""}function ya(e,t,i=!1){return`<span class="file-chip ${e||"unknown"}"><b>${Hr[t]}</b><span>${_a[e]||"未公开"}</span>${e?"<small>"+(i?"明牌":"暗牌")+"</small>":""}</span>`}function qc(e){return e==="avalon"?"我的身份":e==="undercover"?"我的暗号":"我的档案"}var GS={avalon:["日蚀王庭","圆桌已经集结，你的誓言只属于自己。"],undercover:["假面之夜","记住你的暗号，别让其他人看到。"],cipher:["雾港警署","翻开档案，确认你真正效忠的一方。"]};function $S(e,t,i="reveal"){return`<div class="sheet secret ${t}">
    <div class="minor-heading">${fe("lock",15)} 仅你可见</div>
    <button type="button" data-act="${i}" class="sealed card-back" aria-label="轻触卡背翻开">
      <span class="foil"></span>${Xd()}<span class="token">${fe({avalon:"shield",undercover:"mask",cipher:"spy"}[t],44)}</span>
      <span class="back-setting">${GS[t][0]}</span>
      <strong id="dialog-title">${e}</strong>
      <small>请避开他人视线</small>
      <span class="back-crown" aria-hidden="true">${fe("star",14)}${fe("star",22)}${fe("star",14)}</span>
    </button>
    ${ae(i,fe("eye",18)+"翻开查看","primary")}
    <small class="peek-hint">回桌后长按「${e}」速览，松手即藏。</small>
  </div>`}function WS(e,t,i){let r=e.room.game.seats.find(s=>s.id===e.me),n=!!e.privateView.actions.lock;return`<div class="file-row">${[...t].map((s,o)=>{let l=e.privateView.files[Number(s)],c=r.face[Number(s)],h=ya(l,o,c);return n?ae("sortFile",h,i===o?"lifting":"",!1,`aria-label="交换 ${Hr[o]} ${_a[l]}" data-i="${o}" aria-pressed="${i===o}"`):h}).join("")}</div>
    ${n?"<small>"+(i==null?"可点两张牌互换位置，确认后锁定。":"再点一张牌，与 "+Hr[i]+" 交换。")+"</small>":""}`}function er(e,t,i="012",r=null){let{room:n,privateView:a}=e,s=n.settings.gameType,o=n.game;if(!t)return $S(qc(s),s);let l=n.players.findIndex(u=>u.id===e.me);if(s==="undercover")return`<div class="sheet secret faceup undercover word-card">
    <div class="code-window">
      <span class="confidential">${fe("lock",14)}仅你可见</span>
      <span class="code-label">你的暗号</span>
      <h2 id="dialog-title" class="code-word">${Ne(a.word)}</h2>
      <span class="code-rule" aria-hidden="true"></span>
    </div>
    <div class="role-copy"><p>描述一个特征，别直接说出暗号。</p><small>你也可能是卧底。</small></div>
    ${ae("close",fe("lock",18)+"收起，回到桌面","primary")}
  </div>`;let c=s==="avalon",h=s==="cipher",d=a.role,f=c?a.alignment+"阵营":Mi[a.alignment]+"阵营",x="";c?x=`<p class="calling">${Ne(a.summary)}</p><div class="knowledge">
      <b>${Ne(a.knowledgeTitle)}</b>
      ${a.knowledgePlayers.length?`<div class="knows">${a.knowledgePlayers.map(u=>`<span><em>${u.seatNumber}</em> ${Ne(u.nickname)}</span>`).join("")}</div>`:""}
      <small>${Ne(a.caveat)}</small></div>`:x=`<p>${VS[a.roleKey]||""}</p>${WS(e,i,r)}
      ${a.hand.length?`<div class="gear-line">${jc(a.hand[0].id,"icon")}<span><b>${Ne(a.hand[0].title)}</b> · ${Ne(a.hand[0].effect)}</span></div>`:""}`;let v=a.canAssassinate&&n.settings.earlyAssassin&&["select","speech","vote"].includes(o.phase),m=h&&a.actions.lock,g=c?a.alignment==="邪恶":h&&a.alignment==="crooked";return`<div class="sheet secret faceup ${s} ${g?"enemy":""}">
    <div class="role-window">
      ${yf(s,a,l)}
      <div class="role-overlay" aria-hidden="true"></div><span class="foil"></span>${Xd()}
      <span class="confidential" title="离开窗口或 30 秒无操作时自动收起">${fe("lock",14)}仅你可见</span>
      <div class="role-live"><span class="affiliation">${f}</span><h2 id="dialog-title">${Ne(d)}</h2></div>
    </div>
    <div class="role-copy">${x}</div>
    ${ae(m?"lock":"close",fe("lock",18)+(m?"确认底牌，入场":"收起，回到桌面"),"primary")}
    ${v?ae("early","提前刺杀","danger"):""}
  </div>`}function yf(e,t,i){let r=_d(e,t,i),n=i2(e,t);if(!r)return n;let a=`<div class="figure-display">${wi(r,"spin",-.32)}</div>`;return n?`${n}
    ${a}
    <div class="face-controls">
      ${ae("togglePrint",fe("photo",15)+"<span>原画</span>","print-toggle",!1,'aria-label="查看原画" aria-pressed="false"')}</div>`:a}function n2(e,t,i,r){let n=e==="undercover"?ui(r).model:_d(e,t,i);return`<span class="final-portrait ${e}">${n?wi(n,"token",-.19):i2(e,t)}</span>`}var Xc={inspect:"调查",draw:"领装备",take:"拿枪牌",aim:"确认指向",fire:"开枪",showFile:"公开底牌",gear:"使用装备",withdraw:"撤回开枪",pass:"不干预",vouch:"替人担保",keep:"保留装备"},Zc=(e,t)=>Ne(e.room.players.find(i=>i.id===t)?.nickname||"桌友"),Vr=(e,t)=>e.room.players.findIndex(i=>i.id===t)+1,$n=(e,t)=>Vr(e,t)+" 号 · "+Zc(e,t),xn=(e,t,i="secondary",r="")=>{let n={inspect:"lens",draw:"chest",take:"mark",fire:"mark",vouch:"witness"}[e];return ae("move",(n?wi(n,"icon"):r?fe(r,17):"")+(t||Xc[e]),i,!1,'data-command="'+e+'"')},Bi=(e,t,i="",r="")=>({title:e,detail:t,buttons:i,type:r}),a2=e=>`<div class="ack">${fe("check",16)}${e}</div>`,jS=e=>Math.max(0,Math.ceil((e.until-Date.now())/1e3)),YA=Object.fromEntries(Ts.map(e=>[e.id,e.title]));function qS(e,t,i){if(i.actions.gear)return"使用装备";let r=i.hand[0]?.id;if(r==="coffee"){if(e.nextId)return"已有下一位行动者";if(t===e.actorId)return"等其他人行动时使用"}return r==="taser"?e.actorId!==t?"限自己的行动阶段":e.seats.find(n=>n.id===t)?.markId?"已有枪牌，不能接手":"暂无可接手的枪牌":r==="bag"&&e.phase==="turn"?"需要两位其他在场玩家和一件装备":"暂无合适时机或目标"}function s2(e,t){let i=t?.actions||{};return{notes:!!t?.notes?.length,gear:!!t?.hand?.length&&!i.keep&&!(e?.duel&&i.gear)&&!i.lock,file:!i.lock}}function o2(e,t){let{room:i,privateView:r,me:n}=e,a=i.game,s=r.actions,o=t.mode&&s[t.mode];if(!r.alive)return Bi("你已出局","留在桌边旁观，阵营获胜时你也能赢。");if(t.mode!=="fire"&&o&&o.some(f=>f.targetId)){let f={bag:"先点装备持有人，再选接收人。",taser:"先选一位持枪牌的玩家，再选新指向。",serum:"点选一人，由该玩家自行选牌公开。",polygraph:"选一位互查对象。结果只记入双方的私人笔记。"},x={inspect:"点选一名玩家，再私下查看一张暗牌。",take:o.some(v=>v.own!=null)?"点选一名玩家，再选自己的底牌公开。":"底牌已全部公开，点选一名玩家。",aim:"点选新目标，确认前保持原指向。",gear:f[r.hand[0]?.id]||r.hand[0]?.effect};return Bi(t.mode==="gear"?r.hand[0].title:t.mode==="take"?"枪牌要指向谁？":t.mode==="aim"?"改指哪一位？":Xc[t.mode]+" · 点选玩家",x[t.mode],ae("cancelMove","取消选择","secondary"),"select-agent")}if(a.phase==="brief")return s.lock?Bi("确认你的秘密身份","每人三张底牌，只有你能看到自己的完整档案。",ae("private","查看档案","primary")):Bi("等待其他人入场","你的档案已收起。",a2("已就绪"));let l=a.seats.find(f=>f.id===n);if(a.phase==="duel"){let f=a.duel,x=Vr(e,f.from),v=Vr(e,f.to),m=f.to===n?x+" 号向你开枪":f.from===n?"你"+Mo(v):ac(x,v);if(s.withdraw)return Bi(m,"结算前可撤回，枪牌会归还公池。",xn("withdraw",null,"secondary"));if(!s.pass)return Bi(m,"等待其他人表态或倒计时结束。",a2("已表态"));let g=s.gear?ae("equipment","用装备","primary"):"",u=s.vouch?"亮一张暗牌可以救下对方。每人仅能担保一次。":s.gear?"可先用「"+r.hand[0].title+"」，表态后不能再用。":"倒计时结束自动结算。全员表态可提前结算。";return Bi(m,u,xn("pass",null,"secondary")+g+(s.vouch?xn("vouch",null,"primary"):""))}if(a.phase==="disclose")return s.showFile?Bi("吐真剂 · 轮到你亮牌","自行选择一张暗牌，确认后全桌可见。",xn("showFile","选择公开的牌","primary","eye")):Bi("等待"+$n(e,a.keeperId)+"亮牌","选牌公开后，继续当前回合。");if(a.phase==="keep")return s.keep?Bi("两件装备只留一件","选好之前，其他行动暂时暂停。",ae("equipment","选择保留","primary")):Bi("等待"+Zc(e,a.keeperId)+"挑选装备","每人只能保留一件。");if(a.phase==="aim")return s.aim?Bi("要更换指向吗？","当前指向 "+$n(e,l.markId),xn("aim","更换目标")+ae("sameAim","保持指向","primary")):Bi("等待"+Zc(e,a.actorId)+"确认指向","确认后轮到下一位。");if(a.actorId!==n)return Bi($n(e,a.actorId)+" 行动中",l.markId?"你正指向 "+Vr(e,l.markId)+" 号。":s.gear?"现在可以使用「"+r.hand[0].title+"」。":"");let c=(s.inspect?xn("inspect",null,"primary"):"")+(s.draw?xn("draw"):"")+(s.take?xn("take"):"")+(s.fire?xn("fire",Mo(Vr(e,l.markId)),"danger"):""),h=ha(a,n).filter(f=>f.incoming),d=a.borrowed?"已用电击器，本回合不能开枪。":h.length?h.map(f=>f.from).join("、")+" 号正指向你。":l.markId?"你正指向 "+Vr(e,l.markId)+" 号，调查或领装备后可以改指。":a.supply?s.inspect?"调查结果仅你可见。":"":"枪牌已领完。";return Bi("轮到你行动",d,c)}function l2(e,t){if(e.phase==="duel"){let i=e.duel;return`<span>${i.passed.length} / ${e.seats.filter(r=>!r.out).length-1} 已表态</span><strong class="versus">${ac(Vr(t,i.from),Vr(t,i.to))}</strong>
      <span class="timer" data-until="${i.until}">${t.privateView?.remainingMs==null?jS(i):Math.ceil(t.privateView.remainingMs/1e3)} 秒</span>`}return e.phase==="brief"?`<span>档案确认</span><strong>${e.seats.filter(i=>i.locked).length} / ${e.seats.length}</strong><span>等待入场</span>`:`<span>${e.direction===1?"顺时针":"逆时针"} · 枪牌</span>
    <div class="pool">${Array.from({length:e.capacity},(i,r)=>`<i class="${r<e.supply?"available":""}">${fe("focus",17)}</i>`).join("")}</div>
    <span aria-label="公池剩余 ${e.supply} 枚，共 ${e.capacity} 枚">${e.supply} / ${e.capacity}</span>`}function c2(e,t,i){let r=t.seats.find(c=>c.id===e.id);if(r.out)return{out:!0,tag:"出局"};let n=(t.keeperId||t.actorId)===e.id,a=t.phase==="brief"?r.locked?"已就绪":"":t.duel?.to===e.id?"开枪目标":n?t.phase==="keep"?"选装备":t.phase==="disclose"?"选明牌":"行动中":t.nextId===e.id?"下一位":r.wounded?"受伤":"",s=ha(t,i.me),o=s.find(c=>c.from===Vr(i,e.id)),l=s.filter(c=>c.to===Vr(i,e.id));return{active:n,tag:a,mark:o?.to||0,incoming:l.map(c=>c.from),wounded:r.wounded,threatened:t.duel?.to===e.id}}function u2(e,t){let i=e.seats.find(n=>n.id===t),r={chief:"探",boss:"主",loyal:"忠",crooked:"变"};return`<span class="strips" aria-label="公开底牌">${i.face.map((n,a)=>`<i class="${n||""}" title="${Hr[a]} ${_a[n]||"未公开"}">${r[n]||Hr[a]}</i>`).join("")}</span>`}function h2(e,t){let i=ha(e,t);if(!i.length)return"";let r=i.map((n,a)=>`<span class="route-pair${a===0?" focus-route":""}${n.live?" showdown":e.duel?"":n.mine?" own":n.incoming?" incoming":""}" aria-label="${n.label}">${n.live?"<strong>开枪</strong>":""}<b>${n.from}</b><i>→</i><b>${n.to}</b></span>`).join("");return`<div class="marker-ledger" role="group" aria-label="枪牌指向">${e.duel?"":"<strong>枪牌指向</strong>"}${r}</div>`}var XS=(e,t)=>e.privateView.actions[t]||[],bf=(e,t,i,r,n,a=!1)=>ae(e,r,"slot-option"+(n?" chosen":""),a,`data-key="${t}" data-i="${i}" aria-pressed="${n}"`),ZS=(e,t,i)=>`<p class="pick-title">${t[0]?.item==="veil"?"选一张自己的普通明牌":"选一张自己的暗牌"}</p><div class="file-row">${e.privateView.files.map((r,n)=>bf("pickFile","own",n,ya(r,n,!!e.room.game.seats.find(a=>a.id===e.me).face[n]),i===n,!t.some(a=>a.own===n))).join("")}</div>`,YS={showFile:"吐真剂生效，请选择一张自己的暗牌公开。",inspect:"查验结果仅你可见，自动存进私人笔记。",draw:"如手中已有装备，抽完后必须二选一。",take:"拿枪牌后先瞄准，下次轮到你才能开枪。",fire:"其他人最多有 24 秒用装备或表态。结算前可以撤回。",vouch:"消耗本局唯一的担保机会，阻止本次开枪。",aim:"确认后本回合结束。",withdraw:"撤回后交回枪牌，本回合结束。"};function Yc(e,t){let{mode:i,player:r,slot:n,own:a}=t,s=i==="gear",o=XS(e,i).filter(E=>!E.targetId||E.targetId===r),l=e.room.players[t.recipient]?.id,c=o.find(E=>(E.slot==null||E.slot===n)&&(E.own==null||E.own===a)&&(!E.recipientId||E.recipientId===l)),h=e.room.players.flatMap((E,w)=>o.some(T=>T.recipientId===E.id)?[{i:w,n:w+1,name:E.nickname}]:[]),d=o[0]?.item==="taser"?"接手后指向谁？":"转交给谁？",f=h.length?`<p class="pick-title">${d}</p>
    <div class="recipient-row">${h.map(E=>bf("pickFile","recipient",E.i,"<b>"+E.n+"</b> <span>"+Ne(E.name)+"</span>",t.recipient===E.i)).join("")}</div>`:"",x=r&&e.room.game.seats.find(E=>E.id===r),v=o.some(E=>E.own!=null),m=o.some(E=>E.slot!=null),g=v&&["vouch","draw","take","showFile"].includes(i),u=A0(e.room.game,e.me,i,r),y=u?`<div class="proposed-target"><small>${u.caption} · 确认后生效</small><strong>${u.from} 号　→　${u.to} 号</strong><span>${Zc(e,r)}</span></div>`:x?`<div class="suspect-line">${Si(e.room.players.find(E=>E.id===r).avatar)}<span>${$n(e,r)}</span></div>`:"",p=s?e.privateView.hand[0].effect:YS[i]||"",_=s?e.privateView.hand[0].title:Xc[i],M=m?`<p class="pick-title">点选对方一张暗牌</p>
    <div class="file-row">${x.face.map((E,w)=>{let T=e.privateView.notes.find(A=>A.targetId===r&&A.slot===w),C=T?T.value:E,R=`<span class="file-chip ${C||"unknown"}"><b>${Hr[w]}</b><span>${_a[C]||"未查验"}</span>
        <small>${E?"公开":T?"你查过":"暗牌"}</small></span>`;return bf("pickFile","slot",w,R,w===n,!o.some(A=>A.slot===w))}).join("")}</div>`:"",b=g?"确认后全桌将看见"+(a==null?"你选的底牌":" "+Hr[a]+"「"+_a[e.privateView.files[a]]+"」")+"。":"";return{html:`<div class="sheet action-sheet cipher">
    <div class="minor-heading">${fe("lock",15)} 仅你可见</div>
    <h2 id="dialog-title">${_}</h2>${s&&!m&&!v&&!h.length?'<div class="confirm-gear">'+jc(e.privateView.hand[0].id)+"</div>":""}<p>${p}</p>${y}${f}${M}
    ${v?ZS(e,o,a):""}
    ${b?`<p class="alert-cost">${fe("eye",17)} <span data-cost>${b}</span></p>`:""}
    ${ae("commit",u?u.confirm:"确认"+(s?"使用":Xc[i]),i==="fire"?"danger":"primary",!c)}
    ${ae("cancelMove","取消","secondary")}</div>`,ready:c,plan:u,message:b,recipients:h,routeTitle:d}}function Fo(e,t=!1){let i=e.privateView,r=!!i.actions.keep,n=r?"二选一，未保留的装备放回牌库底。":"装备不占一次常规行动。用完即交回牌库。";return`<div class="sheet gear-sheet cipher">
    <div class="minor-heading">${fe("case",16)} 仅你可见</div>
    <h2 id="dialog-title">${r?"选择保留一件":"我的装备"}</h2>
    <p>${i.hand.length?n:"手中没有装备。轮到你时，可以选择领装备。"}</p>
    <div class="kit-list ${r?"two":""}">${i.hand.map((a,s)=>`<div class="${t&&s===i.hand.length-1?"just-drawn":""}">
      ${r?`<span class="kit-label">${s?e.room.game.received?"新收到":"新抽到":"原有"}</span>`:""}
      ${jc(a.id)}<h3>${Ne(a.title)}</h3><small>${Ne(a.when)}</small><p>${Ne(a.effect)}</p>
      ${r?ae("keep","保留"+a.title,"primary",!1,`data-id="${a.id}"`):ae("move",qS(e.room.game,e.me,i),"primary",!i.actions.gear,'data-command="gear"')}
    </div>`).join("")}</div></div>`}function d2(e,t){let r=(e.room.game.seats.find(a=>a.id===t)?.face||[]).map((a,s)=>a||e.privateView.notes.find(o=>o.targetId===t&&o.slot===s)?.value),n=sc(r);return n==="blocked"?"三张已核对 · 确认黑警阵营":n==="clear"?"三张已核对 · 未发现黑警":"线索不足，暂不能确认阵营"}function Kc(e){return`<div class="sheet cipher"><div class="minor-heading">${fe("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">查验笔记</h2>
    <p>只保留仍有效的线索。换牌、改签、重排或公开后，旧线索会移除。</p>
    ${e.privateView.notes.map((t,i,r)=>`<div class="record note-row"><div><b>${$n(e,t.targetId)}</b>
      ${r.findIndex(n=>n.targetId===t.targetId)===i?"<small>"+d2(e,t.targetId)+"</small>":""}
      <small>第 ${t.turn} 回合 · ${Hr[t.slot]} 位</small></div>
      <strong class="label-${t.value}">${_a[t.value]}</strong></div>`).join("")||"<p>还没有线索。选「调查」后，点一位玩家。</p>"}
    ${ae("close","收好笔记","secondary")}</div>`}function f2(e,t){return`<div class="sheet cipher find"><div class="minor-heading">${fe("lock",16)} 已记入私人笔记</div>
    <h2 id="dialog-title">查验结果</h2><p>${$n(e,t.targetId)} 的 ${Hr[t.slot]} 位</p>
    <div class="evidence-card slot-${t.slot}">${ya(t.value,t.slot)}<i class="scan-line" aria-hidden="true"></i></div>
    <p>${d2(e,t.targetId)}。请勿展示屏幕。</p>
    ${ae("close","收起情报","primary")}</div>`}function p2(e,t){let i=e.room.game,r=i.seats.find(a=>a.id===t),n=e.privateView.actions.inspect?.some(a=>a.targetId===t);return`<div class="sheet cipher">
    <div class="guest-object suspect">${wi(ui(e.room.players.find(a=>a.id===t).avatar).model,"spin",-.29)}</div>
    <h2 id="dialog-title">${$n(e,t)}</h2>
    <p>${r.out?"已出局":r.wounded?"首领受伤":"在场"}　·　${r.markId?"枪牌指向 "+$n(e,i.duel?.from===r.id?i.duel.to:r.markId):"没有枪牌"}</p>
    <div class="file-row">${r.face.map((a,s)=>ya(a,s,!!a)).join("")}</div>
    ${r.vouched==null?"":"<p>"+(r.vouched?"已替人担保":"尚未担保")+" · "+(r.protected?"已被担保过":"未被担保")+"</p>"}
    ${n?ae("checkSeat","调查该玩家","primary",!1,'data-id="'+t+'"'):ae("close","回到桌边","secondary")}</div>`}function m2(){return`<div class="sheet cipher">
    <div class="minor-heading">${fe("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">继续选择装备</h2>
    <p>你有两件装备待取舍。避开他人视线，再打开装备箱。</p>
    ${ae("equipment",fe("case",18)+"挑选装备","primary")}
  </div>`}var KS=(e,t)=>Ne(e.players.find(i=>i.id===t)?.nickname||"桌友"),JS=(e,t)=>t.map(i=>Ai(e,i)).join("、"),tr=(e,t,i="primary",r=!1)=>{let n={success:"sunstone",sabotage:"bloodstone",approve:"approve",reject:"reject",team:"quest",vote:"ballot"}[e];return ae(e,(n?wi(n,"icon"):"")+t,i,r)},hi=(e,t,i="",r="")=>({title:e,detail:t,buttons:i,type:r}),Mf=e=>`<div class="ack">${fe("check",17)} ${e}</div>`;function QS(e,t){let{room:i}=e,r=i.game,n=t.free?Ei.free:t.can?Ei.turn:Ai(i,r.currentSpeakerId)+" 发言",a=(t.finish?ae("endTalk",fe("people",16)+Ei.end,"secondary end-talk",!1,'title="结束全桌讨论，回到你的行动"'):"")+(t.can?tr("speak",Ei.done):t.undo?tr("undoSpeech",Ei.undo,"secondary"):"");return hi(n,t.detail,a,"discussion")}var ew=e=>tr("target","确认刺杀","danger",!e),_n=e=>e.room.players.find(t=>t.id===e.me);function tw({room:e,privateView:t,me:i},r){let n=e.game,a=o=>Ai(e,o),s=r.players;if(r.early||n.phase==="assassination")return t.canAssassinate?hi("谁是梅林？",s[0]?"已选 "+a(s[0])+" · "+Ei.again:"点选一位玩家。猜错则好人立即获胜。",(r.early?tr("cancelEarly","取消","secondary"):"")+ew(s.length),"target"):hi("刺客正在寻找梅林","等待刺杀结果，猜错则好人获胜。");switch(n.phase){case"select":return i===n.captainId?hi("选出 "+n.required+" 名远征队员",s.length?Ei.again:n.forceNext?"本次无需投票，发言后直接出发":"你是队长，也可以选自己。",tr("team","确认队伍","primary",s.length!==n.required),"team"):hi("队长正在选人",a(n.captainId)+" 要选出 "+n.required+" 名队员");case"vote":{if(t.voted)return hi("等待其他人投票","已投票 "+n.voteSubmittedCount+" / "+e.players.length,Mf(Ei.voted));let o=typeof r.approved=="boolean",l=(c,h)=>ae(c?"approve":"reject",(r.approved===c?fe("check",15):"")+h,"secondary ballot-option"+(r.approved===c?" marked":""),!1,'aria-pressed="'+(r.approved===c)+'"');return hi("同意这支队伍吗？",o?Ei.again:r.ballot==="retry"?Oc.retry:(e.settings.hiddenVote?"匿名投票":"结束后公开票型")+"，"+(Math.floor(e.players.length/2)+1)+" 票同意即通过。",l(!1,"反对")+l(!0,"同意")+ae("submitVote",Ei.vote,"primary",!o),"team-ballot")}case"vote_result":return hi(n.lastVote.approved?"提名通过":"提名未通过",`${n.lastVote.approve} 票同意 · ${n.lastVote.reject} 票反对`,"","result");case"mission":{let o=n.threshold===2?"本轮需要两张失败牌才失败。":"一张失败牌即可使任务失败。";return n.selectedIds.includes(i)?hi(t.missionSubmitted?"任务执行中":"秘密选择任务牌",o+"不公开出牌人。",t.missionSubmitted?Mf("已提交任务牌"):(t.canFailMission?tr("sabotage","失败","danger"):"")+tr("success","成功")):hi("等待任务队员","你不在队伍中。"+o)}case"mission_result":return hi(n.lastMission.success?"任务成功":"任务失败",`失败牌 ${n.lastMission.failCards} 张 · 已成功 ${n.successCount} 次`,"","result")}return hi("正在入席","等待开局")}function iw({room:e,privateView:t,me:i},r){let n=e.game;if(n.phase==="vote"){if(!t.alive)return hi("等待在场玩家投票","你已出局，本轮仅可旁观。");if(t.voted)return hi("等待其他人投票","已投票 "+n.voteSubmittedCount+" / "+n.aliveIds.length,Mf(Ei.voted));let s=r.players[0];return hi(n.ballot>1?"平票重投":"投给谁？",s?"已选 "+Ai(e,s)+" · "+Ei.again:r.ballot==="retry"?Oc.retry:n.ballot>1?"只能投给 "+n.eligibleVoteIds.filter(o=>o!==i).map(o=>e.players.findIndex(l=>l.id===o)+1).sort((o,l)=>o-l).join("、")+" 号":"点选一名在场玩家，不能投给自己。",tr("vote",n.ballot>1?Ei.revote:Ei.vote,"primary",!s),"vote")}let a=n.lastVote;return a.tied?hi("最高票并列",JS(e,a.tiedIds)+" 进入重投","","result"):{...hi(a.eliminatedAlignment==="undercover"?"抓到卧底":"未抓到卧底",KS(e,a.eliminatedId)+" 出局，继续下一轮。","","result"),finding:a.eliminatedAlignment==="undercover"?"caught":"miss"}}function rw(e,t,i){let{room:r,me:n}=e,a=r.game,s=!a,o=s?r.capacity:r.players.length,l=a&&r.settings.gameType==="cipher",c=Array.from({length:o},(h,d)=>{let[f,x]=vf(d,o,l),v=`style="left:${f}%;top:${x}%"`,m=r.players[d];if(!m)return ae("invite",'<span class="seat-face">'+(d+1)+"</span>空位","seat vacant",!1,v+' aria-label="'+(d+1)+' 号空位，邀请朋友"');let g=l?c2(m,a,e):null,u=m.id===n,y=g?.out||a?.aliveIds&&!a.aliveIds.includes(m.id),p=y&&!l?Mi[a?.eliminated?.find($=>$.playerId===m.id)?.alignment]:"",_=m.id===a?.currentSpeakerId,M=m.id===a?.captainId&&a.phase!=="assassination",b=["vote","team","target"].includes(i.type),S=b&&t.players.includes(m.id),E=l&&t.mode&&e.privateView.actions[t.mode]?.some($=>$.targetId===m.id),w=a?.selectedIds?.includes(m.id)&&a.phase!=="select"&&!t.early&&a.phase!=="assassination",T=a?.phase==="vote"&&a.ballot>1&&a.eligibleVoteIds?.includes(m.id),C=i.type==="team"&&!S&&t.players.length>=a.required,R=l?!t.mode||E:i.type==="team"||i.type==="vote"&&!u&&a.eligibleVoteIds.includes(m.id)||i.type==="target"&&!u,A=l?g.tag:s?m.isHost?"房主":m.ready?"已准备":"未准备":y?p||"已出局":M?"队长":_?"发言中":T?"候选":"",L=!s&&!l&&!b&&!R,P=l?(g.mark?" · 指向"+g.mark+"号":"")+(g.incoming?.length?" · 被"+g.incoming.join("、")+"号指向":""):"",U=d+1+"号 "+Ne(m.nickname)+P+(u?"（我）":"")+(A?" · "+A:"")+(p?" · 已出局":"")+(w?" · 队员":""),O=s&&_n(e).isHost&&m.bot,I='<i data-piece="'+ui(m.avatar).model+'"></i>',z=`<span class="seat-status">
        ${A?`<span class="seat-tag">${A}</span>`:""}
        ${S||w?'<span class="seat-mark" aria-hidden="true">'+fe(S?"check":"people",14)+"</span>":""}
        ${g?.wounded&&A!=="受伤"?'<span class="wound" aria-label="受伤">伤</span>':""}
        ${O?'<span class="remove-mark">'+fe("close",14)+"</span>":""}
      </span>
      <span class="seat-face">${I}</span>
      ${l?u2(a,m.id):""}
      <span class="seat-caption"><span class="seat-number" aria-hidden="true">${d+1}</span><b>${Ne(m.nickname)}</b>${u?"<em>我</em>":""}</span>`,V=`seat ${g?.mark?"holder":""} ${R&&b?"selectable":""} ${g?.active?"acting":""} ${g?.incoming?.length?"has-incoming":""} ${g?.threatened?"threatened":""} ${E?"eligible":""} ${S||w?"picked":""} ${y?"out":""} ${_?"speaking":""} ${u?"mine":""} ${T?"candidate":""}`;return R||O||L?ae(O?"removeBot":L?"guestInfo":"seat",z,V,C,v+` data-id="${m.id}"${b?' aria-pressed="'+S+'"':""} aria-label="${O?"移除":L?"查看棋子 ":l&&!t.mode?"查看":S?"取消选择":C?"队员已选满，":"选择"}${U}"`):`<div class="${V}" ${v} title="${U}${m.bot?" · 虚拟桌友":""}">${z}</div>`});return`<div class="scene-keys" data-board="${r.settings.gameType}" aria-label="玩家座位">${c.join("")}</div>`}function nw(e){let{room:t}=e,i=_n(e),n=(t.settings.undercoverCount===2?7:It[t.settings.gameType].min)-t.players.length,a=t.players.filter(s=>!s.ready).length;return i.isHost?hi(n>0?"还差 "+n+" 人可以开局":a?"还差 "+a+" 人准备":"全员就绪",t.settings.undercoverCount===2&&n>0?"双卧底至少需要 7 人。可以添加虚拟桌友。":t.players.some(s=>s.bot)?"点带 × 的名牌移除虚拟桌友。":t.players.length<t.capacity?"分享房间号，或添加虚拟桌友。":"",(t.players.length<t.capacity?tr("addBot",fe("plus",17)+"虚拟桌友","secondary"):"")+tr("start","开始对局","primary",n>0||!!a)):hi("等待房主开局",i.ready?"已准备。":"准备好后请点「准备」。",tr("ready",i.ready?"取消准备":"准备",i.ready?"secondary":"primary"))}function zo(e,t){if(e.room.status==="waiting")return nw(e);if(e.room.game?.phase==="vote"&&!e.privateView?.voted&&["sending","checking"].includes(t.ballot)){let r=e.room.game;return hi(Oc[t.ballot],"已投票 "+r.voteSubmittedCount+" / "+(r.aliveIds?.length||e.room.players.length),"","submitting")}let i=Is(e);return i?QS(e,i):{avalon:tw,undercover:iw,cipher:o2}[e.room.settings.gameType](e,t)}function g2(e,t,i=null){if(i)return`<section class="stage final-moment">
    ${gf(e.room.game)}<div class="board-inner"></div>
    <div class="directive reveal"><div class="instruction" aria-live="polite"><h2 class="finding ${i.finding}">${i.title}</h2>
    <p>${Ne(i.detail)} · ${Jc(e).winner}</p></div>
    <div class="actions">${ae("results",i.label,"primary")}</div></div>
  </section>`;if(e.room.status==="settled")return lw(e);let{room:r}=e,n=r.game,a=r.settings.gameType,s=!n,o=zo(e,t),l=a==="undercover"&&o.type==="submitting"&&t.ballot==="sending",c=`<div class="invite"><small>${a==="cipher"?"房间号":r.settings.speechMode==="free"?"自由发言":r.settings.speechMode==="ordered"?"依次发言":"房间号"}</small>${ae("copy",e.code+fe("copy",18),"room-code",!1,'aria-label="复制房间号 '+e.code+'"')}${r.players.length<r.capacity?ae("invite","邀请","invite-friends"):""}</div>`,h=r.players.find(v=>v.disconnected&&!v.bot&&v.id!==e.me&&(_n(e).isHost||v.isHost)),d=h?ae("replacePrompt",Ne(h.nickname)+" 已离线 · "+(s?"移出座位":"交给虚拟桌友")+fe("right",14),"absent",!1,'data-id="'+h.id+'"'):"",f=a==="cipher"&&n?.events?.at(-1),x=a==="cipher"&&n?h2(n,e.me):"";return`<section class="stage ${n?"":"waiting"} ${n?.phase==="duel"?"showdown":""} ${o.buttons&&!o.buttons.startsWith("<div")?"new-turn":""}">
    ${d}
    ${n?gf(n):c}${n?.duel?'<div class="scene-clock">'+l2(n,e)+"</div>":""}${n?.duel?'<div class="deadline-line" aria-hidden="true"></div>':""}
    <div class="board-inner">${rw(e,t,o)}</div>
    ${x||(f?`<button class="radio-log" data-act="log">${fe("history",15)} <span>${Ne(f.text)}</span> ${fe("right",14)}</button>`:"")}
    <div class="directive ${o.type==="result"?"reveal":""}">
      <div class="instruction" aria-live="polite"><h2${o.finding?' class="finding '+o.finding+'"':""}>${o.title}</h2>${t.early?"":e2(r,o.type==="team"?t.players:null)}<p>${o.detail}</p></div>
      <div class="actions">${o.buttons||'<div class="pending'+(l?" primary":"")+'"><i></i><i></i><i></i></div>'}</div>
    </div>
  </section>`}function v2(e,t){let i=e.room.settings.gameType,r=It[i],n=(a,s,o)=>ae(a,fe(s,18)+"<span>"+o+"</span>","tool labeled",!1,'aria-label="'+o+'" title="'+o+'"');return`<div class="parlor scene-room ${i}">
    <div class="world-stage" aria-hidden="true"></div>
    <header class="table-bar"><div>${va("exit","back","离开房间")}<h1>${r.name}</h1>
      <span class="table-id">${ae("copy",fe("ticket",17)+e.code,"inline",!1,'title="复制房间号"')}</span></div>
      <nav>${ae("camera",fe("cube",18),"tool scene-camera",!1,'aria-label="固定视角" title="固定视角" aria-pressed="false"')}${Nc(t)}${i==="cipher"&&e.room.status==="playing"?n("notes","dossier","查验笔记"):""}${n("rules","book","玩法说明")}${n("log","history","本局记录")}${ae("discussion",fe("chat"),"tool mobile-chat",!1,'aria-label="查看聊天"')}</nav>
    </header>
    <main class="table-layout">
      <div class="play-surface"><div class="scenery" aria-hidden="true"></div><div id="game-area"></div></div>
      <aside class="sidebar">
        <div id="personal"></div>
        <button class="chat-shade" data-act="dismiss-chat" tabindex="-1" aria-label="回到牌桌"></button>
        <section class="conversation" aria-label="同桌聊天" tabindex="-1"><header><strong>${fe("chat",18)} 同桌聊天</strong><small id="roster"></small>${va("dismiss-chat","close","收起聊天")}</header>
          <button class="chat-context" type="button" data-act="dismiss-chat" hidden></button>
          <div id="messages" tabindex="0" role="log" aria-label="桌友消息"></div>
          <form id="talk"><input name="message" maxlength="100" placeholder="说点什么…" autocomplete="off" aria-label="聊天消息">
          <button aria-label="发送消息">${fe("send",18)}</button></form>
        </section>
        <button class="chat-preview" data-act="discussion"></button>
      </aside>
    </main>
  </div>`}function aw(e,t){let i=e.room.players.find(r=>r.id===t.playerId);return i?`<div class="message">${Si(i.avatar)}<div><small><em>${e.room.players.indexOf(i)+1}</em> ${Ne(i.nickname)}${i.id===e.me?" · 我":i.bot?" · 虚拟桌友":""}</small><p>${Ne(t.text)}</p></div></div>`:""}function x2(e,t,i,r){let{messages:n,room:{players:a}}=e,s=n.at(-1),o=s?.id||0,l=s?a.map(x=>x.id+(x.bot?"*":"")).join("/"):"";if(t.lastMessage===o&&t.roster===l)return;let c=o>(t.lastMessage||0),h=t.scrollHeight-t.scrollTop-t.clientHeight<65,d=t.scrollTop;t.innerHTML=s?n.map(x=>aw(e,x)).join(""):'<div class="silence">'+fe("chat",30)+"<p>这里还很安静</p><small>消息仅本桌可见。</small></div>",t.scrollTop=h||c&&s.playerId===e.me?t.scrollHeight:d;let f=a.find(x=>x.id===s?.playerId);i.innerHTML=fe("chat",17)+"<span>"+(f?a.indexOf(f)+1+" 号 "+Ne(f.nickname)+"　"+Ne(s.text):"同桌聊天")+"</span>"+fe("right",16),t.lastMessage!==o&&i.classList.toggle("unread",c&&s.playerId!==e.me&&!r),t.lastMessage=o,t.roster=l}function Jc(e){let t=e.room.game,i=t.gameType==="avalon"?t.missionResults.map(r=>r.success?"win":"loss"):[];return{winner:Mi[t.winner]+"胜利",trace:i,score:t.gameType==="avalon"?`任务 ${t.successCount} 成 ${t.failCount} 败`:t.gameType==="cipher"?`共 ${t.turn} 回合`:`共 ${t.round} 轮`}}function sw(e){return e.wordReveal?(e.lastVote?.eliminatedAlignment==="undercover"?"抓到卧底 · ":e.lastVote?.eliminatedAlignment==="civilian"?"未抓到卧底 · ":"")+"平民词「"+e.wordReveal.civilianWord+"」　卧底词「"+e.wordReveal.undercoverWord+"」":e.gameType!=="avalon"?e.winReason:e.failCount>=3?"三次远征失败，邪恶阵营获胜。":e.assassinationEarly?e.winner==="evil"?"刺客提前认出梅林，邪恶阵营获胜。":"刺客提前出手猜错了人，好人阵营获胜。":e.successCount>=3?e.winner==="evil"?"三次远征成功，刺客最终认出梅林，邪恶阵营翻盘。":"三次远征成功，刺客没能认出梅林。":e.winReason}function ow(e){if(!_n(e).isHost)return"<small>等待房主开始下一局</small>";let t=e.room.players.length,i=e.room.settings.gameType,r=Object.entries(It).filter(([s])=>s!==i).map(([,s])=>s);if(r.some(s=>t>=s.min&&t<=s.max))return ae("switch",fe("shuffle",16)+"换个游戏","inline");let n=Math.min(...r.map(s=>s.min)),a=Math.max(...r.map(s=>s.max));return'<small class="switch-limit">'+(t<n?"其他游戏至少需要 "+n+" 人。":"其他游戏最多支持 "+a+" 人。")+"可返回大厅调整人数。</small>"}function lw(e){let t=e.room.game,{winner:i,score:r}=Jc(e),n=t.roleReveals.find(o=>o.playerId===e.me),a=n?(n.alignment===t.winner?"你赢了":"本局落败")+" · "+(n.role||Mi[n.alignment]):"",s=sw(t);return`<section class="finish">
    <div class="laurels">
      <div class="verdict"><span class="genre">${r}</span><h2>${i}</h2><span class="personal">${Ne(a)}</span></div>
    </div>
    <div class="epilogue"><p>${Ne(s)}</p></div>
    ${Gc(t)}
    <small class="cast-tip">${t.gameType==="undercover"?"点玩家":"点角色"}查看回顾 ${fe("right",14)}</small>
    <div class="cast" data-total="${t.roleReveals.length}">${t.roleReveals.map((o,l)=>{let c=e.room.players.find(f=>f.id===o.playerId),h=o.alignment===t.winner?'<i class="medal" aria-label="获胜">'+fe("crown",14)+"</i>":"",d=c.id===e.me?"我":Ne(c.nickname);return ae("curtain",n2(t.gameType,o,l,c.avatar)+h+"<b>"+d+"</b><small>"+Ne(o.role||Mi[o.alignment])+"</small>","cast-seat "+(o.alignment===t.winner?"won":"")+(c.id===e.me?" human":""),!1,`data-i="${l}" style="--rank:${l}" aria-label="查看${l+1}号 ${Ne(c.nickname)} ${Ne(o.role||Mi[o.alignment])} ${h?"获胜 ":""}的个人回顾"`)}).join("")}</div>
    <div class="actions">${tr("home","返回大厅","secondary")}${_n(e).isHost?tr("rematch",fe("replay",17)+"再来一局"):""}</div>
    ${ow(e)}
  </section>`}function _2(e,t){let i=e.room.game,r=e.room.players.findIndex(o=>o.id===t);if(r<0||!i||e.room.status!=="playing")return"";let n=e.room.players[r],a=[];if(e.room.settings.gameType==="avalon")i.captainId===t&&a.push("本轮队长"),i.selectedIds?.includes(t)&&a.push("本轮队员");else if(i.currentSpeakerId===t&&a.push("发言中"),i.aliveIds&&!i.aliveIds.includes(t)){let o=i.eliminated?.find(l=>l.playerId===t);a.push(o?"第 "+o.round+" 轮出局 · "+Mi[o.alignment]:"已出局")}a.length||a.push("在场");let s=e.messages.filter(o=>o.playerId===t).at(-1);return`<div class="sheet public-guest ${e.room.settings.gameType}">
    <div class="minor-heading">${fe("people",15)} 公开棋子 · ${r+1} 号</div>
    <div class="guest-object">${wi(ui(n.avatar).model,"spin",-.33)}</div>
    <h2 id="dialog-title">${Ne(n.nickname)}</h2>
    <p>${a.join(" · ")}${n.bot?" · 虚拟桌友":""}</p>
    ${s?`<blockquote>“${Ne(s.text)}”</blockquote>`:""}
    ${ae("close","回到桌面","secondary")}</div>`}var pt,Ps=!0,yn="lobby",ba,y2=!1,M2={lobby:[293.66,440,587.33],avalon:[196,293.66,392,493.88,587.33],undercover:[220,329.63,440,523.25,659.26],cipher:[164.81,246.94,329.63,392,493.88]},b2={select:[1,2],open:[0,1,2],phase:[1,3],duel:[2,0,2,0],done:[0,1,2,3,4],send:[3],cancel:[2,0],crest:[1,3,4],dim:[1,0],rescue:[4,2,3]};function bn(e,t,i,r,n,a="sine",s=.009){let o=pt.createOscillator(),l=pt.createGain();o.type=a,o.frequency.setValueAtTime(e,t),l.gain.setValueAtTime(1e-5,t),l.gain.exponentialRampToValueAtTime(r,t+s),l.gain.exponentialRampToValueAtTime(1e-5,t+i),o.connect(l).connect(n),o.start(t),o.stop(t+i+.05)}var Qc;function cw(e){if(!pt||!["open","select","duel","done","rescue","crest","dim"].includes(e))return;if(!Qc){Qc=pt.createBuffer(1,Math.ceil(pt.sampleRate*.32),pt.sampleRate);let o=Qc.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1}let t=e==="open",i=pt.createBufferSource(),r=pt.createBiquadFilter(),n=pt.createGain(),a=pt.currentTime;i.buffer=Qc,r.type="bandpass",r.Q.value=.84,r.frequency.setValueAtTime(t?730:1680,a),r.frequency.exponentialRampToValueAtTime(t?4200:320,a+(t?.14:.06)),n.gain.setValueAtTime(1e-4,a),n.gain.exponentialRampToValueAtTime(t?.035:.018,a+(t?.055:.006)),n.gain.exponentialRampToValueAtTime(1e-4,a+(t?.25:.115)),i.connect(r).connect(n).connect(pt.destination),i.start(a),i.stop(a+.31);let s=e==="dim"?.79:e==="duel"?.65:1;bn(340*s,a+.025,.12,.014,pt.destination,"triangle",.002),bn(207*s,a+.05,.16,.019,pt.destination,"sine",.002)}function Sf(){if(!ba)return;let{bus:e,room:t,loop:i,clock:r}=ba;ba=null,clearInterval(r);let n=pt.currentTime;e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(1e-5,n,.055),t.stop(n+.24),i.stop(n+.24),setTimeout(()=>e.disconnect(),500)}function uw(){if(!pt||Ps||document.hidden||ba||yn==="lobby")return;let e=pt.createGain(),t=pt.currentTime;e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(.6,t+1),e.connect(pt.destination);let i=M2[yn],r=pt.createBuffer(1,2*pt.sampleRate,pt.sampleRate),n=r.getChannelData(0),a=0;for(let d=0;d<n.length;d++)a=.985*a+.015*(Math.random()*2-1),n[d]=(yn==="cipher"?a+.13*(Math.random()-.5):a)*.085;let s=pt.createBufferSource();s.buffer=r,s.loop=!0,s.connect(e),s.start();let o=pt.createOscillator(),l=pt.createGain();o.frequency.value=i[0]/2,l.gain.value=.011,o.connect(l).connect(e),o.start();let c=0;function h(){let d=pt.currentTime,f=i[[0,1,3,1,2,4][c++%6]];bn(f,d,5,.013,e,"sine",1),bn(f*1.5,d+.18,4,.008,e,"sine",.6),yn==="undercover"&&bn(f*2,d+1.1,2.8,.009,e,"sine",.18)}h(),ba={room:s,loop:o,bus:e,clock:setInterval(h,4800)}}function eu(){if(!(Ps||document.hidden))try{if(!pt&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;pt||=new AudioContext,pt.state==="suspended"&&pt.resume().catch(()=>{}),uw()}catch{}}function wf(e){Ps=!e,y2||(y2=!0,document.addEventListener("visibilitychange",()=>{document.hidden?(Sf(),pt?.suspend().catch(()=>{})):pt&&eu()}),document.addEventListener("pointerdown",()=>{(!pt||pt.state==="suspended")&&eu()},{passive:!0})),Ps&&(Sf(),pt?.suspend().catch(()=>{}))}function Oo(e){yn!==e&&Sf(),yn=e,document.body.dataset.world=e,pt&&eu()}function S2(){if(!pt||Ps||document.hidden||yn!=="cipher"||!ba)return;let e=pt.currentTime;for(let t of[48,63,81,104])bn(t,e+Math.random()*.09,1.46,.043,ba.bus,"sine",.09)}function zt(e="select"){if(Ps||document.hidden||(eu(),!pt))return;let t=M2[yn],i=pt.currentTime;if(e==="step"||e==="land"){let r=e==="step";bn(t[r?0:2]*1.2,i,r?.18:.32,r?.03:.015,pt.destination,"sine");return}cw(e);for(let[r,n]of(b2[e]||b2.select).entries()){let a=t[n%t.length]*(e==="duel"?.5:1.4),s=i+r*(e==="done"?.105:.063);bn(a,s,.58,.035,pt.destination,yn==="avalon"?"triangle":"sine"),bn(a*2,s,.23,.006,pt.destination)}}function w2(e){let t=e.getContext("2d"),i=matchMedia("(prefers-reduced-motion: reduce)"),r=Ac(),n,a=[],s=0,o=0;function l(){e.width=innerWidth,e.height=innerHeight,n=Array.from({length:Math.min(80,Math.ceil(innerWidth/17))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,t:Math.random()*8,v:Math.random()+.3})),d()}function c(f){if(s=0,document.hidden||i.matches||(s=requestAnimationFrame(c),o&&f-o<(a.length?24:40)))return;let x=Math.min(o?(f-o)/1e3:.016,.12),v=r.advance(f);o=f,t.clearRect(0,0,innerWidth,innerHeight);let m=document.body.dataset.world,g=m==="cipher";t.fillStyle=m==="undercover"?"#93ffef":m==="avalon"?"#ffbb55":"#ffda87";for(let u of n){if(g){if(u.y+=x*200*u.v,u.y>innerHeight&&(u.y-=innerHeight),u.y>=.54*innerHeight)continue;t.globalAlpha=(.07+.05*u.v)*Er(Math.min(u.y,.54*innerHeight-u.y),30),t.fillRect(u.x,u.y,.8,8*u.v);continue}u.y-=x*u.v*(m==="avalon"?15:8),u.x+=x*Math.sin(v*6e-4+u.t)*7,u.y<0&&(u.y+=innerHeight),t.globalAlpha=(.21+.18*Math.sin(u.t+v*.001*u.v))*Er(Math.min(u.y,innerHeight-u.y),27),t.fillRect(u.x,u.y,1.3*u.v,(m==="avalon"?2.2:1.3)*u.v)}a=a.filter(u=>u.life>0);for(let u of a)u.x+=u.vx*x,u.y+=u.vy*x,u.vy+=250*x,u.life-=x,t.globalAlpha=Math.max(0,u.life),t.fillStyle=u.color,t.fillRect(u.x,u.y,u.r,u.r)}function h(){document.hidden||i.matches||s||(s=requestAnimationFrame(c))}function d(){cancelAnimationFrame(s),s=o=0,r.pause(),a=[],t.clearRect(0,0,innerWidth,innerHeight),h()}return document.addEventListener("pointerdown",h,{passive:!0}),document.addEventListener("keydown",h),window.addEventListener("focus",h),window.addEventListener("resize",l),document.addEventListener("visibilitychange",d),i.addEventListener?.("change",d),l(),(f,x,v=16)=>{if(!(document.hidden||i.matches)){h(),a.length>144&&(a=a.slice(-144));for(let m=0;m<v;m++){let g=Math.random()*2*Math.PI,u=(30+Math.random()*110)*(v>30?2:1);a.push({x:f,y:x,vx:Math.cos(g)*u,vy:Math.sin(g)*u-80,life:.5+Math.random()*.45,r:1+Math.random()*2.5,color:["#ffe7a6","#d7f4dc","#eba759"][m%3]})}}}}var Tf=[["勒索信","Blackmail","换牌","选自己以外的两名在场玩家，各取一张底牌对调，保留原有的明暗状态。重新判断阵营，集齐两张首领牌者立即独赢。"],["咖啡","Coffee","顺序","在别人的回合使用。该回合结束后由你接手，再从你这里按当前方向继续。"],["除颤器","Defibrillator","救援","让已经出局的普通角色重返桌面。首领出局时对局已结束。"],["证物袋","Evidence Bag","转交","选一张别人手中的装备，交给另一位桌友，不能交给自己。超出上限时由接收人先弃到上限，不能先用一张来免弃。"],["闪光弹","Flashbang","洗牌","选一位玩家，由这位玩家混排自己的三张底牌并重新摆放。旧位置的查验笔记不再可靠。"],["警犬组","K-9 Unit","枪牌","让一个持有枪牌的席位交回该标记。"],["金属探测器","Metal Detector","调查","按顺序分别调查每个持有枪牌的席位，各查一张暗牌。"],["栽赃证据","Planted Evidence","变节","指定一人，也可以选自己。此人所有普通底牌的阵营反向解读，持续至终局，首领牌不变。"],["测谎仪","Polygraph","调查","你先逐张私查对方的全部暗牌，然后对方同样查看你的全部暗牌。"],["审查报告","Report Audit","公开","每个还有暗牌的玩家各自选一张公开。此牌见于第一、二版。"],["禁制令","Restraining Order","开枪","有人开枪时使用。持枪者必须改指另一名合法目标，并继续执行开枪行动。只剩两人时无法改指。"],["烟雾弹","Smoke Grenade","顺序","反转之后的轮转方向。"],["监控摄像机","Surveillance Camera","调查","有人完成调查时立即使用，公开刚被查过的那张底牌。"],["电击器","Taser","枪牌","限自己回合且没有枪牌时。把别人的枪牌移到自己面前，本回合不能开枪。"],["吐真剂","Truth Serum","公开","指定一位玩家，由那位玩家自己选一张暗牌公开。"],["窃听器","Wiretap","调查","选两名不同玩家，各自查验一张暗牌，结果只有你知道。"]],E2=[["逸马 · 2016 中文玩法","https://gameurlife.pixnet.net/blog/posts/10326772276"],["2Plus · 中文版配件","https://2plus.com.tw/product/q096-good-cop-bad-cop/"],["发行方 · 逐牌检索","https://pullthepingames.com/CardSearch?Game=GoodCopBadCop"],["设计者 · 版本差异","https://forum.boardgamearena.com/viewtopic.php?p=145544"]];function A2(e){return"https://pullthepingames.com/CardSearch/ComponentDetails?id=GoodCopBadCop_"+e.replace(/[^A-Za-z0-9]/g,"")}var Ef={"Report Audit":"第三、四版基础套牌没有这张装备。","Surveillance Camera":"第四版变为持续回查。这里按早期版本，只公开这一次调查的牌。","Truth Serum":"第四版改为由出牌者挑选具体牌位。早期版由被指定的玩家选牌。"},hw=["勒索 交換 換牌","咖啡 順序 插隊","心臟除顫器 心脏除颤器 復活 复活","證物袋 移交 轉交","閃光彈 混洗","警犬 警犬隊 警犬組 收槍","金屬探測器 調查","栽贓證據 倒戈 變節","測謊儀 調查","審查報告 審核報告 公開","禁制令 轉向","煙霧彈 反轉 換方向","監視器 監控攝像機 监视器 監控鏡頭 攝影機 监控摄像头 調查 公開","電擊器 電擊槍 轉移","吐真劑 自白劑 自白剂 公開","竊聽器 調查"],T2=e=>e.normalize("NFKC").toLowerCase().replace(/[\s·-]/g,"");function C2(e){let t=T2(e);return Tf.filter((i,r)=>T2([...i,hw[r]].join(" ")).includes(t))}function Af(e){return{turn:1,actor:0,direction:1,coffee:null,count:e,players:Array.from({length:e},(t,i)=>({name:i+1+" 号",status:"active",to:null,up:[!1,!1,!1]}))}}var tu=e=>Math.ceil(e.count/2)-e.players.filter(t=>t.to!==null).length,ir=e=>e?.status!=="out";function L2(e,t,i,r){let n=JSON.parse(JSON.stringify(e)),a=n.players[i];if(!a)return e;let s=Number(r);switch(t){case"name":if(!String(r).trim())return e;a.name=Array.from(String(r).trim()).slice(0,10).join("");break;case"face":if(![0,1,2].includes(s))return e;a.up[s]=!a.up[s];break;case"to":if(s===-1)a.to=null;else if(ir(a)&&n.players[s]&&ir(n.players[s])&&s!==i&&(tu(n)>0||a.to!==null))a.to=s;else return e;break;case"state":if(!["out","hurt","active"].includes(r))return e;a.status=r,ir(a)&&!ir(n.players[n.actor])&&(n.actor=i),ir(a)||(n.coffee===i&&(n.coffee=null),a.to=null,n.players.forEach(o=>{o.to===i&&(o.to=null)}),n.actor===i&&(n.actor=R2(n),n.coffee=null));break;case"reverse":n.direction*=-1;break;case"coffee":if(!ir(a)||i===n.actor)return e;n.coffee=n.coffee===i?null:i;break;case"give":if(!ir(a))return e;n.actor=i,n.coffee=null;break;case"next":n.actor=R2(n),n.coffee=null,n.turn++;break;default:return e}return n}function R2(e){if(e.coffee!=null&&ir(e.players[e.coffee]))return e.coffee;for(let t=1;t<=e.count;t++){let i=(e.actor+e.direction*t+e.count)%e.count;if(ir(e.players[i]))return i}return e.actor}function Cf(e,t){let i=e.players[e.actor];return`<div class="parlor cipher manual">
    <header class="table-bar"><div>${va("exitManual","back","返回开桌")}<h1>无间风云</h1><span class="physical-tag">实体桌</span></div>
      <nav>${ae("library",fe("book",17)+"装备速查","inline")}</nav></header>
    <main class="surface-cloth">
      <div class="manual-info"><strong>第 ${e.turn} 回合</strong><span>枪牌余 ${tu(e)} / ${Math.ceil(e.count/2)}</span>
        ${ae("pf-reverse",fe("replay",16)+(e.direction===1?"顺时针":"逆时针"),"inline")}</div>
      <h2>${ir(i)?"轮到 "+Ne(i.name):"等待调整座位"}</h2>
      <p>${e.coffee!=null?"咖啡 · 下一位 "+Ne(e.players[e.coffee].name):"用实体牌发牌，点座位记录公开信息。"}</p>
      <div class="manual-cast">${e.players.map((r,n)=>ae("pf-edit",`
        <span class="manual-avatar">${wi("guest"+n,"seat",-.15,r.status==="out"?"quiet":e.actor===n?"signal":"idle")}${r.name===n+1+" 号"?"":"<i>"+(n+1)+"</i>"}</span><b>${Ne(r.name)}</b><span class="strips">${r.up.map((a,s)=>`<i class="${a?"open":""}">${a?"明":"ABC"[s]}</i>`).join("")}</span>
        <small>${r.status==="out"?"出局":r.status==="hurt"?"受伤":"在场"}${r.to!==null?" · → "+(r.to+1)+" 号":""}</small>`,"manual-seat "+(n===e.actor?"current ":"")+(r.status==="out"?"out":""),!1,`data-i="${n}"`)).join("")}
      </div>
      <div class="actions">${ae("pf-undo",fe("back",16)+"撤销","secondary",!t)}
        ${ae("pf-next","下一位"+fe("arrow",17),"primary",!e.players.some(ir))}</div>
      ${ae("pf-reset","重新摆桌","inline")}
    </main></div>`}function Rf(e,t){let i=e.players[t];return`<div class="sheet cipher">
    <div class="minor-heading">实体桌 · ${t+1} 号位</div><h2 id="dialog-title">公开标记</h2>
    <form id="seat-name"><input class="field" name="nickname" value="${Ne(i.name)}" maxlength="10" aria-label="席位称呼" required><button type="submit" class="secondary">改名</button></form>
    <p class="row-title">状态</p><div class="manual-row">${["在场","受伤","出局"].map((r,n)=>{let a=["active","hurt","out"][n];return ae("pf-state",r,i.status===a?"chosen":"",!1,`data-value="${a}" aria-pressed="${i.status===a}"`)}).join("")}</div>
    <p class="row-title">已公开的底牌</p><div class="manual-row">${i.up.map((r,n)=>ae("pf-face","ABC"[n]+(r?" · 明":" · 暗"),r?"chosen":"",!1,`data-value="${n}" aria-pressed="${r}"`)).join("")}</div>
    ${ir(i)?`<p class="row-title">枪牌指向 · 剩余 ${tu(e)}</p><div class="manual-row">${e.players.map((r,n)=>n===t||!ir(r)?"":ae("pf-to",Ne(r.name),i.to===n?"chosen":"",i.to===null&&!tu(e),`data-value="${n}" aria-pressed="${i.to===n}"`)).join("")}${i.to!=null?ae("pf-to","归还","",!1,'data-value="-1"'):""}</div>
    ${e.actor!==t?ae("pf-coffee",e.coffee===t?"取消咖啡标记":"咖啡 · 下回合接手","secondary"):""}
    ${ae("pf-give","设为当前行动者","secondary",e.actor===t)}`:""}
    ${ae("close","完成","primary")}</div>`}function I2(){return`<div class="sheet library cipher">
    <div class="minor-heading">Good Cop Bad Cop · 实体桌参考</div>
    <h2 id="dialog-title">装备速查</h2>
    <p>早期基础版 16 张，按手中卡面和人数标识使用。雾港联机也有 16 种，牌表和时机不同。</p>
    <div class="catalog-filter"><input id="find-item" class="field" type="search" placeholder="搜牌名、用途或效果" autocomplete="off" aria-label="搜索实体装备">
    <div class="lookup-meta"><span>点牌名看用法</span><output id="match-count" for="find-item">16 / 16</output></div></div>
    <div class="equipment-index">${Tf.map(([e,t,i,r])=>`
      <details data-item="${Ne(t)}"><summary><strong>${e}</strong><small>${t}</small><span>${i}</span>${fe("down",15)}</summary>
        <p>${r}</p>
        ${Ef[t]?'<p class="edition-note">'+Ef[t]+"</p>":""}
        <a class="issuer" href="${A2(t)}" target="_blank" rel="noreferrer noopener">查阅发行方说明 ${fe("right",14)}</a></details>`).join("")}
      <p class="no-hits" hidden>基础清单未找到匹配项，请核对版本或尝试英文名。</p>
    </div>
    <footer>资料来源 ${E2.map(([e,t])=>`<a href="${t}" target="_blank" rel="noreferrer noopener">${e}</a>`).join("")}</footer></div>`}function P2({canOpen:e,reveal:t,conceal:i,target:r=document,windowTarget:n=window}){let a=null,s=null,o=l=>{if(!a||l?.pointerId!=null&&a.pointer!==l.pointerId)return;let c=a;a=null,clearTimeout(c.delay),c.button.classList.remove("peeking"),c.open&&(s=c.button,i())};r.addEventListener("pointerdown",l=>{if(s=null,a){o();return}let c=l.target.closest("button.private-action");if(!c||!l.isPrimary||l.button!==0||c.disabled)return;let h=e();if(!h)return;let d={button:c,deal:h,pointer:l.pointerId,x:l.clientX,y:l.clientY,open:!1};a=d,c.classList.add("peeking"),d.delay=setTimeout(()=>{if(a!==d||!c.isConnected||e()!==h)return o();d.open=!0,t()},420)},!0),r.addEventListener("pointermove",l=>{a?.pointer===l.pointerId&&!a.open&&Math.hypot(l.clientX-a.x,l.clientY-a.y)>9&&o()},{capture:!0,passive:!0});for(let l of["pointerup","pointercancel"])r.addEventListener(l,o,!0);return r.addEventListener("visibilitychange",()=>{r.hidden&&o()}),n.addEventListener("pagehide",()=>o()),n.addEventListener("blur",()=>o()),r.documentElement.addEventListener("pointerleave",o),r.addEventListener("contextmenu",l=>{(a||l.target.closest("button.private-action"))&&l.preventDefault()}),r.addEventListener("click",l=>{s&&l.detail!==0&&(l.preventDefault(),l.stopImmediatePropagation()),s=null},!0),o}function D2({hide:e,hasDraft:t=()=>!1,timeout:i=3e4,target:r=document,win:n=window,channelFactory:a=s=>new BroadcastChannel(s)}){let s,o=!1,l=0,c=0,h=()=>{!o&&!t()||(d(),e())};function d(){o=!1,clearTimeout(l),l=0}function f(){clearTimeout(l),o&&(l=setTimeout(h,i))}function x(){if(r.hidden)return;let m=Date.now();if(!(m-c<280)){c=m;try{s?.postMessage("focus")}catch{}}}function v(){if(!s){try{s=a("roundtable-cover"),s.onmessage=m=>{m.data==="focus"&&h()}}catch{}x()}}return r.addEventListener("visibilitychange",()=>{r.hidden?h():x()}),r.addEventListener("pointerdown",()=>{f(),x()},{capture:!0,passive:!0}),r.addEventListener("keydown",()=>{f(),x()},!0),r.addEventListener("scroll",f,{capture:!0,passive:!0}),n.addEventListener("blur",h),n.addEventListener("focus",x),n.addEventListener("pagehide",()=>{h(),s?.close(),s=null}),n.addEventListener("pageshow",v),v(),{arm(){o||(o=!0,r.hidden?h():f())},disarm:d}}var dw=["任务卷轴","成功水晶","失败水晶","同意票","反对票","指向标记","装备箱","王冠","票箱","发言灯"],fw=["卷轴上的数字是这一轮需要的远征人数。","远征成功，桌上留下一枚青色水晶。","远征失败，桌上留下一枚红色水晶。","支持队长提出的队伍。同意票过半才通过。","不同意队伍时投出。票数平分也不会通过。","只记录公开指向。还没有提交的目标不会被别人看见。","雾港中每人保留一件装备。","终局揭晓胜负，点击任何角色可看个人回顾。","在卧底局中选出怀疑的对象，最高票并列则重投。","轮到你时，给出一句不直接说出词语的描述。"],Ds=[{label:"棋子",theme:"avalon",items:Sr.map((e,t)=>["guest"+t,e,"棋子跟随头像，不透露你的身份。"])},{label:"王庭",theme:"avalon",items:Object.values(or).map(e=>[e.key,e.name,e.goal])},{label:"面具",theme:"undercover",items:ua.map(([e],t)=>["mask"+t,e+"面具","三款游戏通用的玩家外观，与身份无关。"])},{label:"雾港",theme:"cipher",items:[["chief","探长","忠警首领。找出主谋，争取同伴信任。"],["boss","主谋","黑警首领。隐藏身份，找出探长。"],["officer","忠警","查出主谋，保护探长。"],["insider","黑警","保护主谋，让探长出局。"],["double","双面人","同时持有两张首领牌的玩家独自获胜。"]]},{label:"装备",theme:"cipher",items:Ts.map(({id:e,title:t,when:i,effect:r})=>[e,t,i+" · "+r])},{label:"任务",theme:"avalon",items:ko.map((e,t)=>[e,dw[t],fw[t]])}];function pw(e,t,i,r){let n=or[i];if(n)return{caption:n.signature,art:`<div class="folio-painting">${xf(n,r+"原画")}</div>
      <div class="binding">${_f(n)}</div>`};if(e===0||e===2){let a=e===0?Si(t):r2(t);return{caption:e===0?h0[t]:ua[t][1],art:`<div class="folio-plate" role="img" aria-label="${r}原画">${a}</div>
        <div class="binding">${fe("star",21)}</div>`}}return null}function U2(e,t,i,r,n=!0){let a=Ds[e],s=a.items,[o,l,c]=s[t],h=ds(e,t),d=or[o],f=pw(e,t,o,l),x=!!f&&n,v=!!f||e===3,m=(g,u,y,p)=>ae("pickModel",y,p,!1,'data-i="'+g+'" aria-label="'+u+'"');return`<div class="collection chapter-${e} ${a.theme} ${v?"royal-archive":""} ${x?"compare":""}" data-token="${o}">
    <div class="cab-title">${fe("pawn",20)}模型馆 <small>${Ds.reduce((g,u)=>g+u.items.length,0)} 件</small></div>
    <div class="cab-sections">${Ds.map(({label:g},u)=>ae("section",g,"",!1,'data-i="'+u+'" aria-pressed="'+(u===e)+'"')).join("")}</div>
    ${f?`<div class="pair-mode">
      ${ae("compare","立体与原画","",!1,'data-i="1" aria-pressed="'+x+'"')}
      ${ae("compare","只看棋子","",!1,'data-i="0" aria-pressed="'+!x+'"')}</div>`:""}
    <div class="turntable">
      ${m((t+s.length-1)%s.length,"上一件",fe("back",18),"tool prev")}
      <div class="orb"></div>
      ${x?f.art:""}
      <div class="folio-figure">${wi(o,"spin")}</div>
      ${m((t+1)%s.length,"下一件",fe("arrow",18),"tool next")}
    </div>
    <div class="cab-heading" aria-live="polite" aria-atomic="true">${d?`<span class="royal-team ${d.side}">${d.side==="good"?"好人":"邪恶"}</span>`:""}<h2 id="dialog-title">${l}</h2><small>${t+1} / ${s.length}</small></div>
    <p>${f?`<strong>${f.caption}</strong> <span>${c}</span>`:c}</p>
    <div class="cab-controls">
      ${r?"":ae("spinPiece",fe("pivot",18)+"<span>自动旋转</span>","inline",!1,'aria-pressed="false"')}
      ${ae("homePiece",fe("replay",17)+"回正","inline")}
      ${h>=0?ae("adopt",h===i?"已选用":"选作头像和棋子","inline adopt",h===i,'data-i="'+h+'"'):""}
    </div>
    <div class="drawers" aria-label="选择模型">${s.map(([g,u],y)=>ae("pickModel",'<img src="./art/pieces/'+g+'.webp" alt="">'+(v?"<span>"+(e===2?ua[y][0]:u)+"</span>":""),"model-chip",!1,'aria-label="'+u+'" title="'+u+'" data-i="'+y+'" aria-pressed="'+(y===t)+'"')).join("")}</div>
    <small class="cab-help">${x?"左侧原画 · 右侧可拖动旋转":"拖动模型旋转 · 左右切换"}</small>
  </div>`}function k2(e,t,i){let r=e?.game,n=r?.roleReveals?.[i];if(e?.status!=="settled"||!n)return"";let a=n.playerId,s=e.players.find(_=>_.id===a),o=e.settings.gameType,l=n.role||Mi[n.alignment],c=r.winner===n.alignment,h=[],d="";if(o==="avalon"){let _=r.voteResults.filter(S=>S.teamIds.includes(a)),M=_.filter(S=>S.approved).length;r.voteResults.length&&h.push(_.length?"曾在 "+_.length+" 次提名中入选，其中 "+M+" 次通过。":"这局没有入选过参与投票的队伍。");let b=r.voteResults.flatMap(S=>S.choices||[]).filter(S=>S.playerId===a);b.length?h.push("公开投票中，同意 "+b.filter(S=>S.approved).length+" 次，反对 "+b.filter(S=>!S.approved).length+" 次。"):r.voteResults.length&&h.push("本局采用隐藏投票，只公布总票数。"),r.voteResults.length||h.push("本局在首次投票前结束。")}else if(o==="undercover"){let _=n.alignment==="undercover"?r.wordReveal.undercoverWord:r.wordReveal.civilianWord,M=r.eliminated.find(S=>S.playerId===a),b=r.voteResults.reduce((S,E)=>S+(E.tally.find(w=>w.playerId===a)?.count||0),0);h.push("暗号「"+_+"」 · "+(M?"第 "+M.round+" 轮出局":"留在了最后")+"。"),h.push("全局收到 "+b+" 票，含平票后的重投。")}else{d='<div class="file-row">'+r.seats.find(b=>b.id===a).face.map((b,S)=>ya(b,S,!0)).join("")+"</div>";let M=r.events.filter(b=>b.by===a||b.target===a).slice(-3);for(let b of M)h.push("第 "+b.turn+" 回合 · "+b.text);M.length||h.push("本局没有相关的公开行动记录。")}let f=t.filter(_=>_.playerId===a).at(-1),x=r.roleReveals.length,v=(_,M,b)=>ae("curtain",fe(b,19),"tool",!1,'aria-label="'+M+'" data-i="'+(i+_+x)%x+'"'),m=o==="avalon",g=m&&n.alignment==="evil",u=o==="undercover"?"":Mi[n.alignment]+"阵营",y=m?u:`${i+1} 号 · ${Ne(s.nickname)}${u?" · "+u:""}`,p=`<div class="turn-page">${v(-1,"上一位","back")}
    ${m?`<b>${Ne(s.nickname)}</b>`:""}<span>${i+1} / ${x}</span>
    ${v(1,"下一位","arrow")}</div>`;return o==="undercover"?`<div class="sheet recap undercover word-recap">
      <div class="recap-person">${Si(s.avatar)}<div><small>${y}</small><h2 id="dialog-title">${Ne(l)} · ${c?"获胜":"落败"}</h2></div></div>
      <div class="role-copy">${h.map(_=>"<p>"+Ne(_)+"</p>").join("")}${f?"<blockquote>“"+Ne(f.text)+"”</blockquote>":""}</div>
      ${p}${ae("close","回到结算","secondary")}
    </div>`:`<div class="sheet secret faceup recap ${o} ${c?"winner":""}${g?" enemy":""}" data-seat="${i}">
    <div class="role-window">
      ${yf(o,n,i)}<div class="role-overlay"></div><span class="foil"></span>
      <span class="confidential">${fe(c?"crown":"book",15)}${c?"获胜":"个人回顾"}</span>
      <div class="role-live"><span class="affiliation">${y}</span>
        <h2 id="dialog-title">${Ne(l)}</h2></div>
    </div>
    ${m?p:""}
    <div class="role-copy">${d}${h.map(_=>"<p>"+Ne(_)+"</p>").join("")}
      ${f?"<blockquote>“"+Ne(f.text)+"”</blockquote>":""}</div>
    ${m?"":p}
    ${ae("close","回到结算","secondary")}
  </div>`}function Us(e){let t=e?.game;if(!t||e.status!=="playing")return null;let i=e.settings.gameType;if(i==="avalon"){let n=Array.from({length:5},(a,s)=>{let o=t.missionResults[s];return o?o.success?"win":"loss":t.round===s+1?"active":"dark"});return{id:i,beads:n,caption:"远征记录 · 青灯成功，红灯失败，金灯是本轮。"}}if(i==="undercover"){let n=e.players.map(a=>t.aliveIds.includes(a.id)?t.phase==="speaking"&&t.currentSpeakerId===a.id?"active":"win":"dark");return{id:i,beads:n,caption:"每盏灯代表一个座位。金灯正在发言，暗灯已出局。"}}let r=Array.from({length:t.capacity},(n,a)=>a<t.supply?"active":"dark");return{id:i,beads:r,caption:"亮灯表示公池里剩余的枪牌。"}}function N2(e,t,i){let r=t.length,n=Math.min(.335,1.38/Math.max(r-1,1));e.save();for(let a=0;a<r;a++){let s=(a-(r-1)/2)*n,o=320+199*Math.sin(s),l=346+77*Math.cos(s),c=t[a],h={active:"#ffe19a",dark:"#2f2735",win:"#77ffdc",loss:"#ff5e54"}[c],d=c==="active";if(c!=="dark"){let x=d?31+5*Math.sin(i*2.1):22,v=e.createRadialGradient(o,l,0,o,l,x);v.addColorStop(0,h+"ee"),v.addColorStop(1,h+"00"),e.fillStyle=v,e.fillRect(o-x,l-x,x*2,x*2)}e.save(),e.translate(o,l),e.rotate(Math.PI*.25),e.fillStyle="#160e17",e.fillRect(-12,-12,24,24),e.lineWidth=1.5,e.strokeStyle=c==="dark"?"#998478":"#ffebbd",e.strokeRect(-12,-12,24,24),e.fillStyle=h;let f=d?9:7;e.fillRect(-f,-f,f*2,f*2),e.restore()}e.restore()}function Lf(e,t,i,r){e.beginPath(),e.arc(t,i,r,0,ut)}function Mn(e,t,i,r,n,a=.7){let s=e.createRadialGradient(t,i,0,t,i,r);s.addColorStop(0,n),s.addColorStop(.38,n+"80"),s.addColorStop(1,n+"00"),e.globalAlpha=a,e.fillStyle=s,e.fillRect(t-r,i-r,r*2,r*2),e.globalAlpha=1}function If(e,t,i,r,n){e.fillStyle=n,e.beginPath(),e.moveTo(t,i-r),e.lineTo(t+r*.19,i-r*.17),e.lineTo(t+r*.83,i),e.lineTo(t+r*.18,i+r*.17),e.lineTo(t,i+r),e.lineTo(t-r*.17,i+r*.18),e.lineTo(t-r*.87,i),e.lineTo(t-r*.17,i-r*.15),e.closePath(),e.fill()}function z2(e,t){let i=Gn[t],{light:r,sky:n}=i,a=t==="avalon",s=t==="undercover",o=a?244:s?383:276,l=a?147:s?145:168,c=a?90:s?96:121;e.save(),Mn(e,ni/2,255,292,n,.38),Mn(e,o,l,183,n,.68),e.globalAlpha=1;let h=e.createLinearGradient(0,l-c,0,l+c);if(h.addColorStop(0,s?"#fff7dd":a?"#ffe690":"#ffb585"),h.addColorStop(.42,r),h.addColorStop(1,n),Lf(e,o,l,c),e.fillStyle=h,e.fill(),e.save(),e.clip(),a){Lf(e,o+14,l-11,c*.92);let f=e.createRadialGradient(o+14,l-16,0,o+10,l-8,c);f.addColorStop(0,"#2a2333"),f.addColorStop(.8,"#603326"),f.addColorStop(1,"#ba6d32"),e.fillStyle=f,e.fill()}else if(s){let f=On(385);for(let x=0;x<19;x++)e.fillStyle=x%2===0?"#1e9fa31a":"#fdf5c143",Lf(e,o+(f()-.5)*182,l+(f()-.5)*180,2+f()*27),e.fill()}else{e.fillStyle="#9d233568";for(let f=0;f<17;f++)e.fillRect(o-c,l-42+f*10,2*c,1+f*.38)}e.restore();for(let f=0;f<3;f++){e.beginPath();let x=c+9+f*(f===1?7:19);e.arc(o,l,x,-Math.PI*.99,-Math.PI*.08),e.strokeStyle=r+(f===0?"ca":"80"),e.setLineDash(f===2?[2,7]:[]),e.lineWidth=f===2?2:1,e.stroke()}e.setLineDash([]);let d=On(781);for(let f=0;f<68;f++){let x=d()*ut,v=136+d()*127,m=320+v*Math.cos(x),g=246+v*Math.sin(x)*.83;e.globalAlpha=.37+d()*.6,If(e,m,g,f%9===0?6:d()*2.4,r)}e.globalAlpha=1,e.strokeStyle=r+"61",e.beginPath(),e.ellipse(320,373,260,95,0,0,ut),e.stroke(),e.setLineDash([4,9]),e.beginPath(),e.ellipse(320,373,269,100,0,0,ut),e.stroke(),e.restore()}function O2(e,t,i,r){if(!r)return;let n=t.id,a=Gn[n];e.save(),e.clearRect(0,0,ni,Oi),e.drawImage(r,0,0,ni,Oi),e.globalCompositeOperation="source-atop";let s=e.createLinearGradient(0,95,0,485);s.addColorStop(0,a.light+"18"),s.addColorStop(.47,a.dark+"18"),s.addColorStop(.82,"#14172530"),s.addColorStop(1,"#090b2155"),e.fillStyle=s,e.fillRect(0,0,ni,Oi);let o=e.createLinearGradient(60,280,570,280);o.addColorStop(0,a.sky+"1d"),o.addColorStop(.48,"#1d183000"),o.addColorStop(.85,"#05091b36"),o.addColorStop(1,a.light+"1e"),e.fillStyle=o,e.fillRect(0,0,ni,Oi),e.globalCompositeOperation="screen";for(let l of t.glows){let[c,h,d]=Ls(l.at,i);if(d<-10&&l.at[1]<145)continue;let f="#"+l.color.toString(16).padStart(6,"0");Mn(e,c,h,l.r*1.46,f,l.strength*.78)}Mn(e,178,235,146,a.sky,.14),Mn(e,336,440,90,a.light,.16),e.restore()}function mw(e,t,i,r){let[n,a]=Ls(t.at,i),s=t.length*1.17;e.save(),e.translate(n,a),e.beginPath();let o=l=>3.7*Math.sin(l*.73-r*4)*l/14+l*.43;for(let l=0;l<2;l++)for(let c=0;c<=14;c++){let h=l?14-c:c;e.lineTo(s*h/14,o(h)+(l?(1-h/17)*14:0))}e.closePath(),e.fillStyle=t.color,e.fill(),e.lineWidth=1,e.strokeStyle="#ffdc8f",e.stroke(),e.restore()}function gw(e,t,i,r){let[n,a,s]=Ls(t.at,i);if(s<-22||i[0]<.06)return;let o=-.46+Math.sin(r*.61)*.42;e.save(),e.translate(n,a),e.rotate(o),e.globalCompositeOperation="screen";let l=e.createLinearGradient(0,0,235,0);l.addColorStop(0,"#ffe2aadd"),l.addColorStop(.27,"#ffb38d59"),l.addColorStop(1,"#ff876900"),e.fillStyle=l,e.beginPath(),e.moveTo(0,-4),e.lineTo(232,-44),e.lineTo(232,46),e.lineTo(0,4),e.fill(),Mn(e,0,0,19,"#fff7d8",1),e.restore()}function vw(e,t,i,r,n){e.beginPath(),e.moveTo(t-r,i+n),e.quadraticCurveTo(t-r*.6,i-3,t,i),e.quadraticCurveTo(t+r*.45,i-3,t+r,i+n*.83),e.lineWidth=2,e.strokeStyle="#34242a",e.stroke()}var F2=(()=>{let e=On(5917);return Array.from({length:64},()=>[e(),e(),e()])})();function B2(e,t,i,r,n=0){let{light:a,sky:s}=Gn[t.id];e.save();for(let x of t.flags)mw(e,x,i,r);for(let x of t.accents)if(x.type==="beacon"&&gw(e,x,i,r),x.type==="birds")for(let v=0;v<x.count;v++){let m=(v*13+r*23)%390;e.globalAlpha=Er(Math.min(m,390-m),45),vw(e,119+m,131-v*8+20*Math.sin(m*.025+v*.22),5+v*.7,Math.sin(v+r*6)*4),e.globalAlpha=1}let o=t.id==="cipher",l=t.id==="undercover";for(let x=0;x<F2.length;x++){let[v,m,g]=F2[x],u=(m*414+(o?r*210*(.7+g):-r*(13+12*g))%414+414)%414,y=76+v*484+(o?-u*.093:Math.sin(m*29+r*.86)*18),p=Math.sin(u/414*Math.PI);e.globalAlpha=p*(.3+.55*g),o?(e.fillStyle="#ffcbb951",e.beginPath(),e.moveTo(y,u),e.lineTo(y+1.35,u-15*g),e.lineTo(y+1.5,u-10*g),e.fill()):l&&x%9===0?(Mn(e,y,u,18,"#ffb84c",p*.7),e.globalAlpha=p,e.fillStyle="#ffca73",e.fillRect(y-2.7,u-4,5.4,8)):If(e,y,u,1.6+g*2.3,a)}e.globalAlpha=1;let c=r*.65,h=ni/2+227*Math.cos(c),d=Pc+227*i[3]*Math.sin(c),f=Er(Math.sin(c),.32);f>0&&(e.globalCompositeOperation="screen",Mn(e,h,d,31,s,.7*f),e.globalAlpha=f,If(e,h,d,11,"#fffad9"),e.globalAlpha=1),n&&(e.globalCompositeOperation="screen",e.strokeStyle=a,e.globalAlpha=n*.79,e.lineWidth=2,e.beginPath(),e.ellipse(320,375,214+83*(1-n),86+36*(1-n),0,0,ut),e.stroke(),Mn(e,320,273,220,s,n*.38)),e.restore()}var iu=(e,t,i)=>Math.min(i,Math.max(t,e)),ru=(e=ni,t=Oi)=>{let i=document.createElement("canvas");return i.width=e,i.height=t,i};function H2(){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=new Map,i=new WeakMap,r=Cc(2250),n=[],a=1,s=0,o=0,l=!0,c,h,d,f,x=!1,v=!1,m=null,g=Hg(p,e),u=()=>document.hidden||!n.length;function y(){c=null;for(let I of t.values())I.key="";w()}function p(I,z,V,$){let K;if(c===void 0){c=null;try{c=Og(ru(),y)}catch{c=null}}try{K=c?.(I,z,V,$)}catch{c=null}return K||(h||=Bg(ru(),.86),K=h(I,z,V,$)),K}function _(I){let z=Dc(I.yaw,I.pitch),V=p(I.model,z);O2(I.island.getContext("2d"),I.model,z,V),I.camera=z,I.key=I.yaw+"_"+I.pitch}function M(I,z=!1){let V=z?"cover-"+I:I;if(t.has(V))return t.get(V);let $=Gn[I],K={id:I,theme:$,model:bc(I),key:"",sky:ru(),island:ru(),yaw:$.yaw,pitch:$.pitch,goal:$.yaw,target:$.pitch,rate:0,pulse:-2e3};return z2(K.sky.getContext("2d"),I),t.set(V,K),K}function b(I,z){let V=I.getBoundingClientRect(),$=Math.min(2,Math.max(devicePixelRatio||1,1.33)),K=iu(Math.ceil(Math.min(I.clientWidth||V.width,(I.clientHeight||V.height)*ni/Oi)*$),156,ni);I.width!==K&&(I.width=K,I.height=Math.round(Oi*K/ni)),z.ctx.setTransform(I.width/ni,0,0,I.height/Oi,0,0)}function S(I,z,V){let{state:$,canvas:K,ctx:xe}=I,ue=r.read()/1e3,W=d?.s!==$;v&&I.zoom&&W&&!e.matches&&($.goal+=V*.28),W&&Math.abs($.rate)>.008&&($.goal+=$.rate*V,$.rate*=Math.exp(-5*V));let Q=$.goal-$.yaw,se=$.target-$.pitch,pe=e.matches||!W?1:1-Math.exp(-13*V);$.yaw+=Math.abs(Q)<5e-4?Q:Q*pe,$.pitch+=Math.abs(se)<5e-4?se:se*pe,$.key!==$.yaw+"_"+$.pitch&&_($),xe.clearRect(0,0,ni,Oi),xe.drawImage($.sky,0,0),xe.drawImage($.island,0,0);let ee=Math.max(0,1-(z-$.pulse)/1e3);B2(xe,$.model,$.camera,e.matches?2.25:ue,e.matches?0:ee),m?.id===$.id&&N2(xe,m.beads,e.matches?0:ue),K.classList.add("painted")}function E(I){if(s=0,u()){r.pause();return}let V=!!d||v||n.some(({state:W})=>Math.abs(W.goal-W.yaw)>.002)?x?38:17:1e3/(x?16:30);if(!l&&I-o<V-2){s=requestAnimationFrame(E);return}let $=performance.now(),K=iu(o?(I-o)/1e3:.016,.001,.12);o=I,e.matches||r.advance(I);let xe=!1;for(let W of n)if(W.canvas.isConnected)try{S(W,I,K),xe=!0}catch{W.canvas.classList.remove("painted")}l=!1;let ue=performance.now()-$;a=.87*a+.13*ue,a>15&&(x=!0),a<5&&(x=!1),!e.matches&&xe?s=requestAnimationFrame(E):r.pause()}function w(){!u()&&!s&&(s=requestAnimationFrame(E))}function T(){let I=document.querySelector("dialog[open]"),z=I||document;if(r.focus(!!I)&&(o=0,I))for(let{state:$,canvas:K}of n)$.goal=$.yaw,$.target=$.pitch,$.rate=0,K.classList.remove("held");g.sync(z,!!I);let V=Array.from(z.querySelectorAll("canvas[data-realm]")).filter($=>$.getClientRects().length);V.some($=>$.closest(".observatory"))||(v=!1),d&&!V.includes(d.canvas)&&(d=null),n=V.map($=>{let K=i.get($);return K||(K={canvas:$,state:M($.dataset.realm,!!$.closest(".exhibit")),ctx:$.getContext("2d"),zoom:!!$.closest(".observatory")},i.set($,K)),b($,K),K}),l=!0,n.length?n.some($=>!$.state.camera||!$.canvas.classList.contains("painted"))&&!document.hidden?(s&&cancelAnimationFrame(s),E(performance.now())):w():(cancelAnimationFrame(s),s=0,o=0,r.pause())}let C=I=>n.find(z=>z.zoom&&z.state.id===I)?.state||M(I);function R(I,z){let V=C(I);V.goal+=z,V.rate=0,V.pulse=performance.now(),l=!0,w()}function A(I){let z=C(I),V=Math.round((z.goal-z.theme.yaw)/(2*Math.PI));z.goal=z.theme.yaw+V*2*Math.PI,z.target=z.theme.pitch,z.rate=0,l=!0,w()}function L(I){return v=I&&!e.matches,w(),v}function P(I){let z=t.get(I);!z||e.matches||(z.pulse=performance.now(),w())}function U(I){if(!d||I.pointerId!==d.pointer)return;let{s:z,canvas:V,drag:$,velocity:K}=d;d=null,$&&I.type==="pointerup"&&(f={button:V.closest("button")||V,time:performance.now()},z.rate=e.matches?0:iu(K,-3.8,3.8)),V.classList.remove("held"),V.hasPointerCapture(I.pointerId)&&V.releasePointerCapture(I.pointerId),l=!0,w()}document.addEventListener("pointerdown",I=>{if(f=null,I.button!==0||!I.isPrimary||d)return;let z=I.target.closest("canvas[data-realm]"),V=i.get(z);if(!V)return;let $=V.state,K=z.getBoundingClientRect();d={canvas:z,s:$,pointer:I.pointerId,x:I.clientX,y:I.clientY,yaw:$.yaw,pitch:$.pitch,last:I.clientX,at:performance.now(),drag:!1,velocity:0,width:Math.max(100,K.width)},$.rate=0,$.goal=$.yaw,$.pulse=performance.now(),w()}),document.addEventListener("pointermove",I=>{let z=d;if(z&&I.pointerId===z.pointer){let V=I.clientX-z.x,$=I.clientY-z.y;if(!z.drag&&Math.abs(V)<6)return;if(!z.canvas.isConnected||!z.canvas.getClientRects().length){d=null;return}if(!z.drag){z.drag=!0;try{z.canvas.setPointerCapture(I.pointerId)}catch{d=null;return}z.canvas.classList.add("held")}let K=performance.now();z.velocity=(I.clientX-z.last)*4200/(z.width*Math.max(8,K-z.at)),z.last=I.clientX,z.at=K,z.s.goal=z.yaw+V*4.2/z.width,z.s.target=iu(z.pitch+$*.55/z.width,.18,.56),l=!0,w();return}},{passive:!0}),document.addEventListener("pointerup",U),document.addEventListener("pointercancel",U),document.addEventListener("lostpointercapture",U),document.addEventListener("click",I=>{f&&performance.now()-f.time<550&&f.button.contains(I.target)&&I.detail!==0&&(I.preventDefault(),I.stopImmediatePropagation()),f=null},!0),document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(s),s=o=0,r.pause(),d?.canvas.classList.remove("held"),d=null):T()}),e.addEventListener?.("change",()=>{e.matches&&(v=!1),T()}),window.addEventListener("resize",T,{passive:!0});function O(I){m=Us(I)}return{sync:T,spin:R,reset:A,auto:L,pulse:P,score:O,pieces:g}}function V2(e,t){let i=e?.room.game,r=t?.room.game;if(!i||!r||i.gameId!==r.gameId||t.room.status!=="playing")return{};if(r.gameType==="avalon"&&r.missionResults.length>i.missionResults.length)return{seal:r.missionResults.length};if(r.gameType==="undercover"&&r.phase==="vote"&&r.ballot>1&&i.phase!=="vote")return{runoff:!0};if(i.phaseId!==r.phaseId||i.phase!==r.phase)return{};let n={vote:"voted",mission:"missionSubmitted",speech:"speechDone",speaking:"speechDone",discussion:"speechDone"}[r.phase];return n&&!e.privateView?.[n]&&t.privateView?.[n]?{received:!0}:{}}function G2(e,t,i){if(!e||!t||e.gameId!==t.gameId||t.phaseId===e.phaseId||t.seats?.find(a=>a.id===i)?.out)return"";let r=t.duel,n=e.duel;if(r)return!n||n.to!==r.to?"duel":"";if(t.phase==="keep"||t.phase==="disclose")return t.keeperId===i?"phase":"";if(t.phase==="discussion")return t.actorId===i?"send":"phase";if(t.phase==="turn"&&t.actorId===i&&(t.actorId!==e.actorId||e.phase==="brief"||n))return"phase";if(n){let a=t.events||[],s=a[a.length-1]?.code;return["vouch","witness","withdraw"].includes(s)?"rescue":"dim"}return t.phase==="aim"?t.actorId===i?"send":"":t.phase==="turn"&&(e.actorId!==t.actorId||e.phase==="discussion")&&e.actorId===i?"send":""}function Pf(e,t){return e==="inspect"||e==="gear"&&t?.item==="lens"?"find":e==="gear"&&t?.item==="polygraph"?"notes":e==="draw"?"equipment":e==="keep"?"kept":""}function $2(e,t,i){if(!t||!i||t.gameId!==i.gameId||t.phase===i.phase)return"";let r={selectTeam:"组队已确认",finishSpeech:"发言完毕",speechDone:"发言完毕",vote:"你已投票",mission:"任务牌已提交",showFile:"已公开底牌",lock:"档案已确认",keep:"装备已保留"}[e],n={speech:"开始讨论",vote:"开始投票",speaking:"下一位发言",vote_result:"查看投票结果",round_result:"查看揭晓",mission:"执行任务",mission_result:"查看任务结果",turn:"继续行动",aim:"确认指向",settlement:"查看结果"}[i.phase];return r&&n?r+" · "+n:""}function W2(e,t){return e.privateView.notes.find(i=>i.targetId===t.targetId&&i.slot===t.slot)}function j2(e,t){return!e?.hand||!t?.hand?!1:!!e.actions?.keep==!!t.actions?.keep&&!!e.actions?.gear==!!t.actions?.gear&&e.hand.length===t.hand.length&&e.hand.every((i,r)=>i.id===t.hand[r].id)}var xw={avalon:"王庭已点亮烽火，谁值得托付下一次远征？",undercover:"月色隐去面孔，只有言语会留下痕迹。",cipher:"灯塔扫过雾港。今晚，谁会替你作证？"};function Bo(e,t,i,r="",n=t,a=0){if(n)return`<div class="observatory scene-look ${e}" data-id="${e}">
    <h2 id="dialog-title">${It[e].name}${a?" · "+a+" 人":""}</h2>
    <div class="preview-port"><div class="scene-preview complete-board" data-ensemble="${e}"></div></div>
    <div class="preview-bar"><small>拖动空地调整视角</small>${ae("close",t?"回到桌面":"返回开桌设置","secondary")}</div>
  </div>`;let s=(o,l,c)=>ae("rotate",fe(l,19),"tool rotate-world",!1,'aria-label="'+o+'" data-dir="'+c+'"');return`<div class="observatory ${e}" data-id="${e}">
    ${t||a?`<div class="exhibit-tabs">${ae("showTable","对局场景","inline",!1,'aria-pressed="'+n+'"')}${ae("showIsland","场景模型","inline",!1,'aria-pressed="'+!n+'"')}</div>`:`<div class="small-type">${It[e].name}</div>`}
    <h2 id="dialog-title">${Gn[e].title}${n&&a?" · "+a+" 人桌":""}</h2>
    <div class="globe"><div class="plinth-shadow"></div>${J1(e)}</div>
    <div class="orbit-controls">
    ${s("向左转动场景","back","-1")}
    ${i?"":ae("autoOrbit",fe("pivot",18)+"<span>自动旋转</span>","inline auto-orbit",!1,'aria-pressed="false"')}
    ${s("向右转动场景","arrow","1")}
    ${s("恢复默认视角","replay","0")}
    </div>
    <small>左右拖动或用方向键转动</small>
    <p class="${r?"legend":""}">${r||xw[e]}</p>
    ${ae("close",t?"回到桌面":"返回开桌设置","secondary")}
  </div>`}var q2=e=>Math.max(-1,Math.min(1,e));function X2(e){let t,i,r=0,n=0,a=0,s=0,o=0,l=0,c=0,h=!1;function d(){if(t)for(let g of["--rx","--ry","--mx","--my","--gloss"])t.style.removeProperty(g);cancelAnimationFrame(i),i=0,s=o=l=c=n=a=0,t=null}function f(g){if(i=0,!t?.isConnected||document.hidden||e.matches)return d();let u=Math.max(.002,Math.min(.032,(g-r)/1e3));r=g;for(let y=0;y<2;y++){let p=u*.5;l+=(290*(n-s)-27*l)*p,c+=(290*(a-o)-27*c)*p,s+=l*p,o+=c*p}t.style.setProperty("--mx",50+50*s+"%"),t.style.setProperty("--my",50+50*o+"%"),t.style.setProperty("--rx",-o*4.2+"deg"),t.style.setProperty("--ry",s*6.4+"deg"),t.style.setProperty("--gloss",h?".9":"0"),Math.abs(s-n)+Math.abs(o-a)+Math.abs(l)+Math.abs(c)>.005?i=requestAnimationFrame(f):h||d()}function x(g,u,y){g&&g!==t&&(d(),t=g),t&&(h=!!g,n=u,a=y,i||(r=performance.now()-16,i=requestAnimationFrame(f)))}function v(g){if(e.matches||document.hidden||!g.isPrimary)return;let u=g.target.closest(".poster,.role-window,.card-back,.kit-list>div");if(u&&!u.querySelector(".miniature.held,.piece-mesh.held")){let y=u.getBoundingClientRect();x(u,q2(2*(g.clientX-y.left)/y.width-1),q2(2*(g.clientY-y.top)/y.height-1))}else h&&x(null,0,0)}function m(){h&&x(null,0,0)}return document.addEventListener("pointermove",v,{passive:!0}),document.addEventListener("pointerdown",v,{passive:!0}),document.addEventListener("pointerup",g=>{g.pointerType!=="mouse"&&m()}),document.documentElement.addEventListener("pointerleave",m),document.addEventListener("pointercancel",m),document.addEventListener("visibilitychange",d),e.addEventListener?.("change",d),d}var lt=e=>document.querySelector(e),Ae=lt("#panel"),Vi=lt("#shell");function _w({target:e}){e?.classList?.contains("portrait-strip")&&e.naturalWidth>0&&(e.classList.add("ready"),e.parentElement?.classList.add("has-art"))}document.addEventListener("load",_w,!0);window.addEventListener("online",()=>{for(let e of document.querySelectorAll(".portrait-strip:not(.ready)"))e.complete&&!e.naturalWidth&&(e.src=e.src)});var J2=location.pathname.replace(/invite-(avalon|undercover|cipher)\.html$/,""),dt=Q1(lt('meta[name="roundtable-service"]')?.content,()=>localStorage),kf=dt?"rt.wechat.":"rt.",rr=0,Cr=null,Bs=null,Os=0,Vo=!1,Ns=[null],Go=null,yw=w2(lt("#dust")),vi=matchMedia("(prefers-reduced-motion: reduce)"),dr=H2(),Q2=matchMedia("(max-width:860px)"),Gf=X2(vi),Z2=0,Sn=null,nu=null,Nf=null,Fs=pr("fixedView",!1),Zr=null,cu=0;function ev(){clearTimeout(cu),Zr&&(Zr=null,de?.room.status==="settled"&&Di())}function $f(){Sn?.dispose(),Sn=null}function bw(){let e=Ae.open&&Ae.querySelector(".scene-preview")||null;if(e!==Nf&&(nu?.dispose(),nu=null,Nf=e,e&&(nu=Hd(e,{preview:!0}))),e&&xt){let t=de?oc(de.room,de.me):U0(xt.id,xt.count,Dt.avatar);nu.update(t,{still:vi.matches})}}function Mw(){return Ae.open||document.body.classList.contains("chat-open")}function uu(e){let t=lt(".play-surface");if(!t)return;let i=de.room.status==="settled"&&!Zr;t.classList.toggle("result-page",i);let r=lt(".scene-camera");if(r){r.hidden=i;let o=Fs||vi.matches,l=vi.matches?"已减少动态效果":o?"开启自动运镜":"固定视角";r.disabled=vi.matches,r.title=l,r.setAttribute("aria-label",l),r.setAttribute("aria-pressed",String(o))}if(i){$f(),(!Hi||!Hi.host.isConnected)&&Kr();return}let n=Zr?"result":zo(de,tt).type,a=!!tt.mode||["team","vote","target"].includes(n),s=[...t.querySelectorAll(".scene-keys .seat")];Sn||(Sn=Hd(t.querySelector(".scenery"),{paused:Mw,thunder:S2})),Sn.update(oc(de.room,de.me),{restore:e,still:vi.matches,lock:Fs,aiming:a,chosen:k0(de.room,tt,n),interactive:a?s.map((o,l)=>o.tagName==="BUTTON"&&!o.disabled?l:-1).filter(o=>o>=0):null}),(tt.mode||tt.early)&&Sn.overview?.()}var Hi=null;function Wf(){let e=lt(".result-page")&&de?.room.status==="settled",t=e?lt(".parlor .world-stage"):Vi.querySelector(".atlas-host");if(Hi&&Hi.host!==t&&(Hi.dispose(),Hi=null),!t)return;Hi||(Hi=X1(t,()=>zt("land"),tv));let i=e?de.room.settings.gameType:ze==="config"?xt?.id:"",r=Ae.open&&(ze!=="config"||!!e);!e&&!r&&t.classList.toggle("in-world",ze==="config"),Hi.update({sky:t.dataset.sky,focus:i,result:!!e,avatar:Dt.avatar,still:vi.matches},r)}function tv(e){ze!=="config"||xt?.id!==e||!Ae.classList.contains("departing")||(clearTimeout(du),Ae.classList.remove("departing"),Ae.contains(document.activeElement)||(Ae.querySelector("#dialog-title")||Ae.querySelector(".dismiss"))?.focus({preventScroll:!0}))}function Kr(){cancelAnimationFrame(Z2),Hi?.deferDraw(),Z2=requestAnimationFrame(()=>{Wf(),Sn?.refresh();try{bw()}catch{Nf?.classList.add("unavailable")}try{dr.sync()}catch{document.body.classList.add("static-worlds")}})}function pr(e,t,i="localStorage"){try{return JSON.parse(window[i].getItem(kf+e))??t}catch{return t}}function fi(e,t,i="localStorage"){try{t===null?window[i].removeItem(kf+e):window[i].setItem(kf+e,JSON.stringify(t))}catch{}}function Sw(){return[...crypto.getRandomValues(new Uint8Array(20))].map(e=>e.toString(16).padStart(2,"0")).join("")}function ww(){if(!dt)return{nickname:"赤狐",avatar:0};try{for(let e of["seat","preset","paper-open"])sessionStorage.removeItem("rt.night."+e);if(!dt.exists()){let e=JSON.parse(localStorage.getItem("rt.night.profile")||"null");if(typeof e?.nickname=="string"&&e.nickname.trim()&&Number.isInteger(e.avatar)&&lr[e.avatar])return{nickname:Array.from(e.nickname.trim()).slice(0,10).join(""),avatar:e.avatar}}}catch{}return Ec()}var Dt=pr("profile",ww());dt&&dt.exists()&&(rr=pr("revision",0));var Gr=pr("sound",!1),de=null,xt=null,zs=null,ze="",jo="",hu="",Yr=null,Y2,Ff,Ho,di=pr("seat",null,"sessionStorage"),tt={},zf,Df=!1,$o=0,Ar=0,Wn="012",$r=null,$t=null,Wr=[],au=0,ou,Ma,Sa,iv=0,su=null,du,lu="",ks=0,Xr=0,wa=0,rv=!0,fu="";wf(Gr);var Hs=D2({hide:Tw,hasDraft:()=>de?.room.status==="playing"&&Bc(tt)});function Tw(){if(Bc(tt)&&lt("#game-area")?.contains(document.activeElement)&&document.activeElement.blur(),["archive","restoreBook","confirmBook","eraseBook"].includes(ze)){Bs=null,Nt();return}let e=ze==="revealed";Bf(),ze&&["move","notes","find","equipment","assassinate","peek"].includes(ze)&&Nt(),Wn="012",$r=null,e&&de?.room.status==="playing"&&Ze("private",er(de,!1)),de?.room.status==="playing"&&Bc(tt)&&(En(),Di())}function Wt(e){clearTimeout(Y2);let t=lt("#alerts");t.replaceChildren(),Ae.querySelector(".local-alert")?.remove();let i=Ae.open?document.createElement("div"):t;Ae.open&&(i.className="local-alert",i.role="status",Ae.append(i)),i.textContent=e,Y2=setTimeout(()=>{i===t?i.replaceChildren():i.remove()},de&&e.includes(" · ")?1500:3100)}function Nt(){clearTimeout(du),Sa=null,Bs=null,Hs.disarm(),ze==="move"&&de&&(En(),Di()),ze="",Ma=null,Ae.close(),Ae.replaceChildren(),Gf(),Kr(),Ff?.isConnected&&Ff.focus({preventScroll:!0})}function jr(e=0,t=0){if(!Ds[e]?.items[t]||de||$t)return;Xr=e,wa=t,dr.pieces.auto(!1),Ze("models",U2(Xr,wa,Dt.avatar,vi.matches,rv));let i=Ae.querySelector(".model-chip[aria-pressed=true]");if(i){let r=i.parentElement;r.scrollLeft=i.offsetLeft-r.offsetLeft-(r.clientWidth-i.clientWidth)/2}}function Ze(e,t,i=!1){Sa=null,document.body.classList.contains("chat-open")&&wn(!1),Ae.open||(Ff=document.activeElement);let r=(Ae.querySelector(".setup-scroll")||Ae).scrollTop,n=e==="config"&&!Ae.open&&!vi.matches&&Hi&&Hi.host===Vi.querySelector(".atlas-host")&&Hi.host.dataset.surface!=="unavailable",a=ze===e,s=a?document.activeElement:null,o=s?.dataset?.act,l=a&&e==="revealed"&&Ae.querySelector(".role-window"),c=a&&(e==="revealed"||e==="curtain")&&!!Ae.querySelector(".role-window.original");ze==="config"&&e!=="config"&&xt&&(xt.expanded=!!Ae.querySelector("details")?.open),e!=="confirmBook"&&(Bs=null),ze=e,Ae.className=i?"wide":"",clearTimeout(du),n&&(Ae.classList.add("departing"),du=setTimeout(tv,1500,xt.id)),Ae.dataset.kind=e;let h=de?.room.game?.duel&&e!=="leave",d=h?'<div class="duel-watch">'+fe("clock",15)+'开枪结算还剩 <strong data-side-clock role="timer"></strong></div>':"";Ae.innerHTML=ae("close",fe("close",20),"tool dismiss",!1,'aria-label="关闭"')+d+t;let f=l&&Ae.querySelector(".role-window");if(f&&l.querySelector("[data-piece]")?.dataset.piece===f.querySelector("[data-piece]")?.dataset.piece&&l.querySelector(".role-live")?.textContent===f.querySelector(".role-live")?.textContent)f.replaceWith(l),l.parentElement.classList.add("updated");else if(c){let v=Ae.querySelector(".print-toggle");v&&nv(v,!0)}h&&lv(),Ae.open||Ae.showModal();let x=Ae.querySelector(".setup-scroll")||Ae;if(x.scrollTop=a?r:0,Gf(),Kr(),a){if(o){let m=[...Ae.querySelectorAll("button[data-act]:not(:disabled)")].find(u=>u.dataset.act===o&&u.dataset.i===s.dataset.i&&u.dataset.id===s.dataset.id&&u.dataset.dir===s.dataset.dir&&u.dataset.key===s.dataset.key&&u.dataset.value===s.dataset.value),g=m;if(e==="models"&&o==="pickModel"){let u=s.classList.contains("model-chip")?".model-chip[aria-pressed=true]":s.classList.contains("next")?".tool.next":".tool.prev";g=Ae.querySelector(u)||m}g?.focus({preventScroll:!0})}}else{let v=e==="join"&&Ae.querySelector("input:not([type=checkbox])")||Ae.querySelector("#dialog-title")||Ae.querySelector(".dismiss");v?.matches("h2,strong")&&(v.tabIndex=-1),v?.focus({preventScroll:!0})}["revealed","move","notes","find","equipment","assassinate","peek","restoreBook","confirmBook","eraseBook"].includes(e)?Hs.arm():Hs.disarm()}function nv(e,t){e.closest(".role-window").classList.toggle("original",t),e.setAttribute("aria-pressed",String(t)),e.setAttribute("aria-label",t?"查看立体棋子":"查看原画"),e.innerHTML=fe(t?"cube":"photo",15)+"<span>"+(t?"立体":"原画")+"</span>"}function jf(){if(!(ze==="config"&&Yr?.op==="create")){if(ze==="resumePrompt"){Nt(),Gs();return}if(["restoreBook","confirmBook","bookOptions","eraseBook"].includes(ze))return sv();if(ze==="models"&&fu==="config"&&xt&&!de){fu="",Ze("config",vn(xt,Dt),!0),Ae.querySelector("[data-act=browse]")?.focus({preventScroll:!0});return}if(ze==="world"&&!de)return Ze("config",vn(xt,Dt),!0);if(ze==="library"&&hu==="guide")return Of("cipher",jo);if(ze==="library"&&hu==="config"||ze==="guide"&&jo==="config")return Ze("config",vn(xt,Dt),!0);Nt()}}Ae.addEventListener("cancel",e=>{e.preventDefault(),jf()});Ae.addEventListener("click",e=>{if(e.target!==Ae)return;let t=Ae.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&jf()});function Tn(){fr=!1,Zr=null,clearTimeout(cu),$f(),Ar++,clearTimeout(zf),de=null,di=null,tt={},$o=0,Cr=null,clearInterval(ou),lu="",Oo("lobby"),dr.score(null),fi("seat",null,"sessionStorage"),fi("preset",null,"sessionStorage"),Nt(),document.title="圆桌密令 · 游戏大厅",document.body.classList.remove("chat-open"),lt("#connection").textContent="",Gs()}var Vs=Z1(e=>{let t=Vi.querySelector(".atlas-host");if(!t||de||$t){Vs.stop();return}let i=Vi.querySelector(".welcome h1");i&&i.textContent!==e.title&&(i.textContent=e.title),t.dataset.sky!==e.id&&(t.dataset.sky=e.id),Kr()});function qo(){!document.hidden&&Vi.querySelector(".atlas-host")?Vs.start():Vs.stop()}window.addEventListener("pageshow",qo);window.addEventListener("pagehide",Vs.stop);window.addEventListener("online",qo);document.addEventListener("visibilitychange",qo);function Gs(){let e=dt?{active:Cr,linked:rr>0}:null;if(Gg(Vi,Dt,e))return qo();Gf(),Vi.innerHTML=$g(Dt,e,Po()),qo(),Kr()}function $s(e){Dt={nickname:e.nickname,avatar:e.avatar},rr=e.revision||0,fi("profile",Dt),dt&&fi("revision",rr)}async function pu(){if(!dt?.exists())return;let e=++Os;try{let t=await Ws({op:"book"});if(e!==Os||de||$t||di)return;t.profile?$s(t.profile):rr&&(dt.forget(),$s(Ec()),Wt("原存档已失效，请重新保存名片。")),Cr=t.active,(!Ae.open||Cr)&&Gs()}catch{e===Os&&Wt("云存档暂时无法连接，网络恢复后会重试。")}}async function qf(e){if(!dt){$s(e);return}if(rr&&Dt.nickname===e.nickname&&Dt.avatar===e.avatar)return;++Os;let t=await Ws({op:"save",nickname:e.nickname,avatar:e.avatar,revision:rr});$s(t.profile)}function av(){zs={...Dt},Ze("profile",qg(Dt,dt?{linked:!!rr}:null))}function sv(){!dt||de||$t||Ze("archive",ig(Dt,rr>0))}function ov(){++Os,dt.forget(),fi("profile",null),fi("revision",null),Dt=Ec(),rr=0,Cr=null,Ns=[null],Go=null,Tn()}async function Wo(e){if(Vo||Yr)return;let t=document.activeElement;Vo=!0,document.body.classList.add("busy"),t?.setAttribute("aria-busy","true");try{await e()}catch(i){i.code==="PROFILE_CHANGED"&&(await pu(),ze==="profile"&&av()),Wt(typeof i.code=="string"?i.message:"暂时连接不上云存档，请重试。")}finally{t?.removeAttribute("aria-busy"),document.body.classList.remove("busy"),Vo=!1}}async function Uf(e){if(!dt)return Ze("history",Xg(pr("history",[]).filter(i=>Object.hasOwn(It,i.id))));let t={ok:!0,total:0,wins:0,before:null,entries:[]};return dt.exists()?Wo(async()=>{let i=await Ws({op:"history",before:e.at(-1)});de||$t||(Ns=e,Go=i.before,Ze("history",Kd(Dt,i,e.length)),Ae.scrollTop=0)}):Ze("history",Kd(Dt,t))}function Ew(){!dt||!Cr?.token||de||$t||(++Ar,Nt(),di=Cr.token,fi("seat",di,"sessionStorage"),Cr=null,history.replaceState(null,"",J2),Vi.innerHTML='<main class="lobby">'+Yf()+"</main>",Zf())}function K2(e){xt=Fc(e),Ze("config",vn(xt,Dt),!0)}function Of(e,t){jo=t;let i=e==="cipher"?ae("library",fe("book",16)+"实体版装备索引","inline physical-help"):"";Ze("guide",K1(e)+i+`<div class="guide-bottom">${ae("rulesBack",t==="game"?"回到桌面":t==="config"?"返回开桌设置":"开始游戏","primary",!1,'data-id="'+e+'"')}</div>`)}function Aw(e){if(dt)return;let{room:t}=e,i=t.game,r=pr("history",[]);r.some(n=>n.key===i.gameId)||(r.unshift({key:i.gameId,id:t.settings.gameType,at:new Date().toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),count:t.players.length,...Jc(e)}),fi("history",r.slice(0,30)))}function wn(e){let t=lt(".conversation");if(!t)return;e=!!e&&Q2.matches;let i=document.body.classList.contains("chat-open");document.body.classList.toggle("chat-open",e),Sn?.refresh();for(let r of Vi.querySelectorAll(".table-bar, #game-area, #personal, .chat-preview"))r.inert=e;e?(i||(su=document.activeElement),t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),lt("#messages").scrollTop=lt("#messages").scrollHeight,lt(".chat-preview")?.classList.remove("unread"),t.focus({preventScroll:!0})):i&&(t.removeAttribute("role"),t.removeAttribute("aria-modal"),su?.isConnected&&su.focus({preventScroll:!0}),su=null)}Q2.addEventListener?.("change",()=>wn(!1));document.addEventListener("keydown",e=>{if(e.key!=="Tab"||!document.body.classList.contains("chat-open"))return;let t=lt(".conversation"),i=Array.from(t.querySelectorAll('button:enabled,input:enabled,[tabindex="0"],#messages')).filter(a=>a.getClientRects().length),r=i[0],n=i.at(-1);(document.activeElement===t||document.activeElement===(e.shiftKey?r:n))&&(e.preventDefault(),(e.shiftKey?n:r)?.focus())});function Cw(e){let t=lt(".chat-context"),i=e.room.game;if(!t)return;let r=i?.phase,n=e.room.status==="playing"&&(Is(e)?.can||r==="vote"&&e.privateView.alive!==!1&&!e.privateView.voted||r==="select"&&i.captainId===e.me||r==="mission"&&i.selectedIds.includes(e.me)&&!e.privateView.missionSubmitted||r==="turn"&&i.actorId===e.me||r==="aim"&&i.actorId===e.me||(r==="keep"||r==="disclose")&&i.keeperId===e.me||r==="duel");if(t.hidden=!n,!n)return;let a={vote:"轮到你投票",select:"你是队长，请选队",mission:"轮到你出牌",turn:"轮到你行动",aim:"请确认指向",keep:"请选择保留的装备",disclose:"请选择要公开的底牌",duel:"开枪后等待表态"},s=Is(e)?.can?ff:a[r];t.dataset.phase!==r&&(t.dataset.phase=r,t.innerHTML=fe("flag",16)+"<span>"+s+"</span>回桌"+fe("right",15))}function En(){tt={mode:"",player:"",slot:null,own:null,players:[],early:!1}}function lv(){let e=Ae.querySelector("[data-side-clock]");if(!e)return;let t=Math.max(0,Math.ceil((ks-performance.now())/1e3)),i=t?t+" 秒":"结算中";e.textContent!==i&&(e.textContent=i),e.parentElement.classList.toggle("urgent",t<6)}function Xf(){clearInterval(ou);let e=lt("[data-until]");if(!e){lu="";return}let t=Math.max(0,de.privateView?.remainingMs??Number(e.dataset.until)-Date.now()),i=de.room.game.gameId+":"+e.dataset.until,r=performance.now()+t;ks=i===lu?Math.min(ks,r):r,lu=i;let n=lt(".deadline-line"),a=e.closest(".center-mark");function s(){let o=Math.max(0,Math.ceil((ks-performance.now())/1e3)),l=o?o+" 秒":"结算中";if(e.textContent!==l&&(e.textContent=l),Ae.open&&lv(),n){let c=Math.min(1,Math.max(0,(ks-performance.now())/24e3));n.style.setProperty("--left",c),a?.style.setProperty("--life",c),a?.classList.toggle("urgent",o<6),n.classList.toggle("last",o<6)}(!o||!e.isConnected)&&clearInterval(ou)}s(),ks>performance.now()&&(ou=setInterval(s,200))}var fr=!1;function Rw(e,t){let i=new Map;for(let r of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let n=r.dataset.piece;i.has(n)||i.set(n,[]),i.get(n).push(r)}if(e.innerHTML=t,!!i.size)for(let r of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let n=i.get(r.dataset.piece)?.shift();n&&n.dataset.side===r.dataset.side&&n.dataset.pose===r.dataset.pose&&r.replaceWith(n)}}function Di(e=!1,t={}){let i=lt("#game-area"),{room:r,me:n}=de,a=r.game,s=fr;dr.score(r),fr=!1;let o=i.contains(document.activeElement)?document.activeElement.dataset:null,l=g2(de,tt,Zr);if(i.source===l){uu(s);return}let c=new Set([...i.querySelectorAll(".crew-seat i")].map(d=>d.textContent));i.source=l,Rw(i,l),uu(s);let h=i.querySelector(".actions .ack");if(!vi.matches&&!document.hidden&&!Ae.open&&(t.received&&h?.classList.add("received"),t.seal&&i.querySelector('.stamp[data-i="'+t.seal+'"]')?.classList.add("sealed-now"),t.runoff&&i.querySelector(".scene-keys")?.classList.add("runoff"),a?.phase==="select"&&a.captainId===n&&tt.players.length))for(let d of i.querySelectorAll(".crew-seat"))c.has(d.querySelector("i").textContent)||d.classList.add("joined");Kr(),Xf(),e&&!Sn&&r.status!=="settled"&&i.firstElementChild.classList.add("arrive"),o?.act&&[...i.querySelectorAll("button")].find(f=>f.dataset.act===o.act&&f.dataset.id===o.id&&f.dataset.i===o.i)?.focus({preventScroll:!0})}function cv(e){try{return Iw(e),!0}catch(t){return console.error("Table view could not be rendered:",t.name),Ae.close(),Ae.replaceChildren(),ze="",de=null,di=e.token,fi("seat",di,"sessionStorage"),Vi.innerHTML='<main class="lobby"><h2>桌面暂时无法显示</h2>'+ae("retry","重新载入本桌","primary")+ae("home","返回大厅","secondary")+"</main>",!1}}function Lw(e,t){let i=e.room.game;return i?i.phase==="duel"||i.currentSpeakerId===e.me&&t?.currentSpeakerId!==e.me||i.phaseId!==t?.phaseId&&(["vote","mission","speech","assassination"].includes(i.phase)||i.actorId===e.me||i.keeperId===e.me||i.captainId===e.me):!1}function Iw(e){if(de&&(e.token!==de.token||e.version<de.version))return;if(de&&e.version===de.version){e.room.game?.duel&&(de=e,Xf());return}let t=de,i=e.room.game,r=t?.room.game,n=e.room.settings.gameType;if(n==="cipher"&&i&&i.variant!=="harbour-1"){Tn(),Wt(dt?"规则版本已更新，请刷新后再试。":"本机服务仍在使用旧规则，请从新版启动器进入。");return}let a=!de||r?.gameId!==i?.gameId,s=a&&!fr,o=a||i?.phaseId!==r?.phaseId,l=n==="cipher"&&i,c=e.room.status==="settled";(a||!c)&&(Zr=null,clearTimeout(cu)),c&&!a&&!fr&&!vi.matches&&!document.hidden&&t.room.status==="playing"&&(Zr=Zg(t,e),Zr&&(cu=setTimeout(ev,2500))),de=e,(!di||di!==e.token)&&(di=e.token,fi("seat",di,"sessionStorage")),a&&(fi("preset",uf(e.room.settings),"sessionStorage"),Nt(),hu="",wn(!1),document.title=It[n].name+" · 圆桌密令",Oo(n),Wn="012",$r=null,Vs.stop(),$f(),Vi.innerHTML=v2(e,Gr));let h=l&&i.phase==="duel"&&(!r?.duel||r.duel.to!==i.duel.to||a);if((h||c&&(a||t?.room.status!=="settled"))&&(wn(!1),ze&&ze!=="leave"&&Nt(),h&&lt("#alerts").replaceChildren()),l&&!e.privateView?.actions?.lock&&(Wn="012",$r=null),i?.phase==="vote"&&e.privateView?.voted&&!tt.early&&(tt.players=[],tt.approved=null,delete tt.ballot),r?.duel&&i&&!i.duel&&!c&&Ae.open&&Ae.querySelector("[data-side-clock]")){let _=!Yr&&["move","equipment"].includes(ze);Nt(),_&&Wt("开枪已结算，未提交的操作已收起")}if(ze==="peek"&&o&&Bf(),(ze==="world"||ze==="seat")&&Lw(e,r)&&Nt(),o){En();let _=Sa&&l&&Sa.gameId===i.gameId&&!h&&!i.duel&&e.privateView.alive&&!c;if((["assassinate","replace","seat","equipment-cover"].includes(ze)||ze==="move"&&!_||c)&&Nt(),l&&!_&&["equipment","notes"].includes(ze)&&(e.privateView.alive!==t?.privateView.alive||r?.duel||h?Nt():ze==="equipment"?j2(t.privateView,e.privateView)||Ze("equipment",Fo(e)):e.privateView.actions.keep?Ze("equipment",Fo(e,!0)):JSON.stringify(e.privateView.notes)!==JSON.stringify(t.privateView.notes)&&Ze("notes",Kc(e))),c)Aw(e),fr||zt("done"),!Zr&&!vi.matches&&yw(innerWidth*.42,innerHeight*.36,24);else if(l&&!a){let M=!fr&&G2(r,i,e.me);M&&zt(M)}else if(!fr&&(a||i?.phase!==r?.phase||i?.actorId!==r?.actorId)){let M=a?"open":"phase";!a&&i?.phase==="mission_result"?M=i.lastMission.success?"crest":"dim":!a&&i?.phase==="vote_result"?M=i.lastVote.approved?"crest":"dim":!a&&i?.phase==="round_result"&&(M=i.lastVote.tied?"phase":"dim"),zt(M)}}else!fr&&i?.phase==="speaking"&&i.currentSpeakerId===e.me&&r?.currentSpeakerId!==e.me&&zt("phase");let d=_n(e),f=e.room.status==="playing",x=l?s2(i,e.privateView):null,v=f&&(!l||x.file)?ae("private",fe("lock",16)+qc(n),"private-action",!1,'title="点按打开，长按快速查看，松开收起"'):"",m=f&&x?.gear?ae("equipment",fe("case",16)+"装备","gear-action"):"",g=`<div class="my-seat">${Si(d.avatar)}<span>${Ne(d.nickname)}<small>${d.isHost?"房主":"玩家"} · ${e.room.players.indexOf(d)+1} 号位</small></span>${v}${m}</div>`,u=lt("#personal");u.source!==g&&(u.innerHTML=g,u.source=g);let y=e.room.players.filter(_=>_.bot).length;lt("#roster").textContent=e.room.players.length+" 人"+(y?" · "+y+" 位虚拟桌友":"");let p=f&&e.privateView?.alive===!1;lt("#talk input").disabled=lt("#talk button").disabled=p,lt("#talk input").placeholder=p?"出局后仅可旁观":"说点什么…",lt('.table-bar [data-act="notes"]')?.toggleAttribute("hidden",!f||!x?.notes),Di(a||r?.phase!==i?.phase,V2(t,e)),x2(e,lt("#messages"),lt(".chat-preview"),document.body.classList.contains("chat-open")),Cw(e),f&&s&&!h&&l&&e.privateView.actions.keep?Ze("equipment-cover",m2()):f&&s&&!h?(wn(!1),Ze("private",er(e,!1))):f&&l&&["revealed","peek"].includes(ze)&&JSON.stringify(t?.privateView?.files)!==JSON.stringify(e.privateView.files)?(Bf(),Ze("private",er(e,!1))):f&&ze==="revealed"&&o?l?Ze("revealed",er(e,!0)):!l&&r?.phase!==i?.phase&&Ze("revealed",er(e,!0)):(ze==="log"||ze==="round")&&Dw(),f&&l&&!a&&e.privateView.roleKey!==t.privateView.roleKey&&!h&&ze!=="leave"&&(wn(!1),Ze("private",er(e,!1)),Wt("你的档案发生变化，请重新确认身份")),f&&l&&ze==="find"&&Ma&&!e.privateView.notes.some(_=>_.targetId===Ma.targetId&&_.slot===Ma.slot&&_.value===Ma.value&&_.turn===Ma.turn)&&(Nt(),Wt("底牌已变化，这条线索已移除"))}async function Ws(e){return dt?dt.call(e):Tc("/api/table",e)}function uv(){$o=0,lt("#connection").textContent=""}function jn(e=dt?1050:700){clearTimeout(zf),di&&(zf=setTimeout(Zf,document.hidden?15e3:e))}function hv(){let e=Wg(de?.room.settings||pr("preset",null,"sessionStorage"));Tn(),xt=e,Ze("expired",jg(e))}async function Zf(){if(!di)return;if(Df){jn();return}Df=!0;let e=di,t=Ar,i=tt.ballot==="checking"?de?.room.game?.phaseId:null;try{let r=dt?de?.version:void 0,n=await Ws({op:"sync",token:e,version:r});if(t!==Ar||e!==di)return;($o||!de)&&(fr=!0),uv(),document.hidden||(n.unchanged?(fr=!1,de?.version===n.version&&de?.room.game?.duel&&Number.isFinite(n.remainingMs)&&(de.privateView.remainingMs=n.remainingMs,Xf())):cv(n),i&&tt.ballot==="checking"&&n.version===de?.version&&Hc(de,i)&&(tt.ballot="retry",Di()))}catch(r){if(t!==Ar||e!==di)return;["NO_ROOM","NO_SESSION"].includes(r.code)?hv():($o++,lt("#connection").textContent="连接中断，正在重新连接…",!de&&!lt("#reconnect")&&(Vi.innerHTML='<main class="lobby" id="reconnect">'+Yf()+ae("home","返回大厅","secondary")+"</main>"))}finally{Df=!1;let r=dt?de?.room.game?.duel?600:de?.room.status==="settled"?2600:de?.room.status==="waiting"?1350:1100:650;jn(Math.min(7500,r*2**$o))}}function Yf(){return"<h2>正在回到房间…</h2>"}function Pw(e){Hi&&Wf();let t=Hi,i=t?.enter(e),r=Array.from(Ae.children);for(let l of r)l.inert=!0;i&&Ae.classList.add("entering");let n=lt("#connection"),a="正在开桌…",s=setTimeout(()=>{!n.textContent&&ze==="config"&&(n.textContent=a)},1100);function o(){clearTimeout(s),n.textContent===a&&(n.textContent="")}return{ready:i,received:o,finish(l){o(),Ae.classList.remove("entering");for(let c of r)c.inert=!1;!l&&i&&t.cancelEntry()}}}async function qr(e,t={}){if(Yr)return!1;let i=e==="create"||e==="join",r={op:e,...t};i||(r.token=di);let n=i?JSON.stringify(r):null;r.requestId=i&&Ho?.signature===n&&Date.now()-Ho.time<115e3?Ho.id:Sw();let a=Ar;Yr=r,document.body.classList.add("busy");let s=document.activeElement;s?.setAttribute("aria-busy","true");let o;try{if(e==="create"&&ze==="config"&&(o=Pw(t.gameType)),i&&dt&&await qf({nickname:t.nickname,avatar:t.avatar}),o&&a!==Ar)return!1;let l=await Ws(r);if(o?.received(),o?.ready&&a===Ar&&await o.ready,a!==Ar)return!1;if(Ho=null,e==="leave")return Tn(),!0;uv();let c=cv(l);return jn(),c}catch(l){if(o?.finish(!1),o=null,a!==Ar)return!1;if(ze==="config"&&s?.isConnected&&s.focus({preventScroll:!0}),i&&l.code==="ACTIVE_ROOM"&&l.active)return Cr=l.active,Ze("resumePrompt",og(Cr)),!1;l.code==="PROFILE_CHANGED"&&await pu();let c=typeof l.code=="string";return i&&!c&&(Ho={signature:n,id:r.requestId,time:Date.now()}),!i&&["NO_SESSION","NO_ROOM"].includes(l.code)?(e==="leave"?Tn():hv(),!1):e==="leave"&&!c?(Wt("连接中断，请稍后再试"),!1):(i||jn(0),(e!=="play"||t.action!=="vote"||c&&!["TEMPORARY","NETWORK"].includes(l.code))&&Wt(c?l.message:"网络连接失败，请重试"),!1)}finally{o?.finish(a===Ar),Yr=null,s?.removeAttribute("aria-busy"),document.body.classList.remove("busy")}}function hr(e,t={}){let i=de.room.game,{phaseId:r,gameId:n}=i;if(e==="vote"){if(Yr||!Hc(de,r)||["sending","checking"].includes(tt.ballot))return Promise.resolve(!1);En(),tt.ballot="sending",Di()}return qr("play",{action:e,payload:t,phaseId:r,gameId:n}).then(a=>{!a&&e==="vote"&&Hc(de,r)&&(tt.ballot="checking",Di(),jn(0)),a&&de?.room.game?.phaseId===r&&zt("send");let s=a&&$2(e,i,de?.room.game);return s&&!ze&&Wt(s),a})}function Dw(){let e=ze==="round"?$c(de,iv):Wc(de);if(!e||Ae.source===e)return;let t=[...Ae.querySelectorAll("details[open]")].map(n=>n.dataset.report),i=document.activeElement?.closest("details")?.dataset.report,r=Ae.scrollTop;Ze(ze,e),Ae.source=e;for(let n of Ae.querySelectorAll("[data-report]"))t.includes(n.dataset.report)&&(n.open=!0),n.dataset.report===i&&n.querySelector("summary")?.focus({preventScroll:!0});Ae.scrollTop=r}function Uw(){if(Gr=!Gr,wf(Gr),Oo($t?"cipher":de?.room.settings.gameType||"lobby"),fi("sound",Gr),zt(),ze==="tools"){Ze("tools",of(Gr));return}let e=lt('[data-act="sound"]'),t=document.activeElement===e;e.outerHTML=Nc(Gr),t&&lt('[data-act="sound"]')?.focus({preventScroll:!0}),Wt(Gr?"音效已开启":"音效已关闭")}function kw(){let{players:e,settings:t}=de.room,i=Object.entries(It).filter(([r])=>r!==t.gameType).map(([r,n])=>{let a=e.length<n.min||e.length>n.max;return ae("other",`<span class="mini-art">${Ss(r)}</span><span>${n.name}<small>${n.min}–${n.max} 人${a?" · 当前人数不符":""}</small></span>${fe("right")}`,"game-row",a,'data-id="'+r+'"')}).join("");Ze("switch",`<div class="sheet"><h2 id="dialog-title">换个游戏</h2><p>保留本桌 ${e.length} 人，选好后直接开始下一局。</p>${i}</div>`)}function Nw(e){let{room:t}=de,i=zo(de,tt);if(t.settings.gameType==="cipher")return tt.mode?Vf(tt.mode,e):Ze("seat",p2(de,e));if(["team","vote","target"].includes(i.type)){if(tt.players.includes(e))tt.players=tt.players.filter(r=>r!==e);else if(i.type==="team"){if(tt.players.length===t.game.required){Wt("队员已选满");return}tt.players.push(e)}else tt.players=[e];zt("select"),Di()}}async function Fw(){if(!de){Tn();return}if(de.room.status==="settled"){await qr("leave");return}Ze("leave",`<div class="sheet"><h2 id="dialog-title">离开房间？</h2><p>${de.room.status==="playing"?"离开后无法重返本局。有其他真人在场时，虚拟桌友会接替你。":"你的座位会被释放。"}${_n(de).isHost?"房主将自动交给下一位真人，最后一位离开后房间关闭。":""}</p>${ae("close","留在桌边","primary")}${ae("leave","确认离开","secondary")}</div>`)}function zw(){let e=lt("#talk input"),t=e.value.trim();t&&qr("chat",{text:t}).then(i=>{i&&(e.value.trim()===t&&(e.value=""),zt("send"))})}var Bf=P2({canOpen(){return Yr||document.hidden||Ae.open||de?.room.status!=="playing"||de.privateView?.actions?.lock||de.room.game?.duel?null:de.room.game.gameId},reveal(){Ze("peek",er(de,!0))},conceal(){ze==="peek"&&Nt()}});document.addEventListener("click",async e=>{let t=e.target.closest("button[data-act]");if(!t||t.disabled)return;let{act:i,id:r,i:n}=t.dataset;if(i.startsWith("pf-"))return fv(i.slice(3),t.dataset);if((Yr||Vo)&&!["close","sound","dismiss-chat"].includes(i))return;let a=de?.room.settings.gameType;switch(i){case"retry":return location.reload();case"results":return ev();case"toolbox":return Ze("tools",of(Gr));case"camera":Fs=!Fs,fi("fixedView",Fs),uu(!1),Wt(Fs?"已固定视角":"已开启自动运镜");return;case"sound":return Uw();case"models":return fu="lobby",zt("open"),jr(1,0);case"browse":return ze!=="config"?void 0:(fu="config",zt("open"),jr(Number(n),0));case"compare":return ze!=="models"||Xr>2?void 0:(rv=n==="1",zt("select"),jr(Xr,wa));case"section":return zt("select"),jr(Number(n),0);case"pickModel":return zt("select"),jr(Xr,Number(n));case"adopt":{let s=ds(Xr,wa);if(ze!=="models"||s<0||Number(n)!==s)return;let o=Dt.nickname===lr[Dt.avatar]?lr[s]:Dt.nickname;return Wo(async()=>{await qf({nickname:o,avatar:s}),Gs(),zt("open"),ze==="models"&&jr(Xr,wa)})}case"homePiece":{let s=Ae.querySelector("[data-act=spinPiece]");return dr.pieces.auto(!1),s&&(s.setAttribute("aria-pressed","false"),s.querySelector("span").textContent="自动旋转"),dr.pieces.turn()}case"spinPiece":{let s=dr.pieces.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"togglePrint":{if(!t.closest(".secret.avalon"))return;nv(t,!t.closest(".role-window").classList.contains("original")),Kr();return}case"curtain":{let s=k2(de?.room,de?.messages||[],Number(n));if(!s)return;zt("select"),Ze("curtain",s),Ae.scrollTop=0;return}case"world":return ze==="config"&&(xt.expanded=!!Ae.querySelector("details")?.open),Object.hasOwn(It,r)?(zt("open"),Ze("world",Bo(r,!!de,vi.matches,Us(de?.room)?.caption,!0,de?0:xt.count))):void 0;case"showIsland":case"showTable":return ze!=="world"?void 0:(Hf(),Ze("world",Bo(a||xt.id,!!de,vi.matches,Us(de?.room)?.caption,i==="showTable",de?0:xt.count)));case"rotate":{let s=Ae.querySelector(".observatory")?.dataset.id;if(!s)return;let o=Number(t.dataset.dir);return o?dr.spin(s,o*Math.PI/4):(Hf(),dr.reset(s)),zt("select")}case"autoOrbit":{let s=dr.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"close":return jf();case"manual":return dv();case"exitManual":return fi("paper-open",null,"sessionStorage"),$t=null,Wr=[],Tn(),Ze("config",vn(xt,Dt),!0);case"library":return hu=ze,Ze("library",I2());case"move":return Vf(t.dataset.command);case"equipment":return Ze("equipment",Fo(de));case"notes":return Ze("notes",Kc(de));case"checkSeat":return Vf("inspect",r);case"sameAim":return hr("aim",{targetId:de.room.game.seats.find(s=>s.id===de.me).markId});case"sortFile":{let s=Number(n);if($r==null)$r=s;else{let o=[...Wn];[o[s],o[$r]]=[o[$r],o[s]],Wn=o.join(""),$r=null}return Ze("revealed",er(de,!0,Wn,$r))}case"lock":return Nt(),hr("lock",{order:Wn});case"keep":return ze==="equipment"&&de.privateView.actions.keep?.some(s=>s.item===r)?pv("keep",{item:r},t):void 0;case"pickFile":return Ow(t);case"cancelMove":return Nt(),En(),Di();case"commit":return Bw();case"choose":return zt("step"),K2(r);case"instructions":return Of(r,"lobby");case"history":return Uf([null]);case"older":return Go?Uf([...Ns,Go]):void 0;case"newer":return Ns.length>1?Uf(Ns.slice(0,-1)):void 0;case"profile":case"editCard":return av();case"archive":return sv();case"resume":return Ew();case"restoreBook":return Ze("restoreBook",rg(!!rr));case"useBook":{if(ze!=="confirmBook"||!Bs||!dt)return;++Os;let s=Bs;try{dt.use(s.key)}catch(o){return Wt(o.message)}$s(s.profile),Ns=[null],Go=null,Tn(),Cr=s.active,Gs(),Wt("已恢复名片和对局记录");return}case"copyBook":{if(ze!=="archive"||!rr||!dt?.key())return;try{await navigator.clipboard.writeText(dt.key()),Wt("存档码已复制。请妥善保存，不要转发。")}catch{Wt("请点「显示存档码」后手动复制。")}return}case"revealBook":{if(ze!=="archive"||!rr||!dt?.key())return;let s=lt("#backup-value"),o=s.parentElement.hidden;s.parentElement.hidden=!o,t.setAttribute("aria-pressed",String(o)),t.innerHTML=fe("eye",16)+(o?"隐藏存档码":"显示存档码"),s.value=o?dt.key():"",o?(s.select(),Hs.arm()):Hs.disarm();return}case"bookOptions":return Ze("bookOptions",ag());case"erasePrompt":return Ze("eraseBook",sg());case"forgetBook":dt&&ze==="bookOptions"&&(ov(),Wt("已在本机退出，原云存档仍保留。"));return;case"avatarGroup":return ze!=="profile"||t.getAttribute("aria-pressed")==="true"?void 0:(Ae.querySelectorAll(".look-tab").forEach(s=>s.setAttribute("aria-pressed",s===t)),lt("#looks").innerHTML=df(zs.avatar,n==="1"),zt("select"));case"avatar":{if(ze!=="profile"||!_o(Number(n)))return;let s=lt("#nickname");return s.value===lr[zs.avatar]&&(s.value=lr[n]),zs.avatar=Number(n),lt("#pawn-choice").innerHTML=hf(zs.avatar),Kr(),Ae.querySelectorAll(".avatar-option").forEach(o=>o.setAttribute("aria-pressed",o===t)),zt()}case"restoreTable":return ze==="expired"&&xt?Ze("config",vn(xt,Dt),!0):void 0;case"join":return Ze("join",zc(Dt,"",!!dt));case"rules":return Of(a||xt.id,a?"game":"config");case"rulesBack":return jo==="game"?Nt():jo==="config"?Ze("config",vn(xt,Dt),!0):K2(r);case"speechMode":{if(ze!=="config"||xt.id==="cipher")return;xt.options.free=r==="free";for(let s of Ae.querySelectorAll(".speech-options button"))s.setAttribute("aria-pressed",String(s===t));return zt("select")}case"setCount":{if(ze!=="config")return;let{min:s,max:o}=It[xt.id],l=Number(n);return!Number.isInteger(l)||l<s||l>o||l===xt.count?void 0:(xt.count=l,xt.expanded=!!Ae.querySelector("details")?.open,Ze("config",vn(xt,Dt),!0),zt("select"))}case"quick":case"create":{if(ze!=="config"||!Ae.open||!xt||de||$t||!Ae.contains(t))return;let{id:s,count:o}=xt,l=cf(xt);await qr("create",{gameType:s,count:o,settings:l,...Dt,quick:i==="quick"});return}case"invite":{let s=["127.0.0.1","localhost","[::1]"].includes(location.hostname),o=Zd(location.href,de.code,dt?a:null);return Ze("invite",`<div class="sheet"><h2 id="dialog-title">邀请同桌</h2>
        <p>${dt?"朋友可在微信输入房间号，也可以通过链接在网页入座。":s?"当前是本机试玩。可在新标签页打开链接，模拟另一位玩家。若要用多部手机，请用局域网入口开桌。":"把链接分享给同一网络的朋友。打开后只需确认昵称，就能入座。"}</p>
        <label for="invite-link">房间号　${de.code}</label>
        <input class="field" id="invite-link" value="${Ne(o)}" readonly>
        ${ae("copy-link",fe("copy")+"复制邀请链接","primary")}
        ${dt&&navigator.share?ae("sendInvite","系统分享","secondary"):""}</div>`)}case"sendInvite":{if(!dt||ze!=="invite"||!navigator.share||!de)return;try{await navigator.share({title:It[a].name+" · 圆桌密令",text:"一起玩"+It[a].name+" · 房间号 "+de.code,url:Zd(location.href,de.code,a)})}catch(s){s.name!=="AbortError"&&Wt("可改用复制邀请链接")}return}case"copy-link":{let s=lt("#invite-link");s.focus(),s.select();try{await navigator.clipboard.writeText(s.value),Wt("已复制邀请链接")}catch{Wt("链接已选中，可长按或用快捷键复制")}return}case"copy":try{await navigator.clipboard.writeText(de.code),Wt("已复制房间号 "+de.code)}catch{Wt("在相同网页输入房间号 "+de.code)}return;case"exit":case"home":return Fw();case"addBot":case"start":case"leave":case"rematch":return qr(i);case"ready":return qr("ready",{ready:!_n(de).ready});case"replacePrompt":{let s=de.room.players.find(l=>l.id===r&&l.disconnected);if(!s)return;let o=de.room.status==="waiting";return Ze("replace",`<div class="sheet"><h2 id="dialog-title">${o?"移出":"替换"}离线玩家？</h2>
        <p>${Ne(s.nickname)} 已超过 90 秒未连接。${o?"移出后座位将空出。":"将由虚拟桌友接手，原玩家无法再回到本局。"}${s.isHost?"你将成为新房主。":""}此操作无法撤销。</p>
        ${ae("replace",o?"确认移出":"确认替换","danger",!1,'data-id="'+r+'"')}${ae("close","再等等","secondary")}</div>`)}case"replace":return Nt(),qr("replace",{targetId:r,gameId:de.room.game?.gameId||""});case"removeBot":return qr("removeBot",{targetId:r});case"switch":return kw();case"other":return qr("rematch",{gameType:r});case"log":return Ae.source=Wc(de),Ze("log",Ae.source);case"round":{let s=$c(de,Number(n));if(!s)return;iv=Number(n),Ae.source=s,zt("select"),Ze("round",s),Ae.scrollTop=0;return}case"discussion":return wn(!0);case"dismiss-chat":return wn(!1);case"private":return Ze("private",er(de,!1));case"reveal":return $r=null,zt("open"),Ze("revealed",er(de,!0,Wn));case"early":return Nt(),tt.early=!0,tt.players=[],Di();case"cancelEarly":return En(),Di();case"guestInfo":{let s=_2(de,r);s&&Ze("seat",s);return}case"seat":return Nw(r);case"vote":return hr("vote",{targetId:tt.players[0]});case"clearTeam":return zo(de,tt).type!=="team"?void 0:(tt.players=[],zt("select"),Di(),lt(".seat.selectable")?.focus({preventScroll:!0}));case"team":return hr("selectTeam",{selectedIds:tt.players});case"approve":case"reject":{let s=i==="approve";return tt.approved=tt.approved===s?null:s,zt("select"),Di()}case"submitVote":return typeof tt.approved=="boolean"&&hr("vote",{approved:tt.approved});case"undoSpeech":case"endTalk":return hr(i,{});case"success":case"sabotage":return hr("mission",{success:i==="success"});case"target":{let s=de.room.players.find(o=>o.id===tt.players[0]);return s?Ze("assassinate",`<div class="sheet"><h2 id="dialog-title">确认刺杀${Ne(s.nickname)}？</h2><p>猜错则好人获胜。确认后本局立即结束，无法撤销。</p>
        ${ae("assassinate","确认刺杀","danger")}${ae("close","重新选择","secondary")}</div>`):void 0}case"assassinate":return Nt(),hr("assassinate",{targetId:tt.players[0],early:tt.early});case"speak":return Is(de)?.can&&hr(a==="undercover"?"finishSpeech":"speechDone",{})}});document.addEventListener("input",e=>{if(e.target.id==="confirm-erase"&&(lt("#erase-book .danger").disabled=e.target.value!=="删除"),e.target.id==="find-item"){let t=new Set(C2(e.target.value).map(r=>r[1])),i=Array.from(Ae.querySelectorAll("details"));i.forEach(r=>{r.hidden=!t.has(r.dataset.item)}),lt("#match-count").textContent=t.size+" / "+i.length,Ae.querySelector(".no-hits").hidden=t.size>0}e.target.id==="room-number"&&(e.target.value=e.target.value.replace(/\D/g,"").slice(0,6),lt("#join .primary").disabled=e.target.value.length!==6)});document.addEventListener("change",e=>{ze==="config"&&e.target.dataset.opt&&(xt.options[e.target.dataset.opt]=e.target.checked,Ae.querySelector(".lineup").innerHTML=lf(xt),zt("select"))});document.addEventListener("submit",async e=>{if(e.preventDefault(),Yr||Vo)return;let t=e.target;if(t.id==="restore-book"&&dt&&ze==="restoreBook")return Wo(async()=>{let n=await dt.preview(t.elements.pass.value);ze!=="restoreBook"||!t.isConnected||document.hidden||(Bs=n,Ze("confirmBook",ng(n.profile)))});if(t.id==="erase-book"&&dt&&ze==="eraseBook"&&t.elements.confirm.value==="删除")return Wo(async()=>{await Ws({op:"erase",confirm:"erase-my-archive"}),ov(),Wt("你的云存档已删除")});if(t.id==="talk")return zw();if(t.id==="seat-name")return fv("name",{value:t.elements.nickname.value});let i=t.elements.nickname?.value.trim();if(!i||!i.replace(/[<>]/g,"").trim())return Wt("请输入昵称");let r={nickname:i.replace(/[<>]/g,"").trim(),avatar:t.id==="join"?Dt.avatar:zs.avatar};if(t.id==="join"){if(!await qr("join",{...r,code:t.elements.code.value}))return;history.replaceState(null,"",J2)}if(t.id==="join"&&!dt&&$s(r),t.id==="profile")return Wo(async()=>{await qf(r),t.isConnected&&Nt(),Gs(),Wt(dt?"名片已保存到云端":"名片已更新")})});function Hf(){dr.auto(!1);let e=Ae.querySelector(".auto-orbit");e&&(e.setAttribute("aria-pressed","false"),e.querySelector("span").textContent="自动旋转")}vi.addEventListener?.("change",()=>{if(vi.matches&&Hf(),ze==="config"&&Wf(),de&&uu(!0),ze==="models"&&jr(Xr,wa),ze==="world"){let e=de?.room.settings.gameType||xt.id,t=!!Ae.querySelector(".complete-board");Ze("world",Bo(e,!!de,vi.matches,Us(de?.room)?.caption,t,de?0:xt.count))}});document.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){if(ze==="models"){e.preventDefault();let t=Ds[Xr].items.length;jr(Xr,(wa+t+(e.key==="ArrowLeft"?-1:1))%t);return}if(ze==="curtain"){e.preventDefault(),Ae.querySelectorAll("[data-act=curtain]")[e.key==="ArrowLeft"?0:1]?.click();return}ze==="world"&&(e.preventDefault(),dr.spin(Ae.querySelector(".observatory").dataset.id,(e.key==="ArrowLeft"?-1:1)*Math.PI/5))}});document.addEventListener("visibilitychange",()=>{document.hidden?(fr=!!di,ze==="seat"&&Nt(),jn()):di&&jn(0)});window.addEventListener("online",()=>{di?jn(0):$t||pu()});window.addEventListener("storage",e=>{dt&&(e.key===dt.storageName||e.key===null)&&(fi("seat",null,"sessionStorage"),fi("profile",null),fi("revision",null),location.reload())});document.addEventListener("keydown",e=>{e.key==="Escape"&&!Ae.open&&wn(!1)});if(di)Vi.innerHTML='<main class="lobby">'+Yf()+"</main>",Zf();else{Tn();let e=new URL(location.href).searchParams,t=e.get("room"),i=pr("paper-open",null,"sessionStorage");if(/^\d{6}$/.test(t||""))Ze("join",zc(Dt,t,!!dt));else if(e.get("view")==="join")Ze("join",zc(Dt,"",!!dt));else if(e.get("view")==="court")jr(1,0);else if(e.get("view")==="models")jr(ui(Dt.avatar).chapter,ui(Dt.avatar).index);else if(Object.hasOwn(It,e.get("table")||"")){let r=e.get("table"),n=It[r],a=Number(e.get("count")),s=Number.isInteger(a)&&a>=n.min&&a<=n.max?a:5;xt=Fc(r,s),Ze("world",Bo(r,!1,vi.matches,"",!0,s))}else Number.isInteger(i)&&i>=4&&i<=8&&(xt=Fc("cipher",i),dv());$t||pu()}function dv(e=!1){Nt();let t=xt.count,i=pr("assistant."+t,pr("assistant",null,"sessionStorage"),"sessionStorage");$t=!e&&i?.count===t&&i.players?.length===t?i:Af(t),fi("paper-open",t,"sessionStorage");let r=pr("undo."+t,[],"sessionStorage");Wr=Array.isArray(r)&&!e?r.filter(n=>n?.count===t&&n.players?.length===t).slice(-50):[],Vs.stop(),Oo("cipher"),document.title="实体桌助手 · 无间风云",Vi.innerHTML=Cf($t,Wr.length>0),Kr()}function fv(e,{i:t,value:i}){if($t){if(e==="edit")return au=Number(t),Ze("manualSeat",Rf($t,au));if(e==="reset")return Ze("reset",`<div class="sheet"><h2 id="dialog-title">重新摆桌？</h2><p>将重置本桌公开标记，保留称呼。可撤销上一步。</p>
      ${ae("pf-new","确认重置","primary")}${ae("close","取消","secondary")}</div>`);if(e==="undo"){if(!Wr.length)return;$t=Wr.pop()}else{let r=e==="new"?Af($t.count):L2($t,e,au,i);if(r===$t)return;e==="new"&&(r.players.forEach((n,a)=>{n.name=$t.players[a].name}),Nt()),Wr.push($t),Wr.length>50&&Wr.shift(),$t=r}fi("assistant."+$t.count,$t,"sessionStorage"),fi("undo."+$t.count,Wr,"sessionStorage"),Vi.innerHTML=Cf($t,!!Wr.length),Kr(),(e==="give"||e==="name"||e==="coffee")&&Nt(),ze==="manualSeat"&&Ze("manualSeat",Rf($t,au)),zt(e==="next"?"phase":"select")}}function Vf(e,t=""){let i=de?.privateView?.actions?.[e];if(!i?.length)return Nt(),Wt("当前行动已更新，请重新选择");if(e==="pass")return hr("pass");if(e==="fire"&&(t=i[0].targetId),!(t&&!i.some(r=>r.targetId===t))){if(Nt(),En(),tt.mode=e,tt.player=t,!t&&i.some(r=>r.targetId)){Di();return}Ze("move",Yc(de,tt).html)}}function Ow(e){if(ze!=="move"||e.disabled)return;let{key:t,i}=e.dataset,r=Number(i);if(!["own","slot","recipient"].includes(t)||tt[t]===r)return;Hs.arm(),tt[t]=r;let{ready:n,message:a}=Yc(de,tt);for(let o of Ae.querySelectorAll('[data-act="pickFile"]')){let l=tt[o.dataset.key]===Number(o.dataset.i);o.setAttribute("aria-pressed",String(l)),o.classList.toggle("chosen",l)}let s=Ae.querySelector("[data-cost]");s&&(s.textContent=a),Ae.querySelector('[data-act="commit"]').disabled=!n}async function pv(e,t,i){let r=Pf(e,t),n=de.room.game,a=Sa={gameId:n.gameId},s=i?.closest(".kit-list>div"),o=i||Ae.querySelector('[data-act="commit"]'),l=o.textContent;o.textContent=r==="kept"?"正在收好…":r==="equipment"?"正在领取…":"正在查验…",s?.classList.add("keeping"),Ae.classList.add("submitting");let c=await hr(e,t);if(a!==Sa)return;Sa=null,o.textContent=l,Ae.classList.remove("submitting"),s?.classList.remove("keeping");let h=de?.room.game;if(document.hidden||h?.gameId!==n.gameId||h.duel||de.room.status!=="playing"||!de.privateView.alive){Nt();return}if(!c){n.phaseId!==h.phaseId&&Nt();return}if(En(),Di(),r==="notes")return Ze("notes",Kc(de));if(r==="find"){let d=W2(de,t);if(d)return Ma=d,Ze("find",f2(de,d))}else if(r==="equipment")return Ze("equipment",Fo(de,!0));if(Nt(),r==="kept"&&de.privateView.hand[0]?.id===t.item&&!vi.matches){let d=lt(".my-seat .gear-action");d?.classList.add("stowed"),d?.addEventListener("animationend",()=>d.classList.remove("stowed"),{once:!0})}}async function Bw(){if(ze!=="move")return;let{ready:e}=Yc(de,tt);if(!e)return;let t=tt.mode,i=de.room.game.gameId;if(Pf(t,e))return pv(t,e);Nt(),En(),Di(),!(!await hr(t,e)||de?.room.game?.gameId!==i||de.room.status!=="playing"||de.room.game.duel||document.hidden)&&(e.item==="split"||e.item==="swap")&&Ze("private",er(de,!1))}
