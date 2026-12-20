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
*/var Y2=0,Bf=1,K2=2,qp=1,Bh=2,tn=3,kn=0,xi=1,Xt=2,In=0,Pn=1,Gi=2,Vf=3,Gf=4,J2=5,ia=100,Q2=101,ev=102,tv=103,iv=104,rv=200,nv=201,av=202,sv=203,Zu=204,Yu=205,ov=206,lv=207,cv=208,uv=209,hv=210,dv=211,fv=212,pv=213,mv=214,Ku=0,Ju=1,Qu=2,Qa=3,eh=4,th=5,ih=6,rh=7,Vh=0,gv=1,vv=2,Dn=0,xv=1,_v=2,yv=3,bv=4,Mv=5,Sv=6,wv=7,Xp=300,es=301,ts=302,nh=303,ah=304,kl=306,sh=1e3,na=1001,oh=1002,Ki=1003,Tv=1004,Zo=1005,ar=1006,fu=1007,aa=1008,Ar=1009,Zp=1010,Yp=1011,ro=1012,Gh=1013,an=1014,rn=1015,lo=1016,$h=1017,Wh=1018,no=1020,Kp=35902,Jp=35899,Qp=1021,em=1022,gr=1023,ao=1026,so=1027,tm=1028,jh=1029,im=1030,qh=1031,Xh=1033,Ml=33776,Sl=33777,wl=33778,Tl=33779,lh=35840,ch=35841,uh=35842,hh=35843,dh=36196,fh=37492,ph=37496,mh=37808,gh=37809,vh=37810,xh=37811,_h=37812,yh=37813,bh=37814,Mh=37815,Sh=37816,wh=37817,Th=37818,Eh=37819,Ah=37820,Ch=37821,Rh=36492,Lh=36494,Ih=36495,Ph=36283,Dh=36284,Uh=36285,kh=36286,Rl=2300,Nh=2301,pu=2302,$f=2400,Wf=2401,jf=2402,Ev=3200,Av=3201,rm=0,Cv=1,Ln="",li="srgb",is="srgb-linear",Ll="linear",zt="srgb",Ra=7680,qf=519,Rv=512,Lv=513,Iv=514,nm=515,Pv=516,Dv=517,Uv=518,kv=519,Fh=35044,on=35048,Xf="300 es",Er=2e3,Il=2001,ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let n=r.indexOf(t);n!==-1&&r.splice(n,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let n=0,a=r.length;n<a;n++)r[n].call(this,e);e.target=null}}},Pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mu=Math.PI/180,zh=180/Math.PI;function Un(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Pi[e&255]+Pi[e>>8&255]+Pi[e>>16&255]+Pi[e>>24&255]+"-"+Pi[t&255]+Pi[t>>8&255]+"-"+Pi[t>>16&15|64]+Pi[t>>24&255]+"-"+Pi[i&63|128]+Pi[i>>8&255]+"-"+Pi[i>>16&255]+Pi[i>>24&255]+Pi[r&255]+Pi[r>>8&255]+Pi[r>>16&255]+Pi[r>>24&255]).toLowerCase()}function St(e,t,i){return Math.max(t,Math.min(i,e))}function Nv(e,t){return(e%t+t)%t}function gu(e,t,i){return(1-i)*e+i*t}function Tr(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function Ot(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}var ct=class am{constructor(t=0,i=0){am.prototype.isVector2=!0,this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let i=this.x,r=this.y,n=t.elements;return this.x=n[0]*i+n[3]*r+n[6],this.y=n[1]*i+n[4]*r+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=St(this.x,t.x,i.x),this.y=St(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=St(this.x,t,i),this.y=St(this.y,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(St(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y;return i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){let r=Math.cos(i),n=Math.sin(i),a=this.x-t.x,s=this.y-t.y;return this.x=a*r-s*n+t.x,this.y=a*n+s*r+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vr=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,n,a,s){let o=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],f=n[a+0],d=n[a+1],x=n[a+2],v=n[a+3];if(s===0){e[t+0]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h;return}if(s===1){e[t+0]=f,e[t+1]=d,e[t+2]=x,e[t+3]=v;return}if(h!==v||o!==f||l!==d||c!==x){let g=1-s,m=o*f+l*d+c*x+h*v,u=m>=0?1:-1,_=1-m*m;if(_>Number.EPSILON){let y=Math.sqrt(_),M=Math.atan2(y,m*u);g=Math.sin(g*M)/y,s=Math.sin(s*M)/y}let p=s*u;if(o=o*g+f*p,l=l*g+d*p,c=c*g+x*p,h=h*g+v*p,g===1-s){let y=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=y,l*=y,c*=y,h*=y}}e[t]=o,e[t+1]=l,e[t+2]=c,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,n,a){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],h=n[a],f=n[a+1],d=n[a+2],x=n[a+3];return e[t]=s*x+c*h+o*d-l*f,e[t+1]=o*x+c*f+l*h-s*d,e[t+2]=l*x+c*d+s*f-o*h,e[t+3]=c*x-s*h-o*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,n=e._z,a=e._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),h=s(n/2),f=o(i/2),d=o(r/2),x=o(n/2);switch(a){case"XYZ":this._x=f*c*h+l*d*x,this._y=l*d*h-f*c*x,this._z=l*c*x+f*d*h,this._w=l*c*h-f*d*x;break;case"YXZ":this._x=f*c*h+l*d*x,this._y=l*d*h-f*c*x,this._z=l*c*x-f*d*h,this._w=l*c*h+f*d*x;break;case"ZXY":this._x=f*c*h-l*d*x,this._y=l*d*h+f*c*x,this._z=l*c*x+f*d*h,this._w=l*c*h-f*d*x;break;case"ZYX":this._x=f*c*h-l*d*x,this._y=l*d*h+f*c*x,this._z=l*c*x-f*d*h,this._w=l*c*h+f*d*x;break;case"YZX":this._x=f*c*h+l*d*x,this._y=l*d*h+f*c*x,this._z=l*c*x-f*d*h,this._w=l*c*h-f*d*x;break;case"XZY":this._x=f*c*h-l*d*x,this._y=l*d*h-f*c*x,this._z=l*c*x+f*d*h,this._w=l*c*h+f*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],n=t[8],a=t[1],s=t[5],o=t[9],l=t[2],c=t[6],h=t[10],f=i+s+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-o)*d,this._y=(n-l)*d,this._z=(a-r)*d}else if(i>s&&i>h){let d=2*Math.sqrt(1+i-s-h);this._w=(c-o)/d,this._x=.25*d,this._y=(r+a)/d,this._z=(n+l)/d}else if(s>h){let d=2*Math.sqrt(1+s-i-h);this._w=(n-l)/d,this._x=(r+a)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-i-s);this._w=(a-r)/d,this._x=(n+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,n=e._z,a=e._w,s=t._x,o=t._y,l=t._z,c=t._w;return this._x=i*c+a*s+r*l-n*o,this._y=r*c+a*o+n*s-i*l,this._z=n*c+a*l+i*o-r*s,this._w=a*c-i*s-r*o-n*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,n=this._z,a=this._w,s=a*e._w+i*e._x+r*e._y+n*e._z;if(s<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,s=-s):this.copy(e),s>=1)return this._w=a,this._x=i,this._y=r,this._z=n,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*r+t*this._y,this._z=d*n+t*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,s),h=Math.sin((1-t)*c)/l,f=Math.sin(t*c)/l;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=n*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),n=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),n*Math.sin(t),n*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class sm{constructor(t=0,i=0,r=0){sm.prototype.isVector3=!0,this.x=t,this.y=i,this.z=r}set(t,i,r){return r===void 0&&(r=this.z),this.x=t,this.y=i,this.z=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(Zf.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(Zf.setFromAxisAngle(t,i))}applyMatrix3(t){let i=this.x,r=this.y,n=this.z,a=t.elements;return this.x=a[0]*i+a[3]*r+a[6]*n,this.y=a[1]*i+a[4]*r+a[7]*n,this.z=a[2]*i+a[5]*r+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let i=this.x,r=this.y,n=this.z,a=t.elements,s=1/(a[3]*i+a[7]*r+a[11]*n+a[15]);return this.x=(a[0]*i+a[4]*r+a[8]*n+a[12])*s,this.y=(a[1]*i+a[5]*r+a[9]*n+a[13])*s,this.z=(a[2]*i+a[6]*r+a[10]*n+a[14])*s,this}applyQuaternion(t){let i=this.x,r=this.y,n=this.z,a=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*n-o*r),h=2*(o*i-a*n),f=2*(a*r-s*i);return this.x=i+l*c+s*f-o*h,this.y=r+l*h+o*c-a*f,this.z=n+l*f+a*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let i=this.x,r=this.y,n=this.z,a=t.elements;return this.x=a[0]*i+a[4]*r+a[8]*n,this.y=a[1]*i+a[5]*r+a[9]*n,this.z=a[2]*i+a[6]*r+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=St(this.x,t.x,i.x),this.y=St(this.y,t.y,i.y),this.z=St(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=St(this.x,t,i),this.y=St(this.y,t,i),this.z=St(this.z,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){let r=t.x,n=t.y,a=t.z,s=i.x,o=i.y,l=i.z;return this.x=n*l-a*o,this.y=a*s-r*l,this.z=r*o-n*s,this}projectOnVector(t){let i=t.lengthSq();if(i===0)return this.set(0,0,0);let r=t.dot(this)/i;return this.copy(t).multiplyScalar(r)}projectOnPlane(t){return vu.copy(this).projectOnVector(t),this.sub(vu)}reflect(t){return this.sub(vu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(t)/i;return Math.acos(St(r,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let i=this.x-t.x,r=this.y-t.y,n=this.z-t.z;return i*i+r*r+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,r){let n=Math.sin(i)*t;return this.x=n*Math.sin(r),this.y=Math.cos(i)*t,this.z=n*Math.cos(r),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,r){return this.x=t*Math.sin(i),this.y=r,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){let i=this.setFromMatrixColumn(t,0).length(),r=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=r,this.z=n,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(t),this.y=i,this.z=r*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vu=new Z,Zf=new vr,ut=class om{constructor(t,i,r,n,a,s,o,l,c){om.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,r,n,a,s,o,l,c)}set(t,i,r,n,a,s,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=i,h[4]=a,h[5]=l,h[6]=r,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(t,i,r){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,n=i.elements,a=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],h=r[4],f=r[7],d=r[2],x=r[5],v=r[8],g=n[0],m=n[3],u=n[6],_=n[1],p=n[4],y=n[7],M=n[2],b=n[5],S=n[8];return a[0]=s*g+o*_+l*M,a[3]=s*m+o*p+l*b,a[6]=s*u+o*y+l*S,a[1]=c*g+h*_+f*M,a[4]=c*m+h*p+f*b,a[7]=c*u+h*y+f*S,a[2]=d*g+x*_+v*M,a[5]=d*m+x*p+v*b,a[8]=d*u+x*y+v*S,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return i*s*h-i*o*c-r*a*h+r*o*l+n*a*c-n*s*l}invert(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*s-o*c,d=o*l-h*a,x=c*a-s*l,v=i*f+r*d+n*x;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return t[0]=f*g,t[1]=(n*c-h*r)*g,t[2]=(o*r-n*s)*g,t[3]=d*g,t[4]=(h*i-n*l)*g,t[5]=(n*a-o*i)*g,t[6]=x*g,t[7]=(r*l-c*i)*g,t[8]=(s*i-r*a)*g,this}transpose(){let t,i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,r,n,a,s,o){let l=Math.cos(a),c=Math.sin(a);return this.set(r*l,r*c,-r*(l*s+c*o)+s+t,-n*c,n*l,-n*(-c*s+l*o)+o+i,0,0,1),this}scale(t,i){return this.premultiply(xu.makeScale(t,i)),this}rotate(t){return this.premultiply(xu.makeRotation(-t)),this}translate(t,i){return this.premultiply(xu.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){let i=this.elements,r=t.elements;for(let n=0;n<9;n++)if(i[n]!==r[n])return!1;return!0}fromArray(t,i=0){for(let r=0;r<9;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xu=new ut;function lm(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Pl(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Fv(){let e=Pl("canvas");return e.style.display="block",e}var Yf={};function oo(e){e in Yf||(Yf[e]=!0,console.warn(e))}function zv(e,t,i){return new Promise(function(r,n){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:n();break;case e.TIMEOUT_EXPIRED:setTimeout(a,i);break;default:r()}}setTimeout(a,i)})}var Kf=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jf=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ov(){let e={enabled:!0,workingColorSpace:is,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===zt&&(n.r=nn(n.r),n.g=nn(n.g),n.b=nn(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===zt&&(n.r=Ja(n.r),n.g=Ja(n.g),n.b=Ja(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ln?Ll:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return oo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return oo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(n,a)}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[is]:{primaries:t,whitePoint:r,transfer:Ll,toXYZ:Kf,fromXYZ:Jf,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:li},outputColorSpaceConfig:{drawingBufferColorSpace:li}},[li]:{primaries:t,whitePoint:r,transfer:zt,toXYZ:Kf,fromXYZ:Jf,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:li}}}),e}var It=Ov();function nn(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Ja(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var La,Hv=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{La===void 0&&(La=Pl("canvas")),La.width=e.width,La.height=e.height;let r=La.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=La}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),n=r.data;for(let a=0;a<n.length;a++)n[a]=nn(n[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(nn(t[i]/255)*255):t[i]=nn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bv=0,Zh=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=Un(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let n;if(Array.isArray(r)){n=[];for(let a=0,s=r.length;a<s;a++)r[a].isDataTexture?n.push(_u(r[a].image)):n.push(_u(r[a]))}else n=_u(r);i.url=n}return t||(e.images[this.uuid]=i),i}};function _u(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Hv.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vv=0,yu=new Z,xr=class El extends ns{constructor(t=El.DEFAULT_IMAGE,i=El.DEFAULT_MAPPING,r=na,n=na,a=ar,s=aa,o=gr,l=Ar,c=El.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vv++}),this.uuid=Un(),this.name="",this.source=new Zh(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yu).x}get height(){return this.source.getSize(yu).y}get depth(){return this.source.getSize(yu).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let i in t){let r=t[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let n=this[i];if(n===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}n&&r&&n.isVector2&&r.isVector2||n&&r&&n.isVector3&&r.isVector3||n&&r&&n.isMatrix3&&r.isMatrix3?n.copy(r):this[i]=r}}toJSON(t){let i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(t.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sh:t.x=t.x-Math.floor(t.x);break;case na:t.x=t.x<0?0:1;break;case oh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sh:t.y=t.y-Math.floor(t.y);break;case na:t.y=t.y<0?0:1;break;case oh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xr.DEFAULT_IMAGE=null;xr.DEFAULT_MAPPING=Xp;xr.DEFAULT_ANISOTROPY=1;var At=class cm{constructor(t=0,i=0,r=0,n=1){cm.prototype.isVector4=!0,this.x=t,this.y=i,this.z=r,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,r,n){return this.x=t,this.y=i,this.z=r,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let i=this.x,r=this.y,n=this.z,a=this.w,s=t.elements;return this.x=s[0]*i+s[4]*r+s[8]*n+s[12]*a,this.y=s[1]*i+s[5]*r+s[9]*n+s[13]*a,this.z=s[2]*i+s[6]*r+s[10]*n+s[14]*a,this.w=s[3]*i+s[7]*r+s[11]*n+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,r,n,a,s=t.elements,o=s[0],l=s[4],c=s[8],h=s[1],f=s[5],d=s[9],x=s[2],v=s[6],g=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-x)<.01&&Math.abs(d-v)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+x)<.1&&Math.abs(d+v)<.1&&Math.abs(o+f+g-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let u=(o+1)/2,_=(f+1)/2,p=(g+1)/2,y=(l+h)/4,M=(c+x)/4,b=(d+v)/4;return u>_&&u>p?u<.01?(r=0,n=.707106781,a=.707106781):(r=Math.sqrt(u),n=y/r,a=M/r):_>p?_<.01?(r=.707106781,n=0,a=.707106781):(n=Math.sqrt(_),r=y/n,a=b/n):p<.01?(r=.707106781,n=.707106781,a=0):(a=Math.sqrt(p),r=M/a,n=b/a),this.set(r,n,a,i),this}let m=Math.sqrt((v-d)*(v-d)+(c-x)*(c-x)+(h-l)*(h-l));return Math.abs(m)<.001&&(m=1),this.x=(v-d)/m,this.y=(c-x)/m,this.z=(h-l)/m,this.w=Math.acos((o+f+g-1)/2),this}setFromMatrixPosition(t){let i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=St(this.x,t.x,i.x),this.y=St(this.y,t.y,i.y),this.z=St(this.z,t.z,i.z),this.w=St(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=St(this.x,t,i),this.y=St(this.y,t,i),this.z=St(this.z,t,i),this.w=St(this.w,t,i),this}clampLength(t,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(St(r,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,r){return this.x=t.x+(i.x-t.x)*r,this.y=t.y+(i.y-t.y)*r,this.z=t.z+(i.z-t.z)*r,this.w=t.w+(i.w-t.w)*r,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gv=class extends ns{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ar,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t);let r={width:e,height:t,depth:i.depth},n=new xr(r);this.textures=[];let a=i.count;for(let s=0;s<a;s++)this.textures[s]=n.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:ar,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,n=this.textures.length;r<n;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Zh(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Gv{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},um=class extends xr{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ki,this.minFilter=Ki,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},$v=class extends xr{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Ki,this.minFilter=Ki,this.wrapR=na,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},sa=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=fr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let n=i.getAttribute("position");if(t===!0&&n!==void 0&&e.isInstancedMesh!==!0)for(let a=0,s=n.count;a<s;a++)e.isMesh===!0?e.getVertexPosition(a,fr):fr.fromBufferAttribute(n,a),fr.applyMatrix4(e.matrixWorld),this.expandByPoint(fr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Yo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yo.copy(i.boundingBox)),Yo.applyMatrix4(e.matrixWorld),this.union(Yo)}let r=e.children;for(let n=0,a=r.length;n<a;n++)this.expandByObject(r[n],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fr),fr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qs),Ko.subVectors(this.max,qs),Ia.subVectors(e.a,qs),Pa.subVectors(e.b,qs),Da.subVectors(e.c,qs),wn.subVectors(Pa,Ia),Tn.subVectors(Da,Pa),Xn.subVectors(Ia,Da);let t=[0,-wn.z,wn.y,0,-Tn.z,Tn.y,0,-Xn.z,Xn.y,wn.z,0,-wn.x,Tn.z,0,-Tn.x,Xn.z,0,-Xn.x,-wn.y,wn.x,0,-Tn.y,Tn.x,0,-Xn.y,Xn.x,0];return!bu(t,Ia,Pa,Da,Ko)||(t=[1,0,0,0,1,0,0,0,1],!bu(t,Ia,Pa,Da,Ko))?!1:(Jo.crossVectors(wn,Tn),t=[Jo.x,Jo.y,Jo.z],bu(t,Ia,Pa,Da,Ko))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yr=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],fr=new Z,Yo=new sa,Ia=new Z,Pa=new Z,Da=new Z,wn=new Z,Tn=new Z,Xn=new Z,qs=new Z,Ko=new Z,Jo=new Z,Zn=new Z;function bu(e,t,i,r,n){for(let a=0,s=e.length-3;a<=s;a+=3){Zn.fromArray(e,a);let o=n.x*Math.abs(Zn.x)+n.y*Math.abs(Zn.y)+n.z*Math.abs(Zn.z),l=t.dot(Zn),c=i.dot(Zn),h=r.dot(Zn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Wv=new sa,Xs=new Z,Mu=new Z,Nl=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Wv.setFromPoints(e).getCenter(i);let r=0;for(let n=0,a=e.length;n<a;n++)r=Math.max(r,i.distanceToSquared(e[n]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xs.subVectors(e,this.center);let t=Xs.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Xs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xs.copy(e.center).add(Mu)),this.expandByPoint(Xs.copy(e.center).sub(Mu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Kr=new Z,Su=new Z,Qo=new Z,En=new Z,wu=new Z,el=new Z,Tu=new Z,hm=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Kr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Kr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Kr.copy(this.origin).addScaledVector(this.direction,t),Kr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Su.copy(e).add(t).multiplyScalar(.5),Qo.copy(t).sub(e).normalize(),En.copy(this.origin).sub(Su);let n=e.distanceTo(t)*.5,a=-this.direction.dot(Qo),s=En.dot(this.direction),o=-En.dot(Qo),l=En.lengthSq(),c=Math.abs(1-a*a),h,f,d,x;if(c>0)if(h=a*o-s,f=a*s-o,x=n*c,h>=0)if(f>=-x)if(f<=x){let v=1/c;h*=v,f*=v,d=h*(h+a*f+2*s)+f*(a*h+f+2*o)+l}else f=n,h=Math.max(0,-(a*f+s)),d=-h*h+f*(f+2*o)+l;else f=-n,h=Math.max(0,-(a*f+s)),d=-h*h+f*(f+2*o)+l;else f<=-x?(h=Math.max(0,-(-a*n+s)),f=h>0?-n:Math.min(Math.max(-n,-o),n),d=-h*h+f*(f+2*o)+l):f<=x?(h=0,f=Math.min(Math.max(-n,-o),n),d=f*(f+2*o)+l):(h=Math.max(0,-(a*n+s)),f=h>0?n:Math.min(Math.max(-n,-o),n),d=-h*h+f*(f+2*o)+l);else f=a>0?-n:n,h=Math.max(0,-(a*f+s)),d=-h*h+f*(f+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Su).addScaledVector(Qo,f),d}intersectSphere(e,t){Kr.subVectors(e.center,this.origin);let i=Kr.dot(this.direction),r=Kr.dot(Kr)-i*i,n=e.radius*e.radius;if(r>n)return null;let a=Math.sqrt(n-r),s=i-a,o=i+a;return o<0?null:s<0?this.at(o,t):this.at(s,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,n,a,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),c>=0?(n=(e.min.y-f.y)*c,a=(e.max.y-f.y)*c):(n=(e.max.y-f.y)*c,a=(e.min.y-f.y)*c),i>a||n>r||((n>i||isNaN(i))&&(i=n),(a<r||isNaN(r))&&(r=a),h>=0?(s=(e.min.z-f.z)*h,o=(e.max.z-f.z)*h):(s=(e.max.z-f.z)*h,o=(e.min.z-f.z)*h),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Kr)!==null}intersectTriangle(e,t,i,r,n){wu.subVectors(t,e),el.subVectors(i,e),Tu.crossVectors(wu,el);let a=this.direction.dot(Tu),s;if(a>0){if(r)return null;s=1}else if(a<0)s=-1,a=-a;else return null;En.subVectors(this.origin,e);let o=s*this.direction.dot(el.crossVectors(En,el));if(o<0)return null;let l=s*this.direction.dot(wu.cross(En));if(l<0||o+l>a)return null;let c=-s*En.dot(Tu);return c<0?null:this.at(c/a,n)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kt=class Oh{constructor(t,i,r,n,a,s,o,l,c,h,f,d,x,v,g,m){Oh.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,r,n,a,s,o,l,c,h,f,d,x,v,g,m)}set(t,i,r,n,a,s,o,l,c,h,f,d,x,v,g,m){let u=this.elements;return u[0]=t,u[4]=i,u[8]=r,u[12]=n,u[1]=a,u[5]=s,u[9]=o,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=x,u[7]=v,u[11]=g,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oh().fromArray(this.elements)}copy(t){let i=this.elements,r=t.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(t){let i=this.elements,r=t.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(t){let i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,r){return t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(t,i,r){return this.set(t.x,i.x,r.x,0,t.y,i.y,r.y,0,t.z,i.z,r.z,0,0,0,0,1),this}extractRotation(t){let i=this.elements,r=t.elements,n=1/Ua.setFromMatrixColumn(t,0).length(),a=1/Ua.setFromMatrixColumn(t,1).length(),s=1/Ua.setFromMatrixColumn(t,2).length();return i[0]=r[0]*n,i[1]=r[1]*n,i[2]=r[2]*n,i[3]=0,i[4]=r[4]*a,i[5]=r[5]*a,i[6]=r[6]*a,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){let i=this.elements,r=t.x,n=t.y,a=t.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),f=Math.sin(a);if(t.order==="XYZ"){let d=s*h,x=s*f,v=o*h,g=o*f;i[0]=l*h,i[4]=-l*f,i[8]=c,i[1]=x+v*c,i[5]=d-g*c,i[9]=-o*l,i[2]=g-d*c,i[6]=v+x*c,i[10]=s*l}else if(t.order==="YXZ"){let d=l*h,x=l*f,v=c*h,g=c*f;i[0]=d+g*o,i[4]=v*o-x,i[8]=s*c,i[1]=s*f,i[5]=s*h,i[9]=-o,i[2]=x*o-v,i[6]=g+d*o,i[10]=s*l}else if(t.order==="ZXY"){let d=l*h,x=l*f,v=c*h,g=c*f;i[0]=d-g*o,i[4]=-s*f,i[8]=v+x*o,i[1]=x+v*o,i[5]=s*h,i[9]=g-d*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(t.order==="ZYX"){let d=s*h,x=s*f,v=o*h,g=o*f;i[0]=l*h,i[4]=v*c-x,i[8]=d*c+g,i[1]=l*f,i[5]=g*c+d,i[9]=x*c-v,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(t.order==="YZX"){let d=s*l,x=s*c,v=o*l,g=o*c;i[0]=l*h,i[4]=g-d*f,i[8]=v*f+x,i[1]=f,i[5]=s*h,i[9]=-o*h,i[2]=-c*h,i[6]=x*f+v,i[10]=d-g*f}else if(t.order==="XZY"){let d=s*l,x=s*c,v=o*l,g=o*c;i[0]=l*h,i[4]=-f,i[8]=c*h,i[1]=d*f+g,i[5]=s*h,i[9]=x*f-v,i[2]=v*f-x,i[6]=o*h,i[10]=g*f+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jv,t,qv)}lookAt(t,i,r){let n=this.elements;return Zi.subVectors(t,i),Zi.lengthSq()===0&&(Zi.z=1),Zi.normalize(),An.crossVectors(r,Zi),An.lengthSq()===0&&(Math.abs(r.z)===1?Zi.x+=1e-4:Zi.z+=1e-4,Zi.normalize(),An.crossVectors(r,Zi)),An.normalize(),tl.crossVectors(Zi,An),n[0]=An.x,n[4]=tl.x,n[8]=Zi.x,n[1]=An.y,n[5]=tl.y,n[9]=Zi.y,n[2]=An.z,n[6]=tl.z,n[10]=Zi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){let r=t.elements,n=i.elements,a=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],f=r[5],d=r[9],x=r[13],v=r[2],g=r[6],m=r[10],u=r[14],_=r[3],p=r[7],y=r[11],M=r[15],b=n[0],S=n[4],E=n[8],T=n[12],w=n[1],C=n[5],R=n[9],A=n[13],L=n[2],I=n[6],P=n[10],F=n[14],k=n[3],O=n[7],V=n[11],$=n[15];return a[0]=s*b+o*w+l*L+c*k,a[4]=s*S+o*C+l*I+c*O,a[8]=s*E+o*R+l*P+c*V,a[12]=s*T+o*A+l*F+c*$,a[1]=h*b+f*w+d*L+x*k,a[5]=h*S+f*C+d*I+x*O,a[9]=h*E+f*R+d*P+x*V,a[13]=h*T+f*A+d*F+x*$,a[2]=v*b+g*w+m*L+u*k,a[6]=v*S+g*C+m*I+u*O,a[10]=v*E+g*R+m*P+u*V,a[14]=v*T+g*A+m*F+u*$,a[3]=_*b+p*w+y*L+M*k,a[7]=_*S+p*C+y*I+M*O,a[11]=_*E+p*R+y*P+M*V,a[15]=_*T+p*A+y*F+M*$,this}multiplyScalar(t){let i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){let t=this.elements,i=t[0],r=t[4],n=t[8],a=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],x=t[14],v=t[3],g=t[7],m=t[11],u=t[15];return v*(+a*l*f-n*c*f-a*o*d+r*c*d+n*o*x-r*l*x)+g*(+i*l*x-i*c*d+a*s*d-n*s*x+n*c*h-a*l*h)+m*(+i*c*f-i*o*x-a*s*f+r*s*x+a*o*h-r*c*h)+u*(-n*o*h-i*l*f+i*o*d+n*s*f-r*s*d+r*l*h)}transpose(){let t=this.elements,i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,r){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=i,n[14]=r),this}invert(){let t=this.elements,i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],x=t[11],v=t[12],g=t[13],m=t[14],u=t[15],_=f*m*c-g*d*c+g*l*x-o*m*x-f*l*u+o*d*u,p=v*d*c-h*m*c-v*l*x+s*m*x+h*l*u-s*d*u,y=h*g*c-v*f*c+v*o*x-s*g*x-h*o*u+s*f*u,M=v*f*l-h*g*l-v*o*d+s*g*d+h*o*m-s*f*m,b=i*_+r*p+n*y+a*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/b;return t[0]=_*S,t[1]=(g*d*a-f*m*a-g*n*x+r*m*x+f*n*u-r*d*u)*S,t[2]=(o*m*a-g*l*a+g*n*c-r*m*c-o*n*u+r*l*u)*S,t[3]=(f*l*a-o*d*a-f*n*c+r*d*c+o*n*x-r*l*x)*S,t[4]=p*S,t[5]=(h*m*a-v*d*a+v*n*x-i*m*x-h*n*u+i*d*u)*S,t[6]=(v*l*a-s*m*a-v*n*c+i*m*c+s*n*u-i*l*u)*S,t[7]=(s*d*a-h*l*a+h*n*c-i*d*c-s*n*x+i*l*x)*S,t[8]=y*S,t[9]=(v*f*a-h*g*a-v*r*x+i*g*x+h*r*u-i*f*u)*S,t[10]=(s*g*a-v*o*a+v*r*c-i*g*c-s*r*u+i*o*u)*S,t[11]=(h*o*a-s*f*a-h*r*c+i*f*c+s*r*x-i*o*x)*S,t[12]=M*S,t[13]=(h*g*n-v*f*n+v*r*d-i*g*d-h*r*m+i*f*m)*S,t[14]=(v*o*n-s*g*n-v*r*l+i*g*l+s*r*m-i*o*m)*S,t[15]=(s*f*n-h*o*n+h*r*l-i*f*l-s*r*d+i*o*d)*S,this}scale(t){let i=this.elements,r=t.x,n=t.y,a=t.z;return i[0]*=r,i[4]*=n,i[8]*=a,i[1]*=r,i[5]*=n,i[9]*=a,i[2]*=r,i[6]*=n,i[10]*=a,i[3]*=r,i[7]*=n,i[11]*=a,this}getMaxScaleOnAxis(){let t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],r=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,r,n))}makeTranslation(t,i,r){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(t){let i=Math.cos(t),r=Math.sin(t);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(t){let i=Math.cos(t),r=Math.sin(t);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){let r=Math.cos(i),n=Math.sin(i),a=1-r,s=t.x,o=t.y,l=t.z,c=a*s,h=a*o;return this.set(c*s+r,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+r,h*l-n*s,0,c*l-n*o,h*l+n*s,a*l*l+r,0,0,0,0,1),this}makeScale(t,i,r){return this.set(t,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(t,i,r,n,a,s){return this.set(1,r,a,0,t,1,s,0,i,n,1,0,0,0,0,1),this}compose(t,i,r){let n=this.elements,a=i._x,s=i._y,o=i._z,l=i._w,c=a+a,h=s+s,f=o+o,d=a*c,x=a*h,v=a*f,g=s*h,m=s*f,u=o*f,_=l*c,p=l*h,y=l*f,M=r.x,b=r.y,S=r.z;return n[0]=(1-(g+u))*M,n[1]=(x+y)*M,n[2]=(v-p)*M,n[3]=0,n[4]=(x-y)*b,n[5]=(1-(d+u))*b,n[6]=(m+_)*b,n[7]=0,n[8]=(v+p)*S,n[9]=(m-_)*S,n[10]=(1-(d+g))*S,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,i,r){let n=this.elements,a=Ua.set(n[0],n[1],n[2]).length(),s=Ua.set(n[4],n[5],n[6]).length(),o=Ua.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],pr.copy(this);let l=1/a,c=1/s,h=1/o;return pr.elements[0]*=l,pr.elements[1]*=l,pr.elements[2]*=l,pr.elements[4]*=c,pr.elements[5]*=c,pr.elements[6]*=c,pr.elements[8]*=h,pr.elements[9]*=h,pr.elements[10]*=h,i.setFromRotationMatrix(pr),r.x=a,r.y=s,r.z=o,this}makePerspective(t,i,r,n,a,s,o=Er,l=!1){let c=this.elements,h=2*a/(i-t),f=2*a/(r-n),d=(i+t)/(i-t),x=(r+n)/(r-n),v,g;if(l)v=a/(s-a),g=s*a/(s-a);else if(o===Er)v=-(s+a)/(s-a),g=-2*s*a/(s-a);else if(o===Il)v=-s/(s-a),g=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=x,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,i,r,n,a,s,o=Er,l=!1){let c=this.elements,h=2/(i-t),f=2/(r-n),d=-(i+t)/(i-t),x=-(r+n)/(r-n),v,g;if(l)v=1/(s-a),g=s/(s-a);else if(o===Er)v=-2/(s-a),g=-(s+a)/(s-a);else if(o===Il)v=-1/(s-a),g=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=x,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let i=this.elements,r=t.elements;for(let n=0;n<16;n++)if(i[n]!==r[n])return!1;return!0}fromArray(t,i=0){for(let r=0;r<16;r++)this.elements[r]=t[r+i];return this}toArray(t=[],i=0){let r=this.elements;return t[i]=r[0],t[i+1]=r[1],t[i+2]=r[2],t[i+3]=r[3],t[i+4]=r[4],t[i+5]=r[5],t[i+6]=r[6],t[i+7]=r[7],t[i+8]=r[8],t[i+9]=r[9],t[i+10]=r[10],t[i+11]=r[11],t[i+12]=r[12],t[i+13]=r[13],t[i+14]=r[14],t[i+15]=r[15],t}},Ua=new Z,pr=new kt,jv=new Z(0,0,0),qv=new Z(1,1,1),An=new Z,tl=new Z,Zi=new Z,Qf=new kt,ep=new vr,Cr=class dm{constructor(t=0,i=0,r=0,n=dm.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=r,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,r,n=this._order){return this._x=t,this._y=i,this._z=r,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,r=!0){let n=t.elements,a=n[0],s=n[4],o=n[8],l=n[1],c=n[5],h=n[9],f=n[2],d=n[6],x=n[10];switch(i){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,x),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,x),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,a),this._z=0);break;case"ZXY":this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,x),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-St(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,x),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,a)):(this._x=0,this._y=Math.atan2(o,x));break;case"XZY":this._z=Math.asin(-St(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,r){return Qf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qf,i,r)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return ep.setFromEuler(this),this.setFromQuaternion(ep,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cr.DEFAULT_ORDER="XYZ";var fm=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Xv=0,tp=new Z,ka=new vr,Jr=new kt,il=new Z,Zs=new Z,Zv=new Z,Yv=new vr,ip=new Z(1,0,0),rp=new Z(0,1,0),np=new Z(0,0,1),ap={type:"added"},Kv={type:"removed"},Na={type:"childadded",child:null},Eu={type:"childremoved",child:null},Oi=class Al extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xv++}),this.uuid=Un(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Al.DEFAULT_UP.clone();let t=new Z,i=new Cr,r=new vr,n=new Z(1,1,1);function a(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(a),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new kt},normalMatrix:{value:new ut}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=Al.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Al.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return ka.setFromAxisAngle(t,i),this.quaternion.multiply(ka),this}rotateOnWorldAxis(t,i){return ka.setFromAxisAngle(t,i),this.quaternion.premultiply(ka),this}rotateX(t){return this.rotateOnAxis(ip,t)}rotateY(t){return this.rotateOnAxis(rp,t)}rotateZ(t){return this.rotateOnAxis(np,t)}translateOnAxis(t,i){return tp.copy(t).applyQuaternion(this.quaternion),this.position.add(tp.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(ip,t)}translateY(t){return this.translateOnAxis(rp,t)}translateZ(t){return this.translateOnAxis(np,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jr.copy(this.matrixWorld).invert())}lookAt(t,i,r){t.isVector3?il.copy(t):il.set(t,i,r);let n=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jr.lookAt(Zs,il,this.up):Jr.lookAt(il,Zs,this.up),this.quaternion.setFromRotationMatrix(Jr),n&&(Jr.extractRotation(n.matrixWorld),ka.setFromRotationMatrix(Jr),this.quaternion.premultiply(ka.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ap),Na.child=t,this.dispatchEvent(Na),Na.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(Kv),Eu.child=t,this.dispatchEvent(Eu),Eu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ap),Na.child=t,this.dispatchEvent(Na),Na.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let r=0,n=this.children.length;r<n;r++){let a=this.children[r].getObjectByProperty(t,i);if(a!==void 0)return a}}getObjectsByProperty(t,i,r=[]){this[t]===i&&r.push(this);let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(t,i,r);return r}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,Zv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Yv,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(t){t(this);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].traverseVisible(t)}traverseAncestors(t){let i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let i=this.children;for(let r=0,n=i.length;r<n;r++)i[r].updateMatrixWorld(t)}updateWorldMatrix(t,i){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){let i=t===void 0||typeof t=="string",r={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];a(t.shapes,f)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(a(t.animations,l))}}if(i){let o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),f=s(t.shapes),d=s(t.skeletons),x=s(t.animations),v=s(t.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),f.length>0&&(r.shapes=f),d.length>0&&(r.skeletons=d),x.length>0&&(r.animations=x),v.length>0&&(r.nodes=v)}return r.object=n,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let r=0;r<t.children.length;r++){let n=t.children[r];this.add(n.clone())}return this}};Oi.DEFAULT_UP=new Z(0,1,0);Oi.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mr=new Z,Qr=new Z,Au=new Z,en=new Z,Fa=new Z,za=new Z,sp=new Z,Cu=new Z,Ru=new Z,Lu=new Z,Iu=new At,Pu=new At,Du=new At,qa=class Xa{constructor(t=new Z,i=new Z,r=new Z){this.a=t,this.b=i,this.c=r}static getNormal(t,i,r,n){n.subVectors(r,i),mr.subVectors(t,i),n.cross(mr);let a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,i,r,n,a){mr.subVectors(n,i),Qr.subVectors(r,i),Au.subVectors(t,i);let s=mr.dot(mr),o=mr.dot(Qr),l=mr.dot(Au),c=Qr.dot(Qr),h=Qr.dot(Au),f=s*c-o*o;if(f===0)return a.set(0,0,0),null;let d=1/f,x=(c*l-o*h)*d,v=(s*h-o*l)*d;return a.set(1-x-v,v,x)}static containsPoint(t,i,r,n){return this.getBarycoord(t,i,r,n,en)===null?!1:en.x>=0&&en.y>=0&&en.x+en.y<=1}static getInterpolation(t,i,r,n,a,s,o,l){return this.getBarycoord(t,i,r,n,en)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,en.x),l.addScaledVector(s,en.y),l.addScaledVector(o,en.z),l)}static getInterpolatedAttribute(t,i,r,n,a,s){return Iu.setScalar(0),Pu.setScalar(0),Du.setScalar(0),Iu.fromBufferAttribute(t,i),Pu.fromBufferAttribute(t,r),Du.fromBufferAttribute(t,n),s.setScalar(0),s.addScaledVector(Iu,a.x),s.addScaledVector(Pu,a.y),s.addScaledVector(Du,a.z),s}static isFrontFacing(t,i,r,n){return mr.subVectors(r,i),Qr.subVectors(t,i),mr.cross(Qr).dot(n)<0}set(t,i,r){return this.a.copy(t),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(t,i,r,n){return this.a.copy(t[i]),this.b.copy(t[r]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,i,r,n){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,r),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mr.subVectors(this.c,this.b),Qr.subVectors(this.a,this.b),mr.cross(Qr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Xa.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return Xa.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,r,n,a){return Xa.getInterpolation(t,this.a,this.b,this.c,i,r,n,a)}containsPoint(t){return Xa.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Xa.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){let r=this.a,n=this.b,a=this.c,s,o;Fa.subVectors(n,r),za.subVectors(a,r),Cu.subVectors(t,r);let l=Fa.dot(Cu),c=za.dot(Cu);if(l<=0&&c<=0)return i.copy(r);Ru.subVectors(t,n);let h=Fa.dot(Ru),f=za.dot(Ru);if(h>=0&&f<=h)return i.copy(n);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),i.copy(r).addScaledVector(Fa,s);Lu.subVectors(t,a);let x=Fa.dot(Lu),v=za.dot(Lu);if(v>=0&&x<=v)return i.copy(a);let g=x*c-l*v;if(g<=0&&c>=0&&v<=0)return o=c/(c-v),i.copy(r).addScaledVector(za,o);let m=h*v-x*f;if(m<=0&&f-h>=0&&x-v>=0)return sp.subVectors(a,n),o=(f-h)/(f-h+(x-v)),i.copy(n).addScaledVector(sp,o);let u=1/(m+g+d);return s=g*u,o=d*u,i.copy(r).addScaledVector(Fa,s).addScaledVector(za,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},pm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cn={h:0,s:0,l:0},rl={h:0,s:0,l:0};function Uu(e,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?e+(t-e)*6*i:i<1/2?t:i<2/3?e+(t-e)*6*(2/3-i):e}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=li){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=It.workingColorSpace){return this.r=e,this.g=t,this.b=i,It.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=It.workingColorSpace){if(e=Nv(e,1),t=St(t,0,1),i=St(i,0,1),t===0)this.r=this.g=this.b=i;else{let n=i<=.5?i*(1+t):i+t-i*t,a=2*i-n;this.r=Uu(a,n,e+1/3),this.g=Uu(a,n,e),this.b=Uu(a,n,e-1/3)}return It.colorSpaceToWorking(this,r),this}setStyle(e,t=li){function i(n){n!==void 0&&parseFloat(n)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let n,a=r[1],s=r[2];switch(a){case"rgb":case"rgba":if(n=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setRGB(Math.min(255,parseInt(n[1],10))/255,Math.min(255,parseInt(n[2],10))/255,Math.min(255,parseInt(n[3],10))/255,t);if(n=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setRGB(Math.min(100,parseInt(n[1],10))/100,Math.min(100,parseInt(n[2],10))/100,Math.min(100,parseInt(n[3],10))/100,t);break;case"hsl":case"hsla":if(n=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(n[4]),this.setHSL(parseFloat(n[1])/360,parseFloat(n[2])/100,parseFloat(n[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],a=n.length;if(a===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(n,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=li){let i=pm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nn(e.r),this.g=nn(e.g),this.b=nn(e.b),this}copyLinearToSRGB(e){return this.r=Ja(e.r),this.g=Ja(e.g),this.b=Ja(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=li){return It.workingToColorSpace(Di.copy(this),e),Math.round(St(Di.r*255,0,255))*65536+Math.round(St(Di.g*255,0,255))*256+Math.round(St(Di.b*255,0,255))}getHexString(e=li){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(Di.copy(this),t);let i=Di.r,r=Di.g,n=Di.b,a=Math.max(i,r,n),s=Math.min(i,r,n),o,l,c=(s+a)/2;if(s===a)o=0,l=0;else{let h=a-s;switch(l=c<=.5?h/(a+s):h/(2-a-s),a){case i:o=(r-n)/h+(r<n?6:0);break;case r:o=(n-i)/h+2;break;case n:o=(i-r)/h+4;break}o/=6}return e.h=o,e.s=l,e.l=c,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(Di.copy(this),t),e.r=Di.r,e.g=Di.g,e.b=Di.b,e}getStyle(e=li){It.workingToColorSpace(Di.copy(this),e);let t=Di.r,i=Di.g,r=Di.b;return e!==li?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Cn),this.setHSL(Cn.h+e,Cn.s+t,Cn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Cn),e.getHSL(rl);let i=gu(Cn.h,rl.h,t),r=gu(Cn.s,rl.s,t),n=gu(Cn.l,rl.l,t);return this.setHSL(i,r,n),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,n=e.elements;return this.r=n[0]*t+n[3]*i+n[6]*r,this.g=n[1]*t+n[4]*i+n[7]*r,this.b=n[2]*t+n[5]*i+n[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Di=new ke;ke.NAMES=pm;var Jv=0,oa=class extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jv++}),this.uuid=Un(),this.name="",this.type="Material",this.blending=Pn,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zu,this.blendDst=Yu,this.blendEquation=ia,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Qa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Pn&&(i.blending=this.blending),this.side!==kn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zu&&(i.blendSrc=this.blendSrc),this.blendDst!==Yu&&(i.blendDst=this.blendDst),this.blendEquation!==ia&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Qa&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ra&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ra&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ra&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(n){let a=[];for(let s in n){let o=n[s];delete o.metadata,a.push(o)}return a}if(t){let n=r(e.textures),a=r(e.images);n.length>0&&(i.textures=n),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let n=0;n!==r;++n)i[n]=t[n].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ln=class extends oa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},oi=new Z,nl=new ct,Qv=0,Qt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Fh,this.updateRanges=[],this.gpuType=rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,n=this.itemSize;r<n;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)nl.fromBufferAttribute(this,t),nl.applyMatrix3(e),this.setXY(t,nl.x,nl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyMatrix3(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyMatrix4(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.applyNormalMatrix(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)oi.fromBufferAttribute(this,t),oi.transformDirection(e),this.setXYZ(t,oi.x,oi.y,oi.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Tr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ot(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),i=Ot(i,this.array),r=Ot(r,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=n,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fh&&(e.usage=this.usage),e}},mm=class extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},gm=class extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ht=class extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},ex=0,rr=new kt,ku=new Oi,Oa=new Z,Yi=new sa,Ys=new sa,vi=new Z,ti=class vm extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Un(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lm(t)?gm:mm)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,r=0){this.groups.push({start:t,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let a=new ut().getNormalMatrix(t);r.applyNormalMatrix(a),r.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rr.makeRotationFromQuaternion(t),this.applyMatrix4(rr),this}rotateX(t){return rr.makeRotationX(t),this.applyMatrix4(rr),this}rotateY(t){return rr.makeRotationY(t),this.applyMatrix4(rr),this}rotateZ(t){return rr.makeRotationZ(t),this.applyMatrix4(rr),this}translate(t,i,r){return rr.makeTranslation(t,i,r),this.applyMatrix4(rr),this}scale(t,i,r){return rr.makeScale(t,i,r),this.applyMatrix4(rr),this}lookAt(t){return ku.lookAt(t),ku.updateMatrix(),this.applyMatrix4(ku.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oa).negate(),this.translate(Oa.x,Oa.y,Oa.z),this}setFromPoints(t){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let n=0,a=t.length;n<a;n++){let s=t[n];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ht(r,3))}else{let r=Math.min(t.length,i.count);for(let n=0;n<r;n++){let a=t[n];i.setXYZ(n,a.x,a.y,a.z||0)}t.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let r=0,n=i.length;r<n;r++){let a=i[r];Yi.setFromBufferAttribute(a),this.morphTargetsRelative?(vi.addVectors(this.boundingBox.min,Yi.min),this.boundingBox.expandByPoint(vi),vi.addVectors(this.boundingBox.max,Yi.max),this.boundingBox.expandByPoint(vi)):(this.boundingBox.expandByPoint(Yi.min),this.boundingBox.expandByPoint(Yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nl);let t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let r=this.boundingSphere.center;if(Yi.setFromBufferAttribute(t),i)for(let a=0,s=i.length;a<s;a++){let o=i[a];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(vi.addVectors(Yi.min,Ys.min),Yi.expandByPoint(vi),vi.addVectors(Yi.max,Ys.max),Yi.expandByPoint(vi)):(Yi.expandByPoint(Ys.min),Yi.expandByPoint(Ys.max))}Yi.getCenter(r);let n=0;for(let a=0,s=t.count;a<s;a++)vi.fromBufferAttribute(t,a),n=Math.max(n,r.distanceToSquared(vi));if(i)for(let a=0,s=i.length;a<s;a++){let o=i[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)vi.fromBufferAttribute(o,c),l&&(Oa.fromBufferAttribute(t,c),vi.add(Oa)),n=Math.max(n,r.distanceToSquared(vi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,n=i.normal,a=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<r.count;E++)o[E]=new Z,l[E]=new Z;let c=new Z,h=new Z,f=new Z,d=new ct,x=new ct,v=new ct,g=new Z,m=new Z;function u(E,T,w){c.fromBufferAttribute(r,E),h.fromBufferAttribute(r,T),f.fromBufferAttribute(r,w),d.fromBufferAttribute(a,E),x.fromBufferAttribute(a,T),v.fromBufferAttribute(a,w),h.sub(c),f.sub(c),x.sub(d),v.sub(d);let C=1/(x.x*v.y-v.x*x.y);isFinite(C)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(f,-x.y).multiplyScalar(C),m.copy(f).multiplyScalar(x.x).addScaledVector(h,-v.x).multiplyScalar(C),o[E].add(g),o[T].add(g),o[w].add(g),l[E].add(m),l[T].add(m),l[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let E=0,T=_.length;E<T;++E){let w=_[E],C=w.start,R=w.count;for(let A=C,L=C+R;A<L;A+=3)u(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let p=new Z,y=new Z,M=new Z,b=new Z;function S(E){M.fromBufferAttribute(n,E),b.copy(M);let T=o[E];p.copy(T),p.sub(M.multiplyScalar(M.dot(T))).normalize(),y.crossVectors(b,T);let w=y.dot(l[E])<0?-1:1;s.setXYZW(E,p.x,p.y,p.z,w)}for(let E=0,T=_.length;E<T;++E){let w=_[E],C=w.start,R=w.count;for(let A=C,L=C+R;A<L;A+=3)S(t.getX(A+0)),S(t.getX(A+1)),S(t.getX(A+2))}}computeVertexNormals(){let t=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Qt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,x=r.count;d<x;d++)r.setXYZ(d,0,0,0);let n=new Z,a=new Z,s=new Z,o=new Z,l=new Z,c=new Z,h=new Z,f=new Z;if(t)for(let d=0,x=t.count;d<x;d+=3){let v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(i,v),a.fromBufferAttribute(i,g),s.fromBufferAttribute(i,m),h.subVectors(s,a),f.subVectors(n,a),h.cross(f),o.fromBufferAttribute(r,v),l.fromBufferAttribute(r,g),c.fromBufferAttribute(r,m),o.add(h),l.add(h),c.add(h),r.setXYZ(v,o.x,o.y,o.z),r.setXYZ(g,l.x,l.y,l.z),r.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,x=i.count;d<x;d+=3)n.fromBufferAttribute(i,d+0),a.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),h.subVectors(s,a),f.subVectors(n,a),h.cross(f),r.setXYZ(d+0,h.x,h.y,h.z),r.setXYZ(d+1,h.x,h.y,h.z),r.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let i=0,r=t.count;i<r;i++)vi.fromBufferAttribute(t,i),vi.normalize(),t.setXYZ(i,vi.x,vi.y,vi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),x=0,v=0;for(let g=0,m=l.length;g<m;g++){o.isInterleavedBufferAttribute?x=l[g]*o.data.stride+o.offset:x=l[g]*h;for(let u=0;u<h;u++)d[v++]=c[x++]}return new Qt(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new vm,r=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,r);i.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],x=t(d,r);l.push(x)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let x=c[f];h.push(x.toJSON(t.data))}h.length>0&&(n[l]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=t.name;let r=t.index;r!==null&&this.setIndex(r.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(i))}let a=t.morphAttributes;for(let c in a){let h=[],f=a[c];for(let d=0,x=f.length;d<x;d++)h.push(f[d].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let s=t.groups;for(let c=0,h=s.length;c<h;c++){let f=s[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},op=new kt,Yn=new hm,al=new Nl,lp=new Z,sl=new Z,ol=new Z,ll=new Z,Nu=new Z,cl=new Z,cp=new Z,ul=new Z,Pt=class extends Oi{constructor(e=new ti,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,n=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let s=this.morphTargetInfluences;if(n&&s){cl.set(0,0,0);for(let o=0,l=n.length;o<l;o++){let c=s[o],h=n[o];c!==0&&(Nu.fromBufferAttribute(h,e),a?cl.addScaledVector(Nu,c):cl.addScaledVector(Nu.sub(t),c))}t.add(cl)}return t}raycast(e,t){let i=this.geometry,r=this.material,n=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(n),Yn.copy(e.ray).recast(e.near),!(al.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(al,lp)===null||Yn.origin.distanceToSquared(lp)>(e.far-e.near)**2))&&(op.copy(n).invert(),Yn.copy(e.ray).applyMatrix4(op),!(i.boundingBox!==null&&Yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Yn)))}_computeIntersections(e,t,i){let r,n=this.geometry,a=this.material,s=n.index,o=n.attributes.position,l=n.attributes.uv,c=n.attributes.uv1,h=n.attributes.normal,f=n.groups,d=n.drawRange;if(s!==null)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let g=f[x],m=a[g.materialIndex],u=Math.max(g.start,d.start),_=Math.min(s.count,Math.min(g.start+g.count,d.start+d.count));for(let p=u,y=_;p<y;p+=3){let M=s.getX(p),b=s.getX(p+1),S=s.getX(p+2);r=hl(this,m,e,i,l,c,h,M,b,S),r&&(r.faceIndex=Math.floor(p/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),v=Math.min(s.count,d.start+d.count);for(let g=x,m=v;g<m;g+=3){let u=s.getX(g),_=s.getX(g+1),p=s.getX(g+2);r=hl(this,a,e,i,l,c,h,u,_,p),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){let g=f[x],m=a[g.materialIndex],u=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let p=u,y=_;p<y;p+=3){let M=p,b=p+1,S=p+2;r=hl(this,m,e,i,l,c,h,M,b,S),r&&(r.faceIndex=Math.floor(p/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=x,m=v;g<m;g+=3){let u=g,_=g+1,p=g+2;r=hl(this,a,e,i,l,c,h,u,_,p),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function tx(e,t,i,r,n,a,s,o){let l;if(t.side===xi?l=r.intersectTriangle(s,a,n,!0,o):l=r.intersectTriangle(n,a,s,t.side===kn,o),l===null)return null;ul.copy(o),ul.applyMatrix4(e.matrixWorld);let c=i.ray.origin.distanceTo(ul);return c<i.near||c>i.far?null:{distance:c,point:ul.clone(),object:e}}function hl(e,t,i,r,n,a,s,o,l,c){e.getVertexPosition(o,sl),e.getVertexPosition(l,ol),e.getVertexPosition(c,ll);let h=tx(e,t,i,r,sl,ol,ll,cp);if(h){let f=new Z;qa.getBarycoord(cp,sl,ol,ll,f),n&&(h.uv=qa.getInterpolatedAttribute(n,o,l,c,f,new ct)),a&&(h.uv1=qa.getInterpolatedAttribute(a,o,l,c,f,new ct)),s&&(h.normal=qa.getInterpolatedAttribute(s,o,l,c,f,new Z),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new Z,materialIndex:0};qa.getNormal(sl,ol,ll,d.normal),h.face=d,h.barycoord=f}return h}var co=class xm extends ti{constructor(t=1,i=1,r=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:r,widthSegments:n,heightSegments:a,depthSegments:s};let o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=0,x=0;v("z","y","x",-1,-1,r,i,t,s,a,0),v("z","y","x",1,-1,r,i,-t,s,a,1),v("x","z","y",1,1,t,r,i,n,s,2),v("x","z","y",1,-1,t,r,-i,n,s,3),v("x","y","z",1,-1,t,i,r,n,a,4),v("x","y","z",-1,-1,t,i,-r,n,a,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(f,2));function v(g,m,u,_,p,y,M,b,S,E,T){let w=y/S,C=M/E,R=y/2,A=M/2,L=b/2,I=S+1,P=E+1,F=0,k=0,O=new Z;for(let V=0;V<P;V++){let $=V*C-A;for(let Y=0;Y<I;Y++){let he=Y*w-R;O[g]=he*_,O[m]=$*p,O[u]=L,c.push(O.x,O.y,O.z),O[g]=0,O[m]=0,O[u]=b>0?1:-1,h.push(O.x,O.y,O.z),f.push(Y/S),f.push(1-V/E),F+=1}}for(let V=0;V<E;V++)for(let $=0;$<S;$++){let Y=d+$+I*V,he=d+$+I*(V+1),le=d+($+1)+I*(V+1),X=d+($+1)+I*V;l.push(Y,he,X),l.push(he,le,X),k+=6}o.addGroup(x,k,T),x+=k,d+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xm(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(e){let t={};for(let i in e){t[i]={};for(let r in e[i]){let n=e[i][r];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][r]=null):t[i][r]=n.clone():Array.isArray(n)?t[i][r]=n.slice():t[i][r]=n}}return t}function zi(e){let t={};for(let i=0;i<e.length;i++){let r=rs(e[i]);for(let n in r)t[n]=r[n]}return t}function ix(e){let t=[];for(let i=0;i<e.length;i++)t.push(e[i].clone());return t}function _m(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:It.workingColorSpace}var rx={clone:rs,merge:zi},nx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ax=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ei=class extends oa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nx,this.fragmentShader=ax,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=ix(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let n=this.uniforms[r].value;n&&n.isTexture?t.uniforms[r]={type:"t",value:n.toJSON(e).uuid}:n&&n.isColor?t.uniforms[r]={type:"c",value:n.getHex()}:n&&n.isVector2?t.uniforms[r]={type:"v2",value:n.toArray()}:n&&n.isVector3?t.uniforms[r]={type:"v3",value:n.toArray()}:n&&n.isVector4?t.uniforms[r]={type:"v4",value:n.toArray()}:n&&n.isMatrix3?t.uniforms[r]={type:"m3",value:n.toArray()}:n&&n.isMatrix4?t.uniforms[r]={type:"m4",value:n.toArray()}:t.uniforms[r]={value:n}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ym=class extends Oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Er,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rn=new Z,up=new ct,hp=new ct,nr=class extends ym{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zh*2*Math.atan(Math.tan(mu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Rn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rn.x,Rn.y).multiplyScalar(-e/Rn.z),Rn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Rn.x,Rn.y).multiplyScalar(-e/Rn.z)}getViewSize(e,t){return this.getViewBounds(e,up,hp),t.subVectors(hp,up)}setViewOffset(e,t,i,r,n,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mu*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,n=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,l=a.fullHeight;n+=a.offsetX*r/o,t-=a.offsetY*i/l,r*=a.width/o,i*=a.height/l}let s=this.filmOffset;s!==0&&(n+=e*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(n,n+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ha=-90,Ba=1,sx=class extends Oi{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new nr(Ha,Ba,e,t);r.layers=this.layers,this.add(r);let n=new nr(Ha,Ba,e,t);n.layers=this.layers,this.add(n);let a=new nr(Ha,Ba,e,t);a.layers=this.layers,this.add(a);let s=new nr(Ha,Ba,e,t);s.layers=this.layers,this.add(s);let o=new nr(Ha,Ba,e,t);o.layers=this.layers,this.add(o);let l=new nr(Ha,Ba,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,n,a,s,o]=t;for(let l of t)this.remove(l);if(e===Er)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),n.up.set(0,0,-1),n.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Il)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),n.up.set(0,0,1),n.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[n,a,s,o,l,c]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,n),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,s),e.setRenderTarget(i,3,r),e.render(t,o),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,c),e.setRenderTarget(h,f,d),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},bm=class extends xr{constructor(e=[],t=es,i,r,n,a,s,o,l,c){super(e,t,i,r,n,a,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ox=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new bm(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new co(5,5,5),n=new ei({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xi,blending:In});n.uniforms.tEquirect.value=t;let a=new Pt(r,n),s=t.minFilter;return t.minFilter===aa&&(t.minFilter=ar),new sx(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let n=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(n)}},Ya=class extends Oi{constructor(){super(),this.isGroup=!0,this.type="Group"}},lx={type:"move"},Fu=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ya,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ya,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ya,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,n=null,a=null,s=this._targetRay,o=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=c.position.distanceTo(h.position),d=.02,x=.005;l.inputState.pinching&&f>d+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(n=t.getPose(e.gripSpace,i),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&n!==null&&(r=n),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(lx)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ya;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Mm=class Sm{constructor(t,i=1,r=1e3){this.isFog=!0,this.name="",this.color=new ke(t),this.near=i,this.far=r}clone(){return new Sm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},as=class extends Oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cr,this.environmentIntensity=1,this.environmentRotation=new Cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},cx=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fh,this.updateRanges=[],this.version=0,this.uuid=Un()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,n=this.stride;r<n;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Un()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fi=new Z,dp=class wm{constructor(t,i,r,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=i,this.offset=r,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let i=0,r=this.data.count;i<r;i++)Fi.fromBufferAttribute(this,i),Fi.applyMatrix4(t),this.setXYZ(i,Fi.x,Fi.y,Fi.z);return this}applyNormalMatrix(t){for(let i=0,r=this.count;i<r;i++)Fi.fromBufferAttribute(this,i),Fi.applyNormalMatrix(t),this.setXYZ(i,Fi.x,Fi.y,Fi.z);return this}transformDirection(t){for(let i=0,r=this.count;i<r;i++)Fi.fromBufferAttribute(this,i),Fi.transformDirection(t),this.setXYZ(i,Fi.x,Fi.y,Fi.z);return this}getComponent(t,i){let r=this.array[t*this.data.stride+this.offset+i];return this.normalized&&(r=Tr(r,this.array)),r}setComponent(t,i,r){return this.normalized&&(r=Ot(r,this.array)),this.data.array[t*this.data.stride+this.offset+i]=r,this}setX(t,i){return this.normalized&&(i=Ot(i,this.array)),this.data.array[t*this.data.stride+this.offset]=i,this}setY(t,i){return this.normalized&&(i=Ot(i,this.array)),this.data.array[t*this.data.stride+this.offset+1]=i,this}setZ(t,i){return this.normalized&&(i=Ot(i,this.array)),this.data.array[t*this.data.stride+this.offset+2]=i,this}setW(t,i){return this.normalized&&(i=Ot(i,this.array)),this.data.array[t*this.data.stride+this.offset+3]=i,this}getX(t){let i=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(i=Tr(i,this.array)),i}getY(t){let i=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(i=Tr(i,this.array)),i}getZ(t){let i=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(i=Tr(i,this.array)),i}getW(t){let i=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(i=Tr(i,this.array)),i}setXY(t,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ot(i,this.array),r=Ot(r,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this}setXYZ(t,i,r,n){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ot(i,this.array),r=Ot(r,this.array),n=Ot(n,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=n,this}setXYZW(t,i,r,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(i=Ot(i,this.array),r=Ot(r,this.array),n=Ot(n,this.array),a=Ot(a,this.array)),this.data.array[t+0]=i,this.data.array[t+1]=r,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[n+a])}return new Qt(new this.array.constructor(i),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new wm(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let i=[];for(let r=0;r<this.count;r++){let n=r*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)i.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:i,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Yh=class extends oa{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Va,Ks=new Z,Ga=new Z,$a=new Z,Wa=new ct,Js=new ct,Tm=new kt,dl=new Z,Qs=new Z,fl=new Z,fp=new ct,zu=new ct,pp=new ct,Em=class extends Oi{constructor(e=new Yh){if(super(),this.isSprite=!0,this.type="Sprite",Va===void 0){Va=new ti;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new cx(t,5);Va.setIndex([0,1,2,0,2,3]),Va.setAttribute("position",new dp(i,3,0,!1)),Va.setAttribute("uv",new dp(i,2,3,!1))}this.geometry=Va,this.material=e,this.center=new ct(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ga.setFromMatrixScale(this.matrixWorld),Tm.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$a.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ga.multiplyScalar(-$a.z);let i=this.material.rotation,r,n;i!==0&&(n=Math.cos(i),r=Math.sin(i));let a=this.center;pl(dl.set(-.5,-.5,0),$a,a,Ga,r,n),pl(Qs.set(.5,-.5,0),$a,a,Ga,r,n),pl(fl.set(.5,.5,0),$a,a,Ga,r,n),fp.set(0,0),zu.set(1,0),pp.set(1,1);let s=e.ray.intersectTriangle(dl,Qs,fl,!1,Ks);if(s===null&&(pl(Qs.set(-.5,.5,0),$a,a,Ga,r,n),zu.set(0,1),s=e.ray.intersectTriangle(dl,fl,Qs,!1,Ks),s===null))return;let o=e.ray.origin.distanceTo(Ks);o<e.near||o>e.far||t.push({distance:o,point:Ks.clone(),uv:qa.getInterpolation(Ks,dl,Qs,fl,fp,zu,pp,new ct),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function pl(e,t,i,r,n,a){Wa.subVectors(e,i).addScalar(.5).multiply(r),n!==void 0?(Js.x=a*Wa.x-n*Wa.y,Js.y=n*Wa.x+a*Wa.y):Js.copy(Wa),e.copy(t),e.x+=Js.x,e.y+=Js.y,e.applyMatrix4(Tm)}var Am=class extends xr{constructor(e=null,t=1,i=1,r,n,a,s,o,l=Ki,c=Ki,h,f){super(null,a,s,o,l,c,r,n,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ou=new Z,ux=new Z,hx=new ut,ea=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ou.subVectors(i,t).cross(ux.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ou),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let n=-(e.start.dot(this.normal)+this.constant)/r;return n<0||n>1?null:t.copy(e.start).addScaledVector(i,n)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||hx.getNormalMatrix(e),r=this.coplanarPoint(Ou).applyMatrix4(e),n=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(n),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kn=new Nl,dx=new ct(.5,.5),ml=new Z,uo=class{constructor(e=new ea,t=new ea,i=new ea,r=new ea,n=new ea,a=new ea){this.planes=[e,t,i,r,n,a]}set(e,t,i,r,n,a){let s=this.planes;return s[0].copy(e),s[1].copy(t),s[2].copy(i),s[3].copy(r),s[4].copy(n),s[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Er,i=!1){let r=this.planes,n=e.elements,a=n[0],s=n[1],o=n[2],l=n[3],c=n[4],h=n[5],f=n[6],d=n[7],x=n[8],v=n[9],g=n[10],m=n[11],u=n[12],_=n[13],p=n[14],y=n[15];if(r[0].setComponents(l-a,d-c,m-x,y-u).normalize(),r[1].setComponents(l+a,d+c,m+x,y+u).normalize(),r[2].setComponents(l+s,d+h,m+v,y+_).normalize(),r[3].setComponents(l-s,d-h,m-v,y-_).normalize(),i)r[4].setComponents(o,f,g,p).normalize(),r[5].setComponents(l-o,d-f,m-g,y-p).normalize();else if(r[4].setComponents(l-o,d-f,m-g,y-p).normalize(),t===Er)r[5].setComponents(l+o,d+f,m+g,y+p).normalize();else if(t===Il)r[5].setComponents(o,f,g,p).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(e){Kn.center.set(0,0,0);let t=dx.distanceTo(e.center);return Kn.radius=.7071067811865476+t,Kn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let n=0;n<6;n++)if(t[n].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(ml.x=r.normal.x>0?e.max.x:e.min.x,ml.y=r.normal.y>0?e.max.y:e.min.y,ml.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ml)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fl=class extends oa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Dl=new Z,Ul=new Z,mp=new kt,eo=new hm,gl=new Nl,Hu=new Z,gp=new Z,fx=class extends Oi{constructor(e=new ti,t=new Fl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,n=t.count;r<n;r++)Dl.fromBufferAttribute(t,r-1),Ul.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Dl.distanceTo(Ul);e.setAttribute("lineDistance",new Ht(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,n=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gl.copy(i.boundingSphere),gl.applyMatrix4(r),gl.radius+=n,e.ray.intersectsSphere(gl)===!1)return;mp.copy(r).invert(),eo.copy(e.ray).applyMatrix4(mp);let s=n/((this.scale.x+this.scale.y+this.scale.z)/3),o=s*s,l=this.isLineSegments?2:1,c=i.index,h=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let x=f,v=d-1;x<v;x+=l){let g=c.getX(x),m=c.getX(x+1),u=vl(this,e,eo,o,g,m,x);u&&t.push(u)}if(this.isLineLoop){let x=c.getX(d-1),v=c.getX(f),g=vl(this,e,eo,o,x,v,d-1);g&&t.push(g)}}else{let f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let x=f,v=d-1;x<v;x+=l){let g=vl(this,e,eo,o,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=vl(this,e,eo,o,d-1,f,d-1);x&&t.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,n=i.length;r<n;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vl(e,t,i,r,n,a,s){let o=e.geometry.attributes.position;if(Dl.fromBufferAttribute(o,n),Ul.fromBufferAttribute(o,a),i.distanceSqToSegment(Dl,Ul,Hu,gp)>r)return;Hu.applyMatrix4(e.matrixWorld);let l=t.ray.origin.distanceTo(Hu);if(!(l<t.near||l>t.far))return{distance:l,point:gp.clone().applyMatrix4(e.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:e}}var vp=new Z,xp=new Z,Kh=class extends fx{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,n=t.count;r<n;r+=2)vp.fromBufferAttribute(t,r),xp.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+vp.distanceTo(xp);e.setAttribute("lineDistance",new Ht(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},zl=class extends xr{constructor(e,t,i=an,r,n,a,s=Ki,o=Ki,l,c=ao,h=1){if(c!==ao&&c!==so)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,n,a,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Cm=class extends xr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},la=class Rm extends ti{constructor(t=1,i=1,r=1,n=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:r,radialSegments:n,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),a=Math.floor(a);let h=[],f=[],d=[],x=[],v=0,g=[],m=r/2,u=0;_(),s===!1&&(t>0&&p(!0),i>0&&p(!1)),this.setIndex(h),this.setAttribute("position",new Ht(f,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(x,2));function _(){let y=new Z,M=new Z,b=0,S=(i-t)/r;for(let E=0;E<=a;E++){let T=[],w=E/a,C=w*(i-t)+t;for(let R=0;R<=n;R++){let A=R/n,L=A*l+o,I=Math.sin(L),P=Math.cos(L);M.x=C*I,M.y=-w*r+m,M.z=C*P,f.push(M.x,M.y,M.z),y.set(I,S,P).normalize(),d.push(y.x,y.y,y.z),x.push(A,1-w),T.push(v++)}g.push(T)}for(let E=0;E<n;E++)for(let T=0;T<a;T++){let w=g[T][E],C=g[T+1][E],R=g[T+1][E+1],A=g[T][E+1];(t>0||T!==0)&&(h.push(w,C,A),b+=3),(i>0||T!==a-1)&&(h.push(C,R,A),b+=3)}c.addGroup(u,b,0),u+=b}function p(y){let M=v,b=new ct,S=new Z,E=0,T=y===!0?t:i,w=y===!0?1:-1;for(let R=1;R<=n;R++)f.push(0,m*w,0),d.push(0,w,0),x.push(.5,.5),v++;let C=v;for(let R=0;R<=n;R++){let A=R/n*l+o,L=Math.cos(A),I=Math.sin(A);S.x=T*I,S.y=m*w,S.z=T*L,f.push(S.x,S.y,S.z),d.push(0,w,0),b.x=L*.5+.5,b.y=I*.5*w+.5,x.push(b.x,b.y),v++}for(let R=0;R<n;R++){let A=M+R,L=C+R;y===!0?h.push(L,L+1,A):h.push(L+1,L,A),E+=3}c.addGroup(u,E,y===!0?1:2),u+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rm(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},px=class Lm extends ti{constructor(t=[],i=[],r=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:i,radius:r,detail:n};let a=[],s=[];o(n),c(r),h(),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(a.slice(),3)),this.setAttribute("uv",new Ht(s,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let p=new Z,y=new Z,M=new Z;for(let b=0;b<i.length;b+=3)x(i[b+0],p),x(i[b+1],y),x(i[b+2],M),l(p,y,M,_)}function l(_,p,y,M){let b=M+1,S=[];for(let E=0;E<=b;E++){S[E]=[];let T=_.clone().lerp(y,E/b),w=p.clone().lerp(y,E/b),C=b-E;for(let R=0;R<=C;R++)R===0&&E===b?S[E][R]=T:S[E][R]=T.clone().lerp(w,R/C)}for(let E=0;E<b;E++)for(let T=0;T<2*(b-E)-1;T++){let w=Math.floor(T/2);T%2===0?(d(S[E][w+1]),d(S[E+1][w]),d(S[E][w])):(d(S[E][w+1]),d(S[E+1][w+1]),d(S[E+1][w]))}}function c(_){let p=new Z;for(let y=0;y<a.length;y+=3)p.x=a[y+0],p.y=a[y+1],p.z=a[y+2],p.normalize().multiplyScalar(_),a[y+0]=p.x,a[y+1]=p.y,a[y+2]=p.z}function h(){let _=new Z;for(let p=0;p<a.length;p+=3){_.x=a[p+0],_.y=a[p+1],_.z=a[p+2];let y=m(_)/2/Math.PI+.5,M=u(_)/Math.PI+.5;s.push(y,1-M)}v(),f()}function f(){for(let _=0;_<s.length;_+=6){let p=s[_+0],y=s[_+2],M=s[_+4],b=Math.max(p,y,M),S=Math.min(p,y,M);b>.9&&S<.1&&(p<.2&&(s[_+0]+=1),y<.2&&(s[_+2]+=1),M<.2&&(s[_+4]+=1))}}function d(_){a.push(_.x,_.y,_.z)}function x(_,p){let y=_*3;p.x=t[y+0],p.y=t[y+1],p.z=t[y+2]}function v(){let _=new Z,p=new Z,y=new Z,M=new Z,b=new ct,S=new ct,E=new ct;for(let T=0,w=0;T<a.length;T+=9,w+=6){_.set(a[T+0],a[T+1],a[T+2]),p.set(a[T+3],a[T+4],a[T+5]),y.set(a[T+6],a[T+7],a[T+8]),b.set(s[w+0],s[w+1]),S.set(s[w+2],s[w+3]),E.set(s[w+4],s[w+5]),M.copy(_).add(p).add(y).divideScalar(3);let C=m(M);g(b,w+0,_,C),g(S,w+2,p,C),g(E,w+4,y,C)}}function g(_,p,y,M){M<0&&_.x===1&&(s[p]=_.x-1),y.x===0&&y.z===0&&(s[p]=M/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function u(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lm(t.vertices,t.indices,t.radius,t.details)}},Im=class Pm extends px{constructor(t=1,i=0){let r=(1+Math.sqrt(5))/2,n=[-1,r,0,1,r,0,-1,-r,0,1,-r,0,0,-1,r,0,1,r,0,-1,-r,0,1,-r,r,0,-1,r,0,1,-r,0,-1,-r,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,a,t,i),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:i}}static fromJSON(t){return new Pm(t.radius,t.detail)}},Rr=class Dm extends ti{constructor(t=1,i=1,r=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:r,heightSegments:n};let a=t/2,s=i/2,o=Math.floor(r),l=Math.floor(n),c=o+1,h=l+1,f=t/o,d=i/l,x=[],v=[],g=[],m=[];for(let u=0;u<h;u++){let _=u*d-s;for(let p=0;p<c;p++){let y=p*f-a;v.push(y,-_,0),g.push(0,0,1),m.push(p/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let _=0;_<o;_++){let p=_+c*u,y=_+c*(u+1),M=_+1+c*(u+1),b=_+1+c*u;x.push(p,y,b),x.push(y,M,b)}this.setIndex(x),this.setAttribute("position",new Ht(v,3)),this.setAttribute("normal",new Ht(g,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dm(t.width,t.height,t.widthSegments,t.heightSegments)}},Ol=class Um extends ti{constructor(t=1,i=32,r=16,n=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:i,heightSegments:r,phiStart:n,phiLength:a,thetaStart:s,thetaLength:o},i=Math.max(3,Math.floor(i)),r=Math.max(2,Math.floor(r));let l=Math.min(s+o,Math.PI),c=0,h=[],f=new Z,d=new Z,x=[],v=[],g=[],m=[];for(let u=0;u<=r;u++){let _=[],p=u/r,y=0;u===0&&s===0?y=.5/i:u===r&&l===Math.PI&&(y=-.5/i);for(let M=0;M<=i;M++){let b=M/i;f.x=-t*Math.cos(n+b*a)*Math.sin(s+p*o),f.y=t*Math.cos(s+p*o),f.z=t*Math.sin(n+b*a)*Math.sin(s+p*o),v.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),m.push(b+y,1-p),_.push(c++)}h.push(_)}for(let u=0;u<r;u++)for(let _=0;_<i;_++){let p=h[u][_+1],y=h[u][_],M=h[u+1][_],b=h[u+1][_+1];(u!==0||s>0)&&x.push(p,y,b),(u!==r-1||l<Math.PI)&&x.push(y,M,b)}this.setIndex(x),this.setAttribute("position",new Ht(v,3)),this.setAttribute("normal",new Ht(g,3)),this.setAttribute("uv",new Ht(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Um(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ho=class extends oa{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rm,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mx=class extends oa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ev,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gx=class extends oa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function xl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function vx(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Hl=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],n=t[i-1];i:{e:{let a;t:{r:if(!(e<r)){for(let s=i+2;;){if(r===void 0){if(e<n)break r;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(n=r,r=t[++i],e<r)break e}a=t.length;break t}if(!(e>=n)){let s=t[1];e<s&&(i=2,n=s);for(let o=i-2;;){if(n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=n,n=t[--i-1],e>=n)break e}a=i,i=0;break t}break i}for(;i<a;){let s=i+a>>>1;e<t[s]?a=s:i=s+1}if(r=t[i],n=t[i-1],n===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,n,r)}return this.interpolate_(i,n,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,n=e*r;for(let a=0;a!==r;++a)t[a]=i[n+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xx=class extends Hl{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$f,endingEnd:$f}}intervalChanged_(e,t,i){let r=this.parameterPositions,n=e-2,a=e+1,s=r[n],o=r[a];if(s===void 0)switch(this.getSettings_().endingStart){case Wf:n=e,s=2*t-i;break;case jf:n=r.length-2,s=t+r[n]-r[n+1];break;default:n=e,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Wf:a=e,o=2*i-t;break;case jf:a=1,o=i+r[1]-r[0];break;default:a=e-1,o=t}let l=(i-t)*.5,c=this.valueSize;this._weightPrev=l/(t-s),this._weightNext=l/(o-i),this._offsetPrev=n*c,this._offsetNext=a*c}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(i-t)/(r-t),v=x*x,g=v*x,m=-f*g+2*f*v-f*x,u=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*x+1,_=(-1-d)*g+(1.5+d)*v+.5*x,p=d*g-d*v;for(let y=0;y!==s;++y)n[y]=m*a[c+y]+u*a[l+y]+_*a[o+y]+p*a[h+y];return n}},_x=class extends Hl{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=e*s,l=o-s,c=(i-t)/(r-t),h=1-c;for(let f=0;f!==s;++f)n[f]=a[l+f]*h+a[o+f]*c;return n}},yx=class extends Hl{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Lr=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=xl(t,this.TimeBufferType),this.values=xl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:xl(e.times,Array),values:xl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _x(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xx(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Rl:t=this.InterpolantFactoryMethodDiscrete;break;case Nh:t=this.InterpolantFactoryMethodLinear;break;case pu:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Rl;case this.InterpolantFactoryMethodLinear:return Nh;case this.InterpolantFactoryMethodSmooth:return pu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,n=0,a=r-1;for(;n!==r&&i[n]<e;)++n;for(;a!==-1&&i[a]>t;)--a;if(++a,n!==0||a!==r){n>=a&&(a=Math.max(a,1),n=a-1);let s=this.getValueSize();this.times=i.slice(n,a),this.values=this.values.slice(n*s,a*s)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,n=i.length;n===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let s=0;s!==n;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),e=!1;break}if(a!==null&&a>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,a),e=!1;break}a=o}if(r!==void 0&&vx(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===pu,n=e.length-1,a=1;for(let s=1;s<n;++s){let o=!1,l=e[s],c=e[s+1];if(l!==c&&(s!==1||l!==e[0]))if(r)o=!0;else{let h=s*i,f=h-i,d=h+i;for(let x=0;x!==i;++x){let v=t[h+x];if(v!==t[f+x]||v!==t[d+x]){o=!0;break}}}if(o){if(s!==a){e[a]=e[s];let h=s*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++a}}if(n>0){e[a]=e[n];for(let s=n*i,o=a*i,l=0;l!==i;++l)t[o+l]=t[s+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Lr.prototype.ValueTypeName="";Lr.prototype.TimeBufferType=Float32Array;Lr.prototype.ValueBufferType=Float32Array;Lr.prototype.DefaultInterpolation=Nh;var fo=class extends Lr{constructor(e,t,i){super(e,t,i)}};fo.prototype.ValueTypeName="bool";fo.prototype.ValueBufferType=Array;fo.prototype.DefaultInterpolation=Rl;fo.prototype.InterpolantFactoryMethodLinear=void 0;fo.prototype.InterpolantFactoryMethodSmooth=void 0;var bx=class extends Lr{constructor(e,t,i,r){super(e,t,i,r)}};bx.prototype.ValueTypeName="color";var Mx=class extends Lr{constructor(e,t,i,r){super(e,t,i,r)}};Mx.prototype.ValueTypeName="number";var Sx=class extends Hl{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let n=this.resultBuffer,a=this.sampleValues,s=this.valueSize,o=(i-t)/(r-t),l=e*s;for(let c=l+s;l!==c;l+=4)vr.slerpFlat(n,0,a,l-s,a,l,o);return n}},km=class extends Lr{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Sx(this.times,this.values,this.getValueSize(),e)}};km.prototype.ValueTypeName="quaternion";km.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends Lr{constructor(e,t,i){super(e,t,i)}};po.prototype.ValueTypeName="string";po.prototype.ValueBufferType=Array;po.prototype.DefaultInterpolation=Rl;po.prototype.InterpolantFactoryMethodLinear=void 0;po.prototype.InterpolantFactoryMethodSmooth=void 0;var wx=class extends Lr{constructor(e,t,i,r){super(e,t,i,r)}};wx.prototype.ValueTypeName="vector";var Tx=class{constructor(e,t,i){let r=this,n=!1,a=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){s++,n===!1&&r.onStart!==void 0&&r.onStart(c,a,s),n=!0},this.itemEnd=function(c){a++,r.onProgress!==void 0&&r.onProgress(c,a,s),a===s&&(n=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],x=l[h+1];if(d.global&&(d.lastIndex=0),d.test(c))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Ex=new Tx,Ax=class{constructor(e){this.manager=e!==void 0?e:Ex,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,n){i.load(e,r,t,n)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ax.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jh=class extends Oi{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Bl=class extends Jh{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Oi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bu=new kt,_p=new Z,yp=new Z,Nm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Ar,this.map=null,this.mapPass=null,this.matrix=new kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;_p.setFromMatrixPosition(e.matrixWorld),t.position.copy(_p),yp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(yp),t.updateMatrixWorld(),Bu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bu,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},bp=new kt,to=new Z,Vu=new Z,Cx=class extends Nm{constructor(){super(new nr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new At(2,1,1,1),new At(0,1,1,1),new At(3,1,1,1),new At(1,1,1,1),new At(3,0,1,1),new At(1,0,1,1)],this._cubeDirections=[new Z(1,0,0),new Z(-1,0,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,1,0),new Z(0,-1,0)],this._cubeUps=[new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,1,0),new Z(0,0,1),new Z(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,n=e.distance||i.far;n!==i.far&&(i.far=n,i.updateProjectionMatrix()),to.setFromMatrixPosition(e.matrixWorld),i.position.copy(to),Vu.copy(i.position),Vu.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Vu),i.updateMatrixWorld(),r.makeTranslation(-to.x,-to.y,-to.z),bp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bp,i.coordinateSystem,i.reversedDepth)}},Fm=class extends Jh{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Cx}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Nn=class extends ym{constructor(e=-1,t=1,i=1,r=-1,n=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=n,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,n,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=n,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,n=i-e,a=i+e,s=r+t,o=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;n+=l*this.view.offsetX,a=n+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(n,a,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rx=class extends Nm{constructor(){super(new Nn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ss=class extends Jh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oi.DEFAULT_UP),this.updateMatrix(),this.target=new Oi,this.shadow=new Rx}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Lx=class extends nr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Qh="\\[\\]\\.:\\/",Ix=new RegExp("["+Qh+"]","g"),ed="[^"+Qh+"]",Px="[^"+Qh.replace("\\.","")+"]",Dx=/((?:WC+[\/:])*)/.source.replace("WC",ed),Ux=/(WCOD+)?/.source.replace("WCOD",Px),kx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ed),Nx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ed),Fx=new RegExp("^"+Dx+Ux+kx+Nx+"$"),zx=["material","materials","bones","map"],Ox=class{constructor(e,t,i){let r=i||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,n=i.length;r!==n;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Yt=class Za{constructor(t,i,r){this.path=i,this.parsedPath=r||Za.parseTrackName(i),this.node=Za.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,i,r){return t&&t.isAnimationObjectGroup?new Za.Composite(t,i,r):new Za(t,i,r)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ix,"")}static parseTrackName(t){let i=Fx.exec(t);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},n=r.nodeName&&r.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let a=r.nodeName.substring(n+1);zx.indexOf(a)!==-1&&(r.nodeName=r.nodeName.substring(0,n),r.objectName=a)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return r}static findNode(t,i){if(i===void 0||i===""||i==="."||i===-1||i===t.name||i===t.uuid)return t;if(t.skeleton){let r=t.skeleton.getBoneByName(i);if(r!==void 0)return r}if(t.children){let r=function(a){for(let s=0;s<a.length;s++){let o=a[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},n=r(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,i){t[i]=this.targetObject[this.propertyName]}_getValue_array(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)t[i++]=r[n]}_getValue_arrayElement(t,i){t[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,i){this.resolvedProperty.toArray(t,i)}_setValue_direct(t,i){this.targetObject[this.propertyName]=t[i]}_setValue_direct_setNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,i){this.targetObject[this.propertyName]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[i++]}_setValue_array_setNeedsUpdate(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,i){let r=this.resolvedProperty;for(let n=0,a=r.length;n!==a;++n)r[n]=t[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,i){this.resolvedProperty[this.propertyIndex]=t[i]}_setValue_arrayElement_setNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty[this.propertyIndex]=t[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,i){this.resolvedProperty.fromArray(t,i)}_setValue_fromArray_setNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,i){this.resolvedProperty.fromArray(t,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,i){this.bind(),this.getValue(t,i)}_setValue_unbound(t,i){this.bind(),this.setValue(t,i)}bind(){let t=this.node,i=this.parsedPath,r=i.objectName,n=i.propertyName,a=i.propertyIndex;if(t||(t=Za.findNode(this.rootNode,i.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[r]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let s=t[n];if(s===void 0){let c=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=a}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Ox;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gw=new Float32Array(1);function Mp(e,t,i,r){let n=Hx(r);switch(i){case Qp:return e*t;case tm:return e*t/n.components*n.byteLength;case jh:return e*t/n.components*n.byteLength;case im:return e*t*2/n.components*n.byteLength;case qh:return e*t*2/n.components*n.byteLength;case em:return e*t*3/n.components*n.byteLength;case gr:return e*t*4/n.components*n.byteLength;case Xh:return e*t*4/n.components*n.byteLength;case Ml:case Sl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case wl:case Tl:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ch:case hh:return Math.max(e,16)*Math.max(t,8)/4;case lh:case uh:return Math.max(e,8)*Math.max(t,8)/2;case dh:case fh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ph:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case mh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case vh:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case xh:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _h:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case yh:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case bh:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Sh:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case wh:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Th:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Eh:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ah:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Rh:case Lh:case Ih:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ph:case Dh:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Uh:case kh:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function Hx(e){switch(e){case Ar:case Zp:return{byteLength:1,components:1};case ro:case Yp:case lo:return{byteLength:2,components:1};case $h:case Wh:return{byteLength:2,components:4};case an:case Gh:case rn:return{byteLength:4,components:1};case Kp:case Jp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function zm(){let e=null,t=!1,i=null,r=null;function n(a,s){i(a,s),r=e.requestAnimationFrame(n)}return{start:function(){t!==!0&&i!==null&&(r=e.requestAnimationFrame(n),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(a){i=a},setContext:function(a){e=a}}}function Bx(e){let t=new WeakMap;function i(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),o.onUploadCallback();let x;if(c instanceof Float32Array)x=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)x=e.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?x=e.HALF_FLOAT:x=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)x=e.SHORT;else if(c instanceof Uint32Array)x=e.UNSIGNED_INT;else if(c instanceof Int32Array)x=e.INT;else if(c instanceof Int8Array)x=e.BYTE;else if(c instanceof Uint8Array)x=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)x=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:x,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function r(o,l,c){let h=l.array,f=l.updateRanges;if(e.bindBuffer(c,o),f.length===0)e.bufferSubData(c,0,h);else{f.sort((x,v)=>x.start-v.start);let d=0;for(let x=1;x<f.length;x++){let v=f[d],g=f[x];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,f[d]=g)}f.length=d+1;for(let x=0,v=f.length;x<v;x++){let g=f[x];e.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(e.deleteBuffer(l.buffer),t.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:s}}var Vx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gx=`#ifdef USE_ALPHAHASH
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
#endif`,$x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xx=`#ifdef USE_AOMAP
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
#endif`,Zx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yx=`#ifdef USE_BATCHING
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
#endif`,Kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t_=`#ifdef USE_IRIDESCENCE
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
#endif`,i_=`#ifdef USE_BUMPMAP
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
#endif`,r_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,o_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,l_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,u_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,h_=`#define PI 3.141592653589793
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
} // validated`,d_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,f_=`vec3 transformedNormal = objectNormal;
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
#endif`,p_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,m_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,g_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x_="gl_FragColor = linearToOutputTexel( gl_FragColor );",__=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,y_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,M_=`#ifdef USE_ENVMAP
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
#endif`,S_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,T_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R_=`#ifdef USE_GRADIENTMAP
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
}`,L_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,I_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,P_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D_=`uniform bool receiveShadow;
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
#endif`,U_=`#ifdef USE_ENVMAP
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
#endif`,k_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,O_=`PhysicalMaterial material;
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
#endif`,H_=`struct PhysicalMaterial {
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
}`,B_=`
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
#endif`,V_=`#if defined( RE_IndirectDiffuse )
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
#endif`,G_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,X_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Z_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K_=`#if defined( USE_POINTS_UV )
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
#endif`,J_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Q_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,t3=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r3=`#ifdef USE_MORPHTARGETS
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
#endif`,n3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,s3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,u3=`#ifdef USE_NORMALMAP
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
#endif`,h3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,E3=`float getShadowMask() {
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
}`,A3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,C3=`#ifdef USE_SKINNING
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
#endif`,R3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L3=`#ifdef USE_SKINNING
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
#endif`,I3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,D3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k3=`#ifdef USE_TRANSMISSION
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
#endif`,N3=`#ifdef USE_TRANSMISSION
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
#endif`,F3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V3=`uniform sampler2D t2D;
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
}`,G3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q3=`#include <common>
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
}`,X3=`#if DEPTH_PACKING == 3200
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
}`,Z3=`#define DISTANCE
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
}`,Y3=`#define DISTANCE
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
}`,K3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q3=`uniform float scale;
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
}`,ey=`uniform vec3 diffuse;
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
}`,ty=`#include <common>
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
}`,iy=`uniform vec3 diffuse;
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
}`,ry=`#define LAMBERT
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
}`,ny=`#define LAMBERT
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
}`,ay=`#define MATCAP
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
}`,sy=`#define MATCAP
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
}`,oy=`#define NORMAL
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
}`,ly=`#define NORMAL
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
}`,cy=`#define PHONG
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
}`,uy=`#define PHONG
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
}`,hy=`#define STANDARD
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
}`,dy=`#define STANDARD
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
}`,fy=`#define TOON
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
}`,py=`#define TOON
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
}`,my=`uniform float size;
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
}`,gy=`uniform vec3 diffuse;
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
}`,vy=`#include <common>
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
}`,xy=`uniform vec3 color;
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
}`,_y=`uniform float rotation;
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
}`,yy=`uniform vec3 diffuse;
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
}`,mt={alphahash_fragment:Vx,alphahash_pars_fragment:Gx,alphamap_fragment:$x,alphamap_pars_fragment:Wx,alphatest_fragment:jx,alphatest_pars_fragment:qx,aomap_fragment:Xx,aomap_pars_fragment:Zx,batching_pars_vertex:Yx,batching_vertex:Kx,begin_vertex:Jx,beginnormal_vertex:Qx,bsdfs:e_,iridescence_fragment:t_,bumpmap_pars_fragment:i_,clipping_planes_fragment:r_,clipping_planes_pars_fragment:n_,clipping_planes_pars_vertex:a_,clipping_planes_vertex:s_,color_fragment:o_,color_pars_fragment:l_,color_pars_vertex:c_,color_vertex:u_,common:h_,cube_uv_reflection_fragment:d_,defaultnormal_vertex:f_,displacementmap_pars_vertex:p_,displacementmap_vertex:m_,emissivemap_fragment:g_,emissivemap_pars_fragment:v_,colorspace_fragment:x_,colorspace_pars_fragment:__,envmap_fragment:y_,envmap_common_pars_fragment:b_,envmap_pars_fragment:M_,envmap_pars_vertex:S_,envmap_physical_pars_fragment:U_,envmap_vertex:w_,fog_vertex:T_,fog_pars_vertex:E_,fog_fragment:A_,fog_pars_fragment:C_,gradientmap_pars_fragment:R_,lightmap_pars_fragment:L_,lights_lambert_fragment:I_,lights_lambert_pars_fragment:P_,lights_pars_begin:D_,lights_toon_fragment:k_,lights_toon_pars_fragment:N_,lights_phong_fragment:F_,lights_phong_pars_fragment:z_,lights_physical_fragment:O_,lights_physical_pars_fragment:H_,lights_fragment_begin:B_,lights_fragment_maps:V_,lights_fragment_end:G_,logdepthbuf_fragment:$_,logdepthbuf_pars_fragment:W_,logdepthbuf_pars_vertex:j_,logdepthbuf_vertex:q_,map_fragment:X_,map_pars_fragment:Z_,map_particle_fragment:Y_,map_particle_pars_fragment:K_,metalnessmap_fragment:J_,metalnessmap_pars_fragment:Q_,morphinstance_vertex:e3,morphcolor_vertex:t3,morphnormal_vertex:i3,morphtarget_pars_vertex:r3,morphtarget_vertex:n3,normal_fragment_begin:a3,normal_fragment_maps:s3,normal_pars_fragment:o3,normal_pars_vertex:l3,normal_vertex:c3,normalmap_pars_fragment:u3,clearcoat_normal_fragment_begin:h3,clearcoat_normal_fragment_maps:d3,clearcoat_pars_fragment:f3,iridescence_pars_fragment:p3,opaque_fragment:m3,packing:g3,premultiplied_alpha_fragment:v3,project_vertex:x3,dithering_fragment:_3,dithering_pars_fragment:y3,roughnessmap_fragment:b3,roughnessmap_pars_fragment:M3,shadowmap_pars_fragment:S3,shadowmap_pars_vertex:w3,shadowmap_vertex:T3,shadowmask_pars_fragment:E3,skinbase_vertex:A3,skinning_pars_vertex:C3,skinning_vertex:R3,skinnormal_vertex:L3,specularmap_fragment:I3,specularmap_pars_fragment:P3,tonemapping_fragment:D3,tonemapping_pars_fragment:U3,transmission_fragment:k3,transmission_pars_fragment:N3,uv_pars_fragment:F3,uv_pars_vertex:z3,uv_vertex:O3,worldpos_vertex:H3,background_vert:B3,background_frag:V3,backgroundCube_vert:G3,backgroundCube_frag:$3,cube_vert:W3,cube_frag:j3,depth_vert:q3,depth_frag:X3,distanceRGBA_vert:Z3,distanceRGBA_frag:Y3,equirect_vert:K3,equirect_frag:J3,linedashed_vert:Q3,linedashed_frag:ey,meshbasic_vert:ty,meshbasic_frag:iy,meshlambert_vert:ry,meshlambert_frag:ny,meshmatcap_vert:ay,meshmatcap_frag:sy,meshnormal_vert:oy,meshnormal_frag:ly,meshphong_vert:cy,meshphong_frag:uy,meshphysical_vert:hy,meshphysical_frag:dy,meshtoon_vert:fy,meshtoon_frag:py,points_vert:my,points_frag:gy,shadow_vert:vy,shadow_frag:xy,sprite_vert:_y,sprite_frag:yy},Ie={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},wr={basic:{uniforms:zi([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:mt.meshbasic_vert,fragmentShader:mt.meshbasic_frag},lambert:{uniforms:zi([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ke(0)}}]),vertexShader:mt.meshlambert_vert,fragmentShader:mt.meshlambert_frag},phong:{uniforms:zi([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:mt.meshphong_vert,fragmentShader:mt.meshphong_frag},standard:{uniforms:zi([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag},toon:{uniforms:zi([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new ke(0)}}]),vertexShader:mt.meshtoon_vert,fragmentShader:mt.meshtoon_frag},matcap:{uniforms:zi([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:mt.meshmatcap_vert,fragmentShader:mt.meshmatcap_frag},points:{uniforms:zi([Ie.points,Ie.fog]),vertexShader:mt.points_vert,fragmentShader:mt.points_frag},dashed:{uniforms:zi([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:mt.linedashed_vert,fragmentShader:mt.linedashed_frag},depth:{uniforms:zi([Ie.common,Ie.displacementmap]),vertexShader:mt.depth_vert,fragmentShader:mt.depth_frag},normal:{uniforms:zi([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:mt.meshnormal_vert,fragmentShader:mt.meshnormal_frag},sprite:{uniforms:zi([Ie.sprite,Ie.fog]),vertexShader:mt.sprite_vert,fragmentShader:mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:mt.background_vert,fragmentShader:mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:mt.backgroundCube_vert,fragmentShader:mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:mt.cube_vert,fragmentShader:mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:mt.equirect_vert,fragmentShader:mt.equirect_frag},distanceRGBA:{uniforms:zi([Ie.common,Ie.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:mt.distanceRGBA_vert,fragmentShader:mt.distanceRGBA_frag},shadow:{uniforms:zi([Ie.lights,Ie.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:mt.shadow_vert,fragmentShader:mt.shadow_frag}};wr.physical={uniforms:zi([wr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:mt.meshphysical_vert,fragmentShader:mt.meshphysical_frag};var _l={r:0,b:0,g:0},Jn=new Cr,by=new kt;function My(e,t,i,r,n,a,s){let o=new ke(0),l=a===!0?0:1,c,h,f=null,d=0,x=null;function v(p){let y=p.isScene===!0?p.background:null;return y&&y.isTexture&&(y=(p.backgroundBlurriness>0?i:t).get(y)),y}function g(p){let y=!1,M=v(p);M===null?u(o,l):M&&M.isColor&&(u(M,1),y=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?r.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(e.autoClear||y)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(p,y){let M=v(y);M&&(M.isCubeTexture||M.mapping===kl)?(h===void 0&&(h=new Pt(new co(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:rs(wr.backgroundCube.uniforms),vertexShader:wr.backgroundCube.vertexShader,fragmentShader:wr.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Jn.copy(y.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(Jn)),h.material.toneMapped=It.getTransfer(M.colorSpace)!==zt,(f!==M||d!==M.version||x!==e.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,x=e.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Pt(new Rr(2,2),new ei({name:"BackgroundMaterial",uniforms:rs(wr.background.uniforms),vertexShader:wr.background.vertexShader,fragmentShader:wr.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=It.getTransfer(M.colorSpace)!==zt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||x!==e.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,x=e.toneMapping),c.layers.enableAll(),p.unshift(c,c.geometry,c.material,0,0,null))}function u(p,y){p.getRGB(_l,_m(e)),r.buffers.color.setClear(_l.r,_l.g,_l.b,y,s)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,y=1){o.set(p),l=y,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(p){l=p,u(o,l)},render:g,addToRenderList:m,dispose:_}}function Sy(e,t){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},n=d(null),a=n,s=!1;function o(w,C,R,A,L){let I=!1,P=f(A,R,C);a!==P&&(a=P,c(a.object)),I=x(w,A,R,L),I&&v(w,A,R,L),L!==null&&t.update(L,e.ELEMENT_ARRAY_BUFFER),(I||s)&&(s=!1,y(w,C,R,A),L!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return e.createVertexArray()}function c(w){return e.bindVertexArray(w)}function h(w){return e.deleteVertexArray(w)}function f(w,C,R){let A=R.wireframe===!0,L=r[w.id];L===void 0&&(L={},r[w.id]=L);let I=L[C.id];I===void 0&&(I={},L[C.id]=I);let P=I[A];return P===void 0&&(P=d(l()),I[A]=P),P}function d(w){let C=[],R=[],A=[];for(let L=0;L<i;L++)C[L]=0,R[L]=0,A[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:A,object:w,attributes:{},index:null}}function x(w,C,R,A){let L=a.attributes,I=C.attributes,P=0,F=R.getAttributes();for(let k in F)if(F[k].location>=0){let O=L[k],V=I[k];if(V===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),O===void 0||O.attribute!==V||V&&O.data!==V.data)return!0;P++}return a.attributesNum!==P||a.index!==A}function v(w,C,R,A){let L={},I=C.attributes,P=0,F=R.getAttributes();for(let k in F)if(F[k].location>=0){let O=I[k];O===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(O=w.instanceColor));let V={};V.attribute=O,O&&O.data&&(V.data=O.data),L[k]=V,P++}a.attributes=L,a.attributesNum=P,a.index=A}function g(){let w=a.newAttributes;for(let C=0,R=w.length;C<R;C++)w[C]=0}function m(w){u(w,0)}function u(w,C){let R=a.newAttributes,A=a.enabledAttributes,L=a.attributeDivisors;R[w]=1,A[w]===0&&(e.enableVertexAttribArray(w),A[w]=1),L[w]!==C&&(e.vertexAttribDivisor(w,C),L[w]=C)}function _(){let w=a.newAttributes,C=a.enabledAttributes;for(let R=0,A=C.length;R<A;R++)C[R]!==w[R]&&(e.disableVertexAttribArray(R),C[R]=0)}function p(w,C,R,A,L,I,P){P===!0?e.vertexAttribIPointer(w,C,R,L,I):e.vertexAttribPointer(w,C,R,A,L,I)}function y(w,C,R,A){g();let L=A.attributes,I=R.getAttributes(),P=C.defaultAttributeValues;for(let F in I){let k=I[F];if(k.location>=0){let O=L[F];if(O===void 0&&(F==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),F==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),O!==void 0){let V=O.normalized,$=O.itemSize,Y=t.get(O);if(Y===void 0)continue;let he=Y.buffer,le=Y.type,X=Y.bytesPerElement,ie=le===e.INT||le===e.UNSIGNED_INT||O.gpuType===Gh;if(O.isInterleavedBufferAttribute){let re=O.data,fe=re.stride,K=O.offset;if(re.isInstancedInterleavedBuffer){for(let ee=0;ee<k.locationSize;ee++)u(k.location+ee,re.meshPerAttribute);w.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ee=0;ee<k.locationSize;ee++)m(k.location+ee);e.bindBuffer(e.ARRAY_BUFFER,he);for(let ee=0;ee<k.locationSize;ee++)p(k.location+ee,$/k.locationSize,le,V,fe*X,(K+$/k.locationSize*ee)*X,ie)}else{if(O.isInstancedBufferAttribute){for(let re=0;re<k.locationSize;re++)u(k.location+re,O.meshPerAttribute);w.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let re=0;re<k.locationSize;re++)m(k.location+re);e.bindBuffer(e.ARRAY_BUFFER,he);for(let re=0;re<k.locationSize;re++)p(k.location+re,$/k.locationSize,le,V,$*X,$/k.locationSize*re*X,ie)}}else if(P!==void 0){let V=P[F];if(V!==void 0)switch(V.length){case 2:e.vertexAttrib2fv(k.location,V);break;case 3:e.vertexAttrib3fv(k.location,V);break;case 4:e.vertexAttrib4fv(k.location,V);break;default:e.vertexAttrib1fv(k.location,V)}}}}_()}function M(){E();for(let w in r){let C=r[w];for(let R in C){let A=C[R];for(let L in A)h(A[L].object),delete A[L];delete C[R]}delete r[w]}}function b(w){if(r[w.id]===void 0)return;let C=r[w.id];for(let R in C){let A=C[R];for(let L in A)h(A[L].object),delete A[L];delete C[R]}delete r[w.id]}function S(w){for(let C in r){let R=r[C];if(R[w.id]===void 0)continue;let A=R[w.id];for(let L in A)h(A[L].object),delete A[L];delete R[w.id]}}function E(){T(),s=!0,a!==n&&(a=n,c(a.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:E,resetDefaultState:T,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:S,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function wy(e,t,i){let r;function n(c){r=c}function a(c,h){e.drawArrays(r,c,h),i.update(h,r,1)}function s(c,h,f){f!==0&&(e.drawArraysInstanced(r,c,h,f),i.update(h,r,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,c,0,h,0,f);let d=0;for(let x=0;x<f;x++)d+=h[x];i.update(d,r,1)}function l(c,h,f,d){if(f===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let v=0;v<c.length;v++)s(c[v],h[v],d[v]);else{x.multiDrawArraysInstancedWEBGL(r,c,0,h,0,d,0,f);let v=0;for(let g=0;g<f;g++)v+=h[g]*d[g];i.update(v,r,1)}}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ty(e,t,i,r){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");n=e.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(S){return!(S!==gr&&r.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let E=S===lo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==Ar&&r.convert(S)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==rn&&!E)}function l(S){if(S==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=i.logarithmicDepthBuffer===!0,d=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),u=e.getParameter(e.MAX_VERTEX_ATTRIBS),_=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),p=e.getParameter(e.MAX_VARYING_VECTORS),y=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,b=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:x,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:_,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:M,maxSamples:b}}function Ey(e){let t=this,i=null,r=0,n=!1,a=!1,s=new ea,o=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let x=f.length!==0||d||r!==0||n;return n=d,r=f.length,x},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(f,d){i=h(f,d,0)},this.setState=function(f,d,x){let v=f.clippingPlanes,g=f.clipIntersection,m=f.clipShadows,u=e.get(f);if(!n||v===null||v.length===0||a&&!m)a?h(null):c();else{let _=a?0:r,p=_*4,y=u.clippingState||null;l.value=y,y=h(v,d,p,x);for(let M=0;M!==p;++M)y[M]=i[M];u.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function h(f,d,x,v){let g=f!==null?f.length:0,m=null;if(g!==0){if(m=l.value,v!==!0||m===null){let u=x+g*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<u)&&(m=new Float32Array(u));for(let p=0,y=x;p!==g;++p,y+=4)s.copy(f[p]).applyMatrix4(_,o),s.normal.toArray(m,y),m[y+3]=s.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Ay(e){let t=new WeakMap;function i(s,o){return o===nh?s.mapping=es:o===ah&&(s.mapping=ts),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===nh||o===ah)if(t.has(s)){let l=t.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new ox(l.height);return c.fromEquirectangularTexture(e,s),t.set(s,c),s.addEventListener("dispose",n),i(c.texture,s.mapping)}else return null}}return s}function n(s){let o=s.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var Ka=4,Sp=[.125,.215,.35,.446,.526,.582],ra=20,Gu=new Nn,wp=new ke,$u=null,Wu=0,ju=0,qu=!1,ta=(1+Math.sqrt(5))/2,ja=1/ta,Tp=[new Z(-ta,ja,0),new Z(ta,ja,0),new Z(-ja,0,ta),new Z(ja,0,ta),new Z(0,ta,-ja),new Z(0,ta,ja),new Z(-1,1,-1),new Z(1,1,-1),new Z(-1,1,1),new Z(1,1,1)],Cy=new Z,Ep=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,n={}){let{size:a=256,position:s=Cy}=n;$u=this._renderer.getRenderTarget(),Wu=this._renderer.getActiveCubeFace(),ju=this._renderer.getActiveMipmapLevel(),qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,i,r,o,s),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($u,Wu,ju),this._renderer.xr.enabled=qu,e.scissorTest=!1,yl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===es||e.mapping===ts?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$u=this._renderer.getRenderTarget(),Wu=this._renderer.getActiveCubeFace(),ju=this._renderer.getActiveMipmapLevel(),qu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ar,minFilter:ar,generateMipmaps:!1,type:lo,format:gr,colorSpace:is,depthBuffer:!1},r=Ap(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ap(e,t,i);let{_lodMax:n}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ry(n)),this._blurMaterial=Ly(n,e,t)}return r}_compileMaterial(e){let t=new Pt(this._lodPlanes[0],e);this._renderer.compile(t,Gu)}_sceneToCubeUV(e,t,i,r,n){let a=new nr(90,1,t,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(wp),l.toneMapping=Dn,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let f=new ln({name:"PMREM.Background",side:xi,depthWrite:!1,depthTest:!1}),d=new Pt(new co,f),x=!1,v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,x=!0):(f.color.copy(wp),x=!0);for(let g=0;g<6;g++){let m=g%3;m===0?(a.up.set(0,s[g],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x+o[g],n.y,n.z)):m===1?(a.up.set(0,0,s[g]),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y+o[g],n.z)):(a.up.set(0,s[g],0),a.position.set(n.x,n.y,n.z),a.lookAt(n.x,n.y,n.z+o[g]));let u=this._cubeSize;yl(r,m*u,g>2?u:0,u,u),l.setRenderTarget(r),x&&l.render(d,a),l.render(e,a)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,e.background=v}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===es||e.mapping===ts;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cp());let n=r?this._cubemapMaterial:this._equirectMaterial,a=new Pt(this._lodPlanes[0],n),s=n.uniforms;s.envMap.value=e;let o=this._cubeSize;yl(t,0,0,3*o,2*o),i.setRenderTarget(t),i.render(a,Gu)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let n=1;n<r;n++){let a=Math.sqrt(this._sigmas[n]*this._sigmas[n]-this._sigmas[n-1]*this._sigmas[n-1]),s=Tp[(r-n-1)%Tp.length];this._blur(e,n-1,n,a,s)}t.autoClear=i}_blur(e,t,i,r,n){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",n),this._halfBlur(a,e,i,i,r,"longitudinal",n)}_halfBlur(e,t,i,r,n,a,s){let o=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new Pt(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[i]-1,x=isFinite(n)?Math.PI/(2*d):2*Math.PI/(2*ra-1),v=n/x,g=isFinite(n)?1+Math.floor(c*v):ra;g>ra&&console.warn(`sigmaRadians, ${n}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ra}`);let m=[],u=0;for(let b=0;b<ra;++b){let S=b/v,E=Math.exp(-S*S/2);m.push(E),b===0?u+=E:b<g&&(u+=2*E)}for(let b=0;b<m.length;b++)m[b]=m[b]/u;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=m,f.latitudinal.value=a==="latitudinal",s&&(f.poleAxis.value=s);let{_lodMax:_}=this;f.dTheta.value=x,f.mipInt.value=_-i;let p=this._sizeLods[r],y=3*p*(r>_-Ka?r-_+Ka:0),M=4*(this._cubeSize-p);yl(t,y,M,3*p,2*p),o.setRenderTarget(t),o.render(h,Gu)}};function Ry(e){let t=[],i=[],r=[],n=e,a=e-Ka+1+Sp.length;for(let s=0;s<a;s++){let o=Math.pow(2,n);i.push(o);let l=1/o;s>e-Ka?l=Sp[s-e+Ka-1]:s===0&&(l=0),r.push(l);let c=1/(o-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],x=6,v=6,g=3,m=2,u=1,_=new Float32Array(g*v*x),p=new Float32Array(m*v*x),y=new Float32Array(u*v*x);for(let b=0;b<x;b++){let S=b%3*2/3-1,E=b>2?0:-1,T=[S,E,0,S+2/3,E,0,S+2/3,E+1,0,S,E,0,S+2/3,E+1,0,S,E+1,0];_.set(T,g*v*b),p.set(d,m*v*b);let w=[b,b,b,b,b,b];y.set(w,u*v*b)}let M=new ti;M.setAttribute("position",new Qt(_,g)),M.setAttribute("uv",new Qt(p,m)),M.setAttribute("faceIndex",new Qt(y,u)),t.push(M),n>Ka&&n--}return{lodPlanes:t,sizeLods:i,sigmas:r}}function Ap(e,t,i){let r=new sn(e,t,i);return r.texture.mapping=kl,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function yl(e,t,i,r,n){e.viewport.set(t,i,r,n),e.scissor.set(t,i,r,n)}function Ly(e,t,i){let r=new Float32Array(ra),n=new Z(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:ra,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:td(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Cp(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:td(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function Rp(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function td(){return`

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
	`}function Iy(e){let t=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,c=l===nh||l===ah,h=l===es||l===ts;if(c||h){let f=t.get(o),d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return i===null&&(i=new Ep(e)),f=c?i.fromEquirectangular(o,f):i.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let x=o.image;return c&&x&&x.height>0||h&&x&&n(x)?(i===null&&(i=new Ep(e)),f=c?i.fromEquirectangular(o):i.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",a),f.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function s(){t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function Py(e){let t={};function i(r){if(t[r]!==void 0)return t[r];let n;switch(r){case"WEBGL_depth_texture":n=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=e.getExtension(r)}return t[r]=n,n}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let n=i(r);return n===null&&oo("THREE.WebGLRenderer: "+r+" extension not supported."),n}}}function Dy(e,t,i,r){let n={},a=new WeakMap;function s(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",s),delete n[d.id];let x=a.get(d);x&&(t.remove(x),a.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(f,d){return n[d.id]===!0||(d.addEventListener("dispose",s),n[d.id]=!0,i.memory.geometries++),d}function l(f){let d=f.attributes;for(let x in d)t.update(d[x],e.ARRAY_BUFFER)}function c(f){let d=[],x=f.index,v=f.attributes.position,g=0;if(x!==null){let _=x.array;g=x.version;for(let p=0,y=_.length;p<y;p+=3){let M=_[p+0],b=_[p+1],S=_[p+2];d.push(M,b,b,S,S,M)}}else if(v!==void 0){let _=v.array;g=v.version;for(let p=0,y=_.length/3-1;p<y;p+=3){let M=p+0,b=p+1,S=p+2;d.push(M,b,b,S,S,M)}}else return;let m=new(lm(d)?gm:mm)(d,1);m.version=g;let u=a.get(f);u&&t.remove(u),a.set(f,m)}function h(f){let d=a.get(f);if(d){let x=f.index;x!==null&&d.version<x.version&&c(f)}else c(f);return a.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function Uy(e,t,i){let r;function n(d){r=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function l(d,x){e.drawElements(r,x,a,d*s),i.update(x,r,1)}function c(d,x,v){v!==0&&(e.drawElementsInstanced(r,x,a,d*s,v),i.update(x,r,v))}function h(d,x,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,a,d,0,v);let g=0;for(let m=0;m<v;m++)g+=x[m];i.update(g,r,1)}function f(d,x,v,g){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<d.length;u++)c(d[u]/s,x[u],g[u]);else{m.multiDrawElementsInstancedWEBGL(r,x,0,a,d,0,g,0,v);let u=0;for(let _=0;_<v;_++)u+=x[_]*g[_];i.update(u,r,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function ky(e){let t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(a,s,o){switch(i.calls++,s){case e.TRIANGLES:i.triangles+=o*(a/3);break;case e.LINES:i.lines+=o*(a/2);break;case e.LINE_STRIP:i.lines+=o*(a-1);break;case e.LINE_LOOP:i.lines+=o*a;break;case e.POINTS:i.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function n(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:n,update:r}}function Ny(e,t,i){let r=new WeakMap,n=new At;function a(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=r.get(o);if(d===void 0||d.count!==f){let x=function(){E.dispose(),r.delete(o),o.removeEventListener("dispose",x)};d!==void 0&&d.texture.dispose();let v=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],p=o.morphAttributes.color||[],y=0;v===!0&&(y=1),g===!0&&(y=2),m===!0&&(y=3);let M=o.attributes.position.count*y,b=1;M>t.maxTextureSize&&(b=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*b*4*f),E=new um(S,M,b,f);E.type=rn,E.needsUpdate=!0;let T=y*4;for(let w=0;w<f;w++){let C=u[w],R=_[w],A=p[w],L=M*b*4*w;for(let I=0;I<C.count;I++){let P=I*T;v===!0&&(n.fromBufferAttribute(C,I),S[L+P+0]=n.x,S[L+P+1]=n.y,S[L+P+2]=n.z,S[L+P+3]=0),g===!0&&(n.fromBufferAttribute(R,I),S[L+P+4]=n.x,S[L+P+5]=n.y,S[L+P+6]=n.z,S[L+P+7]=0),m===!0&&(n.fromBufferAttribute(A,I),S[L+P+8]=n.x,S[L+P+9]=n.y,S[L+P+10]=n.z,S[L+P+11]=A.itemSize===4?n.w:1)}}d={count:f,texture:E,size:new ct(M,b)},r.set(o,d),o.addEventListener("dispose",x)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",s.morphTexture,i);else{let x=0;for(let g=0;g<c.length;g++)x+=c[g];let v=o.morphTargetsRelative?1:1-x;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:a}}function Fy(e,t,i,r){let n=new WeakMap;function a(l){let c=r.render.frame,h=l.geometry,f=t.get(l,h);if(n.get(f)!==c&&(t.update(f),n.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(i.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,e.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return f}function s(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:a,dispose:s}}var Om=new xr,Lp=new zl(1,1),Hm=new um,Bm=new $v,Vm=new bm,Ip=[],Pp=[],Dp=new Float32Array(16),Up=new Float32Array(9),kp=new Float32Array(4);function os(e,t,i){let r=e[0];if(r<=0||r>0)return e;let n=t*i,a=Ip[n];if(a===void 0&&(a=new Float32Array(n),Ip[n]=a),t!==0){r.toArray(a,0);for(let s=1,o=0;s!==t;++s)o+=i,e[s].toArray(a,o)}return a}function pi(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function mi(e,t){for(let i=0,r=t.length;i<r;i++)e[i]=t[i]}function Vl(e,t){let i=Pp[t];i===void 0&&(i=new Int32Array(t),Pp[t]=i);for(let r=0;r!==t;++r)i[r]=e.allocateTextureUnit();return i}function zy(e,t){let i=this.cache;i[0]!==t&&(e.uniform1f(this.addr,t),i[0]=t)}function Oy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(pi(i,t))return;e.uniform2fv(this.addr,t),mi(i,t)}}function Hy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(pi(i,t))return;e.uniform3fv(this.addr,t),mi(i,t)}}function By(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(pi(i,t))return;e.uniform4fv(this.addr,t),mi(i,t)}}function Vy(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(pi(i,t))return;e.uniformMatrix2fv(this.addr,!1,t),mi(i,t)}else{if(pi(i,r))return;kp.set(r),e.uniformMatrix2fv(this.addr,!1,kp),mi(i,r)}}function Gy(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(pi(i,t))return;e.uniformMatrix3fv(this.addr,!1,t),mi(i,t)}else{if(pi(i,r))return;Up.set(r),e.uniformMatrix3fv(this.addr,!1,Up),mi(i,r)}}function $y(e,t){let i=this.cache,r=t.elements;if(r===void 0){if(pi(i,t))return;e.uniformMatrix4fv(this.addr,!1,t),mi(i,t)}else{if(pi(i,r))return;Dp.set(r),e.uniformMatrix4fv(this.addr,!1,Dp),mi(i,r)}}function Wy(e,t){let i=this.cache;i[0]!==t&&(e.uniform1i(this.addr,t),i[0]=t)}function jy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(pi(i,t))return;e.uniform2iv(this.addr,t),mi(i,t)}}function qy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(pi(i,t))return;e.uniform3iv(this.addr,t),mi(i,t)}}function Xy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(pi(i,t))return;e.uniform4iv(this.addr,t),mi(i,t)}}function Zy(e,t){let i=this.cache;i[0]!==t&&(e.uniform1ui(this.addr,t),i[0]=t)}function Yy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(pi(i,t))return;e.uniform2uiv(this.addr,t),mi(i,t)}}function Ky(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(pi(i,t))return;e.uniform3uiv(this.addr,t),mi(i,t)}}function Jy(e,t){let i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(pi(i,t))return;e.uniform4uiv(this.addr,t),mi(i,t)}}function Qy(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n);let a;this.type===e.SAMPLER_2D_SHADOW?(Lp.compareFunction=nm,a=Lp):a=Om,i.setTexture2D(t||a,n)}function eb(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTexture3D(t||Bm,n)}function tb(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTextureCube(t||Vm,n)}function ib(e,t,i){let r=this.cache,n=i.allocateTextureUnit();r[0]!==n&&(e.uniform1i(this.addr,n),r[0]=n),i.setTexture2DArray(t||Hm,n)}function rb(e){switch(e){case 5126:return zy;case 35664:return Oy;case 35665:return Hy;case 35666:return By;case 35674:return Vy;case 35675:return Gy;case 35676:return $y;case 5124:case 35670:return Wy;case 35667:case 35671:return jy;case 35668:case 35672:return qy;case 35669:case 35673:return Xy;case 5125:return Zy;case 36294:return Yy;case 36295:return Ky;case 36296:return Jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return eb;case 35680:case 36300:case 36308:case 36293:return tb;case 36289:case 36303:case 36311:case 36292:return ib}}function nb(e,t){e.uniform1fv(this.addr,t)}function ab(e,t){let i=os(t,this.size,2);e.uniform2fv(this.addr,i)}function sb(e,t){let i=os(t,this.size,3);e.uniform3fv(this.addr,i)}function ob(e,t){let i=os(t,this.size,4);e.uniform4fv(this.addr,i)}function lb(e,t){let i=os(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,i)}function cb(e,t){let i=os(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,i)}function ub(e,t){let i=os(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,i)}function hb(e,t){e.uniform1iv(this.addr,t)}function db(e,t){e.uniform2iv(this.addr,t)}function fb(e,t){e.uniform3iv(this.addr,t)}function pb(e,t){e.uniform4iv(this.addr,t)}function mb(e,t){e.uniform1uiv(this.addr,t)}function gb(e,t){e.uniform2uiv(this.addr,t)}function vb(e,t){e.uniform3uiv(this.addr,t)}function xb(e,t){e.uniform4uiv(this.addr,t)}function _b(e,t,i){let r=this.cache,n=t.length,a=Vl(i,n);pi(r,a)||(e.uniform1iv(this.addr,a),mi(r,a));for(let s=0;s!==n;++s)i.setTexture2D(t[s]||Om,a[s])}function yb(e,t,i){let r=this.cache,n=t.length,a=Vl(i,n);pi(r,a)||(e.uniform1iv(this.addr,a),mi(r,a));for(let s=0;s!==n;++s)i.setTexture3D(t[s]||Bm,a[s])}function bb(e,t,i){let r=this.cache,n=t.length,a=Vl(i,n);pi(r,a)||(e.uniform1iv(this.addr,a),mi(r,a));for(let s=0;s!==n;++s)i.setTextureCube(t[s]||Vm,a[s])}function Mb(e,t,i){let r=this.cache,n=t.length,a=Vl(i,n);pi(r,a)||(e.uniform1iv(this.addr,a),mi(r,a));for(let s=0;s!==n;++s)i.setTexture2DArray(t[s]||Hm,a[s])}function Sb(e){switch(e){case 5126:return nb;case 35664:return ab;case 35665:return sb;case 35666:return ob;case 35674:return lb;case 35675:return cb;case 35676:return ub;case 5124:case 35670:return hb;case 35667:case 35671:return db;case 35668:case 35672:return fb;case 35669:case 35673:return pb;case 5125:return mb;case 36294:return gb;case 36295:return vb;case 36296:return xb;case 35678:case 36198:case 36298:case 36306:case 35682:return _b;case 35679:case 36299:case 36307:return yb;case 35680:case 36300:case 36308:case 36293:return bb;case 36289:case 36303:case 36311:case 36292:return Mb}}var wb=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=rb(t.type)}},Tb=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sb(t.type)}},Eb=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let n=0,a=r.length;n!==a;++n){let s=r[n];s.setValue(e,t[s.id],i)}}},Xu=/(\w+)(\])?(\[|\.)?/g;function Np(e,t){e.seq.push(t),e.map[t.id]=t}function Ab(e,t,i){let r=e.name,n=r.length;for(Xu.lastIndex=0;;){let a=Xu.exec(r),s=Xu.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===n){Np(i,c===void 0?new wb(o,e,t):new Tb(o,e,t));break}else{let h=i.map[o];h===void 0&&(h=new Eb(o),Np(i,h)),i=h}}}var Cl=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let n=e.getActiveUniform(t,r),a=e.getUniformLocation(t,n.name);Ab(n,a,this)}}setValue(e,t,i,r){let n=this.map[t];n!==void 0&&n.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let n=0,a=t.length;n!==a;++n){let s=t[n],o=i[s.id];o.needsUpdate!==!1&&s.setValue(e,o.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,n=e.length;r!==n;++r){let a=e[r];a.id in t&&i.push(a)}return i}};function Fp(e,t,i){let r=e.createShader(t);return e.shaderSource(r,i),e.compileShader(r),r}var Cb=37297,Rb=0;function Lb(e,t){let i=e.split(`
`),r=[],n=Math.max(t-6,0),a=Math.min(t+6,i.length);for(let s=n;s<a;s++){let o=s+1;r.push(`${o===t?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var zp=new ut;function Ib(e){It._getMatrix(zp,It.workingColorSpace,e);let t=`mat3( ${zp.elements.map(i=>i.toFixed(4))} )`;switch(It.getTransfer(e)){case Ll:return[t,"LinearTransferOETF"];case zt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Op(e,t,i){let r=e.getShaderParameter(t,e.COMPILE_STATUS),n=(e.getShaderInfoLog(t)||"").trim();if(r&&n==="")return"";let a=/ERROR: 0:(\d+)/.exec(n);if(a){let s=parseInt(a[1]);return i.toUpperCase()+`

`+n+`

`+Lb(e.getShaderSource(t),s)}else return n}function Pb(e,t){let i=Ib(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function Db(e,t){let i;switch(t){case xv:i="Linear";break;case _v:i="Reinhard";break;case yv:i="Cineon";break;case bv:i="ACESFilmic";break;case Sv:i="AgX";break;case wv:i="Neutral";break;case Mv:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),i="Linear"}return"vec3 "+e+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var bl=new Z;function Ub(){It.getLuminanceCoefficients(bl);let e=bl.x.toFixed(4),t=bl.y.toFixed(4),i=bl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kb(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function Nb(e){let t=[];for(let i in e){let r=e[i];r!==!1&&t.push("#define "+i+" "+r)}return t.join(`
`)}function Fb(e,t){let i={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let n=0;n<r;n++){let a=e.getActiveAttrib(t,n),s=a.name,o=1;a.type===e.FLOAT_MAT2&&(o=2),a.type===e.FLOAT_MAT3&&(o=3),a.type===e.FLOAT_MAT4&&(o=4),i[s]={type:a.type,location:e.getAttribLocation(t,s),locationSize:o}}return i}function io(e){return e!==""}function Hp(e,t){let i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bp(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var zb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hh(e){return e.replace(zb,Hb)}var Ob=new Map;function Hb(e,t){let i=mt[t];if(i===void 0){let r=Ob.get(t);if(r!==void 0)i=mt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,r);else throw new Error("Can not resolve #include <"+t+">")}return Hh(i)}var Bb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vp(e){return e.replace(Bb,Vb)}function Vb(e,t,i,r){let n="";for(let a=parseInt(t);a<parseInt(i);a++)n+=r.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Gp(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function Gb(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===qp?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===Bh?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===tn&&(t="SHADOWMAP_TYPE_VSM"),t}function $b(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case es:case ts:t="ENVMAP_TYPE_CUBE";break;case kl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wb(e){let t="ENVMAP_MODE_REFLECTION";return e.envMap&&e.envMapMode===ts&&(t="ENVMAP_MODE_REFRACTION"),t}function jb(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case Vh:t="ENVMAP_BLENDING_MULTIPLY";break;case gv:t="ENVMAP_BLENDING_MIX";break;case vv:t="ENVMAP_BLENDING_ADD";break}return t}function qb(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let i=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function Xb(e,t,i,r){let n=e.getContext(),a=i.defines,s=i.vertexShader,o=i.fragmentShader,l=Gb(i),c=$b(i),h=Wb(i),f=jb(i),d=qb(i),x=kb(i),v=Nb(a),g=n.createProgram(),m,u,_=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(io).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v].filter(io).join(`
`),u.length>0&&(u+=`
`)):(m=[Gp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),u=[Gp(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,v,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Dn?"#define TONE_MAPPING":"",i.toneMapping!==Dn?mt.tonemapping_pars_fragment:"",i.toneMapping!==Dn?Db("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",mt.colorspace_pars_fragment,Pb("linearToOutputTexel",i.outputColorSpace),Ub(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(io).join(`
`)),s=Hh(s),s=Hp(s,i),s=Bp(s,i),o=Hh(o),o=Hp(o,i),o=Bp(o,i),s=Vp(s),o=Vp(o),i.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",i.glslVersion===Xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let p=_+m+s,y=_+u+o,M=Fp(n,n.VERTEX_SHADER,p),b=Fp(n,n.FRAGMENT_SHADER,y);n.attachShader(g,M),n.attachShader(g,b),i.index0AttributeName!==void 0?n.bindAttribLocation(g,0,i.index0AttributeName):i.morphTargets===!0&&n.bindAttribLocation(g,0,"position"),n.linkProgram(g);function S(C){if(e.debug.checkShaderErrors){let R=n.getProgramInfoLog(g)||"",A=n.getShaderInfoLog(M)||"",L=n.getShaderInfoLog(b)||"",I=R.trim(),P=A.trim(),F=L.trim(),k=!0,O=!0;if(n.getProgramParameter(g,n.LINK_STATUS)===!1)if(k=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(n,g,M,b);else{let V=Op(n,M,"vertex"),$=Op(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(g,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+V+`
`+$)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(P===""||F==="")&&(O=!1);O&&(C.diagnostics={runnable:k,programLog:I,vertexShader:{log:P,prefix:m},fragmentShader:{log:F,prefix:u}})}n.deleteShader(M),n.deleteShader(b),E=new Cl(n,g),T=Fb(n,g)}let E;this.getUniforms=function(){return E===void 0&&S(this),E};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let w=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=n.getProgramParameter(g,Cb)),w},this.destroy=function(){r.releaseStatesOfProgram(this),n.deleteProgram(g),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=Rb++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}var Zb=0,Yb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),n=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(n)===!1&&(a.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Kb(e),t.set(e,i)),i}},Kb=class{constructor(e){this.id=Zb++,this.code=e,this.usedTimes=0}};function Jb(e,t,i,r,n,a,s){let o=new fm,l=new Yb,c=new Set,h=[],f=n.logarithmicDepthBuffer,d=n.vertexTextures,x=n.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,w,C,R,A){let L=R.fog,I=A.geometry,P=T.isMeshStandardMaterial?R.environment:null,F=(T.isMeshStandardMaterial?i:t).get(T.envMap||P),k=F&&F.mapping===kl?F.image.height:null,O=v[T.type];T.precision!==null&&(x=n.getMaxPrecision(T.precision),x!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",x,"instead."));let V=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,$=V!==void 0?V.length:0,Y=0;I.morphAttributes.position!==void 0&&(Y=1),I.morphAttributes.normal!==void 0&&(Y=2),I.morphAttributes.color!==void 0&&(Y=3);let he,le,X,ie;if(O){let Et=wr[O];he=Et.vertexShader,le=Et.fragmentShader}else he=T.vertexShader,le=T.fragmentShader,l.update(T),X=l.getVertexShaderID(T),ie=l.getFragmentShaderID(T);let re=e.getRenderTarget(),fe=e.state.buffers.depth.getReversed(),K=A.isInstancedMesh===!0,ee=A.isBatchedMesh===!0,oe=!!T.map,N=!!T.matcap,me=!!F,Ae=!!T.aoMap,Fe=!!T.lightMap,ye=!!T.bumpMap,rt=!!T.normalMap,Re=!!T.displacementMap,Pe=!!T.emissiveMap,gt=!!T.metalnessMap,De=!!T.roughnessMap,Mt=T.anisotropy>0,H=T.clearcoat>0,U=T.dispersion>0,Q=T.iridescence>0,ce=T.sheen>0,de=T.transmission>0,ue=Mt&&!!T.anisotropyMap,ze=H&&!!T.clearcoatMap,Me=H&&!!T.clearcoatNormalMap,je=H&&!!T.clearcoatRoughnessMap,qe=Q&&!!T.iridescenceMap,_e=Q&&!!T.iridescenceThicknessMap,we=ce&&!!T.sheenColorMap,Ke=ce&&!!T.sheenRoughnessMap,We=!!T.specularMap,Le=!!T.specularColorMap,pt=!!T.specularIntensityMap,q=de&&!!T.transmissionMap,Ue=de&&!!T.thicknessMap,Ee=!!T.gradientMap,Ve=!!T.alphaMap,xe=T.alphaTest>0,pe=!!T.alphaHash,$e=!!T.extensions,Qe=Dn;T.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Qe=e.toneMapping);let Gt={shaderID:O,shaderType:T.type,shaderName:T.name,vertexShader:he,fragmentShader:le,defines:T.defines,customVertexShaderID:X,customFragmentShaderID:ie,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:x,batching:ee,batchingColor:ee&&A._colorsTexture!==null,instancing:K,instancingColor:K&&A.instanceColor!==null,instancingMorph:K&&A.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:re===null?e.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:is,alphaToCoverage:!!T.alphaToCoverage,map:oe,matcap:N,envMap:me,envMapMode:me&&F.mapping,envMapCubeUVHeight:k,aoMap:Ae,lightMap:Fe,bumpMap:ye,normalMap:rt,displacementMap:d&&Re,emissiveMap:Pe,normalMapObjectSpace:rt&&T.normalMapType===Cv,normalMapTangentSpace:rt&&T.normalMapType===rm,metalnessMap:gt,roughnessMap:De,anisotropy:Mt,anisotropyMap:ue,clearcoat:H,clearcoatMap:ze,clearcoatNormalMap:Me,clearcoatRoughnessMap:je,dispersion:U,iridescence:Q,iridescenceMap:qe,iridescenceThicknessMap:_e,sheen:ce,sheenColorMap:we,sheenRoughnessMap:Ke,specularMap:We,specularColorMap:Le,specularIntensityMap:pt,transmission:de,transmissionMap:q,thicknessMap:Ue,gradientMap:Ee,opaque:T.transparent===!1&&T.blending===Pn&&T.alphaToCoverage===!1,alphaMap:Ve,alphaTest:xe,alphaHash:pe,combine:T.combine,mapUv:oe&&g(T.map.channel),aoMapUv:Ae&&g(T.aoMap.channel),lightMapUv:Fe&&g(T.lightMap.channel),bumpMapUv:ye&&g(T.bumpMap.channel),normalMapUv:rt&&g(T.normalMap.channel),displacementMapUv:Re&&g(T.displacementMap.channel),emissiveMapUv:Pe&&g(T.emissiveMap.channel),metalnessMapUv:gt&&g(T.metalnessMap.channel),roughnessMapUv:De&&g(T.roughnessMap.channel),anisotropyMapUv:ue&&g(T.anisotropyMap.channel),clearcoatMapUv:ze&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:Me&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:je&&g(T.clearcoatRoughnessMap.channel),iridescenceMapUv:qe&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:we&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&g(T.sheenRoughnessMap.channel),specularMapUv:We&&g(T.specularMap.channel),specularColorMapUv:Le&&g(T.specularColorMap.channel),specularIntensityMapUv:pt&&g(T.specularIntensityMap.channel),transmissionMapUv:q&&g(T.transmissionMap.channel),thicknessMapUv:Ue&&g(T.thicknessMap.channel),alphaMapUv:Ve&&g(T.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(rt||Mt),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!I.attributes.uv&&(oe||Ve),fog:!!L,useFog:T.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:T.flatShading===!0&&T.wireframe===!1,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:fe,skinning:A.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:Y,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:T.dithering,shadowMapEnabled:e.shadowMap.enabled&&C.length>0,shadowMapType:e.shadowMap.type,toneMapping:Qe,decodeVideoTexture:oe&&T.map.isVideoTexture===!0&&It.getTransfer(T.map.colorSpace)===zt,decodeVideoTextureEmissive:Pe&&T.emissiveMap.isVideoTexture===!0&&It.getTransfer(T.emissiveMap.colorSpace)===zt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Xt,flipSided:T.side===xi,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:$e&&T.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&T.extensions.multiDraw===!0||ee)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function u(T){let w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(let C in T.defines)w.push(C),w.push(T.defines[C]);return T.isRawShaderMaterial===!1&&(_(w,T),p(w,T),w.push(e.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function _(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function p(T,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),w.gradientMap&&o.enable(22),T.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reversedDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),T.push(o.mask)}function y(T){let w=v[T.type],C;if(w){let R=wr[w];C=rx.clone(R.uniforms)}else C=T.uniforms;return C}function M(T,w){let C;for(let R=0,A=h.length;R<A;R++){let L=h[R];if(L.cacheKey===w){C=L,++C.usedTimes;break}}return C===void 0&&(C=new Xb(e,w,T,a),h.push(C)),C}function b(T){if(--T.usedTimes===0){let w=h.indexOf(T);h[w]=h[h.length-1],h.pop(),T.destroy()}}function S(T){l.remove(T)}function E(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:S,programs:h,dispose:E}}function Qb(){let e=new WeakMap;function t(s){return e.has(s)}function i(s){let o=e.get(s);return o===void 0&&(o={},e.set(s,o)),o}function r(s){e.delete(s)}function n(s,o,l){e.get(s)[o]=l}function a(){e=new WeakMap}return{has:t,get:i,remove:r,update:n,dispose:a}}function eM(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function $p(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Wp(){let e=[],t=0,i=[],r=[],n=[];function a(){t=0,i.length=0,r.length=0,n.length=0}function s(f,d,x,v,g,m){let u=e[t];return u===void 0?(u={id:f.id,object:f,geometry:d,material:x,groupOrder:v,renderOrder:f.renderOrder,z:g,group:m},e[t]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=x,u.groupOrder=v,u.renderOrder=f.renderOrder,u.z=g,u.group=m),t++,u}function o(f,d,x,v,g,m){let u=s(f,d,x,v,g,m);x.transmission>0?r.push(u):x.transparent===!0?n.push(u):i.push(u)}function l(f,d,x,v,g,m){let u=s(f,d,x,v,g,m);x.transmission>0?r.unshift(u):x.transparent===!0?n.unshift(u):i.unshift(u)}function c(f,d){i.length>1&&i.sort(f||eM),r.length>1&&r.sort(d||$p),n.length>1&&n.sort(d||$p)}function h(){for(let f=t,d=e.length;f<d;f++){let x=e[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:i,transmissive:r,transparent:n,init:a,push:o,unshift:l,finish:h,sort:c}}function tM(){let e=new WeakMap;function t(r,n){let a=e.get(r),s;return a===void 0?(s=new Wp,e.set(r,[s])):n>=a.length?(s=new Wp,a.push(s)):s=a[n],s}function i(){e=new WeakMap}return{get:t,dispose:i}}function iM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={direction:new Z,color:new ke};break;case"SpotLight":i={position:new Z,direction:new Z,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new Z,color:new ke,distance:0,decay:0};break;case"HemisphereLight":i={direction:new Z,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":i={color:new ke,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return e[t.id]=i,i}}}function rM(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let i;switch(t.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=i,i}}}var nM=0;function aM(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function sM(e){let t=new iM,i=rM(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new Z);let n=new Z,a=new kt,s=new kt;function o(c){let h=0,f=0,d=0;for(let T=0;T<9;T++)r.probe[T].set(0,0,0);let x=0,v=0,g=0,m=0,u=0,_=0,p=0,y=0,M=0,b=0,S=0;c.sort(aM);for(let T=0,w=c.length;T<w;T++){let C=c[T],R=C.color,A=C.intensity,L=C.distance,I=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=R.r*A,f+=R.g*A,d+=R.b*A;else if(C.isLightProbe){for(let P=0;P<9;P++)r.probe[P].addScaledVector(C.sh.coefficients[P],A);S++}else if(C.isDirectionalLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let F=C.shadow,k=i.get(C);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,r.directionalShadow[x]=k,r.directionalShadowMap[x]=I,r.directionalShadowMatrix[x]=C.shadow.matrix,_++}r.directional[x]=P,x++}else if(C.isSpotLight){let P=t.get(C);P.position.setFromMatrixPosition(C.matrixWorld),P.color.copy(R).multiplyScalar(A),P.distance=L,P.coneCos=Math.cos(C.angle),P.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),P.decay=C.decay,r.spot[g]=P;let F=C.shadow;if(C.map&&(r.spotLightMap[M]=C.map,M++,F.updateMatrices(C),C.castShadow&&b++),r.spotLightMatrix[g]=F.matrix,C.castShadow){let k=i.get(C);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,r.spotShadow[g]=k,r.spotShadowMap[g]=I,y++}g++}else if(C.isRectAreaLight){let P=t.get(C);P.color.copy(R).multiplyScalar(A),P.halfWidth.set(C.width*.5,0,0),P.halfHeight.set(0,C.height*.5,0),r.rectArea[m]=P,m++}else if(C.isPointLight){let P=t.get(C);if(P.color.copy(C.color).multiplyScalar(C.intensity),P.distance=C.distance,P.decay=C.decay,C.castShadow){let F=C.shadow,k=i.get(C);k.shadowIntensity=F.intensity,k.shadowBias=F.bias,k.shadowNormalBias=F.normalBias,k.shadowRadius=F.radius,k.shadowMapSize=F.mapSize,k.shadowCameraNear=F.camera.near,k.shadowCameraFar=F.camera.far,r.pointShadow[v]=k,r.pointShadowMap[v]=I,r.pointShadowMatrix[v]=C.shadow.matrix,p++}r.point[v]=P,v++}else if(C.isHemisphereLight){let P=t.get(C);P.skyColor.copy(C.color).multiplyScalar(A),P.groundColor.copy(C.groundColor).multiplyScalar(A),r.hemi[u]=P,u++}}m>0&&(e.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ie.LTC_FLOAT_1,r.rectAreaLTC2=Ie.LTC_FLOAT_2):(r.rectAreaLTC1=Ie.LTC_HALF_1,r.rectAreaLTC2=Ie.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=f,r.ambient[2]=d;let E=r.hash;(E.directionalLength!==x||E.pointLength!==v||E.spotLength!==g||E.rectAreaLength!==m||E.hemiLength!==u||E.numDirectionalShadows!==_||E.numPointShadows!==p||E.numSpotShadows!==y||E.numSpotMaps!==M||E.numLightProbes!==S)&&(r.directional.length=x,r.spot.length=g,r.rectArea.length=m,r.point.length=v,r.hemi.length=u,r.directionalShadow.length=_,r.directionalShadowMap.length=_,r.pointShadow.length=p,r.pointShadowMap.length=p,r.spotShadow.length=y,r.spotShadowMap.length=y,r.directionalShadowMatrix.length=_,r.pointShadowMatrix.length=p,r.spotLightMatrix.length=y+M-b,r.spotLightMap.length=M,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=S,E.directionalLength=x,E.pointLength=v,E.spotLength=g,E.rectAreaLength=m,E.hemiLength=u,E.numDirectionalShadows=_,E.numPointShadows=p,E.numSpotShadows=y,E.numSpotMaps=M,E.numLightProbes=S,r.version=nM++)}function l(c,h){let f=0,d=0,x=0,v=0,g=0,m=h.matrixWorldInverse;for(let u=0,_=c.length;u<_;u++){let p=c[u];if(p.isDirectionalLight){let y=r.directional[f];y.direction.setFromMatrixPosition(p.matrixWorld),n.setFromMatrixPosition(p.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),f++}else if(p.isSpotLight){let y=r.spot[x];y.position.setFromMatrixPosition(p.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(p.matrixWorld),n.setFromMatrixPosition(p.target.matrixWorld),y.direction.sub(n),y.direction.transformDirection(m),x++}else if(p.isRectAreaLight){let y=r.rectArea[v];y.position.setFromMatrixPosition(p.matrixWorld),y.position.applyMatrix4(m),s.identity(),a.copy(p.matrixWorld),a.premultiply(m),s.extractRotation(a),y.halfWidth.set(p.width*.5,0,0),y.halfHeight.set(0,p.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),v++}else if(p.isPointLight){let y=r.point[d];y.position.setFromMatrixPosition(p.matrixWorld),y.position.applyMatrix4(m),d++}else if(p.isHemisphereLight){let y=r.hemi[g];y.direction.setFromMatrixPosition(p.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:r}}function jp(e){let t=new sM(e),i=[],r=[];function n(h){c.camera=h,i.length=0,r.length=0}function a(h){i.push(h)}function s(h){r.push(h)}function o(){t.setup(i)}function l(h){t.setupView(i,h)}let c={lightsArray:i,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:s}}function oM(e){let t=new WeakMap;function i(n,a=0){let s=t.get(n),o;return s===void 0?(o=new jp(e),t.set(n,[o])):a>=s.length?(o=new jp(e),s.push(o)):o=s[a],o}function r(){t=new WeakMap}return{get:i,dispose:r}}var lM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cM=`uniform sampler2D shadow_pass;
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
}`;function uM(e,t,i){let r=new uo,n=new ct,a=new ct,s=new At,o=new mx({depthPacking:Av}),l=new gx,c={},h=i.maxTextureSize,f={[kn]:xi,[xi]:kn,[Xt]:Xt},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:lM,fragmentShader:cM}),x=d.clone();x.defines.HORIZONTAL_PASS=1;let v=new ti;v.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Pt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qp;let u=this.type;this.render=function(b,S,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let T=e.getRenderTarget(),w=e.getActiveCubeFace(),C=e.getActiveMipmapLevel(),R=e.state;R.setBlending(In),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let A=u!==tn&&this.type===tn,L=u===tn&&this.type!==tn;for(let I=0,P=b.length;I<P;I++){let F=b[I],k=F.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let O=k.getFrameExtents();if(n.multiply(O),a.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/O.x),n.x=a.x*O.x,k.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/O.y),n.y=a.y*O.y,k.mapSize.y=a.y)),k.map===null||A===!0||L===!0){let $=this.type!==tn?{minFilter:Ki,magFilter:Ki}:{};k.map!==null&&k.map.dispose(),k.map=new sn(n.x,n.y,$),k.map.texture.name=F.name+".shadowMap",k.camera.updateProjectionMatrix()}e.setRenderTarget(k.map),e.clear();let V=k.getViewportCount();for(let $=0;$<V;$++){let Y=k.getViewport($);s.set(a.x*Y.x,a.y*Y.y,a.x*Y.z,a.y*Y.w),R.viewport(s),k.updateMatrices(F,$),r=k.getFrustum(),y(S,E,k.camera,F,this.type)}k.isPointLightShadow!==!0&&this.type===tn&&_(k,E),k.needsUpdate=!1}u=this.type,m.needsUpdate=!1,e.setRenderTarget(T,w,C)};function _(b,S){let E=t.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,x.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,x.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new sn(n.x,n.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,e.setRenderTarget(b.mapPass),e.clear(),e.renderBufferDirect(S,null,E,d,g,null),x.uniforms.shadow_pass.value=b.mapPass.texture,x.uniforms.resolution.value=b.mapSize,x.uniforms.radius.value=b.radius,e.setRenderTarget(b.map),e.clear(),e.renderBufferDirect(S,null,E,x,g,null)}function p(b,S,E,T){let w=null,C=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(C!==void 0)w=C;else if(w=E.isPointLight===!0?l:o,e.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let R=w.uuid,A=S.uuid,L=c[R];L===void 0&&(L={},c[R]=L);let I=L[A];I===void 0&&(I=w.clone(),L[A]=I,S.addEventListener("dispose",M)),w=I}if(w.visible=S.visible,w.wireframe=S.wireframe,T===tn?w.side=S.shadowSide!==null?S.shadowSide:S.side:w.side=S.shadowSide!==null?S.shadowSide:f[S.side],w.alphaMap=S.alphaMap,w.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,w.map=S.map,w.clipShadows=S.clipShadows,w.clippingPlanes=S.clippingPlanes,w.clipIntersection=S.clipIntersection,w.displacementMap=S.displacementMap,w.displacementScale=S.displacementScale,w.displacementBias=S.displacementBias,w.wireframeLinewidth=S.wireframeLinewidth,w.linewidth=S.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=e.properties.get(w);R.light=E}return w}function y(b,S,E,T,w){if(b.visible===!1)return;if(b.layers.test(S.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&w===tn)&&(!b.frustumCulled||r.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let R=t.update(b),A=b.material;if(Array.isArray(A)){let L=R.groups;for(let I=0,P=L.length;I<P;I++){let F=L[I],k=A[F.materialIndex];if(k&&k.visible){let O=p(b,k,T,w);b.onBeforeShadow(e,b,S,E,R,O,F),e.renderBufferDirect(E,null,R,O,b,F),b.onAfterShadow(e,b,S,E,R,O,F)}}}else if(A.visible){let L=p(b,A,T,w);b.onBeforeShadow(e,b,S,E,R,L,null),e.renderBufferDirect(E,null,R,L,b,null),b.onAfterShadow(e,b,S,E,R,L,null)}}let C=b.children;for(let R=0,A=C.length;R<A;R++)y(C[R],S,E,T,w)}function M(b){b.target.removeEventListener("dispose",M);for(let S in c){let E=c[S],T=b.target.uuid;T in E&&(E[T].dispose(),delete E[T])}}}var hM={[Ku]:Ju,[Qu]:ih,[eh]:rh,[Qa]:th,[Ju]:Ku,[ih]:Qu,[rh]:eh,[th]:Qa};function dM(e,t){function i(){let q=!1,Ue=new At,Ee=null,Ve=new At(0,0,0,0);return{setMask:function(xe){Ee!==xe&&!q&&(e.colorMask(xe,xe,xe,xe),Ee=xe)},setLocked:function(xe){q=xe},setClear:function(xe,pe,$e,Qe,Gt){Gt===!0&&(xe*=Qe,pe*=Qe,$e*=Qe),Ue.set(xe,pe,$e,Qe),Ve.equals(Ue)===!1&&(e.clearColor(xe,pe,$e,Qe),Ve.copy(Ue))},reset:function(){q=!1,Ee=null,Ve.set(-1,0,0,0)}}}function r(){let q=!1,Ue=!1,Ee=null,Ve=null,xe=null;return{setReversed:function(pe){if(Ue!==pe){let $e=t.get("EXT_clip_control");pe?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT),Ue=pe;let Qe=xe;xe=null,this.setClear(Qe)}},getReversed:function(){return Ue},setTest:function(pe){pe?re(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(pe){Ee!==pe&&!q&&(e.depthMask(pe),Ee=pe)},setFunc:function(pe){if(Ue&&(pe=hM[pe]),Ve!==pe){switch(pe){case Ku:e.depthFunc(e.NEVER);break;case Ju:e.depthFunc(e.ALWAYS);break;case Qu:e.depthFunc(e.LESS);break;case Qa:e.depthFunc(e.LEQUAL);break;case eh:e.depthFunc(e.EQUAL);break;case th:e.depthFunc(e.GEQUAL);break;case ih:e.depthFunc(e.GREATER);break;case rh:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Ve=pe}},setLocked:function(pe){q=pe},setClear:function(pe){xe!==pe&&(Ue&&(pe=1-pe),e.clearDepth(pe),xe=pe)},reset:function(){q=!1,Ee=null,Ve=null,xe=null,Ue=!1}}}function n(){let q=!1,Ue=null,Ee=null,Ve=null,xe=null,pe=null,$e=null,Qe=null,Gt=null;return{setTest:function(Et){q||(Et?re(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(Et){Ue!==Et&&!q&&(e.stencilMask(Et),Ue=Et)},setFunc:function(Et,ji,Ri){(Ee!==Et||Ve!==ji||xe!==Ri)&&(e.stencilFunc(Et,ji,Ri),Ee=Et,Ve=ji,xe=Ri)},setOp:function(Et,ji,Ri){(pe!==Et||$e!==ji||Qe!==Ri)&&(e.stencilOp(Et,ji,Ri),pe=Et,$e=ji,Qe=Ri)},setLocked:function(Et){q=Et},setClear:function(Et){Gt!==Et&&(e.clearStencil(Et),Gt=Et)},reset:function(){q=!1,Ue=null,Ee=null,Ve=null,xe=null,pe=null,$e=null,Qe=null,Gt=null}}}let a=new i,s=new r,o=new n,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,x=[],v=null,g=!1,m=null,u=null,_=null,p=null,y=null,M=null,b=null,S=new ke(0,0,0),E=0,T=!1,w=null,C=null,R=null,A=null,L=null,I=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,F=0,k=e.getParameter(e.VERSION);k.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(k)[1]),P=F>=1):k.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),P=F>=2);let O=null,V={},$=e.getParameter(e.SCISSOR_BOX),Y=e.getParameter(e.VIEWPORT),he=new At().fromArray($),le=new At().fromArray(Y);function X(q,Ue,Ee,Ve){let xe=new Uint8Array(4),pe=e.createTexture();e.bindTexture(q,pe),e.texParameteri(q,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(q,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let $e=0;$e<Ee;$e++)q===e.TEXTURE_3D||q===e.TEXTURE_2D_ARRAY?e.texImage3D(Ue,0,e.RGBA,1,1,Ve,0,e.RGBA,e.UNSIGNED_BYTE,xe):e.texImage2D(Ue+$e,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,xe);return pe}let ie={};ie[e.TEXTURE_2D]=X(e.TEXTURE_2D,e.TEXTURE_2D,1),ie[e.TEXTURE_CUBE_MAP]=X(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[e.TEXTURE_2D_ARRAY]=X(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ie[e.TEXTURE_3D]=X(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),re(e.DEPTH_TEST),s.setFunc(Qa),ye(!1),rt(Bf),re(e.CULL_FACE),Ae(In);function re(q){h[q]!==!0&&(e.enable(q),h[q]=!0)}function fe(q){h[q]!==!1&&(e.disable(q),h[q]=!1)}function K(q,Ue){return f[q]!==Ue?(e.bindFramebuffer(q,Ue),f[q]=Ue,q===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=Ue),q===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=Ue),!0):!1}function ee(q,Ue){let Ee=x,Ve=!1;if(q){Ee=d.get(Ue),Ee===void 0&&(Ee=[],d.set(Ue,Ee));let xe=q.textures;if(Ee.length!==xe.length||Ee[0]!==e.COLOR_ATTACHMENT0){for(let pe=0,$e=xe.length;pe<$e;pe++)Ee[pe]=e.COLOR_ATTACHMENT0+pe;Ee.length=xe.length,Ve=!0}}else Ee[0]!==e.BACK&&(Ee[0]=e.BACK,Ve=!0);Ve&&e.drawBuffers(Ee)}function oe(q){return v!==q?(e.useProgram(q),v=q,!0):!1}let N={[ia]:e.FUNC_ADD,[Q2]:e.FUNC_SUBTRACT,[ev]:e.FUNC_REVERSE_SUBTRACT};N[tv]=e.MIN,N[iv]=e.MAX;let me={[rv]:e.ZERO,[nv]:e.ONE,[av]:e.SRC_COLOR,[Zu]:e.SRC_ALPHA,[hv]:e.SRC_ALPHA_SATURATE,[cv]:e.DST_COLOR,[ov]:e.DST_ALPHA,[sv]:e.ONE_MINUS_SRC_COLOR,[Yu]:e.ONE_MINUS_SRC_ALPHA,[uv]:e.ONE_MINUS_DST_COLOR,[lv]:e.ONE_MINUS_DST_ALPHA,[dv]:e.CONSTANT_COLOR,[fv]:e.ONE_MINUS_CONSTANT_COLOR,[pv]:e.CONSTANT_ALPHA,[mv]:e.ONE_MINUS_CONSTANT_ALPHA};function Ae(q,Ue,Ee,Ve,xe,pe,$e,Qe,Gt,Et){if(q===In){g===!0&&(fe(e.BLEND),g=!1);return}if(g===!1&&(re(e.BLEND),g=!0),q!==J2){if(q!==m||Et!==T){if((u!==ia||y!==ia)&&(e.blendEquation(e.FUNC_ADD),u=ia,y=ia),Et)switch(q){case Pn:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Gi:e.blendFunc(e.ONE,e.ONE);break;case Vf:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case Gf:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case Pn:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Gi:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Vf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}_=null,p=null,M=null,b=null,S.set(0,0,0),E=0,m=q,T=Et}return}xe=xe||Ue,pe=pe||Ee,$e=$e||Ve,(Ue!==u||xe!==y)&&(e.blendEquationSeparate(N[Ue],N[xe]),u=Ue,y=xe),(Ee!==_||Ve!==p||pe!==M||$e!==b)&&(e.blendFuncSeparate(me[Ee],me[Ve],me[pe],me[$e]),_=Ee,p=Ve,M=pe,b=$e),(Qe.equals(S)===!1||Gt!==E)&&(e.blendColor(Qe.r,Qe.g,Qe.b,Gt),S.copy(Qe),E=Gt),m=q,T=!1}function Fe(q,Ue){q.side===Xt?fe(e.CULL_FACE):re(e.CULL_FACE);let Ee=q.side===xi;Ue&&(Ee=!Ee),ye(Ee),q.blending===Pn&&q.transparent===!1?Ae(In):Ae(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),s.setFunc(q.depthFunc),s.setTest(q.depthTest),s.setMask(q.depthWrite),a.setMask(q.colorWrite);let Ve=q.stencilWrite;o.setTest(Ve),Ve&&(o.setMask(q.stencilWriteMask),o.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),o.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Pe(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(q){w!==q&&(q?e.frontFace(e.CW):e.frontFace(e.CCW),w=q)}function rt(q){q!==Y2?(re(e.CULL_FACE),q!==C&&(q===Bf?e.cullFace(e.BACK):q===K2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):fe(e.CULL_FACE),C=q}function Re(q){q!==R&&(P&&e.lineWidth(q),R=q)}function Pe(q,Ue,Ee){q?(re(e.POLYGON_OFFSET_FILL),(A!==Ue||L!==Ee)&&(e.polygonOffset(Ue,Ee),A=Ue,L=Ee)):fe(e.POLYGON_OFFSET_FILL)}function gt(q){q?re(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function De(q){q===void 0&&(q=e.TEXTURE0+I-1),O!==q&&(e.activeTexture(q),O=q)}function Mt(q,Ue,Ee){Ee===void 0&&(O===null?Ee=e.TEXTURE0+I-1:Ee=O);let Ve=V[Ee];Ve===void 0&&(Ve={type:void 0,texture:void 0},V[Ee]=Ve),(Ve.type!==q||Ve.texture!==Ue)&&(O!==Ee&&(e.activeTexture(Ee),O=Ee),e.bindTexture(q,Ue||ie[q]),Ve.type=q,Ve.texture=Ue)}function H(){let q=V[O];q!==void 0&&q.type!==void 0&&(e.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function U(){try{e.compressedTexImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Q(){try{e.compressedTexImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ce(){try{e.texSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function de(){try{e.texSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ue(){try{e.compressedTexSubImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function ze(){try{e.compressedTexSubImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Me(){try{e.texStorage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function je(){try{e.texStorage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function qe(){try{e.texImage2D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function _e(){try{e.texImage3D(...arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function we(q){he.equals(q)===!1&&(e.scissor(q.x,q.y,q.z,q.w),he.copy(q))}function Ke(q){le.equals(q)===!1&&(e.viewport(q.x,q.y,q.z,q.w),le.copy(q))}function We(q,Ue){let Ee=c.get(Ue);Ee===void 0&&(Ee=new WeakMap,c.set(Ue,Ee));let Ve=Ee.get(q);Ve===void 0&&(Ve=e.getUniformBlockIndex(Ue,q.name),Ee.set(q,Ve))}function Le(q,Ue){let Ee=c.get(Ue).get(q);l.get(Ue)!==Ee&&(e.uniformBlockBinding(Ue,Ee,q.__bindingPointIndex),l.set(Ue,Ee))}function pt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},O=null,V={},f={},d=new WeakMap,x=[],v=null,g=!1,m=null,u=null,_=null,p=null,y=null,M=null,b=null,S=new ke(0,0,0),E=0,T=!1,w=null,C=null,R=null,A=null,L=null,he.set(0,0,e.canvas.width,e.canvas.height),le.set(0,0,e.canvas.width,e.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:re,disable:fe,bindFramebuffer:K,drawBuffers:ee,useProgram:oe,setBlending:Ae,setMaterial:Fe,setFlipSided:ye,setCullFace:rt,setLineWidth:Re,setPolygonOffset:Pe,setScissorTest:gt,activeTexture:De,bindTexture:Mt,unbindTexture:H,compressedTexImage2D:U,compressedTexImage3D:Q,texImage2D:qe,texImage3D:_e,updateUBOMapping:We,uniformBlockBinding:Le,texStorage2D:Me,texStorage3D:je,texSubImage2D:ce,texSubImage3D:de,compressedTexSubImage2D:ue,compressedTexSubImage3D:ze,scissor:we,viewport:Ke,reset:pt}}function fM(e,t,i,r,n,a,s){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,f,d=new WeakMap,x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(H,U){return x?new OffscreenCanvas(H,U):Pl("canvas")}function g(H,U,Q){let ce=1,de=Mt(H);if((de.width>Q||de.height>Q)&&(ce=Q/Math.max(de.width,de.height)),ce<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let ue=Math.floor(ce*de.width),ze=Math.floor(ce*de.height);f===void 0&&(f=v(ue,ze));let Me=U?v(ue,ze):f;return Me.width=ue,Me.height=ze,Me.getContext("2d").drawImage(H,0,0,ue,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ue+"x"+ze+")."),Me}else return"data"in H&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),H;return H}function m(H){return H.generateMipmaps}function u(H){e.generateMipmap(H)}function _(H){return H.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?e.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function p(H,U,Q,ce,de=!1){if(H!==null){if(e[H]!==void 0)return e[H];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let ue=U;if(U===e.RED&&(Q===e.FLOAT&&(ue=e.R32F),Q===e.HALF_FLOAT&&(ue=e.R16F),Q===e.UNSIGNED_BYTE&&(ue=e.R8)),U===e.RED_INTEGER&&(Q===e.UNSIGNED_BYTE&&(ue=e.R8UI),Q===e.UNSIGNED_SHORT&&(ue=e.R16UI),Q===e.UNSIGNED_INT&&(ue=e.R32UI),Q===e.BYTE&&(ue=e.R8I),Q===e.SHORT&&(ue=e.R16I),Q===e.INT&&(ue=e.R32I)),U===e.RG&&(Q===e.FLOAT&&(ue=e.RG32F),Q===e.HALF_FLOAT&&(ue=e.RG16F),Q===e.UNSIGNED_BYTE&&(ue=e.RG8)),U===e.RG_INTEGER&&(Q===e.UNSIGNED_BYTE&&(ue=e.RG8UI),Q===e.UNSIGNED_SHORT&&(ue=e.RG16UI),Q===e.UNSIGNED_INT&&(ue=e.RG32UI),Q===e.BYTE&&(ue=e.RG8I),Q===e.SHORT&&(ue=e.RG16I),Q===e.INT&&(ue=e.RG32I)),U===e.RGB_INTEGER&&(Q===e.UNSIGNED_BYTE&&(ue=e.RGB8UI),Q===e.UNSIGNED_SHORT&&(ue=e.RGB16UI),Q===e.UNSIGNED_INT&&(ue=e.RGB32UI),Q===e.BYTE&&(ue=e.RGB8I),Q===e.SHORT&&(ue=e.RGB16I),Q===e.INT&&(ue=e.RGB32I)),U===e.RGBA_INTEGER&&(Q===e.UNSIGNED_BYTE&&(ue=e.RGBA8UI),Q===e.UNSIGNED_SHORT&&(ue=e.RGBA16UI),Q===e.UNSIGNED_INT&&(ue=e.RGBA32UI),Q===e.BYTE&&(ue=e.RGBA8I),Q===e.SHORT&&(ue=e.RGBA16I),Q===e.INT&&(ue=e.RGBA32I)),U===e.RGB&&(Q===e.UNSIGNED_INT_5_9_9_9_REV&&(ue=e.RGB9_E5),Q===e.UNSIGNED_INT_10F_11F_11F_REV&&(ue=e.R11F_G11F_B10F)),U===e.RGBA){let ze=de?Ll:It.getTransfer(ce);Q===e.FLOAT&&(ue=e.RGBA32F),Q===e.HALF_FLOAT&&(ue=e.RGBA16F),Q===e.UNSIGNED_BYTE&&(ue=ze===zt?e.SRGB8_ALPHA8:e.RGBA8),Q===e.UNSIGNED_SHORT_4_4_4_4&&(ue=e.RGBA4),Q===e.UNSIGNED_SHORT_5_5_5_1&&(ue=e.RGB5_A1)}return(ue===e.R16F||ue===e.R32F||ue===e.RG16F||ue===e.RG32F||ue===e.RGBA16F||ue===e.RGBA32F)&&t.get("EXT_color_buffer_float"),ue}function y(H,U){let Q;return H?U===null||U===an||U===no?Q=e.DEPTH24_STENCIL8:U===rn?Q=e.DEPTH32F_STENCIL8:U===ro&&(Q=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===an||U===no?Q=e.DEPTH_COMPONENT24:U===rn?Q=e.DEPTH_COMPONENT32F:U===ro&&(Q=e.DEPTH_COMPONENT16),Q}function M(H,U){return m(H)===!0||H.isFramebufferTexture&&H.minFilter!==Ki&&H.minFilter!==ar?Math.log2(Math.max(U.width,U.height))+1:H.mipmaps!==void 0&&H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?U.mipmaps.length:1}function b(H){let U=H.target;U.removeEventListener("dispose",b),E(U),U.isVideoTexture&&h.delete(U)}function S(H){let U=H.target;U.removeEventListener("dispose",S),w(U)}function E(H){let U=r.get(H);if(U.__webglInit===void 0)return;let Q=H.source,ce=d.get(Q);if(ce){let de=ce[U.__cacheKey];de.usedTimes--,de.usedTimes===0&&T(H),Object.keys(ce).length===0&&d.delete(Q)}r.remove(H)}function T(H){let U=r.get(H);e.deleteTexture(U.__webglTexture);let Q=H.source,ce=d.get(Q);delete ce[U.__cacheKey],s.memory.textures--}function w(H){let U=r.get(H);if(H.depthTexture&&(H.depthTexture.dispose(),r.remove(H.depthTexture)),H.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(U.__webglFramebuffer[ce]))for(let de=0;de<U.__webglFramebuffer[ce].length;de++)e.deleteFramebuffer(U.__webglFramebuffer[ce][de]);else e.deleteFramebuffer(U.__webglFramebuffer[ce]);U.__webglDepthbuffer&&e.deleteRenderbuffer(U.__webglDepthbuffer[ce])}else{if(Array.isArray(U.__webglFramebuffer))for(let ce=0;ce<U.__webglFramebuffer.length;ce++)e.deleteFramebuffer(U.__webglFramebuffer[ce]);else e.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&e.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&e.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let ce=0;ce<U.__webglColorRenderbuffer.length;ce++)U.__webglColorRenderbuffer[ce]&&e.deleteRenderbuffer(U.__webglColorRenderbuffer[ce]);U.__webglDepthRenderbuffer&&e.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let Q=H.textures;for(let ce=0,de=Q.length;ce<de;ce++){let ue=r.get(Q[ce]);ue.__webglTexture&&(e.deleteTexture(ue.__webglTexture),s.memory.textures--),r.remove(Q[ce])}r.remove(H)}let C=0;function R(){C=0}function A(){let H=C;return H>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+H+" texture units while this GPU supports only "+n.maxTextures),C+=1,H}function L(H){let U=[];return U.push(H.wrapS),U.push(H.wrapT),U.push(H.wrapR||0),U.push(H.magFilter),U.push(H.minFilter),U.push(H.anisotropy),U.push(H.internalFormat),U.push(H.format),U.push(H.type),U.push(H.generateMipmaps),U.push(H.premultiplyAlpha),U.push(H.flipY),U.push(H.unpackAlignment),U.push(H.colorSpace),U.join()}function I(H,U){let Q=r.get(H);if(H.isVideoTexture&&gt(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&Q.__version!==H.version){let ce=H.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(Q,H,U);return}}else H.isExternalTexture&&(Q.__webglTexture=H.sourceTexture?H.sourceTexture:null);i.bindTexture(e.TEXTURE_2D,Q.__webglTexture,e.TEXTURE0+U)}function P(H,U){let Q=r.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&Q.__version!==H.version){ie(Q,H,U);return}i.bindTexture(e.TEXTURE_2D_ARRAY,Q.__webglTexture,e.TEXTURE0+U)}function F(H,U){let Q=r.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&Q.__version!==H.version){ie(Q,H,U);return}i.bindTexture(e.TEXTURE_3D,Q.__webglTexture,e.TEXTURE0+U)}function k(H,U){let Q=r.get(H);if(H.version>0&&Q.__version!==H.version){re(Q,H,U);return}i.bindTexture(e.TEXTURE_CUBE_MAP,Q.__webglTexture,e.TEXTURE0+U)}let O={[sh]:e.REPEAT,[na]:e.CLAMP_TO_EDGE,[oh]:e.MIRRORED_REPEAT},V={[Ki]:e.NEAREST,[Tv]:e.NEAREST_MIPMAP_NEAREST,[Zo]:e.NEAREST_MIPMAP_LINEAR,[ar]:e.LINEAR,[fu]:e.LINEAR_MIPMAP_NEAREST,[aa]:e.LINEAR_MIPMAP_LINEAR},$={[Rv]:e.NEVER,[kv]:e.ALWAYS,[Lv]:e.LESS,[nm]:e.LEQUAL,[Iv]:e.EQUAL,[Uv]:e.GEQUAL,[Pv]:e.GREATER,[Dv]:e.NOTEQUAL};function Y(H,U){if(U.type===rn&&t.has("OES_texture_float_linear")===!1&&(U.magFilter===ar||U.magFilter===fu||U.magFilter===Zo||U.magFilter===aa||U.minFilter===ar||U.minFilter===fu||U.minFilter===Zo||U.minFilter===aa)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(H,e.TEXTURE_WRAP_S,O[U.wrapS]),e.texParameteri(H,e.TEXTURE_WRAP_T,O[U.wrapT]),(H===e.TEXTURE_3D||H===e.TEXTURE_2D_ARRAY)&&e.texParameteri(H,e.TEXTURE_WRAP_R,O[U.wrapR]),e.texParameteri(H,e.TEXTURE_MAG_FILTER,V[U.magFilter]),e.texParameteri(H,e.TEXTURE_MIN_FILTER,V[U.minFilter]),U.compareFunction&&(e.texParameteri(H,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(H,e.TEXTURE_COMPARE_FUNC,$[U.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===Ki||U.minFilter!==Zo&&U.minFilter!==aa||U.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||r.get(U).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(H,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,n.getMaxAnisotropy())),r.get(U).__currentAnisotropy=U.anisotropy}}}function he(H,U){let Q=!1;H.__webglInit===void 0&&(H.__webglInit=!0,U.addEventListener("dispose",b));let ce=U.source,de=d.get(ce);de===void 0&&(de={},d.set(ce,de));let ue=L(U);if(ue!==H.__cacheKey){de[ue]===void 0&&(de[ue]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,Q=!0),de[ue].usedTimes++;let ze=de[H.__cacheKey];ze!==void 0&&(de[H.__cacheKey].usedTimes--,ze.usedTimes===0&&T(U)),H.__cacheKey=ue,H.__webglTexture=de[ue].texture}return Q}function le(H,U,Q){return Math.floor(Math.floor(H/Q)/U)}function X(H,U,Q,ce){let de=H.updateRanges;if(de.length===0)i.texSubImage2D(e.TEXTURE_2D,0,0,0,U.width,U.height,Q,ce,U.data);else{de.sort((qe,_e)=>qe.start-_e.start);let ue=0;for(let qe=1;qe<de.length;qe++){let _e=de[ue],we=de[qe],Ke=_e.start+_e.count,We=le(we.start,U.width,4),Le=le(_e.start,U.width,4);we.start<=Ke+1&&We===Le&&le(we.start+we.count-1,U.width,4)===We?_e.count=Math.max(_e.count,we.start+we.count-_e.start):(++ue,de[ue]=we)}de.length=ue+1;let ze=e.getParameter(e.UNPACK_ROW_LENGTH),Me=e.getParameter(e.UNPACK_SKIP_PIXELS),je=e.getParameter(e.UNPACK_SKIP_ROWS);e.pixelStorei(e.UNPACK_ROW_LENGTH,U.width);for(let qe=0,_e=de.length;qe<_e;qe++){let we=de[qe],Ke=Math.floor(we.start/4),We=Math.ceil(we.count/4),Le=Ke%U.width,pt=Math.floor(Ke/U.width),q=We;e.pixelStorei(e.UNPACK_SKIP_PIXELS,Le),e.pixelStorei(e.UNPACK_SKIP_ROWS,pt),i.texSubImage2D(e.TEXTURE_2D,0,Le,pt,q,1,Q,ce,U.data)}H.clearUpdateRanges(),e.pixelStorei(e.UNPACK_ROW_LENGTH,ze),e.pixelStorei(e.UNPACK_SKIP_PIXELS,Me),e.pixelStorei(e.UNPACK_SKIP_ROWS,je)}}function ie(H,U,Q){let ce=e.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(ce=e.TEXTURE_2D_ARRAY),U.isData3DTexture&&(ce=e.TEXTURE_3D);let de=he(H,U),ue=U.source;i.bindTexture(ce,H.__webglTexture,e.TEXTURE0+Q);let ze=r.get(ue);if(ue.version!==ze.__version||de===!0){i.activeTexture(e.TEXTURE0+Q);let Me=It.getPrimaries(It.workingColorSpace),je=U.colorSpace===Ln?null:It.getPrimaries(U.colorSpace),qe=U.colorSpace===Ln||Me===je?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,U.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let _e=g(U.image,!1,n.maxTextureSize);_e=De(U,_e);let we=a.convert(U.format,U.colorSpace),Ke=a.convert(U.type),We=p(U.internalFormat,we,Ke,U.colorSpace,U.isVideoTexture);Y(ce,U);let Le,pt=U.mipmaps,q=U.isVideoTexture!==!0,Ue=ze.__version===void 0||de===!0,Ee=ue.dataReady,Ve=M(U,_e);if(U.isDepthTexture)We=y(U.format===so,U.type),Ue&&(q?i.texStorage2D(e.TEXTURE_2D,1,We,_e.width,_e.height):i.texImage2D(e.TEXTURE_2D,0,We,_e.width,_e.height,0,we,Ke,null));else if(U.isDataTexture)if(pt.length>0){q&&Ue&&i.texStorage2D(e.TEXTURE_2D,Ve,We,pt[0].width,pt[0].height);for(let xe=0,pe=pt.length;xe<pe;xe++)Le=pt[xe],q?Ee&&i.texSubImage2D(e.TEXTURE_2D,xe,0,0,Le.width,Le.height,we,Ke,Le.data):i.texImage2D(e.TEXTURE_2D,xe,We,Le.width,Le.height,0,we,Ke,Le.data);U.generateMipmaps=!1}else q?(Ue&&i.texStorage2D(e.TEXTURE_2D,Ve,We,_e.width,_e.height),Ee&&X(U,_e,we,Ke)):i.texImage2D(e.TEXTURE_2D,0,We,_e.width,_e.height,0,we,Ke,_e.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){q&&Ue&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ve,We,pt[0].width,pt[0].height,_e.depth);for(let xe=0,pe=pt.length;xe<pe;xe++)if(Le=pt[xe],U.format!==gr)if(we!==null)if(q){if(Ee)if(U.layerUpdates.size>0){let $e=Mp(Le.width,Le.height,U.format,U.type);for(let Qe of U.layerUpdates){let Gt=Le.data.subarray(Qe*$e/Le.data.BYTES_PER_ELEMENT,(Qe+1)*$e/Le.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,Qe,Le.width,Le.height,1,we,Gt)}U.clearLayerUpdates()}else i.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,0,Le.width,Le.height,_e.depth,we,Le.data)}else i.compressedTexImage3D(e.TEXTURE_2D_ARRAY,xe,We,Le.width,Le.height,_e.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?Ee&&i.texSubImage3D(e.TEXTURE_2D_ARRAY,xe,0,0,0,Le.width,Le.height,_e.depth,we,Ke,Le.data):i.texImage3D(e.TEXTURE_2D_ARRAY,xe,We,Le.width,Le.height,_e.depth,0,we,Ke,Le.data)}else{q&&Ue&&i.texStorage2D(e.TEXTURE_2D,Ve,We,pt[0].width,pt[0].height);for(let xe=0,pe=pt.length;xe<pe;xe++)Le=pt[xe],U.format!==gr?we!==null?q?Ee&&i.compressedTexSubImage2D(e.TEXTURE_2D,xe,0,0,Le.width,Le.height,we,Le.data):i.compressedTexImage2D(e.TEXTURE_2D,xe,We,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?Ee&&i.texSubImage2D(e.TEXTURE_2D,xe,0,0,Le.width,Le.height,we,Ke,Le.data):i.texImage2D(e.TEXTURE_2D,xe,We,Le.width,Le.height,0,we,Ke,Le.data)}else if(U.isDataArrayTexture)if(q){if(Ue&&i.texStorage3D(e.TEXTURE_2D_ARRAY,Ve,We,_e.width,_e.height,_e.depth),Ee)if(U.layerUpdates.size>0){let xe=Mp(_e.width,_e.height,U.format,U.type);for(let pe of U.layerUpdates){let $e=_e.data.subarray(pe*xe/_e.data.BYTES_PER_ELEMENT,(pe+1)*xe/_e.data.BYTES_PER_ELEMENT);i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,pe,_e.width,_e.height,1,we,Ke,$e)}U.clearLayerUpdates()}else i.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,we,Ke,_e.data)}else i.texImage3D(e.TEXTURE_2D_ARRAY,0,We,_e.width,_e.height,_e.depth,0,we,Ke,_e.data);else if(U.isData3DTexture)q?(Ue&&i.texStorage3D(e.TEXTURE_3D,Ve,We,_e.width,_e.height,_e.depth),Ee&&i.texSubImage3D(e.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,we,Ke,_e.data)):i.texImage3D(e.TEXTURE_3D,0,We,_e.width,_e.height,_e.depth,0,we,Ke,_e.data);else if(U.isFramebufferTexture){if(Ue)if(q)i.texStorage2D(e.TEXTURE_2D,Ve,We,_e.width,_e.height);else{let xe=_e.width,pe=_e.height;for(let $e=0;$e<Ve;$e++)i.texImage2D(e.TEXTURE_2D,$e,We,xe,pe,0,we,Ke,null),xe>>=1,pe>>=1}}else if(pt.length>0){if(q&&Ue){let xe=Mt(pt[0]);i.texStorage2D(e.TEXTURE_2D,Ve,We,xe.width,xe.height)}for(let xe=0,pe=pt.length;xe<pe;xe++)Le=pt[xe],q?Ee&&i.texSubImage2D(e.TEXTURE_2D,xe,0,0,we,Ke,Le):i.texImage2D(e.TEXTURE_2D,xe,We,we,Ke,Le);U.generateMipmaps=!1}else if(q){if(Ue){let xe=Mt(_e);i.texStorage2D(e.TEXTURE_2D,Ve,We,xe.width,xe.height)}Ee&&i.texSubImage2D(e.TEXTURE_2D,0,0,0,we,Ke,_e)}else i.texImage2D(e.TEXTURE_2D,0,We,we,Ke,_e);m(U)&&u(ce),ze.__version=ue.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function re(H,U,Q){if(U.image.length!==6)return;let ce=he(H,U),de=U.source;i.bindTexture(e.TEXTURE_CUBE_MAP,H.__webglTexture,e.TEXTURE0+Q);let ue=r.get(de);if(de.version!==ue.__version||ce===!0){i.activeTexture(e.TEXTURE0+Q);let ze=It.getPrimaries(It.workingColorSpace),Me=U.colorSpace===Ln?null:It.getPrimaries(U.colorSpace),je=U.colorSpace===Ln||ze===Me?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,U.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,U.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let qe=U.isCompressedTexture||U.image[0].isCompressedTexture,_e=U.image[0]&&U.image[0].isDataTexture,we=[];for(let pe=0;pe<6;pe++)!qe&&!_e?we[pe]=g(U.image[pe],!0,n.maxCubemapSize):we[pe]=_e?U.image[pe].image:U.image[pe],we[pe]=De(U,we[pe]);let Ke=we[0],We=a.convert(U.format,U.colorSpace),Le=a.convert(U.type),pt=p(U.internalFormat,We,Le,U.colorSpace),q=U.isVideoTexture!==!0,Ue=ue.__version===void 0||ce===!0,Ee=de.dataReady,Ve=M(U,Ke);Y(e.TEXTURE_CUBE_MAP,U);let xe;if(qe){q&&Ue&&i.texStorage2D(e.TEXTURE_CUBE_MAP,Ve,pt,Ke.width,Ke.height);for(let pe=0;pe<6;pe++){xe=we[pe].mipmaps;for(let $e=0;$e<xe.length;$e++){let Qe=xe[$e];U.format!==gr?We!==null?q?Ee&&i.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e,0,0,Qe.width,Qe.height,We,Qe.data):i.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e,pt,Qe.width,Qe.height,0,Qe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):q?Ee&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e,0,0,Qe.width,Qe.height,We,Le,Qe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e,pt,Qe.width,Qe.height,0,We,Le,Qe.data)}}}else{if(xe=U.mipmaps,q&&Ue){xe.length>0&&Ve++;let pe=Mt(we[0]);i.texStorage2D(e.TEXTURE_CUBE_MAP,Ve,pt,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(_e){q?Ee&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,we[pe].width,we[pe].height,We,Le,we[pe].data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,pt,we[pe].width,we[pe].height,0,We,Le,we[pe].data);for(let $e=0;$e<xe.length;$e++){let Qe=xe[$e].image[pe].image;q?Ee&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e+1,0,0,Qe.width,Qe.height,We,Le,Qe.data):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e+1,pt,Qe.width,Qe.height,0,We,Le,Qe.data)}}else{q?Ee&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,We,Le,we[pe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,pt,We,Le,we[pe]);for(let $e=0;$e<xe.length;$e++){let Qe=xe[$e];q?Ee&&i.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e+1,0,0,We,Le,Qe.image[pe]):i.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pe,$e+1,pt,We,Le,Qe.image[pe])}}}m(U)&&u(e.TEXTURE_CUBE_MAP),ue.__version=de.version,U.onUpdate&&U.onUpdate(U)}H.__version=U.version}function fe(H,U,Q,ce,de,ue){let ze=a.convert(Q.format,Q.colorSpace),Me=a.convert(Q.type),je=p(Q.internalFormat,ze,Me,Q.colorSpace),qe=r.get(U),_e=r.get(Q);if(_e.__renderTarget=U,!qe.__hasExternalTextures){let we=Math.max(1,U.width>>ue),Ke=Math.max(1,U.height>>ue);de===e.TEXTURE_3D||de===e.TEXTURE_2D_ARRAY?i.texImage3D(de,ue,je,we,Ke,U.depth,0,ze,Me,null):i.texImage2D(de,ue,je,we,Ke,0,ze,Me,null)}i.bindFramebuffer(e.FRAMEBUFFER,H),Pe(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,ce,de,_e.__webglTexture,0,Re(U)):(de===e.TEXTURE_2D||de>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,ce,de,_e.__webglTexture,ue),i.bindFramebuffer(e.FRAMEBUFFER,null)}function K(H,U,Q){if(e.bindRenderbuffer(e.RENDERBUFFER,H),U.depthBuffer){let ce=U.depthTexture,de=ce&&ce.isDepthTexture?ce.type:null,ue=y(U.stencilBuffer,de),ze=U.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,Me=Re(U);Pe(U)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Me,ue,U.width,U.height):Q?e.renderbufferStorageMultisample(e.RENDERBUFFER,Me,ue,U.width,U.height):e.renderbufferStorage(e.RENDERBUFFER,ue,U.width,U.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,ze,e.RENDERBUFFER,H)}else{let ce=U.textures;for(let de=0;de<ce.length;de++){let ue=ce[de],ze=a.convert(ue.format,ue.colorSpace),Me=a.convert(ue.type),je=p(ue.internalFormat,ze,Me,ue.colorSpace),qe=Re(U);Q&&Pe(U)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,qe,je,U.width,U.height):Pe(U)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,qe,je,U.width,U.height):e.renderbufferStorage(e.RENDERBUFFER,je,U.width,U.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ee(H,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(e.FRAMEBUFFER,H),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=r.get(U.depthTexture);Q.__renderTarget=U,(!Q.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),I(U.depthTexture,0);let ce=Q.__webglTexture,de=Re(U);if(U.depthTexture.format===ao)Pe(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ce,0,de):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,ce,0);else if(U.depthTexture.format===so)Pe(U)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ce,0,de):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function oe(H){let U=r.get(H),Q=H.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==H.depthTexture){let ce=H.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),ce){let de=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,ce.removeEventListener("dispose",de)};ce.addEventListener("dispose",de),U.__depthDisposeCallback=de}U.__boundDepthTexture=ce}if(H.depthTexture&&!U.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");let ce=H.texture.mipmaps;ce&&ce.length>0?ee(U.__webglFramebuffer[0],H):ee(U.__webglFramebuffer,H)}else if(Q){U.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(i.bindFramebuffer(e.FRAMEBUFFER,U.__webglFramebuffer[ce]),U.__webglDepthbuffer[ce]===void 0)U.__webglDepthbuffer[ce]=e.createRenderbuffer(),K(U.__webglDepthbuffer[ce],H,!1);else{let de=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=U.__webglDepthbuffer[ce];e.bindRenderbuffer(e.RENDERBUFFER,ue),e.framebufferRenderbuffer(e.FRAMEBUFFER,de,e.RENDERBUFFER,ue)}}else{let ce=H.texture.mipmaps;if(ce&&ce.length>0?i.bindFramebuffer(e.FRAMEBUFFER,U.__webglFramebuffer[0]):i.bindFramebuffer(e.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=e.createRenderbuffer(),K(U.__webglDepthbuffer,H,!1);else{let de=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ue=U.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,ue),e.framebufferRenderbuffer(e.FRAMEBUFFER,de,e.RENDERBUFFER,ue)}}i.bindFramebuffer(e.FRAMEBUFFER,null)}function N(H,U,Q){let ce=r.get(H);U!==void 0&&fe(ce.__webglFramebuffer,H,H.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),Q!==void 0&&oe(H)}function me(H){let U=H.texture,Q=r.get(H),ce=r.get(U);H.addEventListener("dispose",S);let de=H.textures,ue=H.isWebGLCubeRenderTarget===!0,ze=de.length>1;if(ze||(ce.__webglTexture===void 0&&(ce.__webglTexture=e.createTexture()),ce.__version=U.version,s.memory.textures++),ue){Q.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(U.mipmaps&&U.mipmaps.length>0){Q.__webglFramebuffer[Me]=[];for(let je=0;je<U.mipmaps.length;je++)Q.__webglFramebuffer[Me][je]=e.createFramebuffer()}else Q.__webglFramebuffer[Me]=e.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){Q.__webglFramebuffer=[];for(let Me=0;Me<U.mipmaps.length;Me++)Q.__webglFramebuffer[Me]=e.createFramebuffer()}else Q.__webglFramebuffer=e.createFramebuffer();if(ze)for(let Me=0,je=de.length;Me<je;Me++){let qe=r.get(de[Me]);qe.__webglTexture===void 0&&(qe.__webglTexture=e.createTexture(),s.memory.textures++)}if(H.samples>0&&Pe(H)===!1){Q.__webglMultisampledFramebuffer=e.createFramebuffer(),Q.__webglColorRenderbuffer=[],i.bindFramebuffer(e.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let Me=0;Me<de.length;Me++){let je=de[Me];Q.__webglColorRenderbuffer[Me]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,Q.__webglColorRenderbuffer[Me]);let qe=a.convert(je.format,je.colorSpace),_e=a.convert(je.type),we=p(je.internalFormat,qe,_e,je.colorSpace,H.isXRRenderTarget===!0),Ke=Re(H);e.renderbufferStorageMultisample(e.RENDERBUFFER,Ke,we,H.width,H.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Me,e.RENDERBUFFER,Q.__webglColorRenderbuffer[Me])}e.bindRenderbuffer(e.RENDERBUFFER,null),H.depthBuffer&&(Q.__webglDepthRenderbuffer=e.createRenderbuffer(),K(Q.__webglDepthRenderbuffer,H,!0)),i.bindFramebuffer(e.FRAMEBUFFER,null)}}if(ue){i.bindTexture(e.TEXTURE_CUBE_MAP,ce.__webglTexture),Y(e.TEXTURE_CUBE_MAP,U);for(let Me=0;Me<6;Me++)if(U.mipmaps&&U.mipmaps.length>0)for(let je=0;je<U.mipmaps.length;je++)fe(Q.__webglFramebuffer[Me][je],H,U,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,je);else fe(Q.__webglFramebuffer[Me],H,U,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);m(U)&&u(e.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(ze){for(let Me=0,je=de.length;Me<je;Me++){let qe=de[Me],_e=r.get(qe),we=e.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(we=H.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(we,_e.__webglTexture),Y(we,qe),fe(Q.__webglFramebuffer,H,qe,e.COLOR_ATTACHMENT0+Me,we,0),m(qe)&&u(we)}i.unbindTexture()}else{let Me=e.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(Me=H.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),i.bindTexture(Me,ce.__webglTexture),Y(Me,U),U.mipmaps&&U.mipmaps.length>0)for(let je=0;je<U.mipmaps.length;je++)fe(Q.__webglFramebuffer[je],H,U,e.COLOR_ATTACHMENT0,Me,je);else fe(Q.__webglFramebuffer,H,U,e.COLOR_ATTACHMENT0,Me,0);m(U)&&u(Me),i.unbindTexture()}H.depthBuffer&&oe(H)}function Ae(H){let U=H.textures;for(let Q=0,ce=U.length;Q<ce;Q++){let de=U[Q];if(m(de)){let ue=_(H),ze=r.get(de).__webglTexture;i.bindTexture(ue,ze),u(ue),i.unbindTexture()}}}let Fe=[],ye=[];function rt(H){if(H.samples>0){if(Pe(H)===!1){let U=H.textures,Q=H.width,ce=H.height,de=e.COLOR_BUFFER_BIT,ue=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,ze=r.get(H),Me=U.length>1;if(Me)for(let qe=0;qe<U.length;qe++)i.bindFramebuffer(e.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+qe,e.RENDERBUFFER,null),i.bindFramebuffer(e.FRAMEBUFFER,ze.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+qe,e.TEXTURE_2D,null,0);i.bindFramebuffer(e.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);let je=H.texture.mipmaps;je&&je.length>0?i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let qe=0;qe<U.length;qe++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(de|=e.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(de|=e.STENCIL_BUFFER_BIT)),Me){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,ze.__webglColorRenderbuffer[qe]);let _e=r.get(U[qe]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,_e,0)}e.blitFramebuffer(0,0,Q,ce,0,0,Q,ce,de,e.NEAREST),l===!0&&(Fe.length=0,ye.length=0,Fe.push(e.COLOR_ATTACHMENT0+qe),H.depthBuffer&&H.resolveDepthBuffer===!1&&(Fe.push(ue),ye.push(ue),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,ye)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Fe))}if(i.bindFramebuffer(e.READ_FRAMEBUFFER,null),i.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Me)for(let qe=0;qe<U.length;qe++){i.bindFramebuffer(e.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+qe,e.RENDERBUFFER,ze.__webglColorRenderbuffer[qe]);let _e=r.get(U[qe]).__webglTexture;i.bindFramebuffer(e.FRAMEBUFFER,ze.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+qe,e.TEXTURE_2D,_e,0)}i.bindFramebuffer(e.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.resolveDepthBuffer===!1&&l){let U=H.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[U])}}}function Re(H){return Math.min(n.maxSamples,H.samples)}function Pe(H){let U=r.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function gt(H){let U=s.render.frame;h.get(H)!==U&&(h.set(H,U),H.update())}function De(H,U){let Q=H.colorSpace,ce=H.format,de=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||Q!==is&&Q!==Ln&&(It.getTransfer(Q)===zt?(ce!==gr||de!==Ar)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),U}function Mt(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(c.width=H.naturalWidth||H.width,c.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(c.width=H.displayWidth,c.height=H.displayHeight):(c.width=H.width,c.height=H.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=R,this.setTexture2D=I,this.setTexture2DArray=P,this.setTexture3D=F,this.setTextureCube=k,this.rebindTextures=N,this.setupRenderTarget=me,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Pe}function pM(e,t){function i(r,n=Ln){let a,s=It.getTransfer(n);if(r===Ar)return e.UNSIGNED_BYTE;if(r===$h)return e.UNSIGNED_SHORT_4_4_4_4;if(r===Wh)return e.UNSIGNED_SHORT_5_5_5_1;if(r===Kp)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===Jp)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===Zp)return e.BYTE;if(r===Yp)return e.SHORT;if(r===ro)return e.UNSIGNED_SHORT;if(r===Gh)return e.INT;if(r===an)return e.UNSIGNED_INT;if(r===rn)return e.FLOAT;if(r===lo)return e.HALF_FLOAT;if(r===Qp)return e.ALPHA;if(r===em)return e.RGB;if(r===gr)return e.RGBA;if(r===ao)return e.DEPTH_COMPONENT;if(r===so)return e.DEPTH_STENCIL;if(r===tm)return e.RED;if(r===jh)return e.RED_INTEGER;if(r===im)return e.RG;if(r===qh)return e.RG_INTEGER;if(r===Xh)return e.RGBA_INTEGER;if(r===Ml||r===Sl||r===wl||r===Tl)if(s===zt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Ml)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Sl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===wl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Tl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Ml)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Sl)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===wl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Tl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===lh||r===ch||r===uh||r===hh)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===lh)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===ch)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===uh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===hh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===dh||r===fh||r===ph)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===dh||r===fh)return s===zt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ph)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===mh||r===gh||r===vh||r===xh||r===_h||r===yh||r===bh||r===Mh||r===Sh||r===wh||r===Th||r===Eh||r===Ah||r===Ch)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===mh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===gh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===xh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===_h)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===yh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===bh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Mh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Sh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===wh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Th)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Eh)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ah)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ch)return s===zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Rh||r===Lh||r===Ih)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Rh)return s===zt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Lh)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ih)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Ph||r===Dh||r===Uh||r===kh)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Ph)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Dh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Uh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===kh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===no?e.UNSIGNED_INT_24_8:e[r]!==void 0?e[r]:null}return{convert:i}}var mM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gM=`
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

}`,vM=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Cm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ei({vertexShader:mM,fragmentShader:gM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new Rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xM=class extends ns{constructor(e,t){super();let i=this,r=null,n=1,a=null,s="local-floor",o=1,l=null,c=null,h=null,f=null,d=null,x=null,v=typeof XRWebGLBinding<"u",g=new vM,m={},u=t.getContextAttributes(),_=null,p=null,y=[],M=[],b=new ct,S=null,E=new nr;E.viewport=new At;let T=new nr;T.viewport=new At;let w=[E,T],C=new Lx,R=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ie=y[X];return ie===void 0&&(ie=new Fu,y[X]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(X){let ie=y[X];return ie===void 0&&(ie=new Fu,y[X]=ie),ie.getGripSpace()},this.getHand=function(X){let ie=y[X];return ie===void 0&&(ie=new Fu,y[X]=ie),ie.getHandSpace()};function L(X){let ie=M.indexOf(X.inputSource);if(ie===-1)return;let re=y[ie];re!==void 0&&(re.update(X.inputSource,X.frame,l||a),re.dispatchEvent({type:X.type,data:X.inputSource}))}function I(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",I),r.removeEventListener("inputsourceschange",P);for(let X=0;X<y.length;X++){let ie=M[X];ie!==null&&(M[X]=null,y[X].disconnect(ie))}R=null,A=null,g.reset();for(let X in m)delete m[X];e.setRenderTarget(_),d=null,f=null,h=null,r=null,p=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(b.width,b.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){n=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",I),r.addEventListener("inputsourceschange",P),u.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(b),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ie=null,re=null,fe=null;u.depth&&(fe=u.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=u.stencil?so:ao,re=u.stencil?no:an);let K={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:n};h=this.getBinding(),f=h.createProjectionLayer(K),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),p=new sn(f.textureWidth,f.textureHeight,{format:gr,type:Ar,depthTexture:new zl(f.textureWidth,f.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:u.stencil,colorSpace:e.outputColorSpace,samples:u.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let ie={antialias:u.antialias,alpha:!0,depth:u.depth,stencil:u.stencil,framebufferScaleFactor:n};d=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),p=new sn(d.framebufferWidth,d.framebufferHeight,{format:gr,type:Ar,colorSpace:e.outputColorSpace,stencilBuffer:u.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}p.isXRRenderTarget=!0,this.setFoveation(o),l=null,a=await r.requestReferenceSpace(s),le.setContext(r),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(X){for(let ie=0;ie<X.removed.length;ie++){let re=X.removed[ie],fe=M.indexOf(re);fe>=0&&(M[fe]=null,y[fe].disconnect(re))}for(let ie=0;ie<X.added.length;ie++){let re=X.added[ie],fe=M.indexOf(re);if(fe===-1){for(let ee=0;ee<y.length;ee++)if(ee>=M.length){M.push(re),fe=ee;break}else if(M[ee]===null){M[ee]=re,fe=ee;break}if(fe===-1)break}let K=y[fe];K&&K.connect(re)}}let F=new Z,k=new Z;function O(X,ie,re){F.setFromMatrixPosition(ie.matrixWorld),k.setFromMatrixPosition(re.matrixWorld);let fe=F.distanceTo(k),K=ie.projectionMatrix.elements,ee=re.projectionMatrix.elements,oe=K[14]/(K[10]-1),N=K[14]/(K[10]+1),me=(K[9]+1)/K[5],Ae=(K[9]-1)/K[5],Fe=(K[8]-1)/K[0],ye=(ee[8]+1)/ee[0],rt=oe*Fe,Re=oe*ye,Pe=fe/(-Fe+ye),gt=Pe*-Fe;if(ie.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(gt),X.translateZ(Pe),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),K[10]===-1)X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let De=oe+Pe,Mt=N+Pe,H=rt-gt,U=Re+(fe-gt),Q=me*N/Mt*De,ce=Ae*N/Mt*De;X.projectionMatrix.makePerspective(H,U,Q,ce,De,Mt),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function V(X,ie){ie===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ie.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let ie=X.near,re=X.far;g.texture!==null&&(g.depthNear>0&&(ie=g.depthNear),g.depthFar>0&&(re=g.depthFar)),C.near=T.near=E.near=ie,C.far=T.far=E.far=re,(R!==C.near||A!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,A=C.far),C.layers.mask=X.layers.mask|6,E.layers.mask=C.layers.mask&3,T.layers.mask=C.layers.mask&5;let fe=X.parent,K=C.cameras;V(C,fe);for(let ee=0;ee<K.length;ee++)V(K[ee],fe);K.length===2?O(C,E,T):C.projectionMatrix.copy(E.projectionMatrix),$(X,C,fe)};function $(X,ie,re){re===null?X.matrix.copy(ie.matrixWorld):(X.matrix.copy(re.matrixWorld),X.matrix.invert(),X.matrix.multiply(ie.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ie.projectionMatrix),X.projectionMatrixInverse.copy(ie.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=zh*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return o},this.setFoveation=function(X){o=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(C)},this.getCameraTexture=function(X){return m[X]};let Y=null;function he(X,ie){if(c=ie.getViewerPose(l||a),x=ie,c!==null){let re=c.views;d!==null&&(e.setRenderTargetFramebuffer(p,d.framebuffer),e.setRenderTarget(p));let fe=!1;re.length!==C.cameras.length&&(C.cameras.length=0,fe=!0);for(let ee=0;ee<re.length;ee++){let oe=re[ee],N=null;if(d!==null)N=d.getViewport(oe);else{let Ae=h.getViewSubImage(f,oe);N=Ae.viewport,ee===0&&(e.setRenderTargetTextures(p,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(p))}let me=w[ee];me===void 0&&(me=new nr,me.layers.enable(ee),me.viewport=new At,w[ee]=me),me.matrix.fromArray(oe.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(oe.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(N.x,N.y,N.width,N.height),ee===0&&(C.matrix.copy(me.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),fe===!0&&C.cameras.push(me)}let K=r.enabledFeatures;if(K&&K.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){h=i.getBinding();let ee=h.getDepthInformation(re[0]);ee&&ee.isValid&&ee.texture&&g.init(ee,r.renderState)}if(K&&K.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let ee=0;ee<re.length;ee++){let oe=re[ee].camera;if(oe){let N=m[oe];N||(N=new Cm,m[oe]=N);let me=h.getCameraImage(oe);N.sourceTexture=me}}}}for(let re=0;re<y.length;re++){let fe=M[re],K=y[re];fe!==null&&K!==void 0&&K.update(fe,ie,l||a)}Y&&Y(X,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),x=null}let le=new zm;le.setAnimationLoop(he),this.setAnimationLoop=function(X){Y=X},this.dispose=function(){}}},Qn=new Cr,_M=new kt;function yM(e,t){function i(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function r(m,u){u.color.getRGB(m.fogColor.value,_m(e)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function n(m,u,_,p,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(m,u):u.isMeshToonMaterial?(a(m,u),f(m,u)):u.isMeshPhongMaterial?(a(m,u),h(m,u)):u.isMeshStandardMaterial?(a(m,u),d(m,u),u.isMeshPhysicalMaterial&&x(m,u,y)):u.isMeshMatcapMaterial?(a(m,u),v(m,u)):u.isMeshDepthMaterial?a(m,u):u.isMeshDistanceMaterial?(a(m,u),g(m,u)):u.isMeshNormalMaterial?a(m,u):u.isLineBasicMaterial?(s(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,_,p):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,i(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,i(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,i(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===xi&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,i(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===xi&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,i(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,i(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,i(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);let _=t.get(u),p=_.envMap,y=_.envMapRotation;p&&(m.envMap.value=p,Qn.copy(y),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,p.isCubeTexture&&p.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),m.envMapRotation.value.setFromMatrix4(_M.makeRotationFromEuler(Qn)),m.flipEnvMap.value=p.isCubeTexture&&p.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,i(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,i(u.aoMap,m.aoMapTransform))}function s(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,i(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,_,p){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*_,m.scale.value=p*.5,u.map&&(m.map.value=u.map,i(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,i(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,i(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,i(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function f(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function d(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,i(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,i(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function x(m,u,_){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,i(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,i(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,i(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,i(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,i(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===xi&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,i(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,i(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,i(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,i(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,i(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,i(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,i(u.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,u){u.matcap&&(m.matcap.value=u.matcap)}function g(m,u){let _=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:n}}function bM(e,t,i,r){let n={},a={},s=[],o=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,p){let y=p.program;r.uniformBlockBinding(_,y)}function c(_,p){let y=n[_.id];y===void 0&&(v(_),y=h(_),n[_.id]=y,_.addEventListener("dispose",m));let M=p.program;r.updateUBOMapping(_,M);let b=t.render.frame;a[_.id]!==b&&(d(_),a[_.id]=b)}function h(_){let p=f();_.__bindingPointIndex=p;let y=e.createBuffer(),M=_.__size,b=_.usage;return e.bindBuffer(e.UNIFORM_BUFFER,y),e.bufferData(e.UNIFORM_BUFFER,M,b),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,p,y),y}function f(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let p=n[_.id],y=_.uniforms,M=_.__cache;e.bindBuffer(e.UNIFORM_BUFFER,p);for(let b=0,S=y.length;b<S;b++){let E=Array.isArray(y[b])?y[b]:[y[b]];for(let T=0,w=E.length;T<w;T++){let C=E[T];if(x(C,b,T,M)===!0){let R=C.__offset,A=Array.isArray(C.value)?C.value:[C.value],L=0;for(let I=0;I<A.length;I++){let P=A[I],F=g(P);typeof P=="number"||typeof P=="boolean"?(C.__data[0]=P,e.bufferSubData(e.UNIFORM_BUFFER,R+L,C.__data)):P.isMatrix3?(C.__data[0]=P.elements[0],C.__data[1]=P.elements[1],C.__data[2]=P.elements[2],C.__data[3]=0,C.__data[4]=P.elements[3],C.__data[5]=P.elements[4],C.__data[6]=P.elements[5],C.__data[7]=0,C.__data[8]=P.elements[6],C.__data[9]=P.elements[7],C.__data[10]=P.elements[8],C.__data[11]=0):(P.toArray(C.__data,L),L+=F.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,R,C.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function x(_,p,y,M){let b=_.value,S=p+"_"+y;if(M[S]===void 0)return typeof b=="number"||typeof b=="boolean"?M[S]=b:M[S]=b.clone(),!0;{let E=M[S];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return M[S]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function v(_){let p=_.uniforms,y=0,M=16;for(let S=0,E=p.length;S<E;S++){let T=Array.isArray(p[S])?p[S]:[p[S]];for(let w=0,C=T.length;w<C;w++){let R=T[w],A=Array.isArray(R.value)?R.value:[R.value];for(let L=0,I=A.length;L<I;L++){let P=A[L],F=g(P),k=y%M,O=k%F.boundary,V=k+O;y+=O,V!==0&&M-V<F.storage&&(y+=M-V),R.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=F.storage}}}let b=y%M;return b>0&&(y+=M-b),_.__size=y,_.__cache={},this}function g(_){let p={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(p.boundary=4,p.storage=4):_.isVector2?(p.boundary=8,p.storage=8):_.isVector3||_.isColor?(p.boundary=16,p.storage=12):_.isVector4?(p.boundary=16,p.storage=16):_.isMatrix3?(p.boundary=48,p.storage=48):_.isMatrix4?(p.boundary=64,p.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),p}function m(_){let p=_.target;p.removeEventListener("dispose",m);let y=s.indexOf(p.__bindingPointIndex);s.splice(y,1),e.deleteBuffer(n[p.id]),delete n[p.id],delete a[p.id]}function u(){for(let _ in n)e.deleteBuffer(n[_]);s=[],n={},a={}}return{bind:l,update:c,dispose:u}}var Gm=class{constructor(e={}){let{canvas:t=Fv(),context:i=null,depth:r=!0,stencil:n=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let x=new Uint32Array(4),v=new Int32Array(4),g=null,m=null,u=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let p=this,y=!1;this._outputColorSpace=li;let M=0,b=0,S=null,E=-1,T=null,w=new At,C=new At,R=null,A=new ke(0),L=0,I=t.width,P=t.height,F=1,k=null,O=null,V=new At(0,0,I,P),$=new At(0,0,I,P),Y=!1,he=new uo,le=!1,X=!1,ie=new kt,re=new Z,fe=new At,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function oe(){return S===null?F:1}let N=i;function me(D,B){return t.getContext(D,B)}try{let D={alpha:!0,depth:r,stencil:n,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r180"),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Ve,!1),N===null){let B="webgl2";if(N=me(B,D),N===null)throw me(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let Ae,Fe,ye,rt,Re,Pe,gt,De,Mt,H,U,Q,ce,de,ue,ze,Me,je,qe,_e,we,Ke,We,Le;function pt(){Ae=new Py(N),Ae.init(),Ke=new pM(N,Ae),Fe=new Ty(N,Ae,e,Ke),ye=new dM(N,Ae),Fe.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),rt=new ky(N),Re=new Qb,Pe=new fM(N,Ae,ye,Re,Fe,Ke,rt),gt=new Ay(p),De=new Iy(p),Mt=new Bx(N),We=new Sy(N,Mt),H=new Dy(N,Mt,rt,We),U=new Fy(N,H,Mt,rt),qe=new Ny(N,Fe,Pe),ze=new Ey(Re),Q=new Jb(p,gt,De,Ae,Fe,We,ze),ce=new yM(p,Re),de=new tM,ue=new oM(Ae),je=new My(p,gt,De,ye,U,d,o),Me=new uM(p,U,Fe),Le=new bM(N,rt,Fe,ye),_e=new wy(N,Ae,rt),we=new Uy(N,Ae,rt),rt.programs=Q.programs,p.capabilities=Fe,p.extensions=Ae,p.properties=Re,p.renderLists=de,p.shadowMap=Me,p.state=ye,p.info=rt}pt();let q=new xM(p,N);this.xr=q,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let D=Ae.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=Ae.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(D){D!==void 0&&(F=D,this.setSize(I,P,!1))},this.getSize=function(D){return D.set(I,P)},this.setSize=function(D,B,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=D,P=B,t.width=Math.floor(D*F),t.height=Math.floor(B*F),W===!0&&(t.style.width=D+"px",t.style.height=B+"px"),this.setViewport(0,0,D,B)},this.getDrawingBufferSize=function(D){return D.set(I*F,P*F).floor()},this.setDrawingBufferSize=function(D,B,W){I=D,P=B,F=W,t.width=Math.floor(D*W),t.height=Math.floor(B*W),this.setViewport(0,0,D,B)},this.getCurrentViewport=function(D){return D.copy(w)},this.getViewport=function(D){return D.copy(V)},this.setViewport=function(D,B,W,J){D.isVector4?V.set(D.x,D.y,D.z,D.w):V.set(D,B,W,J),ye.viewport(w.copy(V).multiplyScalar(F).round())},this.getScissor=function(D){return D.copy($)},this.setScissor=function(D,B,W,J){D.isVector4?$.set(D.x,D.y,D.z,D.w):$.set(D,B,W,J),ye.scissor(C.copy($).multiplyScalar(F).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(D){ye.setScissorTest(Y=D)},this.setOpaqueSort=function(D){k=D},this.setTransparentSort=function(D){O=D},this.getClearColor=function(D){return D.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor(...arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha(...arguments)},this.clear=function(D=!0,B=!0,W=!0){let J=0;if(D){let G=!1;if(S!==null){let ne=S.texture.format;G=ne===Xh||ne===qh||ne===jh}if(G){let ne=S.texture.type,ge=ne===Ar||ne===an||ne===ro||ne===no||ne===$h||ne===Wh,ve=je.getClearColor(),be=je.getClearAlpha(),Xe=ve.r,Oe=ve.g,Ze=ve.b;ge?(x[0]=Xe,x[1]=Oe,x[2]=Ze,x[3]=be,N.clearBufferuiv(N.COLOR,0,x)):(v[0]=Xe,v[1]=Oe,v[2]=Ze,v[3]=be,N.clearBufferiv(N.COLOR,0,v))}else J|=N.COLOR_BUFFER_BIT}B&&(J|=N.DEPTH_BUFFER_BIT),W&&(J|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Ve,!1),je.dispose(),de.dispose(),ue.dispose(),Re.dispose(),gt.dispose(),De.dispose(),U.dispose(),We.dispose(),Le.dispose(),Q.dispose(),q.dispose(),q.removeEventListener("sessionstart",ji),q.removeEventListener("sessionend",Ri),qr.stop()};function Ue(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let D=rt.autoReset,B=Me.enabled,W=Me.autoUpdate,J=Me.needsUpdate,G=Me.type;pt(),rt.autoReset=D,Me.enabled=B,Me.autoUpdate=W,Me.needsUpdate=J,Me.type=G}function Ve(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function xe(D){let B=D.target;B.removeEventListener("dispose",xe),pe(B)}function pe(D){$e(D),Re.remove(D)}function $e(D){let B=Re.get(D).programs;B!==void 0&&(B.forEach(function(W){Q.releaseProgram(W)}),D.isShaderMaterial&&Q.releaseShaderCache(D))}this.renderBufferDirect=function(D,B,W,J,G,ne){B===null&&(B=K);let ge=G.isMesh&&G.matrixWorld.determinant()<0,ve=Xo(D,B,W,J,G);ye.setMaterial(J,ge);let be=W.index,Xe=1;if(J.wireframe===!0){if(be=H.getWireframeAttribute(W),be===void 0)return;Xe=2}let Oe=W.drawRange,Ze=W.attributes.position,lt=Oe.start*Xe,Ge=(Oe.start+Oe.count)*Xe;ne!==null&&(lt=Math.max(lt,ne.start*Xe),Ge=Math.min(Ge,(ne.start+ne.count)*Xe)),be!==null?(lt=Math.max(lt,0),Ge=Math.min(Ge,be.count)):Ze!=null&&(lt=Math.max(lt,0),Ge=Math.min(Ge,Ze.count));let yt=Ge-lt;if(yt<0||yt===1/0)return;We.setup(G,J,ve,W,be);let it,vt=_e;if(be!==null&&(it=Mt.get(be),vt=we,vt.setIndex(it)),G.isMesh)J.wireframe===!0?(ye.setLineWidth(J.wireframeLinewidth*oe()),vt.setMode(N.LINES)):vt.setMode(N.TRIANGLES);else if(G.isLine){let He=J.linewidth;He===void 0&&(He=1),ye.setLineWidth(He*oe()),G.isLineSegments?vt.setMode(N.LINES):G.isLineLoop?vt.setMode(N.LINE_LOOP):vt.setMode(N.LINE_STRIP)}else G.isPoints?vt.setMode(N.POINTS):G.isSprite&&vt.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)oo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),vt.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))vt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let He=G._multiDrawStarts,Kt=G._multiDrawCounts,Li=G._multiDrawCount,si=be?Mt.get(be).bytesPerElement:1,Xr=Re.get(J).currentProgram.getUniforms();for(let wi=0;wi<Li;wi++)Xr.setValue(N,"_gl_DrawID",wi),vt.render(He[wi]/si,Kt[wi])}else if(G.isInstancedMesh)vt.renderInstances(lt,yt,G.count);else if(W.isInstancedBufferGeometry){let He=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Kt=Math.min(W.instanceCount,He);vt.renderInstances(lt,yt,Kt)}else vt.render(lt,yt)};function Qe(D,B,W){D.transparent===!0&&D.side===Xt&&D.forceSinglePass===!1?(D.side=xi,D.needsUpdate=!0,Ea(D,B,W),D.side=kn,D.needsUpdate=!0,Ea(D,B,W),D.side=Xt):Ea(D,B,W)}this.compile=function(D,B,W=null){W===null&&(W=D),m=ue.get(W),m.init(B),_.push(m),W.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),D!==W&&D.traverseVisible(function(G){G.isLight&&G.layers.test(B.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();let J=new Set;return D.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ne=G.material;if(ne)if(Array.isArray(ne))for(let ge=0;ge<ne.length;ge++){let ve=ne[ge];Qe(ve,W,G),J.add(ve)}else Qe(ne,W,G),J.add(ne)}),m=_.pop(),J},this.compileAsync=function(D,B,W=null){let J=this.compile(D,B,W);return new Promise(G=>{function ne(){if(J.forEach(function(ge){Re.get(ge).currentProgram.isReady()&&J.delete(ge)}),J.size===0){G(D);return}setTimeout(ne,10)}Ae.get("KHR_parallel_shader_compile")!==null?ne():setTimeout(ne,10)})};let Gt=null;function Et(D){Gt&&Gt(D)}function ji(){qr.stop()}function Ri(){qr.start()}let qr=new zm;qr.setAnimationLoop(Et),typeof self<"u"&&qr.setContext(self),this.setAnimationLoop=function(D){Gt=D,q.setAnimationLoop(D),D===null?qr.stop():qr.start()},q.addEventListener("sessionstart",ji),q.addEventListener("sessionend",Ri),this.render=function(D,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),D.isScene===!0&&D.onBeforeRender(p,D,B,S),m=ue.get(D,_.length),m.init(B),_.push(m),ie.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),he.setFromProjectionMatrix(ie,Er,B.reversedDepth),X=this.localClippingEnabled,le=ze.init(this.clippingPlanes,X),g=de.get(D,u.length),g.init(),u.push(g),q.enabled===!0&&q.isPresenting===!0){let ne=p.xr.getDepthSensingMesh();ne!==null&&Ws(ne,B,-1/0,p.sortObjects)}Ws(D,B,0,p.sortObjects),g.finish(),p.sortObjects===!0&&g.sort(k,O),ee=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,ee&&je.addToRenderList(g,D),this.info.render.frame++,le===!0&&ze.beginShadows();let W=m.state.shadowsArray;Me.render(W,D,B),le===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=g.opaque,G=g.transmissive;if(m.setupLights(),B.isArrayCamera){let ne=B.cameras;if(G.length>0)for(let ge=0,ve=ne.length;ge<ve;ge++){let be=ne[ge];$o(J,G,D,be)}ee&&je.render(D);for(let ge=0,ve=ne.length;ge<ve;ge++){let be=ne[ge];js(g,D,be,be.viewport)}}else G.length>0&&$o(J,G,D,B),ee&&je.render(D),js(g,D,B);S!==null&&b===0&&(Pe.updateMultisampleRenderTarget(S),Pe.updateRenderTargetMipmap(S)),D.isScene===!0&&D.onAfterRender(p,D,B),We.resetDefaultState(),E=-1,T=null,_.pop(),_.length>0?(m=_[_.length-1],le===!0&&ze.setGlobalState(p.clippingPlanes,m.state.camera)):m=null,u.pop(),u.length>0?g=u[u.length-1]:g=null};function Ws(D,B,W,J){if(D.visible===!1)return;if(D.layers.test(B.layers)){if(D.isGroup)W=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(B);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||he.intersectsSprite(D)){J&&fe.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ie);let ne=U.update(D),ge=D.material;ge.visible&&g.push(D,ne,ge,W,fe.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||he.intersectsObject(D))){let ne=U.update(D),ge=D.material;if(J&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),fe.copy(D.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),fe.copy(ne.boundingSphere.center)),fe.applyMatrix4(D.matrixWorld).applyMatrix4(ie)),Array.isArray(ge)){let ve=ne.groups;for(let be=0,Xe=ve.length;be<Xe;be++){let Oe=ve[be],Ze=ge[Oe.materialIndex];Ze&&Ze.visible&&g.push(D,ne,Ze,W,fe.z,Oe)}}else ge.visible&&g.push(D,ne,ge,W,fe.z,null)}}let G=D.children;for(let ne=0,ge=G.length;ne<ge;ne++)Ws(G[ne],B,W,J)}function js(D,B,W,J){let G=D.opaque,ne=D.transmissive,ge=D.transparent;m.setupLightsView(W),le===!0&&ze.setGlobalState(p.clippingPlanes,W),J&&ye.viewport(w.copy(J)),G.length>0&&jn(G,B,W),ne.length>0&&jn(ne,B,W),ge.length>0&&jn(ge,B,W),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function $o(D,B,W,J){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new sn(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?lo:Ar,minFilter:aa,samples:4,stencilBuffer:n,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:It.workingColorSpace}));let G=m.state.transmissionRenderTarget[J.id],ne=J.viewport||w;G.setSize(ne.z*p.transmissionResolutionScale,ne.w*p.transmissionResolutionScale);let ge=p.getRenderTarget(),ve=p.getActiveCubeFace(),be=p.getActiveMipmapLevel();p.setRenderTarget(G),p.getClearColor(A),L=p.getClearAlpha(),L<1&&p.setClearColor(16777215,.5),p.clear(),ee&&je.render(W);let Xe=p.toneMapping;p.toneMapping=Dn;let Oe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),le===!0&&ze.setGlobalState(p.clippingPlanes,J),jn(D,W,J),Pe.updateMultisampleRenderTarget(G),Pe.updateRenderTargetMipmap(G),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let lt=0,Ge=B.length;lt<Ge;lt++){let yt=B[lt],it=yt.object,vt=yt.geometry,He=yt.material,Kt=yt.group;if(He.side===Xt&&it.layers.test(J.layers)){let Li=He.side;He.side=xi,He.needsUpdate=!0,Wo(it,W,J,vt,He,Kt),He.side=Li,He.needsUpdate=!0,Ze=!0}}Ze===!0&&(Pe.updateMultisampleRenderTarget(G),Pe.updateRenderTargetMipmap(G))}p.setRenderTarget(ge,ve,be),p.setClearColor(A,L),Oe!==void 0&&(J.viewport=Oe),p.toneMapping=Xe}function jn(D,B,W){let J=B.isScene===!0?B.overrideMaterial:null;for(let G=0,ne=D.length;G<ne;G++){let ge=D[G],ve=ge.object,be=ge.geometry,Xe=ge.group,Oe=ge.material;Oe.allowOverride===!0&&J!==null&&(Oe=J),ve.layers.test(W.layers)&&Wo(ve,B,W,be,Oe,Xe)}}function Wo(D,B,W,J,G,ne){D.onBeforeRender(p,B,W,J,G,ne),D.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),G.onBeforeRender(p,B,W,J,D,ne),G.transparent===!0&&G.side===Xt&&G.forceSinglePass===!1?(G.side=xi,G.needsUpdate=!0,p.renderBufferDirect(W,B,J,G,D,ne),G.side=kn,G.needsUpdate=!0,p.renderBufferDirect(W,B,J,G,D,ne),G.side=Xt):p.renderBufferDirect(W,B,J,G,D,ne),D.onAfterRender(p,B,W,J,G,ne)}function Ea(D,B,W){B.isScene!==!0&&(B=K);let J=Re.get(D),G=m.state.lights,ne=m.state.shadowsArray,ge=G.state.version,ve=Q.getParameters(D,G.state,ne,B,W),be=Q.getProgramCacheKey(ve),Xe=J.programs;J.environment=D.isMeshStandardMaterial?B.environment:null,J.fog=B.fog,J.envMap=(D.isMeshStandardMaterial?De:gt).get(D.envMap||J.environment),J.envMapRotation=J.environment!==null&&D.envMap===null?B.environmentRotation:D.envMapRotation,Xe===void 0&&(D.addEventListener("dispose",xe),Xe=new Map,J.programs=Xe);let Oe=Xe.get(be);if(Oe!==void 0){if(J.currentProgram===Oe&&J.lightsStateVersion===ge)return qo(D,ve),Oe}else ve.uniforms=Q.getUniforms(D),D.onBeforeCompile(ve,p),Oe=Q.acquireProgram(ve,be),Xe.set(be,Oe),J.uniforms=ve.uniforms;let Ze=J.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Ze.clippingPlanes=ze.uniform),qo(D,ve),J.needsLights=uu(D),J.lightsStateVersion=ge,J.needsLights&&(Ze.ambientLightColor.value=G.state.ambient,Ze.lightProbe.value=G.state.probe,Ze.directionalLights.value=G.state.directional,Ze.directionalLightShadows.value=G.state.directionalShadow,Ze.spotLights.value=G.state.spot,Ze.spotLightShadows.value=G.state.spotShadow,Ze.rectAreaLights.value=G.state.rectArea,Ze.ltc_1.value=G.state.rectAreaLTC1,Ze.ltc_2.value=G.state.rectAreaLTC2,Ze.pointLights.value=G.state.point,Ze.pointLightShadows.value=G.state.pointShadow,Ze.hemisphereLights.value=G.state.hemi,Ze.directionalShadowMap.value=G.state.directionalShadowMap,Ze.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ze.spotShadowMap.value=G.state.spotShadowMap,Ze.spotLightMatrix.value=G.state.spotLightMatrix,Ze.spotLightMap.value=G.state.spotLightMap,Ze.pointShadowMap.value=G.state.pointShadowMap,Ze.pointShadowMatrix.value=G.state.pointShadowMatrix),J.currentProgram=Oe,J.uniformsList=null,Oe}function jo(D){if(D.uniformsList===null){let B=D.currentProgram.getUniforms();D.uniformsList=Cl.seqWithValue(B.seq,D.uniforms)}return D.uniformsList}function qo(D,B){let W=Re.get(D);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Xo(D,B,W,J,G){B.isScene!==!0&&(B=K),Pe.resetTextureUnits();let ne=B.fog,ge=J.isMeshStandardMaterial?B.environment:null,ve=S===null?p.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:is,be=(J.isMeshStandardMaterial?De:gt).get(J.envMap||ge),Xe=J.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Oe=!!W.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ze=!!W.morphAttributes.position,lt=!!W.morphAttributes.normal,Ge=!!W.morphAttributes.color,yt=Dn;J.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(yt=p.toneMapping);let it=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,vt=it!==void 0?it.length:0,He=Re.get(J),Kt=m.state.lights;if(le===!0&&(X===!0||D!==T)){let Jt=D===T&&J.id===E;ze.setState(J,D,Jt)}let Li=!1;J.version===He.__version?(He.needsLights&&He.lightsStateVersion!==Kt.state.version||He.outputColorSpace!==ve||G.isBatchedMesh&&He.batching===!1||!G.isBatchedMesh&&He.batching===!0||G.isBatchedMesh&&He.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&He.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&He.instancing===!1||!G.isInstancedMesh&&He.instancing===!0||G.isSkinnedMesh&&He.skinning===!1||!G.isSkinnedMesh&&He.skinning===!0||G.isInstancedMesh&&He.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&He.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&He.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&He.instancingMorph===!1&&G.morphTexture!==null||He.envMap!==be||J.fog===!0&&He.fog!==ne||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==ze.numPlanes||He.numIntersection!==ze.numIntersection)||He.vertexAlphas!==Xe||He.vertexTangents!==Oe||He.morphTargets!==Ze||He.morphNormals!==lt||He.morphColors!==Ge||He.toneMapping!==yt||He.morphTargetsCount!==vt)&&(Li=!0):(Li=!0,He.__version=J.version);let si=He.currentProgram;Li===!0&&(si=Ea(J,B,G));let Xr=!1,wi=!1,qn=!1,Ft=si.getUniforms(),Ii=He.uniforms;if(ye.useProgram(si.program)&&(Xr=!0,wi=!0,qn=!0),J.id!==E&&(E=J.id,wi=!0),Xr||T!==D){ye.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ft.setValue(N,"projectionMatrix",D.projectionMatrix),Ft.setValue(N,"viewMatrix",D.matrixWorldInverse);let Jt=Ft.map.cameraPosition;Jt!==void 0&&Jt.setValue(N,re.setFromMatrixPosition(D.matrixWorld)),Fe.logarithmicDepthBuffer&&Ft.setValue(N,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ft.setValue(N,"isOrthographic",D.isOrthographicCamera===!0),T!==D&&(T=D,wi=!0,qn=!0)}if(G.isSkinnedMesh){Ft.setOptional(N,G,"bindMatrix"),Ft.setOptional(N,G,"bindMatrixInverse");let Jt=G.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Ft.setValue(N,"boneTexture",Jt.boneTexture,Pe))}G.isBatchedMesh&&(Ft.setOptional(N,G,"batchingTexture"),Ft.setValue(N,"batchingTexture",G._matricesTexture,Pe),Ft.setOptional(N,G,"batchingIdTexture"),Ft.setValue(N,"batchingIdTexture",G._indirectTexture,Pe),Ft.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&Ft.setValue(N,"batchingColorTexture",G._colorsTexture,Pe));let fi=W.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0)&&qe.update(G,W,si),(wi||He.receiveShadow!==G.receiveShadow)&&(He.receiveShadow=G.receiveShadow,Ft.setValue(N,"receiveShadow",G.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Ii.envMap.value=be,Ii.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&B.environment!==null&&(Ii.envMapIntensity.value=B.environmentIntensity),wi&&(Ft.setValue(N,"toneMappingExposure",p.toneMappingExposure),He.needsLights&&cu(Ii,qn),ne&&J.fog===!0&&ce.refreshFogUniforms(Ii,ne),ce.refreshMaterialUniforms(Ii,J,F,P,m.state.transmissionRenderTarget[D.id]),Cl.upload(N,jo(He),Ii,Pe)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Cl.upload(N,jo(He),Ii,Pe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ft.setValue(N,"center",G.center),Ft.setValue(N,"modelViewMatrix",G.modelViewMatrix),Ft.setValue(N,"normalMatrix",G.normalMatrix),Ft.setValue(N,"modelMatrix",G.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let Jt=J.uniformsGroups;for(let qi=0,Aa=Jt.length;qi<Aa;qi++){let Zr=Jt[qi];Le.update(Zr,si),Le.bind(Zr,si)}}return si}function cu(D,B){D.ambientLightColor.needsUpdate=B,D.lightProbe.needsUpdate=B,D.directionalLights.needsUpdate=B,D.directionalLightShadows.needsUpdate=B,D.pointLights.needsUpdate=B,D.pointLightShadows.needsUpdate=B,D.spotLights.needsUpdate=B,D.spotLightShadows.needsUpdate=B,D.rectAreaLights.needsUpdate=B,D.hemisphereLights.needsUpdate=B}function uu(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(D,B,W){let J=Re.get(D);J.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Re.get(D.texture).__webglTexture=B,Re.get(D.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:W,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,B){let W=Re.get(D);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};let hu=N.createFramebuffer();this.setRenderTarget=function(D,B=0,W=0){S=D,M=B,b=W;let J=!0,G=null,ne=!1,ge=!1;if(D){let ve=Re.get(D);if(ve.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(N.FRAMEBUFFER,null),J=!1;else if(ve.__webglFramebuffer===void 0)Pe.setupRenderTarget(D);else if(ve.__hasExternalTextures)Pe.rebindTextures(D,Re.get(D.texture).__webglTexture,Re.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Oe=D.depthTexture;if(ve.__boundDepthTexture!==Oe){if(Oe!==null&&Re.has(Oe)&&(D.width!==Oe.image.width||D.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Pe.setupDepthRenderbuffer(D)}}let be=D.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(ge=!0);let Xe=Re.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Xe[B])?G=Xe[B][W]:G=Xe[B],ne=!0):D.samples>0&&Pe.useMultisampledRTT(D)===!1?G=Re.get(D).__webglMultisampledFramebuffer:Array.isArray(Xe)?G=Xe[W]:G=Xe,w.copy(D.viewport),C.copy(D.scissor),R=D.scissorTest}else w.copy(V).multiplyScalar(F).floor(),C.copy($).multiplyScalar(F).floor(),R=Y;if(W!==0&&(G=hu),ye.bindFramebuffer(N.FRAMEBUFFER,G)&&J&&ye.drawBuffers(D,G),ye.viewport(w),ye.scissor(C),ye.setScissorTest(R),ne){let ve=Re.get(D.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,ve.__webglTexture,W)}else if(ge){let ve=B;for(let be=0;be<D.textures.length;be++){let Xe=Re.get(D.textures[be]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+be,Xe.__webglTexture,W,ve)}}else if(D!==null&&W!==0){let ve=Re.get(D.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ve.__webglTexture,W)}E=-1},this.readRenderTargetPixels=function(D,B,W,J,G,ne,ge,ve=0){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Re.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ge!==void 0&&(be=be[ge]),be){ye.bindFramebuffer(N.FRAMEBUFFER,be);try{let Xe=D.textures[ve],Oe=Xe.format,Ze=Xe.type;if(!Fe.textureFormatReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Fe.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=D.width-J&&W>=0&&W<=D.height-G&&(D.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ve),N.readPixels(B,W,J,G,Ke.convert(Oe),Ke.convert(Ze),ne))}finally{let Xe=S!==null?Re.get(S).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(D,B,W,J,G,ne,ge,ve=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Re.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&ge!==void 0&&(be=be[ge]),be)if(B>=0&&B<=D.width-J&&W>=0&&W<=D.height-G){ye.bindFramebuffer(N.FRAMEBUFFER,be);let Xe=D.textures[ve],Oe=Xe.format,Ze=Xe.type;if(!Fe.textureFormatReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Fe.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,lt),N.bufferData(N.PIXEL_PACK_BUFFER,ne.byteLength,N.STREAM_READ),D.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+ve),N.readPixels(B,W,J,G,Ke.convert(Oe),Ke.convert(Ze),0);let Ge=S!==null?Re.get(S).__webglFramebuffer:null;ye.bindFramebuffer(N.FRAMEBUFFER,Ge);let yt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await zv(N,yt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,lt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ne),N.deleteBuffer(lt),N.deleteSync(yt),ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,B=null,W=0){let J=Math.pow(2,-W),G=Math.floor(D.image.width*J),ne=Math.floor(D.image.height*J),ge=B!==null?B.x:0,ve=B!==null?B.y:0;Pe.setTexture2D(D,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,ge,ve,G,ne),ye.unbindTexture()};let j=N.createFramebuffer(),Se=N.createFramebuffer();this.copyTextureToTexture=function(D,B,W=null,J=null,G=0,ne=null){ne===null&&(G!==0?(oo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ne=G,G=0):ne=0);let ge,ve,be,Xe,Oe,Ze,lt,Ge,yt,it=D.isCompressedTexture?D.mipmaps[ne]:D.image;if(W!==null)ge=W.max.x-W.min.x,ve=W.max.y-W.min.y,be=W.isBox3?W.max.z-W.min.z:1,Xe=W.min.x,Oe=W.min.y,Ze=W.isBox3?W.min.z:0;else{let fi=Math.pow(2,-G);ge=Math.floor(it.width*fi),ve=Math.floor(it.height*fi),D.isDataArrayTexture?be=it.depth:D.isData3DTexture?be=Math.floor(it.depth*fi):be=1,Xe=0,Oe=0,Ze=0}J!==null?(lt=J.x,Ge=J.y,yt=J.z):(lt=0,Ge=0,yt=0);let vt=Ke.convert(B.format),He=Ke.convert(B.type),Kt;B.isData3DTexture?(Pe.setTexture3D(B,0),Kt=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Pe.setTexture2DArray(B,0),Kt=N.TEXTURE_2D_ARRAY):(Pe.setTexture2D(B,0),Kt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);let Li=N.getParameter(N.UNPACK_ROW_LENGTH),si=N.getParameter(N.UNPACK_IMAGE_HEIGHT),Xr=N.getParameter(N.UNPACK_SKIP_PIXELS),wi=N.getParameter(N.UNPACK_SKIP_ROWS),qn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,it.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,it.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Oe),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ze);let Ft=D.isDataArrayTexture||D.isData3DTexture,Ii=B.isDataArrayTexture||B.isData3DTexture;if(D.isDepthTexture){let fi=Re.get(D),Jt=Re.get(B),qi=Re.get(fi.__renderTarget),Aa=Re.get(Jt.__renderTarget);ye.bindFramebuffer(N.READ_FRAMEBUFFER,qi.__webglFramebuffer),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,Aa.__webglFramebuffer);for(let Zr=0;Zr<be;Zr++)Ft&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(D).__webglTexture,G,Ze+Zr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Re.get(B).__webglTexture,ne,yt+Zr)),N.blitFramebuffer(Xe,Oe,ge,ve,lt,Ge,ge,ve,N.DEPTH_BUFFER_BIT,N.NEAREST);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||D.isRenderTargetTexture||Re.has(D)){let fi=Re.get(D),Jt=Re.get(B);ye.bindFramebuffer(N.READ_FRAMEBUFFER,j),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,Se);for(let qi=0;qi<be;qi++)Ft?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,fi.__webglTexture,G,Ze+qi):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,fi.__webglTexture,G),Ii?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Jt.__webglTexture,ne,yt+qi):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Jt.__webglTexture,ne),G!==0?N.blitFramebuffer(Xe,Oe,ge,ve,lt,Ge,ge,ve,N.COLOR_BUFFER_BIT,N.NEAREST):Ii?N.copyTexSubImage3D(Kt,ne,lt,Ge,yt+qi,Xe,Oe,ge,ve):N.copyTexSubImage2D(Kt,ne,lt,Ge,Xe,Oe,ge,ve);ye.bindFramebuffer(N.READ_FRAMEBUFFER,null),ye.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ii?D.isDataTexture||D.isData3DTexture?N.texSubImage3D(Kt,ne,lt,Ge,yt,ge,ve,be,vt,He,it.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(Kt,ne,lt,Ge,yt,ge,ve,be,vt,it.data):N.texSubImage3D(Kt,ne,lt,Ge,yt,ge,ve,be,vt,He,it):D.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ne,lt,Ge,ge,ve,vt,He,it.data):D.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ne,lt,Ge,it.width,it.height,vt,it.data):N.texSubImage2D(N.TEXTURE_2D,ne,lt,Ge,ge,ve,vt,He,it);N.pixelStorei(N.UNPACK_ROW_LENGTH,Li),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,si),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Xr),N.pixelStorei(N.UNPACK_SKIP_ROWS,wi),N.pixelStorei(N.UNPACK_SKIP_IMAGES,qn),ne===0&&B.generateMipmaps&&N.generateMipmap(Kt),ye.unbindTexture()},this.initRenderTarget=function(D){Re.get(D).__webglFramebuffer===void 0&&Pe.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?Pe.setTextureCube(D,0):D.isData3DTexture?Pe.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?Pe.setTexture2DArray(D,0):Pe.setTexture2D(D,0),ye.unbindTexture()},this.resetState=function(){M=0,b=0,S=null,ye.reset(),We.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Er}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};function $m(e,t,i,r,n,a=0){if(!e||a>=.52)return null;let s=i<670,o=t/i<.815,l=i/e.height,h=i*e.offset-l*(8.09*Math.sin(e.pitch)+2.38*Math.cos(e.pitch))-r,f=Math.max(.29,Math.min(o?.548:.654,(h-5)/(l*1.72))),d=r+Math.max((s?7:8)+f*l*.8,h*(o?.415:.407)),x=(o?s?3.71:2.54:4.05)+Math.sin(e.angle)*(o?1.75:3.38),v=((d/i-e.offset)*e.height+(n-e.ty)*Math.cos(e.pitch))/Math.sin(e.pitch),g=Math.cos(e.angle),m=Math.sin(e.angle),u=e.tx+x*g+v*m,_=e.tz-x*m+v*g;return{x:u,z:Math.min(-8.91,_),r:f,energy:(1-Math.min(1,a/.52))**2}}var Wm=`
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
  }`;var at=2*Math.PI,Je=1,z=2,mo=3,Zt=4,Wl=5,Gl=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],MM=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],id=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],rd=e=>{let t=Math.hypot(...e);return t<1e-7?null:e.map(i=>i/t)},jm=e=>[0,1,2].map(t=>e.reduce((i,r)=>i+r[t],0)/e.length),qm=(e,t,i,r,n,a)=>Array.from({length:n},(s,o)=>{let l=o*at/n+a;return[e+Math.cos(l)*r,t,i+Math.sin(l)*r]}),$l=(e,t,i,r,n)=>[[e-r/2,t,i-n/2],[e+r/2,t,i-n/2],[e+r/2,t,i+n/2],[e-r/2,t,i+n/2]],SM=e=>[e>>16&255,e>>8&255,e&255];function Fn(e){let t=e>>>0;return()=>(t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296)}function cs(e,t){let i=[],r=[],n=[],a=[],s=[0,0,0,0],o=null,l=([b,S,E])=>{let[T,w,C,R]=s,A=Math.cos(R),L=Math.sin(R);return[T+b*A-E*L,w+S,C+b*L+E*A]},c=(b,S,E,T,w)=>{let C=s;s=[...l([b,S,E]),T+C[3]],w(),s=C};function h(b,S,E,T,w){let C=o;o=[...l([S,E,T]),b],w(),o=C}function f(b,S,E=0,T=null){let w=b.map(l),C=jm(w),R=rd(id(Gl(w[1],w[0]),Gl(w[2],w[0])));R&&(T&&MM(R,Gl(C,l(T)))<0&&(w.reverse(),R=R.map(A=>-A)),i.push({vertices:w,normal:R,center:C,rgb:SM(S),material:E,double:!T,bone:o}))}function d(b,S,E,T=0,w=E){let C=jm(b.concat(S)),R=b.length;R>2&&f(b,E,T,C),S.length>2&&f(S,w,T,C);for(let A=0;A<R;A++){let L=(A+1)%R,I=S.length===1?[b[A],b[L],S[0]]:[b[A],b[L],S[L],S[A]];f(I,E,T,C)}}function x(b,S,E,T,w,C,R,A=0,L=R){d($l(b,S,E,T,C),$l(b,S+w,E,T,C),R,A,L)}function v(b,S,E,T,w,C,R,A,L,I=0){d($l(b,S,E,T,C),R&&A?$l(b,S+w,E,R,A):[[b,S+w,E]],L,I)}function g(b,S,E,T,w,C,R=12,A=T,L=0,I=C,P=0){d(qm(b,S,E,T,R,P),A>0?qm(b,S+w,E,A,R,P):[[b,S+w,E]],C,L,I)}function m(b,S,E,T,w=5,C=0){let R=rd(Gl(S,b));if(!R)return;let A=rd(id(R,Math.abs(R[1])>.95?[1,0,0]:[0,1,0])),L=id(R,A),I=[b,S].map(P=>Array.from({length:w},(F,k)=>{let O=k*at/w;return P.map((V,$)=>V+E*(Math.cos(O)*A[$]+Math.sin(O)*L[$]))}));d(I[0],I[1],T,C)}function u(b,S,E,T,w,C,R=Je){f([[b-T/2,S,E],[b+T/2,S,E],[b+T/2,S+w,E],[b-T/2,S+w,E]],C,R)}function _(b,S,E,T,w,C=.7){r.push({at:l([b,S,E]),r:T,color:w,strength:C})}function p(b,S,E,T,w){n.push({at:l([b,S,E]),length:T,color:w})}function y(b,S,E,T,w={}){a.push({type:b,at:l([S,E,T]),...w})}function M(b,S,E,T,w,C,R=ca){let A=Math.cos(w+s[3]),L=Math.sin(w+s[3]),I=l([S,E,T]),P=([k,O,V])=>[k*A-V*L,O,k*L+V*A],F=k=>P(k).map((O,V)=>I[V]+C*O);for(let k of b.faces){let O=k.vertices.map($=>F(ls($,k.bone,R))),V=P(ls(k.normal,k.bone,R,!0));i.push({...k,vertices:O,normal:V,center:F(ls(k.center,k.bone,R)),bone:null})}for(let k of b.glows)r.push({...k,at:F(k.at),r:k.r*C});for(let k of b.flags)n.push({...k,at:F(k.at),length:k.length*C})}return t({at:c,joint:h,place:M,face:f,loft:d,drum:g,box:x,roof:v,beam:m,pane:u,glow:_,flag:p,accent:y}),{id:e,faces:i,glows:r,flags:n,accents:a}}var ca=Object.freeze([0,0,0,0]);function ls(e,t,i,r=!1){if(t&&t[3]===5)return r||!i[3]?e:[e[0],e[1]+i[3],e[2]];if(!t||!i[t[3]-1])return e;let n=i[t[3]-1],a=Math.cos(n),s=Math.sin(n),o=r?0:t[0],l=r?0:t[1],c=r?0:t[2],h=e[0]-o,f=e[1]-l,d=e[2]-c;return t[3]===1?[o+h*a-d*s,e[1],c+h*s+d*a]:[o+h*a-f*s,l+h*s+f*a,e[2]]}function Xm(e){let t=0;for(let l of e.faces)t+=(l.vertices.length-2)*3;let i=new Float32Array(t*3),r=new Float32Array(t*3),n=new Float32Array(t*4),a=new Float32Array(t*4),s=0,o=0;for(let l of e.faces){let c=l.vertices,h=l.rgb[0]/255,f=l.rgb[1]/255,d=l.rgb[2]/255;for(let x=1;x<c.length-1;x++)for(let v=0;v<3;v++){let g=c[v?x+v-1:0];i[s]=g[0],i[s+1]=g[1],i[s+2]=g[2],r[s]=l.normal[0],r[s+1]=l.normal[1],r[s+2]=l.normal[2],n[o]=h,n[o+1]=f,n[o+2]=d,n[o+3]=l.material,l.bone&&(a[o]=l.bone[0],a[o+1]=l.bone[1],a[o+2]=l.bone[2],a[o+3]=l.bone[3]),s+=3,o+=4}}return{position:{size:3,data:i},normal:{size:3,data:r},joint:{size:4,data:a},surface:{size:4,data:n}}}var wM=[["merlin","梅林","good","兜帽下的一点星光，金绶斜披过肩。","辨认潜伏的邪恶同伴，暗中引导远征。"],["percival","派西维尔","good","银盔如隼，双手拢在身前。","辨别梅林和莫甘娜，掩护梅林。"],["servant","忠臣","good","兜帽下是整面鸢盾，盾心有金色徽记。","观察组队和投票，协助远征成功。"],["assassin","刺客","evil","暗红兜帽与交叠的短披肩，斗篷斜落。","隐藏立场，寻找真正的梅林。"],["morgana","莫甘娜","evil","覆面长纱，月牙杖中悬着一颗星。","让派西维尔误认你是梅林。"],["mordred","莫德雷德","evil","尖冠与面甲连为一体，双肩如峰。","梅林看不见你。隐藏立场，阻碍远征。"],["oberon","奥伯伦","evil","兜帽下衣褶层叠，肩章上有独冠。","不与其他邪恶角色相认，独自寻找同伴。"],["minion","爪牙","evil","玄铁兜帽，手持一柄长矛。","与邪恶同伴配合，设法阻碍远征。"]],sr=Object.fromEntries(wM.map(([e,t,i,r,n])=>{let a=e==="servant"?"loyal-servant":e;return[e,{key:e,name:t,side:i,signature:r,goal:n,painting:"./art/avalon/figures/"+a+"-v6.webp",seal:"./art/avalon/seals/"+a+(e==="percival"?"-v10":"-v5")+".jpg"}]})),ql=Object.fromEntries(Object.values(sr).map(e=>[e.name,e])),cn=1512995,nd=592146,jl=16771241,TM={merlin:[2368310,4210769,5325878,11632976,16700547,16772783],percival:[2499377,3684423,6510944,11704956,16772034,16768398],servant:[2564914,4340033,6574918,12029022,15912342,16769442],assassin:[2169127,4403261,5845306,10041394,14841936,16750709],morgana:[2627879,4990005,8989754,12872019,16755327,16763801],mordred:[2365735,4337984,4470077,8929851,13793106,16733748],oberon:[2367538,4207942,5587014,9921355,15243630,16759418],minion:[2104105,3551804,6308410,9982020,15045479,16738367]};function Zm(e,t,i,r,n,a=.2){let s=r/2,o=n/2,l=Math.min(s,o)*a;return[[e-s+l,t,i-o],[e+s-l,t,i-o],[e+s,t,i-o+l],[e+s,t,i+o-l],[e+s-l,t,i+o],[e-s+l,t,i+o],[e-s,t,i+o-l],[e-s,t,i-o+l]]}function Ym(e,t){let[i,r,n,a,s,o]=TM[t],{box:l,loft:c,beam:h,drum:f,face:d,at:x,joint:v,glow:g}=e,m=(A,L,I,P,F,k)=>g(A,L,I,P,F,k),u=(A,L,I,P,F,k,O=i,V=0)=>l(A,L-F/2,I,P,F,k,O,V),_=(A,L,I,P,F,k,O,V=0,$=.22)=>c(Zm(A,L,I,P,k,$),Zm(A,L+F,I,P,k,$),O,V),p=(A,L,I,P,F=z)=>h(A,L,I,P,5,F),y=(A,L,I,P,F,k,O=z)=>{let V=[[A-P,L,I],[A,L+F,I],[A+P,L,I],[A,L-F,I]];for(let $=0;$<4;$++)d([V[$],V[($+1)%4],[A,L,I+P*.6]],$===0?o:k,$===0?Je:O)},M=(A,L,I,P,F=o)=>{u(A,L,I,P*1.7,P*.24,4,F,Je),u(A,L,I,P*.24,P*2.5,4,F,Je),y(A,L,I+2,P*.43,P*.58,jl,Je)},b=(A,L,I,P,F,k,O,V,$=1,Y=26)=>{for(let he=0;he<Y;he++){let le=k+(O-k)*he/Y,X=k+(O-k)*(he+1)/Y,ie=(fe,K)=>[A+Math.cos(fe)*K,L+Math.sin(fe)*K*$,I],re=he<Y*.44?V:s;d([ie(le,P-F),ie(le,P),ie(X,P),ie(X,P-F)],re,z),d([ie(le,P),[...ie(le,P).slice(0,2),I-4],[...ie(X,P).slice(0,2),I-4],ie(X,P)],a,z)}};function S(A,L,I,P,F){if(A==="merlin"||A==="minion"||A==="percival"){for(let k of[-1,1])p([L-k*F,I,P],[L,I+F*.49,P],1.7,s),p([L-k*F,I,P],[L,I-F*.49,P],1.7,a);y(L,I,P+1,F*.23,F*.41,o),A==="merlin"&&b(L,I,P-1,F*.74,1.5,0,at,a)}else if(A==="servant"){p([L-F,I+F*.65,P],[L+F,I+F*.65,P],2.2,s);for(let k of[-1,1])p([L+k*F,I+F*.65,P],[L+k*F*.76,I-F*.24,P],2,a),p([L+k*F*.76,I-F*.24,P],[L,I-F,P],2,s);p([L,I+F*.95,P+1],[L,I-F*1.28,P+1],1.9,s)}else if(A==="morgana")b(L,I+F*.98,P,F*.87,3,Math.PI*.95,at+.16,a),b(L,I-F*.98,P,F*.87,3,-.16,Math.PI+.16,a),M(L,I,P+2,F*.28);else if(A==="mordred"){b(L,I,P,F*.62,F*.17,0,at,s);for(let k=0;k<8;k++){let O=$=>[L+Math.cos($)*F*.57,I+Math.sin($)*F*.57,P],V=k*at/8;d([O(V-.21),O(V+.21),[L+Math.cos(V)*F,I+Math.sin(V)*F,P]],s,z)}y(L,I,P+1,F*.16,F*.26,o)}else if(A==="oberon"){for(let k=-1;k<=1;k++)u(L+k*F*.61,I,P,4,k===0?1.5*F:F,4,s,z);u(L,I-F*.34,P,F*1.44,4,4,a,z),M(L+F*.88,I+F*.83,P+2,3)}else A==="assassin"&&(b(L,I,P,F,F*.24,.7,5.7,a),M(L+F,I,P,5))}let E=["merlin","morgana","mordred","oberon"].includes(t),T=t==="merlin"||t==="morgana"||t==="oberon";f(0,-110,0,98,7,cn,16,106),f(0,-103,0,106,5,a,16,106,z),f(0,-98,0,106,11,i,16,99,z),f(0,-87,0,99,3,s,16,95,z),f(0,-84,0,95,2,cn,16,95);for(let A=0;A<16;A++)x(0,0,0,A*at/16,()=>u(0,-93,102,A%4?4:10,4,4,A%4?a:o,z));let w=t==="assassin"?-32:t==="morgana"?-24:t==="percival"?-13:0;for(let A=-5;A<=5;A++){let L=A*.344,I=t==="assassin"?9-Math.max(0,A)*.8:9;for(let P=0;P<I;P++){let F=P/8,k=68+F*F*34+(A%2===0?8:0),O=Math.sin(L)*k+w*F*F,V=-Math.cos(L)*k*.85-12,$=87-P*19.1,Y=A%2?i:r;x(O,$,V,-L,()=>{u(0,0,0,36+F*10,24,19,Y),u(0,1,-9,12,23,4,A%2?cn:i),Math.abs(A)===5&&u(A<0?-11:11,0,-1,5,23,22,a,z),P===8&&(u(0,-10,0,42,4,20,a,z),u(0,-14,0,41,7,21,i))})}}x(w*.09,0,-90,Math.PI,()=>{for(let A=0;A<6;A++)u(0,74-A*12,0,54-A*4,15,5,cn);S(t,0,54,5,17),t==="merlin"&&p([0,81,6],[0,29,6],2,a);for(let A of[-1,1])for(let L=0;L<9;L++){let I=L/8,P=A*(46+I*I*23)-w*I*I+w*.09;u(P,86-L*19,22*I*I-12,4,20,4,L===7?s:n,z),L===7&&y(P,86-L*19,23*I*I-8,5,8,a)}});for(let A of[-1,1])u(A*26,-22,0,35,99,42,i),u(A*26,-49,5,40,52,47,n,z),u(A*26,-64,11,41,29,62,cn),u(A*26,-76,15,44,11,67,r),u(A*26,-70,32,38,6,26,a,z);if(E)for(let A=0;A<8;A++){let L=16-A*12;_(0,L,-5,90+7*A,14,61+A*6,i),u(-23-A*3,L+6,29+A*3,10,14,5,r),u(4+A*.6,L+6,28+A*3,7,14,4,n),u(6+A*.6,L+6,31+A*3,2.5,14,2.5,a,z),u(39+A*2,L+6,27+A*3,9,14,8,r),A===7&&_(0,L,-4,140,4,101,a,z)}if(_(0,3,-3,101,90,70,r),_(0,1,0,104,16,74,cn),u(0,9,39,21,13,6,a,z),!T){for(let A=0;A<5;A++){let L=42+A*4;u(0,25+A*14,24,L*2,16,29,A%2?r:n,z),u(0,19+A*14,39,L*2,4,5,a,z)}u(0,47,42,7,69,6,s,z)}for(let A of[-1,1]){let L=A*63;v(A<0?2:3,L,84,-6,()=>{u(L,45,-1,32,102,46,i),u(L,2,8,33,30,40,r,z),u(L,-16,16,28,17,28,cn);for(let I=0;I<3;I++){let P=t==="mordred"?I*4:0;_(L+A*(6+P),68+I*10,-4,51-I*3,12,70-I*3,I===2?n:r,z),u(L+A*(6+P),70+I*10,31-I*1.4,48-I*3,3,3,I===2?s:a,z)}if(t==="mordred"){for(let I=0;I<3;I++)u(A*(88+I*8),95+I*6,1,22-I*4,11,46-I*13,n,z);u(A*107,111,2,10,4,20,s,z)}t==="oberon"&&A===1&&S("oberon",70,80,34,13)})}let C=t==="percival"||t==="mordred",R=t==="morgana";if(v(1,0,105,0,()=>{if(C){let A=t==="mordred",L=A?2828084:6512481;_(0,101,1,135,104,113,L,z,.33),_(0,204,-2,115,21,99,n,z,.36),_(0,221,-2,82,12,74,r,z);for(let I of[-1,1]){_(I*62,128,-5,22,70,78,n,z),u(I*58,145,40,20,81,41,L,z),u(I*56,144,61,5,76,7,a,z),u(I*26,158,58,52,14,6,nd);for(let P=0;P<5;P++){let F=I*(11+P*10),k=165+P*4;u(F,k,64,13,8,8,P<3?s:a,z),u(F,k-9,64,14,9,5,nd),u(F,k-8,67,10,3,5,A?14894393:16768931,Je)}for(let P=0;P<3;P++)u(I*(18+P*12),125,61,6,27+P*5,5,A?cn:r);if(!A){for(let P=0;P<4;P++)u(I*(9+P*13),181+P*6,57-P*3,14,18,13,n,z);u(I*69,171,11,11,24,22,s,z)}}u(0,151,67,14,106,18,A?cn:s,z),u(0,171,77,6,75,8,A?a:jl,z);for(let I=0;I<5;I++){_(0,110+I*16,-51,118-I*3,7,18,I%2?n:r,z);for(let P of[-1,1])u(P*69,134+13*I,-8-I*4,9,6,40,I%2?r:a,z)}if(A){_(0,200,0,155,12,137,n,z),_(0,209,0,149,4,126,a,z),_(0,213,0,145,6,119,r,z);for(let I=0;I<10;I++)x(0,0,0,I*at/10,()=>{let P=I===0?59:I%2===0?50:26;u(0,221+P*.27,54,21,P*.64,20,n,z),u(0,221+P*.7,55,12,P*.36,13,a,z),u(0,220+P*.94,54,5,P*.26,6,s,z),u(0,211+P*.46,65,4,P*.72,3,a,z)});y(0,209,74,10,14,14895672)}else{for(let I=0;I<6;I++)u(0,191+I*10,57-I*7,17,14,19,a,z),u(0,197+I*10,65-I*7,7,11,10,jl,z);y(0,149,78,12,32,s);for(let I of[-1,1])for(let P=0;P<4;P++)u(I*(14+P*11),139-P*4,66-P*2,13,29-P*3,7,n,z),u(I*(14+P*11),147-P*5,69-P*2,14,4,4,a,z)}}else{let A=R?2693414:t==="assassin"?3153971:i,L=t==="merlin"?7:t==="assassin"?6:5,I=t==="assassin"?-11:R?3:0;_(0,102,-14,146,103,111,A,0,.34);for(let P=0;P<L;P++){let F=P/(L-1),k=144-110*F;_(I*F,200+P*9,-9+15*F,k,11,124-79*F,P===L-1?n:r,0,.28),F>.65&&u(I*F,204+P*9,49-22*F,k*.52,7,6,n,z)}u(0,150,46,117,99,27,nd);for(let P of[-1,1])for(let F=0;F<4;F++)u(P*(35+6*F),190-19*F,-68,12,24,7,F%2?i:r),u(P*72,187-17*F,-21+F*7,8,20,15,F%2?i:r);u(0,152,-70,6,105,6,r),y(0,184,-74,5,8,n);for(let P of[-1,1]){u(P*58,147,44,25,101,39,A);for(let F=0;F<6;F++){let k=P*(57-F*10)+I*F/7,O=171+F*7;u(k,O+9,52,22,26,30,r),u(k,O,67,16,6,6,F>3?s:a,z),u(k,O-5,66,15,5,4,n,z)}for(let F=0;F<6;F++){let k=P*(58+(F<3?1:4));u(k,105+11*F,64,7,13,7,F>=4?a:n,z),u(P*72,130+F*11,9,6,16,60,r)}}if(u(I*.6,212,67,13,11,9,s,z),t==="merlin"){M(0,154,64,18);for(let P of[-1,1])u(21*P,154,65,3,3,3,s,Je);for(let P=0;P<4;P++)u(0,219+P*9,50-P*7,8,11,10,a,z)}if(t==="assassin"){for(let P of[-1,1])u(P*21,147,60,11,3,3,13522240,Je);for(let P=0;P<3;P++)u(-14+P*8,111+9*P,61,104-P*5,10,9,r)}if(R){for(let P=-3;P<=3;P++){let F=P===0?43:Math.abs(P)===2?31:17;u(P*18,206+F*.45,44,12,F,23,a,z),y(P*18,206+F,47,6,9,s)}for(let P of[-1,1])u(P*68,115,24,23,127,65,i),u(P*70,127,59,6,100,7,n),u(P*50,149,64,6,55,5,a,z),u(P*28,158,61,19,4,4,s,z),u(P*21,130,61,8,42,5,r);y(0,191,70,10,19,15231315),u(0,131,64,5,52,5,a,z)}t==="oberon"&&(b(0,160,-50,110,4,0,at,a,1,40),b(0,160,-48,95,2,0,at,s,1,36),M(88,222,-46,10)),t==="minion"&&(u(0,125,61,85,10,5,r),u(-24,121,65,21,8,3,n))}}),t==="merlin"){m(0,154,66,28,16760142,.5);for(let A=0;A<10;A++)u(-49+A*10,89-A*11,42,23,16,14,a,z),u(-55+A*10,90-A*11,50,9,12,5,s,z),u(55+A*2,62-A*14,39,14,23,15,r),u(45+A*2,62-A*14,46,5,19,6,a,z);S("merlin",-41,84,57,19);for(let A=0;A<7;A++)u(-53-A*4,35-A*17,38+A*2,14,21,16,r)}else if(t==="servant"){for(let A=0;A<11;A++){let L=A<4?102:102-(A-4)*14,I=53-A*12;u(24,I,66,L,14,17,a,z),u(24,I,76,Math.max(3,L-12),12,6,5325623,z)}u(24,54,72,111,6,21,s,z),u(24,2,83,5,90,5,s,z),u(24,29,84,29,4,5,s,z);for(let A of[-1,1])p([24+28*A,13,82],[24+21*A,-14,82],2.2,s),p([24+21*A,-14,82],[24,-29,82],2.2,s);for(let A=0;A<3;A++)u(10+A*11,59,72,9,16,17,r,z)}else if(t==="percival"){for(let A of[-1,1])for(let L=0;L<4;L++)u(A*(58-L*13),27+L*5,30+L*11,28,22,24,n,z),u(A*(56-L*13),34+L*5,39+L*11,26,5,7,a,z);u(0,43,76,43,21,20,n,z);for(let A=0;A<4;A++)u(-15+10*A,42,86,6,16,5,a,z);u(0,-14,71,9,119,9,r,z),u(0,-18,79,4,103,5,jl,z),u(0,21,76,63,7,12,a,z),S("percival",0,20,86,14)}else if(t==="morgana"){for(let A=0;A<11;A++){let L=-31+Math.sin(A*.58)*21;u(L,69-A*14,47,23,16,14,n),u(L+11,69-A*14,54,5,14,6,s,z)}p([110,-77,42],[110,185,42],3.8,a),b(110,217,42,38,8,-Math.PI*1.26,Math.PI*.26,s),M(110,218,43,11),m(110,218,43,23,16741960,.58),y(110,170,46,8,13,s),u(91,34,39,57,25,19,n,z);for(let A=0;A<3;A++)u(109,26+A*8,52,19,6,10,r,z);for(let A=0;A<8;A++)u(-58-A*6,65-16*A,17+A*3,18+A*2,19,23,r),u(-64-A*6,59-16*A,27+A*3,6,17,6,a,z)}else if(t==="mordred"){S("mordred",0,62,62,24),m(0,158,69,24,14037032,.33),u(0,-24,56,5,97,6,10699320,z);for(let A of[-1,1])for(let L=0;L<7;L++)u(A*(53+3*L),47-17*L,34,13,21,13,i),u(A*(58+3*L),47-17*L,39,4,18,5,a,z)}else if(t==="oberon")for(let A=0;A<5;A++)for(let L of[-1,1]){let I=77-A*24,P=57+A*2;p([L*P,I+12,39],[0,I-16,61],9,r,0),p([L*P,I+16,47],[0,I-11,67],2.6,A===0?s:n)}else if(t==="minion"){u(-97,49,47,8,255,8,n,z),y(-97,194,48,15,34,a),S("minion",-97,180,59,18),u(-82,9,42,44,24,22,r);for(let A=0;A<4;A++)u(-96,-2+A*7,57,18,6,12,n,z);for(let A=0;A<4;A++)u(6,32-A*17,49,83-A*7,6,6,r,z)}else{for(let A=0;A<10;A++)u(-56+A*13,96-A*5,49,20,28,22,r),u(-56+A*13,90-A*5,61,17,5,7,n,z);S("assassin",31,61,66,15);for(let A=0;A<4;A++)u(-67+9*A,87-17*A,52,19,20,14,r);p([68,2,44],[40,-53,65],4,s),u(69,4,43,16,10,11,a,z);for(let A=0;A<7;A++)u(-66-A*6,41-A*15,13,19,22,53,r)}}var dt=14654531,Ir=16771244,gi=16773584,Pr=10444845,xt=1052700,Xl=2104880,us=4014675,Dr=11978975,Zl=8579041,ht=[-1,1];function ua(e){let{box:t,loft:i,beam:r,face:n,drum:a,joint:s}=e,o=(g,m,u,_,p,y,M,b=0,S=M)=>t(g,m-p/2,u,_,p,y,M,b,S);function l(g,m,u,_,p,y){let M=_/2,b=p/2,S=Math.min(M,b,y);return[[g-M+S,m,u-b],[g+M-S,m,u-b],[g+M,m,u-b+S],[g+M,m,u+b-S],[g+M-S,m,u+b],[g-M+S,m,u+b],[g-M,m,u+b-S],[g-M,m,u-b+S]]}function c(g,m,u,_,p,y,M,b=0,S=8,E=M){i(l(g,m-p/2,u,_,y,S),l(g,m+p/2,u,_,y,S),M,b,E)}function h(g,m,u,_,p=0){i(g.map(([y,M])=>[y,M,m-u/2]),g.map(([y,M])=>[y,M,m+u/2]),_,p)}function f(g,m,u,_,p,y=gi){let M=[[g-_,m,u],[g,m+_*1.25,u],[g+_,m,u],[g,m-_*1.25,u]];for(let b=0;b<4;b++)n([M[b],M[(b+1)%4],[g,m,u+_*.65]],b===0?y:p,b===0?Je:z)}function d(g,m,u,_,p,y,M=14){let b=S=>[g+Math.cos(S*at/M)*_,m+Math.sin(S*at/M)*_,u];for(let S=0;S<M;S++)r(b(S),b(S+1),p,y,4,z)}function x(g,m){a(0,-111,0,93,7,xt,20,101),a(0,-104,0,101,5,m,20,101,z),a(0,-99,0,101,11,g,20,95),a(0,-88,0,95,3,m,20,92,z),a(0,-85,0,91,1,2630962,20);for(let u of ht)o(u*22,-94,97,11,4,4,m,z);f(0,-94,99,6,m)}function v({cloth:g,trim:m,lining:u,hand:_,accent:p=dt,shoes:y=3481642}){x(u,p);for(let M of ht){let b=24*M;o(b,-36,0,35,68,40,u),c(b,-67,6,40,30,58,y),c(b,-81,6,42,6,60,xt),o(b,-56,1,39,9,48,m),o(b,-55,26,9,7,3,p,z);let S=65*M;s(M<0?2:3,S,66,0,()=>{c(S,33,0,34,77,46,g),c(S,68,0,40,24,51,g),o(S,5,2,36,13,48,u),o(S,10,2,37,5,49,p,z),o(S,-11,5,31,24,36,_),o(S-11*M,-8,24,12,14,11,_)})}c(0,29,0,96,111,61,g),c(0,-15,0,102,22,65,u),c(0,-24,0,103,5,66,m),o(0,20,32,27,81,6,u),o(0,83,1,83,20,59,m);for(let M of ht){o(M*32,27,33,27,98,9,g),o(M*42,8,34,10,33,7,u);for(let b=0;b<3;b++)o(M*24,3+b*17,40,5,5,4,p,z);o(M*27,31,-31,5,98,5,u)}o(0,4,-35,70,11,8,u),o(0,4,-40,19,15,5,p,z),o(0,4,-43,10,7,5,xt)}return{b:o,step:c,panel:h,gem:f,hoop:d,pedestal:x,suit:v}}var ad=[[16743990,9911334,16770749,1398615,2525561,16768432,9367211],[2697022,1381665,7365504,4272470,8665429,10363961,16701011],[16775143,12363662,16776172,2377601,4285856,16774872,7684375],[8029331,3751505,14866629,7877942,11422020,3221818,16763216],[16771288,12484989,16774875,9908550,13060955,16764300,9450569],[2304063,1250853,4671588,3228792,4745112,9404510,11790079],[11361072,7026984,15314030,3686965,5857349,10360886,16757836],[9994611,3550005,16769465,5386298,8671317,2365220,8768447],[15330288,2434611,16775148,1597012,2257260,16772543,8572401],[16758599,9911577,16770732,2253412,2850944,15704894,13336897]],Km=["赤耳白颊，孔雀绿外套搭象牙色领巾。","琥珀眼、金单片镜与暗红领结。","心形白面，蓝金披肩上扣着苍蓝宝石。","灰白鬓毛与深色高领。","粉耳长长，石榴红绒装配金别针。","黑羽长喙，外套一抹靛蓝。","圆耳棕毛，酒红领结。","眼周有深色斑纹，尾巴上有横纹。","黑色额纹、冰蓝眼，墨绿燕尾服。","鬃毛一层叠一层，围着金色领巾。"];function Jm(e,t){let[i,r,n,a,s,o,l]=ad[t],{b:c,step:h,gem:f,suit:d,panel:x,hoop:v}=ua(e),g=t===0,m=t===1,u=t===2,_=t===3,p=t===4,y=t===5,M=t===6,b=t===7,S=t===8,E=t===9,T=_||y?Dr:dt;d({cloth:a,trim:s,lining:2367799,hand:i,accent:T});for(let w of ht)if(x([[w*17,19],[w*54,76],[w*28,92],[w*11,64]],41,12,s),e.beam([w*16,20,48],[w*50,75,48],2.5,T,4,z),h(w*42,58,-27,33,40,35,s),u||y)for(let C=0;C<4;C++)h(w*(29+5*C),44-C*23,-42-C*4,44,39,17,C%2?a:s);if(M||m){c(0,37,41,24,72,7,gi);for(let w of ht)x([[w*4,59],[w*29,76],[w*31,44]],54,12,o);c(0,60,57,19,19,14,11680316)}else if(_){for(let w=0;w<3;w++)h(0,65+9*w,0,106+w*4,10,93,w%2?4734280:o);for(let w=0;w<5;w++)c(-17,57-w*14,44,24,13,12,w%2?o:6902362)}else{for(let w=0;w<4;w++)h(w%2?4:0,71-w*13,45,57-w*10,15,13,o);f(0,65,54,11,u?1465026:T)}if(!u&&!y&&!M){let w=p?2:g||b||m?6:4;for(let C=0;C<w;C++){let R=g||p?33:m?17:23,A=b&&C%2?r:i;g&&C>=4&&(A=n),S&&C%2&&(A=xt),c(19+C*10,-28+C*8,-36-C*9,R,R+6,R,A)}}e.joint(1,0,98,0,()=>{let w=p?-7:0;h(0,157+w,0,150,130,126,i,0,14);for(let C of ht)c(C*35,141+w,-61,41,43,13,i);if(h(0,217+w,-3,126,18,108,i),p)for(let C of ht)c(C*37,239,-9,34,71,37,i),c(C*38,273,-9,23,13,28,i),c(C*37,241,12,17,51,7,14979979),c(C*37,263,14,10,11,5,16762535);else if(g||m||_)for(let C of ht){for(let R=0;R<4;R++)c(C*(50+5*R),219+R*16,0,52-R*12,19,46-R*6,R===3?g?xt:r:i);c(C*55,233,24,22,22,8,m?12546938:14054480),c(C*62,246,20,11,15,7,16034945),c(C*69,147,38,24,29,48,n),c(C*74,134,27,20,17,43,n)}else if(!u&&!y)for(let C of ht)h(C*56,220,0,45,41,41,S?xt:r),c(C*56,225,19,29,25,9,i),c(C*56,225,26,16,16,6,M?4334641:14385787);if(E){for(let C of ht){for(let R=0;R<6;R++){let A=R===0||R===5?66:R===3?91:81;h(C*A,99+R*26,-4,34-R*.4,44,125+R,R%2?11290909:13395494),c(C*(A-5),105+R*26,61+R*.6,29-R*.4,33,26,R%2?16623154:14843171)}h(C*34,238,-3,71,32,117,14711590),c(C*33,248,44,63,20,47,16229423)}c(0,245,15,51,47,95,15239214),c(0,231,60,38,27,27,16759105)}if(u){for(let C of ht){for(let R=0;R<4;R++)c(C*(38-6*R),176-R*22,64,73-R*11,29,16,R%2?gi:n),c(C*(68-11*R),170-R*22,70,11,27,17,15257514);h(C*38,195,63,59,22,29,n);for(let R=0;R<4;R++)c(C*(14+R*11),201-R*4,82,12,8,5,14335114);c(C*37,161,76,46,44,13,r),c(C*37,159,83,38,36,10,xt),c(C*33,165,90,10,12,4,gi,Je);for(let R=0;R<3;R++)c(C*(76-R),184-R*26,-7-R*4,18,37,57-R*3,R%2?n:15586219)}c(0,126,84,19,38,31,dt),c(0,108,95,11,19,22,Pr);return}if(y){for(let C of ht)for(let R=0;R<4;R++)c(C*(57+R*5),198-R*24,-20,35,34,80,R%2?3555681:i),c(C*(44-R*7),221+R*7,-46-R*13,24,19,35,R%2?us:i);c(0,128,82,70,31,63,xt),c(0,139,99,49,24,66,3356743),c(0,128,128,29,20,35,2564913),c(0,120,140,18,19,20,xt),c(0,152,111,16,5,44,5726852);for(let C of ht)for(let R=0;R<3;R++)c(C*(24+R*16),182+4*R,64,22,7,9,4806265)}for(let C of ht){if(!y){if((g||_||m||b||S)&&(c(C*41,133,62,54,19,15,n),c(C*55,145,62,29,19,12,n),c(C*29,118,65,48,28,20,n)),(g||_)&&(c(C*47,199,63,44,9,9,n),c(C*34,187,65,32,8,9,r),c(C*64,177,33,25,12,76,r)),b&&(c(C*41,167,71,64,39,16,r),c(C*48,154,76,48,18,12,r),c(C*51,193,64,42,9,13,n),c(C*64,144,47,35,26,49,r),c(C*49,122,61,18,13,9,n)),S){c(C*19,213,55,15,23,27,xt),c(C*34,196,62,23,7,11,r);for(let L=0;L<3;L++)c(C*(61+L*3),185-L*21,36,30,9,71,r);c(C*19,122,93,14,6,7,xt)}if(p&&c(C*47,138,65,27,9,6,16034966),(m||M||E)&&c(C*36,190,64,26,6,7,m?6706032:r),E)for(let L=0;L<3;L++)c(C*(48+L*5),125+L*26,66,11,11,12,16233289);if(g||_||b||m||M)for(let L=0;L<3;L++)c(C*(74+L),168-L*20,-16+L*5,8,12,34-L*6,L===0?r:n)}let R=b?82:66,A=165+(p?-4:0);c(C*34,A,R,23,27,8,xt),c(C*34,A-3,R+5,15,16,5,l,z),c(C*34,A,R+8,7,15,4,xt),c(C*30,A+7,R+11,7,7,4,gi,Je)}if(!y){let C=g||_?56:p?22:33;h(0,117,69,57,29,34,n);for(let R of ht)c(R*14,132,69+C*.36,30,27,C,n);if(c(0,145,69+C*.83,27,15,14,p?13260903:xt),c(0,138,69+C*.88,14,9,10,p?12740463:xt),S||m||p)for(let R of ht)for(let A=0;A<2;A++)e.beam([R*27,129+A*7,89],[R*76,124+A*16,83],1.4,m?Ir:8481385,4);p&&c(0,113,86,15,12,11,gi),S&&c(0,214,62,8,38,13,xt),m&&(v(35,163,83,26,3,dt,12),e.beam([61,161,84],[73,186,51],3,dt,4,z),e.beam([57,143,85],[72,85,59],1.7,dt,4,z),f(72,94,60,6,Ir))}})}var ha=[["新月","象牙白面具，额前一弯月，黑羽簇成冠。",1271139,534843,16770734,2497838,16765828],["金狮","金鬃团成卷，狮面下是一层层丝质领巾。",2109517,1055278,15904334,6305563,15579748],["长喙","三角帽镶着金边，银白长喙向下弯。",2179408,1516088,16772562,12102307,15841639],["翠蝶","鎏金线勾出四片翡翠蝶翼。",1402469,730683,1620136,3153968,16764793],["曜日","兜帽围着一整圈金色日芒。",1269873,1058103,16434015,3219769,16301908],["丑角","黑白菱格交错，尖帽两端各坠一枚铃。",3748936,1775659,16772033,3416879,14789470],["银鸮","银羽层叠，眼角上扬，肩上披着孔雀羽。",484199,599611,14738403,11511968,14476522],["蔷薇","黑金卷纹面具，发鬓别着一朵红玫瑰。",6697274,2235698,3416882,2496040,15248723],["霜鹿","银角分枝，蓝珐琅面具下系着白色领巾。",1527448,860227,1467839,1055025,14281983],["朱羽","红羽缀金，眉心嵌着一枚琥珀。",9970482,4919846,12854067,2168357,16761424]],Yl=1153415,go=12154166,sd=10298676;function Qm(e,t){let[,,i,r,n,a,s]=ha[t],{b:o,step:l,panel:c,gem:h,suit:f}=ua(e),d=t===1||t===4||t===6?z:0,x=t===8?2202866:t===9||t===7?13705798:t===6?Zl:t===5?Ir:Yl,v=(m,u,_,p)=>e.beam(m,u,_,p,5,z),g=t===4||t===0||t===3||t>=7;f({cloth:i,lining:r,trim:s,accent:s,hand:t===5?gi:r});for(let m=0;m<5;m++){l(0,56-m*24,-39-m*6,117+m*8,32,18,r),o(0,48-m*24,-49-m*6,93+m*8,4,4,i);for(let u of ht)o(u*(50+4*m),56-m*24,-49-m*6,8,26,5,s,z)}o(0,-50,-73,141,6,8,s,z);for(let m of ht){c([[18*m,9],[m*76,97],[m*45,104],[m*17,64]],41,11,i),v([m*16,8,49],[m*71,91,49],2.6,s);for(let u=0;u<5;u++)o(m*(42-u*5),62-u*7,51,5,5,4,s,z);if(g)for(let u=0;u<3;u++)l(m*(46+8*u),81+u*9,-11-u*10,43,39-u*5,89,i),o(m*(44+10*u),96+u*8,27-u*8,38,5,19,s,z)}if(t===1||t===2||t===8)for(let m=0;m<4;m++){l(0,71-m*15,56,40+m*7,17,12,m%2?16047542:gi);for(let u of ht)o(u*(13+m*2),70-m*15,64,6,15,5,13612945)}else if(t===5){for(let m=0;m<13;m++){let u=at*m/13;l(72*Math.cos(u),76+6*Math.sin(u),58*Math.sin(u),33,23,29,gi),o(72*Math.cos(u),66+6*Math.sin(u),58*Math.sin(u),24,5,25,s,z)}for(let m of ht)for(let u=0;u<3;u++)h(m*30,44-u*26,41,12,u%2?gi:s)}else if(t===6)for(let m of ht)for(let u=0;u<5;u++){let _=m*(47+u*11),p=57+u*4;c([[_-m*16,p+13],[_,p+33],[_+m*18,p+28],[_+m*9,p-13]],36-u*2,14,u%2?Yl:i),h(_,p+18,49-u*2,7,Zl)}else{o(0,44,42,27,60,11,r);for(let m=0;m<3;m++)h(0,48-m*22,51,6,s)}h(0,66,70,13,x,Ir),e.joint(1,0,103,0,()=>{l(0,156,-8,149,129,119,a,0,15),l(0,219,-9,115,16,101,a),o(0,133,19,108,77,68,t===3?16108697:r);for(let _ of ht){if(o(_*70,165,2,23,16,109,s,z),t!==1&&t!==4)for(let p=0;p<3;p++)l(_*81,148+p*29,p%2?-16:-28,20,26,28,a),o(_*91,149+p*29,p%2?-16:-28,8,10,15,p===1?s:t===6?Dr:i,z);l(_*69,146,-13,30,98,89,a);for(let p=0;p<3;p++){let y=t===2||t===6?14800062:t===1?go:t===8?1848921:4863297;l(_*(71+3*(p%2)),177-29*p,22,25-p,31,44,p%2?a:y),o(_*72,186-29*p,45,17,5,6,y),l(_*(47-p*5),173-28*p,-64,40,28,23,a)}(g||t===6)&&(o(_*73,109,40,5,24,6,s,z),h(_*73,100,48,9,x))}if(g||t===6){for(let _=0;_<4;_++)l(0,192-_*28,-64,70-_*12,30,46-_*4,a);o(0,139,-85,58,14,11,s,z),h(0,141,-93,12,x)}if(t>=8)return EM(e,t===8,n,s);let u=t!==3?n:16770495;l(0,163,52,129,96,36,u,d,15),l(0,112,54,101,28,39,u,d),l(0,100,58,66,12,32,u,d);for(let _ of ht)if(o(_*32,159,71,41,21,8,xt),o(_*51,166,72,13,17,8,xt),o(_*39,165,76,16,3,3,5394788),o(_*48,178,71,33,6,5,s,z),o(_*29,174,71,23,6,6,s,z),t!==6&&t!==2&&t!==3)for(let p=0;p<4;p++)o(_*(44-6*p),143-p*5,75,9,6,5,s,z),o(_*(56-3*p),125+p*6,74,5,8,4,s,z);if(t!==2&&t!==6&&t!==1&&(l(0,145,75,18,31,20,u,d),o(0,131,86,20,7,10,s,z),o(0,115,75,26,6,7,t===5?xt:Pr),o(0,110,76,17,5,6,s,z)),t===0){for(let _ of ht){for(let p=0;p<6;p++){let y=(41+11*p)*_,M=211+Math.sin(p*.44)*(_<0?53:44);l(y,M,17-p*4,21,23,25,xt),o(y+8*_,M+6,28-p*4,15,14,9,i),o(y-6*_,M-9,27-p*4,14,12,7,1523021),l((29+p*9)*_,219+Math.sin(p*.41)*37,37,16,19,23,3156035),o((32+p*9)*_,227+Math.sin(p*.41)*37,52,9,9,7,p%2?i:Pr)}l(_*48,211,35,36,20,26,Pr,z),h(_*49,213,50,12,s);for(let p=0;p<3;p++)o(_*(23+12*p),207,65,8,6,9,dt,z)}for(let _ of ht)for(let p=0;p<4;p++)o(_*(22-3*p),200-p*5,73,8+p*2,7,6,Pr,z);o(0,182,74,20,8,6,go,z),h(0,214,68,8,x)}else if(t===1){for(let _=0;_<16;_++){let p=_*at/16,y=83*Math.cos(p),M=171+79*Math.sin(p),b=_%2?dt:go;l(y,M,11,38,38,117+_*.17,b,z),l(y,M,69,31,29,19,s,z),o(y+4,M-2,81,14,15,7,Pr),o(y+6,M+2,87,8,6,7,Ir,z)}for(let _ of ht)l(_*17,125,80,33,28,29,16039012,z),o(_*29,178,82,40,12,12,go,z),o(_*19,113,95,14,6,4,Pr);l(0,156,80,25,53,21,s,z),l(0,139,98,36,16,17,5976614),l(0,105,80,49,13,26,go,z)}else if(t===2){l(0,215,-3,194,19,159,r),l(0,222,-5,154,35,112,r),c([[-94,209],[0,193],[96,209],[0,253]],69,23,1516856);for(let _ of ht){v([_*95,209,84],[0,251,84],5,dt),c([[_*72,211],[_*106,228],[_*98,266],[_*57,225]],28,37,r);for(let p=0;p<5;p++){let y=-53-p*12,M=218+p*11;_<0&&o(y,M,-7,24,22,19,p%2?Yl:i)}o(_*54,142,73,10,19,5,dt,z)}h(0,223,87,13,s);for(let _=0;_<6;_++)l(0,150-_*8,76+_*14,51-7*_,34-_*3,30,n),o(0,167-_*9,86+_*14,7,5,16,s,z);o(0,99,154,10,14,14,Pr,z);for(let _ of ht)v([_*21,147,94],[_*6,111,155],2.3,dt)}else if(t===3){for(let _ of ht){let p=(y,M,b)=>c(y.map(([S,E])=>[_*S,E]),M,10,b,z);p([[4,151],[12,195],[99,233],[87,185],[49,157]],80,s),p([[11,155],[16,190],[91,224],[81,190],[44,164]],87,Yl),p([[10,150],[55,162],[84,143],[58,109],[23,115]],79,dt),p([[17,145],[54,157],[76,142],[55,115],[26,121]],85,1281932),p([[17,154],[30,170],[69,181],[55,158],[33,152]],94,xt);for(let y=0;y<3;y++){let M=56+y*11,b=201-y*9;h(_*M,b,96,5,Zl),h(_*(62-y*14),133,92,5,Ir)}v([_*6,175,90],[_*33,212,85],2,dt),h(_*33,212,87,6,dt)}h(0,158,98,12,dt)}else if(t===4){l(0,164,-27,176,148,115,i,0,24),l(0,235,-25,126,35,106,i);for(let p=0;p<5;p++){l(0,225-p*20,-61-p*8,113-p*19,27,50,r);for(let y of ht)l(y*(84-p),210-p*24,-7,16,13,79,p%2?r:2257268)}for(let p of ht)v([p*84,207,31],[p*76,111,31],3,dt);let _=(p,y)=>[y*Math.cos(p),159+y*Math.sin(p)];for(let p=0;p<20;p++){let y=at*p/20,M=(E,T,w)=>c([_(y-.14,63),_(y+.14,63),_(y+.09,83),_(y+.035,E)],T,10,w,z);M(p%2?106:118,66,11889707),M(p%2?99:111,74,s);let[b,S]=_(y,71);h(b,S,80,6,Ir)}for(let p=0;p<3;p++)h(0,188+12*p,77,8,dt)}else if(t===5){for(let _ of ht){for(let p=0;p<5;p++)l(_*(34+p*16),222+Math.sin(p*.78)*35,5,56-p*7,37-p*3,108-p*17,(_>0?p%2:!(p%2))?gi:Xl);v([_*99,226,15],[_*102,195,16],3,dt),e.drum(_*102,182,16,12,19,dt,10,9,z),o(_*102,184,18,27,5,25,Ir,z);for(let[p,y]of[[29,195],[52,136],[26,116]])c([[p*_-13,y],[p*_,y+18],[p*_+13,y],[p*_,y-18]],78,6,Xl)}l(0,216,15,54,61,104,2499648),h(0,195,79,14,dt),o(0,218,66,92,8,15,s,z)}else if(t===6){for(let _ of ht){for(let p=0;p<5;p++){let y=_*(29+12*p),M=185+10*p;c([[y-13,M-28],[y+13,M-28],[y+_*17,M+23]],70-p,13,p%2?Dr:n,z),v([y,M-16,78-p],[y+_*9,M+10,78-p],2,9280689)}for(let p=0;p<4;p++)for(let y=0;y<2;y++){let M=_*(22+14*p),b=142-y*20+p*2;c([[M-11,b],[M+11,b],[M,b-24]],82-p-y*2,12,y%2?Dr:n,z)}o(37*_,158,78,44,19,9,xt),o(59*_,166,76,16,17,9,xt),l(79*_,183,-9,23,104,88,a)}c([[-19,166],[19,166],[0,100]],91,26,10267322,z),c([[-7,158],[7,158],[0,112]],107,8,gi,z)}else{for(let _ of ht){for(let p=0;p<4;p++){let y=_*(19+p*13);o(y,188+Math.sin(p*1.1)*11,75,14,8,5,s,z),o(_*(19+p*9),107+p*3,74,10,6,4,dt,z)}v([_*12,140,80],[_*13,174,80],3,s),v([_*50,188,76],[_*59,153,75],3,s),h(_*11,179,77,8,dt)}for(let[_,p,y]of[[-61,213,34],[-78,173,19],[-34,234,19]]){for(let M=0;M<6;M++){let b=at*M/6;l(_+Math.cos(b)*y*.56,p+Math.sin(b)*y*.54,62+M,y,y*.84,y,M%2?sd:13382468)}l(_,p,89,y,y,21,7805234),h(_,p+2,104,y*.28,16738400)}h(0,192,83,12,sd)}})}function EM(e,t,i,r){let{b:n,step:a,panel:s,gem:o}=ua(e),l=(f,d,x=2.6)=>e.beam(f,d,x,r,5,z);function c(f,d){let x,v;f.forEach(([g,m,u,_],p)=>{let y=f[p-1]||f[p],M=f[p+1]||f[p],b=Math.atan2(M[1]-y[1],M[0]-y[0]),S=Math.sin(b)*_,E=Math.cos(b)*_,T=t?_:_*.45,w=[g,m,u+T],C=_?[[g-S,m+E,u],w,[g+S,m-E,u],[g,m,u-T]]:[w];x&&(e.loft(x,C,d,z),t||l(v,w,_?2.2:1.5)),x=C,v=w})}let h=t?15067629:16770743;a(0,165,54,132,98,37,i,z,14),a(0,116,59,96,35,37,h),a(0,100,59,69,13,32,h);for(let f of ht){let d=(x,v,g)=>s(x.map(([m,u])=>[f*m,u]),v,7,g,z);for(let x=0;x<3;x++){let v=f*(59-18*x),g=197+x*8;a(v,g,-55-x*8,46,39,45,t?1189965:Xl),n(v,g+8,-78-x*8,21,5,4,t?2442361:4793395)}if(l([f*64,172,-66],[0,141,-90],3),d([[4,146],[15,174],[67,186],[59,155],[33,143]],78,r),d([[10,150],[19,168],[60,178],[54,157],[31,148]],83,xt),d([[10,143],[54,144],[51,126],[27,108]],77,i),l([13*f,140,82],[31*f,110,82]),l([11*f,182,77],[58*f,199,70]),l([27*f,187,76],[43*f,202,76],2),l([44*f,202,76],[52*f,202,76],2),o(f*54,191,76,4,r),o(49*f,136,83,5,r),t){let x=(...v)=>c(v.map(([g,m,u,_])=>[g*f,m,u,_]),r);x([36,199,48,10],[58,226,45,10],[89,232,37,9],[108,245,28,7],[112,262,18,4],[106,271,13,0]),x([56,225,45,7],[47,244,47,5],[52,260,47,0]),x([81,229,39,8],[72,250,32,6],[82,271,22,0]),x([100,239,30,5],[95,255,26,0]),d([[51,195],[85,201],[93,220],[62,214]],49,r),d([[61,199],[81,205],[87,215],[67,210]],54,i),l([f*8,174,86],[f*18,137,96])}else{for(let x=0;x<3;x++){let v=140+x*23;c([[f*53,v,62,10],[f*76,v+6,51,13],[f*(91+x*4),v+26,36,0]],x===1?sd:i)}o(f*73,101,49,12,r),o(f*73,101,53,8,15214383)}}if(t)a(0,147,79,19,70,21,h,z),a(0,124,89,51,33,38,h,z),a(0,134,108,31,15,17,xt),n(-5,138,117,11,3,2,6648207),n(0,118,109,4,14,6,xt),n(0,111,108,38,4,6,xt),o(0,197,90,17,r),o(0,197,95,13,567551,Dr);else{c([[-9,193,55,9],[-27,222,54,22],[-58,244,38,20],[-93,246,20,11],[-115,229,4,0]],i),c([[12,196,59,13],[48,219,38,21],[72,246,27,12],[75,266,15,0]],14695208),c([[0,200,62,12],[11,231,52,24],[-2,256,34,15],[-41,270,19,0]],i);for(let f=0;f<3;f++)l([-34-14*f,225+9*f,60-f*9],[-52-14*f,218+8*f,46-f*8],1.9),l([7,218+13*f,70-8*f],[-11,228+12*f,59-8*f],1.9);e.loft([[-12,173,77],[12,173,77],[20,136,78],[-20,136,78]],[[0,124,109]],r,z),n(0,112,79,27,7,8,dt,z),o(0,197,81,20,r),o(0,197,88,14,16745493)}}var Ur={chief:[0,"深蓝制服、金肩章，银色的额发向一侧梳起。",2635610,1120300,5400718,2696503,16168322],officer:[1,"卷起衬衫袖口，黑背带之间垂着一枚金徽。",15590089,2828858,11836293,2169896,14525296],boss:[2,"金边墨镜、短须与敞开的酒红衬衫。",3679535,1775400,7222336,2958386,13865317],insider:[3,"齐耳黑发、金耳坠和一片绯红的高领。",2170673,1381670,4605013,1578280,16758670],double:[4,"一半金边墨镜，一半银色额发。",2564921,1250085,6501443,2892597,14389604]},e0=10362935,AM=13948638,CM=16771479,od=2703457;function t0(e,t){let[,,i,r,n,a,s]=Ur[t],{b:o,step:l,panel:c,gem:h,suit:f,hoop:d}=ua(e),x=t==="officer",v=t==="insider",g=t==="double",m=p=>t==="chief"||g&&p<0,u=p=>t==="boss"||g&&p>0,_=(p,y,M,b)=>e.beam(p,y,M,b,5,z);f({cloth:i,trim:n,lining:r,hand:s,accent:x?9859154:v?10188945:dt,shoes:xt});for(let p of ht){let y=p*65,M=m(p)?Ur.chief[4]:n,b=m(p)?od:i,S=x?i:m(p)?gi:u(p)?e0:7607595;if(o(p*13,50,41,26,65,16,S),c([[p*5,70],[p*18,48],[p*42,80],[p*9,94]],53,8,m(p)||x?gi:S),!x){o(p*30,23,42,36,91,11,b),c([[p*13,11],[p*47,57],[p*30,82],[p*9,49]],52,8,M),e.beam([p*13,11,57],[p*45,55,57],2,m(p)?Dr:v?7168628:10309972,4);for(let E=0;E<2;E++)o(p*21,5-E*16,50,6,6,5,m(p)?dt:7890544,z)}if(m(p)){l(y,73,0,41,12,52,od);for(let E=0;E<3;E++)o(p*(49+10*E),79,4,5,5,47,dt,z);o(p*33,34,52,23,6,5,7637406),(p>0||g)&&(c([[p*21,53],[p*41,53],[p*39,39],[p*30,32],[p*22,39]],59,6,dt,z),h(p*31,45,64,6,CM)),o(p*29,-6,49,54,14,11,xt),o(p*4,-6,56,11,12,7,dt,z),o(p*6,36,51,12,67,4,xt);for(let E=0;E<2;E++)o(p*36,26,-35,4,82,6,od)}u(p)&&(o(p*16,57,56,9,41,6,12399696),c([[0,47],[p*12,75],[p*10,85],[0,88]],59,6,s),p===1&&c([[21,32],[30,42],[44,34]],58,5,e0),o(p*28,31,-35,28,78,8,4793137)),x&&(o(p*35,32,48,13,108,9,2565169),o(p*34,13,54,16,10,4,8480333,z),o(p*35,12,56,10,4,4,xt),o(p*33,30,-37,16,102,7,3746105),e.beam([p*42,74,-41],[0,6,-47],6,3221553,4),_([p*30,81,56],[0,21,66],2.2,xt),e.joint(p<0?2:3,y,66,0,()=>{l(y,22,0,41,16,55,15919313),l(y,1,1,37,30,51,s),l(y,-14,1,34,15,41,s)})),v&&(l(p*60,65,-4,51,24,66,us),e.beam([p*39,70,58],[p*52,75,33],3.4,9785426),o(p*33,30,-35,6,92,9,us),e.beam([p*46,56,-40],[0,11,-43],3,5518664))}x&&(o(0,46,50,15,61,9,2565684),o(0,71,56,22,17,12,2696755),l(0,13,66,28,36,8,xt),h(0,15,73,13,dt,gi),l(0,-7,0,105,15,102,xt),o(0,-7,59,23,17,7,11176025,z)),v&&(l(0,80,0,99,23,82,8919090),e.beam([-36,58,62],[14,-15,60],2,8816796,4,z)),e.joint(1,0,97,0,()=>{l(0,153,3,139,117,113,s,0,12),l(0,102,15,103,19,85,s),l(0,190,-5,150,56,128,a),l(0,222,-14,119,28,96,a),l(0,143,-47,142,88,44,a);for(let p of ht){let y=p*69,M=m(p)&&g?Ur.chief[6]:s;if(g&&o(p*31,147,57,62,89,10,M),o(y,143,5,18,26,31,M),o(y,142,22,13,12,8,12746860),o(p*63,174,28,24,46,66,a),o(p*55,169,56,14,27,19,a),o(p*29,145,65,21,23,6,xt),o(p*30,141,68,13,10,5,x?3363419:6304066),o(p*25,149,71,7,7,4,gi,Je),o(p*28,164,65,29,5,6,a),o(p*41,128,65,12,5,5,14846056),o(p*6,114,65,12,5,6,m(p)||v?10559802:8536884),(m(p)||v)&&(o(p*40,149,69,10,6,5,a),o(p*42,152,70,7,5,4,a),o(y,127,24,12,10,8,dt,z),h(y,116,29,7,dt)),m(p)&&(l(y,169,-8,25,85,87,3157056),o(p*64,167,44,13,52,18,8749972),o(p*55,174,55,12,32,22,AM),p<0))for(let b=0;b<6;b++){let S=-60+b*12;o(S,182+Math.sin(.4*b)*31,66,14,26,19,10920364),o(S,174+Math.sin(.4*b)*32,74,14,11,11,16314076),o(S,196+Math.sin(.4*b)*28,49,15,16,37,13618385)}if(u(p)){l(p*63,178,0,27,41,111,7762051),o(p*55,174,56,14,26,14,12235690),o(p*29,151,80,55,34,16,857123),o(p*29,147,88,47,24,5,3153199,Zt),o(p*29,167,87,57,4,5,dt,z),o(p*27,133,87,44,3,4,dt,z),o(p*57,151,87,4,31,4,12287825,z),o(p*68,152,46,7,7,81,dt,z);for(let b=0;b<3;b++)o(p*(40-b*6),155-b*3,92,7,4,4,11043965);for(let b=0;b<4;b++)o(p*(30-b*7),106-b*3,61,12,12,15,a);o(p*14,119,67,27,8,7,a),o(p*22,115,67,12,7,7,a),o(p*12,191,57,46,27,21,a),o(p*9,144,68,19,7,8,xt)}v&&(l(p*70,148,0,26,111,129,a),o(p*65,106,13,36,24,112,a),o(p*60,151,63,21,81,18,a),o(p*52,125,68,8,41,11,4665412),o(p*77,162,54,7,94,26,p<0?12071241:3420227),d(p*60,121,78,9,2,dt,9))}if((t==="chief"||g)&&(l(-19,168,-72,80,73,53,a),l(-19,168,-99,62,51,16,4405063),o(-19,165,-106,70,6,9,dt,z),l(-13,227,-1,81,27,106,a),h(-16,165,-114,10,Dr)),t==="boss"||g){let p=g?0:-2;for(let y=p;y<3;y++)l(y*23,216-y*4,21,31,28,82,a),o(y*23,206-y*4,64,26,8,9,5914181);if(o(0,154,86,18,5,8,dt,z),g)for(let y=0;y<5;y++)o(0,116+y*24,94,4,11,5,dt,z)}if(x){for(let p=0;p<7;p++){let y=-62+p*20,M=204+14*Math.sin(p*.96);l(y,M,39,27,63,62,a),o(y+4,M-23,70+p*.2,21,28,10,2828601),o(y-6,M+21,65,20,7,13,us),o(y,M-39,68,9,15,7,a)}l(-13,233,14,91,26,97,a),l(-29,244,28,61,21,69,2893104),o(39,195,63,28,6,7,6505290);for(let p of ht)for(let y=0;y<3;y++)l(p*(69+y*3),202-y*21,-8-y*10,21,25,75,a)}if(v){l(0,151,-48,164,114,63,a),l(0,99,-51,168,27,60,a),o(0,192,60,115,42,18,a);for(let p=0;p<6;p++)o(-49+p*19,176+Math.sin(p*1.6)*6,67,17,26,12,a);o(-39,199,69,10,30,9,9318472),o(-16,206,67,31,6,8,6175049),o(0,115,67,24,7,5,12262460),o(-78,162,-27,14,86,86,5709880)}})}function cd(e,t,i=0){if(e==="cipher")return Object.hasOwn(Ur,t.roleKey)?t.roleKey:void 0;if(e==="avalon")return ql[t.role]?.key}var Kl=[...ad.map((e,t)=>"guest"+t),...Object.keys(sr),...Object.keys(Ur),...ha.map((e,t)=>"mask"+t)],RM=new Set(Kl),ld=new Map;function Jl(e){if(!RM.has(e))return null;if(!ld.has(e)){let t=cs(e,i=>{sr[e]?Ym(i,e):e.startsWith("guest")?Jm(i,Number(e.slice(5))):e.startsWith("mask")?Qm(i,Number(e.slice(4))):t0(i,e)});ld.set(e,t)}return ld.get(e)}function i0(e){return sr[e]?[.29,.102]:e==="mask2"?[-.65,.12]:e==="mask3"||e==="mask4"?[-.16,.09]:e==="mask8"||e==="mask9"?[-.31,.11]:e==="guest5"?[-.54,.12]:e==="double"?[.08,.14]:e==="chief"||e==="insider"?[.21,.12]:[.29,.145]}var _r=["赤狐","墨猫","雪鸮","灰狼","白兔","夜鸦","棕熊","浣熊","白虎","雄狮"],r0=["新月","金狮","长喙","翠蝶","曜日","丑角","银鸮","蔷薇","霜鹿","朱羽"],or=[..._r,...r0],vo=e=>Number.isInteger(e)&&e>=0&&e<or.length;function ci(e){let t=vo(e)?e:0,i=t>=_r.length,r=i?t-_r.length:t,n=i&&r>=8,a=n?r-8:r,s=n?2:i?4:5;return{i:t,masked:i,duo:n,index:r,name:or[t],model:(i?"mask":"guest")+r,chapter:i?2:0,x:a%s*100,y:Math.floor(a/s)*(i?133.333333:100),photo:n?"cast-venice-duo.webp":i?"cast-venice.jpg":"guests.jpg"}}function hs(e,t){return!Number.isInteger(t)||t<0?-1:e===0&&t<_r.length?t:e===2&&t<r0.length?_r.length+t:-1}var Bt=Math.PI,Ct=2*Bt,wt=(e=0,t=0,i=0)=>new Z(e,t,i),Ti=(e,t=0,i=1)=>Math.min(i,Math.max(t,e)),Rt=(e,t,i)=>e+(t-e)*i;function Ye(e){return e=Ti(e),e*e*(3-2*e)}function ii(e){let t=e;return()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296)}function Nt(e,t){return new ke(e).multiplyScalar(t)}var n0=new co,LM=new Im(1,0),ud=new Map,a0=wt(0,1,0);function s0(e,t){return ud.has(e)||ud.set(e,t()),ud.get(e)}var o0=new kt,xo=wt(),IM=wt(),Ql=new vr,zn=new ke,PM=new Cr,_o=new ho({vertexColors:!0,flatShading:!0,side:Xt});_o.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vPatina;
`+e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vPatina=position;`),e.fragmentShader=`varying vec3 vPatina;
`+e.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    vec3 cells=floor(vPatina*12.0);
    float grain=fract(52.982*fract(dot(cells,vec3(.06711056,.00583715,.0281994))));
    vec3 grainCoarse=floor(vPatina*3.);
    float mottle=fract(50.12*fract(dot(grainCoarse,vec3(.01236,.074821,.036746))));
    diffuseColor.rgb*=.93+grain*.082+mottle*.066;
  `)};var l0=new ln({vertexColors:!0,side:Xt});function _t(e){let t=[[],[]],i=[[],[]];function r(d,x,v,g,m,u,_){t[d].push(x,v,g),i[d].push(m,u,_)}function n(d,x,v,g,m,u,_,p,y=0,M=!1){let b=+!!M,S=d.attributes.position,E=d.index,T=E?E.count:S.count;typeof y=="number"?Ql.setFromAxisAngle(a0,y):y?.isQuaternion?Ql.copy(y):Ql.setFromEuler(PM.set(...y)),o0.compose(xo.set(x,v,g),Ql,IM.set(m,u,_)),zn.set(p);for(let w=0;w<T;w++)xo.fromBufferAttribute(S,E?E.getX(w):w).applyMatrix4(o0),r(b,xo.x,xo.y,xo.z,zn.r,zn.g,zn.b)}function a(d,x,v=!1){zn.set(x);for(let g=2;g<d.length;g++)for(let m of[d[0],d[g-1],d[g]])r(+v,...m,zn.r,zn.g,zn.b)}function s(d,x,v,g,m,u,_,p=0,y=!1){n(n0,d,x+m*.5,v,g,m,u,_,p,y)}function o(d,x,v,g,m,u,_=12,p=g,y=!1,M=0){let b=p/g,S=s0("d"+_+"_"+b,()=>new la(b,1,1,_));n(S,d,x+m/2,v,g,m,g,u,M,y)}function l(d,x,v,g,m,u,_,p=0){n(LM,d,x,v,g,m,u,_,[.13+Math.sin(p*2)*.32,p,.14])}function c(d,x,v,g,m=!1,u=!1){let _=wt(...d),p=wt(...x),y=p.clone().sub(_),M=y.length();if(M<1e-4)return;let b=_.lerp(p,.5),S=new vr().setFromUnitVectors(a0,y.normalize()),E=u?n0:s0("beam",()=>new la(1,1,1,6));n(E,b.x,b.y,b.z,v,M,v,g,S,m)}function h(d,x,v,g,m,u,_,p,y,M=0){let b=Math.sin(M),S=Math.cos(M);function E(C,R,A){return[[-C,-R],[C,-R],[C,R],[-C,R]].map(([L,I])=>[d+.5*(L*S+I*b),A,v+.5*(I*S-L*b)])}let T=E(g,u,x),w=E(_,p,x+m);for(let C=0;C<4;C++){let R=(C+1)%4;a([T[R],T[C],w[C],w[R]],y)}a(w.slice().reverse(),y)}function f(d=!0){for(let x=0;x<2;x++){if(!t[x].length)continue;let v=new ti;v.setAttribute("position",new Ht(t[x],3)),v.setAttribute("color",new Ht(i[x],3)),v.computeVertexNormals();let g=new Pt(v,x?l0:_o);g.castShadow=d&&x===0,g.receiveShadow=x===0,e.add(g),t[x].length=i[x].length=0}}return{block:s,drum:o,beam:c,roof:h,stone:l,tri:a,geom:n,flush:f}}function nt(e,t=0,i=0,r=0){let n=new Ya;return e.add(n),n.position.set(t,i,r),n}var hd=new Map;function ec(e,t,i=1,r=!1){let n=ci(t).model,a=nt(e),s=nt(a),o=.00558;if(!hd.has(n)){let d=Array.from({length:6},()=>({p:[],colors:[],origin:null}));for(let x of Jl(n).faces){if(x.center[1]<-78)continue;let v=x.bone?.[3]||(x.center[1]<-36?x.center[0]<0?4:5:0),g=d[v];g.origin||(g.origin=x.bone?.slice(0,3)||(v>=4?[v===4?-23:23,-27,0]:[0,0,0]));let m=new ke().setRGB(...x.rgb.map(u=>u/255),li).multiplyScalar(1.2);for(let u=2;u<x.vertices.length;u++)for(let _ of[x.vertices[0],x.vertices[u-1],x.vertices[u]])g.p.push(..._.map((p,y)=>(p-g.origin[y])*o)),g.colors.push(m.r,m.g,m.b)}hd.set(n,d.map(x=>{let v=new ti;return v.setAttribute("position",new Ht(x.p,3)),v.setAttribute("color",new Ht(x.colors,3)),v.computeVertexNormals(),v.userData.player=!0,{g:v,origin:(x.origin||[0,0,0]).map(g=>g*o)}}))}let l=_o.clone(),c={value:1},h={value:r?1:0};l.onBeforeCompile=d=>{_o.onBeforeCompile(d),d.uniforms.matte=c,d.uniforms.harbourRim=h,d.fragmentShader=`uniform float harbourRim;
`+d.fragmentShader.replace("#include <opaque_fragment>",`
      float edge=pow(1.-clamp(abs(normal.z),0.,1.),2.);
      float shade=1.-smoothstep(.06,.48,dot(outgoingLight,vec3(.26,.64,.10)));
      outgoingLight+=harbourRim*shade*vec3(.019,.047,.094)*(.15+edge*1.18);
      #include <opaque_fragment>`),d.fragmentShader=`uniform float matte;
`+d.fragmentShader.replace("#include <dithering_fragment>",`
      if(matte<.999&&fract(52.982*fract(dot(floor(gl_FragCoord.xy),vec2(.06711056,.00583715))))>matte)discard;
      #include <dithering_fragment>`)};let f=hd.get(n).map(({g:d,origin:x})=>{let v=new Pt(d,l);return v.position.set(...x),v.position.y+=.432,v.castShadow=v.receiveShadow=!0,s.add(v),v});return a.scale.setScalar(i),l.userData.matte=c,{root:a,body:s,fade:d=>{c.value=d},head:f[1],left:f[2],right:f[3],footA:f[4],footB:f[5]}}function fd(e=!1){let t=new Uint8Array(65536),i=e?[[0,1],[.48,.84],[.86,.26],[1,0]]:[[0,1],[.13,.76],[.38,.21],[.74,.043],[1,0]];for(let n=0;n<128;n++)for(let a=0;a<128;a++){let s=Math.min(1,Math.hypot(a-63.5,n-63.5)/64),o=(a+128*n)*4,l=Math.max(1,i.findIndex(f=>f[0]>=s)),c=i[l-1],h=i[l];t[o]=t[o+1]=t[o+2]=255,t[o+3]=Math.round(255*Rt(c[1],h[1],(s-c[0])/(h[0]-c[0])))}let r=new Am(t,128,128);return r.magFilter=r.minFilter=ar,r.needsUpdate=!0,r}var ds,dd,c0=new Rr;function $t(e,t,i,r,n,a,s=.6){ds||(ds=fd());let o=new Em(new Yh({map:ds,color:a,transparent:!0,blending:Gi,depthWrite:!1,opacity:s,fog:!1}));return o.position.set(t,i,r),o.scale.set(n,n,1),e.add(o),o}function ri(e,t,i,r,n,a,s,o=.54,l=!1){ds||(ds=fd()),dd||(dd=fd(!0));let c=new ln({map:l?dd:ds,color:s,transparent:!0,blending:l?Pn:Gi,depthWrite:!1,opacity:o}),h=new Pt(c0,c);return h.rotation.x=-Bt/2,h.scale.set(n,a,1),h.position.set(t,i,r),e.add(h),h}function On(e,t,i,r,n,a=.6,s=16761968,o=!0,l=!1){let c=a;o&&(t.drum(i,r,n,.18*c,.18*c,3747640,6,.13*c),t.drum(i,r+.16*c,n,.064*c,1.16*c,4665913,6),r+=c*1.27),t.block(i,r,n,c*.3,.09*c,c*.3,4992032),t.block(i,r+.09*c,n,c*.22,.36*c,c*.22,s,0,!0);for(let f of[-1,1])t.block(i+.12*c*f,r+.04*c,n+.09*c,.025*c,.41*c,.03*c,6829354);return t.roof(i,r+.45*c,n,.39*c,.18*c,.39*c,.09*c,.09*c,11037490),t.drum(i,r+.59*c,n,.031*c,.09*c,16760158,6),$t(e,i,r+(l?.27:.24)*c,n+(l?0:.14*c),2.3*c,s,.84)}function fs(e,t,i,r,n=-.63,a=-11,s=!1,o=!1){let l=o,c=l?125:70,h=new Rr(110,c,8,14);h.rotateX(-Bt*.5);let f={time:{value:0},storm:{value:s?1:0},deep:{value:l?1:0},poolMoon:{value:new At},flash:{value:0},dark:{value:new ke(t)},foam:{value:new ke(i)},spec:{value:new ke(r)}},d=new ei({transparent:!0,depthWrite:!0,uniforms:f,vertexShader:`
    varying vec3 pt;
    void main(){pt=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pt,1.);}
  `,fragmentShader:`
    varying vec3 pt;uniform float time,storm,flash,deep;uniform vec3 dark,foam,spec;
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    ${Wm}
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
  `}),x=new Pt(h,d);return x.position.set(0,n,l?-4.2:a+35),x.renderOrder=-1,e.add(x),(v,g=0,m=null)=>{f.time.value=v,f.flash.value=g;let u=l&&m?$m(m.eye,m.w,m.h,m.header,n,m.shot):null;f.poolMoon.value.set(u?.x||0,u?.z||0,u?.r||1,u?.energy||0)}}function yo(e,t,i,r,n,a=.9,s=.42,o=1){let l=new Rr(a,s,9,3);l.translate(a*.5,-s*.5,0);let c=new Pt(l,new ho({color:n,side:Xt}));e.add(c),c.position.set(t,i,r),c.scale.x=o;let h=l.attributes.position,f=h.array.slice();return d=>{for(let x=0;x<h.count;x++){let v=f[x*3],g=v/a;h.setY(x,f[x*3+1]+g*.063*Math.sin(4*g+d*1.85)),h.setZ(x,.128*g*Math.cos(6*g+d*2.32+v+r))}h.needsUpdate=!0}}function ps(e,t,i,r,n,a,s,o,l=15){for(let c=0;c<l;c++){let h=c*Bt/l,f=(c+1)*Bt/l,d=(m,u,_)=>[t+Math.cos(m)*u,i+Math.sin(m)*u,r+_*s/2],x=d(f,n+a,1),v=d(h,n+a,1),g=Nt(o,.84+c*17%5*.047);e.tri([d(h,n,1),v,x,d(f,n,1)],g),e.tri([d(h,n,-1),d(h,n,1),d(f,n,1),d(f,n,-1)],g),e.tri([v,d(h,n+a,-1),d(f,n+a,-1),x],g)}}function ms(e){e.traverse(t=>{!t.isMesh&&!t.isSprite&&!t.isLineSegments||(!t.isSprite&&t.geometry!==c0&&!t.geometry.userData.player&&t.geometry.dispose(),t.material!==_o&&t.material!==l0&&t.material.dispose())}),e.removeFromParent()}function pd(){let e=null;return function(i,r,n,a,s,o){if(r&&n){(!e||e.target!==n||e.exit!=null)&&(e={target:n,start:i,power:0});let l=i-e.start,c=s?1.92:3.03,h=s?.11:.34,f=a?1:Ye((l-h)/.47),d=a?1:Ye((l-h*.45)/.38)*(1-Ye((l-c)/.73));e.power=d,e.front=f,e.height=o}else e&&(e.exit==null&&(e.exit=i,e.strength=e.power),e.power=e.strength*(1-Ye((i-e.exit)/.31)),e.power<.001&&(e=null));return!e||e.power<=0?null:{point:e.target,power:e.power,front:e.front,fixed:s,height:e.height}}}var u0=`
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
`;function DM(e,t,i,r){let n=t.point.clone().project(e),a=t.point.clone().add(wt(0,t.height||2.15,0)).project(e),s=(n.x+1)*i/2,o=(1-n.y)*r/2,l=(a.x-n.x)*i*.5,c=Math.max(8,(a.y-n.y)*r*.5),h=Math.max(6,c*.54),f=t.fixed?Math.max(0,o-h*3.8):0,d=f+(o-f)*t.front;return{x:s,y:o,r:h,origin:f,height:d,topX:s+l*(o-f)/c,frontX:s+l*(o-d)/c,midX:s+l*.5,midY:o-c*.5}}function h0(e,t,i,r,n){if(!i?.power)return;let{x:a,y:s,r:o,origin:l,height:c,topX:h,frontX:f,midX:d,midY:x}=DM(t,i,r,n),v=i.power;e.save(),e.setTransform(1,0,0,1,0,0),e.scale(1,1.22);let g=e.createRadialGradient(d,x/1.22,o*.31,d,x/1.22,o*1.43);g.addColorStop(0,"rgba(20,22,37,0)"),g.addColorStop(.5,"rgba(20,22,37,.09)"),g.addColorStop(1,"rgba(3,8,24,.69)"),e.globalAlpha=v,e.fillStyle=g,e.fillRect(0,0,r,n/1.22),e.setTransform(1,0,0,1,0,0);let m=e.createLinearGradient(0,l,0,Math.max(l+1,c));m.addColorStop(0,i.fixed?"rgba(255,242,201,0)":"rgba(255,242,201,.43)"),i.fixed&&m.addColorStop(.42,"rgba(255,242,201,.17)"),m.addColorStop(1,"rgba(255,224,159,.024)"),e.globalAlpha=v,e.fillStyle=m,e.beginPath();let u=(.17+.73*i.front)*o;e.moveTo(h-.17*o,l),e.lineTo(h+.17*o,l),e.lineTo(f+u,c),e.lineTo(f-u,c),e.closePath(),e.fill(),e.globalAlpha=v*(i.fixed?1:i.front),e.beginPath(),e.ellipse(a,s,o,.31*o,0,0,2*Math.PI),e.fillStyle="rgba(255,221,142,.31)",e.fill(),e.restore()}function d0(e){let t=new zl(2,2,an),i=new sn(2,2,{depthTexture:t,depthBuffer:!0});i.texture.colorSpace=li;let r=new as,n=new Nn(-1,1,1,-1,0,1),a={shaft:{value:new At},worldFromClip:{value:new kt},fixedSpot:{value:0},groundY:{value:0},depthTerms:{value:new At},tex:{value:i.texture},depth:{value:t},metre:{value:new ct(.05,.05)},flash:{value:0},shade:{value:0},phase:{value:0},focusAmount:{value:0},sun:{value:new ct(.78,.9)}},s=new ei({depthWrite:!1,depthTest:!1,uniforms:a,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform sampler2D tex,depth;uniform vec4 depthTerms;varying vec2 v;uniform vec2 metre,sun;uniform float shade,phase,focusAmount,flash;
    ${u0}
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
    }`}),o=new Pt(new Rr(2,2),s);o.frustumCulled=!1,r.add(o);function l(c,h,f,d,x,v,g=0){a.flash.value=g,a.focusAmount.value=v||0,x?(a.fixedSpot.value=x.fixed?1:0,a.groundY.value=x.point.y,a.worldFromClip.value.multiplyMatrices(h.matrixWorld,h.projectionMatrixInverse),a.shaft.value.set(x.point.x,x.point.z,x.power,x.front)):a.shaft.value.set(0,0,0,0);let m=e.domElement;(m.width!==i.width||m.height!==i.height)&&i.setSize(m.width,m.height);let u=h.projectionMatrix.elements;a.depthTerms.value.set(u[10],u[14],u[11],u[15]),a.metre.value.set(h.zoom/(h.right-h.left),h.zoom/(h.top-h.bottom)),a.shade.value=f,a.phase.value=d,a.sun.value.set(f===0?.26:.65,.86),e.setRenderTarget(i),e.render(c,h),e.setRenderTarget(null),e.render(r,n)}return l.dispose=()=>{i.dispose(),s.dispose(),o.geometry.dispose()},l}var bo=e=>Math.max(0,Math.min(1,e)),md=Uint8Array.from({length:1025},(e,t)=>Math.round(255*Math.pow(t/1024,1/2.23)));function gd(e,t,i){return 255<<24|md[Math.floor(1024*bo(i))]<<16|md[Math.floor(1024*bo(t))]<<8|md[Math.floor(1024*bo(e))]}var UM=[["#232542","#ce8a74","#234655"],["#071d36","#24696e","#052e42"],["#050b1c","#15304f","#193955"]];function f0(e){let t=e.getContext("2d",{alpha:!1,willReadFrequently:!0}),i,r,n,a,s,o,l,c,h,f=new kt,d=new kt,x=new uo,v=new ut,g=new Z,m=new Z,u=new Z,_=1,p,y,M={domElement:e,shadowMap:{},setClearColor(){},setPixelRatio(I){_=I},setSize(I,P){let F=Math.min(_,847/Math.max(I,P),Math.sqrt(34e4/(I*P)));i=Math.max(1,Math.round(I*F)),r=Math.max(1,Math.round(P*F)),e.width!==i&&(e.width=i),e.height!==r&&(e.height=r),n=new Float32Array(i*r),o=new Uint8Array(i*r),p=null}},b=new Float32Array(9);function S(I,P,F){let k=I[0],O=I[1],V=I[3],$=I[4],Y=I[6],he=I[7],le=Math.max(0,Math.ceil(Math.min(k,V,Y))),X=Math.min(i-1,Math.floor(Math.max(k,V,Y))),ie=Math.max(0,Math.ceil(Math.min(O,$,he))),re=Math.min(r-1,Math.floor(Math.max(O,$,he)));if(le>X||ie>re)return;let fe=V-k,K=$-O,ee=Y-k,oe=he-O,N=fe*oe-K*ee;if(Math.abs(N)<.005)return;let me=oe/N,Ae=-ee/N,Fe=-K/N,ye=fe/N,rt=I[2],Re=I[5]-rt,Pe=I[8]-rt;for(let gt=ie;gt<=re;gt++){let De=(le-k)*me+(gt-O)*Ae,Mt=(le-k)*Fe+(gt-O)*ye,H=gt*i+le;for(let U=le;U<=X;U++,De+=me,Mt+=Fe,H++){if(De<-2e-4||Mt<-2e-4||De+Mt>1.0002)continue;let Q=rt+De*Re+Mt*Pe;Q>n[H]||Q<-1||(n[H]=Q,a[H]=P,o[H]=F)}}}function E(I,P){let F=I.material,k=I.geometry,O=F.uniforms;if(!F.visible||F.opacity===0||I.isSprite||O?.slope||O?.power||F.map||I.frustumCulled&&!x.intersectsObject(I))return;let V=O?.foam;V&&(l=O?.poolMoon?.value,c=O.solar?.value);let $=k.attributes.position.array,Y=k.attributes.normal?.array,he=k.attributes.color?.array;if(!he&&!V)return;let le=v.getNormalMatrix(I.matrixWorld).elements,X=d.multiplyMatrices(f,I.matrixWorld).elements,ie=k.index?.array,re=Math.min(k.drawRange.count,ie?ie.length:$.length/3),fe=F.isMeshBasicMaterial;for(let K=0;K<re;K+=3){let ee=ie?ie[K]*3:K*3,oe=!0;for(let gt=0;gt<3;gt++){let De=ie?ie[K+gt]*3:ee+gt*3,Mt=$[De],H=$[De+1],U=$[De+2],Q=Mt*X[3]+H*X[7]+U*X[11]+X[15];if(Q<.015){oe=!1;break}b[gt*3]=(1+(X[0]*Mt+X[4]*H+X[8]*U+X[12])/Q)*i*.5,b[gt*3+1]=(1-(X[1]*Mt+X[5]*H+X[9]*U+X[13])/Q)*r*.5,b[gt*3+2]=(X[2]*Mt+X[6]*H+X[10]*U+X[14])/Q}if(!oe)continue;if(V){S(b,P===0?4285026585:P===1?4283646227:4282855964,1);continue}if(b[0]<0&&b[3]<0&&b[6]<0||b[0]>i&&b[3]>i&&b[6]>i)continue;let N=Y[ee],me=Y[ee+1],Ae=Y[ee+2],Fe=N*le[0]+me*le[3]+Ae*le[6],ye=N*le[1]+me*le[4]+Ae*le[7],rt=N*le[2]+me*le[5]+Ae*le[8],Re=h,Pe=fe?1:.485+.49*Math.max(0,(Re?Re.x*Fe+Re.y*ye+Re.z*rt:-.55*Fe+.77*ye+.31*rt)/Math.max(1e-4,Math.hypot(Fe,ye,rt)));S(b,gd(he[ee]*Pe+.01,he[ee+1]*Pe+.012,he[ee+2]*Pe+.026),0)}}function T(I,P){if(!I.isSprite&&!I.material?.map||(I.getWorldPosition(u),m.copy(u).project(P),Math.abs(m.x)>1.05||Math.abs(m.y)>1.05||m.z>1||m.z<-1))return;let F=(m.x+1)*i/2,k=(1-m.y)*r/2,O=I.material.opacity;if(O<.016||I.isSprite&&m.z>n[Math.floor(k)*i+Math.floor(F)]+.009)return;let V=u.clone().add(g).project(P),Y=Math.hypot(V.x-m.x,(V.y-m.y)*r/i)*i*.5*I.scale.x*.5;if(Y<.3||Y>i)return;let he=I.material.blending===Gi,le="#"+I.material.color.getHexString();t.save(),t.translate(F,k);let X=I.userData.deckClip;if(X){let re=m.set(1,0,0).applyMatrix4(I.matrixWorld).project(P),fe=(re.x+1)*i/2-F,K=(1-re.y)*r/2-k,ee=m.set(0,1,0).applyMatrix4(I.matrixWorld).project(P),oe=(ee.x+1)*i/2-F,N=(1-ee.y)*r/2-k;if(Math.abs(fe*N-K*oe)<.1){t.restore();return}t.transform(fe/(2*Y),K/(2*Y),oe/(2*Y),N/(2*Y),0,0),t.beginPath(),t.rect(X.left*2*Y,X.low*2*Y,(X.right-X.left)*2*Y,(X.high-X.low)*2*Y),t.clip()}else t.scale(1,I.isSprite?1:.54);t.globalCompositeOperation=he?"lighter":"multiply",t.globalAlpha=bo(O*(he?.38:.72));let ie=t.createRadialGradient(0,0,0,0,0,Y);ie.addColorStop(0,le),ie.addColorStop(.34,le+"55"),ie.addColorStop(1,le+"00"),t.fillStyle=ie,t.fillRect(-Y,-Y,Y*2,Y*2),t.restore()}function w(I,P,F=!1){let k=(fe,K)=>{let ee=m.set(fe,-.54,K).applyMatrix4(f);return{x:(ee.x+1)*i/2,y:(1-ee.y)*r/2}};if(!P||P.w<.03)return;let O=k(P.x,P.y),V=k(P.x+P.z,P.y),$=k(P.x,P.y+P.z/.81),Y=V.x-O.x,he=V.y-O.y,le=$.x-O.x,X=$.y-O.y,ie=Y*X-he*le;if(Math.abs(ie)<1)return;let re=Math.ceil(Math.max(Math.hypot(Y,he),Math.hypot(le,X))*1.5);for(let fe=Math.max(0,Math.floor(O.y-re));fe<Math.min(r,O.y+re);fe++){let K=.093*Math.sin(fe*.65+1.65*I);for(let ee=Math.max(0,Math.floor(O.x-re));ee<Math.min(i,O.x+re);ee++){let oe=fe*i+ee;if(!o[oe])continue;let N=ee-O.x,me=fe-O.y,Ae=(N*X-me*le)/ie+K,Fe=(me*Y-N*he)/ie;if(Ae*Ae+Fe*Fe<1){let ye=(.59+.32*Math.sin(fe*1.75+I))*P.w;a[oe]=F?gd(ye,ye*.92,ye*.72):gd(ye*(.37+K-Fe*.092),ye*(.62+.81*K),ye*(.57+.53*K))}}}}function C(I){if(!I.isLineSegments||!I.material.opacity)return;let P=I.geometry.attributes.position,F=d.multiplyMatrices(f,I.matrixWorld).elements,k=P.count<200;t.save(),t.globalAlpha=I.material.opacity*(k?.86:.41),t.strokeStyle=k?"#deebff":"#85aadb",t.lineWidth=k?1.42:.84,t.beginPath();for(let O=0;O<P.count;O+=k?2:4){let V=$=>{let Y=P.getX($),he=P.getY($),le=P.getZ($),X=Y*F[3]+he*F[7]+le*F[11]+F[15];if(X<=0)return!1;let ie=(1+(F[0]*Y+F[4]*he+F[8]*le+F[12])/X)*i*.5,re=(1-(F[1]*Y+F[5]*he+F[9]*le+F[13])/X)*r*.5;if($===O){if(ie<0||re<0||ie>=i||re>=r||(Y*F[2]+he*F[6]+le*F[10]+F[14])/X>n[Math.floor(re)*i+Math.floor(ie)])return!1;t.moveTo(ie,re)}else t.lineTo(ie,re);return!0};V(O)&&V(O+1)}t.stroke(),t.restore()}function R(I){let P=I.material?.uniforms,F=I.geometry?.parameters;if(!I.isMesh||!P?.power||!F?.radiusBottom||P.power.value<.015)return;let k=(fe,K)=>{let ee=m.set(0,fe,0).applyMatrix4(I.matrixWorld),oe=ee.clone().applyMatrix4(f),N=ee.addScaledVector(g,K).applyMatrix4(f);return{x:(1+oe.x)*i*.5,y:(1-oe.y)*r*.5,r:Math.max(1,Math.abs(N.x-oe.x)*i*.5)}},O=k(.5,F.radiusTop),V=k(-.5,F.radiusBottom),$=V.x-O.x,Y=V.y-O.y,he=Math.hypot($,Y);if(he<2)return;let le=-Y/he,X=$/he,ie=F.radiusBottom<1?"156,211,255":"255,211,136",re=t.createLinearGradient(O.x,O.y,V.x,V.y);re.addColorStop(0,"rgba("+ie+",.82)"),re.addColorStop(.84,"rgba("+ie+",.24)"),re.addColorStop(1,"rgba("+ie+",.08)"),t.save(),t.globalAlpha=bo(P.power.value),t.globalCompositeOperation="lighter",t.fillStyle=re,t.beginPath(),t.moveTo(O.x+le*O.r,O.y+X*O.r),t.lineTo(V.x+le*V.r,V.y+X*V.r),t.lineTo(V.x-le*V.r,V.y-X*V.r),t.lineTo(O.x-le*O.r,O.y-X*O.r),t.closePath(),t.fill(),t.restore()}function A(I,P,F,k,O,V,$=0){if(!p||y!==F){let Y=t.createLinearGradient(0,0,0,r);UM[F].forEach((he,le)=>Y.addColorStop(le*.445,he)),t.fillStyle=Y,t.fillRect(0,0,i,r),s=t.getImageData(0,0,i,r),a=new Uint32Array(s.data.buffer),p=a.slice(),y=F}a.set(p),n.fill(2),o.fill(0),I.updateMatrixWorld(!0),c=l=null,h=I.getObjectByProperty("isDirectionalLight",!0)?.position.clone().normalize(),f.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),x.setFromProjectionMatrix(f),g.setFromMatrixColumn(P.matrixWorld,0).normalize(),I.traverseVisible(Y=>{Y.isMesh&&E(Y,F)});for(let Y=1;Y<r;Y+=2){let he=1.7*k+Y*.411;for(let le=Math.abs(Math.floor(Math.sin(he)*34));le<i;le+=61){let X=Y*i+le;o[X]&&(a[X]=4287788368),o[X+1]&&(a[X+1]=4287788368)}}F===1&&w(k,l),c&&w(k,c,!0),t.putImageData(s,0,0),I.traverseVisible(Y=>{(Y.isMesh||Y.isSprite)&&T(Y,P)}),F===2&&(I.traverseVisible(R),I.traverseVisible(C),$>0&&(t.fillStyle="rgba(115,167,245,"+$*.29+")",t.fillRect(0,0,i,r))),h0(t,P,O,i,r)}function L(...I){t.save();try{t.setTransform(1,0,0,1,0,0),A(...I)}finally{t.restore()}}return[M,L]}function da(e,t=""){if(!e?.seats||e.phase==="settlement")return[];let i=e.seats,r=e.duel,n=[];for(let a=0;a<i.length;a++){let s=i[a];if(s.out||!s.id)continue;let o=r?.from===s.id,l=o?r.to:s.markId;if(!l||l===s.id)continue;let c=i.findIndex(x=>x.id===l&&!x.out);if(c<0)continue;let h=t===s.id,f=t===l,d=o?tc(a+1,c+1):a+1+" 号指向 "+(c+1)+" 号";n.push({from:a+1,to:c+1,live:o,mine:h,incoming:f,label:d,priority:o?0:h?1:f?2:s.id===e.actorId?3:4})}return n.sort((a,s)=>a.priority-s.priority||a.from-s.from)}var Mo=e=>"向 "+e+" 号开枪",tc=(e,t)=>e+" 号"+Mo(t);function p0(e,t,i,r){if(!["take","aim","fire"].includes(i)||!e?.seats)return null;let n=e.seats.findIndex(h=>h.id===t&&!h.out)+1,a=e.seats.findIndex(h=>h.id===r&&!h.out)+1;if(!n||!a||n===a)return null;let s=da(e,t).find(h=>h.mine)?.to||0,o=s===a,l=i==="fire",c=l?"开枪":i==="take"?"拿牌并指向":o?"保持指向":"改指";return{from:n,to:a,before:s,verb:c,caption:l?"开枪目标":i==="take"?"即将指向":o?"保持原指向":"即将改指",confirm:l?Mo(a):c+" "+a+" 号",text:n+" 号 → "+a+" 号"}}function ic(e){return!Array.isArray(e)||e.length!==3||!e.every(t=>["loyal","crooked","chief","boss"].includes(t))?"":e.includes("boss")?e.includes("chief")?"":"blocked":e.includes("chief")||e.filter(t=>t==="loyal").length>=2?"clear":"blocked"}var m0=["avalon","undercover","cipher"];function kM(e,t){let i=t?3.78:5.25,r=t?3.38:5.84,n=t?2.34:3.46,a=[{x:-i,z:-2.39},{x:i,z:-2.42}],s=(h,f)=>[{x:-h,z:f+.05},{x:h,z:f+.17}],o=(h,f,d=.4)=>[{x:-h,z:f+.08},{x:0,z:f+d},{x:h,z:f+.05}],l=t?8.13:7.39;return{5:[...o(r*.83,1.86,1.26),...s(n,l-.45)],6:[...a,...s(r*.81,2.39),...s(n,l-.48)],7:[...a,...o(r,2.52,-1.21),...s(n,l-.34)],8:[...a,...o(r,1.44,.49),...o(r*.82,l-.42,.58)],9:[...a,...s(n,1.02),...o(r,4.15,.13),...s(n,l)],10:[...a,...o(r,1.25,.39),...s(t?1.78:2.93,4.39),...o(r,l,.33)]}[e]}function NM(e,t,i){let r=Math.ceil(e/2),n=e-r;return Array.from({length:e},(a,s)=>{let o=s<r?-1:1,l=s<r?s:e-1-s,c=o<0?r:n,h=c===1?3:c===2?[-.04,5.22][l]:c===3?[-.87,2.94,6.63][l]:[-1.66,1.29,4.35,7.28][l];return{x:o*((t?i===1?2.36:2.85:i===1?3.64:4.63)+(i===1?l%2?.28:-.25:-.24*Math.sin(l*2.12))),z:h*(t?1.128:1.037),side:o}})}function g0(e,t,i){return e===0?kM(t,i):NM(t,i,e)}function v0(e,t){let i=e>=4?t?1.24:1.57:t?1.5:1.65;return Array.from({length:e},(r,n)=>{let a=n-(e-1)*.5;return{x:a*i,z:-2.55+Math.abs(a)*(e>=4?.21:.12)}})}var vd=(e,t)=>(e.z<0?2:1)*e.x-(t.z<0?2:1)*t.x,xd=e=>e<0?.165+Math.min(3.4,-e)*.074:.154,x0=(e,t,i)=>i?t>8?.89:.965:e===0?1.12:1.019;function _0(e,t){let i=t<670,r=e/t<.815;return e/t>=.815&&e/t<1.22?Math.min(e/18,t/19.85):Math.min(e/(r?10.15:19.8),t/(r?i?25.3:23.35:i?21.3:20.1))}function rc(e,t=""){let i=e.game,r=e.settings.gameType,n=m0.indexOf(r),a=i?e.players.length:e.capacity,s=b=>b?e.players.findIndex(S=>S.id===b):-1,o=i?.phase||"waiting",l=b=>i?.seats?.[b],c=o==="speech"||o==="speaking"||o==="discussion",h=c?(i.spokenNumbers||i.speechNumbers||[]).map(b=>b-1):[],f=n===0&&["speech","vote","vote_result","mission","mission_result"].includes(o)?(i.selectedIds||[]).map(s).filter(b=>b>=0):[],d=o==="round_result"||o==="settlement",v=(n===1&&i?i.eliminated||[]:[]).filter(b=>b.alignment==="undercover").map(b=>s(b.playerId)),g=i?c?s(i.currentSpeakerId):n===2&&o!=="brief"?s(i.keeperId||i.actorId):n===0&&o==="select"?s(i.captainId):-1:-1,m=!i&&e.players.some(b=>b.id===t&&b.isHost),u=h.slice(),_=Array.from({length:a},(b,S)=>{let E=e.players[S],T=l(S);if(!E)return{name:"空位",avatar:-1,tag:"",out:!1};let w=!!T?.out||!!i?.aliveIds&&!i.aliveIds.includes(E.id);(i?o==="brief"&&T?.locked:E.ready)&&u.push(S);let R=E.disconnected?"离线":i?w?"出局":E.id===i.captainId&&o!=="assassination"?"队长":T?.wounded?"受伤":i.nextId===E.id?"下位":o==="vote"&&i.ballot>1&&i.eligibleVoteIds?.includes(E.id)?"候选":"":E.isHost?"房主":E.bot?"桌友":E.ready?"就绪":"",A=T&&o!=="settlement"?T.face.map(L=>({chief:"探",boss:"主",loyal:"忠",crooked:"变"})[L]||""):[];return{name:E.nickname,avatar:vo(E.avatar)?E.avatar:0,tag:R,out:w,me:E.id===t,remove:!!(m&&E.bot),face:A.some(Boolean)?A:[],confirmed:A.length?ic(T.face):""}}),p=da(i).map(b=>({from:b.from-1,to:b.to-1})).sort((b,S)=>b.from-S.from),y=n===2&&i?.events?.[i.events.length-1],M=n===1&&d&&!i.lastVote?.tied?s(i.lastVote?.eliminatedId):-1;return{id:n,n:a,phase:o,round:i?.round||0,seq:i?.phaseSeq||0,ordered:e.settings.speechMode==="ordered"||!e.settings.speechMode&&n===1,seats:_,team:f,done:u,caught:v,focus:g,route:p,result:M,verdict:M>=0?v.includes(M)?"caught":"miss":o==="mission_result"?i.lastMission?.success?"win":"lose":"",departure:n===0&&(o==="mission"||o==="mission_result"||o==="vote_result"&&i.lastVote?.approved===!0),action:y?{no:y.number,kind:y.code,by:s(y.by)}:null,duel:o==="duel"?[s(i.duel.from),s(i.duel.to)]:null,total:i?.missionSubmittedCount&&o==="mission"?i.missionSubmittedCount:o==="vote"&&i.voteSubmittedCount||0}}function y0(e,t,i=0){let r=Array.from({length:t},(n,a)=>({id:String(a+1),nickname:a?"桌友":"本人",avatar:a?(i+a)%10:i}));return rc({capacity:t,settings:{gameType:e},players:r})}function b0(e,t,i){return["team","vote","target"].includes(i)?(t?.players||[]).map(r=>e.players.findIndex(n=>n.id===r)).filter(r=>r>=0):[]}function nc(e){return e.verdict?e.verdict:e.departure?"ready":["speech","speaking","discussion"].includes(e.phase)?"speak":e.phase==="vote"?"ballot":e.duel?"armed":e.phase}var FM=["#ffd579","#91f0d9","#ffb180"],gs=(e,t,i)=>Math.max(t,Math.min(i,e));function S0(e,t,i){let r=null,n=1/0;for(let a of e){if(!a||!a.visible)continue;if(t>=a.left-2&&t<=a.right+2&&i>=a.top-3&&i<=a.bottom+3)return{index:a.i,label:!0};if(t<a.x||i<a.y||t>a.x+a.w||i>a.y+a.h)continue;let s=Math.abs((t-a.cx)/(a.w/2))+Math.abs((i-a.cy)/(a.h/2));s<n&&(n=s,r={index:a.i,label:!1})}return r}function M0(e,t,i,r,n,a){e.beginPath(),e.moveTo(t+a,i),e.lineTo(t+r-a,i),e.quadraticCurveTo(t+r,i,t+r,i+a),e.lineTo(t+r,i+n-a),e.quadraticCurveTo(t+r,i+n,t+r-a,i+n),e.lineTo(t+a,i+n),e.quadraticCurveTo(t,i+n,t,i+n-a),e.lineTo(t,i+a),e.quadraticCurveTo(t,i,t+a,i),e.closePath()}function w0(){let e=new Map;function t(n,a,s){let o=s+"-"+a;return e.has(o)||(e.size>280&&e.clear(),e.set(o,Math.ceil(n.measureText(a).width))),e.get(o)}function i(n,a,s,o,l,c){let{w:h,h:f,bottom:d,head:x,scale:v,zoom:g,narrow:m,id:u}=c,{foot:_,tip:p,down:y,alpha:M,close:b,hidden:S,compact:E,walk:T}=l,w=s.seats[a],C=w.avatar<0,R=gs(_.y-p.y,20,f*.6),A=d-x<315||m&&(f<700&&s.n>=7||h<368),L=b?14:A?10.5:m?11.6:h<700?11.5:13,I=Math.round(L*1.81),P=u?Math.sign(_.x-h/2):0,F=C?"":w.out?"出局":w.tag,k=!!w.face?.length,O=F==="桌友"?"":F,V=E&&!b?Math.max(25,v*1.15):A?Math.min(h*.27,84):m?Math.min(h*.27,104):Math.min(h*.16,120),$=E&&v<44&&!b,Y=$?"":Array.from(w.name||"").slice(0,m?3:5).join(""),he=String(a+1),le=o.done||o.picked,X=$?"":w.remove?"×":[w.me?"我":"",O].filter(Boolean).join("·"),ie=$||w.remove?"":le?"✓":o.eligible?"○":"",re=ie?Math.ceil(L+3):0;n.font="bold "+L+"px sans-serif";let fe=Math.max(42,Math.min(R*.83,106)),K=t(n,he,L)+t(n,X,L)+14+(X?4:0)+re;for(;Y&&t(n,Y,L)+K>V;)Y=Array.from(Y).slice(0,-1).join("");w.me&&O&&Y.length===1&&w.name.length>1&&(Y="");let ee=Math.max(25,K+t(n,Y,L)-(Y?0:4)),oe=gs(R*.48,15,h*.3)+4,N=_.x+P*(oe+ee*.5),me=N>ee/2+3&&N+ee/2<h-3,Ae=P&&!b&&g<.28&&me&&(A||!m||y||s.route.length||k||s.n>=7),Fe=k?10:0,ye=ee/2,rt=C?_.y-R*.43:_.y+3;Ae?rt=_.y-R*.41-I/2:y&&p.y>x+I+Fe+8&&(rt=p.y-I-Fe-5);let Re=(Ae?N:_.x)-ye,Pe=Math.round(gs(rt,x+1,d-I-Fe-2)),gt=Math.round(gs(Re,2,h-ee-2)),De=M>.04&&!S&&!T&&p.y>x-9&&_.y<d+1&&_.x>8&&_.x<h-8&&(!b||Math.abs(Re-gt)<4);return{i:a,visible:De,left:gt,right:gt+ee,top:Pe,bottom:Pe+I+Fe,width:ee,height:I,x:_.x-fe*.5,y:p.y-4,w:fe,h:R+8,cx:_.x,cy:_.y-R*.5,size:L,number:he,nick:Y,suffix:X,symbol:ie,actionWidth:re,minWidth:Math.max(25,K-4),seat:w,mark:o,alpha:M,empty:C,files:k,accent:FM[u]}}function r(n,a,s){if(!a.visible)return;let{left:o,top:l,width:c,height:h,mark:f,seat:d,size:x,accent:v}=a;n.save(),n.globalAlpha=a.alpha*(f.dim?.78:1)*(f.focus?1:1-.64*s),n.font="bold "+x+"px sans-serif",n.textBaseline="middle",n.textAlign="left";let g=(f.picked||f.focus||f.team)&&!d.out,m=f.eligible||!f.dim&&(d.me||f.done||f.candidate||f.team);M0(n,o+.5,l+.5,c-1,h-1,Math.min(7,h*.32)),n.fillStyle=g?v:d.out?"rgba(13,21,36,.82)":"rgba(8,16,32,.93)",n.fill(),n.lineWidth=f.eligible?1.55:m?1.3:.83,n.strokeStyle=g?"#ffeac5":m?v:"rgba(229,211,184,.56)",a.empty&&n.setLineDash([3,2]),n.stroke(),n.setLineDash([]);let u=l+h*.53,_=Math.round(u),p=g?"#171927":d.out?"#bac7d2":"#fffbef",y=g?"#292132":f.done?"#96f1d5":v;if(n.fillStyle=y,n.fillText(a.number,o+5,_),a.nick&&(n.fillStyle=p,n.fillText(a.nick,o+9+t(n,a.number,x),_)),a.suffix&&(n.textAlign="right",n.fillStyle=d.remove||!g&&d.confirmed==="blocked"?"#ffb29b":y,n.fillText(a.suffix,o+c-5-a.actionWidth,_)),a.symbol){let M=o+c-5-x*.5;a.symbol==="✓"?(n.textAlign="center",n.fillStyle=y,n.fillText("✓",M,_)):(n.strokeStyle=v,n.lineWidth=1.3,n.beginPath(),n.arc(M,_,x*.32,0,Math.PI*2),n.stroke())}if(a.files){n.textAlign="center",n.font="bold 9px sans-serif";let M=o+c/2,b=l+h+4;for(let S=0;S<3;S++){let E=d.face[S];n.fillStyle=E==="主"||E==="变"?"#fba88e":E?"#94edd9":"#243345",M0(n,M+(S-1)*14-6,b-5,12,11,2),n.fill(),n.fillStyle=E?"#0b1826":"#a0b6c7",n.fillText(E||"·",M+(S-1)*14,b+.5)}}n.restore()}return{block:i,draw:r}}function T0(e,t,i,r){let n=e.filter(l=>l&&!l.empty),a=[],s=(l,c)=>Math.max(0,Math.min(l.right,c.right)-Math.max(l.left,c.left))*Math.max(0,Math.min(l.bottom,c.bottom)-Math.max(l.top,c.top)),o=n.map(l=>{let c=(l.h-8)*.29+1;return{left:l.cx-c,right:l.cx+c,top:l.y+2,bottom:l.y+l.h-2}});for(let l of e){if(!l||!l.visible)continue;let c=l.bottom-l.top,h=l.cx>t/2?1:-1,f=l.y+l.h-4,d=l.y+4,x=(l.h-8)*.32+3,v,g=1/0,m=Math.max(26,Math.ceil(l.size*(l.symbol?3.2:2.25)));for(let u of[l.width,l.minWidth,Math.min(l.width,m)]){let _=x+u/2,p=[[l.left+l.width/2,l.top],[l.cx,f+3],[l.cx+h*_,l.cy-c/2],[l.cx-h*_,l.cy-c/2],[l.cx,d-c-3],[l.cx+h*_,f-c],[l.cx-h*_,f-c],[l.cx+h*_,d],[l.cx-h*_,d],[l.cx+u*.28,f+3],[l.cx-u*.28,f+3]];for(let[y,M]of p){let b=gs(Math.round(y-u*.5),2,t-u-2),S=gs(Math.round(M),Math.ceil(i+1),Math.floor(r-c-2)),E={left:b,top:S,right:b+u,bottom:S+c,width:u},T=0;for(let w of o)T+=s(E,w)*3;for(let w of a)T+=s(E,w)*2;if(T<g&&(v=E,g=T),!g)break}if(!g)break}v.width<l.width&&(l.nick="",v.width<l.minWidth&&(l.suffix="")),Object.assign(l,v),a.push({left:l.left-2,right:l.right+2,top:l.top-2,bottom:l.bottom+2})}}function zM(e){if(e<0||e>=1.39)return null;let t=Ye(e/.296)*(1-Ye((e-.924)/.466)),i=Ye((e-.101)/.307)*(1-Ye((e-.804)/.391)),r=Ye((e-.301)/.59)*Math.PI*2.8;return{look:t,arm:i,bend:i*(2.261+.238*Math.sin(r-.66)),nod:t*(.049*Math.sin((e-.095)*6.4)),turn:i*(.29+.113*Math.cos(r))}}function E0(e,t,i,r){let n=zM(i-e.hello);if(!n)return;let a=e.root.position,s=t.tx-a.x+t.depth*Math.cos(t.pitch)*Math.sin(t.angle),o=t.ty-a.y-1.13+t.depth*Math.sin(t.pitch),l=t.tz-a.z+t.depth*Math.cos(t.pitch)*Math.cos(t.angle),c=Rt(t.angle,Math.atan2(s,l),t.blend),h=Rt(t.pitch,Math.atan2(o,Math.hypot(s,l)),t.blend),f=c-e.facing,x=Ti(Math.atan2(Math.sin(f),Math.cos(f)),-1.07,1.07)*n.look;if(e.body.rotation.y=x*.31,e.head.rotation.y=e.head.rotation.y*(1-n.look)+x*.69,e.head.rotation.x=Rt(e.head.rotation.x,-Ti(h*.72,.04,.51),n.look)+n.nod,e.head.rotation.z=.052*n.look,r)return;let v=e.gun||a.x>0?-1:1,g=v===1?e.right:e.left;g.rotation.z=g.rotation.z*(1-n.arm)+v*n.bend,g.rotation.y=-v*n.turn,g.rotation.x=Rt(g.rotation.x,.073,n.arm)}function A0(e,t,i,r){let n=!!r&&r[0]===e&&r[1]===t,a=!!r&&r[0]===t&&r[1]===e;return i&&(a||!n&&e>t)?null:{both:i&&!n,weight:r&&!n?.56:1}}function C0(e,t,i,r=!1){let n=t.x-e.x,a=t.y-e.y,s=Math.hypot(n,a);if(s<.25)return null;let o=n/s,l=a/s,c=r?Math.min(3.25,s*.08):Math.min(.95,s*.06),h=r?c:Math.min(i,s*.56),f=d=>({x:e.x+d*o,y:e.y+d*l});return{start:f(c),end:f(s-h),ux:o,uy:l,length:s-c-h,angle:Math.atan2(a,n),mutual:r}}function OM(e,t){let{start:i,ux:r,uy:n,length:a}=e,s=[];for(let{left:c,right:h,top:f,bottom:d}of t){let x=0,v=a;if(Math.abs(r)<1e-6){if(i.x<c||i.x>h)continue}else{let g=(c-i.x)/r,m=(h-i.x)/r;x=Math.max(x,Math.min(g,m)),v=Math.min(v,Math.max(g,m))}if(Math.abs(n)<1e-6){if(i.y<f||i.y>d)continue}else{let g=(f-i.y)/n,m=(d-i.y)/n;x=Math.max(x,Math.min(g,m)),v=Math.min(v,Math.max(g,m))}v>x&&s.push([x,v])}let o=[],l=0;for(let[c,h]of s.sort((f,d)=>f[0]-d[0]))c>l+.25&&o.push([l,c]),l=Math.max(l,h);return l<a-.25&&o.push([l,a]),o}function R0(e,t,i,r,n){if(!t||r<.015)return;let{start:a,length:s,angle:o,mutual:l}=t,c=OM(t,i);if(!c.length)return;e.save(),e.globalAlpha=r,e.translate(a.x,a.y),e.rotate(o),e.lineCap="round",e.lineJoin="round";let h=Math.min(n?4.6:5.85,s*(l?.231:.47)),f=s<38?[2.5,3.3]:n?[4,5]:[6,7];function d(x,v){e.strokeStyle=v,e.lineWidth=x,e.setLineDash(f);for(let[_,p]of c)e.lineDashOffset=_,e.beginPath(),e.moveTo(_,0),e.lineTo(p,0),e.stroke();e.setLineDash([]),e.lineDashOffset=0;let g=(_,p,y)=>{let M=Math.min(h,y*.69);M<.65||(e.beginPath(),e.moveTo(_-p*M*1.2,M*.83),e.lineTo(_,0),e.lineTo(_-p*M*1.2,-M*.83),e.stroke())},[m,u]=c[c.length-1];u===s&&g(s,1,u-m),l&&c[0][0]===0&&g(0,-1,c[0][1])}d(n?3.6:4.2,"rgba(9,17,30,.85)"),d(n?1.8:2.04,"#cdd1d6"),e.restore()}function ac(e=new Date){let t=e.getHours()+(e.getMinutes()+e.getSeconds()/60)/60,i=(t-12.5)*Math.PI/12,r=o=>(o=Math.min(1,Math.max(0,o)),o*o*(3-2*o)),n=r((t-4.9)/1.95)*r((20-t)/1.85),a=Math.max(0,Math.cos(i*.825)),s=n*r((a-.53)/.39);return{x:Math.sin(i-.565),altitude:a,day:n,warmth:(1-s)*n,white:s}}var Ji=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),kr=(e,t,i)=>wt(e.x+(t.x-e.x)*i,0,e.z+(t.z-e.z)*i);function I0(e,t,i){let r=Math.abs(e);return t<-2.97||t>(i?9.68:8.72)?!1:t<-1.83?r<(i?4.42:6.12):t<.55?r<=2.1:r<(i?4.17:7.29)}function L0(e,t,i,r){let n=Ji(e,t),a=t.x-e.x,s=t.z-e.z;if(n<1e-4)return!1;for(let l of r){let c=kr(e,t,Ti(((l.x-e.x)*a+(l.z-e.z)*s)/(n*n)));if(Ji(l,c)<1.075)return!1}let o=Math.ceil(n/.068);for(let l=1;l<o;l++){let c=kr(e,t,l/o);if(!I0(c.x,c.z,i)||c.z<.64&&c.z>-1.95&&Math.abs(c.x)>1.94)return!1}return!0}function HM(e,t,i,r){if(L0(e,t,i,r))return[e,t];let n=[],a=h=>{I0(h.x,h.z,i)&&r.every(f=>Ji(f,h)>1.08)&&n.push(h)};for(let h of[-1.84,-1.22,0,1.22,1.84])for(let f of[-2.03,-1.23,.71,1.7])a(wt(h,0,f));for(let h of r)if(!(h.z<0))for(let f=0;f<12;f++){let d=2*Math.PI*f/12;a(wt(h.x+1.25*Math.cos(d),0,h.z+1.25*Math.sin(d)))}let s=[e,t,...n],o=new Map([[0,0]]),l=new Map,c=new Set;for(;o.size;){let h=-1,f=1/0;for(let[x,v]of o){let g=v+Ji(s[x],t);g<f&&(f=g,h=x)}if(h===1){let x=[t];for(;h!==0;)h=l.get(h),x.unshift(s[h]);return x}let d=o.get(h);o.delete(h),c.add(h);for(let x=1;x<s.length;x++){if(c.has(x))continue;let v=d+Ji(s[h],s[x])+.018;v>=(o.get(x)??1/0)||!L0(s[h],s[x],i,r)||(l.set(x,h),o.set(x,v))}}throw Error("No safe crossing")}function BM(e){let t=[e[0]];for(let a=1;a<e.length-1;a++){let s=e[a],o=kr(s,e[a-1],.088),l=kr(s,e[a+1],.088),c=.166;Ji(o,s)>c&&o.copy(kr(s,o,c/Ji(s,o))),Ji(l,s)>c&&l.copy(kr(s,l,c/Ji(s,l)));for(let h=0;h<=4;h++){let f=h/4;t.push(kr(kr(o,s,f),kr(s,l,f),f))}}t.push(e[e.length-1]);let i=0,r=[0];for(let a=1;a<t.length;a++)i+=Ji(t[a-1],t[a]),r.push(i);function n(a){let s=i*Ti(a),o=1;for(;o<r.length-1&&r[o]<s;)o++;return kr(t[o-1],t[o],(s-r[o-1])/(r[o]-r[o-1]||1))}return{sample:n,length:i}}function _d(e,t){return Ye((t-e.delay)/e.duration)}function So(e,t){return e.sample(_d(e,t))}function yd(e,t,i,r){if(i.some(o=>o.z>-.33)&&t.every(o=>e[o].z<-.33)){let o=e.map((h,f)=>t.includes(f)?i[t.indexOf(f)]:h),l=yd(o,t,t.map(h=>e[h]),r),c=Math.max(...[...l.values()].map(h=>h.duration+h.delay));return new Map([...l].map(([h,f])=>[h,{...f,delay:c-f.duration-f.delay,sample:d=>f.sample(1-d)}]))}let n=t.map((o,l)=>({i:o,start:e[o],end:i[l]}));n.sort((o,l)=>(t.length>3?Math.abs(l.end.x)-Math.abs(o.end.x):0)||Ji(o.start,o.end)-Ji(l.start,l.end));let a=new Map,s=(o,l)=>{for(let c=0;c<Math.max(o.delay+o.duration,l.delay+l.duration);c+=1/27)if(Ji(So(o,c),So(l,c))<1.02)return!0;return!1};for(let{i:o,start:l,end:c}of n){let h=e.map((d,x)=>a.has(x)?a.get(x).end:d).filter((d,x)=>x!==o),f=BM(HM(l,c,r,h));f.end=c,f.delay=.105*a.size,f.duration=.53+f.length*.149;for(let d of a.values()){let x=0;for(;s(f,d)&&x++<54;)f.delay+=.095}a.set(o,f)}return a}var VM=e=>Math.max(0,Math.min(1,e)),_i=(e,t,i)=>e+(t-e)*i,sc=e=>{let t=VM(e);return t*t*(3-2*t)*.35+.325*(1-Math.cos(Math.PI*t))};function P0(e,t,i,r,n,a,s,o){let l=e/t,c=t/i,h=r?.716:l>1.6?.69:.705,f=r?n?.505:.525:t<=490?.481:a===0?.536:.549,d=Math.min(.28,(r?132:85)/t),x=1-Math.min(.305,(r?n?150:168:t<=490?84:n?114:139)/t),v=Math.max(1.73,...s.map(S=>S.height)),g=Math.max(2,...s.map(S=>2*(Math.abs(S.x)+S.radius))),m=Math.max(g/(r?.804:.737),s.length===2?4.71:5.69),u=Math.max(m/l,(v+.14)/Math.min(.41,(x-d)*.69)),_=.365+v*.5,p=(d+x)*.5+(r?.084:.039),y=u*l,M=s.length===2?.085:.06,b=Math.max(6.38,y*.89,u*.62);return{w:e,h:t,ratio:l,scale:i,overhead:c,pitch:h,horizon:f,yaw:o,focusY:_,targetH:u,distance:b,screenFocus:p,shotAngle:M,top:d,bottom:x}}function Md(e,t,i=0,r=0,n=0){let a=e,s=a.overhead*Math.pow(a.targetH/a.overhead,t)/(1+n),o=1-(1-t)**1.44,l=a.distance+(45-a.distance)*(1-t)**1.7,c=_i(a.yaw,a.shotAngle,t),h=_i(a.pitch,.086,t)+.036*Math.sin(Math.PI*t),f=-2.49*o+r;return{pitch:h,angle:c,depth:l,ratio:a.ratio,height:s,blend:t*.92,tx:i,ty:a.focusY*o,tz:f,offset:_i(a.horizon,a.screenFocus,t)}}function D0(e,t,i){return{yaw:(i?.134:.172)*Math.tanh(3.15*e),tilt:.079*Math.tanh(3.45*t)}}function U0(e,t,i=!1,r=0,n=!0){let a=e.angle,s=(n?3.02:2.36)*Math.sin(t);e.tx-=s*Math.cos(a),e.tz+=s*Math.sin(a),e.height*=1+(n?i?2.25:1.22:.32)*t*t+.88*r*r;let o=e.pitch;return e.pitch+=r,e.offset-=3.45*(Math.sin(e.pitch)-Math.sin(o))/e.height,e}function bd(e,t,i,r){let n=t-e.tx,a=i-e.ty,s=r-e.tz,o=Math.cos(e.angle),l=Math.sin(e.angle),c=Math.cos(e.pitch),h=Math.sin(e.pitch),f=n*l+s*o,d=a*h+f*c,x=1-e.blend*d/e.depth,v=x*e.height;return{x:.5+(n*o-s*l)/(v*e.ratio),y:e.offset-(a*c-f*h)/v,scale:x}}function k0(e,t){let{tx:i,ty:r,tz:n,angle:a,pitch:s,offset:o,depth:l,ratio:c,height:h,blend:f}=t;e.position.set(i+Math.sin(a)*l*Math.cos(s),r+Math.sin(s)*l,n+Math.cos(a)*l*Math.cos(s)),e.lookAt(i,r,n),e.updateMatrixWorld(),e.left=-c*h*.5,e.right=-e.left,e.top=h*.5,e.bottom=-e.top;let d=.135,x=l+79,v=-f/l,g=1-f,m=1-2*o,u=g-v*d,_=g-v*x,p=-(u+_)/(x-d),y=p*d-u;e.projectionMatrix.set(2/(c*h),0,0,0,0,2/h,m*v,m*g,0,0,p,y,0,0,v,g),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}function N0(e,t,i,r,n){let a=Math.max(1.5,Math.min(2.25,1.18+i*.37)),s=.17,o=()=>{for(let l=1;l<=48;l++){let c=l/48,h=s+a*c,f=Md(e,sc(c));for(let d of t){let x=r(d,h),v=n(x.z,x.x),g=bd(f,x.x,v,x.z),m=bd(f,x.x,v+d.height+.065,x.z),u=d.radius/(f.height*f.ratio*m.scale);if(g.y>e.bottom-.009||m.y<e.top+.02||Math.min(m.x,g.x)<.045+u||Math.max(m.x,g.x)>.955-u)return!1}}return!0};for(;s<i&&!o();)s+=.0825;return{delay:s,span:a}}function F0(e,t,i){let r=i[0],n=i[i.length-1],a=i.length===1,s=t===1,o=e.ratio<.815,l=Math.sign(r.x),c=(r.x+n.x)*.5,h=(r.z+n.z)*.5,f=-l*[.235,.619,.37][t],d=n.x-r.x,x=n.z-r.z,v=!a&&Math.abs(x)>5.39;if(!a)if(Math.abs(d)<1.35)f=-l*(o?v?.484:1.14:1.115);else{let T=Math.atan2(x*Math.sign(d),Math.abs(d));if(o&&v){let w=Math.acos(Math.min(.89,4.22/Math.hypot(d,x)));f=Math.sign(T)*w-T}else f=-Math.max(-.94,Math.min(.94,T))*(o?.51:.84)}let g=a?[.279,.206,.289][t]:o?v?.708:.4:v?.369:.283,m=s?c+l*.09:c,u=s?h-.09:h,_=Math.max(...i.map(T=>T.height)),p=s?1.126:t===0?1.21:1.177,y=(e.top+e.bottom)/2+(o?v?.013:.046:.04),M=Math.hypot(n.x-r.x,n.z-r.z),b=a?5.33:Math.max(6.35,(o&&v?2.34:1.47)*M),S={pitch:g,angle:f,depth:b,ratio:e.ratio,height:1,blend:o&&v?.44:.76,tx:m,ty:p,tz:u,offset:y},E=a?Math.max(3.62/e.ratio,4.72):Math.max(_/.419,4.65);for(let T of i)for(let w of[.09,T.height+.27])for(let C of[-1,1]){let R=Math.max(T.radius,.51),A=bd(S,T.x+R*C*Math.cos(f),w,T.z-R*C*Math.sin(f));E=Math.max(E,Math.abs(A.x-.5)/(o?.405:.383),(A.y-y)/Math.max(.128,e.bottom-y-.022),(y-A.y)/Math.max(.128,y-e.top-.018))}return S.height=E,S.ids=i.map(T=>T.i),S}function z0(e,t){let i=Math.hypot(t.tx-e.tx,t.tz-e.tz);return Math.min(.89,.39+.028*i+.145*Math.abs(e.angle-t.angle)+.16*Math.abs(Math.log(t.height/e.height)))}function Sd(e,t,i){let r=Math.max(0,Math.min(1,i)),n=Math.hypot(t.tx-e.tx,t.tz-e.tz),a=4*r*(1-r)*Math.min(1,n/7.7);return{pitch:_i(e.pitch,t.pitch,r)+.115*a,angle:_i(e.angle,t.angle,r),depth:_i(e.depth,t.depth,r)+1.45*a,ratio:t.ratio,height:e.height*Math.pow(t.height/e.height,r)*(1+.169*a),blend:_i(e.blend,t.blend,r)-.13*a,tx:_i(e.tx,t.tx,r),ty:_i(e.ty,t.ty,r),tz:_i(e.tz,t.tz,r),offset:_i(e.offset,t.offset,r)}}function O0(e,t,i){let r=1-(1-i)**2.03;return{pitch:_i(e.pitch,t.pitch,i),angle:_i(e.angle,t.angle,i),depth:t.depth+(e.depth-t.depth)*(1-i)**1.53,ratio:e.ratio,height:e.height*Math.pow(t.height/e.height,i),blend:_i(e.blend,t.blend,i),tx:_i(e.tx,t.tx,r),ty:_i(e.ty,t.ty,r),tz:_i(e.tz,t.tz,r),offset:_i(e.offset,t.offset,i)}}var GM=[[1185838,7891332,16427688],[332072,479339,4700339],[133148,729414,3691380]];function $M(e,t){let i=GM[t],r={top:{value:new ke(i[0])},middle:{value:new ke(i[1])},rim:{value:new ke(i[2])},time:{value:0},storm:{value:0},slope:{value:.68},power:{value:t===0?1:t===1?0:2}},n=new ei({side:xi,depthWrite:!1,uniforms:r,vertexShader:`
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
      }`}),a=new Pt(new Ol(61,40,22),n);return a.renderOrder=-100,e.add(a),(s,o,l=0)=>{n.uniforms.time.value=s,n.uniforms.slope.value=o,n.uniforms.storm.value=l}}function WM(e,t){let i=nt(e),r=_t(i),n=ii(183),{block:a,roof:s,drum:o}=r,l=t===2;for(let c=0;c<3;c++){let h=(l?[-10.43,-17.95,-28.52]:[-20.53,-25.92,-35.71])[c],f=l?[1.47,4.05,7.76]:[.75,2.72,4.65],d=c===2?1449275:c?1580599:l?1451580:1388868;a(0,-4.6,h,65,4.02,3.04,1513521);for(let x=-27;x<27;){let v=.82+n()*(.745+c*.39),g=h-n()*1.24,m=(.7+n()*.82)*f[c],u=Nt(d,.73+n()*.61),_=l&&c>0&&n()>.53,p=1/(1+c*.2);if(a(x,-.69,g,v,m+.63,v*.78,u),l){a(x,m-.17,g,v*1.03,.127,v*.83,3752025);let M=_?m*.29:.24+n()*.42;if(a(x,m-.05,g,v*.71,M,v*.62,u),_){a(x,m+M-.08,g,v*.45,.47,v*.36,u),o(x,m+M+.35,g,.068,.86,5067623,5,.019),o(x,m+M+1.2,g,.052,.067,16738871,6,.03,!0);for(let b of[-1,1])a(x+b*v*.296,m-.01,g+v*.316,.04,M*.91,.036,16749906,0,!0)}}else s(x,m-.09,g,v+.11,.47,v*.85,v*.53,.091,2183786),c&&n()>.51&&o(x,m+.23,g,.19,.8,2314857,6,0);let y=Math.max(1,Math.floor(m/.39));for(let M of[0,1,-1]){if(!c&&M)continue;let b=(S,E,T,w,C,R,A=!1)=>{let L=M?x+M*(v*.501+T):x+S,I=M?g+S*.78:g+v*.391+T;a(L,E,I,M?.035:w,C,M?w*.74:.038,R,0,A)};for(let S=-1;S<=1;S++){let E=S*v*.255;b(E,.03,.015,v*.18,m-.18,989486);for(let T=0;T<y;T++)n()<(l?.62:.4)||b(E,.076+T*(m-.15)/y,.045,l?.099:.133,l?.088:.172,l&&n()>.23?7978205:n()>.33?16492650:16767620,!0);_&&S&&b(E+.126*v,.06,.032,.033,m-.2,7360595)}}x+=v+.12+n()*.42}}r.flush(!1),i.traverse(c=>{c.isMesh&&(c.material=c.material.clone(),c.material.fog=!1,c.material.isMeshBasicMaterial&&c.material.color.set(l?7508924:13411211))})}function H0(e,t,i){let r=nt(e),n=$M(r,t);return t>0&&WM(r,t),n}function B0(e){let t=nt(e.body,0,.736,.52),i=_t(t);i.block(0,-.203,0,.856,.418,.035,16764803);for(let l of[-.348,-.18,.064,.2]){let c=l<0?.073:-.15;i.tri([[l,c,.02],[l+.07,c+.103,.023],[l+.156,c,.026]],l>0?5011022:10384462)}i.block(.327,.089,.056,.052,.035,.023,11351600);for(let l of[-1,1])i.drum(l*.429,-.247,0,.041,.506,16767889,9),i.drum(l*.429,-.192,0,.046,.034,9517097,9),i.drum(l*.429,.168,0,.046,.034,9517097,9),i.block(0,.172*l,.024,.8,.012,.013,11430972);for(let l=0;l<11;l++){let c=-.35+l*.067,h=.074*Math.sin(l*.91);i.block(c,h,.034,.042,.024,.014,8861995)}i.block(.31,.012,.03,.075,.081,.025,6505536);for(let l of[-1,1])i.block(.31+.039*l,.07,.03,.034,.074,.034,6898232);i.flush(!1);let r=nt(e.body),n=_t(r);n.drum(0,-.165,0,.034,.63,6897706,8),n.drum(0,.22,0,.05,.041,14921045,8),n.drum(0,.34,0,.096,.116,11036990,8,.133),n.drum(0,.431,0,.124,.03,16764519,8,.166),n.flush(!1);let a=nt(r,0,.46,0),s=_t(a);s.drum(0,0,0,.113,.122,16751650,6,.142,!0),s.drum(0,.122,0,.14,.233,16760115,6,.024,!0),s.drum(.014,.04,.074,.078,.217,16774576,6,.009,!0),s.flush(!1);let o=$t(a,0,.17,0,1.64,16753717,.66);return t.visible=r.visible=!1,(l,c,h,f,d,x)=>{let v=h===Math.floor((f-1)*.5);if(t.visible=c>.01&&v,r.visible=c>.01&&!v&&(h===0||h===f-1),!r.visible&&!t.visible)return;let g=h<f/2?-1:1,m=v?[e.left,e.right]:[g<0?e.left:e.right];for(let u of m)u.rotation.z=Rt(u.rotation.z,v?0:g*(.65+x*.1),c),u.rotation.x=Rt(u.rotation.x,-1.32-x*.18+d*.69,c);e.head.rotation.x+=c*(.14+d*.17-x*.17),v?(t.scale.setScalar(c),t.rotation.x=-.22+.018*Math.cos(l*1.4)-d*.23,t.position.y=.64+.077*x-.194*d):(r.position.set(g*(.61+.038*x),.749+x*.06-.206*d,.34-.101*d),r.rotation.z=-g*(.195+.263*d),r.scale.setScalar(c),a.scale.y=(.91+.107*Math.cos(l*11.25+h))*(1-d),a.visible=d<.985,a.rotation.z=.109*Math.sin(l*5.53+h),o.material.opacity=(.73+.067*Math.cos(l*8.8))*(1-d))}}function jM(e,{period:t,offset:i,on:r,dusk:n,idle:a}){let s=(e+i)%t;return a+(1-a)*Ye(s/n)*(1-Ye((s-r)/n))}function wd(e,t){let i=nt(e),r=_t(i),n=[],a=ii(t);function s(l,c,h,f,d,x,v,g=0,m=!1){let u=10.7+a()*12.5,_={period:u,offset:a()*u,on:u*(.57+a()*.25),dusk:.78+a()*.85,idle:m?1:.009+a()*.016,last:-1};n.push(_),r.block(l,c,h,f,d,x,v,g,!0)}function o(){r.flush(!1);let l=i.children[0].geometry.getAttribute("color"),c=l.array.slice(),h=c.length/n.length;return f=>{let d=!1;for(let x=0;x<n.length;x++){let v=n[x],g=jM(f,v);if(Math.abs(v.last-g)<.0016)continue;let m=h*x;for(let u=m;u<m+h;u+=3)l.array[u]=.0028+c[u]*g,l.array[u+1]=.0051+c[u+1]*g,l.array[u+2]=.016+c[u+2]*g;d=!0,v.last=g}d&&(l.needsUpdate=!0)}}return{add:s,finish:o}}var W0=11098935,Ei=15181137,qM=1658214,XM=2329479,ZM=16755782,yr=14333829,vs=1581369,V0=[12876883,13471837,10506832,12230789,9987429,13204575,13282705];function G0(e,t,i,r,n,a,s,o,l=0){let{block:c,roof:h,drum:f}=e;c(i,r,n,a,s,a*.69,o);let d=n+a*.345;c(i,r+s-.28,n,a+.13,.11,a*.69+.1,yr),c(i,r+s-.15,n,a+.21,.18,a*.69+.23,vs),h(i,r+s,n,a+.32,.64,a*.69+.29,a*.61,.13,l%3===0?XM:8404786),c(i,r+s+.59,n,a*.65,.11,.16,Ei);let x=Math.max(2,Math.floor(a/.62)),v=a/x,g=Math.max(1,Math.floor((s-.16)/1.03));for(let m=0;m<g;m++){let u=r+.31+(s-.15)*m/g;for(let _=0;_<x;_++){let p=i-a*.5+(_+.5)*v;c(p,u,d+.018,v*.57,.62,.056,vs),(m+2*_+l)%5!==0&&(t.add(p,u+.045,d+.052,v*.4,.51,.034,(_+m)%2===0?16758619:16765828,0,m===0&&_===1),c(p,u,d+.082,.032,.61,.025,5451561)),c(p,u-.093,d+.084,v*.72,.12,.14,yr),_%2&&m===g-1&&ps(e,p,u+.46,d+.06,v*.235,.06,.1,yr,7)}}l%2&&c(i+a*.32,r+s+.12,n,.33,.73,.42,10376249)}function YM(e,t,i,r){let{block:n,drum:a,beam:s}=t,o=1.2,l=-7.78,c=(v,g,m,u)=>{a(v,g,m,u*.92,.93*u,14396787,16),a(v,g+u*.91,m,u*1.03,.13,Ei,16);let _=[[0,1],[.23,.98],[.54,.81],[.73,.55],[.89,.18]];for(let p=0;p<_.length-1;p++){let[y,M]=_[p],[b,S]=_[p+1];a(v,g+u+.06+y*u,m,M*u,(b-y)*u,2128773,16,S*u);for(let E=0;E<16;E+=2){let T=(w,C)=>[v+Math.cos(Ct*E/16)*u*C,g+u+.065+w*u,m+Math.sin(Ct*E/16)*u*C];s(T(y,M),T(b,S),.023,14987367)}}a(v,g+1.88*u,m,.175*u,.21,Ei,8,.1*u),a(v,g+1.96*u,m,.061,.39,Ei,6,.02);for(let p=0;p<12;p++){let y=p*Ct/12,M=u*.92*Math.sin(y),b=u*.92*Math.cos(y);n(v+M,g+.16,m+b,u*.16,u*.46,.042,16761449,y,!0)}};n(o,.24,l,5.2,2.63,3.25,14855538),n(o,2.79,l,5.38,.21,3.47,Ei);for(let v=-3;v<=3;v++){let g=o+v*.712;n(g,.36,l+1.65,.53,1.94,.11,2701132),i.add(g,.56,l+1.72,.287,1.38,.08,v%2?16758886:16765580,0,v===0),n(g,1.41,l+1.772,.295,.04,.02,7817290),n(g+.32,.32,l+1.87,.112,2.24,.25,16179106),ps(t,g,2.08,l+1.79,.268,.074,.28,yr,9)}c(o,2.96,l,1.6),c(o-1.99,2.91,l-.06,.777),c(o+1.92,2.91,l-.09,.769);let h=-2.66,f=-7.65;n(h,.21,f,1.51,5.42,1.59,11298129);for(let v of[-1,1])n(h+v*.69,.32,f+.79,.17,4.43,.16,yr);for(let v=0;v<4;v++)n(h,.98+v*.78,f+.8,.24,.49,.063,vs),i.add(h,.99+v*.78,f+.84,.108,.43,.024,ZM,0,v===3);n(h,4.33,f,1.7,.21,1.73,yr),n(h,4.54,f,1.51,1.17,1.69,qM);for(let v of[-1,1])for(let g=-1;g<2;g++)n(h+g*.61,4.58,f+v*.79,.116,1.17,.162,yr);n(h,5.61,f,1.66,.16,1.85,yr),t.roof(h,5.77,f,2.04,1.52,2.15,.087,.087,1143413),a(h,7.26,f,.035,.44,Ei,6);let d=nt(e,h,5.5,f+.7),x=_t(d);x.drum(0,-.58,0,.298,.115,Ei,12,.28),x.drum(0,-.48,0,.267,.39,16760152,12,.135),x.drum(0,-.65,0,.075,.12,16764261,6),x.flush(),r.push((v,g)=>d.rotation.z=Math.sin(v*9)*g*.46)}function $0(e,t,i=!1){let{block:r}=e,n=i?11569775:14199160,a=i?.42:.13,s=i?10:7;for(let o=-s;o<=s;o++){let l=o*.215,c=a+Math.cos(o*Bt/(s*2+1))*(i?.522:.33);r(l,c-.34,t,.226,.34,1.32,Nt(n,o%2?.96:.89));for(let h of[-1,1])r(l,c-.09,t+h*.6,.223,.146,.225,yr),!(!i&&Math.abs(o)>5)&&(o%2||r(l,c+.053,t+h*.6,.112,.33,.097,12290907),r(l,c+.367,t+h*.6,.217,.093,.155,Ei))}}function KM(e,t){let i=nt(e,-.15,-.47,4.71),r=_t(i);for(let n=-8;n<=8;n++){let a=Math.abs(n)/8,s=Math.sin(n*.31)*.09;r.block(s,.11*a,0+n*.201,.87-.61*a*a,.19+.18*a**4,.21,vs);for(let o of[-1,1])r.block(s+o*(.397-.298*a*a),.19+.11*a+.18*a**4,n*.201,.07,.097,.205,Ei)}r.block(0,.26,0,.62,.099,.6,10237760),r.beam([-.24,.28,-.5],[.33,1,-.5],.039,Ei),r.beam([.34,1,-.5],[.36,-.19,1],.034,W0),r.beam([.05,.24,1.58],[.18,.83,1.71],.046,Ei),r.beam([.05,.24,-1.58],[-.18,.92,-1.71],.052,Ei),On(i,r,0,.32,-.89,.53,16762218,!0),r.flush(),t.push(n=>{i.rotation.y=.143+Math.cos(n*.29)*.074,i.rotation.z=.044*Math.sin(n*.89),i.position.y=-.53+.046*Math.sin(n*1.43),i.position.z=4.81+.37*Math.cos(n*.41)})}function JM(e,t,i,r,n,a){let s=[14189366,2918301,10046557,3507828,9716298,2396297,13994056,5596067][a],o=nt(e,i,.124,r-.47);o.rotation.y=-n*.87;let l=_t(o);l.block(0,.03,-.27,1.76,2.01,.56,9326903),l.block(0,.14,.04,1.54,1.71,.06,5713206),l.block(0,.49,.074,1.45,1.17,.039,16758602,0,!0);for(let d=-2;d<=2;d++)l.block(.263*d,.39,.124,.055,1.39,.079,vs);for(let d=0;d<4;d++)l.block(0,.41+.29*d,.113,1.44,.043,.07,W0);for(let d of[-1,1])l.block(d*.83,.04,.12,.117,1.97,.18,5647409);l.block(0,.18,.29,1.84,.54,.59,7026480),l.block(0,.67,.36,1.96,.11,.72,yr);for(let d=-3;d<=3;d++){let x=d%2?s:16764816;l.block(d*.296,1.91,.28,.296,.086,1.33,x,[.34,0,0]),l.block(d*.296,1.54,.89,.298,.25,.093,x),l.stone(d*.22,.87,.42,.125,.128,.13,15897385,d)}for(let d of[-1,0,1]){let x=d*.426;a%4===1?(l.block(x,.75,.51,.379,.118,.34,9521220),l.block(x,.875,.52,.334,.129,.31,15978644),l.block(x,.998,.5,.355,.09,.355,3552333)):a%4===2?(l.drum(x,.789,.417,.14,.209,10044458,6,.172),l.stone(x,.971,.4,.153,.21,.141,4626798,d),l.stone(x+.055,1.087,.415,.075,.111,.091,15716699,d)):a%4===3&&(l.block(x,.792,.411,.272,.31,.25,11826492),l.block(x,.8,.54,.055,.31,.019,16765044))}l.flush();let c=nt(o,0,1.81,.178),h=_t(c);for(let d=0;d<9;d++)h.block(0,-.121*(d+1),0,1.51,.108,.053,d%2?9064505:5779770);for(let d of[-1,1])h.block(d*.54,-1.04,.067,.09,.97,.08,Ei);h.block(0,-.68,.08,1.54,.113,.08,15381094),h.block(0,-.69,.159,.221,.266,.06,15313987),h.block(0,-.685,.194,.071,.115,.023,4993076),h.flush(!1);let f=$t(o,0,1.22,.39,2.6,16757592,.46);return d=>{c.scale.y=Math.max(.011,d),f.material.opacity=.44*(1-d)}}function j0(e,t,i){let r=_t(e),n=ii(293),a=[],s=fs(e,405575,1277569,16759371,-.54,-14,!1,!0),o=t?4.77:6.74,{block:l,beam:c}=r,h=nt(e,0,.135,-1.03);h.scale.set(1,.61,.766);let f=_t(h),d=wd(h,248),x=wd(e,895);YM(h,f,d,a);for(let g of[-1,1]){for(let _=0;_<7;_++){let p=g*(4.56+_*2.31),y=-7.44-n()*1.27;G0(f,d,p,.21,y,2.26,1.94+n()*2.82,V0[(_+(g>0?1:3))%7],_+3)}f.block(g*9,-1,-7.38,18,1.22,3.8,5388106);for(let _=0;_<23;_++)f.block(g*(.4+_*.81),-.49,-5.45,.79,.75,.31,_%2?7889240:9990753),_%3===0&&On(h,f,g*(.4+_*.81),.24,-5.45,.72,16757581);for(let _=0;_<10;_++){let p=g*(o+1.55+.23*Math.sin(_)),y=-4.58+_*2.19,M=2+n()*.54;G0(r,x,p,.09,y,M,1.88+n()*2.06,V0[(_+(g>0?5:2))%7],_+2)}let m=1.135,u=o+1.55;l(g*(m+u)*.5,-1.3,4.33,u-m,1.38,17.6,7689050);for(let _=0;_<36;_++){let p=-4.17+_*.495,y=g*1.23;l(y,-.36,p,.23,.54,.495,_%2?yr:12423788);for(let M=0;M<9;M++){let b=1.67+.6*M;if(b>u-.25)continue;let S=b<o-.32;l(b*g,.074,p,.598,.052,.49,Nt(S?4351095:6569289,.75+.39*n())),M===0&&l(b*g,.129,p,.058,.01,.49,12682825),M===4&&_%2===0&&l(b*g,.13,p,.12,.01,.12,13474402,.78)}_%6===1&&(r.drum(y,-.81,p,.086,1.21,vs,8),r.drum(y,.31,p,.1,.083,Ei,8))}}a.push(d.finish(),x.finish()),f.flush(),$0(r,-3.82,!0),$0(r,i.length<7?2.24:1.42),KM(e,a);for(let g of[-1,1]){for(let m=0;m<4;m++){let u=g*(4.78+m*2.26);$t(e,u,1.08,-5.52,2.9,16756810,.45)}for(let m=0;m<13;m++){let u=g*(o+.2),_=-3.2+m*1.13;r.drum(u,.12,_,.24,.34,11362120,7,.29);for(let p=0;p<5;p++)r.stone(u+(n()-.5)*.54,.54+n()*.29,_+(n()-.5)*.52,.22,.24,.18,p%2?5150310:3636572,p)}}let v=i.map(({x:g,z:m,side:u},_)=>{let p=u*(t?4.42:5.98),y=JM(e,r,p,m,u,_);ri(e,p-u*.95,.161,m,3.1,2.71,16750142,.55);let M=g-u*(t?.79:1.18),b=m-.51,S=nt(e,M,.11,b),E=_t(S);E.drum(0,0,0,.055,1.51,4271153,6),E.beam([0,1.51,0],[-u*.41,1.51,0],.041,Ei),E.flush(!1);let T=nt(S,-u*.31,1.5,0),w=_t(T);w.drum(0,-.623,0,.165,.082,8474928,8),w.drum(0,-.546,0,.194,.331,_%2?16760153:16750918,8,.2,!0),w.drum(0,-.212,0,.16,.055,Ei,8),w.drum(0,-.16,0,.026,.16,Ei);for(let I=0;I<3;I++)w.drum(0,-.51+I*.124,0,.202,.018,13327134,8);w.drum(0,-.695,0,.032,.098,9317422,6),w.flush();let C=$t(T,0,-.36,.15,1.99,16756808,.42),R=ri(e,g,.155,m,3.28,3.82,16695139,.11),A=$t(e,g,.78,m,2.72,7798753,0),L=0;return(I,P)=>{let F=P.focus===_&&P.state==="speak",k=P.gone.has(_),O=k&&P.history.includes(_),V=P.active===_&&["caught","miss"].includes(P.state),$=F?.68+.26*(1-Ye(P.age/1.3)):0;L=P.still||P.snapLights?$:Rt(L,$,1-Math.exp(-(F?32:12)*P.dt));let Y=L,he=P.subjects.length&&!P.subjects.includes(_)?Ye((P.shot-.17)/.55):0;S.position.y=.11-he*1.89,T.rotation.z=.112*Math.sin(I*1.8+1.1*_),C.material.opacity=k?.05:Math.min(1,(P.spoken.has(_)?.42:.24)+Y+.07*Math.sin(I*2+_)),C.scale.setScalar(1.5+Y*1.9),R.material.opacity=k?.09:.12+Y,A.material.opacity=F?Y*.44:0,y(O?V?Ye((P.age-(P.fixed?.23:1.51))/.42):1:0)}});for(let g=0;g<19;g++){let m=g/18,u=(g+1)/18,_=E=>[(E-.5)*14,2.26+5.34*(E-.5)**2,-4.72-.2*Math.cos(E*Ct)];if(r.beam(_(m),_(u),.017,3680056),g%2!==1)continue;let[p,y,M]=_(m),b=nt(e,p,y,M),S=_t(b);On(b,S,0,-.49,0,.76,16757590,!1),S.flush(!1),a.push(E=>b.rotation.z=.133*Math.sin(E*1.59+g))}return r.flush(),{floor:()=>.149,step(g,m){s(g,0,m),a.forEach(u=>u(g,m.state==="speak"?1-Ye(m.age):0)),v.forEach(u=>u(g,m))}}}var oc=[6.08,26.76,52.55,75.22,96.15];function QM(e,t=!1){if(t)return{power:0,rumble:-1};let i=Math.floor(e/119),r=e-i*119,n=oc.length-1;for(;n>=0&&oc[n]>r;)n--;if(n<0)return{power:0,rumble:-1};let a=r-oc[n],s=i*oc.length+n;return{power:a>=1.37?0:Ye(a/.17)*(1-Ye((a-.17)/1.2))**2,age:a,event:s,rumble:a>.83&&a<1.58?s:-1}}function e4(e){let t=ii(1204),i=[0,1,2].map(r=>{let n=[],a=(h,f,d,x,v)=>{let g=[[h,f,d]];for(let m=0;m<x;m++){let u=g[g.length-1];g.push([u[0]+(t()-.5)*v+.097,u[1]-.27-.36*t(),u[2]+t()*.072]),n.push(...u,...g[g.length-1])}return g},s=a(0,8,0,16,1.22);for(let h of[4,8,11])a(...s[h],4,1.54);let o=new ti;o.setAttribute("position",new Ht(n,3));let l=new Fl({color:12970751,transparent:!0,opacity:0,depthWrite:!1,blending:Gi,fog:!1}),c=new Kh(o,l);return c.position.set([1.73,-3.76,.06][r],.05,-9.07),e.add(c),c});return r=>{i.forEach((n,a)=>{n.visible=r.power>.01&&r.event%3===a,n.visible&&(n.material.opacity=r.power*.84*(1-Ye((r.age-.23)/.35)))})}}function t4(e,t,i,r,n,a){let l=[],c=[],h=[],f=nt(e,t,r,i),d=new ke(15058069),x=new ke(n),v=new ti;for(let u=0;u<=5;u++)for(let _=0;_<=11;_++){let p=_/11,y=u/5;l.push(0,0,0);let M=_<1||_===3||_===4&&u===2?d:x;if(c.push(M.r,M.g,M.b),_&&u){let b=u*12+_,S=b-1,E=S-11-1,T=E+1;h.push(b,S,E,b,E,T)}}v.setIndex(h);let g=new Ht(l,3);g.setUsage(on),v.setAttribute("position",g),v.setAttribute("color",new Ht(c,3));let m=new Pt(v,new ho({side:Xt,vertexColors:!0,flatShading:!0}));return m.frustumCulled=!1,f.add(m),u=>{let _=.54+.22*Math.sin(.93*u+a)+.19*Math.sin(1.85*u-.4*a);for(let p=0;p<=5;p++)for(let y=0;y<=11;y++){let M=y/11,b=p/5,S=1.47-.32*Math.sin(Math.PI*b),E=6.9*M-4.9*u+.33*b+a+.86*Math.sin(1.1*u);g.setXYZ(p*12+y,-M*(S-.079*Math.sin(E)-.04*b),-.633*b-.23*M*(.98-_)+M*.066*Math.cos(E),M*(.07+Math.sin(E)*.23+_*Math.cos(E*1.42)*.049))}g.needsUpdate=!0,v.computeVertexNormals()}}function q0(e,t,i){let r=[];for(let n of[-1,1]){let a=n*(i+1.04),s=-4.16+(n>0?.26:.05),o=n>0?2.72:2.51;t.drum(a,.14,s,.101,.29,1057075,8),t.drum(a,.41,s,.032,o-.29,11637090,7,.023),t.drum(a,o+.08,s,.063,.096,16767866,7,.039,!0),r.push(t4(e,a,s,o,n>0?14242109:13519422,n*3.66))}return n=>r.forEach(a=>a(n))}function i4(e,t){let i=ii(1326),r=t?910:1420,n=t?19:33,a=Array.from({length:r},()=>[(i()-.5)*n,i()*26-12.26,i()*13.4,8.1+3.7*i(),.082+i()*.257,i()]),s=new ti,o=new Qt(new Float32Array(r*6),3).setUsage(on);s.setAttribute("position",o);let l=[];for(let f of a){let d=.11+.69*f[5];l.push(d*.31,d*.49,d*.7,d*.07,d*.11,d*.19)}s.setAttribute("color",new Ht(l,3));let c=new Fl({vertexColors:!0,transparent:!0,opacity:.54,blending:Gi,fog:!1,depthWrite:!1}),h=new Kh(s,c);return h.frustumCulled=!1,h.renderOrder=5,e.add(h),(f,d,x)=>{if(h.visible=!d.still,!h.visible)return;let v=.24+.063*Math.sin(f*.91)+.031*Math.cos(f*.43);for(let g=0;g<r;g++){let[m,u,_,p,y]=a[g],M=(_+f*p)%13.4,b=12.64-M,S=m-v*(M-7),E=u+M*.047;o.setXYZ(g*2,S,b,E),o.setXYZ(g*2+1,S+v*y,b+y,E-.047*y)}o.needsUpdate=!0,c.opacity=(.53+x.power*.14)*(1-.34*d.shot)}}function X0(e,t){let i=i4(e,t),r=e4(e),n=null,a=-1;return(s,o)=>{n===null&&(n=s);let l=QM(s-n,o.still);return i(s,o,l),r(l),l.rumble>=0&&l.rumble!==a&&(a=l.rumble,o.onThunder?.()),l.power}}var Ui=1515573,fa=3359573,cc=9978426,un=13469516;var xs=16762216,Z0=12749918,K0=.001,J0=.156,uc=K0+J0,Ed=1.27,Ad=-4.65,Q0=.36,e1=47,Cd=.177;function r4(e,t,i,r,n){let a=i*r,s=a+i*1.09,o=On(e,t,s,uc,n,.87,xs,!0,!0),l=ri(e,o.position.x,uc+.006,o.position.z,3.18,3.18,16756050,.43),c={left:Math.max(-.5,(a-Ed-s)/l.scale.x),right:Math.min(.5,(a+Ed-s)/l.scale.x),low:Math.max(-.5,(n-Ad-(e1-1)*Q0-Cd)/l.scale.y),high:Math.min(.5,(n-Ad+Cd)/l.scale.y)},h=l.geometry=l.geometry.clone(),{position:f,uv:d}=h.attributes;for(let x=0;x<f.count;x++){let v=f.getX(x)<0?c.left:c.right,g=f.getY(x)<0?c.low:c.high;f.setXY(x,v,g),d.setXY(x,v+.5,g+.5)}l.userData.deckClip=c}function Y0(e,t,i,r=1){let{beam:n,block:a}=e;for(let o of[-1,1]){let l=t+1.06*o;n([l,.27,i],[t+.31*o,3.05,i],.14,12278070,!1,!0),n([l,.27,i-.7],[t+.31*o,3.05,i-.7],.14,12278070,!1,!0),n([t-.9,.8,i],[t+.42,2.64,i],.055,fa)}a(t,3,i-.36,1.95,.18,1.46,Ui),a(t-.64*r,3.18,i-.41,.61,.74,1.1,10240303),a(t-.64*r,3.37,i+.17,.37,.35,.05,16758602,0,!0);let s=(o,l=0)=>[t+r*(o*5.41-.62),3.38+o*2.4+l,i];for(let o of[0,.36])n(s(0,o),s(1,o),.071,un,!1,!0);for(let o=0;o<11;o++)n(s(o/11,o%2?.36:0),s((o+1)/11,o%2?0:.36),.046,cc);n(s(.08,.33),[t,5.6,i],.091,cc),n([t,5.6,i],s(.9,.38),.018,Ui),n(s(.98,.25),[t+r*4.68,4.1,i],.018,Ui),a(t+r*4.68,3.86,i,.19,.27,.16,un)}function n4(e,t){let{drum:n,block:a,beam:s}=t;n(-1.18,0,-6.23,1.7,.36,fa,14),n(-1.18,.36,-6.23,1.32,.52,7693157,12,1.22);for(let v=0;v<4;v++){let g=1.13-v*.102;n(-1.18,.88+v*.86,-6.23,g,.86,v%2?11877171:13686483,14,g-.1);let m=.91+v*.86;for(let u of[.05,1.28,-1.27]){let _=-1.18+g*Math.sin(u),p=-6.23+g*Math.cos(u);a(_,m+.18,p,.18,.45,.064,Ui,u),a(_+.04*Math.sin(u),m+.23,p+.04*Math.cos(u),.095,.31,.03,xs,u,!0)}}n(-1.18,4.32,-6.23,.77,.26,Ui,14,1.27),n(-1.18,4.58,-6.23,1.27,.09,14787412,14),n(-1.18,4.67,-6.23,.768,.89,15308343,16,.768,!0);for(let v=0;v<14;v++){let g=Ct*v/14,m=Ct*(v+1)/14,u=(_,p,y)=>[-1.18+y*Math.sin(_),p,-6.23+y*Math.cos(_)];s(u(g,4.88,1.13),u(m,4.88,1.13),.018,Ui),s(u(g,4.64,1.13),u(g,4.88,1.13),.023,Ui),v%2||s(u(g,4.68,.79),u(g,5.63,.79),.063,Ui)}n(-1.18,5.55,-6.23,1.06,.16,Ui,14),n(-1.18,5.71,-6.23,1.07,.82,cc,14,.16),n(-1.18,6.48,-6.23,.091,.4,un,7,.03);let o=nt(e,-1.18,5.135,-6.23),l=nt(o,0,0,.969),c=_t(l);c.block(0,-.247,-.085,.644,.49,.335,fa),c.block(0,-.216,.094,.526,.43,.047,un),c.block(0,-.164,.13,.432,.328,.029,16775116,0,!0),c.flush(!1);let h=nt(l,0,0,.15),f=$t(h,0,0,.017,3.83,16767124,.96),d=wt(),x=wt();return{source:d,halo:f,aim(v){e.worldToLocal(x.copy(v)),o.rotation.y=Math.atan2(x.x- -1.18,x.z- -6.23);let g=Math.hypot(x.x- -1.18,x.z- -6.23)-l.position.z;return l.rotation.x=Math.atan2(o.position.y-x.y,g),h.getWorldPosition(d),d}}}function Td(e,t,i,r,n,a){let{block:s,roof:o,beam:l}=e;s(t,0,i,r,n,2.75,a);for(let c=-2;c<=2;c++){let h=t+c*.17*r;s(h,.09,i+1.38,.058,n*.91,.096,7943983),s(h+.03,n+.03,i+.84,.039,.47,1.35,5465210,[.53,0,0])}s(t,.24,i+1.53,r+.12,.16,.17,7816515),s(t,.15,i+1.38,r+.07,.27,.14,fa),s(t,n-.2,i,r+.05,.21,2.83,Ui);for(let c=0;c<5;c++){let h=t+(c-2)*r*.19;s(h,.59,i+1.422,r*.138,n-.97,.094,Ui),c%3!==0&&(s(h,.73,i+1.478,r*.094,n-1.24,.039,xs,0,!0),s(h,n*.52,i+1.517,r*.097,.082,.037,fa))}o(t,n,i,r+.31,.85,3.19,r+.29,.21,3621979),s(t,n+.81,i,r+.43,.12,.26,un);for(let c=0;c<8;c++){let h=t+r*(c-3.5)/8;l([h,n,i+1.59],[h,n+.83,i+.11],.026,fa)}s(t+.23*r,n+.39,i-.2,.36,.94,.41,6895928)}function a4(e,t,i){let r=nt(e,t,-.61,i),n=_t(r);for(let a=-7;a<=7;a++){let s=Math.abs(a)/7,o=1.59-s**3*.89;n.block(0,0,.296*a,o,.43+.28*s,.302,Ui),n.block(0,.4+.28*s,.296*a,o,.12,.304,11817520),n.block(0,.52+.28*s,.296*a,o,.07,.304,13276506)}return n.block(0,.54,0,1.23,.76,1.46,8933444),n.block(0,.87,0,1.25,.31,1.48,xs,0,!0),n.block(0,1.19,0,1.43,.17,1.71,fa),n.block(.12,1.35,-.18,.43,.45,.47,11875636),n.beam([0,.64,1.06],[0,2.3,1.06],.039,13737570),n.beam([0,2.21,1.08],[0,.79,-1.83],.014,Ui),On(r,n,0,1.95,1.08,.44,xs,!1),n.flush(),a=>{r.rotation.y=-.46+Math.cos(a*.32)*.046,r.rotation.z=Math.sin(a*1.42)*.043,r.position.y=-.62+.049*Math.sin(a*1.84)}}function lc(e,t,i,r,n){e.block(t,i,r,n,n,n,10048306);for(let a of[-1,1])e.block(t+a*n*.41,i,r+n*.52,.081,n,.07,13079383),e.block(t,i+n*(.5+.39*a),r+n*.52,n,.089,.07,13603412);e.beam([t-n*.34,i+.07,r+n*.54],[t+n*.34,i+n-.07,r+n*.54],.071,15510883,!1,!0);for(let a=-1;a<2;a++)e.block(t+a*n*.33,i+n,r,n*.302,.023,n*.98,11892040)}function s4(e,t){let i=new la(.12,1.45,1,26,1,!0),r=new ei({transparent:!0,depthWrite:!1,side:Xt,blending:Gi,uniforms:{power:{value:.35}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float power;varying vec2 st;void main(){
  float a=(.062+.33*pow(st.y,1.92))*(.88+.12*cos(st.x*6.28))*smoothstep(.0,.125,st.y);
  gl_FragColor=vec4(.99,.85,.565,a*power);
  }`}),n=new Pt(i,r),a=wt(0,1,0);return e.add(n),(s,o)=>{let l=t.clone().sub(s);n.quaternion.setFromUnitVectors(a,l.clone().normalize()),n.scale.y=l.length(),n.position.copy(s).lerp(t,.5),r.uniforms.power.value=o,n.visible=o>.001}}function t1(e,t,i){let r=ii(901),n=_t(e),a=fs(e,464171,2711685,16756582,-.56,-13.5,!0),s=X0(e,t),o=t?2.89:4.69,{beam:l,block:c,drum:h}=n,f=q0(e,n,o);c(0,-1,-6.8,36,1.15,4.44,1976634),c(0,.09,-6.8,36,.18,4.56,3293261);for(let M=0;M<45;M++)c(M*.8-17.6,0,-4.52,.49,.23,.18,M%2?un:Ui);let d=nt(e,0,.08,-1.91);d.scale.set(1,.798,.652);let x=_t(d),v=n4(d,x);Td(x,1.96,-6.78,3.78,1.99,cc),Td(x,-5.51,-6.86,4.44,2.25,6374231),Td(x,10.08,-7.47,4.8,1.75,5325139),Y0(x,6,-6.46,-1),Y0(x,-9.36,-6.4,1);for(let M=-7;M<=7;M++){let b=M*1.77;M%3===0&&On(d,x,b,(.27-d.position.y)/d.scale.y,-4.69,.81,16763494,!0,!0),Math.abs(M)>3&&(lc(x,b,.269,-5.05,.81),M%3===0&&lc(x,b,1.08,-5.05,.71))}x.flush();let g=[];for(let M of[-1,1]){c(M*o,-.254,3.62,2.47,.29,16.95,4074293);for(let b=0;b<e1;b++){let S=Ad+Q0*b;c(M*o,K0,S,2*Ed,J0,Cd*2,Nt(b%2?7164512:8610134,.82+r()*.24));for(let E of[-1,1]){let T=M*o+E*1.11;c(T,.156,S,.028,.011,.041,un),b%5===1&&(h(T,-.9,S,.128,1.51,4730422,9),h(T,.44,S,.142,.097,12552791,9),h(T,.56,S,.133,.06,13146986,9))}if(b%5===1&&b<46){let E=M*(o+1.11),T=.459,w=[E,T-.26,S+.9];l([E,T,S],w,.029,Z0),l(w,[E,T,S+1.8],.029,Z0)}}for(let b=0;b<7;b++){let S=M*(o+1.62+r()*.45),E=1.4*b-1.45;b===3||b===4||(c(S,-.34,E,1.44,.46,1.35,7818040),lc(n,S,.13,E,.88),b===2&&lc(n,S,1.04,E,.64))}for(let b of[-3.7,3.32,9.31])r4(e,n,M,o,b);t||g.push(a4(e,8.9*M,2.25+M*1.3))}for(let M of[-2.79,9.37]){c(0,-.315,M,o*2,.36,1.48,5388354);let b=2*o-2.61,S=Math.round(b/.36);for(let E=0;E<S;E++)c((E-(S-1)/2)*b/S,.041,M,b/S-.009,.117,1.52,E%2?7492966:5588054);for(let E of[-1,1])for(let T=0;T<10;T++){let w=(T-4.5)*b/10;c(w,.167,M+E*.69,b/10,.048,.1,T%2?15643481:3880768)}}let m=i.map(M=>{let b=M.x-.89*M.side,S=M.z+.22;n.block(b,.16,S,.169,.24,.28,Ui);let E=nt(e,b,.4,S),T=_t(E);return T.block(0,0,0,.14,.16,.24,xs,0,!0),T.flush(!1),$t(E,0,.08,0,1.16,16763248,.5)});n.flush();let u=wt(i[0].x,.23,i[0].z),_=s4(e,v.source),p=$t(e,0,0,0,2.41,16759654,.43),y=ri(e,0,uc+.007,0,2.38,2.38,16764549,0);return{floor:()=>.188,step(M,b){let S=s(M,b);f(M),a(M,S,b),g.forEach(R=>R(M));let E=i[b.focus]||i[0],T=wt(E.x,.38,E.z);u.lerp(T,b.still||b.snapLights?1:1-Math.exp(-6.6*b.dt));let w=1-Ye(b.age/1.27);v.aim(u),_(u,(.61+w*.32)*(1-b.shot*.38)),p.position.copy(u),p.material.opacity=.29+w*.23,v.halo.material.opacity=(.63+.066*Math.sin(M*1.22)+w*.12)*(1-b.shot*.54),y.position.set(u.x,uc+.007,u.z);let C=Math.hypot(u.x-E.x,u.z-E.z);return y.material.opacity=b.focus<0?0:(.48+w*.24)*(1-Ye(C/.67)),m.forEach((R,A)=>{R.material.opacity=A===b.focus?.65:.05}),S}}}function i1(e){let t=nt(e.right,0,-.427,.028),i=nt(t),r=_t(i);r.block(0,-.087,.12,.148,.151,.52,3158335),r.block(0,.044,.166,.164,.125,.69,14082787),r.block(0,.072,.49,.142,.084,.134,5595770),r.block(0,.079,.57,.087,.072,.025,2303546),r.block(0,-.241,-.02,.118,.25,.151,6895149),r.block(0,-.153,.177,.063,.082,.11,un),r.block(0,.17,.426,.053,.036,.035,Ui),r.block(0,-.011,.055,.17,.061,.381,un),r.flush();for(let a of i.children)a.material=e.right.material;i.scale.setScalar(1.23),t.visible=!1;let n=nt(i,0,.084,.61);return{wrist:t,hand:i,tip:n}}function r1(e,t){let i=[];function s(p){t.block(p,.202+1.02,-3.13,.195,.55,.076,3351347);for(let T of[.202+1.071,.202+1.49])t.block(p,T,-3.13+.046,.091,.046,.027,12880970);t.beam([p,.202+1.16,-3.13],[p,.202+1.35,-3.13+.3],.046,3351347),t.beam([p,.202+1.31,-3.13],[p,.202+1.35,-3.13+.3],.037,3351347),t.beam([p,.202+.94,-3.13+.19],[p,.202+1.73,-3.13+.378],.058,7880755,!1,!0),t.drum(p,.202+1.285,-3.13+.272,.096,.106,3351347,8),t.drum(p,.202+1.58,-3.13+.353,.085,.197,3351347,8,.161),t.drum(p,.202+1.636,-3.13+.354,.126,.046,12880970,8,.142),t.drum(p,.202+1.764,-3.13+.365,.162,.069,3351347,8,.176);for(let T=0;T<5;T++){let w=T*Ct/5,C=.133*Math.cos(w),R=.133*Math.sin(w);t.drum(p+C,.202+1.791,-3.13+.36+R,.026,.109,12880970,5,.011)}let b=1.809+.202,S=$t(e,p,b+.239,-3.13+.418,2.52,16747301,.68),E=$t(e,p,b+.03,-3.13+.246,2.94,16349212,.31);i.push({x:p,y:b,z:-3.13+.356,halo:S,light:E,seed:i.length*2.37,power:1})}let o=new ti,l=new Qt(new Float32Array(1080),3).setUsage(on),c=new Qt(new Float32Array(l.array.length),3).setUsage(on);o.setAttribute("position",l),o.setAttribute("color",c),o.setAttribute("normal",new Qt(new Float32Array(l.array.length),3));let h=new Pt(o,new ln({vertexColors:!0,side:Xt}));h.frustumCulled=!1,e.add(h);let f=new ke(16732950),d=new ke(16755995),x=new ke(16766023),v=new ke(16774318),g=0,m=(p,y,M,b)=>{l.setXYZ(g,p,y,M),c.setXYZ(g,b.r,b.g,b.b),g++};function u(p,y,M,b,S,E,T,w){for(let R=0;R<5;R++){let A=Ct*R/5,L=Ct*(R+1)/5,I=p+S*Math.sin(A),P=M+S*Math.cos(A),F=p+S*Math.sin(L),k=M+S*Math.cos(L),O=y+.32*b,V=E*.23;m(I,y,P,T),m(F,y,k,T),m(I+V,O,P,T),m(I+V,O,P,T),m(F,y,k,T),m(F+V,O,k,T),m(I+V,O,P,T),m(F+V,O,k,T),m(p+E,y+b,M-.031,w)}}function _(p,y){g=0;for(let M of i){let{x:b,y:S,z:E,seed:T}=M,w=y.still?1:Ye((y.age-.118)/.315);y.state==="lose"?M.power=1-w:y.still||y.dt===0?M.power=1-y.loss:M.power+=(1-M.power)*(1-Math.exp(-7*y.dt));let C=.082*Math.sin(p*9.22+T)+.064*Math.sin(p*14.7+.71*T),R=Math.sin(2.36*p+.37*E)*.071+.049*Math.sin(p*6.34+T),A=M.power*1.055,L=A*(.558+C+y.march*.081),I=A*.129;M.halo.material.opacity=M.power*(.72+C+y.march*.15),M.light.material.opacity=M.power*(.29+C*.39),!(A<.008)&&(u(b,S,E,L,I,A*(.084+R),f,d),u(b-I*.695,S,E+.018,L*(.67-.96*C),I*.56,A*(-.071+R),d,f),u(b+I*.792,S,E+.041,L*(.49+.81*C),I*.47,A*(.086+R),x,d),u(b,S+.013,E+I*.74,L*.682,I*.608,A*(.032+R*.61),v,x))}h.visible=g>0,o.setDrawRange(0,g),g&&(l.needsUpdate=!0,c.needsUpdate=!0)}return{sconce:s,update:_}}function n1(e,t,i){let r=new ti,n=new Float32Array(t*56*9),a=new Float32Array(n.length),s=new Qt(n,3).setUsage(on),o=new Qt(a,3).setUsage(on),l=new Qt(new Float32Array(n.length),3);r.setAttribute("position",s),r.setAttribute("color",o),r.setAttribute("normal",l);let c=new Pt(r,new ln({vertexColors:!0,side:Xt}));c.frustumCulled=!1,e.add(c);let h=(i?[1183266,3019819,4594486,8793155,2496565,12272208]:[3156803,16048036,16773327,12695731,6842757,16755516]).map(v=>new ke(v)),f=0;function d(v,g,m,u){let _=h[u];for(let p of[v,g,m])s.setXYZ(f,p.x,p.y,p.z),o.setXYZ(f,_.r,_.g,_.b),f++}function x({x:v,y:g,z:m,yaw:u,bank:_,scale:p,beat:y,fold:M}){let b=Math.cos(u),S=Math.sin(u),E=Math.cos(_),T=Math.sin(_),w=(k,O,V)=>{let $=E*k-T*O;return{x:v+p*(b*$+S*V),y:g+p*(T*k+E*O),z:m+p*(b*V-S*$)}},C=w(0,.099,.241),R=w(0,-.141,.034),A=w(0,.129,-.073),L=w(0,.016,-.412),I=Math.sin(y),P=Math.cos(y-.43),F=1-M;for(let k of[-1,1]){let O=(N,me,Ae)=>w(k*N,me,Ae),V=O(.129,.01,.035),$=O(i?.125:.188,-.064,i?-.4:-.57);d(R,C,V,0),d(V,C,A,1),d(R,V,$,i?0:3),d(A,V,$,i?4:1),d(L,$,A,0),i?(d(O(.101,.048,.132),C,O(.119,.259,.092),0),d(O(.101,.052,.119),O(.115,.231,.106),A,2)):(d(O(.065,.066,.19),C,w(0,.046,.39),5),d(R,O(.061,-.205,0),O(.108,-.207,.065),0));let Y=(N,me,Ae)=>O(Rt(.09+(N-.1)*.086,N,F),Rt(.05-N*.106,me+(.26+.71*N)*I*N*.64,F),Rt(.08-N*.546,Ae+.11*N*P,F)),he=Y(.36,.204,.065),le=Y(.596,.29,.179),X=Y(1.04,i?.051:.172,-.269),ie=Y(.824,i?.033:.08,-.195),re=Y(.72,i?-.123:.043,-.348),fe=Y(.534,i?-.039:.013,-.213),K=Y(.421,i?-.174:.014,-.357),ee=Y(.285,-.091,-.224);d(V,he,ee,1),d(ee,he,le,i?1:2),d(ee,le,K,i?0:3),d(K,le,fe,i?1:3),d(le,fe,re,i?2:4),d(le,re,ie,i?1:0),d(le,ie,X,i?0:4);let oe=Y(.592,.248,.126);d(V,he,oe,2),d(he,le,oe,i?3:1),d(le,X,oe,i?3:4)}}return v=>{f=0;for(let g of v)g&&g.scale>.003&&x(g);c.visible=f>0,r.setDrawRange(0,f),f&&(s.needsUpdate=!0,o.needsUpdate=!0)}}var br=ii(143705),s1=Array.from({length:32},(e,t)=>({start:.46+t*.047+br()*.109,life:1.14+.41*br(),x:(br()-.5)*.51,y:1.886+.193*br(),z:-3.98-.14*br(),arc:2.81+br()*4.97,rise:.61+br()*2.48,side:t%2?-1:1,depth:4.38+br()*1.31,seed:br()*Ct,speed:21+br()*10,size:.167+br()*.119+(t%7===4?.076:0)}));function o4(e){let t=[];for(let i of s1){let r=(e-i.start)/i.life;if(r<0||r>1)continue;let n=Math.sin(r*9+i.seed),a=Ye((r-.06)/.69),s=i.size*(.68+.81*a)*Ye(r/.09)*(1-Ye((r-.813)/.187)),o=i.x+i.side*(i.arc*r**1.62+n*.17*a),l=i.y+1.39*r+i.rise*r**1.71+.133*a*Math.sin(14*r+i.seed),c=i.z+r*i.depth;t.push({x:o,y:l,z:c,scale:s,beat:r*i.speed+i.seed,fold:0,yaw:i.side*(.078+.47*a),bank:i.side*(.14+.29*n)})}return t}var a1=[[-1.65,3.32,-3.65],[1.65,3.32,-3.65],[-3.55,2.65,-5.61],[3.55,2.65,-5.61],[-.55,3.32,-3.65],[1.1,3.32,-3.65]];function l4(e){return[0,1,2,3].map(t=>{let i=11.6+t*.95,r=e/i+[.095,.017,.578,.857][t],n=Math.floor(r),a=(r-n)*i,s=t<2?t:4+t%2,o=t<2?3-t:2+t%2,l=a1[n%2?o:s],c=a1[n%2?s:o],h=3.11+t*.18,f=Math.min(1,a/h),d=Ye(f),x=Math.sin(f*Bt),v=Ye(f*8)*(1-Ye((f-.81)/.19)),g=x*(1.35+t*.22)+v*.072*Math.sin(e*10.4+t),m=Math.sign(c[0]-l[0]);return{x:Rt(l[0],c[0],d),y:Rt(l[1],c[1],d)+g+.075,z:Rt(l[2],c[2],d)+x*(1.69+.22*t),yaw:m*(.72+v*.52)+.13*Math.sin(e*1.84+t),bank:v*Math.cos(Bt*f)*.246,scale:.368+t*.021,beat:e*(11.38+t*.47)+t*.531,fold:1-v}})}function o1(e){let t=n1(e,s1.length,!0),i=n1(e,4,!1);return(r,n)=>{let s=(n.still?0:1-Ye(n.shot*2.2))*(1-Ye(n.loss*2));i(s>0?l4(r).map(o=>({...o,scale:o.scale*s})):[]),t(!n.still&&n.state==="lose"?o4(n.age):[])}}function l1(e,t){let i=-t-8;return-.28+Math.min(4,i*.206)+.56*Math.sin(e*.39+t*.33)+.26*Math.sin(e*.82-t*.27)+.33*Math.cos(e*.24-t*.69)}function c1(e){let t=nt(e),i=ii(2702),r=_t(t),{drum:n,beam:a,stone:s,tri:o}=r,l=(f,d,x,v,g)=>{n(f,d-.38*v,x,.081*v,1.19*v,3157303,5,.047*v);let m=4;for(let u=0;u<m;u++){let _=(.56-.083*u)*v,p=d+(.18+.38*u)*v,y=i()*Bt;n(f,p,x,_,v*(.81-.031*u),Nt(g,.82+u*.136),7,_*.09,!1,y),n(f,p-.07*v,x,_*.65,v*.11,Nt(g,.57),7,_*.97,!1,y)}},c=(f,d,x,v,g)=>{n(f,d-.37,x,.136*v,1.48*v,4928561,5,.073*v);for(let m=0;m<5;m++){let u=m*Ct/5,_=f+Math.cos(u)*v*.41,p=x+Math.sin(u)*v*.44;a([f,d+.36*v,x],[_,d+.87*v,p],.041*v,3681589),s(_,d+(1.06+i()*.31)*v,p,.54*v,.65*v,.61*v,Nt(g,.82+i()*.42),u)}s(f,d+1.52*v,x,.724*v,.72*v,.71*v,Nt(g,1.38),.29)};for(let f=-30;f<30;f++)for(let d=0;d<21;d++){let x=(g,m)=>[g*1.55,l1(g*1.55,-7.3-m*1.36),-7.3-m*1.36],v=Nt(d<3?4607285:1851205,.8+i()*.4);o([x(f,d),x(f+1,d),x(f+1,d+1)],v),o([x(f+1,d+1),x(f,d+1),x(f,d)],v)}let h=[{z:-22,h:2.19,t:[2504275,2570581,3230050],step:2.25},{z:-18.4,h:2.08,t:[2374222,2048075,3560298],step:1.87},{z:-15.45,h:1.85,t:[1786184,1261123,2511708],step:1.37},{z:-13.12,h:1.72,t:[2115396,3434078,1851717],step:1.14},{z:-11.28,h:1.51,t:[2318667,2314572,2643027],step:1.05},{z:-9.55,h:1.23,t:[3428161,4285255,6321990],step:1.18}];for(let[f,d]of h.entries())for(let x=-28;x<28;x+=d.step*(i()*.43+.78)){let v=d.z+i()*1.33-.5,g=l1(x,v)-.15,m=d.h*(.54+i()*.58+Math.abs(Math.sin(x*.47))*.3),u=d.t[Math.floor(i()*3)];f>2&&i()<.23&&Math.abs(x)>3.8?c(x,g,v,m*.92,i()>.5?10764330:11363113):l(x,g,v,m,u)}for(let f of[-1,1])for(let d=0;d<42;d++){let x=f*(11+i()*13),v=-7.5+i()*5.4,g=.69+i()*1.78;s(x,-.44,v,g*1.31,g*.96,g*1.34,4542794,d),d%6===0?c(x,.31,v,g*.72,12609585):l(x,.12,v,g*.78,d%2?2311236:3366226)}r.flush(!1)}var dc=11569266,_s=16768930,h1=16761699,lr=14660708,c4=2574195,d1=2303044,u4=3746881,h4=7970130,wo=[6247523,5785172,7953764,7692139,9663331];function pa(e,t,i,r,n,a,s,o=!1){let{drum:l,box:c,block:h,beam:f}=e,d=10,x=i+a;l(t,i,r,n*1.12,.41,8938588,d,n),l(t,i+.4,r,n,a-.38,13872518,d,n*.91),l(t,x-.32,r,n*.96,.095,14922603,d,n*1.04),l(t,x-.1,r,n*1.05,.16,_s,d,n*1.18),l(t,x+.06,r,n*1.19,.14,d1,d,n*1.26),l(t,x+.18,r,n*1.26,.09,lr,d,n*1.25);for(let g=0;g<d;g++){let m=(g+.5)*Ct/d,u=Math.cos(m),_=Math.sin(m),p=t+n*.9*_,y=r+n*.9*u;h(p,x-n*1.38,y,n*.25,n*.88,n*.05,u4,m),(g%3||o)&&h(p+_*.027,x-n*1.29,y+u*.027,n*.13,n*.65,n*.052,h1,m,!0),a>2.55&&(h(p,x-n*2.5,y,n*.21,n*.47,n*.11,6047829,m),h(p+_*.065,x-n*2.5,y+u*.065,n*.08,n*.4,n*.03,16760938,m,!0))}for(let g=0;g<3;g++)l(t,i+.5+g*.27,r,n*(1.01-g*.008),.038,11831657,d);for(let g=0;g<d;g+=2){let m=Ct*g/d;h(t+n*.977*Math.sin(m),i+.06,r+n*.977*Math.cos(m),.12,a-.37,.16,14335125,m)}let v=x+.27;l(t,v,r,n*1.25,s*.26,c4,d,n*.77),l(t,v+.26*s,r,n*.79,s*.68,3101827,d,n*.11);for(let g=0;g<4;g++){let m=.29+g*.143,u=n*(.8-(m-.26)*1.016);l(t,v+m*s,r,u+.025,.057,4612487,d,u+.015)}l(t,v+.94*s,r,n*.145,.2,lr,d,.01);for(let g=0;g<d;g+=2){let m=g*Ct/d,u=(_,p)=>[t+Math.sin(m)*n*p,_,r+Math.cos(m)*n*p];f(u(v,1.252),u(v+s*.26,.795),.018,lr),f(u(v+s*.26,.795),u(v+s*.94,.11),.016,lr)}return l(t,v+s,r,.025,o?.72:.29,16170337,6,.018),v+s}function d4(e,t,i,r,n,a){let{block:s}=e;s(t,r,a,i,n,1.44,dc),s(t,r+n-.18,a,i+.1,.15,1.54,_s),s(t,r+n-.4,a,i+.11,.12,1.58,9267029);for(let l=0;l<6;l++)for(let c=0;c<12;c++){if((l+5)*(c+11)%4===0)continue;let h=t-i/2+(c+.5+l%2*.38)*i/12;s(h,r+.12+l*.34,a+.721,.46,.31,.022,Nt(11834240,.81+(c+36)*l%13*.028))}let o=Math.max(1,Math.round(i/.64));for(let l=0;l<o;l++){let c=t-i/2+(l+.5)*i/o;s(c,r+n,a+.54,.36,.42,.46,14859405),l%2===1&&(s(c,r+.55,a+.735,.14,.68,.06,4666440),s(c,r+.68,a+.77,.066,.45,.04,16495441,0,!0),s(c-.54,r,a+.81,.18,n-.45,.29,13411451))}}function u1(e,t,i,r,n,a,s){e.block(t,i-a,r,n,a,.044,s),e.tri([[t-n*.5,i-a,r+.001],[t+n*.5,i-a,r+.001],[t,i-a-.35,r+.001]],s),e.block(t,i,r,n+.24,.08,.12,lr);for(let l of[-1,1])e.block(t+l*(n*.5-.04),i-a,r+.031,.033,a,.023,lr);let o=i-a*.49;e.tri([[t,o+.28,r+.034],[t-.129,o,r+.034],[t,o-.28,r+.034],[t+.129,o,r+.034]],_s,!0),e.block(t,o-.02,r+.04,.43,.04,.025,lr)}function f4(e,t,i){let{block:n,drum:a,beam:s}=t;for(let b of[-1,1]){d4(t,5.8*b,6,.33,2.66,-4.65-1.5),pa(t,5.72*b,.24,-4.65-1.33,.88,3.26,1.46),pa(t,9.83*b,.09,-4.65-1.98,1.1,3.14,2),pa(t,3.5*b,.37,-4.65-2.37,.62,3.65,1.83),n(1.96*b,.31,-4.65,1.16,3.25,2.35,12884597),n(1.7*b,.33,-4.65+1.26,.32,2.14,.44,15710845),n(1.7*b,2.28,-4.65+1.25,.48,.18,.62,_s),n(1.64*b,.28,-4.65+1.3,.47,.35,.61,dc);let S=pa(t,2.58*b,.34,-4.65+.05,.72,3.12,1.67);i.push(yo(e,2.58*b,S+.32,-4.65,11872056,.76,.32,b)),u1(t,b*2.58,3.02,-4.65+.82,.65,1.17,9450308)}n(0,3.15,-4.65,3.8,.6,2.84,11831141),n(0,3.74,-4.65,4.52,.19,2.45,12292202),t.roof(0,3.92,-4.65-.1,4.19,1.21,1.85,3.51,.16,2111589),n(0,5.13,-4.65-.12,3.77,.08,.19,lr);for(let b=-2;b<=2;b++){let S=b*.73;n(S,4.02,-4.65+.71,.38,.52,.21,13078627),n(S,4.14,-4.65+.84,.18,.29,.065,h1,0,!0),t.roof(S,4.54,-4.65+.68,.52,.26,.61,.12,.18,3161438)}for(let b of[-1,1])u1(t,b*1.85,3.78,-4.65+1.32,.54,1.31,10039602);t.tri([[-.25,3.55,-4.65+1.57],[0,3.81,-4.65+1.57],[.25,3.55,-4.65+1.57],[0,3.26,-4.65+1.57]],16764785,!0);for(let b=-3;b<=3;b++)n(b*.55,3.91,-4.65+1,.33,.32,.52,13014897);n(0,3.385,-4.65,3.04,.2,2.27,12028529);for(let b=0;b<21;b++){let S=Bt*b/21,E=Bt*(b+1)/21,T=(w,C)=>[C*Math.cos(w),2.02+C*Math.sin(w),-4.65+1.465];t.tri([T(S,1.36),T(S,1.6),T(E,1.6),T(E,1.36)],b%2?16305807:13931367)}ps(t,0,1.99,-4.65+1.175,1.36,.28,.5,16306331,17);let o=nt(e),l=_t(o),c=-4.65-.5;l.block(0,.21,c,2.78,3.09,.12,13525293,0,!0);for(let b=0;b<8;b++)l.block(0,.293+b*.075,-4.65+.82-b*.175,2.67,.091,.191,Nt(16762485,.74+b*.045),0,!0),l.block(0,.369+b*.075,-4.65+.921-b*.175,2.5,.016,.015,16768920,0,!0);let h=[];for(let b=0;b<25;b++){let S=Bt*b/24;h.push([1.12*Math.cos(S),1.96+1.12*Math.sin(S),c+.08])}l.tri(h,16764006,!0),l.block(0,.86,c+.063,2.23,1.11,.04,16762213,0,!0);let f=[];for(let b of[-1,1]){for(let w=0;w<3;w++){let C=b*(.69+.237*w);l.block(C,.865,c+.147,.11,1.24-.053*w,.099,11818795),l.block(C,.87,c+.204,.027,1.18,.021,16771730,0,!0)}let S=nt(e,b*1.332,.285,-4.65+1.112);f.push({leaf:S,sign:b});let E=_t(S),T=-b;for(let w=0;w<7;w++){let C=(w+.5)*.19,R=1.77+Math.sqrt(Math.max(.025,1.355**2-(1.332-C)**2));E.block(T*C,0,0,.19,R,.115,w%2?6896948:7685688),E.block(T*(C-.092),.002,.06,.009,R-.004,.011,4926514)}for(let w=0;w<3;w++){E.block(T*.664,.22+w*.72,.082,1.328,.103,.078,3220787);for(let C of[.185,.53,.89,1.18])E.block(T*C,.238+w*.72,.131,.064,.064,.035,lr)}E.block(T*1.301,0,.08,.058,3.08,.071,lr),E.drum(T*1.1,.897,.156,.086,.155,lr,6),E.flush()}for(let b=0;b<8;b++){let S=b*Bt/4,E=(T,w)=>[w*Math.cos(T),1.95+w*Math.sin(T),c+.177];l.tri([E(S,0),E(S-.28,.253),E(S,b%2?.39:.606),E(S+.28,.253)],16773045,!0)}l.flush(!1);let d=o.children.map(({geometry:b,material:S})=>{let E=b.getAttribute("color"),T=E.array.slice(),w=new Float32Array(T.length);for(let C=0;C<T.length;C+=3){let R=T[C+1],A=b.getAttribute("position"),L=A.getY(C/3),I=A.getX(C/3),P=(1-.49*Math.min(1,Math.abs(I)/1.2))*(1-.21*Math.min(1,Math.abs(L-1.65))),F=R>.79,k=R>.68;w[C]=S.isMeshBasicMaterial?F?.045:k?.97:(.082+1.43*R*R)*P:.078,w[C+1]=F?.002:k?.089:.006+.016*R,w[C+2]=F?.018:k?.052:.031+.033*R}return{paint:E,gold:T,crimson:w}}),x=-1,v=new ke(16719941),g=new ke(16749363),m=$t(e,0,2.52,-4.65+1.61,5.38,16713254,0),u=[-1,1].map(b=>$t(e,b*1.17,1.77,-4.65+1.57,2.14,16714274,0));for(let b=0;b<11;b++){let S=Ct*b/11,E=Ct*(b+1)/11,T=(w,C)=>[Math.cos(w)*C,4.59+Math.sin(w)*C,-4.65+.98];t.tri([T(S,0),T(S,.42),T(E,.42)],b%2?14977848:16768124,!0),s(T(S,.43),T(E,.43),.047,lr),s(T(S,.05),T(S,.4),.022,d1)}for(let b of[-1,1]){for(let S=0;S<4;S++){let E=b*(3.21+S*.62);n(E,.33,-4.65-.68,.42,1.71,.21,6768199),n(E,.58,-4.65-.56,.28,1.27,.1,3745081),n(E,.66,-4.65-.503,.17,1.07,.04,16757580,0,!0),n(E,1.15,-4.65-.473,.19,.061,.03,7422516),ps(t,E,2.05,-4.65-.67,.18,.057,.25,_s,7)}for(let S=0;S<23;S++){let E=b*(2.92+S*.19),T=1.81+.3*Math.sin(S*.73);S%4&&t.stone(E,T,-4.65-.71,.17,.42+.14*(S%3),.17,S%3?4544306:8623432,S*.41)}}let _=$t(e,0,1.58,-4.65+1.63,5.1,16753203,.1),p=ri(e,0,.39,-4.65+2.38,5,4,16756304,.24),y=new Fm(16749363,4.5,6,1.35);e.add(y),y.position.set(0,1.9,-4.65+2.35),n(-.44,.44,-4.65-2.22,4.75,3.83,2.29,dc),t.roof(-.44,4.23,-4.65-2.22,4.92,.68,2.4,4.49,.1,3425643),pa(t,1.22,.54,-4.65-2.57,.74,3.72,1.87);let M=pa(t,-.74,.32,-4.65-1.8,.96,4.98,1.96,!0);return i.push(yo(e,-.74,M+.72,-4.65-1.8,12595768,1.27,.5)),pa(t,-1.23,.31,-4.65-3.22,.52,3.8,1.24),(b,S,E,T,w)=>{if(E!==x){for(let{paint:A,gold:L,crimson:I}of d){for(let P=0;P<L.length;P++)A.array[P]=Rt(L[P],I[P],E);A.needsUpdate=!0}x=E,y.color.copy(g).lerp(v,E),_.material.color.copy(y.color),p.material.color.copy(y.color)}for(let{leaf:A,sign:L}of f)A.rotation.y=-L*S*1.448;let C=w?0:Ye((T-.14)/.61)*(1-Ye((T-1.13)/1.47)),R=E*S*(.63+.33*C+(w?0:.04*Math.sin(b*5.4)));_.material.opacity=(.111+.37*S)*(1-.7*E),p.material.opacity=.16+S*.68,m.material.opacity=R*.35,u.forEach(A=>A.material.opacity=R*.3),y.intensity=2+S*(8.15-3.1*E)+R*4.4}}function hc(e,t,i,r,n,a){e.drum(t,i,r,.12*n,n*.7,4664628,6);let s=a(),o=s>.72?[1453628,1593420,2650196]:s>.26?[1455672,2122583,5870940]:[2702660,3234640,5864257];for(let l=0;l<3;l++)e.drum(t,i+(.29+l*.46)*n,r,(.65-.12*l)*n,(.99-.07*l)*n,o[l],7,0,!1,a()*.82)}function p4(e,t,i,r,n,a){e.drum(t,i,r,.19*n,n*1.46,7355698,6,.12*n);for(let s=0;s<5;s++){let o=s*Ct/5,l=Math.cos(o)*.51*n,c=Math.sin(o)*.52*n;e.beam([t,i+.66*n,r],[t+l,i+1.32*n,r+c],.074*n,6108463),e.stone(t+l,i+1.45*n,r+c,.71*n,.7*n,.74*n,s%2?12143661:14709293,o)}e.stone(t,i+1.94*n,r,n*.91,.79*n,n*.9,15834425,.22);for(let s=0;s<5;s++)e.stone(t+(a()-.5)*n*1.55,i+(1.82+a()*.4)*n,r+(a()-.5)*n*1.6,n*.39,n*.31,n*.45,16760149,s)}function f1(e,t){c1(e);let i=_t(e),r=ii(181),n=[],a=r1(e,i),{block:s,drum:o,beam:l}=i,c=fs(e,869984,4230297,16562544,-.77,-9.95),h=nt(e,0,.07,0),f=_t(h),d=f4(h,f,n),x=o1(e);for(let p of[-1,1])a.sconce(p*2.054);f.flush(),h.scale.set(1,.766,1),s(0,-2.3,-6.24,22,2.61,5.54,7821413),s(0,.24,-5.15,20,.09,4.2,10912103);for(let p=0;p<11;p++){let y=.34-p*.026;for(let M=-2;M<=2;M++)s(M*1.01,y-.15,-3.18+.34*p,.995,.15,.33,Nt(14923136,.83+r()*.21));s(0,y+.012,-3.18+.34*p,2.69,.012,.338,8991549);for(let M of[-1,1])s(1.178*M,y+.026,-3.18+.34*p,.053,.012,.336,14987105);for(let M of[-1,1])p===2||p===3||(s(M*2.61,y-.38,-3.18+p*.34,.32,.63,.35,9925471),s(M*2.61,y+.23,-3.18+p*.34,.39,.12,.35,15118464))}for(let p of[-1,1]){let y=t?4.82:6.52,M=.5*(y+2.45);s(M*p,-.74,-2.55,y-2.4,.95,2.13,7229522);for(let b=0;b<5;b++){let S=-3.41+b*.416;s(p*M,.143,S,y-2.45,.14+(4-b)*.02,.403,b%2?11637880:11438196)}s(p*M,.126,-1.39,y-2.45,.27,.22,14267261);for(let b=0;b<5;b++){let S=p*(2.86+b*(y-3.26)/4);s(S,.32,-1.38,.22,.26,.21,13410418)}ri(e,p*(y-.9),.357,-2.4,2.82,2.16,16760648,.22)}let v=t?4.94:8.44,g=t?11.35:9.3;s(0,-1.43,(g+.02)*.5,v*2,1.48,g+.18,7498072),s(0,.033,(g+.02)*.5,v*2,.046,g+.18,6516300);let m=Math.ceil(g/.58);for(let p=0;p<m;p++){let y=.18+p*.58;for(let M=-11;M<=11;M++){let b=(M+(p%2?.5:0))*.805;if(Math.abs(b)>v-.31)continue;let S=Math.abs(b),E=S<2.09||[.8,4.45,7.86].some(C=>Math.abs(y-C)<1.15),T=E?10649712:6709611,w=Math.abs(S-2.13)<.29;S>v-1.3&&!E&&r()<.43||s(b,.076,y,.804,.04+r()*.013,.578,Nt(w?11769461:T,.86+r()*.24))}}for(let p=0;p<18;p++)for(let y of[-1,1]){let M=.34+p*.523;if(M>g)continue;let b=y*1.62;s(b,.132,M,.038,.008,.52,12883552),p%3===0&&s(b,.137,M,.144,.01,.144,14922852,.78539)}let u=t?4.3:3.83;for(let p=0;p<8;p++){let y=p*Bt/4,M=(S,E,T)=>[S*Math.sin(y+E),T,u+S*Math.cos(y+E)],b=p%2?1.31:1.89;i.tri([M(.09,0,.14),M(.62,-.4,.14),M(b,0,.14)],11175783),i.tri([M(.09,0,.14),M(b,0,.14),M(.62,.4,.14)],7624536)}for(let p of[-1,1]){for(let y=0;y<21;y++){let M=-6.95+y*.93,b=p*((M<-.4?10.4:v)+r()*.9),S=M<-.4?1.23:r()*.53;i.stone(b,S-1.7,M,1.6,1.82,1.9,wo[y%5],r()*Bt),i.stone(b,S-.06,M,1.15,.34,1.62,Nt(h4,.77+r()*.28),y),(y+(p<0?1:0))%6===1?p4(i,b+p*.37,S,M,.89+r()*.46,r):y%4!==2&&hc(i,b+p*.31,S,M,.75+r()*.72,r)}for(let y=0;y<13;y++){let M=p*(3.3+y*.8);i.stone(M,-.58,-4.18,1.04,1.26,1.09,wo[y%wo.length],r()*3),y%3===1&&M*p>6&&hc(i,M,.49,-4.12,.6+r()*.48,r)}for(let y=0;y<11;y++){let M=.62+y*.89;if(M>g)continue;let b=p*(v-.19);if(s(b,.09,M,.31,.25,.83,8480340),s(b,.34,M,.36,.06,.85,13019e3),y%3===1)for(let S=0;S<8;S++){let E=r()*6.28,T=r()*.63;i.stone(b+Math.sin(E)*T,.26,M+Math.cos(E)*T,.24,.24,.2,Nt(6920536,.7+r()*.5),E)}}for(let y of[.35,3.62,6.93,9.9]){if(y>g)continue;let M=p*(v-.38);s(M,.1,y,.47,.7,.48,dc),s(M,.8,y,.56,.11,.58,_s)}for(let y=0;y<80;y++){let M=p*(v-1.07+r()*1.35),b=r()*g,S=.12+r()*.19;i.stone(M,.126,b,.085,S,.1,r()<.25?16169030:6782542,r()*Ct)}for(let y=0;y<24;y++){let M=p*(1+r()*12);if(i.stone(M,-.99,g+.1+r()*1.8,1.4,1.06+r(),1.79,wo[y%5],r()*Ct),y%6===0){let b=r()+.74,S=!t&&Math.abs(M)<v;hc(i,M,.06,g+1.22,S?.26*b:b,r)}}}for(let p=0;p<27;p++){let y=(r()>.5?1:-1)*(10.8+r()*11),M=r()*13-7;i.stone(y,-.59,M,2,1.3+r()*2,2.8,wo[p%4],r()*Ct),hc(i,y,1.4,M,.77+r()*1.1,r)}i.flush();let _=[];for(let p=0;p<10;p++){let y=(p%2?1:-1)*(.68+r()*.39);ri(e,y,.27,-1.7+r()*.47,.49,.36,16764015,.14)}for(let p=0;p<8;p++){let y=-.16-p*.365,M=xd(y)+.048,b=ri(e,0,M,y,1.5,.42,16760656,0);_.push(b)}return{floor:xd,step(p,y){c(p);let M=y.gate||0;d(p,M,y.loss,y.age,y.still),x(p,y),a.update(p,y),n.forEach(b=>b(p)),_.forEach((b,S)=>b.material.opacity=Ye(y.march*1.6-S*.085)*(.46+M*.42)*(1-y.loss))}}}var ma=[{sky:12111615,bounce:12940649,key:16765847,fog:12287364,accent:16761417,light:2.49,ambient:1.03},{sky:7916287,bounce:16755826,key:16766098,fog:480106,accent:6422495,light:1.91,ambient:1.27},{sky:9484525,bounce:6314640,key:10076668,fog:1585738,accent:16758113,light:1.31,ambient:1.08}];function p1(e,t){let i=new as,r=new Nn(-12,12,8,-8,.05,120),n=new ss(16770748,2.2),a=wt(),s=new ke,o=new ke,l=null;n.castShadow=!0,n.shadow.mapSize.set(1024,1024),Object.assign(n.shadow.camera,{left:-14,right:14,top:14,bottom:-14,near:1,far:48}),n.shadow.bias=-36e-5,n.shadow.normalBias=.022;let c=new Bl(14939391,15438952,1.9),h=new ss(9364223,1.63);h.position.set(4,8,11),i.add(n,c,h);let f=0,d=0,x=0,v=0,g=1,m=!1,u=!1,_=0,p=null,y=0,M=0,b=null,S="",E,T,w,C,R=[],A=[],L=[],I="",P=0,F=-1,k=new Set,O=[],V=[],$=new Set,Y=[],he=0,le=0,X=0,ie=0,re=!1,fe=0,K=null,ee=null,oe=!1,N=0,me=null,Ae=!1,Fe=0,ye=0,rt=0,Re=0,Pe,gt=[],De=null,Mt=-9,H=0,U=null,Q=-1,ce=[],de=null,ue,ze=!1,Me=!0,je=w0(),qe=()=>m?.012:y===0?.097:.038,_e=[f1,j0,t1];function we(j){let Se=j.clone().project(r);return{x:(Se.x+1)*f*.5,y:(1-Se.y)*d*.5}}function Ke(){re=!1,le=qe(),ie=0}function We(){gt=L.map(W=>({i:W,x:R[W].target.x,height:R[W].height,radius:R[W].radius})),Pe=P0(f,d,g,m,u,y,gt,he);let j=(x+7)/d,Se=(v-24)/d,D=Math.max(...A.map(W=>W.z)),B=Math.sin(Pe.pitch)*D*g/d;Pe.horizon=Math.min(Pe.horizon+.038,Se-B-.012),Pe.top=j,Pe.bottom=Se,Pe.screenFocus=(j+Se)*.5+.034,Pe.targetH=Math.max(Pe.targetH,2.55/Math.max(.36,(Se-j)*.75)),De&&(De.eye=pt(De.ids))}function Le(j,Se,D=0){if(oe||Ae){me=null,N=0;return}if(Math.abs(j-N)<1e-4){me=null,N=j;return}me={from:N,to:j,span:Se,start:_+D}}function pt(j){return F0(Pe,y,j.map(Se=>({i:Se,...A[Se],height:R[Se].height,radius:R[Se].radius})))}function q(j){if(oe||Ae)return;if(!j){if(!De)return;if(N<.001){N=0,De=me=null;return}(me?.to!==0||me.start>_)&&(Le(0,Math.max(.24,.48*N)),me&&(me.eye=K));return}Ke();let Se=pt(j.ids),D=!!(De&&K&&N>5e-4),B=j.action==="speech",W=D?z0(K,Se):B?.92:Math.max(1.14,1.02+Math.abs(Se.angle-Pe.yaw)*.49);De={...j,eye:Se,span:B?1.02:W},D?me={from:N,to:1,start:_,span:W,eye:K}:(N=0,Le(1,W,B?.045:.09))}function Ue(){if(!me||_<me.start)return;let j=Ti((_-me.start)/me.span);me.progress=sc(j),N=Rt(me.from,me.to,me.progress),!(j<1)&&(me=null,N===0?De=null:De&&Le(0,De.span+.135,De.hold))}function Ee(){Pe.yaw=he;let j=Md(Pe,y===0&&!De?N:0);if(U0(j,(he-qe())*(1-N),y===0&&M>=6,X*(1-N),m),y===0&&!De&&ye>0){let W=ye*Fe*N;j.height*=1+(m?.047:.236)*W,j.ty+=(m?.19:.405)*W}let Se=me?.eye,D=me?.recover,B=D&&_<D.start+.44?Sd(D.eye,j,sc((_-D.start)/.44)):Se?Sd(Se,me.to===1&&De?De.eye:j,me.progress||0):De?O0(j,De.eye,N):j;K=B,k0(r,B),i.fog&&(i.fog.color.set(y===0?7828106:ma[y].fog),i.fog.near=B.depth+(y===0?1.7:1.84),i.fog.far=B.depth+(y===0?17:20))}function Ve(j,Se,D=!0){let B=w.floor(Se.z,Se.x);j.root.position.set(Se.x,B,Se.z),j.home=wt(Se.x,B,Se.z),j.face=-Math.atan2(Se.x,8)*.74,j.facing=j.root.rotation.y=j.face,j.target=j.home.clone(),j.start=j.home.clone(),j.mark.position.set(0,.015,0),j.motion=null}function xe(){T&&ms(T),T=nt(i),E=pd();let j=ma[y];c.color.set(j.sky),c.groundColor.set(j.bounce),c.intensity=j.ambient,n.intensity=j.light,l=null,h.intensity=y===0?1.91:1.68,h.color.set(y===0?10220031:y===1?8899071:16765081),i.fog=new Mm(j.fog,47.7,69.5),C=H0(T,y,m),A=g0(y,M,m),w=_e[y](T,m,A),R=A.map((Se,D)=>{let B=b.seats[D].avatar>=0,W=ec(T,b.seats[D].avatar,x0(y,M,m),y===2);W.i=D,W.vacant=!B;let J=new sa().setFromObject(W.body,!0);return W.height=J.max.y,W.radius=Math.max(.526,(J.max.x-J.min.x)*.55),y===0&&(W.props=B0(W)),y===2&&(W.gun=i1(W)),W.shadow=ri(W.root,0,.012,0,1.34,.89,1839653,.64,!0),W.mark=ri(W.root,0,.03,0,2.9,2.46,j.accent,0),Ve(W,Se),W}),pe=$t(T,0,y===0?1.18:1.37,y===0?-3.16:-3.85,5.34,j.accent,0),ce=[]}let pe;function $e(j,Se,D,B,W=!1){if(!(j>0&&Se>0))return;let J=m;f=j,d=Se,x=Math.max(0,D),v=d-Math.max(0,B);let G=W?d+Math.min(214,f*.54):d;m=f/G<.815||f<535&&f<G*1.03,u=d<665,g=Math.min(_0(f,G),(v-x-29)/12.8),g=Math.max(8,g),b&&(J!==m?(xe(),ji()):We())}function Qe(j,Se=!1){let D=j?v0(L.length,m):L.map(G=>R[G].home),B=R.map(G=>G.root.position.clone()),W=D.map(G=>wt(G.x,w.floor(G.z,G.x),G.z)),J=Se||oe?null:yd(B,L,W,m);fe=0,L.forEach((G,ne)=>{let ge=R[G];if(ge.start.copy(B[G]),ge.target.copy(W[ne]),ge.motion=null,ge.hello=null,!J)ge.root.position.copy(ge.target);else{let ve=J.get(G);ge.motion={trip:ve,at:_},fe=Math.max(fe,ve.delay+ve.duration)}})}function Gt(j=!1){L.sort((Se,D)=>vd(A[Se],A[D])),Qe(!0,j)}function Et(){Ke(),he=qe(),X=N=0,me=De=K=null,p=null}function ji(){Et(),Me=!0,ze=!1,P=_-12,fe=H=0,Mt=-9,U=null;for(let j of R)Ve(j,A[j.i]),j.hello=j.ping=null,j.fadeLevel=0;E=pd(),I=nc(b),b.departure&&!b.verdict&&Gt(!0),b.verdict&&(ze=!0),Fe=rt=["win","lose"].includes(I)?1:0,ye=Re=I==="lose"?1:0,We()}function Ri(j){I=j,Re=ye,rt=Fe,P=_}function qr(){Ke();let j=!!De&&N>.001;if(Gt(oe),We(),Ri("march"),De=null,oe||Ae)return;if(j){for(let D of L)R[D].motion.at+=.46;fe+=.46}let Se=N0(Pe,gt,fe,(D,B)=>{let W=R[D.i];return W.motion?So(W.motion.trip,Math.max(0,B+_-W.motion.at)):W.target},w.floor);j&&(N=0,me=null),Le(1,Se.span,Math.max(j?.48:0,Se.delay)),j&&(me.recover={eye:K,start:_}),fe=Math.max(fe,Se.span+Se.delay)+.08}function Ws(){ze=!0;let j=L.slice().sort((D,B)=>vd(A[D],A[B]));if(L=j,!j.length)return;try{Qe(!1,oe)}catch{for(let D of j)Ve(R[D],A[D]);return}let Se=Math.max(1,fe/1.38);for(let D of j)if(R[D].motion){let B=R[D].motion.trip;B.duration/=Se,B.delay/=Se}}function js(){(N||De||me)&&Et();for(let j of R)(j.motion||j.root.position.distanceToSquared(j.home)>1e-4)&&Ve(j,A[j.i]),j.fadeLevel=0}function $o(j,Se={}){if(!j||j.n<1||j.id<0||j.id>2)return;let D=b,B=j.id+"|"+j.n+"|"+j.seats.map(it=>it.avatar).join("."),W=S!==B;if(!W&&!Se.restore&&D&&j.seq<D.seq)return;let G=W||!D||D.phase==="waiting"&&j.phase!=="waiting"||Se.restore;S=B,b=j,y=j.id,M=j.n;let ne=Y,ge=!!de;Y=Se.chosen||[],de=Se.interactive||null;let ve=!!Se.still,be=!!Se.lock,Xe=ve&&!oe||be&&!Ae;if(oe=ve,Ae=be,F=j.focus,k=new Set(j.seats.map((it,vt)=>it.out?vt:-1).filter(it=>it>=0)),V=j.route,$=new Set(j.done),O=j.caught,L=j.team.slice(),ee=j.result<0?null:j.result,W&&xe(),G){ji();return}Xe&&(Et(),oe&&j.departure&&Gt(!0));let Oe=D.phase!==j.phase||j.seq!==D.seq;de&&(!ge||Oe)&&js();let Ze=nc(j)==="speak",lt=j.done.filter(it=>!D.done.includes(it));for(let it of lt)R[it].ping=_,Ze&&!j.ordered&&!oe&&(R[it].hello=_);if(j.phase==="select")for(let it of Y)ne.includes(it)||(R[it].ping=_,jn(it));j.total>D.total&&j.phase===D.phase&&(Mt=_);let Ge=j.action&&j.action.no!==D.action?.no;if(!Oe&&!Ge&&j.focus===D.focus)return;if(We(),j.departure){if(j.verdict)ze=!1,(!D.departure||I==="march")&&Gt(!0),De=null,We(),Ri(j.verdict),!oe&&!Ae&&(N<.95?Le(1,.55):me=null);else if(!D.departure)try{qr()}catch{Gt(!0),Ri("ready"),Et()}return}D.departure&&(js(),ze=!1);let yt=nc(j);if(Ri(yt),!de)if(Ze&&j.ordered&&F>=0&&!Se.aiming)q({ids:[F],hold:1.72,action:"speech"});else if(y===1&&j.verdict&&ee!=null)q({ids:[ee],hold:1.3,action:j.verdict});else if(y===2&&j.duel&&j.duel.every(it=>it>=0))(!D.duel||j.duel.join()!=D.duel.join())&&q({ids:j.duel,hold:1.25,action:"pair"});else if(y===2&&Ge){let it=j.action.by;it>=0&&(R[it].ping=_);let vt=V.find(He=>He.from===it);Q=it,U=null,H=_+1.04,vt&&["take","aim","taser"].includes(j.action.kind)?(U=vt.to,H=_+2.32,q({ids:[vt.from,vt.to],hold:.86,action:"pair"})):q(null)}else q(null)}function jn(j){let Se=R[j];Se&&!Se.vacant&&!oe&&!k.has(j)&&!Se.motion&&(Se.hello==null||_-Se.hello>=1.36)&&(Se.hello=_)}function Wo(j,Se){if(Ae||oe||I==="march")return;if(N>.001||De){q(null);return}re=!0;let D=D0(j,Se,m);le=qe()+D.yaw,ie=D.tilt}function Ea(){(De||N>0)&&q(null)}function jo(j){if(!De)return!1;if(j.gun&&V.some(ne=>ne.from===j.i))return!0;let Se=r.top-r.bottom,D=ne=>we(ne.root.position.clone().add(wt(0,ne.height*.55,0))),B=D(j),W=d/Se,J=we(j.root.position).y-we(j.root.position.clone().add(wt(0,j.height,0))).y,G=De.ids.map(ne=>D(R[ne]));if(De.action==="speech"){let ne=R[De.ids[0]],ge=we(ne.root.position),ve=we(ne.root.position.clone().add(wt(0,ne.height,0)));if((B.x<J*.33||B.x>f-J*.33)&&J>(ge.y-ve.y)*.865)return!0}if(G.length===2){let[ne,ge]=G,ve=ge.x-ne.x,be=ge.y-ne.y,Xe=Ti(((B.x-ne.x)*ve+(B.y-ne.y)*be)/(ve*ve+be*be||1)),Oe=Math.hypot(B.x-ne.x-Xe*ve,B.y-ne.y-Xe*be),Ze=A[De.ids[0]].side===A[De.ids[1]].side,lt=A[De.ids[0]].z,Ge=A[De.ids[1]].z;if(Ze&&A[j.i].side===A[De.ids[0]].side&&A[j.i].z>Math.min(lt,Ge)&&A[j.i].z<Math.max(lt,Ge)||Oe<Math.max(W*1.43,J*.76+10)||J>W*1.98||B.y>d*.63||Math.abs(lt-Ge)>5.5)return!0}return B.y+J*.45>d*.78||J>d*.52?!0:G.some(ne=>Math.abs(ne.x-B.x)<W*1.61&&Math.abs(ne.y-B.y)<W*2.16)}function qo(j,Se,D,B){let W=j.i,J=j.root.position,G=!de&&L.includes(W)||y===0&&I==="select"&&Y.includes(W),ne=W===F&&!de,ge=y===0&&!De&&["march","ready","win","lose","back"].includes(I),ve=ge?G:!!De?.ids.includes(W),be=ve?0:Ye((N-.18)/.46),Xe=N>.055&&De,Oe=!ve&&Xe&&jo(j),Ze=ge||Oe?be:0,Ge=De?.action==="speech"&&N>.18&&!oe?Rt(j.fadeLevel||0,Ze,1-Math.exp(-D*(ve?27:19))):Ze,yt=j.fadeLevel=Ge>.994?1:Ge<.006?0:Ge,it=yt>=1;j.root.visible=!it&&!j.vacant;let vt=ve?0:Ye((N-.024)/.164);if(j.shadow.material.opacity=.64*(1-yt),j.fade&&j.fade(1-yt),it){ce[W]=null,j.cover=null;return}let He=y===2&&V.find(Xi=>Xi.from===W),Kt=He&&R[He.to].root.position,Li=0,si=j.face;if(j.motion){let{trip:Xi,at:Z2}=j.motion,du=Se-Z2,Ca=_d(Xi,du);if(J.copy(So(Xi,du)),du>=Xi.delay&&Ca<1){Li=Math.sin(Ca*Xi.length*5.17)*Math.min(1,Math.sin(Bt*Ca)*4);let Of=Xi.sample(Ca-.018),Hf=Xi.sample(Ca+.018);si=Math.atan2(Hf.x-Of.x,Hf.z-Of.z)}J.y=w.floor(J.z,J.x)+.069*Math.abs(Li),(Ca>=1||oe)&&(j.motion=null,J.copy(j.target))}else ge&&G&&!ze&&(si=-j.target.x*.27);y===1&&(si=j.face*1.6,ve&&(si=Rt(si,-Math.sign(J.x)*.92,N))),y!==1&&De?.action==="speech"&&ve&&(si=Rt(j.face,De.eye.angle,N)),He&&(si=Math.atan2(Kt.x-J.x,Kt.z-J.z));let Xr=si-j.facing;j.facing+=Math.atan2(Math.sin(Xr),Math.cos(Xr))*(oe?1:1-Math.exp(-11*D)),j.root.rotation.y=j.facing;let wi=oe?0:Math.sin(Se*1.59+W*1.72),qn=j.ping!=null&&Se-j.ping<.89&&!oe?Math.pow(1-(Se-j.ping)/.89,2):0,Ft=k.has(W);if(j.head.rotation.z=j.body.rotation.y=j.left.rotation.y=j.right.rotation.y=0,j.head.rotation.y=Ft?-.42:wi*.065,j.head.rotation.x=Ft?.29:wi*.025,j.body.position.y=Ft?-.028:wi*.009,j.left.rotation.z=-.115-(I==="speak"&&ne?.19:0),I==="speak"&&ne&&!oe&&(j.left.rotation.z-=N*(.216+.082*Math.sin(3.8*Se))),j.right.rotation.z=.13,j.left.rotation.x=Li*.62,j.right.rotation.x=-Li*.62,j.gun){let Xi=He?1:0;j.cock=oe?Xi:Rt(j.cock||0,Xi,1-Math.exp(-11*D)),j.right.rotation.z=.15*(1-j.cock),j.right.rotation.x=-j.cock*Bt*.492,j.gun.wrist.visible=!!He}if(!oe&&!Ft&&j.hello!=null&&!j.motion&&(Se-j.hello>=1.39?j.hello=null:E0(j,K,Se,G&&ge)),j.props){let Xi=ge&&G&&!j.motion&&!ze?Ye((N-.62)/.29):0;j.props(oe?0:Se,Xi,L.indexOf(W),L.length,ye,Fe*(1-ye))}j.footA.rotation.x=-Li*.71,j.footB.rotation.x=Li*.71;let Ii=!!de&&de.includes(W);j.mark.material.opacity=Ft?0:(G||ne?.71:Ii?.22:0)+qn*.43;let fi=we(J),Jt=we(J.clone().add(wt(0,j.height+.03,0))),qi=He&&we(Kt.clone().add(wt(0,.86,0))).y>fi.y-2,Aa=Math.max(9,(fi.y-Jt.y)*.395)+2;j.cover=j.root.visible?{left:fi.x-Aa,right:fi.x+Aa,top:Jt.y-3,bottom:fi.y+2}:null;let Zr={picked:Y.includes(W),team:!de&&L.includes(W),focus:ne||ve&&N>.81,candidate:b.seats[W].tag==="候选",done:$.has(W),eligible:Ii,dim:!!de&&!Ii},X2=N>.82&&ve;ce[W]=je.block(ue,W,b,Zr,{foot:fi,tip:Jt,down:qi,alpha:1-vt,close:X2,hidden:vt>=1,compact:ge&&G,walk:!!j.motion},{w:f,h:d,bottom:v,head:x,scale:g,zoom:N,narrow:m,id:y})}function Xo(j=!1){if(y!==2||!V.length)return;T.updateMatrixWorld(!0);let Se=new Map;for(let B of V){let W=R[B.from],J=R[B.to],G=W.gun;if(!W?.root.visible||!J)continue;let ne=V.some(vt=>vt.to===B.from&&vt.from===B.to),ge=G.wrist.getWorldPosition(wt()),ve=ne?J.gun.wrist.getWorldPosition(wt()):J.root.position.clone().add(wt(0,.873,0)),be=ve.clone().sub(ge).normalize(),Xe=wt(0,1,0).cross(be).normalize(),Oe=be.clone().cross(Xe),Ze=new kt().makeBasis(Xe,Oe,be);if(G.hand.quaternion.setFromRotationMatrix(Ze).premultiply(G.wrist.getWorldQuaternion(new vr).invert()),G.hand.updateMatrixWorld(!0),!J.root.visible)continue;let lt=we(G.tip.getWorldPosition(wt())),Ge=we(ve),yt=wt().setFromMatrixColumn(r.matrixWorld,0).multiplyScalar(.56),it=we(ve.clone().add(yt));Se.set(B.from,{a:lt,b:Ge,reciprocal:ne,inset:Math.hypot(Ge.x-it.x,Ge.y-it.y)+1.4})}if(j)return;let D=ce.map(B=>B?.visible?{left:B.left-2,right:B.right+2,top:B.top-2,bottom:B.bottom+2}:null);for(let B of V){let W=Se.get(B.from);if(!W)continue;let J=A0(B.from,B.to,W.reciprocal,b.duel);if(!J)continue;let G=De&&De.ids.includes(B.from)&&De.ids.includes(B.to),ne=B.from===F||W.reciprocal&&B.to===F,ge=(G?1:1-Ye(N/.44))*(V.length>2&&!ne?.75:1);if(ge<.015)continue;let ve=W.reciprocal?Se.get(B.to)?.a:W.b;if(!ve)continue;let be=[];for(let Oe of R)Oe.i!==B.from&&Oe.i!==B.to&&Oe.root.visible&&Oe.cover&&be.push(Oe.cover),D[Oe.i]&&be.push(D[Oe.i]);let Xe=W.reciprocal?3:W.inset;R0(ue,C0(W.a,ve,Xe,J.both),be,ge*J.weight,m)}}function cu(j,Se){if(!b||!Se||!f||!d)return[];ue=Se;let D=p==null?0:Ti((j-p)/1e3,0,.175),B=l==null;if(B||p==null||Math.abs(j-l)>=15e3){let Ge=ac(),yt=y===0?.62:y===1?.29:.13;l=j,a.set(12*Ge.x,12+8*Ge.altitude,4),s.set(ma[y].key).lerp(o.set(11323903),yt*(1-Ge.day)).lerp(o.set(16755817),yt*Ge.warmth).lerp(o.set(16775665),yt*Ge.white)}let W=B||oe?1:1-Math.exp(-D*1.8);n.position.lerp(a,W),n.color.lerp(s,W),_+=D,p=j;let J=_,G=_-P;Ue(),I==="march"&&G>=fe&&(Ri("ready"),G=0),y===0&&(I==="win"||I==="lose")&&!ze&&(G>1.16&&N>.001&&!me&&Le(0,1.02),G>=1.53&&Ws());let ne=1-Math.exp(-(re?13:8.4)*D);if(he+=ne*(le-he),X+=ne*(ie-X),y===0){let Ge=I==="win"||I==="lose";Fe=Rt(rt,Ge?1:0,oe?1:Ye(G/(Ge?1.06:.66))),ye=Rt(Re,I==="lose"?1:0,oe?1:Ye(G/(Ge?.46:.73)))}if(y===0){let Ge=ye*Fe;c.intensity=ma[0].ambient*(1-.49*Ge),n.intensity=ma[0].light*(1-.42*Ge),h.intensity=1.91*(1-.17*Ge)}Ee();let ge=I==="march"?Ye(G/Math.max(.1,fe)):["ready","win","lose"].includes(I)?1:0,ve=!oe&&y===2&&_<H,be=w.step(oe?0:_,{shot:N,eye:K,w:f,h:d,header:x,gate:Fe,publicAim:ve?U:null,march:ge,loss:ye,focus:ve?Q:F,selected:L,gone:k,state:ve?U==null?"noted":"armed":I,history:O,age:G,active:ee,spoken:$,still:oe,snapLights:Me,dt:D,subjects:De?.ids||[],fixed:oe||Ae,onThunder:t});if(Me=!1,C&&C(oe?0:_,K.pitch,be),y===2){let Ge=be*(1-.33*N);c.intensity=ma[2].ambient+Ge*.87,n.intensity=ma[2].light+Ge*1.51,h.intensity=1.044+Ge*.067}pe.material.opacity=y<2&&!oe&&_-Mt<1.04?.84*(1-Ye((_-Mt)/1.04)):0;for(let Ge of R)qo(Ge,J,D,G);T0(ce,f,x,v);let Oe=y===1&&G<4.4&&ee!=null&&(I==="caught"||I==="miss")?R[ee]:null,Ze=E(J,!!Oe,Oe?.root.position,oe,Ae||oe,Oe?.height),lt=()=>{Xo();for(let Ge of ce)Ge&&je.draw(ue,Ge,Ze?.power||0)};return y===2&&V.length&&Xo(!0),e(i,r,y,J,Ze,N,be),lt(),ce}function uu(){p=null,Ke()}function hu(){T&&ms(T),T=null,R=[],b=null,ce=[],ue=null,n.shadow.dispose?.()}return{accept:$o,resize:$e,frame:cu,wave:jn,pan:Wo,release:Ke,pause:uu,overview:Ea,dispose:hu,hit:(j,Se)=>S0(ce,j,Se),zoom:()=>N,active:()=>!oe&&(!!me||!!De||I==="march"||!!re||R.some(j=>j.motion||j.hello!=null)||_-P<2.5),view:()=>({phase:I,zoom:N,focus:F,gate:Fe,loss:ye,actors:R.map(j=>[j.root.position.x,j.root.position.z])})}}function fc(e,t=!1){if(t)return f0(e);let i={alpha:!0,antialias:!0,powerPreference:"high-performance"},r=e.getContext("webgl2",i);if(!r)throw Error("Use software surface");let n=new Gm({canvas:e,context:r,...i});return n.shadowMap.enabled=!0,n.shadowMap.type=Bh,n.outputColorSpace=li,n.setClearColor(0,0),[n,d0(n)]}function Rd(e,{paused:t,thunder:i,preview:r=!1}={}){let n=e.parentElement,a=e.closest(".parlor"),s=document.createElement("canvas"),o=document.createElement("canvas"),l=o.getContext("2d");e.replaceChildren(s,o);let c=null,h,f,d,x=!0,v=!1,g=0,m=0,u=!0,_=null,p=null,y=[],M,b=0,S=0,E=0,T=0,w=0,C=!0,R=!1,A=1,L=[];function I(K,ee,oe,N){K.addEventListener(ee,oe,N),L.push(()=>K.removeEventListener(ee,oe,N))}function P(K){if(c){try{h.dispose?.(),c.dispose()}catch{}c=null}if(K){let ee=document.createElement("canvas");e.replaceChildren(ee,o),[f,h]=fc(ee,!0)}else[c,h]=fc(s),f=c;e.dataset.surface=c?"gl":"cpu",S=0,E=0,u=!0}try{P(!1)}catch{P(!0)}d=p1((...K)=>h(...K),i);function F(){let K=e.getBoundingClientRect(),ee=Math.round(K.width),oe=Math.round(K.height);if(!oe||!ee)return!1;let N=r?null:n.querySelector(".board-inner");if(!r&&!N)return!1;let me=N?.getBoundingClientRect()||K;return T=Math.max(0,me.top-K.top),w=Math.max(0,K.bottom-me.bottom),A=Math.min(devicePixelRatio||1,2,1700/Math.max(ee,oe)),(S!==ee||E!==oe)&&(S=ee,E=oe,f.setPixelRatio(c?Math.min(A,1.75):A),f.setSize(ee,oe,!1),o.width=Math.round(A*ee),o.height=Math.round(A*oe)),d.resize(ee,oe,T,w),p&&(p.style.cssText="left:"+(K.left-me.left)+"px;top:"+(K.top-me.top)+"px;width:"+ee+"px;height:"+oe+"px"),u=!1,!0}function k(K){for(let[ee,oe]of y.entries()){let N=K[ee],me=!!N?.visible;if(oe.hidden===me&&(oe.hidden=!me),!me)continue;let Ae=Math.floor(Math.min(N.left,N.x)),Fe=Math.floor(Math.min(N.top,N.y)),ye=Math.ceil(Math.max(N.right,N.x+N.w)),rt=Math.ceil(Math.max(N.bottom,N.y+N.h)),Re="left:"+Ae+"px;top:"+Fe+"px;width:"+(ye-Ae)+"px;height:"+(rt-Fe)+"px";oe._bounds!==Re&&(oe._bounds=Re,oe.style.cssText=Re)}}function O(){g&&cancelAnimationFrame(g),g=0,C=!1,d.pause(),M=null}function V(){return document.hidden||t?.()||!e.isConnected}function $(){if(x){if(c)try{P(!0),Y(performance.now());return}catch{}O(),v=!0,e.hidden=!0,n.classList.remove("painted");for(let K of y)K.hidden=!1,K.style.cssText=""}}function Y(K){if(u&&!F())return;l.setTransform(A,0,0,A,0,0),l.clearRect(0,0,S,E);let ee=d.frame(K,l);r||k(ee),n.classList.add("painted"),e.dataset.camera=d.zoom()>.06?"focus":"overview",m=K}function he(K){if(g=0,!x||v)return;if(V())return O();let ee=_?.options.still?6:c?d.active()?40:24:12;if(u||K-m>=1e3/ee)try{Y(K)}catch(oe){console.warn("Scene fallback",oe.name),$()}!v&&!_?.options.still&&le()}function le(){!x||v||!_||V()||(C||(C=!0,u=!0),g||(g=requestAnimationFrame(he)))}let X=typeof ResizeObserver<"u"?new ResizeObserver(()=>{u=!0,le()}):null;X?.observe(e);function ie(K,ee={}){if(!x)return;let oe=n.querySelector(".scene-keys");if(p!==oe&&(X?.disconnect(),X?.observe(e),p=oe,p&&X?.observe(p.parentElement),y=p?[...p.children]:[],u=!0),!v){_?.options.chosen?.length&&!ee.chosen?.length&&V()&&l.clearRect(0,0,o.width,o.height),_={view:K,options:ee};try{if(u&&!F())return;d.accept(K,{...ee,restore:ee.restore||R}),R=!1,V()||Y(performance.now())}catch(N){console.warn("Scene update fallback",N.name),$()}le()}}function re(K){let ee=e.getBoundingClientRect();return[K.clientX-ee.left,K.clientY-ee.top]}I(n,"pointerdown",K=>{!K.isPrimary||K.button!==0||K.target.closest(".seat")||!r&&!K.target.closest(".board-inner")||(M={x:K.clientX,y:K.clientY,k:K.pointerId})}),I(n,"pointermove",K=>{if(!M||K.pointerId!==M.k)return;let ee=K.clientX-M.x,oe=K.clientY-M.y;Math.hypot(ee,oe)<5&&!M.gesture||(M.gesture||n.setPointerCapture?.(K.pointerId),M.gesture=!0,d.pan(ee/S,oe/E))});let fe=()=>{M&&(M.gesture&&(b=performance.now()+308),M=null,d.release())};return I(n,"pointercancel",fe),I(n,"pointerup",fe),I(n,"lostpointercapture",fe),I(n,"click",K=>{if(v||V()||K.detail===0||!r&&!K.target.closest(".board-inner"))return;if(performance.now()<b){K.stopPropagation();return}let ee=y.indexOf(K.target.closest(".seat")),oe=d.hit(...re(K))||(ee<0?null:{index:ee,label:!1});if(!oe){d.zoom()>.01&&d.overview(),K.stopPropagation();return}let N=y[oe.index];if(r||!oe.label&&!_.options.aiming&&(N?.dataset.act==="guestInfo"||N?.dataset.act==="seat"||N?.dataset.act==="removeBot"||!N?.dataset.act)){d.wave(oe.index),K.stopPropagation(),le();return}if(!N||N.tagName!=="BUTTON"||N.disabled){K.stopPropagation();return}K.target.closest(".seat")!==N&&(K.stopPropagation(),N.click())},!0),I(s,"webglcontextlost",K=>{K.preventDefault(),x&&c&&$()}),I(document,"visibilitychange",()=>{document.hidden?(R=!0,O()):(_&&ie(_.view,{..._.options,restore:!0}),le())}),I(window,"resize",()=>{u=!0,le()}),{update:ie,overview:d.overview,refresh(){V()?O():le()},dispose(){x&&(x=!1,O(),X?.disconnect(),L.forEach(K=>K()),d.dispose(),h.dispose?.(),c&&(c.dispose(),c.forceContextLoss?.()),e.replaceChildren(),n.classList.remove("painted"))}}}var mc=10380867,cr=15841890,ki=16767627,Eo=1842476,Wi=16764530,ga=8384228,pc=16734012,m4={avalon:{rock:5588545,stone:15055475,base:3616836,edge:16300370,water:4032143,bright:16767866},undercover:{rock:2114635,stone:7391930,base:1125434,edge:14791533,water:1402741,bright:9764850},cipher:{rock:2434619,stone:13396818,base:2236727,edge:13533271,water:3159628,bright:16740430}},Hn={avalon:{title:"日蚀王庭",name:"阿瓦隆",yaw:-.42,pitch:.4,sky:"#ffb44b",light:"#ffdc85",dark:"#54251b"},undercover:{title:"假面之夜",name:"谁是卧底",yaw:-.35,pitch:.37,sky:"#46dfd3",light:"#b2fff5",dark:"#0a464e"},cipher:{title:"雾港警署",name:"无间风云",yaw:.38,pitch:.38,sky:"#ff5049",light:"#ffd7a2",dark:"#641525"}};function g4(e,t){let{drum:i,at:r,box:n}=e,a=m4[t];i(0,-57,0,123,13,mc,24,153,z),i(0,-44,0,156,7,a.base,24,158),i(0,-37,0,160,4,cr,32,171,z),i(0,-33,0,171,20,a.base,32,187),i(0,-16,0,185,4,a.edge,32,190,z),i(0,-12,0,189,10,Eo,40,189),i(0,-3,0,190,3,ki,48,188,z),i(0,0,0,184,1,a.water,48,184,mo);let s=Fn(208),o={avalon:[8436653,2910580,3571856,16109193],undercover:[3185049,1261399,1997184,16502149],cipher:[6699077,1910585,8533048,16747097]}[t];for(let l=0;l<320;l++){let c=s()*at,h=60+s()*112,f=Math.cos(c)*h,d=Math.sin(c)*h,x=2+s()*14,v=.5+s()*1.6,g=o[l%13===0?3:l%3];e.face([[f-x,1.2,d],[f,1.2,d+v],[f+x,1.2,d],[f,1.2,d-v]],g,l%13===0?Je:0)}for(let l=0;l<36;l++)r(0,0,0,at*l/36,()=>{let c=l%3===0;n(0,c?-11:-9,189,c?5:2,c?7:3,2,c?a.bright:a.edge,c?Je:z),c&&n(0,-29,180,17,8,3,a.edge,z)})}function ys(e,t,i,r,n,a=3233600){let{drum:s}=e;s(t,i,r,n*.05,n*.45,5718832,5);for(let o=0;o<3;o++)s(t,i+n*(.18+o*.2),r,n*(.23-o*.035),n*.42,o===2?a+791046:a,7,0)}function hn(e,t,i,r,n=1,a=Wi){let{drum:s,glow:o}=e;s(t,i,r,3*n,20*n,mc,6,1.4*n,z),s(t,i+18*n,r,3*n,8*n,a,6,4*n,Je),s(t,i+26*n,r,5*n,5*n,cr,6,0,z),o(t,i+22*n,r,24*n,a,.77)}function To(e,t,i,r,n,a,s,o,l=!1){for(let c=0;c<n;c++)e.at(0,0,0,at*c/n,()=>{e.pane(0,t,i,a+3,s+2,Eo,0),e.pane(0,t+1,i+.6,a,s,o),l&&e.face([[-a/2,t+s,i+.6],[a/2,t+s,i+.6],[0,t+s+6,i+.6]],o,Je),c%2===0&&e.glow(0,t+s*.5,r,a*2.3,o,.42)})}function v4(e,t){let{at:i,drum:r,box:n,glow:a,beam:s,flag:o,accent:l}=e,c=Fn(781),h=3360090,f=14069369,d=15648130;r(0,1,-13,127,43,6837579,14,114,0,9275991);for(let v=0;v<18;v++){let g=v*at/18,m=112+c()*19,u=15+c()*28,_=Math.cos(g)*m,p=Math.sin(g)*m-13;p>58&&Math.abs(_)<42||(r(_,1,p,24+c()*10,u,c()>.4?10188628:7561547,6,18+c()*11,0,8881736,g),v%3!==1&&ys(e,_,u,p,27+c()*24))}r(0,42,-14,108,5,d,12,106,z),r(0,47,-14,100,4,8546379,12,99,0,13738352);function x(v,g,m,u,_,p,y=Wi,M=!1){i(v,m,g,0,()=>{let b=u>=20?10:8;r(0,0,0,u+4,7,mc,b,u+2,z),r(0,7,0,u,_-7,f,b,u*.88),r(0,_-8,0,u,4,ki,b,u,z),r(0,_-4,0,u,5,6638404,b,u+3),r(0,_,0,u+4,4,d,b,u+3,z),To(e,_-27,u*.93,u,b,u*.19,12,y,!0),_>80&&(r(0,_-50,0,u,3,cr,b,u,z),To(e,_-81,u*.94,u,b,u*.17,17,16689225,!0)),r(0,_+4,0,u+6,p*.78,h,b,u*.21),r(0,_+4+p*.78,0,u*.27,p*.22,cr,b,0,z);for(let S=0;S<b;S+=2){let E=at*S/b;s([Math.sin(E)*(u+5),_+5,Math.cos(E)*(u+5)],[0,_+p+5,0],.95,ki,3,z)}r(0,_+p+3,0,1.3,M?24:8,ki,5,1,z),M?o(0,_+p+26,0,36,"#c23c28"):a(0,_+p+11,0,8,ki,.53)})}r(-7,50,-34,56,56,9855821,8,51),r(-7,106,-34,54,6,ki,8,55,z),x(-7,-34,109,30,75,59,Wi,!0);for(let v=0;v<10;v++)i(-7,0,-34,v*at/10,()=>{n(0,109,28,4,46,4,15122291,z),n(0,51,54,6,58,6,14724200),e.pane(7,65,54,4,25,16767857)});x(46,-48,52,16,92,44),x(-58,-31,50,19,77,48),x(12,-80,52,15,85,46),x(-87,10,42,14,53,36),x(76,16,47,20,63,54);for(let v=-3;v<=3;v++)v&&i(0,0,-11,v*.355,()=>{n(0,49,82,30,26,12,f),n(0,74,82,32,3,15,cr,z);for(let g=-1;g<=1;g++)n(g*10,77,83,5,6,11,d);e.pane(0,56,88.4,4,12,16752190)});for(let v of[-1,1])x(25*v,61,49,14,45,31);n(0,50,55,29,40,17,10972479),n(0,87,55,30,4,19,cr,z),e.pane(0,50,64,17,25,16756032),e.face([[-8.5,75,64],[8.5,75,64],[0,83,64]],Wi,Je),a(0,65,68,47,16757572,.92),t?.gate&&t.gate(e);for(let v=0;v<11;v++)n(0,42-v*3.5,76+8.4*v,28,7,9,10519392,0,15715205);for(let v of[-17,17])if(s([v,55,75],[v,20,163],2.4,cr,5,z),!t?.gate)for(let g=0;g<4;g++)hn(e,v,48-g*11,81+25*g,.64);for(let[v,g,m]of[[-99,47,41],[85,57,42],[-58,62,50],[26,84,34],[-95,-60,45]])ys(e,v,43,g,m),ys(e,v-12,44,g+4,m*.7,4744522);for(let v=0;v<8;v++){let g=v*2.41;r(160*Math.cos(g),.8,160*Math.sin(g),9+v%3,7,6447187,5,4)}l("birds",0,0,0,{count:5})}function x4(e,t){let{at:i,drum:r,box:n,roof:a,beam:s,pane:o,flag:l,glow:c,accent:h}=e,f=15190943,d=3310983,x=9684910,v=1324617;function g(_,p,y,M,b,S){n(_,p,y,M,b,S,v),n(_,p+b,y,M+4,4,S+5,cr,z,x)}function m(_,p,y,M){let b=0;for(let S=1;S<=5;S++){let E=S*Math.PI/10,T=M*(Math.sin(E)-Math.sin(b));r(_,p+M*Math.sin(b),y,M*Math.cos(b),T,d,16,S===5?0:M*Math.cos(E),Zt);for(let w=0;w<8;w++){let C=w*at/8,R=A=>[_+(M+1)*Math.cos(C)*Math.cos(A),p+(M+1)*Math.sin(A),y+(M+1)*Math.sin(C)*Math.cos(A)];s(R(b),R(E),1.15,ki,4,z)}b=E}r(_,p+M,y,M*.22,4,cr,10,M*.24,z),r(_,p+M+4,y,M*.15,10,ga,8,M*.13,Je),r(_,p+M+14,y,M*.18,13,ki,8,0,z),c(_,p+M+10,y,22,ga,.75)}function u(_,p,y,M,b,S){for(let E=0;E<=M;E++){let T=_+b*E;r(T,p,y,3,S,f,8,2.7),n(T,p+S-6,y,8,6,8,ki,z),E<M&&(s([T,p+S-6,y],[T+b*.5,p+S+1,y],2,f),s([T+b*.5,p+S+1,y],[T+b,p+S-6,y],2,f),o(T+b/2,p+4,y-5,7,S*.54,Wi),c(T+b/2,p+11,y,17,Wi,.64))}n(_+M*b/2,p+S,y,M*b+8,5,8,f,z)}g(0,1,-36,209,15,131),g(-74,1,11,88,9,74),g(93,1,5,58,9,61),r(8,20,-42,64,65,v,12,62),r(8,82,-42,65,6,f,16,65,z),r(8,88,-42,58,29,6068114,16,57),i(8,88,-42,0,()=>To(e,4,58,58,16,7,17,ga,!0)),r(8,115,-42,61,6,ki,16,61,z),m(8,121,-42,57),n(2,19,6,118,46,54,v),n(2,63,6,128,7,61,f),a(2,70,6,122,25,59,27,8,d,Zt),u(-50,20,42,6,18,38);for(let _ of[-46,54])r(_,62,16,22,31,v,12,21),i(_,62,16,0,()=>To(e,7,22,22,8,5,15,Wi)),r(_,90,16,24,5,ki,12,24,z),m(_,95,16,22);i(-81,13,4,0,()=>{n(0,0,0,31,138,31,10450519);for(let _ of[-15,15])for(let p of[-15,15])n(_,0,p,4,140,4,f);for(let _=0;_<4;_++)i(0,0,0,_*at/4,()=>{for(let p=0;p<3;p++)o(0,35+27*p,15.7,5,12,3288120,0);o(0,109,15.7,14,14,ga)});n(0,135,0,40,7,40,ki,z),t?.bell?t.bell(e):n(0,142,0,22,37,22,Wi,Je);for(let _ of[-13,13])for(let p of[-13,13])n(_,141,p,5,34,5,f);n(0,174,0,38,6,38,ki,z),a(0,180,0,43,56,43,0,0,2653053,Zt),s([0,236,0],[0,254,0],1.5,ki,5,z),l(0,253,0,27,"#50dfbc"),c(0,156,0,54,Wi,.86)}),i(83,19,-39,0,()=>{n(0,0,0,36,58,55,v),u(-14,0,33,2,14,34),m(0,58,0,27)}),i(8,0,-42,Math.PI,()=>{To(e,33,63,64,16,7,27,Wi,!0);for(let _=0;_<16;_++)i(0,0,0,(_+.5)*at/16,()=>{n(0,20,63,4,62,4,f),n(0,66,63,7,9,7,cr,z)})});for(let _ of[-112,-124,-135])hn(e,-42,1,_,.95,ga);for(let _ of[-77,-50,32,58])ys(e,_,9,-99,31+Math.abs(_)/4,1527372);for(let _=-6;_<=6;_++){let p=14+28*Math.cos(_/6*Math.PI/2),y=_*15;n(y,p-5,75,15.5,6,28,7180162,0,f),_%3===0&&n(y,1,75,11,p-5,22,4681841);for(let M of[62,88])n(y,p,M,2.7,9,2.7,cr,z),_<6&&s([y,p+9,M],[y+15,23+28*Math.cos((_+1)/6*Math.PI/2),M],1.7,cr,4,z);_%4===0&&hn(e,y,p,88,.72,ga)}for(let _=0;_<5;_++)ys(e,115+_*6,1,45-_*20,37+_%2*17,1267546),ys(e,-128+_*5,1,-45-_*13,28+_*4,2313549);for(let _ of[-120,125]){let p=()=>{let y=[[-48,20,0],[-38,7,0],[-19,5,0],[19,5,0],[38,8,0],[47,19,0]];for(let M=0;M<y.length-1;M++){let[b,S]=y[M],[E,T]=y[M+1];n((b+E)/2,0,0,E-b,Math.min(S,T),10,Eo);for(let w of[-1,1])s([b,S,w*5],[E,T,w*5],1.4,ki,4,z)}n(0,5,0,18,6,12,10631232),hn(e,27,8,0,.62)};_===125&&t?.gondola?t.gondola(e,p):i(_===125?10:0,1,_,.12,p)}for(let _=0;_<5;_++)hn(e,Math.cos(_*1.25)*149,2,Math.sin(_*1.25)*147,.77,_%2?Wi:ga);h("lanterns",0,0,0,{count:12})}function _4(e,t){let{at:i,drum:r,box:n,beam:a,roof:s,pane:o,face:l,glow:c,accent:h}=e,f=4666949,d=2639448,x=2368314,v=Fn(218),g=16733006;function m(u,_,p,y,M,b,S,E=0){i(u,0,_,0,()=>{if(n(0,6,0,p,M-6,y,b,0,6636372),n(0,M-5,0,p+1.6,4,y+1.6,Eo),n(0,M,0,p*.74,5,y*.78,4999256),E===1){for(let T=0;T<3;T++)n(0,M+T*8,0,p*(.8-.18*T),9,y*(.8-.18*T),8606036);a([0,M+20,0],[0,M+48,0],1.1,mc,5,z),r(0,M+45,0,2.3,4,g,5,1,Je),c(0,M+47,0,19,pc,.85)}else if(E===2){n(0,M-.4,0,p+1.2,2,y+1.2,g,Je);for(let T of[-1,1])n(T*p*.47,13,y*.501,1.5,M-12,2,g,Je)}for(let T=0;T<4;T++)i(0,0,0,at*T/4,()=>{let w=T%2===0?p:y,C=(T%2===0?y:p)/2+.28;for(let R=0;R<S;R++){let A=(R-(S-1)/2)*(w-6)/S;o(A,12,C-.18,(w-8)/S*.76,M-18,1515055,0);for(let L=19;L<M-9;L+=11){if(v()<.51)continue;let I=v();o(A,L,C,(w-6)/S*.59,4.5,I<.56?16757607:I<.8?g:7061217,Je)}}if(E===3)for(let R=0;R<2;R++){let A=R*M*.41+11,L=(R+1)*M*.41+11;for(let I of[-1,1])a([-I*w*.49,A,C+1],[I*w*.49,L,C+1],1.17,16762020,4,Je)}})})}r(0,1,-52,112,9,f,14,111),n(0,1,-9,254,12,84,d),n(0,11,-9,253,2.6,84,15114861,z);for(let u of[[-101,-42,28,33,107,d,3,1],[-68,-82,31,30,161,f,4,2],[-31,-56,37,37,210,x,4,3],[7,-95,24,28,134,d,3,0],[51,-64,46,43,221,f,5,1],[94,-42,29,32,150,x,3,2],[2,-38,33,39,103,f,4,0],[-75,-20,34,30,72,f,3,0],[61,-14,35,36,94,d,4,2],[112,-11,26,35,63,f,3,0],[-100,15,22,21,44,d,3,2],[22,1,33,28,61,Eo,3,1]])m(...u);for(let u=-5;u<=5;u+=2)hn(e,u*22,13,33,.69,16760691);n(0,13,28,247,3,3,g,Je),i(-33,13,8,0,()=>{r(0,0,0,16,63,11301203,8,11);for(let u=0;u<3;u++)r(0,15+u*17,0,15-u,4,pc,8,14-u,Je);r(0,61,0,15,6,x,10),r(0,67,0,9,14,16768151,10,10,Je),r(0,81,0,15,17,8731445,8,0),c(0,74,0,50,16760696,.96),h("beacon",0,75,0),t?.lens&&t.lens(e)}),t?.landscape||i(-16,1,98,-.09,()=>{let u=[[-55,0,-9],[46,0,-9],[51,0,0],[46,0,9],[-55,0,9],[-58,0,0]],_=[[-72,15,-15],[58,15,-15],[71,15,0],[58,15,15],[-72,15,15],[-78,15,0]];e.loft(u,_,5317677,0,13398336),n(26,15,0,38,13,21,8860466),n(26,28,0,46,4,25,2367795);for(let y=0;y<6;y++)o(y*6+11,19,11,3.8,5,Wi,Je);function p(y,M,b,S){a([y,14,0],[y,M+7,0],1.8,3941669,6);let E=6;for(let T=0;T<E;T++){let w=(I,P)=>{let F=I/E;return[y+(P?1:-.21)*b*(1-.62*F)+Math.sin(F*3.14)*6,S+F*(M-S)+(P?-10:2),5+Math.sin(F*3.14)*4]},C=w(T,!1),R=w(T,!0),A=w(T+1,!0),L=w(T+1,!1);l([C,R,A,L],T%2?15418932:16738112,Wl),a(C,R,1.25,8267811,4),a(C,L,1,ki,4,z),a(R,A,.9,Wi,4,z)}c(y,M+5,0,12,Wi,.72)}p(-45,94,24,34),p(-13,131,35,38),hn(e,-62,16,4,.72,pc),hn(e,51,16,1,.68)});for(let u=0;u<4;u++){let _=121+u*10,p=77-u*16;t?.dock?t.dock(e,_,p,u):hn(e,_,1,p,.67,pc)}h("storm",0,0,0)}var m1={avalon:v4,undercover:x4,cipher:_4},Ld=new Map;function g1(e,t){if(!Object.hasOwn(m1,e))throw Error("Unknown miniature");return cs(e,i=>{t?.landscape||g4(i,e),m1[e](i,t)})}function gc(e,t=!1){return t?g1(e,{landscape:!0}):(Ld.has(e)||Ld.set(e,g1(e)),Ld.get(e))}var Id=["avalon","undercover","cipher"];function vc(e,t,i=0,r=0){let n=Math.max(120,t-i-r),a=e/n>1.18,s=Math.max(1,Math.min(e/(a?17.6:10),n/(a?10.2:14.9))),o=Math.min(e,s*(a?23:12.25)),l=a?o*.313:o*.266,c=Math.max(0,520-n)*.039;return{zones:Id.map((f,d)=>{let x=e*.5+(d===1?-l:d===2?l:0),v=i+n*(a?d?.49:.346:d?.566:.253),g=i+n*(a?d?.685:.536:d?.706:.38)+c,m=i+n*(a?d?.153:0:d?.384:0)+(!a&&d?c:0),u=Math.floor(Math.min(e*(a?.303:d?.462:.654),a?l-4:d?l*2-4:e,Math.max(138,s*(a?6.33:d?5.33:6.3)))),_=Math.round(x-u/2);return{id:f,left:_,top:Math.round(m),width:u,height:Math.round(g)-Math.round(m),x,y:v}}),wide:a,unit:s,hub:i+n*(a?.857:.865),area:n,top:i,bottom:r,w:e,h:t}}var xc=[16763496,7667686,16744544],Ao=2502727,Pd=11893828,y4=16768914,va=12619089,v1=[4732997,1459802,2439253],b4=[6848845,2722424,4547703],M4=new ke;function S4(e,t,i,r,n,a){e.drum(t,i,r,n*.048,n*.47,5652552,5);for(let s=0;s<3;s++)e.drum(t,i+n*(.13+.213*s),r,n*(.266-s*.046),n*.46,Nt(a,.67+.22*s),6,0,!1,s*.42)}function x1(e,t,i,r,n,a,s=.9){return t.drum(i,.035,r,.106,n,Ao,6,.076),t.drum(i,.035+n-.06,r,.1,.046,va,6),t.drum(i,.035+n,r,.074,.165*s,a,6,.085,!0),t.drum(i,.035+n+.165*s,r,.105,.082,Pd,6,.019),$t(e,i,.035+n+.084,r,.95,a,.81)}function _1(e){let t=new Map,i=[];e.traverse(n=>{let a=n.material;if(a){if(a.transparent){i.push([a,a.opacity]);return}if(!t.has(a)){let s=a.clone();s.onBeforeCompile=a.onBeforeCompile,s.transparent=!0,t.set(a,s)}n.material=t.get(a)}});let r=-1;return n=>{if(r!==n){r=n,e.visible=n>0;for(let a of t.values())a.opacity=n;for(let[a,s]of i)a.opacity=s*n}}}function y1(e,t,i,r,n,a){let s=nt(e),o=nt(s);o.rotation.y=a;let l=_t(o),c=_t(s),h=[],f=t(i,!0),d=n*(r===0?.0158:.0133),x=ii(113+r);for(let m of f.faces){let u=m.vertices.map(b=>[b[0]*d,b[1]*d,b[2]*d]),[_,p,y]=m.rgb,M=M4.setRGB(_/255,p/255,y/255,li);m.material===2&&M.multiplyScalar(1.03),m.material===1&&M.multiplyScalar(.83),m.material===4&&M.multiplyScalar(1.15),l.tri(u,M,m.material===1)}l.flush();for(let{at:m,color:u,r:_,strength:p}of f.glows)_<19||$t(o,m[0]*d,m[1]*d,m[2]*d,d*_*2.04,u,p*.82);for(let{at:m,color:u,length:_}of f.flags)h.push(yo(o,m[0]*d,m[1]*d,m[2]*d,u,_*d*1.45,_*d*.66));let v=n*(r?1.79:2.2),g=r===0?7631705:r===1?5605762:5268859;c.drum(0,-.94,0,v*.93,.89,v1[r],14,v),c.drum(0,-.13,0,v+.016,.103,g,14,v),r===1&&c.drum(0,-.07,0,v,.085,1469817,16,v);for(let m=0;m<21;m++){let u=m*Ct/21,_=Math.cos(u),p=Math.sin(u);if(p>.55&&Math.abs(_)<.58)continue;let y=.26+x()*.42,M=_*v,b=p*v;c.stone(M,-.35,b,.19+x()*.26,y,.32,Nt(v1[r],1+x()*.45),u),m%3!==2&&r!==2&&(c.stone(M,y-.41,b,.24,.17,.23,Nt(b4[r],.88+x()*.33),u+.3),p<.28&&S4(c,M,y-.31,b,.52+x()*.93,r?1532513:2382935))}if(r===2){for(let u of[-1,1]){c.block(.97*u,0,.62,1.07,.09,.19,9919822);for(let _=0;_<6;_++)c.block((.56+_*.157)*u,.089,.62,.105,.025,.09,16755815,0,!0)}let m=f.accents.find(u=>u.type==="beacon");if(m){let[u,_,p]=m.at,y=nt(o,u*d,_*d,p*d),M=new la(.022,.51,1,18,1,!0);M.translate(0,-.5,0);let b=new ei({transparent:!0,depthWrite:!1,side:Xt,blending:Gi,uniforms:{power:{value:.5}},vertexShader:"varying float along;void main(){along=-position.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying float along;uniform float power;void main(){gl_FragColor=vec4(1.,.85,.56,power*pow(1.-along,1.7));}"}),S=new Pt(M,b);S.scale.y=3.78,S.rotation.x=-1.17,y.add(S),h.push(E=>{y.rotation.y=.81*Math.sin(E*.55)-.33})}}return c.flush(),ri(s,0,-.505,0,v*3.5,v*3.25,464425,.83,!0),{root:s,radius:v,dim:_1(s),update(m){for(let u of h)u(m)}}}function b1(e,t,i,r){let n=nt(e,t,0,i),a=_t(n);n.scale.setScalar(r);let s=(o,l,c,h,f=36,d=!1)=>a.drum(0,l,0,o,c,h,f,o,d);s(1.94,-.84,.53,Ao),s(2.03,-.33,.09,Pd),s(2.08,-.25,.12,2371914),s(2.075,-.134,.065,va),s(2.025,-.074,.07,3621206),s(1.8,-.003,.017,va),s(1.765,.014,.009,2175048),s(1.48,.023,.008,9856063),s(1.45,.031,.008,2306894);for(let o=0;o<24;o++){let l=o*Ct/24,c=Math.sin(l),h=Math.cos(l);if(a.block(c*1.912,.002,h*1.912,o%3?.036:.09,.018,o%3?.095:.135,o%3?va:y4,l,o%3===0),o%3)continue;let f=(x,v)=>[h*x+c*v,.045,-c*x+h*v],d=f(0,o%2?1.04:1.42);a.tri([f(-.31,.43),d,f(0,.256)],9922111),a.tri([f(0,.256),d,f(.31,.43)],14921065)}s(.6,.046,.016,va,16),s(.536,.062,.01,Ao,16);for(let o of[-1,1]){x1(n,a,o*1.76,.79,.34,16761434);for(let l=0;l<4;l++){let c=.72+l*.161;a.block(Math.sin(c)*o*1.97,0,Math.cos(c)*1.97,.27,.18,.105,5325137,o*c),a.block(Math.sin(c)*o*1.97,.18,Math.cos(c)*1.97,.28,.038,.118,va,o*c)}}return a.flush(),ri(n,0,-.51,0,6,5.82,398374,.9,!0),n}function M1(e,t,i,r,n,a){let s=i.x-t.x,o=i.z-t.z,l=Math.hypot(s,o),c=nt(e,t.x,0,t.z),h=_t(c);c.rotation.y=Math.atan2(s,o);let f=Math.min(l*.36,r*.96),d=Math.max(f+.42,l-n),x=d-f,v=a?.919:1.04,g=(d+f)/2,m=Math.ceil(x/.312),u=x/m;h.block(0,-.233,g,v,.235,x+.11,2629943),h.block(0,-.182,g,v+.026,.05,x+.08,11301185);for(let M=0;M<m;M++){let b=f+(M+.5)*u;h.block(0,.005,b,v-.1,.037,u*.956,[6180945,7100243,7494740,6312022][M%4]),M%3===1&&h.block(0,.043,b,.068,.012,.068,16764281,Bt/4,!0)}let _=Math.max(1,Math.round(x/1.91));for(let M of[-1,1]){let b=M*v*.5;h.block(b,.008,g,.096,.069,x+.039,Pd),h.block(b,.078,g,.025,.012,x,16764281,0,!0);for(let S=0;S<=_;S++){let E=f+S*x/_;h.block(b,-.92,E,.18,.997,.192,Ao),(S===_||S%2===0)&&x1(c,h,b,E,.21,xc[a],.68)}}h.drum(0,-.55,d,.67,.56,Ao,12,.715),h.drum(0,.009,d,.733,.036,va,12),h.drum(0,.046,d,.664,.019,3880770,12),h.block(0,-.32,d+.53,.82,.35,1.12,6837581),h.flush();let p=_1(c);ri(c,0,-.506,g,v*2.36,x+1.1,331294,.68,!0);let y=ri(c,0,.068,0,1.38,1.87,xc[a],0);return{dim:p,focus(M,b){y.position.z=Math.min(d,Math.max(f,M*(l-n+.047)+.16)),y.material.opacity=b*.74}}}var Dd={dawn:[2434643,16757654,1586523,5277088,6444413,16767428],day:[1059157,10216427,735590,2394513,3235449,16773071],dusk:[2366280,16749146,2105418,5455475,6437203,16761991],night:[527910,4282763,464942,737618,1518920,16768416]};function w1(e,t){return(t===1?[268842,5622713,333609,942439,1065554,16771001]:t===2?[658724,14576216,725032,2701136,2369340,16764598]:t===0?Dd.dusk:Dd[e]||Dd.night).map(r=>new ke(r))}var S1=`
 varying vec3 pt;varying vec2 clip;
 void main(){
    pt=(modelMatrix*vec4(position,1.)).xyz;
    vec4 p=projectionMatrix*viewMatrix*vec4(pt,1.);
    clip=p.xy/p.w*.5+.5;
    gl_Position=p;
 }`,T1=`
 varying vec3 pt;varying vec2 clip;
 uniform vec3 zenith,rim,deep,lagoon;
 uniform float time,night;
 float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
 float noise2(vec2 p){
    vec2 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(hash(a),hash(a+vec2(1.,0.)),f.x),mix(hash(a+vec2(0.,1.)),hash(a+1.),f.x),f.y);
 }`,w4=T1+`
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
 }`,T4=T1+`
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
 }`;function E1(e,t,i,r,n,a){let[s,o,l,c,h]=r,f=nt(e),d={time:{value:0},night:{value:+n},zenith:{value:s},rim:{value:o},deep:{value:l},lagoon:{value:c},ports:{value:i.map(w=>new Z(w.x,w.z,w.radius))},neon:{value:xc.map(w=>new ke(w))}},x={value:new At},v={value:new ke},g=new Pt(new Ol(102,24,12),new ei({vertexShader:S1,fragmentShader:w4,depthWrite:!1,side:xi,uniforms:{...d,slope:{value:0}}}));g.renderOrder=-4,f.add(g);let m=(a>=0?i[a].z:i[0].z)-(t.wide?4.25:5.55),u=new Pt(new Rr(112,88,6,4),new ei({vertexShader:S1,fragmentShader:T4,uniforms:{...d,solar:x,shine:v,foam:{value:1}}}));u.rotation.x=-Math.PI/2,u.position.set(0,-.514,m+43.6),u.renderOrder=-2,f.add(u);let _=_t(f),p=ii(1240);for(let w=0;w<3;w++)for(let C=-33;C<34;){let R=m-w*1.72-(.6+p()*1.67),A=1+p()*2.33,L=(.32+w*.417+p()*1.51)*(.44+.56*Math.min(1,Math.abs(C)/6)),I=Nt(h,.52+w*.14+p()*.28).lerp(o,.045+.054*w*w);if(_.stone(C,-1.31,R,A,L+1.08,2.08,I,p()*Ct),w===0&&a!==2)for(let P=0;P<6;P++){let F=L*.54+.35+p()*1.1,k=C+p()*2.52-1.27,O=R+1.58+p()*.65;for(let V=0;V<3;V++)_.drum(k,-.62+V*F*.24,O,F*(.315-V*.06),F*.614,Nt(h,.42+V*.22).lerp(o,.025),6,0)}w===0&&a===2&&_.block(C,-1,R,1,.62+p()*3.5,2,I),C+=A*.73}let y=Math.min(19,t.w/t.unit),M=t.h/t.unit;for(let w of[-1,1])for(let C=0;C<28;C++){let R=m+C*(M*1.62+7)/28,A=.4+.6*Math.cos(C*1.11),L=.5*y+.91+.61*A,I=w*(L+p()*.52),P=.52+p()*1.35,F=Nt(h,.3+p()*.44);if(_.stone(I,-.54,R,1.55,P,1.81,F,R),C%3){let k=P-.6,O=.64+p(),V=w*(L-.39);for(let $=0;$<3;$++)_.drum(V,k+$*.31*O,R,O*(.54-.102*$),O*.95,Nt(F,.87+$*.32),6,0)}}_.flush(!1);let b=Array.from({length:17},(w,C)=>{let R=(1+C%2*.36)*(.39*y)*(C%2?-1:1),A=m+p()*M*1.5,L=p()*2;return{point:$t(f,R,L,A,.11+p()*.16,16765842),y:L,x:R}}),S=i[a<0?0:a],E=new ke(16750386),T=new ke(16776171);return(w,C)=>{d.time.value=w;let R=S.x+.358*y*C.x,A=S.z-1.6-1.42*C.altitude;x.value.set(R,A,.427+.13*(1-C.altitude),C.day*(a===2?.38:1)),v.value.copy(E).lerp(T,C.white);for(let[L,{point:I,x:P,y:F}]of b.entries())I.position.x=P+.72*Math.sin(w*.27+L),I.position.y=F+.255*Math.cos(w*.53+L*.8),I.material.opacity=.48+.39*Math.sin(w*.92+L*4)}}var Ud=.667,kd=e=>Math.atan2(Math.sin(e),Math.cos(e)),A1=(e,t)=>(e-t.h*.5)/t.unit/Math.sin(Ud);function E4(e,t,i){let r=new ss(t[5],i?2.13:2.42);r.position.set(-11,18,6),r.castShadow=!0,r.shadow.mapSize.set(1024,1024),Object.assign(r.shadow.camera,{left:-18,right:18,top:18,bottom:-18,near:1,far:58}),r.shadow.bias=-38e-5,r.shadow.normalBias=.014;let n=new Bl(i?12046847:16186367,12681829,i?1.46:1.76),a=new ss(9953279,1.46);return a.position.set(7,6,-9),e.add(r,n,a),r}function A4(e,t,i){let r=ec(e,t,i,!0),{root:n,body:a,left:s,right:o,head:l,footA:c,footB:h}=r;a.children[0].material.color.setScalar(.83);let f=c.position.y,d=h.position.y,x=ri(n,0,.022,0,1.48,1.08,593187,.91,!0),v=-.22;function g(m,u,_,p,y,M,b){v+=kd(u-v)*(b?1:1-Math.exp(-M*17)),n.position.set(m.x,.084,m.z),n.rotation.y=v;let S=Math.sin(_)*p,E=Math.cos(_)*p;a.position.y=.043*Math.abs(E),a.rotation.x=p*.084,a.rotation.z=S*.032,l.rotation.y=.53*Ti(kd(u-v),-.62,.62)+Math.sin(y*.63)*.126*(1-p),l.rotation.x=-.067+.032*E,c.rotation.x=S*.7,h.rotation.x=-S*.7,c.position.y=f+.158*Math.max(0,E),h.position.y=d+.158*Math.max(0,-E),s.rotation.x=-S*.82,o.rotation.x=S*.82,s.rotation.z=-.078,o.rotation.z=.078,x.material.opacity=.81-.19*Math.abs(E)}return{walk:g,root:n}}function C1(e,t){let i=new Nn(-1,1,1,-1,.1,195),r=new as,n=new ke(16776693),a=new ke(16310723),s,o,l,c,h,f,d,x=-1,v=!0,g="night",m=0,u=!1,_=!1,p=0,y,M=-1/0,b=null,S=1.67,E=-1,T=-1,w=0,C=0,R=!0;function A(V,$,Y=0,he=0){!V||!$||s&&s.w===V&&s.h===$&&s.top===Y&&s.bottom===he||(s=vc(V,$,Y,he),v=!0)}function L(V){let $=Id.indexOf(V.focus),Y=V.result&&$>=0,he=V.sky||"night",le=Number(V.avatar)||0;(g!==he||_!==!!Y||Y&&$!==T)&&(v=!0),c&&m!==le&&(ms(c.root),c=null),g=he,m=le,_=!!Y,T=$,u=!!V.still,p=V.aside||0,(u||_||!o)&&(E=T,w=E===-1?0:1,C=0,R=!0),E===-1&&T>=0&&(E=T)}function I(){o&&(ms(o),h.shadow.dispose?.(),o=c=f=null)}function P(){I(),x=_?T:-1,o=nt(r);let V=w1(g,x),$=g==="night"||x===2;h=E4(o,V,$);let Y=s.wide;l={x:0,z:A1(s.hub,s)};let he=Y?1.06:1;f=s.zones.map(({id:le,x:X,y:ie},re)=>{let fe=(re?1.77:2.16)*he,K={x:(X-s.w/2)/s.unit,z:A1(ie,s),radius:fe};if(_&&re!==T)return K;let oe=y1(o,t,le,re,he,re===1?.33:re===2?-.36:.023);oe.root.position.set(K.x,0,K.z),K.city=oe;let N=(re===0?2.69:1.97)*he,me=K.z-l.z,Ae=Math.hypot(K.x,me),Fe=Ti(1-N/Ae);return K.end={x:K.x*Fe,z:l.z+me*Fe},K.bearing=Math.atan2(K.x,me),_||(K.road=M1(o,l,K,1.97,N,re)),K}),_||b1(o,0,l.z,1),d=E1(o,s,f,V,$,x),v=!1}function F(V){if(C=0,E<0||u||_)return;let $=T===E,Y=$?E===0?.93:.8:T>=0?.18:.51,he=Ti(w+($?1:-1)*V/Y);C=Math.sign(he-w),w=he,!w&&!$&&(E=T,C=0)}function k(V){if(!s)return;let $=b==null?0:Ti((V-b)/1e3,0,.144);b=V,v&&P(),u||(S+=$,F($));let Y=u?2:S,he=Ye(w),le={x:0,z:0},X=0,ie=Ud,re=s.unit,fe=.5,K=.5,ee={...l};if(E>=0){let Ae=f[E],Fe=p>0&&!_,rt=Math.min((s.w-p)*.75/(E===0?5.28:4.74),s.h*(_?.046:Fe?.103:E===0?.052:.059))/s.unit;re=s.unit*Math.pow(rt,he);let Re=Ye((w-.065)/.891);ee.x=Ae.end.x*Re,ee.z=Rt(l.z,Ae.end.z,Re),le={x:Ae.x*he,z:Ae.z*he},ie=Rt(Ud,_?.412:E===0?.532:.41,he),X=[.32,-.23,.23][E]*he,fe=Rt(.5,.5-p*.5/s.w,he),K=Rt(.5,_?.262:Fe?.553:.294,he)-(!_&&!Fe?.054*Math.sin(Bt*he):0),_||Ae.road.focus(Re,Math.sin(Re*Bt))}if(!_){c||(c=A4(o,m,1.03));let Ae=f[E],Fe=Ae?Ae.bearing:-.22,ye=C?Ti(Math.min(w,1-w)*8):0,rt=-.22;Ae&&(rt=C<0?Fe+Bt:Fe,rt+=kd(-.42-rt)*Ye((w-.843)/.157),w<.07&&C<0&&(rt=-.22));let Re=Ye((w-.065)/.891)*(E===0?5.5:3.5)*Ct;c.walk(ee,rt,Re,ye,Y,$,R)}R=!1;for(let[Ae,Fe]of f.entries()){if(!Fe.city||(Fe.city.update(Y),_))continue;let ye=Ae===E||E<0?1:1-Ye((w-.32)/.57);Fe.city.dim(ye),Fe.road.dim(ye)}(!y||V-M>=15e3)&&(y=ac(),M=V),h.position.set(14*y.x,12+10*y.altitude,6),h.color.set(16753764).lerp(n,y.white).lerp(a,1-y.day),h.intensity=1.81+.28*y.day,d(Y,y);let oe=s.w/re,N=s.h/re;i.left=-fe*oe,i.right=oe*(1-fe),i.top=K*N,i.bottom=-(1-K)*N;let me=wt(le.x,0,le.z);i.position.set(me.x+42*Math.sin(X)*Math.cos(ie),42*Math.sin(ie),me.z+42*Math.cos(X)*Math.cos(ie)),i.lookAt(me),i.updateProjectionMatrix(),i.updateMatrixWorld(!0),e(r,i,x<0?g==="dusk"?0:1:x,Y,null,0,0)}function O(){return!u&&!_&&(T!==E||E>=0&&w<1)}return{resize:A,accept:L,frame:k,active:O,progress:()=>w,pause(){b=null,M=-1/0},dispose:I}}function R1(e){let t=e.parentElement,i=t.querySelector(".lobby-foot"),r=t.querySelector(".welcome"),n=Array.from(t.querySelectorAll('.gateways [data-act="choose"]')),a=C1((...R)=>l(...R),gc),s,o,l,c,h=0,f=0,d="",x=!1,v=!1,g=!1,m=()=>g||v||document.hidden||!e.isConnected;function u(){h&&cancelAnimationFrame(h),h=0,a.pause()}function _(){c?.removeEventListener("webglcontextlost",p),l?.dispose?.(),o?.dispose?.(),o?.forceContextLoss?.(),o=l=null,d=""}function p(R){R.preventDefault(),g||(_(),x=!0,E(s))}function y(){let R=e.getBoundingClientRect(),A=Math.round(R.width),L=Math.round(R.height);if(!A||!L)return!1;let I=r?Math.round(r.getBoundingClientRect().bottom-R.top)+7:0,P=i?Math.round(R.bottom-i.getBoundingClientRect().top)+8:0,F=vc(A,L,I,P);n.forEach(($,Y)=>{let{left:he,top:le,width:X,height:ie}=F.zones[Y],re="left:"+he+"px;top:"+le+"px;width:"+X+"px;height:"+ie+"px";$.getAttribute("style")!==re&&$.setAttribute("style",re)});let k=0;if(s.result){let $=t.querySelector(".play-surface")?.getBoundingClientRect();$&&(k=Math.max(0,A-$.width-2*($.left-R.left)))}else if(s.focus&&(A>=850||A>L&&L<=470)){let $=document.querySelector("dialog[open][data-kind=config]");$&&(k=$.offsetWidth+Math.min(A*.062,84))}a.resize(A,L,I,P),a.accept({...s,aside:k}),o||(c=document.createElement("canvas"),[o,l]=fc(c,x),x||c.addEventListener("webglcontextlost",p),e.dataset.surface=x?"cpu":"gl");let O=Math.min(devicePixelRatio||1,1.75,1640/Math.max(A,L)),V=[A,L,O].join("/");return V!==d&&(o.setPixelRatio(O),o.setSize(A,L,!1),d=V),!0}function M(R){a.frame(R),c.parentElement!==e&&e.replaceChildren(c);let A=a.active()?"walking":"rest";e.dataset.motion!==A&&(e.dataset.motion=A);let L=!s.focus&&a.progress()>.18;e.classList.contains("returning")!==L&&e.classList.toggle("returning",L),f=R}function b(){if(u(),_(),!x)return x=!0,E(s);e.dataset.surface="unavailable"}function S(R){if(h=0,m())return u();let A=a.active()?x?16:45:x?6:20;if(R-f>1e3/A-1)try{M(R)}catch{return b()}s.still||(h=requestAnimationFrame(S))}function E(R,A=v){if(s=R,v=A,!R||m())return u();try{if(!y())return;M(performance.now())}catch{return b()}!h&&!s.still&&(h=requestAnimationFrame(S))}let T=()=>E(s),w=typeof ResizeObserver<"u"?new ResizeObserver(T):null;for(let R of[e,r,i])R&&w?.observe(R);document.addEventListener("visibilitychange",T),window.addEventListener("resize",T);function C(){g=!0,u(),w?.disconnect(),document.removeEventListener("visibilitychange",T),window.removeEventListener("resize",T),a.dispose(),_(),e.replaceChildren(),e.removeAttribute("data-motion")}return{host:e,update:E,dispose:C}}var _c=[[0,"night","今夜玩哪一局？"],[5,"dawn","早安，开一局？"],[10,"day","今天玩哪一局？"],[17,"dusk","傍晚，来一局？"],[20,"night","今晚玩哪一局？"]];function Co(e=new Date){let t=e.getHours(),i=_c.length-1;for(;i&&t<_c[i][0];)i--;let[,r,n]=_c[i];return{id:r,title:n,file:(r==="night"?"wintergarden":r)+".webp"}}function L1(e,t=()=>new Date){let i=null;function r(){i!==null&&clearTimeout(i),i=null}function n(){r();let a=t(),s=new Date(a.getTime()),o=_c.find(([l])=>l>a.getHours());s.setHours(o?o[0]:24,0,0,0),i=setTimeout(n,Math.max(50,s.getTime()-a.getTime()+25)),typeof i?.unref=="function"&&i.unref(),e(Co(a))}return{start:n,stop:r}}var I1={pawn:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zM8 4h4v4H8zM4 8h4v4H4zm4 4h4v4H8zm-4 4h4v4H4zM16 4h4v4h-4zm-4 4h4v4h-4zm4 4h4v4h-4zm-4 4h4v4h-4z"/>',cube:'<path d="M14 4h4v2h-4zm-4-2h4v2h-4zM6 8h4v2H6zm0 10h4v2H6zm4-8h4v2h-4zm0 10h4v2h-4zm4-12h4v2h-4zm0 10h4v2h-4zM6 4h4v2H6zM2 6h4v2H2zm0 10h4v2H2zM18 6h4v2h-4zm0 10h4v2h-4z"/>  <path d="M2 6h2v12H2zm18 0h2v12h-2zm-8 6h2v8h-2z"/>',photo:'<path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zm-4 8h2v2h-2zm-2 2h2v2h-2zm4 0h2v2h-2zm-8 0h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2z"/>  <path d="M20 16h2v2h-2zM8 16h2v2H8zm-2 2h2v2H6zM8 6h2v2H8zM6 8h2v2H6zm2 2h2v2H8zm2-2h2v2h-2z"/>',expand:'<path d="M4 13h16v-2H4zm7-8h2V3h-2zM9 7h4V5H9zm4 0h2V5h-2zm2 2h2V7h-2zM7 9h8V7H7zm4 10h2v2h-2zm-2-2h4v2H9zm4 0h2v2h-2zm2-2h2v2h-2zm-8 0h8v2H7z"/>',pivot:'<path d="M17 5h2v2h-2zM5 17h2v2H5zm6-14h2v6h-2zM9 1h2v8H9zm0 8h2v2H9zm10 8H9v2h10zM5 7H3v10h2z"/>  <path d="M13 15h-2v6h2zm2-2h-2v8h2zm0 8h-2v2h2zM5 5h10v2H5zm14 12h2V7h-2z"/>',people:'<path d="M5 2h6v2H5zm10 0h4v2h-4zM5 10h6v2H5zm10 0h4v2h-4zm4-6h2v6h-2zm-8 0h2v6h-2zM3 4h2v6H3zM0 18h2v4H0zm14 0h2v4h-2zm8 0h2v4h-2zM4 14h8v2H4zm12 0h4v2h-4zM2 16h2v2H2zm10 0h2v2h-2zm8 0h2v2h-2z"/>',clock:'<path d="M6 2h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zm-2-2h2v2h-2zM4 4h2v2H4zm2 18h12v-2H6zm12-2h2v-2h-2zM4 20h2v-2H4zm7-14h2v7h-2zm2 7h2v2h-2zm2 2h2v2h-2z"/>',history:'<path d="M6 2h14v2H6zm0 18h14v2H6zM20 4h2v16h-2zM4 4h2v16H4z"/>  <path d="M2 7h6v2H2zm0 4h6v2H2zm0 4h6v2H2zM16 4h2v16h-2z"/>',speaker:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm10 0h-4v-2h4v2ZM7 10H5v4h2v2H3V8h4v2Zm14 6h-2V8h2v8Zm-4-2h-2v-4h2v4ZM9 8H7V6h2v2Zm10 0h-4V6h4v2Z"/>',mute:'<path d="M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm-2-8H5v4h2v2H3V8h4v2Zm10.001 5.224h-2v-2H17v-2h-1.999v-2h2v2H19v2h-1.999v2Zm3.999 0h-2v-2h2v2Zm0-4h-2v-2h2v2ZM9 8H7V6h2v2Z"/>',book:'<path d="M2 3h9v2H2zM0 19h11v2H0zM13 3h9v2h-9zm0 16h11v2H13zM11 5h2v18h-2zM0 5h2v14H0zm22 0h2v14h-2zm-7 2h5v2h-5zm0 4h5v2h-5zm0 4h2v2h-2z"/>',arrow:'<path d="M4 11v2h16v-2zm12 2v2h2v-2zm-2 2v2h2v-2zm-2 2v2h2v-2zm4-6V9h2v2z"/>  <path d="M14 15V7h2v8zm-2 2V5h2v12z"/>',right:'<path d="M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z"/>',down:'<path d="M13 16h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 10H5V8h2v2Zm12 0h-2V8h2v2Z"/>',back:'<path d="M20 11v2H4v-2zM8 13v2H6v-2zm2 2v2H8v-2zm2 2v2h-2v-2zm-4-6V9H6v2z"/>  <path d="M10 15V7H8v8zm2 2V5h-2v12z"/>',close:'<path d="M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z"/>',key:'<path d="M11 18H3V16H11V18ZM23 15H21V18H17V16H19V13H21V11H11V8H13V9H23V15ZM3 16H1V8H3V16ZM17 16H15V15H13V16H11V13H17V16ZM9 14H5V10H9V14ZM11 8H3V6H11V8Z"/>',ticket:'<path d="M4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2zM4 8h16v4H4zm2 6h6v2H6z"/>',check:'<path d="M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z"/>',plus:'<path d="M13 11h7v2h-7v7h-2v-7H4v-2h7V4h2v7Z"/>',copy:'<path d="M8 6h12v2H8zM4 2h12v2H4zm2 6h2v12H6zM2 4h2v12H2zm6 16h12v2H8zM20 8h2v12h-2zm-4-4h2v2h-2zM4 16h2v2H4z"/>',chat:'<path d="M20 2H4v2h16zm0 14H6v2h14zm2-12h-2v12h2zM4 4H2v18h2zm2 14H4v2h2zm0-6h4v2H6zm0-4h8v2H6z"/>',send:'<path d="M4 19h4v2H2v-8h2v6Zm8 0H8v-2h4v2Zm4-2h-4v-2h4v2Zm4-2h-4v-2h4v2Zm-10-2H4v-2h6v2Zm12 0h-2v-2h2v2ZM8 5H4v6H2V3h6v2Zm12 6h-4V9h4v2Zm-4-2h-4V7h4v2Zm-4-2H8V5h4v2Z"/>',star:'<path d="M11 1h2v4h-2zm0 22h2v-4h-2zM9 5h2v4H9zm0 14h2v-4H9zm4-14h2v4h-2zm0 14h2v-4h-2zM5 9h4v2H5zm14 0h-4v2h4zM1 11h4v2H1zm22 0h-4v2h4zM5 13h4v2H5zm14 0h-4v2h4z"/>',cards:'<path d="M6 8h12v2H6zm0 4h8v2H6zM4 4h16v2H4zm0 14h16v2H4zM2 6h2v12H2zm18 0h2v12h-2z"/>',eye:'<path d="M16 20H8v-2h8v2Zm-8-2H4v-2h4v2Zm12 0h-4v-2h4v2ZM4 16H2v-2h2v2Zm10-6h-2v2h2v-2h2v4h-2v2h-4v-2H8v-4h2V8h4v2Zm8 6h-2v-2h2v2ZM2 14H0v-4h2v4Zm22 0h-2v-4h2v4ZM4 10H2V8h2v2Zm18 0h-2V8h2v2ZM8 8H4V6h4v2Zm12 0h-4V6h4v2Zm-4-2H8V4h8v2Z"/>',lock:'<path d="M5 8h14v2H5zm0 12h14v2H5zM3 10h2v10H3zm16 0h2v10h-2zM7 4h2v4H7zm2-2h6v2H9zm6 2h2v4h-2z"/>',replay:'<path d="M13 20H9V18H13V20ZM19 16H21V18H19V20H17V18H15V16H17V8H19V16ZM9 18H7V16H9V18ZM7 6H9V8H7V16H5V8H3V6H5V4H7V6ZM15 16H13V14H15V16ZM23 16H21V14H23V16ZM3 10H1V8H3V10ZM11 10H9V8H11V10ZM17 8H15V6H17V8ZM15 6H11V4H15V6Z"/>',flag:'<path d="M4 2h2v20H4z"/>  <path d="M4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z"/>',play:'<path d="M15 11h-2V9h2zm0 4h-2v-2h2zm-2 2h-2v-2h2zm0-8h-2V7h2zm-2-2H9V5h2zM9 21H7V3h2zm6-8h2v-2h-2zm-6 4h2v2H9z"/>',crown:'<path d="M3 3h2v12H3zm16 0h2v12h-2zm-8 0h2v2h-2zM9 5h2v2H9zM5 5h2v2H5z"/>  <path d="M3 3h2v2H3zm4 4h2v2H7zm6-2h2v2h-2zm2 2h2v2h-2zm2-2h2v2h-2zM5 15h14v2H5zm-2 4h18v2H3z"/>',shuffle:'<path d="M10 19H2v-2h8v2Zm12 0h-8v-2h8v2Zm-10-2h-2v-6h2v6Zm6-10h2v2h2v2h-2v2h-2v2h-2v-4h-4V9h4V5h2v2ZM8 11H2V9h6v2Z"/>',spy:'<path d="M15 10h5v2h-5zM4 10h5v2H4zm16 2h2v5h-2zM9 12h2v5H9zm4 0h2v5h-2zM2 12h2v5H2zm13 5h5v2h-5zM4 17h5v2H4zm7-5h2v2h-2zM2 6h2v6H2zm18 0h2v6h-2zM4 4h2v2H4zm14 0h2v2h-2zM6 12h3v2H6zm11 0h3v2h-3zM4 14h2v3H4zm11 0h2v3h-2zm-9 2h3v1H6zm11 0h3v1h-3zm-9-2h1v2H8zm11 0h1v2h-1z"/>',shield:'<path d="M4 2h16v2H4zM2 4h2v10H2zm18 0h2v10h-2zM4 14h2v2H4zm2 2h2v2H6zm4 4h4v2h-4zm10-6h-2v2h2zm-2 2h-2v2h2zm-2 2h-2v2h2zm-6 0H8v2h2z"/>',mask:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',dossier:'<path d="M4 4h6v2H4zm0 14h16v2H4zM20 8h2v10h-2zM2 6h2v12H2zm8 0h10v2H10z"/>',case:'<path d="M2 8h2v12H2zm18 0h2v12h-2zM4 6h16v2H4zm0 14h16v2H4zM8 4h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2z"/>',focus:'<path d="M5 1h14v2H5zM3 3h2v2H3zm0 16h2v2H3zm16 0h2v2h-2zm0-16h2v2h-2zm2 2h2v14h-2zM5 21h14v2H5zM1 5h2v14H1zm8 0h6v2H9zM5 9h2v6H5zm4 8h6v2H9zm8-8h2v6h-2zm-6 0h2v2h-2zM7 7h2v2H7zm0 8h2v2H7zm8 0h2v2h-2zm0-8h2v2h-2zm-6 4h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2z"/>',menu:'<path d="M20 18H4v-2h16v2Zm0-5H4v-2h16v2Zm0-5H4V6h16v2Z"/>',pair:'<path d="M7 2h14v2H7zm0 14h14v2H7zm-4 4h14v2H3zM5 4h2v12H5zM1 8h2v12H1zm20-4h2v12h-2zm-4 6h2v2h-2zm2 2h2v2h-2zm-4 0h2v2h-2zm-2 2h2v2h-2zm-2-8h2v2h-2zM9 8h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2zM3 6h2v2H3zm14 12h2v2h-2z"/>',moon:'<path d="M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z"/>',undo:'<path d="M18 20h-6v-2h6v2Zm2-2h-2v-8h2v8Zm-10-4H8v-2H6v-2H4V8h2V6h2V4h2v4h8v2h-8v4Z"/>',trophy:'<path d="M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z"/>'};var Tt={avalon:{name:"阿瓦隆",type:"阵营推理",time:"30–60",min:5,max:10,intro:"三次远征成功，守住梅林。",steps:[["秘密身份","好人要完成三次任务，邪恶阵营要破坏三次。梅林认得大部分坏人，却不能暴露自己。"],["组队与投票","队长点棋子选人，讨论后分别点「发言完毕」，再投票。同意过半才出发。连续三次否决后，下一支队伍讨论完直接出发。"],["执行任务","队员秘密出牌。好人只能出成功，坏人可选失败。通常有一张失败牌就失败，7 人及以上的第四轮需要两张。"],["最后的机会","好人完成三次任务后，刺客还有一次机会指出梅林。命中则邪恶阵营翻盘，猜错则好人获胜。"]],hint:"第一次玩？当好人就观察投票，当坏人也可以先帮忙完成任务。"},undercover:{name:"谁是卧底",type:"语言推理",time:"10–20",min:3,max:8,intro:"说出线索，找出拿到不同词的人。",steps:[["看自己的暗号","多数人拿到同一个词，卧底拿到另一个相近的词。只有暗号是确定的，谁都可能是卧底。"],["描述暗号","每人说一个特征，不要直接说出暗号。说完请点「发言完毕」。线上依次发言，线下自行决定先后。"],["投出怀疑对象","点一位玩家，再确认投票。最高票出局，平票时只在并列玩家中重投。出局后可以旁观。"],["揭晓胜负","找出所有卧底，平民获胜。场上卧底人数达到平民人数，卧底获胜。"]],hint:"第一句可以从使用场景说起，给自己留一点余地。"},cipher:{name:"无间风云",type:"警匪推理",time:"15–30",min:4,max:8,intro:"查清身份，保住己方首领。",steps:[["确认阵营","每人三张底牌。探长带领忠警，主谋带领黑警，首领牌优先。没有首领牌，就看忠诚与变节哪种更多。"],["每回合选一项行动","调查一张暗牌、领装备、拿枪牌或开枪。领装备和拿枪牌都要亮一张自己的暗牌，全部已亮则免。"],["瞄准与开枪","拿枪时先选目标，下次轮到你才能开枪。持枪时若调查或领装备，行动后可以改指。开枪后 24 秒自动结算，全员表态可提前结算。开枪者可在结算前撤回。"],["保护首领","没有人阻止时，目标亮出全部底牌。普通成员出局，首领第一次受伤并补装备，第二次出局。对方首领出局即胜。一人集齐两张首领牌则独赢。"],["使用装备","共 16 种装备，每人只留一件。有人开枪时，「证人保护」能阻止开枪，旁观者可用「替身通行证」代替目标。选「不干预」后就不能再用装备。"],["咖啡接手","在别人的回合打出咖啡，等对方结束后轮到你，再从你的位置继续。"]],hint:"初次试玩先查一张牌。只看到一张忠诚，还不能确定对方是忠警。"}},yi={good:"好人",evil:"邪恶",civilian:"平民",undercover:"卧底",honest:"忠警",crooked:"黑警",solo:"双面人"},se=(e,t=20)=>`<svg class="glyph" aria-hidden="true" width="${t}" height="${t}" fill="currentColor" viewBox="0 0 24 24">${I1[e]||""}</svg>`,Te=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);function bi(e,t=""){let i=ci(e);return`<span aria-hidden="true" class="portrait ${t}" data-animal="${i.name}"><img class="portrait-strip${i.duo?" duo-strip":i.masked?" masked-strip":""}" alt="" draggable="false" src="./art/${i.photo}" style="left:-${i.x}%;top:-${i.y}%"></span>`}var bs=e=>`<span aria-hidden="true" class="illustration ${e}"></span>`,Nd=e=>`<span class="metadata">${se("people",17)} ${e.min}–${e.max} 人<i></i>${se("clock",16)} ${e.time} 分钟</span>`,Fd=()=>'<span class="trim" aria-hidden="true"></span>';function P1(e){let t=Tt[e];return`<div class="guide ${e}"><div class="guide-banner"><div class="minor-heading">${se("book")} 游戏规则</div>
    <h2 id="dialog-title">${t.name}${e==="cipher"?" · 雾港对峙":""}</h2>${Nd(t)}
    <p>${t.intro}</p></div>
    <ol>${t.steps.map(([i,r])=>`<li><div><strong>${i}</strong><p>${r}</p></div></li>`).join("")}</ol>
    <aside>${se("star",16)}${t.hint}</aside></div>`}var te=(e,t,i="plain",r=!1,n="")=>`<button type="button" class="${i}" data-act="${e}" ${r?"disabled":""} ${n}>${t}</button>`,xa=(e,t,i,r="")=>te(e,se(t),"tool",!1,`aria-label="${i}" title="${i}" ${r}`);function D1(e){return`<canvas width="640" height="548" data-realm="${e}" class="miniature" aria-hidden="true"></canvas>`}var C4=(e,t)=>typeof e=="string"&&e.startsWith(t)&&/^[A-Za-z0-9_-]{32}$/.test(e.slice(t.length));function R4(e){let t=crypto.getRandomValues(new Uint8Array(24));return e+btoa(String.fromCharCode(...t)).replace(/\+/g,"-").replace(/\//g,"_")}function zd(e,t,i){let r=["avalon","undercover","cipher"].includes(i)?"invite-"+i+".html":"",n=new URL("./"+r,e);return n.searchParams.set("room",String(t)),n.href}async function yc(e,t,i=""){let r=new AbortController,n=setTimeout(()=>r.abort(),i?15e3:8500);try{let a={"Content-Type":"application/json"};i&&(a["X-Roundtable-Book"]=i);let s=await fetch(e,{method:"POST",headers:a,body:JSON.stringify(i?{...t,avatar20:!0}:t),signal:r.signal,credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer"}),o=await s.json();if(s.status>=500)throw Error("暂时无法连接房间服务。");if(!s.ok||!o.ok)throw Object.assign(new Error(o.error||"操作没有完成，请重试"),{code:o.errorCode||"REQUEST",active:o.active});return o}finally{clearTimeout(n)}}function Ms(e){return Object.assign(new Error(e),{code:"STORAGE"})}function U1(e,t){if(!e)return null;let i=new URL(e),r=["127.0.0.1","localhost"].includes(i.hostname);if(i.protocol!=="https:"&&!r)throw Error("请使用安全的连接。");let n="WX1.",a=m=>C4(m,n),s=i.href,o="roundtable.wechat.v1";function l(){try{let m=t().getItem(o);return a(m)?m:null}catch{return null}}function c(m){if(!a(m))throw Ms("存档码格式不正确。");try{if(t().setItem(o,m),l()===m)return}catch{}throw Ms("请允许当前浏览器保存网站数据，再使用云存档。")}let h=l();function f(){if(!h){let m=l()||R4(n);c(m),h=m}if(l()!==h)throw Ms("此设备已切换存档，请刷新页面。");return h}async function d(m){let u=f(),_=await yc(s,m,u);if(h!==u||l()!==u)throw Ms("此设备已切换存档，请刷新页面。");return _}async function x(m){let u=m.trim();if(!a(u))throw Ms("请输入以 "+n+" 开头的完整个人存档码。");let _=await yc(s,{op:"book"},u);if(!_.profile)throw Ms("找不到这份存档，请核对后重试。");return{key:u,profile:_.profile,active:_.active}}function v(m){c(m),h=m}function g(){h&&h===l()&&t().removeItem(o),h=null}return{call:d,preview:x,use:v,forget:g,storageName:o,exists:()=>!!h,key:()=>h&&l()===h?h:null}}function bc(){let e=crypto.getRandomValues(new Uint8Array(1))[0]%_r.length;return{avatar:e,nickname:_r[e]}}function k1(){return'<span class="edition" title="微信和网页共用同一张桌">微信同桌</span>'}function Od(e){return!e||!Tt[e.id]?"":te("resume",se("replay",16)+"继续"+Tt[e.id].name+" · "+Te(e.code),"resume-room")}function N1(e){return`<div class="archive-bar"><div class="archive-note">${se(e?"check":"key",17)}
    <span>${e?"已连接云存档":"保存名片或开局时建立云存档"}</span></div>
    ${te("archive",e?"备份与恢复":"找回存档","inline")}</div>`}function F1(e,t){return`<div class="sheet archive">
    <div class="minor-heading">${se("lock",17)} 仅自己可见</div><h2 id="dialog-title">个人云存档</h2>
    <p class="note">微信与网页共用同一份 WX1 存档。</p>
    ${t?`<div class="archive-person">${bi(e.avatar)}
      <div><b>${Te(e.nickname)}</b><small>个人资料和已结束的对局自动保存</small></div></div>
      <p>换设备前请备份个人存档码。凭它就能找回名片和战绩，这也是唯一的恢复凭证。</p>
      <div class="archive-warning">${se("lock",18)}<span>请保存在安全的地方。邀请朋友只需要房间号，别把存档码发给任何人。</span></div>
      ${te("copyBook",se("copy",18)+"复制个人存档码","primary")}
      ${te("revealBook",se("eye",16)+"显示存档码","secondary",!1,'aria-pressed="false"')}
      <div class="secret-output" hidden><input id="backup-value" aria-label="我的个人存档码" readonly autocomplete="off" spellcheck="false"></div>`:"<p>已经玩过？输入之前备份的个人存档码，在这里继续使用自己的头像、昵称和对局记录。</p>"}
    ${te("restoreBook",se("key",17)+(t?"使用其他存档":"输入个人存档码"),t?"secondary":"primary")}
    <p class="privacy-note">无需注册。昵称和头像会显示给同桌玩家。个人记录保存游戏、时间、人数、自己的身份和赛果，不保存聊天内容与他人身份。房间闲置约四小时后失效。</p>
    <div class="archive-actions">
       ${te("editCard","返回名片","inline")}
       ${t?te("bookOptions","存档管理","inline"):""}
    </div></div>`}function z1(e){return`<form class="sheet archive" id="restore-book">
    <div class="minor-heading">${se("key",17)} 跨设备恢复</div><h2 id="dialog-title">找回个人存档</h2>
    <p>请在原设备上点右上角头像，打开「备份与恢复」并复制存档码。</p>
    <label for="restore-value">个人存档码</label>
    <input id="restore-value" type="password" class="field" name="pass" maxlength="90" placeholder="WX1. …" autocomplete="off" autocapitalize="none" spellcheck="false" required>
    ${e?"<small>这会切换本机的存档。请先备份当前存档码，原记录会保留在云端。</small>":""}
    <button class="primary">核对存档</button>${te("archive","返回","secondary")}</form>`}function O1(e){return`<div class="sheet archive"><h2 id="dialog-title">使用这份存档？</h2>
    <div class="archive-person">${bi(e.avatar)}<strong>${Te(e.nickname)}</strong></div>
    <p>确认后，本设备将同步这份名片和对局记录。</p>
    ${te("useBook","确认使用","primary")}${te("archive","取消","secondary")}</div>`}function H1(){return`<div class="sheet archive"><h2 id="dialog-title">存档管理</h2>
    <p>退出后本机将不再关联这份云存档。请先备份存档码，否则无法找回。</p>
    ${te("archive","返回备份","primary")}
    ${te("forgetBook","仅在本机退出","secondary")}
    ${te("erasePrompt","删除我的云存档","danger")}</div>`}function B1(){return`<form class="sheet archive" id="erase-book">
    <h2 id="dialog-title">删除云存档？</h2>
    <p>删除后，所有设备上的这份名片、战绩和存档码都将失效。此操作无法撤销。</p>
    <label for="confirm-erase">请输入「删除」以确认</label>
    <input id="confirm-erase" name="confirm" class="field" required autocomplete="off" pattern="删除" maxlength="2">
    <button class="danger" disabled>永久删除</button>
    ${te("archive","取消","secondary")}</form>`}function V1(e){return`<div class="sheet archive"><h2 id="dialog-title">已在另一张桌边</h2>
    <p>${Te(Tt[e.id]?.name)} · ${Te(e.code)}。一份存档只能占一个座位，回到原桌后可以继续或离开。</p>
    ${te("resume","回到原桌","primary")}${te("close","返回大厅","secondary")}</div>`}var L4=e=>new Date(e).toLocaleString("zh-CN",{year:"numeric",month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit",hour12:!1});function Hd(e,t,i=1){let{wins:r,total:n,entries:a,before:s}=t,o=a.map(l=>{let c=Tt[l.id],h=l.role||yi[l.side];if(!c)return"";let f=Te(l.count)+" 人",d=l.seconds<60?"不到 1 分钟":Math.max(1,Math.round(l.seconds/60))+" 分钟",x=l.id==="avalon"?"任务 "+l.trace.filter(v=>v==="win").length+" 成 "+l.trace.filter(v=>v==="loss").length+" 败":"共 "+l.rounds+(l.id==="cipher"?" 回合":" 轮");return`<details class="past-game ${l.id}">
      <summary>
        <span class="mini-art">${bs(l.id)}</span>
        <span class="past-name"><b>${c.name}</b><small>${L4(l.at)} · ${f}</small></span>
        <span class="past-label ${l.won?"victory":""}">${l.won?"胜利":"落败"}<small>${Te(h)}</small></span>
        ${se("down",15)}
      </summary>
      <div class="past-result">${Te(yi[l.winner])}胜利 · ${x}<small>${d}${l.practice?" · 单人试玩":""}${l.reason?" · "+Te(l.reason):""}</small></div>
    </details>`}).join("");return`<div class="sheet archive results">
    <h2 id="dialog-title">对局记录</h2>
    <div class="stats">
      ${bi(e.avatar)}
      <div><b>${Te(e.nickname)}</b><small>${n?"云端记录":"个人名片"}</small></div>
      <span><strong>${n}</strong>总局数</span><span><strong>${r}</strong>获胜</span>
    </div>
    ${n?`<div class="past-list">${o}</div>`:`<div class="empty">${se("history",37)}<p>还没有完成的对局</p><small>每次结算都会自动记录你的身份和赛果。</small>${te("close","去选一局","secondary")}</div>`}
    ${i>1||s?`<div class="book-pages">${te("newer","上一页","inline",i===1)}<span>${i}</span>${te("older","下一页","inline",!s)}</div>`:""}
    ${te("archive",se("key",16)+"存档备份与恢复","inline archive-link")}</div>`}function Mc(e=0){let t=null,i=e;return{advance(r){return t!==null&&(i+=Math.max(0,Math.min(160,r-t))),t=r,i},read(){return i},pause(){t=null}}}function Mr(e,t){let i=Math.min(1,Math.max(0,e/t));return i*i*(3-2*i)}function Sc(e=0){let t=Mc(e),i=Mc(e),r=t;return{focus(n){let a=n?i:t;return a===r?!1:(r.pause(),r=a,r.pause(),!0)},read:()=>r.read(),pause:()=>r.pause(),advance:n=>r.advance(n)}}function G1(e,t,i="",r=!1){if(e&&e.posture===t&&e.mark===i)return e;let n={posture:t,mark:i,pose:null,lighting:[0,0,0,0],move:null};if(!e?.pose||r||i==="private"||e.mark==="private"||e.mark==="nominated"&&i!=="voting"||e.mark==="voting"&&!i)return n;let a=i==="joining"||i==="nominated",s=i==="runoff"&&e.mark!=="runoff";return!a&&!s&&e.posture===t&&!e.move||(n.move={from:e.pose.slice(),glow:e.lighting[3],raised:a,candidate:s,start:null}),n}function $1(e,t,i,r){let n=e.move;n&&n.start==null&&(n.start=i);let a=n?Math.max(0,i-n.start):0;if(!n||r||a>=(n.raised||n.candidate?660:230))return e.pose=t,e.move=null,e.lighting[3]=0,t;let s=Mr(a,220),o=t.map((h,f)=>n.from[f]+(h-n.from[f])*s),l=n.raised?.92:n.candidate?.48:0,c=a<85?n.glow+(l-n.glow)*Mr(a,85):l*(1-Mr(a-85,575));return e.lighting[3]=c,n.raised&&(o[2]+=.32*Math.sin(Math.PI*Mr(a,395))),e.pose=o,o}var Ss=[{id:"lens",title:"显影镜",effect:"查验另一人的一张暗牌，不消耗本轮行动。",when:"任意行动阶段"},{id:"press",title:"记者证",effect:"选一张你亲自查过、仍然有效的暗牌，向全桌公开。",when:"任意行动阶段"},{id:"veil",title:"化名册",effect:"收回你的一张普通明牌，重新混排自己的暗牌。已受伤时不可用。",when:"任意行动阶段"},{id:"swap",title:"调包信",effect:"交换自己与另一人各一张暗牌。可能更换阵营，集齐两张首领牌可独赢。",when:"任意行动阶段"},{id:"seal",title:"封存令",effect:"让另一位持牌者交回枪牌，解除其指向。",when:"任意行动阶段"},{id:"witness",title:"证人保护",effect:"阻止本次开枪，开枪者交回枪牌。已表态后不能再用。",when:"开枪后、结算前"},{id:"shift",title:"换班表",effect:"改变轮转方向，此后按新方向行动。",when:"任意行动阶段"},{id:"aid",title:"急救箱",effect:"移除一名在场首领的受伤标记。已经亮出的牌仍然公开。",when:"任意行动阶段"},{id:"return",title:"接应车",effect:"令一名出局的普通成员以公开身份回到桌边。",when:"任意行动阶段"},{id:"mirror",title:"替身通行证",effect:"仅旁观者可在表态前替代目标。每次开枪限改一次，倒计时继续。",when:"开枪后、结算前"},{id:"split",title:"密令改签",effect:"把自己的一张普通暗牌在忠诚与变节间翻转，可能换队。首领牌不能改签。",when:"任意行动阶段"},{id:"coffee",title:"咖啡",effect:"当前回合结束后由你行动，再从你的位置按当前方向轮转。已有接手人时不能用。",when:"其他玩家的回合"},{id:"bag",title:"证物袋",effect:"把一位桌友的装备交给另一位桌友，不能交给自己。收到第二件时由接收者选留一件。",when:"任意行动阶段"},{id:"polygraph",title:"测谎仪",effect:"与另一人互查全部暗牌。双方只在各自的私人笔记里看到结果。",when:"任意行动阶段"},{id:"serum",title:"吐真剂",effect:"指定一位还有暗牌的玩家，由对方自己选一张公开。可以指定自己。",when:"任意行动阶段"},{id:"taser",title:"电击器",effect:"自己行动且没有枪牌时，从另一人接手枪牌并立即选定指向。本回合不能开枪。",when:"自己的行动阶段"}];var Lo=Ss.map(e=>e.id),Io=["quest","sunstone","bloodstone","approve","reject","mark","chest","crown","ballot","lantern"],I4=new Set(Lo.concat(Io)),Bd=new Map,tt=14723153,jt=11366206,ni=16771258,qt=1974580,Ro=4605272,wc=7484711,Ts=1209198,Vd=7662559,Es=16742739,_a=9644353,ws=2181233,P4=5517387;function q1(e){return I4.has(e)?(Bd.has(e)||Bd.set(e,cs(e,t=>D4(t,e))),Bd.get(e)):null}function D4(e,t){let{drum:i,box:r,beam:n,face:a,joint:s,at:o}=e,l=(v,g,m,u,_,p,y,M=0)=>r(v,g-_*.5,m,u,_,p,y,M),c=(v,g,m,u,_=0)=>n(v,g,m,u,8,_),h=(v,g,m,u,_,p,y=0,M=24)=>n([v,g,m],[v,g,m+_],u,p,M,y),f=(v,g,m,u,_,p)=>{let y=[[v-u,g,m],[v,g+_,m],[v+u,g,m],[v,g-_,m]];for(let M=0;M<4;M++)a([y[M],y[(M+1)%4],[v,g,m+u*.6]],p,M===0?Je:Zt)};function d(v,g,m,u){for(let _ of[-1,1])for(let p of[-1,1])l(_*(v-12),g+p*(u-6),m,25,9,9,tt,z),l(_*(v-6),g+p*(u-13),m,9,25,9,tt,z)}function x(v,g,m,u=tt){l(v,g,m,26,35,10,u,z),l(v,g,m+6,13,16,4,qt),l(v,g+5,m+10,7,17,4,tt)}if(t==="lens"){c([-134,-80,0],[-15,68,0],21,jt,z),c([-133,-81,0],[-64,6,0],23,wc),c([-144,-95,0],[-133,-81,0],26,tt,z),c([-71,-3,0],[-61,10,0],28,tt,z),h(41,119,-19,107,37,tt,z),h(41,119,18,95,5,qt),h(41,119,23,85,6,2777963,Zt),h(41,119,29,77,4,4697780,Zt),h(41,119,-23,89,6,3843763,Zt);for(let v=0;v<3;v++)c([8+v*18,171-v*6,36],[-11+v*16,143-v*11,36],5-v,12386292,Je);f(93,69,32,7,11,ni)}else if(t==="press"){l(0,56,0,254,166,97,qt),l(0,129,1,258,36,100,9603207,z),l(0,-24,0,256,16,100,jt,z),l(-61,169,4,78,63,58,Ro),l(-61,173,34,54,26,7,ni,Je),l(61,129,52,42,26,12,ws,Zt),i(87,146,2,19,18,_a,12,19,z);for(let v=0;v<4;v++)h(10,49,40+v*21,76-v*5,22,[jt,Ro,tt,qt][v],z);h(10,49,126,44,7,ws,Zt),h(10,49,135,32,4,2700627,Zt),h(-2,66,139,10,2,9556450,Je);for(let v=0;v<3;v++)l(-97+v*9,36,52,4,91,6,5327186);for(let v=0;v<4;v++)l(-68+v*39,44,-51,25,37,9,Ro)}else if(t==="veil"){l(0,67,0,191,254,51,qt),l(4,70,0,192,243,44,ni);for(let v of[-27,27])l(0,70,v,208,262,13,ws);l(-89,70,0,31,260,74,4470098);for(let v of[-40,-18,155,176])l(-89,v,0,34,8,77,tt,z);d(98,70,36,125);for(let v of[-1,1]){c([8,44,38],[v*67,112,38],11,tt,z);for(let g=0;g<3;g++)l(7+v*(35+12*g),83-g*17,39,28,7,9,tt,z)}f(8,66,48,19,40,ni),l(27,-56,1,19,49,6,_a)}else if(t==="swap"){l(0,60,0,299,187,28,14067058),l(0,61,10,288,180,20,ni),a([[-146,149,25],[146,149,25],[0,34,32]],16500621);for(let v of[-1,1])c([v*143,151,26],[0,34,34],3,jt),c([v*141,-24,26],[v*36,57,25],2,jt);h(0,43,27,39,12,_a,0,13),h(0,43,40,30,8,12399928,z,12),f(0,43,50,13,21,ni),l(0,60,-18,266,159,4,13469532),l(0,61,-22,255,149,4,ni)}else if(t==="seal")l(0,-42,0,211,55,138,jt,z),l(0,-60,0,218,15,146,5317420),l(0,-12,0,196,17,129,tt,z),i(0,-5,0,60,27,tt,12,39,z),i(0,22,0,43,42,wc,12,27),i(0,64,0,27,64,9650476,12,60),i(0,127,0,60,45,10570036,12,48),i(0,172,0,48,15,tt,12,33,z),i(0,59,0,34,8,tt,12,33,z),f(0,-37,71,16,22,ni);else if(t==="witness"){for(let v=0;v<3;v++){let g=126-14*v,m=v*13;l(0,120,m,2*g,129-v*15,19,[jt,ni,ws][v],v<2?z:0),a([[-g,66+v*2,m+10],[g,66+v*2,m+10],[0,-86+14*v,m+10]],[jt,ni,ws][v])}h(0,82,37,54,13,1583428);for(let v=0;v<5;v++){let g=at*v/5,m=u=>[Math.sin(u)*77,82+Math.cos(u)*77,54];a([[0,82,64],m(g),m(g+2*at/5)],v%2?tt:ni,z)}f(0,82,63,25,30,tt);for(let v of[-1,1])for(let g=0;g<3;g++)l(v*(84-g*12),96-g*26,41,8,21,6,tt,z)}else if(t==="shift"){h(0,207,-10,28,17,tt,z),h(0,207,8,15,4,qt),l(0,176,1,36,26,41,jt,z),h(0,55,-22,124,48,jt,z),h(0,55,27,121,9,tt,z),h(0,55,37,107,8,1452089);for(let v=0;v<12;v++){let g=Math.sin(v*at/12),m=Math.cos(v*at/12);c([g*80,55+m*80,49],[g*97,55+m*97,49],4,ni,z)}s(4,0,55,57,()=>c([0,55,57],[4,120,57],4,16412756,Je)),c([4,55,54],[-42,78,54],5,tt,z),h(0,55,58,13,8,tt,z)}else if(t==="bag"){l(0,43,0,218,204,64,7553066),l(0,54,5,228,173,69,13210712),l(0,85,40,222,116,9,9786423),a([[-111,134,47],[111,134,47],[94,87,47],[0,31,48],[-94,87,47]],15910797);for(let v of[-1,1])c([0,33,50],[v*96,90,50],3,jt,z),l(v*79,39,1,15,198,79,6173994),x(v*79,12,45),l(v*50,161,0,14,52,20,qt),l(v*50,144,0,24,18,24,tt,z);l(0,188,0,110,18,22,wc),l(0,192,0,74,18,26,6765610),h(0,43,48,36,9,8659254,0,12),h(0,43,58,29,5,13579584,0,12),f(0,43,64,12,16,tt)}else if(t==="polygraph"){l(0,56,-5,262,220,94,qt),l(0,56,42,245,200,12,jt,z),l(0,56,50,237,192,11,4281957),l(0,86,55,211,111,13,qt),l(0,86,63,194,96,5,931899);for(let g=-3;g<=3;g++)l(g*24,86,67,1.6,93,2,2909027);for(let g=-1;g<=1;g++)l(0,86+g*25,67,192,1.6,2,2909027);let v=[[-95,80],[-64,80],[-47,103],[-31,80],[-15,80],[2,125],[20,49],[36,94],[52,80],[93,80]];v.slice(1).forEach(([g,m],u)=>c([...v[u],71],[g,m,71],3.4,8323019,Je));for(let g of[-80,80])h(g,-4,56,21,16,qt,z),h(g,-4,72,16,3,tt,z),l(g,-4,77,4,16,3,qt);for(let g of[-1,0,1])l(g*23,-5,60,14,11,6,g?Ts:Es,Je);for(let g of[-89,89])l(g,-61,0,41,14,71,jt,z)}else if(t==="serum"){i(0,-74,0,66,17,jt,12,77,z),i(0,-57,0,76,127,3771804,12,83,Zt),i(0,70,0,83,49,9629413,12,35,Zt),i(0,119,0,34,48,3771804,12,34,Zt),i(0,160,0,43,17,tt,12,43,z),i(0,177,0,27,31,11890492,10,33),i(0,207,0,34,5,15316860,10),i(0,-19,0,81,61,16768949,12,84),f(0,10,86,18,25,1794662);for(let m of[-36,-22])c([m,58,74],[m,72,74],3,ni,Je);for(let m of[-.4,2.9])o(0,0,0,m,()=>l(-52,-39,58,6,17,6,9629413,Je))}else if(t==="taser"){l(0,53,0,168,268,67,qt),l(0,60,0,184,220,79,13991465),l(0,69,41,152,172,13,3419448);for(let v of[-1,1])l(84*v,70,45,9,180,6,tt,z),l(53*v,188,0,33,25,45,jt,z),l(53*v,205,0,22,12,33,9761773,Je);for(let v=-2;v<=2;v++)l(v*22,-50,37,10,28,7,Ro);a([[6,144,50],[-51,55,50],[-6,55,50],[41,144,50]],16764214,Je),a([[-8,83,51],[50,83,51],[-26,-5,51]],16771695,Je),l(0,72,-43,111,120,8,Ro);for(let v=-2;v<=2;v++)l(0,72+v*18,-49,90,6,6,qt)}else if(t==="coffee"){for(let[u,_,p,y,M]of[[-92,119,10,2311766,139],[-82,139,9,tt,141],[-73,141,5,16770490,134]])i(-13,u,0,_,p,y,24,M,y===tt?z:0);i(-19,-68,0,58,13,jt,16,63,z),i(-19,-55,0,63,107,16770490,16,91),i(-19,-29,0,71,51,2311766,16,84);for(let[u,_]of[[-31,71],[22,85]])i(-19,u,0,_,5,tt,16,_+1,z);i(-19,52,0,93,10,jt,16,93,z),i(-19,62,0,93,4,ni,16,91),i(-19,66,0,79,1,4858905,20),i(-19,67,0,71,1,9585442,20),i(-21,68,-3,61,1,4857877,20);let m=[[61,42,0],[111,44,0],[127,24,0],[126,-6,0],[105,-25,0],[45,-38,0]];m.slice(1).forEach((u,_)=>c(m[_],u,12,16770490,z)),e.at(-19,-2,80,0,()=>f(0,0,0,17,20,tt));for(let[u,_]of[[-46,118],[10,159]]){let p=[[u,82,2],[u-10,99,2],[u+10,116,1],[u+11,_+6,1],[u-8,_+23,0]];p.slice(1).forEach((y,M)=>c(p[M],y,5-M*.65,16768949,Je))}}else if(t==="aid"||t==="chest"){let v=t==="aid";l(0,46,0,242,177,125,v?Ts:wc),l(0,93,0,245,8,127,qt),l(0,-42,0,242,12,125,jt,z);for(let m of[-1,1])l(m*46,147,0,13,36,26,tt,z),l(m*95,49,0,13,185,132,v?8830130:U4),x(m*79,87,68);l(0,169,0,103,23,28,qt),v?(l(0,25,68,115,32,9,W1),l(0,25,68,32,115,9,W1)):(l(0,30,66,90,73,12,jt,z),l(0,30,73,71,53,6,qt),f(0,30,77,16,22,tt))}else if(t==="return"){l(0,24,0,320,88,146,15635526,z),l(0,1,0,326,25,156,qt),l(-8,96,0,185,71,118,3560040,Zt),l(-8,135,0,201,13,127,tt,z),l(-8,152,0,51,21,27,X1,Je);for(let v of[-1,1]){for(let g of[-1,1])h(g*99,0,v===1?72:-93,45,21,qt),h(g*99,0,v===1?94:-101,28,9,jt,z),h(g*99,0,v===1?103:-106,12,4,9082531,z),l(v*160,39,g*49,7,21,28,v>0?ni:Es,Je);l(-6,103,v*60,11,62,8,tt,z);for(let g=0;g<9;g++)l(g*17-74,51+g%2*10,v*73,16,10,5,qt)}}else if(t==="mirror"){h(0,62,-18,121,36,jt,z,12),h(0,62,20,114,7,ws,Zt,12);for(let v of[-1,1])l(v*53,86,36,90,87,20,ni),l(v*48,81,49,48,26,9,qt),l(v*72,136,43,63,17,14,tt,z),l(v*40,37,42,47,23,15,j1),l(v*83,158,40,14,51,13,tt,z);l(0,60,45,36,112,33,j1),f(0,118,55,18,31,Vd),l(0,-64,-8,26,56,26,tt,z)}else if(t==="split")for(let v of[-1,1])o(v*53,v*18,v*29,v*.32,()=>{l(0,67,0,156,232,18,tt,z),l(0,67,0,140,216,21,v===1?_a:Ts),f(0,67,14,37,57,v===1?Es:Vd),d(65,67,14,97)});else k4(e,t,l,h,f,c)}var U4=5385522,W1=15988970,X1=16768642,j1=14259532;function k4(e,t,i,r,n,a){let{drum:s,at:o,beam:l}=e;if(t==="quest"){i(0,60,0,191,210,12,15911303);for(let c of[-1,1]){a([-114,63+c*110,0],[114,63+c*110,0],22,15314284);for(let h of[-1,1])a([h*108,63+c*110,0],[h*129,63+c*110,0],27,tt,z)}for(let c=0;c<3;c++)i(-11,139-c*17,8,122-c*31,6,7,11627078);r(10,28,9,40,13,_a),n(10,28,24,18,26,tt)}else if(t==="sunstone"||t==="bloodstone"){let c=t==="sunstone",h=c?4514765:16734277;s(0,-74,0,110,22,qt,10,113),s(0,-52,0,115,14,tt,10,103,z),s(0,-38,0,95,17,c?Ts:_a,10,80,z),s(0,-26,0,36,104,c?2139034:13186881,6,83,Zt),s(0,78,0,83,148,h,6,0,Zt);for(let f=0;f<5;f++)o(0,0,0,f*at/5,()=>{s(0,-26,86,26,69,tt,4,0,z),n(0,-40,108,10,13,h)})}else if(["approve","reject","mark"].includes(t)){let c=t==="approve"?Ts:t==="reject"?_a:P4;if(r(0,62,-22,131,47,jt,z),r(0,62,25,132,8,tt,z),r(0,62,34,115,6,c),t==="approve")a([-64,63,52],[-15,12,52],15,ni,z),a([-15,12,52],[71,112,52],15,ni,z);else if(t==="reject")for(let h of[-1,1])a([-59*h,124,51],[59*h,1,51],15,ni,z);else{r(0,62,41,76,6,Es,Je),r(0,62,47,61,6,c),n(0,62,55,18,22,Es);for(let h=0;h<4;h++){let f=at*h/4;a([Math.cos(f)*49,62+Math.sin(f)*49,57],[Math.cos(f)*95,62+Math.sin(f)*95,57],6,tt,z)}}}else if(t==="crown"){s(0,-33,0,112,61,jt,12,121,z),s(0,-20,0,121,33,tt,12,121,z);for(let c=0;c<8;c++)o(0,0,0,at*c/8,()=>{e.roof(0,20,107,96,c%2?100:146,39,9,13,tt,z),s(0,c%2?115:160,107,13,18,ni,6,9,z),n(0,56,127,16,22,c%2?Vd:Es)})}else if(t==="ballot")i(0,23,0,211,133,146,Ts),i(0,82,0,227,23,159,jt,z),i(0,94,0,139,7,22,qt),i(0,129,0,109,111,9,ni),i(0,171,0,114,9,10,tt),n(0,18,75,20,27,tt);else if(t==="lantern"){s(0,-64,0,91,33,qt,8,79),s(0,-33,0,84,14,tt,8,85,z),s(0,-17,0,62,146,X1,8,61,Je);for(let c=0;c<8;c++)o(0,0,0,c*at/8,()=>i(0,48,67,10,171,10,jt,z));s(0,122,0,95,52,tt,8,41,z),s(0,174,0,42,16,qt,8,38),r(0,209,-6,26,13,tt,z),r(0,209,7,16,4,qt)}}function Po(e){let t=e[0],i=e[1],r=e[2];return Math.sqrt(t*t+i*i+r*r)}function qd(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e}function N4(e,t,i,r){return e[0]=t,e[1]=i,e[2]=r,e}function Z1(e,t,i){return e[0]=t[0]+i[0],e[1]=t[1]+i[1],e[2]=t[2]+i[2],e}function Y1(e,t,i){return e[0]=t[0]-i[0],e[1]=t[1]-i[1],e[2]=t[2]-i[2],e}function F4(e,t,i){return e[0]=t[0]*i[0],e[1]=t[1]*i[1],e[2]=t[2]*i[2],e}function z4(e,t,i){return e[0]=t[0]/i[0],e[1]=t[1]/i[1],e[2]=t[2]/i[2],e}function Gd(e,t,i){return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e}function O4(e,t){let i=t[0]-e[0],r=t[1]-e[1],n=t[2]-e[2];return Math.sqrt(i*i+r*r+n*n)}function H4(e,t){let i=t[0]-e[0],r=t[1]-e[1],n=t[2]-e[2];return i*i+r*r+n*n}function K1(e){let t=e[0],i=e[1],r=e[2];return t*t+i*i+r*r}function B4(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e}function V4(e,t){return e[0]=1/t[0],e[1]=1/t[1],e[2]=1/t[2],e}function Xd(e,t){let i=t[0],r=t[1],n=t[2],a=i*i+r*r+n*n;return a>0&&(a=1/Math.sqrt(a)),e[0]=t[0]*a,e[1]=t[1]*a,e[2]=t[2]*a,e}function ug(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function J1(e,t,i){let r=t[0],n=t[1],a=t[2],s=i[0],o=i[1],l=i[2];return e[0]=n*l-a*o,e[1]=a*s-r*l,e[2]=r*o-n*s,e}function G4(e,t,i,r){let n=t[0],a=t[1],s=t[2];return e[0]=n+r*(i[0]-n),e[1]=a+r*(i[1]-a),e[2]=s+r*(i[2]-s),e}function $4(e,t,i,r,n){let a=Math.exp(-r*n),s=t[0],o=t[1],l=t[2];return e[0]=i[0]+(s-i[0])*a,e[1]=i[1]+(o-i[1])*a,e[2]=i[2]+(l-i[2])*a,e}function W4(e,t,i){let r=t[0],n=t[1],a=t[2],s=i[3]*r+i[7]*n+i[11]*a+i[15];return s=s||1,e[0]=(i[0]*r+i[4]*n+i[8]*a+i[12])/s,e[1]=(i[1]*r+i[5]*n+i[9]*a+i[13])/s,e[2]=(i[2]*r+i[6]*n+i[10]*a+i[14])/s,e}function j4(e,t,i){let r=t[0],n=t[1],a=t[2],s=i[3]*r+i[7]*n+i[11]*a+i[15];return s=s||1,e[0]=(i[0]*r+i[4]*n+i[8]*a)/s,e[1]=(i[1]*r+i[5]*n+i[9]*a)/s,e[2]=(i[2]*r+i[6]*n+i[10]*a)/s,e}function q4(e,t,i){let r=t[0],n=t[1],a=t[2];return e[0]=r*i[0]+n*i[3]+a*i[6],e[1]=r*i[1]+n*i[4]+a*i[7],e[2]=r*i[2]+n*i[5]+a*i[8],e}function X4(e,t,i){let r=t[0],n=t[1],a=t[2],s=i[0],o=i[1],l=i[2],c=i[3],h=o*a-l*n,f=l*r-s*a,d=s*n-o*r,x=o*d-l*f,v=l*h-s*d,g=s*f-o*h,m=c*2;return h*=m,f*=m,d*=m,x*=2,v*=2,g*=2,e[0]=r+h+x,e[1]=n+f+v,e[2]=a+d+g,e}var Z4=(function(){let e=[0,0,0],t=[0,0,0];return function(i,r){qd(e,i),qd(t,r),Xd(e,e),Xd(t,t);let n=ug(e,t);return n>1?0:n<-1?Math.PI:Math.acos(n)}})();function Y4(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]}var dn=class hg extends Array{constructor(t=0,i=t,r=t){return super(t,i,r),this}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(t){this[0]=t}set y(t){this[1]=t}set z(t){this[2]=t}set(t,i=t,r=t){return t.length?this.copy(t):(N4(this,t,i,r),this)}copy(t){return qd(this,t),this}add(t,i){return i?Z1(this,t,i):Z1(this,this,t),this}sub(t,i){return i?Y1(this,t,i):Y1(this,this,t),this}multiply(t){return t.length?F4(this,this,t):Gd(this,this,t),this}divide(t){return t.length?z4(this,this,t):Gd(this,this,1/t),this}inverse(t=this){return V4(this,t),this}len(){return Po(this)}distance(t){return t?O4(this,t):Po(this)}squaredLen(){return K1(this)}squaredDistance(t){return t?H4(this,t):K1(this)}negate(t=this){return B4(this,t),this}cross(t,i){return i?J1(this,t,i):J1(this,this,t),this}scale(t){return Gd(this,this,t),this}normalize(){return Xd(this,this),this}dot(t){return ug(this,t)}equals(t){return Y4(this,t)}applyMatrix3(t){return q4(this,this,t),this}applyMatrix4(t){return W4(this,this,t),this}scaleRotateMatrix4(t){return j4(this,this,t),this}applyQuaternion(t){return X4(this,this,t),this}angle(t){return Z4(this,t)}lerp(t,i){return G4(this,this,t,i),this}smoothLerp(t,i,r){return $4(this,this,t,i,r),this}clone(){return new hg(this[0],this[1],this[2])}fromArray(t,i=0){return this[0]=t[i],this[1]=t[i+1],this[2]=t[i+2],this}toArray(t=[],i=0){return t[i]=this[0],t[i+1]=this[1],t[i+2]=this[2],t}transformDirection(t){let i=this[0],r=this[1],n=this[2];return this[0]=t[0]*i+t[4]*r+t[8]*n,this[1]=t[1]*i+t[5]*r+t[9]*n,this[2]=t[2]*i+t[6]*r+t[10]*n,this.normalize()}},Q1=new dn,K4=1,J4=1,eg=!1,dg=class{constructor(e,t={}){e.canvas||console.error("gl not passed as first argument to Geometry"),this.gl=e,this.attributes=t,this.id=K4++,this.VAOs={},this.drawRange={start:0,count:0},this.instancedCount=0,this.gl.renderer.bindVertexArray(null),this.gl.renderer.currentGeometry=null,this.glState=this.gl.renderer.state;for(let i in t)this.addAttribute(i,t[i])}addAttribute(e,t){if(this.attributes[e]=t,t.id=J4++,t.size=t.size||1,t.type=t.type||(t.data.constructor===Float32Array?this.gl.FLOAT:t.data.constructor===Uint16Array?this.gl.UNSIGNED_SHORT:this.gl.UNSIGNED_INT),t.target=e==="index"?this.gl.ELEMENT_ARRAY_BUFFER:this.gl.ARRAY_BUFFER,t.normalized=t.normalized||!1,t.stride=t.stride||0,t.offset=t.offset||0,t.count=t.count||(t.stride?t.data.byteLength/t.stride:t.data.length/t.size),t.divisor=t.instanced||0,t.needsUpdate=!1,t.usage=t.usage||this.gl.STATIC_DRAW,t.buffer||this.updateAttribute(t),t.divisor){if(this.isInstanced=!0,this.instancedCount&&this.instancedCount!==t.count*t.divisor)return console.warn("geometry has multiple instanced buffers of different length"),this.instancedCount=Math.min(this.instancedCount,t.count*t.divisor);this.instancedCount=t.count*t.divisor}else e==="index"?this.drawRange.count=t.count:this.attributes.index||(this.drawRange.count=Math.max(this.drawRange.count,t.count))}updateAttribute(e){let t=!e.buffer;t&&(e.buffer=this.gl.createBuffer()),this.glState.boundBuffer!==e.buffer&&(this.gl.bindBuffer(e.target,e.buffer),this.glState.boundBuffer=e.buffer),t?this.gl.bufferData(e.target,e.data,e.usage):this.gl.bufferSubData(e.target,0,e.data),e.needsUpdate=!1}setIndex(e){this.addAttribute("index",e)}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}setInstancedCount(e){this.instancedCount=e}createVAO(e){this.VAOs[e.attributeOrder]=this.gl.renderer.createVertexArray(),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.bindAttributes(e)}bindAttributes(e){e.attributeLocations.forEach((t,{name:i,type:r})=>{if(!this.attributes[i]){console.warn(`active attribute ${i} not being supplied`);return}let n=this.attributes[i];this.gl.bindBuffer(n.target,n.buffer),this.glState.boundBuffer=n.buffer;let a=1;r===35674&&(a=2),r===35675&&(a=3),r===35676&&(a=4);let s=n.size/a,o=a===1?0:a*a*4,l=a===1?0:a*4;for(let c=0;c<a;c++)this.gl.vertexAttribPointer(t+c,s,n.type,n.normalized,n.stride+o,n.offset+c*l),this.gl.enableVertexAttribArray(t+c),this.gl.renderer.vertexAttribDivisor(t+c,n.divisor)}),this.attributes.index&&this.gl.bindBuffer(this.gl.ELEMENT_ARRAY_BUFFER,this.attributes.index.buffer)}draw({program:e,mode:t=this.gl.TRIANGLES}){this.gl.renderer.currentGeometry!==`${this.id}_${e.attributeOrder}`&&(this.VAOs[e.attributeOrder]||this.createVAO(e),this.gl.renderer.bindVertexArray(this.VAOs[e.attributeOrder]),this.gl.renderer.currentGeometry=`${this.id}_${e.attributeOrder}`),e.attributeLocations.forEach((r,{name:n})=>{let a=this.attributes[n];a.needsUpdate&&this.updateAttribute(a)});let i=2;this.attributes.index?.type===this.gl.UNSIGNED_INT&&(i=4),this.isInstanced?this.attributes.index?this.gl.renderer.drawElementsInstanced(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i,this.instancedCount):this.gl.renderer.drawArraysInstanced(t,this.drawRange.start,this.drawRange.count,this.instancedCount):this.attributes.index?this.gl.drawElements(t,this.drawRange.count,this.attributes.index.type,this.attributes.index.offset+this.drawRange.start*i):this.gl.drawArrays(t,this.drawRange.start,this.drawRange.count)}getPosition(){let e=this.attributes.position;if(e.data)return e;if(!eg)return console.warn("No position buffer data found to compute bounds"),eg=!0}computeBoundingBox(e){e||(e=this.getPosition());let t=e.data,i=e.size;this.bounds||(this.bounds={min:new dn,max:new dn,center:new dn,scale:new dn,radius:1/0});let r=this.bounds.min,n=this.bounds.max,a=this.bounds.center,s=this.bounds.scale;r.set(1/0),n.set(-1/0);for(let o=0,l=t.length;o<l;o+=i){let c=t[o],h=t[o+1],f=t[o+2];r.x=Math.min(c,r.x),r.y=Math.min(h,r.y),r.z=Math.min(f,r.z),n.x=Math.max(c,n.x),n.y=Math.max(h,n.y),n.z=Math.max(f,n.z)}s.sub(n,r),a.add(r,n).divide(2)}computeBoundingSphere(e){e||(e=this.getPosition());let t=e.data,i=e.size;this.bounds||this.computeBoundingBox(e);let r=0;for(let n=0,a=t.length;n<a;n+=i)Q1.fromArray(t,n),r=Math.max(r,this.bounds.center.squaredDistance(Q1));this.bounds.radius=Math.sqrt(r)}remove(){for(let e in this.VAOs)this.gl.renderer.deleteVertexArray(this.VAOs[e]),delete this.VAOs[e];for(let e in this.attributes)this.gl.deleteBuffer(this.attributes[e].buffer),delete this.attributes[e]}},Q4=1,tg={},fg=class{constructor(e,{vertex:t,fragment:i,uniforms:r={},transparent:n=!1,cullFace:a=e.BACK,frontFace:s=e.CCW,depthTest:o=!0,depthWrite:l=!0,depthFunc:c=e.LEQUAL}={}){e.canvas||console.error("gl not passed as first argument to Program"),this.gl=e,this.uniforms=r,this.id=Q4++,t||console.warn("vertex shader not supplied"),i||console.warn("fragment shader not supplied"),this.transparent=n,this.cullFace=a,this.frontFace=s,this.depthTest=o,this.depthWrite=l,this.depthFunc=c,this.blendFunc={},this.blendEquation={},this.stencilFunc={},this.stencilOp={},this.transparent&&!this.blendFunc.src&&(this.gl.renderer.premultipliedAlpha?this.setBlendFunc(this.gl.ONE,this.gl.ONE_MINUS_SRC_ALPHA):this.setBlendFunc(this.gl.SRC_ALPHA,this.gl.ONE_MINUS_SRC_ALPHA)),this.vertexShader=e.createShader(e.VERTEX_SHADER),this.fragmentShader=e.createShader(e.FRAGMENT_SHADER),this.program=e.createProgram(),e.attachShader(this.program,this.vertexShader),e.attachShader(this.program,this.fragmentShader),this.setShaders({vertex:t,fragment:i})}setShaders({vertex:e,fragment:t}){if(e&&(this.gl.shaderSource(this.vertexShader,e),this.gl.compileShader(this.vertexShader),this.gl.getShaderInfoLog(this.vertexShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.vertexShader)}
Vertex Shader
${ig(e)}`)),t&&(this.gl.shaderSource(this.fragmentShader,t),this.gl.compileShader(this.fragmentShader),this.gl.getShaderInfoLog(this.fragmentShader)!==""&&console.warn(`${this.gl.getShaderInfoLog(this.fragmentShader)}
Fragment Shader
${ig(t)}`)),this.gl.linkProgram(this.program),!this.gl.getProgramParameter(this.program,this.gl.LINK_STATUS))return console.warn(this.gl.getProgramInfoLog(this.program));this.uniformLocations=new Map;let i=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_UNIFORMS);for(let a=0;a<i;a++){let s=this.gl.getActiveUniform(this.program,a);this.uniformLocations.set(s,this.gl.getUniformLocation(this.program,s.name));let o=s.name.match(/(\w+)/g);s.uniformName=o[0],s.nameComponents=o.slice(1)}this.attributeLocations=new Map;let r=[],n=this.gl.getProgramParameter(this.program,this.gl.ACTIVE_ATTRIBUTES);for(let a=0;a<n;a++){let s=this.gl.getActiveAttrib(this.program,a),o=this.gl.getAttribLocation(this.program,s.name);o!==-1&&(r[o]=s.name,this.attributeLocations.set(s,o))}this.attributeOrder=r.join("")}setBlendFunc(e,t,i,r){this.blendFunc.src=e,this.blendFunc.dst=t,this.blendFunc.srcAlpha=i,this.blendFunc.dstAlpha=r,e&&(this.transparent=!0)}setBlendEquation(e,t){this.blendEquation.modeRGB=e,this.blendEquation.modeAlpha=t}setStencilFunc(e,t,i){this.stencilRef=t,this.stencilFunc.func=e,this.stencilFunc.ref=t,this.stencilFunc.mask=i}setStencilOp(e,t,i){this.stencilOp.stencilFail=e,this.stencilOp.depthFail=t,this.stencilOp.depthPass=i}applyState(){this.depthTest?this.gl.renderer.enable(this.gl.DEPTH_TEST):this.gl.renderer.disable(this.gl.DEPTH_TEST),this.cullFace?this.gl.renderer.enable(this.gl.CULL_FACE):this.gl.renderer.disable(this.gl.CULL_FACE),this.blendFunc.src?this.gl.renderer.enable(this.gl.BLEND):this.gl.renderer.disable(this.gl.BLEND),this.cullFace&&this.gl.renderer.setCullFace(this.cullFace),this.gl.renderer.setFrontFace(this.frontFace),this.gl.renderer.setDepthMask(this.depthWrite),this.gl.renderer.setDepthFunc(this.depthFunc),this.blendFunc.src&&this.gl.renderer.setBlendFunc(this.blendFunc.src,this.blendFunc.dst,this.blendFunc.srcAlpha,this.blendFunc.dstAlpha),this.gl.renderer.setBlendEquation(this.blendEquation.modeRGB,this.blendEquation.modeAlpha),this.stencilFunc.func||this.stencilOp.stencilFail?this.gl.renderer.enable(this.gl.STENCIL_TEST):this.gl.renderer.disable(this.gl.STENCIL_TEST),this.gl.renderer.setStencilFunc(this.stencilFunc.func,this.stencilFunc.ref,this.stencilFunc.mask),this.gl.renderer.setStencilOp(this.stencilOp.stencilFail,this.stencilOp.depthFail,this.stencilOp.depthPass)}use({flipFaces:e=!1}={}){let t=-1;this.gl.renderer.state.currentProgram===this.id||(this.gl.useProgram(this.program),this.gl.renderer.state.currentProgram=this.id),this.uniformLocations.forEach((i,r)=>{let n=this.uniforms[r.uniformName];for(let a of r.nameComponents){if(!n)break;if(a in n)n=n[a];else{if(Array.isArray(n.value))break;n=void 0;break}}if(!n)return rg(`Active uniform ${r.name} has not been supplied`);if(n&&n.value===void 0)return rg(`${r.name} uniform is missing a value parameter`);if(n.value.texture)return t=t+1,n.value.update(t),$d(this.gl,r.type,i,t);if(n.value.length&&n.value[0].texture){let a=[];return n.value.forEach(s=>{t=t+1,s.update(t),a.push(t)}),$d(this.gl,r.type,i,a)}$d(this.gl,r.type,i,n.value)}),this.applyState(),e&&this.gl.renderer.setFrontFace(this.frontFace===this.gl.CCW?this.gl.CW:this.gl.CCW)}remove(){this.gl.deleteProgram(this.program)}};function $d(e,t,i,r){r=r.length?e5(r):r;let n=e.renderer.state.uniformLocations.get(i);if(r.length)if(n===void 0||n.length!==r.length)e.renderer.state.uniformLocations.set(i,r.slice(0));else{if(t5(n,r))return;n.set?n.set(r):i5(n,r),e.renderer.state.uniformLocations.set(i,n)}else{if(n===r)return;e.renderer.state.uniformLocations.set(i,r)}switch(t){case 5126:return r.length?e.uniform1fv(i,r):e.uniform1f(i,r);case 35664:return e.uniform2fv(i,r);case 35665:return e.uniform3fv(i,r);case 35666:return e.uniform4fv(i,r);case 35670:case 5124:case 35678:case 36306:case 35680:case 36289:return r.length?e.uniform1iv(i,r):e.uniform1i(i,r);case 35671:case 35667:return e.uniform2iv(i,r);case 35672:case 35668:return e.uniform3iv(i,r);case 35673:case 35669:return e.uniform4iv(i,r);case 35674:return e.uniformMatrix2fv(i,!1,r);case 35675:return e.uniformMatrix3fv(i,!1,r);case 35676:return e.uniformMatrix4fv(i,!1,r)}}function ig(e){let t=e.split(`
`);for(let i=0;i<t.length;i++)t[i]=i+1+": "+t[i];return t.join(`
`)}function e5(e){let t=e.length,i=e[0].length;if(i===void 0)return e;let r=t*i,n=tg[r];n||(tg[r]=n=new Float32Array(r));for(let a=0;a<t;a++)n.set(e[a],a*i);return n}function t5(e,t){if(e.length!==t.length)return!1;for(let i=0,r=e.length;i<r;i++)if(e[i]!==t[i])return!1;return!0}function i5(e,t){for(let i=0,r=e.length;i<r;i++)e[i]=t[i]}var Wd=0;function rg(e){Wd>100||(console.warn(e),Wd++,Wd>100&&console.warn("More than 100 program warnings - stopping logs."))}var jd=new dn,r5=1,pg=class{constructor({canvas:e=document.createElement("canvas"),width:t=300,height:i=150,dpr:r=1,alpha:n=!1,depth:a=!0,stencil:s=!1,antialias:o=!1,premultipliedAlpha:l=!1,preserveDrawingBuffer:c=!1,powerPreference:h="default",autoClear:f=!0,webgl:d=2}={}){let x={alpha:n,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h};this.dpr=r,this.alpha=n,this.color=!0,this.depth=a,this.stencil=s,this.premultipliedAlpha=l,this.autoClear=f,this.id=r5++,d===2&&(this.gl=e.getContext("webgl2",x)),this.isWebgl2=!!this.gl,this.gl||(this.gl=e.getContext("webgl",x)),this.gl||console.error("unable to create webgl context"),this.gl.renderer=this,this.setSize(t,i),this.state={},this.state.blendFunc={src:this.gl.ONE,dst:this.gl.ZERO},this.state.blendEquation={modeRGB:this.gl.FUNC_ADD},this.state.cullFace=!1,this.state.frontFace=this.gl.CCW,this.state.depthMask=!0,this.state.depthFunc=this.gl.LEQUAL,this.state.premultiplyAlpha=!1,this.state.flipY=!1,this.state.unpackAlignment=4,this.state.framebuffer=null,this.state.viewport={x:0,y:0,width:null,height:null},this.state.textureUnits=[],this.state.activeTextureUnit=0,this.state.boundBuffer=null,this.state.uniformLocations=new Map,this.state.currentProgram=null,this.extensions={},this.isWebgl2?(this.getExtension("EXT_color_buffer_float"),this.getExtension("OES_texture_float_linear")):(this.getExtension("OES_texture_float"),this.getExtension("OES_texture_float_linear"),this.getExtension("OES_texture_half_float"),this.getExtension("OES_texture_half_float_linear"),this.getExtension("OES_element_index_uint"),this.getExtension("OES_standard_derivatives"),this.getExtension("EXT_sRGB"),this.getExtension("WEBGL_depth_texture"),this.getExtension("WEBGL_draw_buffers")),this.getExtension("WEBGL_compressed_texture_astc"),this.getExtension("EXT_texture_compression_bptc"),this.getExtension("WEBGL_compressed_texture_s3tc"),this.getExtension("WEBGL_compressed_texture_etc1"),this.getExtension("WEBGL_compressed_texture_pvrtc"),this.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc"),this.vertexAttribDivisor=this.getExtension("ANGLE_instanced_arrays","vertexAttribDivisor","vertexAttribDivisorANGLE"),this.drawArraysInstanced=this.getExtension("ANGLE_instanced_arrays","drawArraysInstanced","drawArraysInstancedANGLE"),this.drawElementsInstanced=this.getExtension("ANGLE_instanced_arrays","drawElementsInstanced","drawElementsInstancedANGLE"),this.createVertexArray=this.getExtension("OES_vertex_array_object","createVertexArray","createVertexArrayOES"),this.bindVertexArray=this.getExtension("OES_vertex_array_object","bindVertexArray","bindVertexArrayOES"),this.deleteVertexArray=this.getExtension("OES_vertex_array_object","deleteVertexArray","deleteVertexArrayOES"),this.drawBuffers=this.getExtension("WEBGL_draw_buffers","drawBuffers","drawBuffersWEBGL"),this.parameters={},this.parameters.maxTextureUnits=this.gl.getParameter(this.gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),this.parameters.maxAnisotropy=this.getExtension("EXT_texture_filter_anisotropic")?this.gl.getParameter(this.getExtension("EXT_texture_filter_anisotropic").MAX_TEXTURE_MAX_ANISOTROPY_EXT):0}setSize(e,t){this.width=e,this.height=t,this.gl.canvas.width=e*this.dpr,this.gl.canvas.height=t*this.dpr,this.gl.canvas.style&&Object.assign(this.gl.canvas.style,{width:e+"px",height:t+"px"})}setViewport(e,t,i=0,r=0){this.state.viewport.width===e&&this.state.viewport.height===t||(this.state.viewport.width=e,this.state.viewport.height=t,this.state.viewport.x=i,this.state.viewport.y=r,this.gl.viewport(i,r,e,t))}setScissor(e,t,i=0,r=0){this.gl.scissor(i,r,e,t)}enable(e){this.state[e]!==!0&&(this.gl.enable(e),this.state[e]=!0)}disable(e){this.state[e]!==!1&&(this.gl.disable(e),this.state[e]=!1)}setBlendFunc(e,t,i,r){this.state.blendFunc.src===e&&this.state.blendFunc.dst===t&&this.state.blendFunc.srcAlpha===i&&this.state.blendFunc.dstAlpha===r||(this.state.blendFunc.src=e,this.state.blendFunc.dst=t,this.state.blendFunc.srcAlpha=i,this.state.blendFunc.dstAlpha=r,i!==void 0?this.gl.blendFuncSeparate(e,t,i,r):this.gl.blendFunc(e,t))}setBlendEquation(e,t){e=e||this.gl.FUNC_ADD,!(this.state.blendEquation.modeRGB===e&&this.state.blendEquation.modeAlpha===t)&&(this.state.blendEquation.modeRGB=e,this.state.blendEquation.modeAlpha=t,t!==void 0?this.gl.blendEquationSeparate(e,t):this.gl.blendEquation(e))}setCullFace(e){this.state.cullFace!==e&&(this.state.cullFace=e,this.gl.cullFace(e))}setFrontFace(e){this.state.frontFace!==e&&(this.state.frontFace=e,this.gl.frontFace(e))}setDepthMask(e){this.state.depthMask!==e&&(this.state.depthMask=e,this.gl.depthMask(e))}setDepthFunc(e){this.state.depthFunc!==e&&(this.state.depthFunc=e,this.gl.depthFunc(e))}setStencilMask(e){this.state.stencilMask!==e&&(this.state.stencilMask=e,this.gl.stencilMask(e))}setStencilFunc(e,t,i){this.state.stencilFunc===e&&this.state.stencilRef===t&&this.state.stencilFuncMask===i||(this.state.stencilFunc=e||this.gl.ALWAYS,this.state.stencilRef=t||0,this.state.stencilFuncMask=i||0,this.gl.stencilFunc(e||this.gl.ALWAYS,t||0,i||0))}setStencilOp(e,t,i){this.state.stencilFail===e&&this.state.stencilDepthFail===t&&this.state.stencilDepthPass===i||(this.state.stencilFail=e,this.state.stencilDepthFail=t,this.state.stencilDepthPass=i,this.gl.stencilOp(e,t,i))}activeTexture(e){this.state.activeTextureUnit!==e&&(this.state.activeTextureUnit=e,this.gl.activeTexture(this.gl.TEXTURE0+e))}bindFramebuffer({target:e=this.gl.FRAMEBUFFER,buffer:t=null}={}){this.state.framebuffer!==t&&(this.state.framebuffer=t,this.gl.bindFramebuffer(e,t))}getExtension(e,t,i){return t&&this.gl[t]?this.gl[t].bind(this.gl):(this.extensions[e]||(this.extensions[e]=this.gl.getExtension(e)),t?this.extensions[e]?this.extensions[e][i].bind(this.extensions[e]):null:this.extensions[e])}sortOpaque(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:e.zDepth!==t.zDepth?e.zDepth-t.zDepth:t.id-e.id}sortTransparent(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.zDepth!==t.zDepth?t.zDepth-e.zDepth:t.id-e.id}sortUI(e,t){return e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.program.id!==t.program.id?e.program.id-t.program.id:t.id-e.id}getRenderList({scene:e,camera:t,frustumCull:i,sort:r}){let n=[];if(t&&i&&t.updateFrustum(),e.traverse(a=>{if(!a.visible)return!0;a.draw&&(i&&a.frustumCulled&&t&&!t.frustumIntersectsMesh(a)||n.push(a))}),r){let a=[],s=[],o=[];n.forEach(l=>{l.program.transparent?l.program.depthTest?s.push(l):o.push(l):a.push(l),l.zDepth=0,!(l.renderOrder!==0||!l.program.depthTest||!t)&&(l.worldMatrix.getTranslation(jd),jd.applyMatrix4(t.projectionViewMatrix),l.zDepth=jd.z)}),a.sort(this.sortOpaque),s.sort(this.sortTransparent),o.sort(this.sortUI),n=a.concat(s,o)}return n}render({scene:e,camera:t,target:i=null,update:r=!0,sort:n=!0,frustumCull:a=!0,clear:s}){i===null?(this.bindFramebuffer(),this.setViewport(this.width*this.dpr,this.height*this.dpr)):(this.bindFramebuffer(i),this.setViewport(i.width,i.height)),(s||this.autoClear&&s!==!1)&&(this.depth&&(!i||i.depth)&&(this.enable(this.gl.DEPTH_TEST),this.setDepthMask(!0)),(this.stencil||!i||i.stencil)&&(this.enable(this.gl.STENCIL_TEST),this.setStencilMask(255)),this.gl.clear((this.color?this.gl.COLOR_BUFFER_BIT:0)|(this.depth?this.gl.DEPTH_BUFFER_BIT:0)|(this.stencil?this.gl.STENCIL_BUFFER_BIT:0))),r&&e.updateMatrixWorld(),t&&t.updateMatrixWorld(),this.getRenderList({scene:e,camera:t,frustumCull:a,sort:n}).forEach(o=>{o.draw({camera:t})})}};function n5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e}function a5(e,t,i,r,n){return e[0]=t,e[1]=i,e[2]=r,e[3]=n,e}function s5(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=i*i+r*r+n*n+a*a;return s>0&&(s=1/Math.sqrt(s)),e[0]=i*s,e[1]=r*s,e[2]=n*s,e[3]=a*s,e}function o5(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function l5(e){return e[0]=0,e[1]=0,e[2]=0,e[3]=1,e}function c5(e,t,i){i=i*.5;let r=Math.sin(i);return e[0]=r*t[0],e[1]=r*t[1],e[2]=r*t[2],e[3]=Math.cos(i),e}function ng(e,t,i){let r=t[0],n=t[1],a=t[2],s=t[3],o=i[0],l=i[1],c=i[2],h=i[3];return e[0]=r*h+s*o+n*c-a*l,e[1]=n*h+s*l+a*o-r*c,e[2]=a*h+s*c+r*l-n*o,e[3]=s*h-r*o-n*l-a*c,e}function u5(e,t,i){i*=.5;let r=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l+s*o,e[1]=n*l+a*o,e[2]=a*l-n*o,e[3]=s*l-r*o,e}function h5(e,t,i){i*=.5;let r=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l-a*o,e[1]=n*l+s*o,e[2]=a*l+r*o,e[3]=s*l-n*o,e}function d5(e,t,i){i*=.5;let r=t[0],n=t[1],a=t[2],s=t[3],o=Math.sin(i),l=Math.cos(i);return e[0]=r*l+n*o,e[1]=n*l-r*o,e[2]=a*l+s*o,e[3]=s*l-a*o,e}function f5(e,t,i,r){let n=t[0],a=t[1],s=t[2],o=t[3],l=i[0],c=i[1],h=i[2],f=i[3],d,x,v,g,m;return x=n*l+a*c+s*h+o*f,x<0&&(x=-x,l=-l,c=-c,h=-h,f=-f),1-x>1e-6?(d=Math.acos(x),v=Math.sin(d),g=Math.sin((1-r)*d)/v,m=Math.sin(r*d)/v):(g=1-r,m=r),e[0]=g*n+m*l,e[1]=g*a+m*c,e[2]=g*s+m*h,e[3]=g*o+m*f,e}function p5(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=i*i+r*r+n*n+a*a,o=s?1/s:0;return e[0]=-i*o,e[1]=-r*o,e[2]=-n*o,e[3]=a*o,e}function m5(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e[3]=t[3],e}function g5(e,t){let i=t[0]+t[4]+t[8],r;if(i>0)r=Math.sqrt(i+1),e[3]=.5*r,r=.5/r,e[0]=(t[5]-t[7])*r,e[1]=(t[6]-t[2])*r,e[2]=(t[1]-t[3])*r;else{let n=0;t[4]>t[0]&&(n=1),t[8]>t[n*3+n]&&(n=2);let a=(n+1)%3,s=(n+2)%3;r=Math.sqrt(t[n*3+n]-t[a*3+a]-t[s*3+s]+1),e[n]=.5*r,r=.5/r,e[3]=(t[a*3+s]-t[s*3+a])*r,e[a]=(t[a*3+n]+t[n*3+a])*r,e[s]=(t[s*3+n]+t[n*3+s])*r}return e}function v5(e,t,i="YXZ"){let r=Math.sin(t[0]*.5),n=Math.cos(t[0]*.5),a=Math.sin(t[1]*.5),s=Math.cos(t[1]*.5),o=Math.sin(t[2]*.5),l=Math.cos(t[2]*.5);return i==="XYZ"?(e[0]=r*s*l+n*a*o,e[1]=n*a*l-r*s*o,e[2]=n*s*o+r*a*l,e[3]=n*s*l-r*a*o):i==="YXZ"?(e[0]=r*s*l+n*a*o,e[1]=n*a*l-r*s*o,e[2]=n*s*o-r*a*l,e[3]=n*s*l+r*a*o):i==="ZXY"?(e[0]=r*s*l-n*a*o,e[1]=n*a*l+r*s*o,e[2]=n*s*o+r*a*l,e[3]=n*s*l-r*a*o):i==="ZYX"?(e[0]=r*s*l-n*a*o,e[1]=n*a*l+r*s*o,e[2]=n*s*o-r*a*l,e[3]=n*s*l+r*a*o):i==="YZX"?(e[0]=r*s*l+n*a*o,e[1]=n*a*l+r*s*o,e[2]=n*s*o-r*a*l,e[3]=n*s*l-r*a*o):i==="XZY"&&(e[0]=r*s*l-n*a*o,e[1]=n*a*l-r*s*o,e[2]=n*s*o+r*a*l,e[3]=n*s*l+r*a*o),e}var x5=n5,_5=a5,y5=o5,b5=s5,M5=class extends Array{constructor(e=0,t=0,i=0,r=1){super(e,t,i,r),this.onChange=()=>{},this._target=this;let n=["0","1","2","3"];return new Proxy(this,{set(a,s){let o=Reflect.set(...arguments);return o&&n.includes(s)&&a.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}get w(){return this[3]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set w(e){this._target[3]=e,this.onChange()}identity(){return l5(this._target),this.onChange(),this}set(e,t,i,r){return e.length?this.copy(e):(_5(this._target,e,t,i,r),this.onChange(),this)}rotateX(e){return u5(this._target,this._target,e),this.onChange(),this}rotateY(e){return h5(this._target,this._target,e),this.onChange(),this}rotateZ(e){return d5(this._target,this._target,e),this.onChange(),this}inverse(e=this._target){return p5(this._target,e),this.onChange(),this}conjugate(e=this._target){return m5(this._target,e),this.onChange(),this}copy(e){return x5(this._target,e),this.onChange(),this}normalize(e=this._target){return b5(this._target,e),this.onChange(),this}multiply(e,t){return t?ng(this._target,e,t):ng(this._target,this._target,e),this.onChange(),this}dot(e){return y5(this._target,e)}fromMatrix3(e){return g5(this._target,e),this.onChange(),this}fromEuler(e,t){return v5(this._target,e,e.order),t||this.onChange(),this}fromAxisAngle(e,t){return c5(this._target,e,t),this.onChange(),this}slerp(e,t){return f5(this._target,this._target,e,t),this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this._target[3]=e[t+3],this.onChange(),this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e}},S5=1e-6;function w5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function T5(e,t,i,r,n,a,s,o,l,c,h,f,d,x,v,g,m){return e[0]=t,e[1]=i,e[2]=r,e[3]=n,e[4]=a,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e[9]=h,e[10]=f,e[11]=d,e[12]=x,e[13]=v,e[14]=g,e[15]=m,e}function E5(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function A5(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],x=t[11],v=t[12],g=t[13],m=t[14],u=t[15],_=i*o-r*s,p=i*l-n*s,y=i*c-a*s,M=r*l-n*o,b=r*c-a*o,S=n*c-a*l,E=h*g-f*v,T=h*m-d*v,w=h*u-x*v,C=f*m-d*g,R=f*u-x*g,A=d*u-x*m,L=_*A-p*R+y*C+M*w-b*T+S*E;return L?(L=1/L,e[0]=(o*A-l*R+c*C)*L,e[1]=(n*R-r*A-a*C)*L,e[2]=(g*S-m*b+u*M)*L,e[3]=(d*b-f*S-x*M)*L,e[4]=(l*w-s*A-c*T)*L,e[5]=(i*A-n*w+a*T)*L,e[6]=(m*y-v*S-u*p)*L,e[7]=(h*S-d*y+x*p)*L,e[8]=(s*R-o*w+c*E)*L,e[9]=(r*w-i*R-a*E)*L,e[10]=(v*b-g*y+u*_)*L,e[11]=(f*y-h*b-x*_)*L,e[12]=(o*T-s*C-l*E)*L,e[13]=(i*C-r*T+n*E)*L,e[14]=(g*p-v*M-m*_)*L,e[15]=(h*M-f*p+d*_)*L,e):null}function mg(e){let t=e[0],i=e[1],r=e[2],n=e[3],a=e[4],s=e[5],o=e[6],l=e[7],c=e[8],h=e[9],f=e[10],d=e[11],x=e[12],v=e[13],g=e[14],m=e[15],u=t*s-i*a,_=t*o-r*a,p=t*l-n*a,y=i*o-r*s,M=i*l-n*s,b=r*l-n*o,S=c*v-h*x,E=c*g-f*x,T=c*m-d*x,w=h*g-f*v,C=h*m-d*v,R=f*m-d*g;return u*R-_*C+p*w+y*T-M*E+b*S}function ag(e,t,i){let r=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],f=t[8],d=t[9],x=t[10],v=t[11],g=t[12],m=t[13],u=t[14],_=t[15],p=i[0],y=i[1],M=i[2],b=i[3];return e[0]=p*r+y*o+M*f+b*g,e[1]=p*n+y*l+M*d+b*m,e[2]=p*a+y*c+M*x+b*u,e[3]=p*s+y*h+M*v+b*_,p=i[4],y=i[5],M=i[6],b=i[7],e[4]=p*r+y*o+M*f+b*g,e[5]=p*n+y*l+M*d+b*m,e[6]=p*a+y*c+M*x+b*u,e[7]=p*s+y*h+M*v+b*_,p=i[8],y=i[9],M=i[10],b=i[11],e[8]=p*r+y*o+M*f+b*g,e[9]=p*n+y*l+M*d+b*m,e[10]=p*a+y*c+M*x+b*u,e[11]=p*s+y*h+M*v+b*_,p=i[12],y=i[13],M=i[14],b=i[15],e[12]=p*r+y*o+M*f+b*g,e[13]=p*n+y*l+M*d+b*m,e[14]=p*a+y*c+M*x+b*u,e[15]=p*s+y*h+M*v+b*_,e}function C5(e,t,i){let r=i[0],n=i[1],a=i[2],s,o,l,c,h,f,d,x,v,g,m,u;return t===e?(e[12]=t[0]*r+t[4]*n+t[8]*a+t[12],e[13]=t[1]*r+t[5]*n+t[9]*a+t[13],e[14]=t[2]*r+t[6]*n+t[10]*a+t[14],e[15]=t[3]*r+t[7]*n+t[11]*a+t[15]):(s=t[0],o=t[1],l=t[2],c=t[3],h=t[4],f=t[5],d=t[6],x=t[7],v=t[8],g=t[9],m=t[10],u=t[11],e[0]=s,e[1]=o,e[2]=l,e[3]=c,e[4]=h,e[5]=f,e[6]=d,e[7]=x,e[8]=v,e[9]=g,e[10]=m,e[11]=u,e[12]=s*r+h*n+v*a+t[12],e[13]=o*r+f*n+g*a+t[13],e[14]=l*r+d*n+m*a+t[14],e[15]=c*r+x*n+u*a+t[15]),e}function R5(e,t,i){let r=i[0],n=i[1],a=i[2];return e[0]=t[0]*r,e[1]=t[1]*r,e[2]=t[2]*r,e[3]=t[3]*r,e[4]=t[4]*n,e[5]=t[5]*n,e[6]=t[6]*n,e[7]=t[7]*n,e[8]=t[8]*a,e[9]=t[9]*a,e[10]=t[10]*a,e[11]=t[11]*a,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function L5(e,t,i,r){let n=r[0],a=r[1],s=r[2],o=Math.hypot(n,a,s),l,c,h,f,d,x,v,g,m,u,_,p,y,M,b,S,E,T,w,C,R,A,L,I;return Math.abs(o)<S5?null:(o=1/o,n*=o,a*=o,s*=o,l=Math.sin(i),c=Math.cos(i),h=1-c,f=t[0],d=t[1],x=t[2],v=t[3],g=t[4],m=t[5],u=t[6],_=t[7],p=t[8],y=t[9],M=t[10],b=t[11],S=n*n*h+c,E=a*n*h+s*l,T=s*n*h-a*l,w=n*a*h-s*l,C=a*a*h+c,R=s*a*h+n*l,A=n*s*h+a*l,L=a*s*h-n*l,I=s*s*h+c,e[0]=f*S+g*E+p*T,e[1]=d*S+m*E+y*T,e[2]=x*S+u*E+M*T,e[3]=v*S+_*E+b*T,e[4]=f*w+g*C+p*R,e[5]=d*w+m*C+y*R,e[6]=x*w+u*C+M*R,e[7]=v*w+_*C+b*R,e[8]=f*A+g*L+p*I,e[9]=d*A+m*L+y*I,e[10]=x*A+u*L+M*I,e[11]=v*A+_*L+b*I,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}function I5(e,t){return e[0]=t[12],e[1]=t[13],e[2]=t[14],e}function gg(e,t){let i=t[0],r=t[1],n=t[2],a=t[4],s=t[5],o=t[6],l=t[8],c=t[9],h=t[10];return e[0]=Math.hypot(i,r,n),e[1]=Math.hypot(a,s,o),e[2]=Math.hypot(l,c,h),e}function P5(e){let t=e[0],i=e[1],r=e[2],n=e[4],a=e[5],s=e[6],o=e[8],l=e[9],c=e[10],h=t*t+i*i+r*r,f=n*n+a*a+s*s,d=o*o+l*l+c*c;return Math.sqrt(Math.max(h,f,d))}var vg=(function(){let e=[1,1,1];return function(t,i){let r=e;gg(r,i);let n=1/r[0],a=1/r[1],s=1/r[2],o=i[0]*n,l=i[1]*a,c=i[2]*s,h=i[4]*n,f=i[5]*a,d=i[6]*s,x=i[8]*n,v=i[9]*a,g=i[10]*s,m=o+f+g,u=0;return m>0?(u=Math.sqrt(m+1)*2,t[3]=.25*u,t[0]=(d-v)/u,t[1]=(x-c)/u,t[2]=(l-h)/u):o>f&&o>g?(u=Math.sqrt(1+o-f-g)*2,t[3]=(d-v)/u,t[0]=.25*u,t[1]=(l+h)/u,t[2]=(x+c)/u):f>g?(u=Math.sqrt(1+f-o-g)*2,t[3]=(x-c)/u,t[0]=(l+h)/u,t[1]=.25*u,t[2]=(d+v)/u):(u=Math.sqrt(1+g-o-f)*2,t[3]=(l-h)/u,t[0]=(x+c)/u,t[1]=(d+v)/u,t[2]=.25*u),t}})();function D5(e,t,i,r){let n=Po([e[0],e[1],e[2]]),a=Po([e[4],e[5],e[6]]),s=Po([e[8],e[9],e[10]]);mg(e)<0&&(n=-n),i[0]=e[12],i[1]=e[13],i[2]=e[14];let o=e.slice(),l=1/n,c=1/a,h=1/s;o[0]*=l,o[1]*=l,o[2]*=l,o[4]*=c,o[5]*=c,o[6]*=c,o[8]*=h,o[9]*=h,o[10]*=h,vg(t,o),r[0]=n,r[1]=a,r[2]=s}function U5(e,t,i,r){let n=e,a=t[0],s=t[1],o=t[2],l=t[3],c=a+a,h=s+s,f=o+o,d=a*c,x=a*h,v=a*f,g=s*h,m=s*f,u=o*f,_=l*c,p=l*h,y=l*f,M=r[0],b=r[1],S=r[2];return n[0]=(1-(g+u))*M,n[1]=(x+y)*M,n[2]=(v-p)*M,n[3]=0,n[4]=(x-y)*b,n[5]=(1-(d+u))*b,n[6]=(m+_)*b,n[7]=0,n[8]=(v+p)*S,n[9]=(m-_)*S,n[10]=(1-(d+g))*S,n[11]=0,n[12]=i[0],n[13]=i[1],n[14]=i[2],n[15]=1,n}function k5(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=i+i,o=r+r,l=n+n,c=i*s,h=r*s,f=r*o,d=n*s,x=n*o,v=n*l,g=a*s,m=a*o,u=a*l;return e[0]=1-f-v,e[1]=h+u,e[2]=d-m,e[3]=0,e[4]=h-u,e[5]=1-c-v,e[6]=x+g,e[7]=0,e[8]=d+m,e[9]=x-g,e[10]=1-c-f,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function N5(e,t,i,r,n){let a=1/Math.tan(t/2),s=1/(r-n);return e[0]=a/i,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=a,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=(n+r)*s,e[11]=-1,e[12]=0,e[13]=0,e[14]=2*n*r*s,e[15]=0,e}function F5(e,t,i,r,n,a,s){let o=1/(t-i),l=1/(r-n),c=1/(a-s);return e[0]=-2*o,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*l,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*c,e[11]=0,e[12]=(t+i)*o,e[13]=(n+r)*l,e[14]=(s+a)*c,e[15]=1,e}function z5(e,t,i,r){let n=t[0],a=t[1],s=t[2],o=r[0],l=r[1],c=r[2],h=n-i[0],f=a-i[1],d=s-i[2],x=h*h+f*f+d*d;x===0?d=1:(x=1/Math.sqrt(x),h*=x,f*=x,d*=x);let v=l*d-c*f,g=c*h-o*d,m=o*f-l*h;return x=v*v+g*g+m*m,x===0&&(c?o+=1e-6:l?c+=1e-6:l+=1e-6,v=l*d-c*f,g=c*h-o*d,m=o*f-l*h,x=v*v+g*g+m*m),x=1/Math.sqrt(x),v*=x,g*=x,m*=x,e[0]=v,e[1]=g,e[2]=m,e[3]=0,e[4]=f*m-d*g,e[5]=d*v-h*m,e[6]=h*g-f*v,e[7]=0,e[8]=h,e[9]=f,e[10]=d,e[11]=0,e[12]=n,e[13]=a,e[14]=s,e[15]=1,e}function sg(e,t,i){return e[0]=t[0]+i[0],e[1]=t[1]+i[1],e[2]=t[2]+i[2],e[3]=t[3]+i[3],e[4]=t[4]+i[4],e[5]=t[5]+i[5],e[6]=t[6]+i[6],e[7]=t[7]+i[7],e[8]=t[8]+i[8],e[9]=t[9]+i[9],e[10]=t[10]+i[10],e[11]=t[11]+i[11],e[12]=t[12]+i[12],e[13]=t[13]+i[13],e[14]=t[14]+i[14],e[15]=t[15]+i[15],e}function og(e,t,i){return e[0]=t[0]-i[0],e[1]=t[1]-i[1],e[2]=t[2]-i[2],e[3]=t[3]-i[3],e[4]=t[4]-i[4],e[5]=t[5]-i[5],e[6]=t[6]-i[6],e[7]=t[7]-i[7],e[8]=t[8]-i[8],e[9]=t[9]-i[9],e[10]=t[10]-i[10],e[11]=t[11]-i[11],e[12]=t[12]-i[12],e[13]=t[13]-i[13],e[14]=t[14]-i[14],e[15]=t[15]-i[15],e}function O5(e,t,i){return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=t[3]*i,e[4]=t[4]*i,e[5]=t[5]*i,e[6]=t[6]*i,e[7]=t[7]*i,e[8]=t[8]*i,e[9]=t[9]*i,e[10]=t[10]*i,e[11]=t[11]*i,e[12]=t[12]*i,e[13]=t[13]*i,e[14]=t[14]*i,e[15]=t[15]*i,e}var Tc=class extends Array{constructor(e=1,t=0,i=0,r=0,n=0,a=1,s=0,o=0,l=0,c=0,h=1,f=0,d=0,x=0,v=0,g=1){return super(e,t,i,r,n,a,s,o,l,c,h,f,d,x,v,g),this}get x(){return this[12]}get y(){return this[13]}get z(){return this[14]}get w(){return this[15]}set x(e){this[12]=e}set y(e){this[13]=e}set z(e){this[14]=e}set w(e){this[15]=e}set(e,t,i,r,n,a,s,o,l,c,h,f,d,x,v,g){return e.length?this.copy(e):(T5(this,e,t,i,r,n,a,s,o,l,c,h,f,d,x,v,g),this)}translate(e,t=this){return C5(this,t,e),this}rotate(e,t,i=this){return L5(this,i,e,t),this}scale(e,t=this){return R5(this,t,typeof e=="number"?[e,e,e]:e),this}add(e,t){return t?sg(this,e,t):sg(this,this,e),this}sub(e,t){return t?og(this,e,t):og(this,this,e),this}multiply(e,t){return e.length?t?ag(this,e,t):ag(this,this,e):O5(this,this,e),this}identity(){return E5(this),this}copy(e){return w5(this,e),this}fromPerspective({fov:e,aspect:t,near:i,far:r}={}){return N5(this,e,t,i,r),this}fromOrthogonal({left:e,right:t,bottom:i,top:r,near:n,far:a}){return F5(this,e,t,i,r,n,a),this}fromQuaternion(e){return k5(this,e),this}setPosition(e){return this.x=e[0],this.y=e[1],this.z=e[2],this}inverse(e=this){return A5(this,e),this}compose(e,t,i){return U5(this,e,t,i),this}decompose(e,t,i){return D5(this,e,t,i),this}getRotation(e){return vg(e,this),this}getTranslation(e){return I5(e,this),this}getScaling(e){return gg(e,this),this}getMaxScaleOnAxis(){return P5(this)}lookAt(e,t,i){return z5(this,e,t,i),this}determinant(){return mg(this)}fromArray(e,t=0){return this[0]=e[t],this[1]=e[t+1],this[2]=e[t+2],this[3]=e[t+3],this[4]=e[t+4],this[5]=e[t+5],this[6]=e[t+6],this[7]=e[t+7],this[8]=e[t+8],this[9]=e[t+9],this[10]=e[t+10],this[11]=e[t+11],this[12]=e[t+12],this[13]=e[t+13],this[14]=e[t+14],this[15]=e[t+15],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e[t+3]=this[3],e[t+4]=this[4],e[t+5]=this[5],e[t+6]=this[6],e[t+7]=this[7],e[t+8]=this[8],e[t+9]=this[9],e[t+10]=this[10],e[t+11]=this[11],e[t+12]=this[12],e[t+13]=this[13],e[t+14]=this[14],e[t+15]=this[15],e}};function H5(e,t,i="YXZ"){return i==="XYZ"?(e[1]=Math.asin(Math.min(Math.max(t[8],-1),1)),Math.abs(t[8])<.99999?(e[0]=Math.atan2(-t[9],t[10]),e[2]=Math.atan2(-t[4],t[0])):(e[0]=Math.atan2(t[6],t[5]),e[2]=0)):i==="YXZ"?(e[0]=Math.asin(-Math.min(Math.max(t[9],-1),1)),Math.abs(t[9])<.99999?(e[1]=Math.atan2(t[8],t[10]),e[2]=Math.atan2(t[1],t[5])):(e[1]=Math.atan2(-t[2],t[0]),e[2]=0)):i==="ZXY"?(e[0]=Math.asin(Math.min(Math.max(t[6],-1),1)),Math.abs(t[6])<.99999?(e[1]=Math.atan2(-t[2],t[10]),e[2]=Math.atan2(-t[4],t[5])):(e[1]=0,e[2]=Math.atan2(t[1],t[0]))):i==="ZYX"?(e[1]=Math.asin(-Math.min(Math.max(t[2],-1),1)),Math.abs(t[2])<.99999?(e[0]=Math.atan2(t[6],t[10]),e[2]=Math.atan2(t[1],t[0])):(e[0]=0,e[2]=Math.atan2(-t[4],t[5]))):i==="YZX"?(e[2]=Math.asin(Math.min(Math.max(t[1],-1),1)),Math.abs(t[1])<.99999?(e[0]=Math.atan2(-t[9],t[5]),e[1]=Math.atan2(-t[2],t[0])):(e[0]=0,e[1]=Math.atan2(t[8],t[10]))):i==="XZY"&&(e[2]=Math.asin(-Math.min(Math.max(t[4],-1),1)),Math.abs(t[4])<.99999?(e[0]=Math.atan2(t[6],t[5]),e[1]=Math.atan2(t[8],t[0])):(e[0]=Math.atan2(-t[9],t[10]),e[1]=0)),e}var lg=new Tc,B5=class extends Array{constructor(e=0,t=e,i=e,r="YXZ"){super(e,t,i),this.order=r,this.onChange=()=>{},this._target=this;let n=["0","1","2"];return new Proxy(this,{set(a,s){let o=Reflect.set(...arguments);return o&&n.includes(s)&&a.onChange(),o}})}get x(){return this[0]}get y(){return this[1]}get z(){return this[2]}set x(e){this._target[0]=e,this.onChange()}set y(e){this._target[1]=e,this.onChange()}set z(e){this._target[2]=e,this.onChange()}set(e,t=e,i=e){return e.length?this.copy(e):(this._target[0]=e,this._target[1]=t,this._target[2]=i,this.onChange(),this)}copy(e){return this._target[0]=e[0],this._target[1]=e[1],this._target[2]=e[2],this.onChange(),this}reorder(e){return this._target.order=e,this.onChange(),this}fromRotationMatrix(e,t=this.order){return H5(this._target,e,t),this.onChange(),this}fromQuaternion(e,t=this.order,i){return lg.fromQuaternion(e),this._target.fromRotationMatrix(lg,t),i||this.onChange(),this}fromArray(e,t=0){return this._target[0]=e[t],this._target[1]=e[t+1],this._target[2]=e[t+2],this}toArray(e=[],t=0){return e[t]=this[0],e[t+1]=this[1],e[t+2]=this[2],e}},V5=class{constructor(){this.parent=null,this.children=[],this.visible=!0,this.matrix=new Tc,this.worldMatrix=new Tc,this.matrixAutoUpdate=!0,this.worldMatrixNeedsUpdate=!1,this.position=new dn,this.quaternion=new M5,this.scale=new dn(1),this.rotation=new B5,this.up=new dn(0,1,0),this.rotation._target.onChange=()=>this.quaternion.fromEuler(this.rotation,!0),this.quaternion._target.onChange=()=>this.rotation.fromQuaternion(this.quaternion,void 0,!0)}setParent(e,t=!0){this.parent&&e!==this.parent&&this.parent.removeChild(this,!1),this.parent=e,t&&e&&e.addChild(this,!1)}addChild(e,t=!0){~this.children.indexOf(e)||this.children.push(e),t&&e.setParent(this,!1)}removeChild(e,t=!0){~this.children.indexOf(e)&&this.children.splice(this.children.indexOf(e),1),t&&e.setParent(null,!1)}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.worldMatrixNeedsUpdate||e)&&(this.parent===null?this.worldMatrix.copy(this.matrix):this.worldMatrix.multiply(this.parent.worldMatrix,this.matrix),this.worldMatrixNeedsUpdate=!1,e=!0);for(let t=0,i=this.children.length;t<i;t++)this.children[t].updateMatrixWorld(e)}updateMatrix(){this.matrix.compose(this.quaternion,this.position,this.scale),this.worldMatrixNeedsUpdate=!0}traverse(e){if(!e(this))for(let t=0,i=this.children.length;t<i;t++)this.children[t].traverse(e)}decompose(){this.matrix.decompose(this.quaternion._target,this.position,this.scale),this.rotation.fromQuaternion(this.quaternion)}lookAt(e,t=!1){t?this.matrix.lookAt(this.position,e,this.up):this.matrix.lookAt(e,this.position,this.up),this.matrix.getRotation(this.quaternion._target),this.rotation.fromQuaternion(this.quaternion)}};function G5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[4],e[4]=t[5],e[5]=t[6],e[6]=t[8],e[7]=t[9],e[8]=t[10],e}function $5(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=i+i,o=r+r,l=n+n,c=i*s,h=r*s,f=r*o,d=n*s,x=n*o,v=n*l,g=a*s,m=a*o,u=a*l;return e[0]=1-f-v,e[3]=h-u,e[6]=d+m,e[1]=h+u,e[4]=1-c-v,e[7]=x-g,e[2]=d-m,e[5]=x+g,e[8]=1-c-f,e}function W5(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function j5(e,t,i,r,n,a,s,o,l,c){return e[0]=t,e[1]=i,e[2]=r,e[3]=n,e[4]=a,e[5]=s,e[6]=o,e[7]=l,e[8]=c,e}function q5(e){return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1,e}function X5(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*s-o*c,d=-h*a+o*l,x=c*a-s*l,v=i*f+r*d+n*x;return v?(v=1/v,e[0]=f*v,e[1]=(-h*r+n*c)*v,e[2]=(o*r-n*s)*v,e[3]=d*v,e[4]=(h*i-n*l)*v,e[5]=(-o*i+n*a)*v,e[6]=x*v,e[7]=(-c*i+r*l)*v,e[8]=(s*i-r*a)*v,e):null}function cg(e,t,i){let r=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],f=t[8],d=i[0],x=i[1],v=i[2],g=i[3],m=i[4],u=i[5],_=i[6],p=i[7],y=i[8];return e[0]=d*r+x*s+v*c,e[1]=d*n+x*o+v*h,e[2]=d*a+x*l+v*f,e[3]=g*r+m*s+u*c,e[4]=g*n+m*o+u*h,e[5]=g*a+m*l+u*f,e[6]=_*r+p*s+y*c,e[7]=_*n+p*o+y*h,e[8]=_*a+p*l+y*f,e}function Z5(e,t,i){let r=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],f=t[8],d=i[0],x=i[1];return e[0]=r,e[1]=n,e[2]=a,e[3]=s,e[4]=o,e[5]=l,e[6]=d*r+x*s+c,e[7]=d*n+x*o+h,e[8]=d*a+x*l+f,e}function Y5(e,t,i){let r=t[0],n=t[1],a=t[2],s=t[3],o=t[4],l=t[5],c=t[6],h=t[7],f=t[8],d=Math.sin(i),x=Math.cos(i);return e[0]=x*r+d*s,e[1]=x*n+d*o,e[2]=x*a+d*l,e[3]=x*s-d*r,e[4]=x*o-d*n,e[5]=x*l-d*a,e[6]=c,e[7]=h,e[8]=f,e}function K5(e,t,i){let r=i[0],n=i[1];return e[0]=r*t[0],e[1]=r*t[1],e[2]=r*t[2],e[3]=n*t[3],e[4]=n*t[4],e[5]=n*t[5],e[6]=t[6],e[7]=t[7],e[8]=t[8],e}function J5(e,t){let i=t[0],r=t[1],n=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],x=t[11],v=t[12],g=t[13],m=t[14],u=t[15],_=i*o-r*s,p=i*l-n*s,y=i*c-a*s,M=r*l-n*o,b=r*c-a*o,S=n*c-a*l,E=h*g-f*v,T=h*m-d*v,w=h*u-x*v,C=f*m-d*g,R=f*u-x*g,A=d*u-x*m,L=_*A-p*R+y*C+M*w-b*T+S*E;return L?(L=1/L,e[0]=(o*A-l*R+c*C)*L,e[1]=(l*w-s*A-c*T)*L,e[2]=(s*R-o*w+c*E)*L,e[3]=(n*R-r*A-a*C)*L,e[4]=(i*A-n*w+a*T)*L,e[5]=(r*w-i*R-a*E)*L,e[6]=(g*S-m*b+u*M)*L,e[7]=(m*y-v*S-u*p)*L,e[8]=(v*b-g*y+u*_)*L,e):null}var Q5=class extends Array{constructor(e=1,t=0,i=0,r=0,n=1,a=0,s=0,o=0,l=1){return super(e,t,i,r,n,a,s,o,l),this}set(e,t,i,r,n,a,s,o,l){return e.length?this.copy(e):(j5(this,e,t,i,r,n,a,s,o,l),this)}translate(e,t=this){return Z5(this,t,e),this}rotate(e,t=this){return Y5(this,t,e),this}scale(e,t=this){return K5(this,t,e),this}multiply(e,t){return t?cg(this,e,t):cg(this,this,e),this}identity(){return q5(this),this}copy(e){return W5(this,e),this}fromMatrix4(e){return G5(this,e),this}fromQuaternion(e){return $5(this,e),this}fromBasis(e,t,i){return this.set(e[0],e[1],e[2],t[0],t[1],t[2],i[0],i[1],i[2]),this}inverse(e=this){return X5(this,e),this}getNormalMatrix(e){return J5(this,e),this}},eS=0,xg=class extends V5{constructor(e,{geometry:t,program:i,mode:r=e.TRIANGLES,frustumCulled:n=!0,renderOrder:a=0}={}){super(),e.canvas||console.error("gl not passed as first argument to Mesh"),this.gl=e,this.id=eS++,this.geometry=t,this.program=i,this.mode=r,this.frustumCulled=n,this.renderOrder=a,this.modelViewMatrix=new Tc,this.normalMatrix=new Q5,this.beforeRenderCallbacks=[],this.afterRenderCallbacks=[]}onBeforeRender(e){return this.beforeRenderCallbacks.push(e),this}onAfterRender(e){return this.afterRenderCallbacks.push(e),this}draw({camera:e}={}){e&&(this.program.uniforms.modelMatrix||Object.assign(this.program.uniforms,{modelMatrix:{value:null},viewMatrix:{value:null},modelViewMatrix:{value:null},normalMatrix:{value:null},projectionMatrix:{value:null},cameraPosition:{value:null}}),this.program.uniforms.projectionMatrix.value=e.projectionMatrix,this.program.uniforms.cameraPosition.value=e.worldPosition,this.program.uniforms.viewMatrix.value=e.viewMatrix,this.modelViewMatrix.multiply(e.viewMatrix,this.worldMatrix),this.normalMatrix.getNormalMatrix(this.modelViewMatrix),this.program.uniforms.modelMatrix.value=this.worldMatrix,this.program.uniforms.modelViewMatrix.value=this.modelViewMatrix,this.program.uniforms.normalMatrix.value=this.normalMatrix),this.beforeRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}));let t=this.program.cullFace&&this.worldMatrix.determinant()<0;this.program.use({flipFaces:t}),this.geometry.draw({mode:this.mode,program:this.program}),this.afterRenderCallbacks.forEach(i=>i&&i({mesh:this,camera:e}))}};var ai=640,Hi=548,Ac=360,Ec=1.21;function Cc(e,t){return[Math.cos(e),Math.sin(e),Math.cos(t),Math.sin(t)]}function Cs([e,t,i],[r,n,a,s]){let o=e*n+i*r;return[ai/2+(e*r-i*n)*Ec,Ac-(t*a-o*s)*Ec,t*s+o*a]}var tS=`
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
}`,iS=`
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
}`;function yg(e,t){let i={alpha:!0,antialias:!0,premultipliedAlpha:!1,powerPreference:"low-power"},r=e.getContext("webgl2",i)||e.getContext("webgl",i);if(!r)return null;let n=new pg({...i,canvas:e,width:ai,height:Hi}),a=new fg(r,{vertex:tS,fragment:iS,cullFace:null,uniforms:{orbit:{value:[1,0,1,0]},pose:{value:ca},lighting:{value:ca}}});if(!r.getProgramParameter(a.program,r.LINK_STATUS))return null;let s=new Map;function o(l){s.get(l).geometry.remove(),s.delete(l)}return e.addEventListener("webglcontextlost",l=>{l.preventDefault(),t()},{once:!0}),(l,c,h=ca,f=ca)=>{if(r.isContextLost())return null;if(!s.has(l)){if(l.transient)for(let x of s.keys())x.transient&&o(x);s.size>=24&&o(s.keys().next().value);let d=new dg(r,Xm(l));s.set(l,new xg(r,{geometry:d,program:a,frustumCulled:!1}))}return a.uniforms.orbit.value=c,a.uniforms.pose.value=h,a.uniforms.lighting.value=f,n.render({scene:s.get(l),sort:!1,frustumCull:!1,update:!1}),e}}var As=e=>Math.max(0,Math.min(255,e+.5))|0,rS=new Uint8Array(new Uint32Array([1]).buffer)[0]===1;function _g(e,t,i){return rS?4278190080|As(i)<<16|As(t)<<8|As(e):As(e)<<24|As(t)<<16|As(i)<<8|255}function nS(e,t,i,r){let[n,a,s]=i,[o,l,c,h]=t,f=n*l+s*o,d=n*o-s*l,x=a*c-f*h,v=a*h+f*c,g=Math.max(0,-d*.56+x*.74+v*.36),m=.53+.45*g+.16*Math.max(a,0),u=9*(1-g),_=u,p=u*1.48,[y,M,b]=e.rgb,S=e.material;if(r&&(!e.bone||e.bone[3]<3)){let[E,T,w,C]=r,R=S===Je;y+=E*(R?255-y:.1*y+22)+T*(R?255-y:12-.4*y)+w*(R?147-y:-.34*y),M+=E*(R?244-M:17)+T*(R?87-M:3-.52*M)+w*(R?221-M:-.19*M),b+=E*(R?162-b:-.1*b)+T*(R?53-b:26-.28*b)+w*(R?242-b:37);let A=C*(R?.64:S===mo?.2:.36);y+=A*(y+66),M+=A*(M+48),b+=A*(b+24)}if(S===Je||S===mo)return _g(y,M,b);if(S===Wl&&(m=.87+.2*g,u=_=p=0),S===z||S===Zt){let E=Math.pow(Math.max(0,-d*.29+x*.39+v*.875),14);if(S===z)m*=1.12,u+=173*E,_+=117*E,p+=79*E;else{let T=E+.12*Math.max(0,1-v);u+=76*T,_+=161*T,p+=178*T}}if(e.bone){let E=Math.max(0,d*.83+x*.55+v*.03)*(1-Math.max(y,M,b)/255);u+=18*E,_+=23.5*E,p+=35*E}return _g(y*m+u,M*m+_,b*m+p)}function bg(e,t=.8){let i=e.width=Math.round(ai*t),r=e.height=Math.round(Hi*t),n=e.getContext("2d"),a=n.createImageData(i,r),s=new Uint32Array(a.data.buffer),o=new Float32Array(i*r);function l(h,f,d,x){let v=h[0],g=f[0],m=d[0],u=h[1],_=f[1],p=d[1],y=Math.max(0,Math.ceil(Math.min(v,g,m))),M=Math.min(i-1,Math.floor(Math.max(v,g,m))),b=Math.max(0,Math.ceil(Math.min(u,_,p))),S=Math.min(r-1,Math.floor(Math.max(u,_,p)));if(y>M||b>S)return;let E=(g-v)*(p-u)-(_-u)*(m-v);if(Math.abs(E)<.001)return;let T=(p-u)/E,w=(v-m)/E,C=(u-_)/E,R=(g-v)/E,A=f[2]-h[2],L=d[2]-h[2];for(let I=b;I<=S;I++){let P=(y-v)*T+(I-u)*w,F=(y-v)*C+(I-u)*R,k=I*i+y;for(let O=y;O<=M;O++,P+=T,F+=C,k++){if(P<-1e-5||F<-1e-5||P+F>1.00001)continue;let V=h[2]+P*A+F*L;V>=o[k]&&(o[k]=V,s[k]=x)}}}let c=[];return(h,f,d=ca,x=null)=>{let[v,g,m,u]=f;s.fill(0),o.fill(-1e5);for(let _ of h.faces){let p=ls(_.normal,_.bone,d,!0);if(!_.double&&p[1]*u+(p[0]*g+p[2]*v)*m<-1e-4)continue;let y=nS(_,f,p,x);for(let M=0;M<_.vertices.length;M++){let[b,S,E]=ls(_.vertices[M],_.bone,d),T=b*g+E*v,w=c[M]||(c[M]=[0,0,0]);w[0]=(ai/2+(b*v-E*g)*Ec)*t,w[1]=(Ac-(S*m-T*u)*Ec)*t,w[2]=S*u+T*m}for(let M=1;M<_.vertices.length-1;M++)l(c[0],c[M],c[M+1],y)}return n.putImageData(a,0,0),e}}var aS=new Set([...Kl,...Lo,...Io]);function Mi(e,t="still",i=0,r="idle",n=""){return aS.has(e)?`<span class="piece-body ${t==="spin"?"portable":""}" aria-hidden="true" style="--still:url('./art/pieces/${e}.webp')">
    <canvas width="256" height="219" class="piece-mesh" data-piece="${e}" data-mode="${t}" data-side="${i}" data-pose="${r}"${n?' data-mark="'+n+'"':""}></canvas>
  </span>`:""}var Rc=(e,t,i)=>Math.max(t,Math.min(e,i)),sS=e=>e==="sunstone"||e==="bloodstone",oS=new Set(Kl);function lS(e,t,i){let r=Math.sin(t);return e==="cheer"?[r*.19,-1.95+r*.18,2.1+r*.3,0]:e==="signal"?[r*.2,-.17,2.21+r*.27,0]:e==="ready"?[r*.14,-.18,1.36+r*.15,0]:e==="quiet"?[-.42,0,0,0]:[i?.18*r:0,-.12,.14+(i?.036*r:0),0]}function Mg(e,t){let i=Sc(),r=[],n=0,a=null,s=0,o=!1,l=new Map,c=new WeakMap;function h(p){let{canvas:y,mode:M}=p,S=M==="spin"?640:M==="moment"?410:M==="token"?244:M==="seat"?190:138;return y.width!==S&&(y.width=S,y.height=Math.round(S*Hi/ai)),p}function f(p){let y=p.dataset.piece,M=p.dataset.mode,b=Number(p.dataset.side),S=oS.has(y),E=M==="spin",T=M==="seat",[w,C]=S?i0(y):[0,sS(y)?.22:.13],R=T?b*.44:S?w:b||(["lens","press","return"].includes(y)?-.37:.29),A={canvas:p,ctx:p.getContext("2d"),id:y,mode:M,key:"",free:E,human:S,isSeat:T,posture:p.dataset.pose,begin:i.read(),home:R,restPitch:C,yaw:R,goal:R,pitch:C,tilt:C,hover:0,over:!1,velocity:0,model:S?Jl(y):q1(y)};return c.set(p,A),h(A)}function d(p,y,M){let{canvas:b,id:S,human:E,mode:T,posture:w,free:C,model:R,ctx:A}=p,L=p===a?.slot;if(!R||!b.isConnected)return!1;let I=!t.matches;C&&o&&!L&&I&&(p.goal-=M*.53),!L&&Math.abs(p.velocity)>.01&&(p.goal+=p.velocity*M,p.velocity*=Math.exp(-5*M));let P=L||!I?1:1-Math.exp(-15*M);p.yaw+=(p.goal+p.hover-p.yaw)*P,p.pitch+=(p.tilt-p.pitch)*P;let F=Math.abs(p.goal+p.hover-p.yaw)>.002||Math.abs(p.tilt-p.pitch)>.002||Math.abs(p.velocity)>.01||L,k=T==="moment"&&I,O=I&&(k||p.over||C||w==="signal"||w==="cheer"),V=O?y*.0033:0,$=Rc((y-p.begin)/1480,0,1),Y=p.yaw+(k?Math.PI*2*(1-Math.pow(1-$,3)):0),he=Cc(Y,p.pitch),le=E?lS(p.over&&p.isSeat?"signal":w,V,C):[0,0,0,S==="shift"?-V*.62:0];p.hand&&(le=$1(p.hand,le,y,!I)),sr[S]&&(le[0]*=.55,le[1]*=.27,le[2]*=.27);let X=[S,T,Y.toFixed(3),p.pitch.toFixed(3),...le.map(K=>K.toFixed(2)),p.hand?.lighting[3].toFixed(3)].join("|");if(X===p.key)return F||!!p.hand?.move;p.key=X;let ie=!O&&!F&&!C&&!p.hand?.move,re=ie&&l.get(X),fe=re||e(R,he,le,p.hand?.lighting);if(A.clearRect(0,0,b.width,b.height),A.drawImage(fe,0,0,b.width,b.height),!re&&sr[S]&&he[0]>.45)for(let K of R.glows){let[ee,oe]=Cs(K.at,he),N=b.width/ai,me=A.createRadialGradient(ee*N,oe*N,0,ee*N,oe*N,K.r*N*1.6),Ae="#"+K.color.toString(16).padStart(6,"0");me.addColorStop(0,Ae+"a6"),me.addColorStop(1,Ae+"00"),A.save(),A.globalCompositeOperation="screen",A.fillStyle=me,A.fillRect(ee*N-K.r*2*N,oe*N-K.r*2*N,4*K.r*N,4*K.r*N),A.restore()}if(ie&&!re){let K=document.createElement("canvas");K.width=b.width,K.height=b.height,K.getContext("2d").drawImage(b,0,0),l.size>=52&&l.delete(l.keys().next().value),l.set(X,K)}return b.classList.remove("unavailable"),b.classList.add("sculpted"),F||!!p.hand?.move}function x(p){if(n=0,document.hidden||!r.length)return;let y=a||o?17:33;if(s&&p-s<y-1){n=requestAnimationFrame(x);return}let M=Rc(s?(p-s)/1e3:.016,.001,.12),b=t.matches?i.read():i.advance(p),S=!1;s=p;for(let T of r)try{d(T,b,M)&&(S=!0)}catch{T.key="",T.canvas.classList.remove("sculpted"),T.canvas.classList.add("unavailable")}let E=r.some(T=>T.canvas.isConnected&&(T.human&&(T.free||T.over||T.posture==="signal"||T.posture==="cheer")||T.id==="shift"&&(T.free||T.over)||T.mode==="moment"&&b-T.begin<1520));!t.matches&&(S||o||a||E)?n=requestAnimationFrame(x):i.pause()}function v(){!n&&r.length&&!document.hidden&&(n=requestAnimationFrame(x))}function g(p,y=!1){i.focus(y),n&&cancelAnimationFrame(n),n=0;let M=Array.from(p.querySelectorAll("canvas[data-piece]")).filter(b=>b.getClientRects().length);r=M.map(b=>{let S=c.get(b)||f(b);return S.isSeat&&(S.posture=b.dataset.pose,S.hand=G1(S.hand,S.posture,b.dataset.mark,t.matches||document.hidden)),S}),a&&!M.includes(a.canvas)&&(a=null),(t.matches||!r.some(b=>b.free))&&(o=!1),s=0,r.length?x(performance.now()):i.pause()}function m(p=0){for(let y of r.filter(M=>M.free))y.velocity=0,p?y.goal+=p:(y.goal=y.home+Math.round((y.yaw-y.home)/(Math.PI*2))*Math.PI*2,y.tilt=y.restPitch);v()}function u(p){return o=p&&!t.matches&&r.some(y=>y.free),v(),o}document.addEventListener("pointerdown",p=>{if(!p.isPrimary||p.button!==0||a)return;let y=p.target.closest("canvas[data-piece]"),M=c.get(y);if(!M?.free)return;let b=Math.max(100,y.getBoundingClientRect().width);a={slot:M,canvas:y,pointer:p.pointerId,x:p.clientX,y:p.clientY,angle:M.yaw,pitch:M.pitch,width:b,time:performance.now(),last:p.clientX,moved:!1,speed:0},M.velocity=0,M.goal=M.yaw}),document.addEventListener("pointermove",p=>{let y=a;if(!y||p.pointerId!==y.pointer){if(t.matches||p.pointerType!=="mouse")return;let S=p.target.closest(".seat,.cast-seat,.avatar-option,.actions button");for(let E of r){if(E.free)continue;let T=S&&S.contains(E.canvas);!!T!==E.over&&(E.over=!!T,E.hover=T?.37:0,v())}return}let M=p.clientX-y.x;if(Math.abs(M)<4&&!y.moved)return;if(!y.moved){try{y.canvas.setPointerCapture(y.pointer)}catch{a=null;return}y.canvas.classList.add("held"),y.moved=!0}let b=performance.now();y.speed=(p.clientX-y.last)*5500/(y.width*Math.max(8,b-y.time)),y.last=p.clientX,y.time=b,y.slot.goal=y.angle-M*5.5/y.width,y.slot.tilt=Rc(y.pitch+(p.clientY-y.y)*.8/y.width,-.14,.52),t.matches&&(s=0),v()},{passive:!0});function _(p){if(!a||p.pointerId!==a.pointer)return;let{slot:y,canvas:M,speed:b,moved:S}=a;a=null,M.classList.remove("held"),M.hasPointerCapture(p.pointerId)&&M.releasePointerCapture(p.pointerId),S&&p.type==="pointerup"&&!t.matches&&(y.velocity=Rc(-b,-5,5)),v()}for(let p of["pointerup","pointercancel","lostpointercapture"])document.addEventListener(p,_);return document.addEventListener("visibilitychange",()=>{document.hidden&&(n&&cancelAnimationFrame(n),n=s=0,i.pause(),a?.canvas.classList.remove("held"),a=null)}),{sync:g,auto:u,turn:m}}var cS='<span class="brand"><img alt="" width="43" height="43" src="./art/mark.svg">圆桌密令</span>',Ic=e=>xa("sound",e?"speaker":"mute",e?"关闭音效":"开启音效",`aria-pressed="${e}"`);function Sg(e,t){let i=t?"<small>"+(t.linked?"云存档":"我的名片")+"</small>":"";return bi(e.avatar)+"<span>"+Te(e.nickname)+i+"</span>"+se("down",16)}function wg(e,t,i){let r=e.querySelector("main.lobby.theatre");if(!r||!r.classList.contains("miniatures"))return!1;let n=e.querySelector(".masthead .profile"),a=r.querySelector(".lobby-foot");if(!n||!a)return!1;let s=Sg(t,i);n.dataset.identity!==s&&(n.innerHTML=s,n.dataset.identity=s);let o=a.querySelector(".resume-room"),l=i?.active;return l?(!o||!o.textContent.includes(l.code)||!o.textContent.includes(Tt[l.id]?.name))&&(o?.remove(),a.insertAdjacentHTML("afterbegin",Od(l))):o?.remove(),!0}function Zd(e){return`<section class="sheet hall-options"><h2 id="dialog-title">更多</h2>
    ${te("history",se("history",20)+"对局记录","secondary")}
    ${te("models",se("pawn",20)+"模型馆","secondary")}
    ${te("sound",se(e?"speaker":"mute",19)+(e?"关闭音效":"开启音效"),"secondary")}</section>`}function Tg(e,t=null,i=Co()){return`<div class="atlas-host" aria-hidden="true" data-sky="${i.id}"></div><header class="masthead${t?" is-online":""}"><div class="bar"><div class="logo-line">${cS}${t?k1():""}</div>
    <nav aria-label="桌游工具">
      ${te("toolbox",se("menu",20)+"更多","hall-more",!1,'aria-label="更多" title="对局记录、模型馆与音效" aria-haspopup="dialog"')}
      ${te("profile",Sg(e,t),"profile",!1,'aria-label="编辑头像和昵称" title="编辑头像和昵称"')}
    </nav></div></header>
    <main class="lobby theatre miniatures">
      <div class="welcome"><span class="flourish"></span><h1>${i.title}</h1><span class="flourish"></span></div>
      <div class="gateways">${Object.entries(Tt).map(([r,n])=>`
        <button type="button" class="destination ${r}" data-act="choose" data-id="${r}" aria-label="选择${n.name}" aria-describedby="details-${r}">
          <span class="gate-title">
            <strong>${n.name}${se("right",15)}</strong>
            <span id="details-${r}">${n.min}–${n.max} 人 <i>·</i> ${n.time} 分钟</span>
          </span>
        </button>`).join("")}
      </div>
      <div class="lobby-foot">${t?.active?Od(t.active):""}${te("join",se("ticket",21)+"输入房间号加入"+se("arrow",18),"join-entry")}</div>
    </main>`}function Lc(e,t,i,r){return`<label class="choice-row"><span><strong>${t}</strong><small>${i}</small></span>
    <input data-opt="${e}" type="checkbox" role="switch" ${r?"checked":""}></label>`}function Yd({id:e,count:t,options:i}){if(e==="avalon"){let r=t===10?4:t>=7?3:2,n=i.advanced&&r>2?r===4?"含莫德雷德和奥伯伦":"含莫德雷德":"经典阵容";return`好人 ${t-r} 人　邪恶 ${r} 人 <span>${n}</span>`}if(e==="undercover"){let r=t>=7&&i.double?2:1;return`平民 ${t-r} 人　卧底 ${r} 人 <span>${t>=7?"可选双卧底":"7 人起可选双卧底"}</span>`}return"每人 3 张底牌 <span>探长与主谋各 1 人</span>"}function Pc(e,t=5){return{id:e,count:t,options:{free:!0},expanded:!1}}function Kd({count:e,options:t}){return{speechMode:t.free===!1?"ordered":"free",rolePreset:e>=7&&t.advanced?"advanced":"classic",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,undercoverCount:e>=7&&t.double?2:1}}function Jd(e){let t=e?.gameType,i=e?.playerCount;if(!Object.hasOwn(Tt,t)||!Number.isInteger(i)||i<Tt[t].min||i>Tt[t].max)return null;let r=e.speechMode==="free"||e.speechMode==="ordered"?{speechMode:e.speechMode}:{};return t==="avalon"?{...r,gameType:t,playerCount:i,rolePreset:i>=7&&e.rolePreset==="advanced"?"advanced":"classic",hiddenVote:e.hiddenVote===!0,earlyAssassin:e.earlyAssassin===!0}:t==="undercover"?{...r,gameType:t,playerCount:i,undercoverCount:i>=7&&e.undercoverCount===2?2:1}:{...r,gameType:t,playerCount:i}}function Eg(e){let t=Jd(e);if(!t)return null;let{gameType:i,playerCount:r}=t;return{id:i,count:r,options:{free:t.speechMode!=="ordered",advanced:t.rolePreset==="advanced",hiddenVote:!!t.hiddenVote,earlyAssassin:!!t.earlyAssassin,double:t.undercoverCount===2},expanded:!1}}function Ag(e){let t=e?Tt[e.id].name+" · "+e.count+" 人":"";return`<div class="sheet expired ${e?.id||""}">
    <div class="minor-heading">${se("clock",16)} ${t||"重新入座"}</div>
    <h2 id="dialog-title">座位已失效</h2>
    <p>房间已关闭或座位已被替换。若朋友还在桌边，可以向房主确认最新房间号。</p>
    ${e?te("restoreTable",se("cards",19)+"沿用设置开新桌","primary"):""}
    ${te("join",se("ticket",19)+"输入房间号加入",e?"secondary":"primary")}
    ${te("close","返回大厅","inline")}
  </div>`}function fn(e,t){let{id:i,count:r,options:n}=e,a=Tt[i],s=Kd(e).speechMode==="free",o=Array.from({length:a.max-a.min+1},(f,d)=>d+a.min),l={avalon:1,cipher:4}[i],c={avalon:"角色图鉴",cipher:"雾港装备 · 16"}[i],h=l==null?"":te("browse",se(l===4?"case":"pair",17)+c,"inline",!1,'data-i="'+l+'"');return`<div class="configuration ${i}">
    <div class="setup-scroll">
    <div class="gateway-head">
      <div class="setting"><h2 id="dialog-title">${a.name}</h2>${Nd(a)}</div>
      ${te("world",se("expand",16)+"看棋盘","inline",!1,'aria-label="放大场景" data-id="'+i+'"')}
      ${te("rules",se("book",16)+"玩法","inline")}
    </div>
    <div class="config-main">
      <h3>${a.intro}</h3>
      <div class="roster">
        <div class="between"><strong>本桌人数 <small>含自己</small></strong>${h}</div>
        <div class="count-chooser" role="group" aria-label="选择人数">
          ${o.map(f=>te("setCount",String(f),"",!1,`data-i="${f}" aria-label="${f} 人" aria-pressed="${f===r}"`)).join("")}
        </div>
        <small class="lineup" aria-live="polite">${Yd(e)}</small>
      </div>
      ${i==="cipher"?"":`<div class="speech-options" role="group" aria-label="发言方式">
        ${te("speechMode","线下·自由发言","",!1,'data-id="free" aria-pressed="'+s+'"')}
        ${te("speechMode","线上·依次发言","",!1,'data-id="ordered" aria-pressed="'+!s+'"')}
      </div>`}
      ${i==="avalon"?`<details ${e.expanded?"open":""}><summary>进阶设置 ${se("down",17)}</summary>
        ${r>=7?Lc("advanced","进阶角色","7 人起加入莫德雷德，10 人再加入奥伯伦",n.advanced):""}
        ${Lc("hiddenVote","隐藏投票","只显示票数，不公布个人选择",n.hiddenVote)}
        ${Lc("earlyAssassin","提前刺杀","猜错梅林则好人立即获胜",n.earlyAssassin)}
        </details>`:i==="undercover"&&r>=7?Lc("double","两名卧底","平民需找出两名卧底",n.double):""}

        ${i==="cipher"?`<div class="guide-entry"><span>Good Cop Bad Cop 实体版</span>
          <div>${te("manual",se("people",16)+"实体桌助手","inline")}${te("library",se("book",15)+"16 张装备","inline")}</div></div>`:""}
    </div></div>
      <div class="config-buttons">
        ${te("create",se("people",19)+"和朋友开桌","primary")}
        ${te("quick",se("play",18)+"单人试玩","secondary")}
        <p class="note">试玩将自动加入 ${r-1} 位虚拟桌友</p>
      </div>
    </div>`}function Qd(e){return`<div class="pawn-preview">${Mi(ci(e).model,"spin",-.28)}</div>
    <span class="pawn-name">${or[e]} · 左右拖动可旋转</span>`}function ef(e,t){return or.map((i,r)=>ci(r).masked===t?te("avatar",bi(r),"avatar-option",!1,`title="${i}" aria-label="${i}" aria-pressed="${r===e}" data-i="${r}"`):"").join("")}function Cg(e,t=null){return`<form id="profile" class="sheet">
    <h2 id="dialog-title">你的桌边名片</h2>
    <div id="pawn-choice">${Qd(e.avatar)}</div>
    <div class="look-tabs" role="group" aria-label="头像系列">
      ${["动物","面具"].map((i,r)=>te("avatarGroup",i,"look-tab",!1,'data-i="'+r+'" aria-pressed="'+(Number(ci(e.avatar).masked)===r)+'"')).join("")}
    </div>
    <div class="avatars" id="looks">${ef(e.avatar,ci(e.avatar).masked)}</div>
    <label for="nickname">昵称</label>
    <input class="field" id="nickname" name="nickname" maxlength="10" autocomplete="nickname" placeholder="输入昵称" value="${Te(e.nickname)}" required>
    <button class="primary">保存名片</button>${t?N1(t.linked):""}</form>`}function Dc(e,t,i=!1){return`<form id="join" class="sheet"><div class="minor-heading">${se("ticket")} 好友邀请</div>
    <h2 id="dialog-title">加入房间</h2>

    <p class="note">${i?t?"收到好友邀请。确认昵称后就能入座。":"输入朋友分享的六位房间号。微信和网页都能加入。":"请向房主索取这个网页版的 6 位房间号。"}</p>
    <input id="room-number" name="code" required pattern="[0-9]{6}" maxlength="6" inputmode="numeric" class="field code" placeholder="000000" aria-label="6 位房间号" autocomplete="off" value="${Te(t)}">
    <label for="nickname">我的昵称</label>
    <div class="identity-edit">${bi(e.avatar)}<input class="field" name="nickname" id="nickname" value="${Te(e.nickname)}" required maxlength="10"></div>
    <button class="primary" ${t.length===6?"":"disabled"}>加入房间 ${se("arrow",18)}</button>
  </form>`}function Rg(e){return`<div class="sheet"><h2 id="dialog-title">对局记录</h2><p class="note">仅保留本机最近 30 局的公开结果。</p>
    ${e.length?`<div class="history-list">${e.map(({id:t,at:i,score:r,count:n,winner:a,trace:s})=>`<div class="history-card ${t}">
       <span class="mini-art">${bs(t)}</span>
       <div><strong>${Tt[t].name}</strong><small>${Te(i)}　${Te(n)} 人</small></div>
       <div><strong>${Te(a)}</strong><small>${Te(r)}</small>
         ${Array.isArray(s)&&s.length?'<div class="history-trace" aria-label="历轮任务">'+s.slice(0,5).map(o=>o==="win"?'<i title="成功">'+se("check",12)+"</i>":'<i class="lost" title="失败">'+se("close",12)+"</i>").join("")+"</div>":""}
       </div></div>`).join("")}</div>`:`<div class="empty">${se("history",39)}<p>还没有完成的对局</p>${te("close","去选一局","secondary")}</div>`}
  </div>`}var Ai=Object.freeze({done:"发言完毕",end:"结束讨论",undo:"撤销确认",again:"再次点击可撤销选择",vote:"确认投票",revote:"重新投票",voted:"你已投票",free:"自由发言",ordered:"依次发言",turn:"轮到你发言",out:"你已出局"}),tf="说完请点「"+Ai.done+"」",Uc=Object.freeze({sending:"正在提交选票",checking:"正在核对投票状态",retry:"未收到选票，请重新选择"});function kc(e){return!!e&&(typeof e.approved=="boolean"||!!e.players?.length||!!e.mode||!!e.early)}function Nc(e,t){let i=e?.room.game;return!!i&&i.phase==="vote"&&i.phaseId===t&&e.room.status==="playing"&&!!e.privateView&&e.privateView.alive!==!1&&!e.privateView.voted}var uS=e=>e==="speech"||e==="speaking"||e==="discussion";function Lg(e,t){let i=e?.room,r=t?.room,n=r?.game,a=n?.lastVote;if(i?.status!=="playing"||r?.status!=="settled"||n?.gameType!=="undercover"||i.game?.gameId!==n.gameId||!a?.eliminatedId||a.tied)return null;let s=r.players.findIndex(l=>l.id===a.eliminatedId);if(s<0||!["undercover","civilian"].includes(a.eliminatedAlignment))return null;let o=a.eliminatedAlignment==="undercover";return{title:o?"抓到卧底":"未抓到卧底",detail:s+1+" 号 "+r.players[s].nickname+" 出局",type:"result",finding:o?"caught":"miss",label:"查看结果"}}function Rs(e){let{room:t,privateView:i,me:r}=e,n=t.game;if(!n||!uS(n.phase)||!i)return null;let a=i.alive!==!1&&(!n.aliveIds||n.aliveIds.includes(r)),s=!!i.speechDone,o=t.settings.speechMode==="free"||!t.settings.speechMode&&n.phase==="speech",c=(n.aliveIds?.length??n.seats?.filter(d=>!d.out).length??t.players.length)-(n.spokenCount??n.speechDoneCount??0),h=a&&!s&&(o||n.currentSpeakerId===r),f="还差 "+c+" 人发言";return{can:h,free:o,progress:f,undo:a&&s&&t.settings.speechMode==="free",finish:a&&n.phase==="discussion"&&!!i.actions?.endTalk,detail:a?h?tf+" · "+f:s&&n.phase==="discussion"&&i.actions?.endTalk?"已确认 · "+f+"，结束将跳过其余发言":s?"已确认 · "+f:f:Ai.out+" · "+f}}var Ig={select:"正在组队",speech:"队伍讨论",vote:"投票中",mission:"执行中",vote_result:"投票结束"};function Pg(e,t=0,i=""){let r=e.game;if(r?.gameType!=="avalon"||!Number.isInteger(t)||t<0||t>5)return null;let n=e.players.length,a=e.status==="playing"&&!r.winner,s=f=>e.players.findIndex(d=>d.id===f)+1,o=f=>(f||[]).map(s).filter(Boolean).map(d=>({n:d,name:e.players[d-1].nickname})),l=r.missionResults||[],c=l.filter(f=>f.success).length,h=[];for(let f=5;f>0;f--){if(t?t!==f:f>r.round)continue;let d=l.find(w=>w.round===f),x=a&&f===r.round&&!!Ig[r.phase]&&!d,v=(r.voteResults||[]).filter(w=>w.round===f),g=v.find(w=>w.approved),m=x&&["speech","vote","mission"].includes(r.phase),u=o(d?.teamIds||g?.teamIds||(m?r.selectedIds:[])),_=s(d?.captainId||g?.captainId||(x?r.captainId:null)),p=d?!!d.direct:!!(m&&r.forceNext),y=r.missionSizes[f-1],M=d?.threshold||(f===4&&n>=7?2:1),b=d?d.success?"won":"lost":x?"live":"future",S=d?d.success?"任务成功":"任务失败":x?Ig[r.phase]:a&&r.phase!=="assassination"?"尚未开始":"未执行",E="";x&&(r.phase==="select"&&(E=r.forceNext?"本次直接出发":"已否决 "+(r.rejectCount||0)+" / 3"),r.phase==="speech"&&(E="已发言 "+r.speechDoneCount+" / "+n),r.phase==="vote"&&(E="已投票 "+r.voteSubmittedCount+" / "+n),r.phase==="mission"&&(E="已出牌 "+r.missionSubmittedCount+" / "+y),r.phase==="vote_result"&&v.length&&(S=g?"提名通过":"提名未通过"));let T=v.map((w,C)=>{let R=f+"-"+(C+1),A=!e.settings.hiddenVote&&Array.isArray(w.choices)&&w.choices.length>0,L=P=>A?o(w.choices.filter(F=>F.approved===P).map(F=>F.playerId)):[],I=w.approve+w.reject;return{key:R,number:C+1,approved:w.approved,approve:w.approve,reject:w.reject,captain:s(w.captainId),width:I?Math.round(100*w.approve/I):0,team:w.approved&&u.length?[]:o(w.teamIds),visible:A,yes:L(!0),no:L(!1),open:A&&i===R}}).reverse();h.push({k:f,round:f,title:S,state:b,current:x,progress:E,team:u,captain:_,direct:p,required:y,threshold:M,rule:M===2?"两张失败牌才会失败":"一张失败牌即失败",teamLabel:m&&!g&&!p?"提名队员":"出发队员",missing:!!d&&!u.length,completed:!!d,failCards:d?.failCards??0,reports:T})}return{expedition:!0,round:t,items:h,won:c,lost:l.length-c,opened:i,heading:r.winner?"本局结束":r.phase==="assassination"?"终局 · 寻找梅林":""}}var nf={select:"组队",speech:"讨论",discussion:"讨论",vote:"投票",vote_result:"投票结果",mission:"任务",mission_result:"任务结果",assassination:"终局",speaking:"描述",round_result:"揭晓",brief:"确认底牌",turn:"行动",aim:"调整指向",keep:"选择装备",disclose:"公开底牌",duel:"开枪",settlement:"终局"},Ug=(e,t)=>e.players.findIndex(i=>i.id===t)+1;function Ci(e,t){let i=Ug(e,t);return i?i+" 号 "+Te(e.players[i-1].nickname):"桌友"}var hS=(e,t)=>t.map(i=>Ci(e,i)).join("、");function kg(e,t=null){let i=e.game;if(!i||i.gameType!=="avalon")return"";let r=i.phase==="select"&&Array.isArray(t);if(!r&&!["speech","vote","vote_result","mission","mission_result"].includes(i.phase))return"";let n=r?t:i.selectedIds;if(!n.length&&!r)return"";let a=Array.from({length:i.required},(s,o)=>{let l=n[o],c=Ug(e,l);return c?`<span class="crew-seat" title="${Ci(e,l)}"><i>${c}</i><b>${Te(e.players[c-1].nickname)}</b></span>`:'<span class="slot-empty" aria-label="待选">'+se("plus",14)+"</span>"});return`<div class="crew" aria-label="${r?"正在选择":"本轮队伍"}" data-slots="${i.required}">
    ${a.join("")}${r&&n.length?te("clearTeam",se("undo",15)+"重选","redo-pick",!1,'aria-label="重新选择队员"'):""}</div>`}function Dg(e){let t=e.game;if(!t)return"已有 "+e.players.length+" 人入座";let i=(r,n,a)=>r+" "+n+" / "+a;switch(t.phase){case"select":return Ci(e,t.captainId)+" 选择 "+t.required+" 名队员";case"speech":case"discussion":return i("已发言",t.speechDoneCount,t.seats?.filter(r=>!r.out).length??e.players.length);case"vote":return i("已投票",t.voteSubmittedCount,t.aliveIds?.length||e.players.length);case"mission":return i("已出牌",t.missionSubmittedCount,t.required);case"speaking":return t.currentSpeakerId?Ci(e,t.currentSpeakerId)+" 发言中":i("已发言",t.spokenCount,t.aliveIds.length);case"assassination":return"等待刺客指出梅林";case"vote_result":return t.lastVote.approved?"提名通过":"提名未通过";case"mission_result":return t.lastMission.success?"远征成功":"远征失败";case"round_result":return t.lastVote.tied?"最高票并列":Ci(e,t.lastVote.eliminatedId)+" 出局";case"settlement":return yi[t.winner]+"胜利";case"duel":return Ci(e,t.duel.from)+" 向 "+Ci(e,t.duel.to)+" 开枪";case"disclose":return"等待"+Ci(e,t.keeperId)+"选择公开牌";case"keep":return"等待"+Ci(e,t.keeperId)+"保留装备";case"turn":case"aim":return"轮到 "+Ci(e,t.actorId);default:return nf[t.phase]||"正在进行"}}function zc(e,t=0){return e?.gameType!=="avalon"?"":`<div class="rounds" role="group" aria-label="远征记录">${e.missionSizes.map((i,r)=>{let n=e.missionResults[r],a=n?n.success?"sunstone":"bloodstone":"quest",s=!e.winner&&e.phase!=="assassination"&&e.round===r+1,o=n?n.success?"good":"bad":s?"current":"",l="第 "+(r+1)+" 轮 · "+i+" 人"+(n?n.success?" · 成功":" · 失败":s?" · 本轮":"");return te("round",Mi(a,"icon")+"<b>"+(n?se(n.success?"check":"close",14):i)+"</b>","stamp "+o,!1,`data-i="${r+1}" title="${l}" aria-label="查看${l}"${t?' aria-pressed="'+(t===r+1)+'"':s?' aria-current="step"':""}`)}).join("")}</div>`}function af(e){if(!e)return"";let t=e.gameType==="cipher",i=`<span class="progress-title">第<b>${t?e.turn:e.round}</b>${t?"回合":"轮"}<em>${nf[e.phase]||"揭晓"}</em></span>`,r=e.gameType==="avalon"?zc(e):`<div class="score">${t&&e.phase!=="brief"&&!e.duel?`<span>${e.direction===1?"顺":"逆"}时针 · 公池 ${e.supply} / ${e.capacity}</span>`:se("people",16)+" 在场 "+(t?e.seats.filter(n=>!n.out).length:e.aliveIds.length)+" 人"}</div>`;return`<div class="timeline">${i}${r}</div>`}var Fc=(e,t,i="")=>`<div class="record ${i}"><b>${e}</b><p>${t}</p></div>`;function rf(e,t){let i=e.map(r=>r.n+" 号 "+Te(r.name)).join("、");return`<div class="quest-people" aria-label="${t}　${i}">${e.map(r=>`<span title="${r.n} 号 ${Te(r.name)}"><i>${r.n}</i><b>${Te(r.name)}</b></span>`).join("")}</div>`}function dS(e){let t=`<span class="vote-count" aria-label="同意 ${e.approve}　反对 ${e.reject}"><span class="agree">同意 <b>${e.approve}</b></span><span class="oppose">反对 <b>${e.reject}</b></span></span>`,r=`<span class="totals">${`<span class="balance" aria-hidden="true"><i style="width:${e.width}%"></i></span>`}${t}</span>`,n=(a,s)=>s.length?`<div class="ballot-side"><small>${a}</small>${rf(s,a)}</div>`:"";return`<section class="vote-line">
    <div class="report-heading"><strong>提名 ${e.number}</strong>${e.captain?`<small>${e.captain} 号队长</small>`:""}<span class="verdict ${e.approved?"agree":"oppose"}">${e.approved?"通过":"否决"}</span></div>
    ${e.team.length?rf(e.team,"提名"):""}
    ${e.visible?`<details data-report="${e.key}"><summary>${r}<span class="fold-votes">票型 ${se("down",13)}</span></summary>
    ${n("同意",e.yes)}${n("反对",e.no)}</details>`:`<div class="hidden-tally">${r}<small>隐藏投票</small></div>`}
  </section>`}function Ng(e,t){let i=Pg(e,t);if(!i)return"";let r=n=>n.team.length?`<div class="quest-team"><small>${n.teamLabel}</small>${rf(n.team,"队员")}</div>`:n.missing?'<small class="roster-gap">这轮未留存出发名单</small>':"";return`<div class="sheet journal avalon quest-log">
    <div class="minor-heading">${se("flag",16)} 阿瓦隆 · ${e.players.length} 人</div>
    <div class="quest-heading"><h2 id="dialog-title">远征记录</h2><div class="quest-score"><span class="agree">成功 <b>${i.won}</b></span><span class="oppose">失败 <b>${i.lost}</b></span></div></div>
    <div class="quest-nav">${te("log","全部","all-rounds",!1,'aria-pressed="'+!t+'"')}${zc(e.game,t)}</div>
    ${!t&&i.heading?`<p class="end-caption">${i.heading}</p>`:""}
    ${i.items.map(n=>`<article class="quest-block ${n.state}">
      <div class="quest-title"><small>第 ${n.round} 轮</small><strong>${n.title}</strong>
        ${n.completed?`<span class="quest-fails">失败牌 <b>${n.failCards}</b> 张</span>`:`<small class="quest-live">${n.progress}</small>`}</div>
      <div class="quest-rule">${n.captain?n.captain+" 号队长 · ":""}${n.required} 人 · ${n.rule}${n.direct?" · 直接出发":""}</div>
      ${r(n)}${n.reports.map(dS).join("")}
    </article>`).join("")}
    ${te("close",e.game.winner?"回到结算":"回到桌面","secondary")}
  </div>`}function fS(e){let t=e.game;if(!t)return Fc("等待开桌",Dg(e),"live");let i=t.gameType,r=e.status==="settled"?"本局结束":(i==="cipher"?"第 "+t.turn+" 回合":"第 "+t.round+" 轮")+" · "+nf[t.phase],n=i==="avalon"&&t.selectedIds.length&&["speech","vote","vote_result","mission","mission_result"].includes(t.phase)?"<br>队员　"+hS(e,t.selectedIds):"";return Fc(r,Dg(e)+n,"live")}function Oc({room:e},t){return t?Ng(e,t):""}function Hc({room:e}){let t=e.game,i=e.settings.gameType,r=[];return t?.gameType==="avalon"?Ng(e,0):(t?.gameType==="cipher"?t.events.forEach(n=>r.push(Fc("第 "+n.turn+" 回合",Te(n.text)))):t&&t.voteResults.forEach(n=>r.push(Fc(`第 ${n.round} 轮${n.ballot>1?" · 重投":""} · ${n.tied?"平票重投":Ci(e,n.eliminatedId)+" 出局"+(n.eliminatedAlignment?" · "+yi[n.eliminatedAlignment]:"")}`,n.tally.map(a=>Ci(e,a.playerId)+"　"+a.count+" 票").join("<br>")))),`<div class="sheet journal ${i}"><h2 id="dialog-title">本局记录</h2><p>${Tt[i].name} · ${e.players.length} 人在座</p>
    ${fS(e)}${r.reverse().join("")}${te("close",t?.winner?"回到结算":"回到桌面","secondary")}</div>`)}var pS={9:[[50,13.5],[71,18],[90.5,40],[84,70],[62,86],[38,86],[16,70],[9.5,40],[29,18]],10:[[50,13.5],[71,18],[90.5,35],[90.5,65],[71,82],[50,86.5],[29,82],[9.5,65],[9.5,35],[29,18]]},mS={7:[[50,14],[75,18],[90,51],[67,84],[33,84],[10,51],[25,18]],8:[[50,14],[72,17],[90.5,50],[72,83],[50,86],[28,83],[9.5,50],[28,17]]};function sf(e,t,i=!1){let r=i?mS[t]:pS[t];if(r)return r[e];let n=2*Math.PI*e/t;return[50+41*Math.sin(n),50-(i?37:38)*Math.cos(n)]}var ya={chief:"探长",boss:"主谋",loyal:"忠诚",crooked:"变节"},Nr="ABC",gS={chief:"你是忠警首领。让同伴信任你，一起找出主谋。",boss:"你是黑警首领。隐藏身份，找出对面的探长。",officer:"保护探长。查出主谋，让主谋出局。",insider:"保护主谋。找出探长，让探长出局。"};function Bc(e,t="spin"){return Lo.indexOf(e)<0?"":`<span aria-hidden="true" class="prop-art">${Mi(e,t)}</span>`}function of(e,t=""){return`<span class="actor actor-avalon" data-art="${e.key}"><img class="figure" draggable="false" alt="${Te(t)}" src="${e.painting}"></span>`}function lf(e){return`<span class="court-seal" aria-hidden="true">
    <img class="personal-seal" draggable="false" alt="" src="${e.seal}">
    <svg viewBox="-60 -60 120 120" fill="none" stroke="currentColor" focusable="false">
      <path d="M-7-48a48.5 48.5 0 0 0-41 41m0 14a48.5 48.5 0 0 0 41 41m14 0a48.5 48.5 0 0 0 41-41m0-14a48.5 48.5 0 0 0-41-41"/>
      <path fill="currentColor" stroke="none" d="M0-59l3 10-3 6-3-6zM0 59l3-10-3-6-3 6zM-55 0l6-2 4 2-4 2zM55 0l-6-2-4 2 4 2z"/>
    </svg>
  </span>`}function Ls(e,t,i=0){if(e==="avalon"){let n=ql[t.role];return n?`<span class="print" aria-hidden="true">${of(n)}</span>
      <span class="crest-light" aria-hidden="true">${lf(n)}</span>`:""}if(e==="cipher"&&t.roleKey==="double")return'<span class="actor two-faces" aria-hidden="true">'+Ls("cipher",{roleKey:"chief"})+Ls("cipher",{roleKey:"boss"})+"</span>";if(e!=="cipher")return"";let r=Ur[t.roleKey]?.[0]??0;return`<span class="actor actor-${e}" aria-hidden="true" style="--x:${r%4*100/3}%;--y:${Math.floor(r/4)*100}%"></span>`}function Fg(e){let t=ci(hs(2,e));return t.masked?'<span class="actor mask-art'+(t.duo?" duo-art":"")+'" aria-hidden="true" style="--x:'+t.x/(t.duo?1:3)+"%;--y:"+(t.y?100:0)+'%"></span>':""}function ba(e,t,i=!1){return`<span class="file-chip ${e||"unknown"}"><b>${Nr[t]}</b><span>${ya[e]||"未公开"}</span>${e?"<small>"+(i?"明牌":"暗牌")+"</small>":""}</span>`}function Vc(e){return e==="avalon"?"我的身份":e==="undercover"?"我的暗号":"我的档案"}var vS={avalon:["日蚀王庭","圆桌已经集结，你的誓言只属于自己。"],undercover:["假面之夜","记住你的暗号，别让其他人看到。"],cipher:["雾港警署","翻开档案，确认你真正效忠的一方。"]};function xS(e,t,i="reveal"){return`<div class="sheet secret ${t}">
    <div class="minor-heading">${se("lock",15)} 仅你可见</div>
    <button type="button" data-act="${i}" class="sealed card-back" aria-label="轻触卡背翻开">
      <span class="foil"></span>${Fd()}<span class="token">${se({avalon:"shield",undercover:"mask",cipher:"spy"}[t],44)}</span>
      <span class="back-setting">${vS[t][0]}</span>
      <strong id="dialog-title">${e}</strong>
      <small>请避开他人视线</small>
      <span class="back-crown" aria-hidden="true">${se("star",14)}${se("star",22)}${se("star",14)}</span>
    </button>
    ${te(i,se("eye",18)+"翻开查看","primary")}
    <small class="peek-hint">回桌后长按「${e}」速览，松手即藏。</small>
  </div>`}function _S(e,t,i){let r=e.room.game.seats.find(s=>s.id===e.me),n=!!e.privateView.actions.lock;return`<div class="file-row">${[...t].map((s,o)=>{let l=e.privateView.files[Number(s)],c=r.face[Number(s)],h=ba(l,o,c);return n?te("sortFile",h,i===o?"lifting":"",!1,`aria-label="交换 ${Nr[o]} ${ya[l]}" data-i="${o}" aria-pressed="${i===o}"`):h}).join("")}</div>
    ${n?"<small>"+(i==null?"可点两张牌互换位置，确认后锁定。":"再点一张牌，与 "+Nr[i]+" 交换。")+"</small>":""}`}function Qi(e,t,i="012",r=null){let{room:n,privateView:a}=e,s=n.settings.gameType,o=n.game;if(!t)return xS(Vc(s),s);let l=n.players.findIndex(u=>u.id===e.me);if(s==="undercover")return`<div class="sheet secret faceup undercover word-card">
    <div class="code-window">
      <span class="confidential">${se("lock",14)}仅你可见</span>
      <span class="code-label">你的暗号</span>
      <h2 id="dialog-title" class="code-word">${Te(a.word)}</h2>
      <span class="code-rule" aria-hidden="true"></span>
    </div>
    <div class="role-copy"><p>描述一个特征，别直接说出暗号。</p><small>你也可能是卧底。</small></div>
    ${te("close",se("lock",18)+"收起，回到桌面","primary")}
  </div>`;let c=s==="avalon",h=s==="cipher",f=a.role,d=c?a.alignment+"阵营":yi[a.alignment]+"阵营",x="";c?x=`<p class="calling">${Te(a.summary)}</p><div class="knowledge">
      <b>${Te(a.knowledgeTitle)}</b>
      ${a.knowledgePlayers.length?`<div class="knows">${a.knowledgePlayers.map(u=>`<span><em>${u.seatNumber}</em> ${Te(u.nickname)}</span>`).join("")}</div>`:""}
      <small>${Te(a.caveat)}</small></div>`:x=`<p>${gS[a.roleKey]||""}</p>${_S(e,i,r)}
      ${a.hand.length?`<div class="gear-line">${Bc(a.hand[0].id,"icon")}<span><b>${Te(a.hand[0].title)}</b> · ${Te(a.hand[0].effect)}</span></div>`:""}`;let v=a.canAssassinate&&n.settings.earlyAssassin&&["select","speech","vote"].includes(o.phase),g=h&&a.actions.lock,m=c?a.alignment==="邪恶":h&&a.alignment==="crooked";return`<div class="sheet secret faceup ${s} ${m?"enemy":""}">
    <div class="role-window">
      ${cf(s,a,l)}
      <div class="role-overlay" aria-hidden="true"></div><span class="foil"></span>${Fd()}
      <span class="confidential" title="离开窗口或 30 秒无操作时自动收起">${se("lock",14)}仅你可见</span>
      <div class="role-live"><span class="affiliation">${d}</span><h2 id="dialog-title">${Te(f)}</h2></div>
    </div>
    <div class="role-copy">${x}</div>
    ${te(g?"lock":"close",se("lock",18)+(g?"确认底牌，入场":"收起，回到桌面"),"primary")}
    ${v?te("early","提前刺杀","danger"):""}
  </div>`}function cf(e,t,i){let r=cd(e,t,i),n=Ls(e,t,i);return r?`${e==="avalon"?n:`<div class="print">${n}</div>`}
    <div class="figure-display">${Mi(r,"spin",-.32)}</div>
    <div class="face-controls">
      ${te("togglePrint",se("photo",15)+"<span>原画</span>","print-toggle",!1,'aria-label="查看原画" aria-pressed="false"')}</div>`:n}function zg(e,t,i,r){let n=e==="undercover"?ci(r).model:cd(e,t,i);return`<span class="final-portrait ${e}">${n?Mi(n,"token",-.19):Ls(e,t,i)}</span>`}var Gc={inspect:"调查",draw:"领装备",take:"拿枪牌",aim:"确认指向",fire:"开枪",showFile:"公开底牌",gear:"使用装备",withdraw:"撤回开枪",pass:"不干预",vouch:"替人担保",keep:"保留装备"},$c=(e,t)=>Te(e.room.players.find(i=>i.id===t)?.nickname||"桌友"),Fr=(e,t)=>e.room.players.findIndex(i=>i.id===t)+1,Bn=(e,t)=>Fr(e,t)+" 号 · "+$c(e,t),pn=(e,t,i="secondary",r="")=>{let n={inspect:"lens",draw:"chest",take:"mark",fire:"mark",vouch:"witness"}[e];return te("move",(n?Mi(n,"icon"):r?se(r,17):"")+(t||Gc[e]),i,!1,'data-command="'+e+'"')},Bi=(e,t,i="",r="")=>({title:e,detail:t,buttons:i,type:r}),Og=e=>`<div class="ack">${se("check",16)}${e}</div>`,yS=e=>Math.max(0,Math.ceil((e.until-Date.now())/1e3)),SA=Object.fromEntries(Ss.map(e=>[e.id,e.title]));function bS(e,t,i){if(i.actions.gear)return"使用装备";let r=i.hand[0]?.id;if(r==="coffee"){if(e.nextId)return"已有下一位行动者";if(t===e.actorId)return"等其他人行动时使用"}return r==="taser"?e.actorId!==t?"限自己的行动阶段":e.seats.find(n=>n.id===t)?.markId?"已有枪牌，不能接手":"暂无可接手的枪牌":r==="bag"&&e.phase==="turn"?"需要两位其他在场玩家和一件装备":"暂无合适时机或目标"}function Hg(e,t){let i=t?.actions||{};return{notes:!!t?.notes?.length,gear:!!t?.hand?.length&&!i.keep&&!(e?.duel&&i.gear)&&!i.lock,file:!i.lock}}function Bg(e,t){let{room:i,privateView:r,me:n}=e,a=i.game,s=r.actions,o=t.mode&&s[t.mode];if(!r.alive)return Bi("你已出局","留在桌边旁观，阵营获胜时你也能赢。");if(t.mode!=="fire"&&o&&o.some(d=>d.targetId)){let d={bag:"先点装备持有人，再选接收人。",taser:"先选一位持枪牌的玩家，再选新指向。",serum:"点选一人，由该玩家自行选牌公开。",polygraph:"选一位互查对象。结果只记入双方的私人笔记。"},x={inspect:"点选一名玩家，再私下查看一张暗牌。",take:o.some(v=>v.own!=null)?"点选一名玩家，再选自己的底牌公开。":"底牌已全部公开，点选一名玩家。",aim:"点选新目标，确认前保持原指向。",gear:d[r.hand[0]?.id]||r.hand[0]?.effect};return Bi(t.mode==="gear"?r.hand[0].title:t.mode==="take"?"枪牌要指向谁？":t.mode==="aim"?"改指哪一位？":Gc[t.mode]+" · 点选玩家",x[t.mode],te("cancelMove","取消选择","secondary"),"select-agent")}if(a.phase==="brief")return s.lock?Bi("确认你的秘密身份","每人三张底牌，只有你能看到自己的完整档案。",te("private","查看档案","primary")):Bi("等待其他人入场","你的档案已收起。",Og("已就绪"));let l=a.seats.find(d=>d.id===n);if(a.phase==="duel"){let d=a.duel,x=Fr(e,d.from),v=Fr(e,d.to),g=d.to===n?x+" 号向你开枪":d.from===n?"你"+Mo(v):tc(x,v);if(s.withdraw)return Bi(g,"结算前可撤回，枪牌会归还公池。",pn("withdraw",null,"secondary"));if(!s.pass)return Bi(g,"等待其他人表态或倒计时结束。",Og("已表态"));let m=s.gear?te("equipment","用装备","primary"):"",u=s.vouch?"亮一张暗牌可以救下对方。每人仅能担保一次。":s.gear?"可先用「"+r.hand[0].title+"」，表态后不能再用。":"倒计时结束自动结算。全员表态可提前结算。";return Bi(g,u,pn("pass",null,"secondary")+m+(s.vouch?pn("vouch",null,"primary"):""))}if(a.phase==="disclose")return s.showFile?Bi("吐真剂 · 轮到你亮牌","自行选择一张暗牌，确认后全桌可见。",pn("showFile","选择公开的牌","primary","eye")):Bi("等待"+Bn(e,a.keeperId)+"亮牌","选牌公开后，继续当前回合。");if(a.phase==="keep")return s.keep?Bi("两件装备只留一件","选好之前，其他行动暂时暂停。",te("equipment","选择保留","primary")):Bi("等待"+$c(e,a.keeperId)+"挑选装备","每人只能保留一件。");if(a.phase==="aim")return s.aim?Bi("要更换指向吗？","当前指向 "+Bn(e,l.markId),pn("aim","更换目标")+te("sameAim","保持指向","primary")):Bi("等待"+$c(e,a.actorId)+"确认指向","确认后轮到下一位。");if(a.actorId!==n)return Bi(Bn(e,a.actorId)+" 行动中",l.markId?"你正指向 "+Fr(e,l.markId)+" 号。":s.gear?"现在可以使用「"+r.hand[0].title+"」。":"");let c=(s.inspect?pn("inspect",null,"primary"):"")+(s.draw?pn("draw"):"")+(s.take?pn("take"):"")+(s.fire?pn("fire",Mo(Fr(e,l.markId)),"danger"):""),h=da(a,n).filter(d=>d.incoming),f=a.borrowed?"已用电击器，本回合不能开枪。":h.length?h.map(d=>d.from).join("、")+" 号正指向你。":l.markId?"你正指向 "+Fr(e,l.markId)+" 号，调查或领装备后可以改指。":a.supply?s.inspect?"调查结果仅你可见。":"":"枪牌已领完。";return Bi("轮到你行动",f,c)}function Vg(e,t){if(e.phase==="duel"){let i=e.duel;return`<span>${i.passed.length} / ${e.seats.filter(r=>!r.out).length-1} 已表态</span><strong class="versus">${tc(Fr(t,i.from),Fr(t,i.to))}</strong>
      <span class="timer" data-until="${i.until}">${t.privateView?.remainingMs==null?yS(i):Math.ceil(t.privateView.remainingMs/1e3)} 秒</span>`}return e.phase==="brief"?`<span>档案确认</span><strong>${e.seats.filter(i=>i.locked).length} / ${e.seats.length}</strong><span>等待入场</span>`:`<span>${e.direction===1?"顺时针":"逆时针"} · 枪牌</span>
    <div class="pool">${Array.from({length:e.capacity},(i,r)=>`<i class="${r<e.supply?"available":""}">${se("focus",17)}</i>`).join("")}</div>
    <span aria-label="公池剩余 ${e.supply} 枚，共 ${e.capacity} 枚">${e.supply} / ${e.capacity}</span>`}function Gg(e,t,i){let r=t.seats.find(c=>c.id===e.id);if(r.out)return{out:!0,tag:"出局"};let n=(t.keeperId||t.actorId)===e.id,a=t.phase==="brief"?r.locked?"已就绪":"":t.duel?.to===e.id?"开枪目标":n?t.phase==="keep"?"选装备":t.phase==="disclose"?"选明牌":"行动中":t.nextId===e.id?"下一位":r.wounded?"受伤":"",s=da(t,i.me),o=s.find(c=>c.from===Fr(i,e.id)),l=s.filter(c=>c.to===Fr(i,e.id));return{active:n,tag:a,mark:o?.to||0,incoming:l.map(c=>c.from),wounded:r.wounded,threatened:t.duel?.to===e.id}}function $g(e,t){let i=e.seats.find(n=>n.id===t),r={chief:"探",boss:"主",loyal:"忠",crooked:"变"};return`<span class="strips" aria-label="公开底牌">${i.face.map((n,a)=>`<i class="${n||""}" title="${Nr[a]} ${ya[n]||"未公开"}">${r[n]||Nr[a]}</i>`).join("")}</span>`}function Wg(e,t){let i=da(e,t);if(!i.length)return"";let r=i.map((n,a)=>`<span class="route-pair${a===0?" focus-route":""}${n.live?" showdown":e.duel?"":n.mine?" own":n.incoming?" incoming":""}" aria-label="${n.label}">${n.live?"<strong>开枪</strong>":""}<b>${n.from}</b><i>→</i><b>${n.to}</b></span>`).join("");return`<div class="marker-ledger" role="group" aria-label="枪牌指向">${e.duel?"":"<strong>枪牌指向</strong>"}${r}</div>`}var MS=(e,t)=>e.privateView.actions[t]||[],uf=(e,t,i,r,n,a=!1)=>te(e,r,"slot-option"+(n?" chosen":""),a,`data-key="${t}" data-i="${i}" aria-pressed="${n}"`),SS=(e,t,i)=>`<p class="pick-title">${t[0]?.item==="veil"?"选一张自己的普通明牌":"选一张自己的暗牌"}</p><div class="file-row">${e.privateView.files.map((r,n)=>uf("pickFile","own",n,ba(r,n,!!e.room.game.seats.find(a=>a.id===e.me).face[n]),i===n,!t.some(a=>a.own===n))).join("")}</div>`,wS={showFile:"吐真剂生效，请选择一张自己的暗牌公开。",inspect:"查验结果仅你可见，自动存进私人笔记。",draw:"如手中已有装备，抽完后必须二选一。",take:"拿枪牌后先瞄准，下次轮到你才能开枪。",fire:"其他人最多有 24 秒用装备或表态。结算前可以撤回。",vouch:"消耗本局唯一的担保机会，阻止本次开枪。",aim:"确认后本回合结束。",withdraw:"撤回后交回枪牌，本回合结束。"};function Wc(e,t){let{mode:i,player:r,slot:n,own:a}=t,s=i==="gear",o=MS(e,i).filter(E=>!E.targetId||E.targetId===r),l=e.room.players[t.recipient]?.id,c=o.find(E=>(E.slot==null||E.slot===n)&&(E.own==null||E.own===a)&&(!E.recipientId||E.recipientId===l)),h=e.room.players.flatMap((E,T)=>o.some(w=>w.recipientId===E.id)?[{i:T,n:T+1,name:E.nickname}]:[]),f=o[0]?.item==="taser"?"接手后指向谁？":"转交给谁？",d=h.length?`<p class="pick-title">${f}</p>
    <div class="recipient-row">${h.map(E=>uf("pickFile","recipient",E.i,"<b>"+E.n+"</b> <span>"+Te(E.name)+"</span>",t.recipient===E.i)).join("")}</div>`:"",x=r&&e.room.game.seats.find(E=>E.id===r),v=o.some(E=>E.own!=null),g=o.some(E=>E.slot!=null),m=v&&["vouch","draw","take","showFile"].includes(i),u=p0(e.room.game,e.me,i,r),_=u?`<div class="proposed-target"><small>${u.caption} · 确认后生效</small><strong>${u.from} 号　→　${u.to} 号</strong><span>${$c(e,r)}</span></div>`:x?`<div class="suspect-line">${bi(e.room.players.find(E=>E.id===r).avatar)}<span>${Bn(e,r)}</span></div>`:"",p=s?e.privateView.hand[0].effect:wS[i]||"",y=s?e.privateView.hand[0].title:Gc[i],M=g?`<p class="pick-title">点选对方一张暗牌</p>
    <div class="file-row">${x.face.map((E,T)=>{let w=e.privateView.notes.find(A=>A.targetId===r&&A.slot===T),C=w?w.value:E,R=`<span class="file-chip ${C||"unknown"}"><b>${Nr[T]}</b><span>${ya[C]||"未查验"}</span>
        <small>${E?"公开":w?"你查过":"暗牌"}</small></span>`;return uf("pickFile","slot",T,R,T===n,!o.some(A=>A.slot===T))}).join("")}</div>`:"",b=m?"确认后全桌将看见"+(a==null?"你选的底牌":" "+Nr[a]+"「"+ya[e.privateView.files[a]]+"」")+"。":"";return{html:`<div class="sheet action-sheet cipher">
    <div class="minor-heading">${se("lock",15)} 仅你可见</div>
    <h2 id="dialog-title">${y}</h2>${s&&!g&&!v&&!h.length?'<div class="confirm-gear">'+Bc(e.privateView.hand[0].id)+"</div>":""}<p>${p}</p>${_}${d}${M}
    ${v?SS(e,o,a):""}
    ${b?`<p class="alert-cost">${se("eye",17)} <span data-cost>${b}</span></p>`:""}
    ${te("commit",u?u.confirm:"确认"+(s?"使用":Gc[i]),i==="fire"?"danger":"primary",!c)}
    ${te("cancelMove","取消","secondary")}</div>`,ready:c,plan:u,message:b,recipients:h,routeTitle:f}}function Do(e,t=!1){let i=e.privateView,r=!!i.actions.keep,n=r?"二选一，未保留的装备放回牌库底。":"装备不占一次常规行动。用完即交回牌库。";return`<div class="sheet gear-sheet cipher">
    <div class="minor-heading">${se("case",16)} 仅你可见</div>
    <h2 id="dialog-title">${r?"选择保留一件":"我的装备"}</h2>
    <p>${i.hand.length?n:"手中没有装备。轮到你时，可以选择领装备。"}</p>
    <div class="kit-list ${r?"two":""}">${i.hand.map((a,s)=>`<div class="${t&&s===i.hand.length-1?"just-drawn":""}">
      ${r?`<span class="kit-label">${s?e.room.game.received?"新收到":"新抽到":"原有"}</span>`:""}
      ${Bc(a.id)}<h3>${Te(a.title)}</h3><small>${Te(a.when)}</small><p>${Te(a.effect)}</p>
      ${r?te("keep","保留"+a.title,"primary",!1,`data-id="${a.id}"`):te("move",bS(e.room.game,e.me,i),"primary",!i.actions.gear,'data-command="gear"')}
    </div>`).join("")}</div></div>`}function jg(e,t){let r=(e.room.game.seats.find(a=>a.id===t)?.face||[]).map((a,s)=>a||e.privateView.notes.find(o=>o.targetId===t&&o.slot===s)?.value),n=ic(r);return n==="blocked"?"三张已核对 · 确认黑警阵营":n==="clear"?"三张已核对 · 未发现黑警":"线索不足，暂不能确认阵营"}function jc(e){return`<div class="sheet cipher"><div class="minor-heading">${se("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">查验笔记</h2>
    <p>只保留仍有效的线索。换牌、改签、重排或公开后，旧线索会移除。</p>
    ${e.privateView.notes.map((t,i,r)=>`<div class="record note-row"><div><b>${Bn(e,t.targetId)}</b>
      ${r.findIndex(n=>n.targetId===t.targetId)===i?"<small>"+jg(e,t.targetId)+"</small>":""}
      <small>第 ${t.turn} 回合 · ${Nr[t.slot]} 位</small></div>
      <strong class="label-${t.value}">${ya[t.value]}</strong></div>`).join("")||"<p>还没有线索。选「调查」后，点一位玩家。</p>"}
    ${te("close","收好笔记","secondary")}</div>`}function qg(e,t){return`<div class="sheet cipher find"><div class="minor-heading">${se("lock",16)} 已记入私人笔记</div>
    <h2 id="dialog-title">查验结果</h2><p>${Bn(e,t.targetId)} 的 ${Nr[t.slot]} 位</p>
    <div class="evidence-card slot-${t.slot}">${ba(t.value,t.slot)}<i class="scan-line" aria-hidden="true"></i></div>
    <p>${jg(e,t.targetId)}。请勿展示屏幕。</p>
    ${te("close","收起情报","primary")}</div>`}function Xg(e,t){let i=e.room.game,r=i.seats.find(a=>a.id===t),n=e.privateView.actions.inspect?.some(a=>a.targetId===t);return`<div class="sheet cipher">
    <div class="guest-object suspect">${Mi(ci(e.room.players.find(a=>a.id===t).avatar).model,"spin",-.29)}</div>
    <h2 id="dialog-title">${Bn(e,t)}</h2>
    <p>${r.out?"已出局":r.wounded?"首领受伤":"在场"}　·　${r.markId?"枪牌指向 "+Bn(e,i.duel?.from===r.id?i.duel.to:r.markId):"没有枪牌"}</p>
    <div class="file-row">${r.face.map((a,s)=>ba(a,s,!!a)).join("")}</div>
    ${r.vouched==null?"":"<p>"+(r.vouched?"已替人担保":"尚未担保")+" · "+(r.protected?"已被担保过":"未被担保")+"</p>"}
    ${n?te("checkSeat","调查该玩家","primary",!1,'data-id="'+t+'"'):te("close","回到桌边","secondary")}</div>`}function Zg(){return`<div class="sheet cipher">
    <div class="minor-heading">${se("lock",16)} 仅你可见</div>
    <h2 id="dialog-title">继续选择装备</h2>
    <p>你有两件装备待取舍。避开他人视线，再打开装备箱。</p>
    ${te("equipment",se("case",18)+"挑选装备","primary")}
  </div>`}var TS=(e,t)=>Te(e.players.find(i=>i.id===t)?.nickname||"桌友"),ES=(e,t)=>t.map(i=>Ci(e,i)).join("、"),er=(e,t,i="primary",r=!1)=>{let n={success:"sunstone",sabotage:"bloodstone",approve:"approve",reject:"reject",team:"quest",vote:"ballot"}[e];return te(e,(n?Mi(n,"icon"):"")+t,i,r)},ui=(e,t,i="",r="")=>({title:e,detail:t,buttons:i,type:r}),hf=e=>`<div class="ack">${se("check",17)} ${e}</div>`;function AS(e,t){let{room:i}=e,r=i.game,n=t.free?Ai.free:t.can?Ai.turn:Ci(i,r.currentSpeakerId)+" 发言",a=(t.finish?te("endTalk",se("people",16)+Ai.end,"secondary end-talk",!1,'title="结束全桌讨论，回到你的行动"'):"")+(t.can?er("speak",Ai.done):t.undo?er("undoSpeech",Ai.undo,"secondary"):"");return ui(n,t.detail,a,"discussion")}var CS=e=>er("target","确认刺杀","danger",!e),mn=e=>e.room.players.find(t=>t.id===e.me);function RS({room:e,privateView:t,me:i},r){let n=e.game,a=o=>Ci(e,o),s=r.players;if(r.early||n.phase==="assassination")return t.canAssassinate?ui("谁是梅林？",s[0]?"已选 "+a(s[0])+" · "+Ai.again:"点选一位玩家。猜错则好人立即获胜。",(r.early?er("cancelEarly","取消","secondary"):"")+CS(s.length),"target"):ui("刺客正在寻找梅林","等待刺杀结果，猜错则好人获胜。");switch(n.phase){case"select":return i===n.captainId?ui("选出 "+n.required+" 名远征队员",s.length?Ai.again:n.forceNext?"本次无需投票，发言后直接出发":"你是队长，也可以选自己。",er("team","确认队伍","primary",s.length!==n.required),"team"):ui("队长正在选人",a(n.captainId)+" 要选出 "+n.required+" 名队员");case"vote":{if(t.voted)return ui("等待其他人投票","已投票 "+n.voteSubmittedCount+" / "+e.players.length,hf(Ai.voted));let o=typeof r.approved=="boolean",l=(c,h)=>te(c?"approve":"reject",(r.approved===c?se("check",15):"")+h,"secondary ballot-option"+(r.approved===c?" marked":""),!1,'aria-pressed="'+(r.approved===c)+'"');return ui("同意这支队伍吗？",o?Ai.again:r.ballot==="retry"?Uc.retry:(e.settings.hiddenVote?"匿名投票":"结束后公开票型")+"，"+(Math.floor(e.players.length/2)+1)+" 票同意即通过。",l(!1,"反对")+l(!0,"同意")+te("submitVote",Ai.vote,"primary",!o),"team-ballot")}case"vote_result":return ui(n.lastVote.approved?"提名通过":"提名未通过",`${n.lastVote.approve} 票同意 · ${n.lastVote.reject} 票反对`,"","result");case"mission":{let o=n.threshold===2?"本轮需要两张失败牌才失败。":"一张失败牌即可使任务失败。";return n.selectedIds.includes(i)?ui(t.missionSubmitted?"任务执行中":"秘密选择任务牌",o+"不公开出牌人。",t.missionSubmitted?hf("已提交任务牌"):(t.canFailMission?er("sabotage","失败","danger"):"")+er("success","成功")):ui("等待任务队员","你不在队伍中。"+o)}case"mission_result":return ui(n.lastMission.success?"任务成功":"任务失败",`失败牌 ${n.lastMission.failCards} 张 · 已成功 ${n.successCount} 次`,"","result")}return ui("正在入席","等待开局")}function LS({room:e,privateView:t,me:i},r){let n=e.game;if(n.phase==="vote"){if(!t.alive)return ui("等待在场玩家投票","你已出局，本轮仅可旁观。");if(t.voted)return ui("等待其他人投票","已投票 "+n.voteSubmittedCount+" / "+n.aliveIds.length,hf(Ai.voted));let s=r.players[0];return ui(n.ballot>1?"平票重投":"投给谁？",s?"已选 "+Ci(e,s)+" · "+Ai.again:r.ballot==="retry"?Uc.retry:n.ballot>1?"只能投给 "+n.eligibleVoteIds.filter(o=>o!==i).map(o=>e.players.findIndex(l=>l.id===o)+1).sort((o,l)=>o-l).join("、")+" 号":"点选一名在场玩家，不能投给自己。",er("vote",n.ballot>1?Ai.revote:Ai.vote,"primary",!s),"vote")}let a=n.lastVote;return a.tied?ui("最高票并列",ES(e,a.tiedIds)+" 进入重投","","result"):{...ui(a.eliminatedAlignment==="undercover"?"抓到卧底":"未抓到卧底",TS(e,a.eliminatedId)+" 出局，继续下一轮。","","result"),finding:a.eliminatedAlignment==="undercover"?"caught":"miss"}}function IS(e,t,i){let{room:r,me:n}=e,a=r.game,s=!a,o=s?r.capacity:r.players.length,l=a&&r.settings.gameType==="cipher",c=Array.from({length:o},(h,f)=>{let[d,x]=sf(f,o,l),v=`style="left:${d}%;top:${x}%"`,g=r.players[f];if(!g)return te("invite",'<span class="seat-face">'+(f+1)+"</span>空位","seat vacant",!1,v+' aria-label="'+(f+1)+' 号空位，邀请朋友"');let m=l?Gg(g,a,e):null,u=g.id===n,_=m?.out||a?.aliveIds&&!a.aliveIds.includes(g.id),p=_&&!l?yi[a?.eliminated?.find($=>$.playerId===g.id)?.alignment]:"",y=g.id===a?.currentSpeakerId,M=g.id===a?.captainId&&a.phase!=="assassination",b=["vote","team","target"].includes(i.type),S=b&&t.players.includes(g.id),E=l&&t.mode&&e.privateView.actions[t.mode]?.some($=>$.targetId===g.id),T=a?.selectedIds?.includes(g.id)&&a.phase!=="select"&&!t.early&&a.phase!=="assassination",w=a?.phase==="vote"&&a.ballot>1&&a.eligibleVoteIds?.includes(g.id),C=i.type==="team"&&!S&&t.players.length>=a.required,R=l?!t.mode||E:i.type==="team"||i.type==="vote"&&!u&&a.eligibleVoteIds.includes(g.id)||i.type==="target"&&!u,A=l?m.tag:s?g.isHost?"房主":g.ready?"已准备":"未准备":_?p||"已出局":M?"队长":y?"发言中":w?"候选":"",L=!s&&!l&&!b&&!R,I=l?(m.mark?" · 指向"+m.mark+"号":"")+(m.incoming?.length?" · 被"+m.incoming.join("、")+"号指向":""):"",P=f+1+"号 "+Te(g.nickname)+I+(u?"（我）":"")+(A?" · "+A:"")+(p?" · 已出局":"")+(T?" · 队员":""),F=s&&mn(e).isHost&&g.bot,k='<i data-piece="'+ci(g.avatar).model+'"></i>',O=`<span class="seat-status">
        ${A?`<span class="seat-tag">${A}</span>`:""}
        ${S||T?'<span class="seat-mark" aria-hidden="true">'+se(S?"check":"people",14)+"</span>":""}
        ${m?.wounded&&A!=="受伤"?'<span class="wound" aria-label="受伤">伤</span>':""}
        ${F?'<span class="remove-mark">'+se("close",14)+"</span>":""}
      </span>
      <span class="seat-face">${k}</span>
      ${l?$g(a,g.id):""}
      <span class="seat-caption"><span class="seat-number" aria-hidden="true">${f+1}</span><b>${Te(g.nickname)}</b>${u?"<em>我</em>":""}</span>`,V=`seat ${m?.mark?"holder":""} ${R&&b?"selectable":""} ${m?.active?"acting":""} ${m?.incoming?.length?"has-incoming":""} ${m?.threatened?"threatened":""} ${E?"eligible":""} ${S||T?"picked":""} ${_?"out":""} ${y?"speaking":""} ${u?"mine":""} ${w?"candidate":""}`;return R||F||L?te(F?"removeBot":L?"guestInfo":"seat",O,V,C,v+` data-id="${g.id}"${b?' aria-pressed="'+S+'"':""} aria-label="${F?"移除":L?"查看棋子 ":l&&!t.mode?"查看":S?"取消选择":C?"队员已选满，":"选择"}${P}"`):`<div class="${V}" ${v} title="${P}${g.bot?" · 虚拟桌友":""}">${O}</div>`});return`<div class="scene-keys" data-board="${r.settings.gameType}" aria-label="玩家座位">${c.join("")}</div>`}function PS(e){let{room:t}=e,i=mn(e),n=(t.settings.undercoverCount===2?7:Tt[t.settings.gameType].min)-t.players.length,a=t.players.filter(s=>!s.ready).length;return i.isHost?ui(n>0?"还差 "+n+" 人可以开局":a?"还差 "+a+" 人准备":"全员就绪",t.settings.undercoverCount===2&&n>0?"双卧底至少需要 7 人。可以添加虚拟桌友。":t.players.some(s=>s.bot)?"点带 × 的名牌移除虚拟桌友。":t.players.length<t.capacity?"分享房间号，或添加虚拟桌友。":"",(t.players.length<t.capacity?er("addBot",se("plus",17)+"虚拟桌友","secondary"):"")+er("start","开始对局","primary",n>0||!!a)):ui("等待房主开局",i.ready?"已准备。":"准备好后请点「准备」。",er("ready",i.ready?"取消准备":"准备",i.ready?"secondary":"primary"))}function Uo(e,t){if(e.room.status==="waiting")return PS(e);if(e.room.game?.phase==="vote"&&!e.privateView?.voted&&["sending","checking"].includes(t.ballot)){let r=e.room.game;return ui(Uc[t.ballot],"已投票 "+r.voteSubmittedCount+" / "+(r.aliveIds?.length||e.room.players.length),"","submitting")}let i=Rs(e);return i?AS(e,i):{avalon:RS,undercover:LS,cipher:Bg}[e.room.settings.gameType](e,t)}function Yg(e,t,i=null){if(i)return`<section class="stage final-moment">
    ${af(e.room.game)}<div class="board-inner"></div>
    <div class="directive reveal"><div class="instruction" aria-live="polite"><h2 class="finding ${i.finding}">${i.title}</h2>
    <p>${Te(i.detail)} · ${qc(e).winner}</p></div>
    <div class="actions">${te("results",i.label,"primary")}</div></div>
  </section>`;if(e.room.status==="settled")return NS(e);let{room:r}=e,n=r.game,a=r.settings.gameType,s=!n,o=Uo(e,t),l=`<div class="invite"><small>${a==="cipher"?"房间号":r.settings.speechMode==="free"?"自由发言":r.settings.speechMode==="ordered"?"依次发言":"房间号"}</small>${te("copy",e.code+se("copy",18),"room-code",!1,'aria-label="复制房间号 '+e.code+'"')}${r.players.length<r.capacity?te("invite","邀请","invite-friends"):""}</div>`,c=r.players.find(x=>x.disconnected&&!x.bot&&x.id!==e.me&&(mn(e).isHost||x.isHost)),h=c?te("replacePrompt",Te(c.nickname)+" 已离线 · "+(s?"移出座位":"交给虚拟桌友")+se("right",14),"absent",!1,'data-id="'+c.id+'"'):"",f=a==="cipher"&&n?.events?.at(-1),d=a==="cipher"&&n?Wg(n,e.me):"";return`<section class="stage ${n?"":"waiting"} ${n?.phase==="duel"?"showdown":""} ${o.buttons&&!o.buttons.startsWith("<div")?"new-turn":""}">
    ${h}
    ${n?af(n):l}${n?.duel?'<div class="scene-clock">'+Vg(n,e)+"</div>":""}${n?.duel?'<div class="deadline-line" aria-hidden="true"></div>':""}
    <div class="board-inner">${IS(e,t,o)}</div>
    ${d||(f?`<button class="radio-log" data-act="log">${se("history",15)} <span>${Te(f.text)}</span> ${se("right",14)}</button>`:"")}
    <div class="directive ${o.type==="result"?"reveal":""}">
      <div class="instruction" aria-live="polite"><h2${o.finding?' class="finding '+o.finding+'"':""}>${o.title}</h2>${t.early?"":kg(r,o.type==="team"?t.players:null)}<p>${o.detail}</p></div>
      <div class="actions">${o.buttons||'<div class="pending"><i></i><i></i><i></i></div>'}</div>
    </div>
  </section>`}function Kg(e,t){let i=e.room.settings.gameType,r=Tt[i],n=(a,s,o)=>te(a,se(s,18)+"<span>"+o+"</span>","tool labeled",!1,'aria-label="'+o+'" title="'+o+'"');return`<div class="parlor scene-room ${i}">
    <div class="world-stage" aria-hidden="true"></div>
    <header class="table-bar"><div>${xa("exit","back","离开房间")}<h1>${r.name}</h1>
      <span class="table-id">${te("copy",se("ticket",17)+e.code,"inline",!1,'title="复制房间号"')}</span></div>
      <nav>${te("camera",se("cube",18),"tool scene-camera",!1,'aria-label="固定视角" title="固定视角" aria-pressed="false"')}${Ic(t)}${i==="cipher"&&e.room.status==="playing"?n("notes","dossier","查验笔记"):""}${n("rules","book","玩法说明")}${n("log","history","本局记录")}${te("discussion",se("chat"),"tool mobile-chat",!1,'aria-label="查看聊天"')}</nav>
    </header>
    <main class="table-layout">
      <div class="play-surface"><div class="scenery" aria-hidden="true"></div><div id="game-area"></div></div>
      <aside class="sidebar">
        <div id="personal"></div>
        <button class="chat-shade" data-act="dismiss-chat" tabindex="-1" aria-label="回到牌桌"></button>
        <section class="conversation" aria-label="同桌聊天" tabindex="-1"><header><strong>${se("chat",18)} 同桌聊天</strong><small id="roster"></small>${xa("dismiss-chat","close","收起聊天")}</header>
          <button class="chat-context" type="button" data-act="dismiss-chat" hidden></button>
          <div id="messages" tabindex="0" role="log" aria-label="桌友消息"></div>
          <form id="talk"><input name="message" maxlength="100" placeholder="说点什么…" autocomplete="off" aria-label="聊天消息">
          <button aria-label="发送消息">${se("send",18)}</button></form>
        </section>
        <button class="chat-preview" data-act="discussion"></button>
      </aside>
    </main>
  </div>`}function DS(e,t){let i=e.room.players.find(r=>r.id===t.playerId);return i?`<div class="message">${bi(i.avatar)}<div><small><em>${e.room.players.indexOf(i)+1}</em> ${Te(i.nickname)}${i.id===e.me?" · 我":i.bot?" · 虚拟桌友":""}</small><p>${Te(t.text)}</p></div></div>`:""}function Jg(e,t,i,r){let{messages:n,room:{players:a}}=e,s=n.at(-1),o=s?.id||0,l=s?a.map(x=>x.id+(x.bot?"*":"")).join("/"):"";if(t.lastMessage===o&&t.roster===l)return;let c=o>(t.lastMessage||0),h=t.scrollHeight-t.scrollTop-t.clientHeight<65,f=t.scrollTop;t.innerHTML=s?n.map(x=>DS(e,x)).join(""):'<div class="silence">'+se("chat",30)+"<p>这里还很安静</p><small>消息仅本桌可见。</small></div>",t.scrollTop=h||c&&s.playerId===e.me?t.scrollHeight:f;let d=a.find(x=>x.id===s?.playerId);i.innerHTML=se("chat",17)+"<span>"+(d?a.indexOf(d)+1+" 号 "+Te(d.nickname)+"　"+Te(s.text):"同桌聊天")+"</span>"+se("right",16),t.lastMessage!==o&&i.classList.toggle("unread",c&&s.playerId!==e.me&&!r),t.lastMessage=o,t.roster=l}function qc(e){let t=e.room.game,i=t.gameType==="avalon"?t.missionResults.map(r=>r.success?"win":"loss"):[];return{winner:yi[t.winner]+"胜利",trace:i,score:t.gameType==="avalon"?`任务 ${t.successCount} 成 ${t.failCount} 败`:t.gameType==="cipher"?`共 ${t.turn} 回合`:`共 ${t.round} 轮`}}function US(e){return e.wordReveal?(e.lastVote?.eliminatedAlignment==="undercover"?"抓到卧底 · ":e.lastVote?.eliminatedAlignment==="civilian"?"未抓到卧底 · ":"")+"平民词「"+e.wordReveal.civilianWord+"」　卧底词「"+e.wordReveal.undercoverWord+"」":e.gameType!=="avalon"?e.winReason:e.failCount>=3?"三次远征失败，邪恶阵营获胜。":e.assassinationEarly?e.winner==="evil"?"刺客提前认出梅林，邪恶阵营获胜。":"刺客提前出手猜错了人，好人阵营获胜。":e.successCount>=3?e.winner==="evil"?"三次远征成功，刺客最终认出梅林，邪恶阵营翻盘。":"三次远征成功，刺客没能认出梅林。":e.winReason}function kS(e){if(!mn(e).isHost)return"<small>等待房主开始下一局</small>";let t=e.room.players.length,i=e.room.settings.gameType,r=Object.entries(Tt).filter(([s])=>s!==i).map(([,s])=>s);if(r.some(s=>t>=s.min&&t<=s.max))return te("switch",se("shuffle",16)+"换个游戏","inline");let n=Math.min(...r.map(s=>s.min)),a=Math.max(...r.map(s=>s.max));return'<small class="switch-limit">'+(t<n?"其他游戏至少需要 "+n+" 人。":"其他游戏最多支持 "+a+" 人。")+"可返回大厅调整人数。</small>"}function NS(e){let t=e.room.game,{winner:i,score:r}=qc(e),n=t.roleReveals.find(o=>o.playerId===e.me),a=n?(n.alignment===t.winner?"你赢了":"本局落败")+" · "+(n.role||yi[n.alignment]):"",s=US(t);return`<section class="finish">
    <div class="laurels">
      <div class="verdict"><span class="genre">${r}</span><h2>${i}</h2><span class="personal">${Te(a)}</span></div>
    </div>
    <div class="epilogue"><p>${Te(s)}</p></div>
    ${zc(t)}
    <small class="cast-tip">${t.gameType==="undercover"?"点玩家":"点角色"}查看回顾 ${se("right",14)}</small>
    <div class="cast" data-total="${t.roleReveals.length}">${t.roleReveals.map((o,l)=>{let c=e.room.players.find(d=>d.id===o.playerId),h=o.alignment===t.winner?'<i class="medal" aria-label="获胜">'+se("crown",14)+"</i>":"",f=c.id===e.me?"我":Te(c.nickname);return te("curtain",zg(t.gameType,o,l,c.avatar)+h+"<b>"+f+"</b><small>"+Te(o.role||yi[o.alignment])+"</small>","cast-seat "+(o.alignment===t.winner?"won":"")+(c.id===e.me?" human":""),!1,`data-i="${l}" style="--rank:${l}" aria-label="查看${l+1}号 ${Te(c.nickname)} ${Te(o.role||yi[o.alignment])} ${h?"获胜 ":""}的个人回顾"`)}).join("")}</div>
    <div class="actions">${er("home","返回大厅","secondary")}${mn(e).isHost?er("rematch",se("replay",17)+"再来一局"):""}</div>
    ${kS(e)}
  </section>`}function Qg(e,t){let i=e.room.game,r=e.room.players.findIndex(o=>o.id===t);if(r<0||!i||e.room.status!=="playing")return"";let n=e.room.players[r],a=[];if(e.room.settings.gameType==="avalon")i.captainId===t&&a.push("本轮队长"),i.selectedIds?.includes(t)&&a.push("本轮队员");else if(i.currentSpeakerId===t&&a.push("发言中"),i.aliveIds&&!i.aliveIds.includes(t)){let o=i.eliminated?.find(l=>l.playerId===t);a.push(o?"第 "+o.round+" 轮出局 · "+yi[o.alignment]:"已出局")}a.length||a.push("在场");let s=e.messages.filter(o=>o.playerId===t).at(-1);return`<div class="sheet public-guest ${e.room.settings.gameType}">
    <div class="minor-heading">${se("people",15)} 公开棋子 · ${r+1} 号</div>
    <div class="guest-object">${Mi(ci(n.avatar).model,"spin",-.33)}</div>
    <h2 id="dialog-title">${Te(n.nickname)}</h2>
    <p>${a.join(" · ")}${n.bot?" · 虚拟桌友":""}</p>
    ${s?`<blockquote>“${Te(s.text)}”</blockquote>`:""}
    ${te("close","回到桌面","secondary")}</div>`}var ft,Is=!0,gn="lobby",Ma,e2=!1,i2={lobby:[293.66,440,587.33],avalon:[196,293.66,392,493.88,587.33],undercover:[220,329.63,440,523.25,659.26],cipher:[164.81,246.94,329.63,392,493.88]},t2={select:[1,2],open:[0,1,2],phase:[1,3],duel:[2,0,2,0],done:[0,1,2,3,4],send:[3],cancel:[2,0],crest:[1,3,4],dim:[1,0],rescue:[4,2,3]};function Vn(e,t,i,r,n,a="sine",s=.009){let o=ft.createOscillator(),l=ft.createGain();o.type=a,o.frequency.setValueAtTime(e,t),l.gain.setValueAtTime(1e-5,t),l.gain.exponentialRampToValueAtTime(r,t+s),l.gain.exponentialRampToValueAtTime(1e-5,t+i),o.connect(l).connect(n),o.start(t),o.stop(t+i+.05)}var Xc;function FS(e){if(!ft||!["open","select","duel","done","rescue","crest","dim"].includes(e))return;if(!Xc){Xc=ft.createBuffer(1,Math.ceil(ft.sampleRate*.32),ft.sampleRate);let o=Xc.getChannelData(0);for(let l=0;l<o.length;l++)o[l]=Math.random()*2-1}let t=e==="open",i=ft.createBufferSource(),r=ft.createBiquadFilter(),n=ft.createGain(),a=ft.currentTime;i.buffer=Xc,r.type="bandpass",r.Q.value=.84,r.frequency.setValueAtTime(t?730:1680,a),r.frequency.exponentialRampToValueAtTime(t?4200:320,a+(t?.14:.06)),n.gain.setValueAtTime(1e-4,a),n.gain.exponentialRampToValueAtTime(t?.035:.018,a+(t?.055:.006)),n.gain.exponentialRampToValueAtTime(1e-4,a+(t?.25:.115)),i.connect(r).connect(n).connect(ft.destination),i.start(a),i.stop(a+.31);let s=e==="dim"?.79:e==="duel"?.65:1;Vn(340*s,a+.025,.12,.014,ft.destination,"triangle",.002),Vn(207*s,a+.05,.16,.019,ft.destination,"sine",.002)}function df(){if(!Ma)return;let{bus:e,room:t,loop:i,clock:r}=Ma;Ma=null,clearInterval(r);let n=ft.currentTime;e.gain.cancelScheduledValues(n),e.gain.setTargetAtTime(1e-5,n,.055),t.stop(n+.24),i.stop(n+.24),setTimeout(()=>e.disconnect(),500)}function zS(){if(!ft||Is||document.hidden||Ma||gn==="lobby")return;let e=ft.createGain(),t=ft.currentTime;e.gain.setValueAtTime(1e-4,t),e.gain.linearRampToValueAtTime(.6,t+1),e.connect(ft.destination);let i=i2[gn],r=ft.createBuffer(1,2*ft.sampleRate,ft.sampleRate),n=r.getChannelData(0),a=0;for(let f=0;f<n.length;f++)a=.985*a+.015*(Math.random()*2-1),n[f]=(gn==="cipher"?a+.13*(Math.random()-.5):a)*.085;let s=ft.createBufferSource();s.buffer=r,s.loop=!0,s.connect(e),s.start();let o=ft.createOscillator(),l=ft.createGain();o.frequency.value=i[0]/2,l.gain.value=.011,o.connect(l).connect(e),o.start();let c=0;function h(){let f=ft.currentTime,d=i[[0,1,3,1,2,4][c++%6]];Vn(d,f,5,.013,e,"sine",1),Vn(d*1.5,f+.18,4,.008,e,"sine",.6),gn==="undercover"&&Vn(d*2,f+1.1,2.8,.009,e,"sine",.18)}h(),Ma={room:s,loop:o,bus:e,clock:setInterval(h,4800)}}function Zc(){if(!(Is||document.hidden))try{if(!ft&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)return;ft||=new AudioContext,ft.state==="suspended"&&ft.resume().catch(()=>{}),zS()}catch{}}function ff(e){Is=!e,e2||(e2=!0,document.addEventListener("visibilitychange",()=>{document.hidden?(df(),ft?.suspend().catch(()=>{})):ft&&Zc()}),document.addEventListener("pointerdown",()=>{(!ft||ft.state==="suspended")&&Zc()},{passive:!0})),Is&&(df(),ft?.suspend().catch(()=>{}))}function ko(e){gn!==e&&df(),gn=e,document.body.dataset.world=e,ft&&Zc()}function r2(){if(!ft||Is||document.hidden||gn!=="cipher"||!Ma)return;let e=ft.currentTime;for(let t of[48,63,81,104])Vn(t,e+Math.random()*.09,1.46,.043,Ma.bus,"sine",.09)}function Dt(e="select"){if(Is||document.hidden||(Zc(),!ft))return;let t=i2[gn],i=ft.currentTime;FS(e);for(let[r,n]of(t2[e]||t2.select).entries()){let a=t[n%t.length]*(e==="duel"?.5:1.4),s=i+r*(e==="done"?.105:.063);Vn(a,s,.58,.035,ft.destination,gn==="avalon"?"triangle":"sine"),Vn(a*2,s,.23,.006,ft.destination)}}function n2(e){let t=e.getContext("2d"),i=matchMedia("(prefers-reduced-motion: reduce)"),r=Mc(),n,a=[],s=0,o=0;function l(){e.width=innerWidth,e.height=innerHeight,n=Array.from({length:Math.min(80,Math.ceil(innerWidth/17))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,t:Math.random()*8,v:Math.random()+.3})),f()}function c(d){if(s=0,document.hidden||i.matches||(s=requestAnimationFrame(c),o&&d-o<(a.length?24:40)))return;let x=Math.min(o?(d-o)/1e3:.016,.12),v=r.advance(d);o=d,t.clearRect(0,0,innerWidth,innerHeight);let g=document.body.dataset.world,m=g==="cipher";t.fillStyle=g==="undercover"?"#93ffef":g==="avalon"?"#ffbb55":"#ffda87";for(let u of n){if(m){if(u.y+=x*200*u.v,u.y>innerHeight&&(u.y-=innerHeight),u.y>=.54*innerHeight)continue;t.globalAlpha=(.07+.05*u.v)*Mr(Math.min(u.y,.54*innerHeight-u.y),30),t.fillRect(u.x,u.y,.8,8*u.v);continue}u.y-=x*u.v*(g==="avalon"?15:8),u.x+=x*Math.sin(v*6e-4+u.t)*7,u.y<0&&(u.y+=innerHeight),t.globalAlpha=(.21+.18*Math.sin(u.t+v*.001*u.v))*Mr(Math.min(u.y,innerHeight-u.y),27),t.fillRect(u.x,u.y,1.3*u.v,(g==="avalon"?2.2:1.3)*u.v)}a=a.filter(u=>u.life>0);for(let u of a)u.x+=u.vx*x,u.y+=u.vy*x,u.vy+=250*x,u.life-=x,t.globalAlpha=Math.max(0,u.life),t.fillStyle=u.color,t.fillRect(u.x,u.y,u.r,u.r)}function h(){document.hidden||i.matches||s||(s=requestAnimationFrame(c))}function f(){cancelAnimationFrame(s),s=o=0,r.pause(),a=[],t.clearRect(0,0,innerWidth,innerHeight),h()}return document.addEventListener("pointerdown",h,{passive:!0}),document.addEventListener("keydown",h),window.addEventListener("focus",h),window.addEventListener("resize",l),document.addEventListener("visibilitychange",f),i.addEventListener?.("change",f),l(),(d,x,v=16)=>{if(!(document.hidden||i.matches)){h(),a.length>144&&(a=a.slice(-144));for(let g=0;g<v;g++){let m=Math.random()*2*Math.PI,u=(30+Math.random()*110)*(v>30?2:1);a.push({x:d,y:x,vx:Math.cos(m)*u,vy:Math.sin(m)*u-80,life:.5+Math.random()*.45,r:1+Math.random()*2.5,color:["#ffe7a6","#d7f4dc","#eba759"][g%3]})}}}}var pf=[["勒索信","Blackmail","换牌","选自己以外的两名在场玩家，各取一张底牌对调，保留原有的明暗状态。重新判断阵营，集齐两张首领牌者立即独赢。"],["咖啡","Coffee","顺序","在别人的回合使用。该回合结束后由你接手，再从你这里按当前方向继续。"],["除颤器","Defibrillator","救援","让已经出局的普通角色重返桌面。首领出局时对局已结束。"],["证物袋","Evidence Bag","转交","选一张别人手中的装备，交给另一位桌友，不能交给自己。超出上限时由接收人先弃到上限，不能先用一张来免弃。"],["闪光弹","Flashbang","洗牌","选一位玩家，由这位玩家混排自己的三张底牌并重新摆放。旧位置的查验笔记不再可靠。"],["警犬组","K-9 Unit","枪牌","让一个持有枪牌的席位交回该标记。"],["金属探测器","Metal Detector","调查","按顺序分别调查每个持有枪牌的席位，各查一张暗牌。"],["栽赃证据","Planted Evidence","变节","指定一人，也可以选自己。此人所有普通底牌的阵营反向解读，持续至终局，首领牌不变。"],["测谎仪","Polygraph","调查","你先逐张私查对方的全部暗牌，然后对方同样查看你的全部暗牌。"],["审查报告","Report Audit","公开","每个还有暗牌的玩家各自选一张公开。此牌见于第一、二版。"],["禁制令","Restraining Order","开枪","有人开枪时使用。持枪者必须改指另一名合法目标，并继续执行开枪行动。只剩两人时无法改指。"],["烟雾弹","Smoke Grenade","顺序","反转之后的轮转方向。"],["监控摄像机","Surveillance Camera","调查","有人完成调查时立即使用，公开刚被查过的那张底牌。"],["电击器","Taser","枪牌","限自己回合且没有枪牌时。把别人的枪牌移到自己面前，本回合不能开枪。"],["吐真剂","Truth Serum","公开","指定一位玩家，由那位玩家自己选一张暗牌公开。"],["窃听器","Wiretap","调查","选两名不同玩家，各自查验一张暗牌，结果只有你知道。"]],s2=[["逸马 · 2016 中文玩法","https://gameurlife.pixnet.net/blog/posts/10326772276"],["2Plus · 中文版配件","https://2plus.com.tw/product/q096-good-cop-bad-cop/"],["发行方 · 逐牌检索","https://pullthepingames.com/CardSearch?Game=GoodCopBadCop"],["设计者 · 版本差异","https://forum.boardgamearena.com/viewtopic.php?p=145544"]];function o2(e){return"https://pullthepingames.com/CardSearch/ComponentDetails?id=GoodCopBadCop_"+e.replace(/[^A-Za-z0-9]/g,"")}var mf={"Report Audit":"第三、四版基础套牌没有这张装备。","Surveillance Camera":"第四版变为持续回查。这里按早期版本，只公开这一次调查的牌。","Truth Serum":"第四版改为由出牌者挑选具体牌位。早期版由被指定的玩家选牌。"},OS=["勒索 交換 換牌","咖啡 順序 插隊","心臟除顫器 心脏除颤器 復活 复活","證物袋 移交 轉交","閃光彈 混洗","警犬 警犬隊 警犬組 收槍","金屬探測器 調查","栽贓證據 倒戈 變節","測謊儀 調查","審查報告 審核報告 公開","禁制令 轉向","煙霧彈 反轉 換方向","監視器 監控攝像機 监视器 監控鏡頭 攝影機 监控摄像头 調查 公開","電擊器 電擊槍 轉移","吐真劑 自白劑 自白剂 公開","竊聽器 調查"],a2=e=>e.normalize("NFKC").toLowerCase().replace(/[\s·-]/g,"");function l2(e){let t=a2(e);return pf.filter((i,r)=>a2([...i,OS[r]].join(" ")).includes(t))}function gf(e){return{turn:1,actor:0,direction:1,coffee:null,count:e,players:Array.from({length:e},(t,i)=>({name:i+1+" 号",status:"active",to:null,up:[!1,!1,!1]}))}}var Yc=e=>Math.ceil(e.count/2)-e.players.filter(t=>t.to!==null).length,tr=e=>e?.status!=="out";function u2(e,t,i,r){let n=JSON.parse(JSON.stringify(e)),a=n.players[i];if(!a)return e;let s=Number(r);switch(t){case"name":if(!String(r).trim())return e;a.name=Array.from(String(r).trim()).slice(0,10).join("");break;case"face":if(![0,1,2].includes(s))return e;a.up[s]=!a.up[s];break;case"to":if(s===-1)a.to=null;else if(tr(a)&&n.players[s]&&tr(n.players[s])&&s!==i&&(Yc(n)>0||a.to!==null))a.to=s;else return e;break;case"state":if(!["out","hurt","active"].includes(r))return e;a.status=r,tr(a)&&!tr(n.players[n.actor])&&(n.actor=i),tr(a)||(n.coffee===i&&(n.coffee=null),a.to=null,n.players.forEach(o=>{o.to===i&&(o.to=null)}),n.actor===i&&(n.actor=c2(n),n.coffee=null));break;case"reverse":n.direction*=-1;break;case"coffee":if(!tr(a)||i===n.actor)return e;n.coffee=n.coffee===i?null:i;break;case"give":if(!tr(a))return e;n.actor=i,n.coffee=null;break;case"next":n.actor=c2(n),n.coffee=null,n.turn++;break;default:return e}return n}function c2(e){if(e.coffee!=null&&tr(e.players[e.coffee]))return e.coffee;for(let t=1;t<=e.count;t++){let i=(e.actor+e.direction*t+e.count)%e.count;if(tr(e.players[i]))return i}return e.actor}function vf(e,t){let i=e.players[e.actor];return`<div class="parlor cipher manual">
    <header class="table-bar"><div>${xa("exitManual","back","返回开桌")}<h1>无间风云</h1><span class="physical-tag">实体桌</span></div>
      <nav>${te("library",se("book",17)+"装备速查","inline")}</nav></header>
    <main class="surface-cloth">
      <div class="manual-info"><strong>第 ${e.turn} 回合</strong><span>枪牌余 ${Yc(e)} / ${Math.ceil(e.count/2)}</span>
        ${te("pf-reverse",se("replay",16)+(e.direction===1?"顺时针":"逆时针"),"inline")}</div>
      <h2>${tr(i)?"轮到 "+Te(i.name):"等待调整座位"}</h2>
      <p>${e.coffee!=null?"咖啡 · 下一位 "+Te(e.players[e.coffee].name):"用实体牌发牌，点座位记录公开信息。"}</p>
      <div class="manual-cast">${e.players.map((r,n)=>te("pf-edit",`
        <span class="manual-avatar">${Mi("guest"+n,"seat",-.15,r.status==="out"?"quiet":e.actor===n?"signal":"idle")}${r.name===n+1+" 号"?"":"<i>"+(n+1)+"</i>"}</span><b>${Te(r.name)}</b><span class="strips">${r.up.map((a,s)=>`<i class="${a?"open":""}">${a?"明":"ABC"[s]}</i>`).join("")}</span>
        <small>${r.status==="out"?"出局":r.status==="hurt"?"受伤":"在场"}${r.to!==null?" · → "+(r.to+1)+" 号":""}</small>`,"manual-seat "+(n===e.actor?"current ":"")+(r.status==="out"?"out":""),!1,`data-i="${n}"`)).join("")}
      </div>
      <div class="actions">${te("pf-undo",se("back",16)+"撤销","secondary",!t)}
        ${te("pf-next","下一位"+se("arrow",17),"primary",!e.players.some(tr))}</div>
      ${te("pf-reset","重新摆桌","inline")}
    </main></div>`}function xf(e,t){let i=e.players[t];return`<div class="sheet cipher">
    <div class="minor-heading">实体桌 · ${t+1} 号位</div><h2 id="dialog-title">公开标记</h2>
    <form id="seat-name"><input class="field" name="nickname" value="${Te(i.name)}" maxlength="10" aria-label="席位称呼" required><button type="submit" class="secondary">改名</button></form>
    <p class="row-title">状态</p><div class="manual-row">${["在场","受伤","出局"].map((r,n)=>{let a=["active","hurt","out"][n];return te("pf-state",r,i.status===a?"chosen":"",!1,`data-value="${a}" aria-pressed="${i.status===a}"`)}).join("")}</div>
    <p class="row-title">已公开的底牌</p><div class="manual-row">${i.up.map((r,n)=>te("pf-face","ABC"[n]+(r?" · 明":" · 暗"),r?"chosen":"",!1,`data-value="${n}" aria-pressed="${r}"`)).join("")}</div>
    ${tr(i)?`<p class="row-title">枪牌指向 · 剩余 ${Yc(e)}</p><div class="manual-row">${e.players.map((r,n)=>n===t||!tr(r)?"":te("pf-to",Te(r.name),i.to===n?"chosen":"",i.to===null&&!Yc(e),`data-value="${n}" aria-pressed="${i.to===n}"`)).join("")}${i.to!=null?te("pf-to","归还","",!1,'data-value="-1"'):""}</div>
    ${e.actor!==t?te("pf-coffee",e.coffee===t?"取消咖啡标记":"咖啡 · 下回合接手","secondary"):""}
    ${te("pf-give","设为当前行动者","secondary",e.actor===t)}`:""}
    ${te("close","完成","primary")}</div>`}function h2(){return`<div class="sheet library cipher">
    <div class="minor-heading">Good Cop Bad Cop · 实体桌参考</div>
    <h2 id="dialog-title">装备速查</h2>
    <p>早期基础版 16 张，按手中卡面和人数标识使用。雾港联机也有 16 种，牌表和时机不同。</p>
    <div class="catalog-filter"><input id="find-item" class="field" type="search" placeholder="搜牌名、用途或效果" autocomplete="off" aria-label="搜索实体装备">
    <div class="lookup-meta"><span>点牌名看用法</span><output id="match-count" for="find-item">16 / 16</output></div></div>
    <div class="equipment-index">${pf.map(([e,t,i,r])=>`
      <details data-item="${Te(t)}"><summary><strong>${e}</strong><small>${t}</small><span>${i}</span>${se("down",15)}</summary>
        <p>${r}</p>
        ${mf[t]?'<p class="edition-note">'+mf[t]+"</p>":""}
        <a class="issuer" href="${o2(t)}" target="_blank" rel="noreferrer noopener">查阅发行方说明 ${se("right",14)}</a></details>`).join("")}
      <p class="no-hits" hidden>基础清单未找到匹配项，请核对版本或尝试英文名。</p>
    </div>
    <footer>资料来源 ${s2.map(([e,t])=>`<a href="${t}" target="_blank" rel="noreferrer noopener">${e}</a>`).join("")}</footer></div>`}function d2({canOpen:e,reveal:t,conceal:i,target:r=document,windowTarget:n=window}){let a=null,s=null,o=l=>{if(!a||l?.pointerId!=null&&a.pointer!==l.pointerId)return;let c=a;a=null,clearTimeout(c.delay),c.button.classList.remove("peeking"),c.open&&(s=c.button,i())};r.addEventListener("pointerdown",l=>{if(s=null,a){o();return}let c=l.target.closest("button.private-action");if(!c||!l.isPrimary||l.button!==0||c.disabled)return;let h=e();if(!h)return;let f={button:c,deal:h,pointer:l.pointerId,x:l.clientX,y:l.clientY,open:!1};a=f,c.classList.add("peeking"),f.delay=setTimeout(()=>{if(a!==f||!c.isConnected||e()!==h)return o();f.open=!0,t()},420)},!0),r.addEventListener("pointermove",l=>{a?.pointer===l.pointerId&&!a.open&&Math.hypot(l.clientX-a.x,l.clientY-a.y)>9&&o()},{capture:!0,passive:!0});for(let l of["pointerup","pointercancel"])r.addEventListener(l,o,!0);return r.addEventListener("visibilitychange",()=>{r.hidden&&o()}),n.addEventListener("pagehide",()=>o()),n.addEventListener("blur",()=>o()),r.documentElement.addEventListener("pointerleave",o),r.addEventListener("contextmenu",l=>{(a||l.target.closest("button.private-action"))&&l.preventDefault()}),r.addEventListener("click",l=>{s&&l.detail!==0&&(l.preventDefault(),l.stopImmediatePropagation()),s=null},!0),o}function f2({hide:e,hasDraft:t=()=>!1,timeout:i=3e4,target:r=document,win:n=window,channelFactory:a=s=>new BroadcastChannel(s)}){let s,o=!1,l=0,c=0,h=()=>{!o&&!t()||(f(),e())};function f(){o=!1,clearTimeout(l),l=0}function d(){clearTimeout(l),o&&(l=setTimeout(h,i))}function x(){if(r.hidden)return;let g=Date.now();if(!(g-c<280)){c=g;try{s?.postMessage("focus")}catch{}}}function v(){if(!s){try{s=a("roundtable-cover"),s.onmessage=g=>{g.data==="focus"&&h()}}catch{}x()}}return r.addEventListener("visibilitychange",()=>{r.hidden?h():x()}),r.addEventListener("pointerdown",()=>{d(),x()},{capture:!0,passive:!0}),r.addEventListener("keydown",()=>{d(),x()},!0),r.addEventListener("scroll",d,{capture:!0,passive:!0}),n.addEventListener("blur",h),n.addEventListener("focus",x),n.addEventListener("pagehide",()=>{h(),s?.close(),s=null}),n.addEventListener("pageshow",v),v(),{arm(){o||(o=!0,r.hidden?h():d())},disarm:f}}var HS=["任务卷轴","成功水晶","失败水晶","同意票","反对票","指向标记","装备箱","王冠","票箱","发言灯"],BS=["卷轴上的数字是这一轮需要的远征人数。","远征成功，桌上留下一枚青色水晶。","远征失败，桌上留下一枚红色水晶。","支持队长提出的队伍。同意票过半才通过。","不同意队伍时投出。票数平分也不会通过。","只记录公开指向。还没有提交的目标不会被别人看见。","雾港中每人保留一件装备。","终局揭晓胜负，点击任何角色可看个人回顾。","在卧底局中选出怀疑的对象，最高票并列则重投。","轮到你时，给出一句不直接说出词语的描述。"],Ps=[{label:"棋子",theme:"avalon",items:_r.map((e,t)=>["guest"+t,e,"棋子跟随头像，不透露你的身份。"])},{label:"王庭",theme:"avalon",items:Object.values(sr).map(e=>[e.key,e.name,e.goal])},{label:"面具",theme:"undercover",items:ha.map(([e],t)=>["mask"+t,e+"面具","三款游戏通用的玩家外观，与身份无关。"])},{label:"雾港",theme:"cipher",items:[["chief","探长","忠警首领。找出主谋，争取同伴信任。"],["boss","主谋","黑警首领。隐藏身份，找出探长。"],["officer","忠警","查出主谋，保护探长。"],["insider","黑警","保护主谋，让探长出局。"],["double","双面人","同时持有两张首领牌的玩家独自获胜。"]]},{label:"装备",theme:"cipher",items:Ss.map(({id:e,title:t,when:i,effect:r})=>[e,t,i+" · "+r])},{label:"任务",theme:"avalon",items:Io.map((e,t)=>[e,HS[t],BS[t]])}];function VS(e,t,i,r){let n=sr[i];if(n)return{caption:n.signature,art:`<div class="folio-painting">${of(n,r+"原画")}</div>
      <div class="binding">${lf(n)}</div>`};if(e===0||e===2||e===3){let a=e===0?bi(t):e===2?Fg(t):Ls("cipher",{roleKey:i});return{caption:e===0?Km[t]:e===2?ha[t][1]:Ur[i][1],art:`<div class="folio-plate" role="img" aria-label="${r}原画">${a}</div>
        <div class="binding">${se("star",21)}</div>`}}return null}function p2(e,t,i,r,n=!0){let a=Ps[e],s=a.items,[o,l,c]=s[t],h=hs(e,t),f=sr[o],d=VS(e,t,o,l),x=!!d&&n,v=(g,m,u,_)=>te("pickModel",u,_,!1,'data-i="'+g+'" aria-label="'+m+'"');return`<div class="collection chapter-${e} ${a.theme} ${d?"royal-archive":""} ${x?"compare":""}" data-token="${o}">
    <div class="cab-title">${se("pawn",20)}模型馆 <small>${Ps.reduce((g,m)=>g+m.items.length,0)} 件</small></div>
    <div class="cab-sections">${Ps.map(({label:g},m)=>te("section",g,"",!1,'data-i="'+m+'" aria-pressed="'+(m===e)+'"')).join("")}</div>
    ${d?`<div class="pair-mode">
      ${te("compare","立体与原画","",!1,'data-i="1" aria-pressed="'+x+'"')}
      ${te("compare","只看棋子","",!1,'data-i="0" aria-pressed="'+!x+'"')}</div>`:""}
    <div class="turntable">
      ${v((t+s.length-1)%s.length,"上一件",se("back",18),"tool prev")}
      <div class="orb"></div>
      ${x?d.art:""}
      <div class="folio-figure">${Mi(o,"spin")}</div>
      ${v((t+1)%s.length,"下一件",se("arrow",18),"tool next")}
    </div>
    <div class="cab-heading" aria-live="polite" aria-atomic="true">${f?`<span class="royal-team ${f.side}">${f.side==="good"?"好人":"邪恶"}</span>`:""}<h2 id="dialog-title">${l}</h2><small>${t+1} / ${s.length}</small></div>
    <p>${d?`<strong>${d.caption}</strong> <span>${c}</span>`:c}</p>
    <div class="cab-controls">
      ${r?"":te("spinPiece",se("pivot",18)+"<span>自动旋转</span>","inline",!1,'aria-pressed="false"')}
      ${te("homePiece",se("replay",17)+"回正","inline")}
      ${h>=0?te("adopt",h===i?"已选用":"选作头像和棋子","inline adopt",h===i,'data-i="'+h+'"'):""}
    </div>
    <div class="drawers" aria-label="选择模型">${s.map(([g,m],u)=>te("pickModel",'<img src="./art/pieces/'+g+'.webp" alt="">'+(d?"<span>"+(e===2?ha[u][0]:m)+"</span>":""),"model-chip",!1,'aria-label="'+m+'" title="'+m+'" data-i="'+u+'" aria-pressed="'+(u===t)+'"')).join("")}</div>
    <small class="cab-help">${x?"左侧原画 · 右侧可拖动旋转":"拖动模型旋转 · 左右切换"}</small>
  </div>`}function m2(e,t,i){let r=e?.game,n=r?.roleReveals?.[i];if(e?.status!=="settled"||!n)return"";let a=n.playerId,s=e.players.find(y=>y.id===a),o=e.settings.gameType,l=n.role||yi[n.alignment],c=r.winner===n.alignment,h=[],f="";if(o==="avalon"){let y=r.voteResults.filter(S=>S.teamIds.includes(a)),M=y.filter(S=>S.approved).length;r.voteResults.length&&h.push(y.length?"曾在 "+y.length+" 次提名中入选，其中 "+M+" 次通过。":"这局没有入选过参与投票的队伍。");let b=r.voteResults.flatMap(S=>S.choices||[]).filter(S=>S.playerId===a);b.length?h.push("公开投票中，同意 "+b.filter(S=>S.approved).length+" 次，反对 "+b.filter(S=>!S.approved).length+" 次。"):r.voteResults.length&&h.push("本局采用隐藏投票，只公布总票数。"),r.voteResults.length||h.push("本局在首次投票前结束。")}else if(o==="undercover"){let y=n.alignment==="undercover"?r.wordReveal.undercoverWord:r.wordReveal.civilianWord,M=r.eliminated.find(S=>S.playerId===a),b=r.voteResults.reduce((S,E)=>S+(E.tally.find(T=>T.playerId===a)?.count||0),0);h.push("暗号「"+y+"」 · "+(M?"第 "+M.round+" 轮出局":"留在了最后")+"。"),h.push("全局收到 "+b+" 票，含平票后的重投。")}else{f='<div class="file-row">'+r.seats.find(b=>b.id===a).face.map((b,S)=>ba(b,S,!0)).join("")+"</div>";let M=r.events.filter(b=>b.by===a||b.target===a).slice(-3);for(let b of M)h.push("第 "+b.turn+" 回合 · "+b.text);M.length||h.push("本局没有相关的公开行动记录。")}let d=t.filter(y=>y.playerId===a).at(-1),x=r.roleReveals.length,v=(y,M,b)=>te("curtain",se(b,19),"tool",!1,'aria-label="'+M+'" data-i="'+(i+y+x)%x+'"'),g=o==="avalon",m=g&&n.alignment==="evil",u=o==="undercover"?"":yi[n.alignment]+"阵营",_=g?u:`${i+1} 号 · ${Te(s.nickname)}${u?" · "+u:""}`,p=`<div class="turn-page">${v(-1,"上一位","back")}
    ${g?`<b>${Te(s.nickname)}</b>`:""}<span>${i+1} / ${x}</span>
    ${v(1,"下一位","arrow")}</div>`;return o==="undercover"?`<div class="sheet recap undercover word-recap">
      <div class="recap-person">${bi(s.avatar)}<div><small>${_}</small><h2 id="dialog-title">${Te(l)} · ${c?"获胜":"落败"}</h2></div></div>
      <div class="role-copy">${h.map(y=>"<p>"+Te(y)+"</p>").join("")}${d?"<blockquote>“"+Te(d.text)+"”</blockquote>":""}</div>
      ${p}${te("close","回到结算","secondary")}
    </div>`:`<div class="sheet secret faceup recap ${o} ${c?"winner":""}${m?" enemy":""}" data-seat="${i}">
    <div class="role-window">
      ${cf(o,n,i)}<div class="role-overlay"></div><span class="foil"></span>
      <span class="confidential">${se(c?"crown":"book",15)}${c?"获胜":"个人回顾"}</span>
      <div class="role-live"><span class="affiliation">${_}</span>
        <h2 id="dialog-title">${Te(l)}</h2></div>
    </div>
    ${g?p:""}
    <div class="role-copy">${f}${h.map(y=>"<p>"+Te(y)+"</p>").join("")}
      ${d?"<blockquote>“"+Te(d.text)+"”</blockquote>":""}</div>
    ${g?"":p}
    ${te("close","回到结算","secondary")}
  </div>`}function Ds(e){let t=e?.game;if(!t||e.status!=="playing")return null;let i=e.settings.gameType;if(i==="avalon"){let n=Array.from({length:5},(a,s)=>{let o=t.missionResults[s];return o?o.success?"win":"loss":t.round===s+1?"active":"dark"});return{id:i,beads:n,caption:"远征记录 · 青灯成功，红灯失败，金灯是本轮。"}}if(i==="undercover"){let n=e.players.map(a=>t.aliveIds.includes(a.id)?t.phase==="speaking"&&t.currentSpeakerId===a.id?"active":"win":"dark");return{id:i,beads:n,caption:"每盏灯代表一个座位。金灯正在发言，暗灯已出局。"}}let r=Array.from({length:t.capacity},(n,a)=>a<t.supply?"active":"dark");return{id:i,beads:r,caption:"亮灯表示公池里剩余的枪牌。"}}function g2(e,t,i){let r=t.length,n=Math.min(.335,1.38/Math.max(r-1,1));e.save();for(let a=0;a<r;a++){let s=(a-(r-1)/2)*n,o=320+199*Math.sin(s),l=346+77*Math.cos(s),c=t[a],h={active:"#ffe19a",dark:"#2f2735",win:"#77ffdc",loss:"#ff5e54"}[c],f=c==="active";if(c!=="dark"){let x=f?31+5*Math.sin(i*2.1):22,v=e.createRadialGradient(o,l,0,o,l,x);v.addColorStop(0,h+"ee"),v.addColorStop(1,h+"00"),e.fillStyle=v,e.fillRect(o-x,l-x,x*2,x*2)}e.save(),e.translate(o,l),e.rotate(Math.PI*.25),e.fillStyle="#160e17",e.fillRect(-12,-12,24,24),e.lineWidth=1.5,e.strokeStyle=c==="dark"?"#998478":"#ffebbd",e.strokeRect(-12,-12,24,24),e.fillStyle=h;let d=f?9:7;e.fillRect(-d,-d,d*2,d*2),e.restore()}e.restore()}function _f(e,t,i,r){e.beginPath(),e.arc(t,i,r,0,at)}function vn(e,t,i,r,n,a=.7){let s=e.createRadialGradient(t,i,0,t,i,r);s.addColorStop(0,n),s.addColorStop(.38,n+"80"),s.addColorStop(1,n+"00"),e.globalAlpha=a,e.fillStyle=s,e.fillRect(t-r,i-r,r*2,r*2),e.globalAlpha=1}function yf(e,t,i,r,n){e.fillStyle=n,e.beginPath(),e.moveTo(t,i-r),e.lineTo(t+r*.19,i-r*.17),e.lineTo(t+r*.83,i),e.lineTo(t+r*.18,i+r*.17),e.lineTo(t,i+r),e.lineTo(t-r*.17,i+r*.18),e.lineTo(t-r*.87,i),e.lineTo(t-r*.17,i-r*.15),e.closePath(),e.fill()}function x2(e,t){let i=Hn[t],{light:r,sky:n}=i,a=t==="avalon",s=t==="undercover",o=a?244:s?383:276,l=a?147:s?145:168,c=a?90:s?96:121;e.save(),vn(e,ai/2,255,292,n,.38),vn(e,o,l,183,n,.68),e.globalAlpha=1;let h=e.createLinearGradient(0,l-c,0,l+c);if(h.addColorStop(0,s?"#fff7dd":a?"#ffe690":"#ffb585"),h.addColorStop(.42,r),h.addColorStop(1,n),_f(e,o,l,c),e.fillStyle=h,e.fill(),e.save(),e.clip(),a){_f(e,o+14,l-11,c*.92);let d=e.createRadialGradient(o+14,l-16,0,o+10,l-8,c);d.addColorStop(0,"#2a2333"),d.addColorStop(.8,"#603326"),d.addColorStop(1,"#ba6d32"),e.fillStyle=d,e.fill()}else if(s){let d=Fn(385);for(let x=0;x<19;x++)e.fillStyle=x%2===0?"#1e9fa31a":"#fdf5c143",_f(e,o+(d()-.5)*182,l+(d()-.5)*180,2+d()*27),e.fill()}else{e.fillStyle="#9d233568";for(let d=0;d<17;d++)e.fillRect(o-c,l-42+d*10,2*c,1+d*.38)}e.restore();for(let d=0;d<3;d++){e.beginPath();let x=c+9+d*(d===1?7:19);e.arc(o,l,x,-Math.PI*.99,-Math.PI*.08),e.strokeStyle=r+(d===0?"ca":"80"),e.setLineDash(d===2?[2,7]:[]),e.lineWidth=d===2?2:1,e.stroke()}e.setLineDash([]);let f=Fn(781);for(let d=0;d<68;d++){let x=f()*at,v=136+f()*127,g=320+v*Math.cos(x),m=246+v*Math.sin(x)*.83;e.globalAlpha=.37+f()*.6,yf(e,g,m,d%9===0?6:f()*2.4,r)}e.globalAlpha=1,e.strokeStyle=r+"61",e.beginPath(),e.ellipse(320,373,260,95,0,0,at),e.stroke(),e.setLineDash([4,9]),e.beginPath(),e.ellipse(320,373,269,100,0,0,at),e.stroke(),e.restore()}function _2(e,t,i,r){if(!r)return;let n=t.id,a=Hn[n];e.save(),e.clearRect(0,0,ai,Hi),e.drawImage(r,0,0,ai,Hi),e.globalCompositeOperation="source-atop";let s=e.createLinearGradient(0,95,0,485);s.addColorStop(0,a.light+"18"),s.addColorStop(.47,a.dark+"18"),s.addColorStop(.82,"#14172530"),s.addColorStop(1,"#090b2155"),e.fillStyle=s,e.fillRect(0,0,ai,Hi);let o=e.createLinearGradient(60,280,570,280);o.addColorStop(0,a.sky+"1d"),o.addColorStop(.48,"#1d183000"),o.addColorStop(.85,"#05091b36"),o.addColorStop(1,a.light+"1e"),e.fillStyle=o,e.fillRect(0,0,ai,Hi),e.globalCompositeOperation="screen";for(let l of t.glows){let[c,h,f]=Cs(l.at,i);if(f<-10&&l.at[1]<145)continue;let d="#"+l.color.toString(16).padStart(6,"0");vn(e,c,h,l.r*1.46,d,l.strength*.78)}vn(e,178,235,146,a.sky,.14),vn(e,336,440,90,a.light,.16),e.restore()}function GS(e,t,i,r){let[n,a]=Cs(t.at,i),s=t.length*1.17;e.save(),e.translate(n,a),e.beginPath();let o=l=>3.7*Math.sin(l*.73-r*4)*l/14+l*.43;for(let l=0;l<2;l++)for(let c=0;c<=14;c++){let h=l?14-c:c;e.lineTo(s*h/14,o(h)+(l?(1-h/17)*14:0))}e.closePath(),e.fillStyle=t.color,e.fill(),e.lineWidth=1,e.strokeStyle="#ffdc8f",e.stroke(),e.restore()}function $S(e,t,i,r){let[n,a,s]=Cs(t.at,i);if(s<-22||i[0]<.06)return;let o=-.46+Math.sin(r*.61)*.42;e.save(),e.translate(n,a),e.rotate(o),e.globalCompositeOperation="screen";let l=e.createLinearGradient(0,0,235,0);l.addColorStop(0,"#ffe2aadd"),l.addColorStop(.27,"#ffb38d59"),l.addColorStop(1,"#ff876900"),e.fillStyle=l,e.beginPath(),e.moveTo(0,-4),e.lineTo(232,-44),e.lineTo(232,46),e.lineTo(0,4),e.fill(),vn(e,0,0,19,"#fff7d8",1),e.restore()}function WS(e,t,i,r,n){e.beginPath(),e.moveTo(t-r,i+n),e.quadraticCurveTo(t-r*.6,i-3,t,i),e.quadraticCurveTo(t+r*.45,i-3,t+r,i+n*.83),e.lineWidth=2,e.strokeStyle="#34242a",e.stroke()}var v2=(()=>{let e=Fn(5917);return Array.from({length:64},()=>[e(),e(),e()])})();function y2(e,t,i,r,n=0){let{light:a,sky:s}=Hn[t.id];e.save();for(let x of t.flags)GS(e,x,i,r);for(let x of t.accents)if(x.type==="beacon"&&$S(e,x,i,r),x.type==="birds")for(let v=0;v<x.count;v++){let g=(v*13+r*23)%390;e.globalAlpha=Mr(Math.min(g,390-g),45),WS(e,119+g,131-v*8+20*Math.sin(g*.025+v*.22),5+v*.7,Math.sin(v+r*6)*4),e.globalAlpha=1}let o=t.id==="cipher",l=t.id==="undercover";for(let x=0;x<v2.length;x++){let[v,g,m]=v2[x],u=(g*414+(o?r*210*(.7+m):-r*(13+12*m))%414+414)%414,_=76+v*484+(o?-u*.093:Math.sin(g*29+r*.86)*18),p=Math.sin(u/414*Math.PI);e.globalAlpha=p*(.3+.55*m),o?(e.fillStyle="#ffcbb951",e.beginPath(),e.moveTo(_,u),e.lineTo(_+1.35,u-15*m),e.lineTo(_+1.5,u-10*m),e.fill()):l&&x%9===0?(vn(e,_,u,18,"#ffb84c",p*.7),e.globalAlpha=p,e.fillStyle="#ffca73",e.fillRect(_-2.7,u-4,5.4,8)):yf(e,_,u,1.6+m*2.3,a)}e.globalAlpha=1;let c=r*.65,h=ai/2+227*Math.cos(c),f=Ac+227*i[3]*Math.sin(c),d=Mr(Math.sin(c),.32);d>0&&(e.globalCompositeOperation="screen",vn(e,h,f,31,s,.7*d),e.globalAlpha=d,yf(e,h,f,11,"#fffad9"),e.globalAlpha=1),n&&(e.globalCompositeOperation="screen",e.strokeStyle=a,e.globalAlpha=n*.79,e.lineWidth=2,e.beginPath(),e.ellipse(320,375,214+83*(1-n),86+36*(1-n),0,0,at),e.stroke(),vn(e,320,273,220,s,n*.38)),e.restore()}var Kc=(e,t,i)=>Math.min(i,Math.max(t,e)),Jc=(e=ai,t=Hi)=>{let i=document.createElement("canvas");return i.width=e,i.height=t,i};function b2(){let e=matchMedia("(prefers-reduced-motion: reduce)"),t=new Map,i=new WeakMap,r=Sc(2250),n=[],a=1,s=0,o=0,l=!0,c,h,f,d,x=!1,v=!1,g=null,m=Mg(p,e),u=()=>document.hidden||!n.length;function _(){c=null;for(let k of t.values())k.key="";T()}function p(k,O,V,$){let Y;if(c===void 0){c=null;try{c=yg(Jc(),_)}catch{c=null}}try{Y=c?.(k,O,V,$)}catch{c=null}return Y||(h||=bg(Jc(),.86),Y=h(k,O,V,$)),Y}function y(k){let O=Cc(k.yaw,k.pitch),V=p(k.model,O);_2(k.island.getContext("2d"),k.model,O,V),k.camera=O,k.key=k.yaw+"_"+k.pitch}function M(k,O=!1){let V=O?"cover-"+k:k;if(t.has(V))return t.get(V);let $=Hn[k],Y={id:k,theme:$,model:gc(k),key:"",sky:Jc(),island:Jc(),yaw:$.yaw,pitch:$.pitch,goal:$.yaw,target:$.pitch,rate:0,pulse:-2e3};return x2(Y.sky.getContext("2d"),k),t.set(V,Y),Y}function b(k,O){let V=k.getBoundingClientRect(),$=Math.min(2,Math.max(devicePixelRatio||1,1.33)),Y=Kc(Math.ceil(Math.min(k.clientWidth||V.width,(k.clientHeight||V.height)*ai/Hi)*$),156,ai);k.width!==Y&&(k.width=Y,k.height=Math.round(Hi*Y/ai)),O.ctx.setTransform(k.width/ai,0,0,k.height/Hi,0,0)}function S(k,O,V){let{state:$,canvas:Y,ctx:he}=k,le=r.read()/1e3,X=f?.s!==$;v&&k.zoom&&X&&!e.matches&&($.goal+=V*.28),X&&Math.abs($.rate)>.008&&($.goal+=$.rate*V,$.rate*=Math.exp(-5*V));let ie=$.goal-$.yaw,re=$.target-$.pitch,fe=e.matches||!X?1:1-Math.exp(-13*V);$.yaw+=Math.abs(ie)<5e-4?ie:ie*fe,$.pitch+=Math.abs(re)<5e-4?re:re*fe,$.key!==$.yaw+"_"+$.pitch&&y($),he.clearRect(0,0,ai,Hi),he.drawImage($.sky,0,0),he.drawImage($.island,0,0);let ee=Math.max(0,1-(O-$.pulse)/1e3);y2(he,$.model,$.camera,e.matches?2.25:le,e.matches?0:ee),g?.id===$.id&&g2(he,g.beads,e.matches?0:le),Y.classList.add("painted")}function E(k){if(s=0,u()){r.pause();return}let V=!!f||v||n.some(({state:X})=>Math.abs(X.goal-X.yaw)>.002)?x?38:17:1e3/(x?16:30);if(!l&&k-o<V-2){s=requestAnimationFrame(E);return}let $=performance.now(),Y=Kc(o?(k-o)/1e3:.016,.001,.12);o=k,e.matches||r.advance(k);let he=!1;for(let X of n)if(X.canvas.isConnected)try{S(X,k,Y),he=!0}catch{X.canvas.classList.remove("painted")}l=!1;let le=performance.now()-$;a=.87*a+.13*le,a>15&&(x=!0),a<5&&(x=!1),!e.matches&&he?s=requestAnimationFrame(E):r.pause()}function T(){!u()&&!s&&(s=requestAnimationFrame(E))}function w(){let k=document.querySelector("dialog[open]"),O=k||document;if(r.focus(!!k)&&(o=0,k))for(let{state:$,canvas:Y}of n)$.goal=$.yaw,$.target=$.pitch,$.rate=0,Y.classList.remove("held");m.sync(O,!!k);let V=Array.from(O.querySelectorAll("canvas[data-realm]")).filter($=>$.getClientRects().length);V.some($=>$.closest(".observatory"))||(v=!1),f&&!V.includes(f.canvas)&&(f=null),n=V.map($=>{let Y=i.get($);return Y||(Y={canvas:$,state:M($.dataset.realm,!!$.closest(".exhibit")),ctx:$.getContext("2d"),zoom:!!$.closest(".observatory")},i.set($,Y)),b($,Y),Y}),l=!0,n.length?n.some($=>!$.state.camera||!$.canvas.classList.contains("painted"))&&!document.hidden?(s&&cancelAnimationFrame(s),E(performance.now())):T():(cancelAnimationFrame(s),s=0,o=0,r.pause())}let C=k=>n.find(O=>O.zoom&&O.state.id===k)?.state||M(k);function R(k,O){let V=C(k);V.goal+=O,V.rate=0,V.pulse=performance.now(),l=!0,T()}function A(k){let O=C(k),V=Math.round((O.goal-O.theme.yaw)/(2*Math.PI));O.goal=O.theme.yaw+V*2*Math.PI,O.target=O.theme.pitch,O.rate=0,l=!0,T()}function L(k){return v=k&&!e.matches,T(),v}function I(k){let O=t.get(k);!O||e.matches||(O.pulse=performance.now(),T())}function P(k){if(!f||k.pointerId!==f.pointer)return;let{s:O,canvas:V,drag:$,velocity:Y}=f;f=null,$&&k.type==="pointerup"&&(d={button:V.closest("button")||V,time:performance.now()},O.rate=e.matches?0:Kc(Y,-3.8,3.8)),V.classList.remove("held"),V.hasPointerCapture(k.pointerId)&&V.releasePointerCapture(k.pointerId),l=!0,T()}document.addEventListener("pointerdown",k=>{if(d=null,k.button!==0||!k.isPrimary||f)return;let O=k.target.closest("canvas[data-realm]"),V=i.get(O);if(!V)return;let $=V.state,Y=O.getBoundingClientRect();f={canvas:O,s:$,pointer:k.pointerId,x:k.clientX,y:k.clientY,yaw:$.yaw,pitch:$.pitch,last:k.clientX,at:performance.now(),drag:!1,velocity:0,width:Math.max(100,Y.width)},$.rate=0,$.goal=$.yaw,$.pulse=performance.now(),T()}),document.addEventListener("pointermove",k=>{let O=f;if(O&&k.pointerId===O.pointer){let V=k.clientX-O.x,$=k.clientY-O.y;if(!O.drag&&Math.abs(V)<6)return;if(!O.canvas.isConnected||!O.canvas.getClientRects().length){f=null;return}if(!O.drag){O.drag=!0;try{O.canvas.setPointerCapture(k.pointerId)}catch{f=null;return}O.canvas.classList.add("held")}let Y=performance.now();O.velocity=(k.clientX-O.last)*4200/(O.width*Math.max(8,Y-O.at)),O.last=k.clientX,O.at=Y,O.s.goal=O.yaw+V*4.2/O.width,O.s.target=Kc(O.pitch+$*.55/O.width,.18,.56),l=!0,T();return}},{passive:!0}),document.addEventListener("pointerup",P),document.addEventListener("pointercancel",P),document.addEventListener("lostpointercapture",P),document.addEventListener("click",k=>{d&&performance.now()-d.time<550&&d.button.contains(k.target)&&k.detail!==0&&(k.preventDefault(),k.stopImmediatePropagation()),d=null},!0),document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(s),s=o=0,r.pause(),f?.canvas.classList.remove("held"),f=null):w()}),e.addEventListener?.("change",()=>{e.matches&&(v=!1),w()}),window.addEventListener("resize",w,{passive:!0});function F(k){g=Ds(k)}return{sync:w,spin:R,reset:A,auto:L,pulse:I,score:F,pieces:m}}function M2(e,t){let i=e?.room.game,r=t?.room.game;if(!i||!r||i.gameId!==r.gameId||t.room.status!=="playing")return{};if(r.gameType==="avalon"&&r.missionResults.length>i.missionResults.length)return{seal:r.missionResults.length};if(r.gameType==="undercover"&&r.phase==="vote"&&r.ballot>1&&i.phase!=="vote")return{runoff:!0};if(i.phaseId!==r.phaseId||i.phase!==r.phase)return{};let n={vote:"voted",mission:"missionSubmitted",speech:"speechDone",speaking:"speechDone",discussion:"speechDone"}[r.phase];return n&&!e.privateView?.[n]&&t.privateView?.[n]?{received:!0}:{}}function S2(e,t,i){if(!e||!t||e.gameId!==t.gameId||t.phaseId===e.phaseId||t.seats?.find(a=>a.id===i)?.out)return"";let r=t.duel,n=e.duel;if(r)return!n||n.to!==r.to?"duel":"";if(t.phase==="keep"||t.phase==="disclose")return t.keeperId===i?"phase":"";if(t.phase==="discussion")return t.actorId===i?"send":"phase";if(t.phase==="turn"&&t.actorId===i&&(t.actorId!==e.actorId||e.phase==="brief"||n))return"phase";if(n){let a=t.events||[],s=a[a.length-1]?.code;return["vouch","witness","withdraw"].includes(s)?"rescue":"dim"}return t.phase==="aim"?t.actorId===i?"send":"":t.phase==="turn"&&(e.actorId!==t.actorId||e.phase==="discussion")&&e.actorId===i?"send":""}function bf(e,t){return e==="inspect"||e==="gear"&&t?.item==="lens"?"find":e==="gear"&&t?.item==="polygraph"?"notes":e==="draw"?"equipment":e==="keep"?"kept":""}function w2(e,t,i){if(!t||!i||t.gameId!==i.gameId||t.phase===i.phase)return"";let r={selectTeam:"组队已确认",finishSpeech:"发言完毕",speechDone:"发言完毕",vote:"你已投票",mission:"任务牌已提交",showFile:"已公开底牌",lock:"档案已确认",keep:"装备已保留"}[e],n={speech:"开始讨论",vote:"开始投票",speaking:"下一位发言",vote_result:"查看投票结果",round_result:"查看揭晓",mission:"执行任务",mission_result:"查看任务结果",turn:"继续行动",aim:"确认指向",settlement:"查看结果"}[i.phase];return r&&n?r+" · "+n:""}function T2(e,t){return e.privateView.notes.find(i=>i.targetId===t.targetId&&i.slot===t.slot)}function E2(e,t){return!e?.hand||!t?.hand?!1:!!e.actions?.keep==!!t.actions?.keep&&!!e.actions?.gear==!!t.actions?.gear&&e.hand.length===t.hand.length&&e.hand.every((i,r)=>i.id===t.hand[r].id)}var jS={avalon:"王庭已点亮烽火，谁值得托付下一次远征？",undercover:"月色隐去面孔，只有言语会留下痕迹。",cipher:"灯塔扫过雾港。今晚，谁会替你作证？"};function No(e,t,i,r="",n=t,a=0){if(n)return`<div class="observatory scene-look ${e}" data-id="${e}">
    <h2 id="dialog-title">${Tt[e].name}${a?" · "+a+" 人":""}</h2>
    <div class="preview-port"><div class="scene-preview complete-board" data-ensemble="${e}"></div></div>
    <div class="preview-bar"><small>拖动空地调整视角</small>${te("close",t?"回到桌面":"返回开桌设置","secondary")}</div>
  </div>`;let s=(o,l,c)=>te("rotate",se(l,19),"tool rotate-world",!1,'aria-label="'+o+'" data-dir="'+c+'"');return`<div class="observatory ${e}" data-id="${e}">
    ${t||a?`<div class="exhibit-tabs">${te("showTable","对局场景","inline",!1,'aria-pressed="'+n+'"')}${te("showIsland","场景模型","inline",!1,'aria-pressed="'+!n+'"')}</div>`:`<div class="small-type">${Tt[e].name}</div>`}
    <h2 id="dialog-title">${Hn[e].title}${n&&a?" · "+a+" 人桌":""}</h2>
    <div class="globe"><div class="plinth-shadow"></div>${D1(e)}</div>
    <div class="orbit-controls">
    ${s("向左转动场景","back","-1")}
    ${i?"":te("autoOrbit",se("pivot",18)+"<span>自动旋转</span>","inline auto-orbit",!1,'aria-pressed="false"')}
    ${s("向右转动场景","arrow","1")}
    ${s("恢复默认视角","replay","0")}
    </div>
    <small>左右拖动或用方向键转动</small>
    <p class="${r?"legend":""}">${r||jS[e]}</p>
    ${te("close",t?"回到桌面":"返回开桌设置","secondary")}
  </div>`}var A2=e=>Math.max(-1,Math.min(1,e));function C2(e){let t,i,r=0,n=0,a=0,s=0,o=0,l=0,c=0,h=!1;function f(){if(t)for(let m of["--rx","--ry","--mx","--my","--gloss"])t.style.removeProperty(m);cancelAnimationFrame(i),i=0,s=o=l=c=n=a=0,t=null}function d(m){if(i=0,!t?.isConnected||document.hidden||e.matches)return f();let u=Math.max(.002,Math.min(.032,(m-r)/1e3));r=m;for(let _=0;_<2;_++){let p=u*.5;l+=(290*(n-s)-27*l)*p,c+=(290*(a-o)-27*c)*p,s+=l*p,o+=c*p}t.style.setProperty("--mx",50+50*s+"%"),t.style.setProperty("--my",50+50*o+"%"),t.style.setProperty("--rx",-o*4.2+"deg"),t.style.setProperty("--ry",s*6.4+"deg"),t.style.setProperty("--gloss",h?".9":"0"),Math.abs(s-n)+Math.abs(o-a)+Math.abs(l)+Math.abs(c)>.005?i=requestAnimationFrame(d):h||f()}function x(m,u,_){m&&m!==t&&(f(),t=m),t&&(h=!!m,n=u,a=_,i||(r=performance.now()-16,i=requestAnimationFrame(d)))}function v(m){if(e.matches||document.hidden||!m.isPrimary)return;let u=m.target.closest(".poster,.role-window,.card-back,.kit-list>div");if(u&&!u.querySelector(".miniature.held,.piece-mesh.held")){let _=u.getBoundingClientRect();x(u,A2(2*(m.clientX-_.left)/_.width-1),A2(2*(m.clientY-_.top)/_.height-1))}else h&&x(null,0,0)}function g(){h&&x(null,0,0)}return document.addEventListener("pointermove",v,{passive:!0}),document.addEventListener("pointerdown",v,{passive:!0}),document.addEventListener("pointerup",m=>{m.pointerType!=="mouse"&&g()}),document.documentElement.addEventListener("pointerleave",g),document.addEventListener("pointercancel",g),document.addEventListener("visibilitychange",f),e.addEventListener?.("change",f),f}var ot=e=>document.querySelector(e),Ce=ot("#panel"),Vi=ot("#shell");function qS({target:e}){e?.classList?.contains("portrait-strip")&&e.naturalWidth>0&&(e.classList.add("ready"),e.parentElement?.classList.add("has-art"))}document.addEventListener("load",qS,!0);window.addEventListener("online",()=>{for(let e of document.querySelectorAll(".portrait-strip:not(.ready)"))e.complete&&!e.naturalWidth&&(e.src=e.src)});var P2=location.pathname.replace(/invite-(avalon|undercover|cipher)\.html$/,""),st=U1(ot('meta[name="roundtable-service"]')?.content,()=>localStorage),wf=st?"rt.wechat.":"rt.",ir=0,Sr=null,Os=null,zs=0,zo=!1,ks=[null],Oo=null,XS=n2(ot("#dust")),Si=matchMedia("(prefers-reduced-motion: reduce)"),hr=b2(),D2=matchMedia("(max-width:860px)"),Pf=C2(Si),R2=0,_n=null,Qc=null,Tf=null,Ns=dr("fixedView",!1),$r=null,nu=0;function U2(){clearTimeout(nu),$r&&($r=null,ae?.room.status==="settled"&&Ni())}function Df(){_n?.dispose(),_n=null}function ZS(){let e=Ce.open&&Ce.querySelector(".scene-preview")||null;if(e!==Tf&&(Qc?.dispose(),Qc=null,Tf=e,e&&(Qc=Rd(e,{preview:!0}))),e&&bt){let t=ae?rc(ae.room,ae.me):y0(bt.id,bt.count,Lt.avatar);Qc.update(t,{still:Si.matches})}}function YS(){return Ce.open||document.body.classList.contains("chat-open")}function au(e){let t=ot(".play-surface");if(!t)return;let i=ae.room.status==="settled"&&!$r;t.classList.toggle("result-page",i);let r=ot(".scene-camera");if(r){r.hidden=i;let o=Ns||Si.matches,l=Si.matches?"已减少动态效果":o?"开启自动运镜":"固定视角";r.disabled=Si.matches,r.title=l,r.setAttribute("aria-label",l),r.setAttribute("aria-pressed",String(o))}if(i){Df(),(!xn||!xn.host.isConnected)&&jr();return}let n=$r?"result":Uo(ae,et).type,a=!!et.mode||["team","vote","target"].includes(n),s=[...t.querySelectorAll(".scene-keys .seat")];_n||(_n=Rd(t.querySelector(".scenery"),{paused:YS,thunder:r2})),_n.update(rc(ae.room,ae.me),{restore:e,still:Si.matches,lock:Ns,aiming:a,chosen:b0(ae.room,et,n),interactive:a?s.map((o,l)=>o.tagName==="BUTTON"&&!o.disabled?l:-1).filter(o=>o>=0):null}),(et.mode||et.early)&&_n.overview?.()}var xn=null;function KS(){let e=ot(".result-page")&&ae?.room.status==="settled",t=e?ot(".parlor .world-stage"):Vi.querySelector(".atlas-host");if(xn&&xn.host!==t&&(xn.dispose(),xn=null),!t)return;xn||(xn=R1(t));let i=e?ae.room.settings.gameType:Ne==="config"?bt?.id:"",r=Ce.open&&(Ne!=="config"||!!e);e||t.classList.toggle("in-world",Ne==="config"),xn.update({sky:t.dataset.sky,focus:i,result:!!e,avatar:Lt.avatar,still:Si.matches},r)}function jr(){cancelAnimationFrame(R2),R2=requestAnimationFrame(()=>{KS(),_n?.refresh();try{ZS()}catch{Tf?.classList.add("unavailable")}try{hr.sync()}catch{document.body.classList.add("static-worlds")}})}function dr(e,t,i="localStorage"){try{return JSON.parse(window[i].getItem(wf+e))??t}catch{return t}}function di(e,t,i="localStorage"){try{t===null?window[i].removeItem(wf+e):window[i].setItem(wf+e,JSON.stringify(t))}catch{}}function JS(){return[...crypto.getRandomValues(new Uint8Array(20))].map(e=>e.toString(16).padStart(2,"0")).join("")}function QS(){if(!st)return{nickname:"赤狐",avatar:0};try{for(let e of["seat","preset","paper-open"])sessionStorage.removeItem("rt.night."+e);if(!st.exists()){let e=JSON.parse(localStorage.getItem("rt.night.profile")||"null");if(typeof e?.nickname=="string"&&e.nickname.trim()&&Number.isInteger(e.avatar)&&or[e.avatar])return{nickname:Array.from(e.nickname.trim()).slice(0,10).join(""),avatar:e.avatar}}}catch{}return bc()}var Lt=dr("profile",QS());st&&st.exists()&&(ir=dr("revision",0));var zr=dr("sound",!1),ae=null,bt=null,Fs=null,Ne="",Vo="",su="",bn=null,L2,Ef,Fo,hi=dr("seat",null,"sessionStorage"),et={},Af,Mf=!1,Ho=0,$n=0,Gn="012",Or=null,Wt=null,Hr=[],eu=0,iu,Sa,wa,k2=0,tu=null,ru="",Us=0,Gr=0,Ta=0,N2=!0,ou="";ff(zr);var Hs=f2({hide:ew,hasDraft:()=>ae?.room.status==="playing"&&kc(et)});function ew(){if(kc(et)&&ot("#game-area")?.contains(document.activeElement)&&document.activeElement.blur(),["archive","restoreBook","confirmBook","eraseBook"].includes(Ne)){Os=null,Ut();return}let e=Ne==="revealed";Rf(),Ne&&["move","notes","find","equipment","assassinate","peek"].includes(Ne)&&Ut(),Gn="012",Or=null,e&&ae?.room.status==="playing"&&Be("private",Qi(ae,!1)),ae?.room.status==="playing"&&kc(et)&&(Sn(),Ni())}function Vt(e){clearTimeout(L2);let t=ot("#alerts");t.replaceChildren(),Ce.querySelector(".local-alert")?.remove();let i=Ce.open?document.createElement("div"):t;Ce.open&&(i.className="local-alert",i.role="status",Ce.append(i)),i.textContent=e,L2=setTimeout(()=>{i===t?i.replaceChildren():i.remove()},ae&&e.includes(" · ")?1500:3100)}function Ut(){wa=null,Os=null,Hs.disarm(),Ne==="move"&&ae&&(Sn(),Ni()),Ne="",Sa=null,Ce.close(),Ce.replaceChildren(),Pf(),jr(),Ef?.isConnected&&Ef.focus({preventScroll:!0})}function Br(e=0,t=0){if(!Ps[e]?.items[t]||ae||Wt)return;Gr=e,Ta=t,hr.pieces.auto(!1),Be("models",p2(Gr,Ta,Lt.avatar,Si.matches,N2));let i=Ce.querySelector(".model-chip[aria-pressed=true]");if(i){let r=i.parentElement;r.scrollLeft=i.offsetLeft-r.offsetLeft-(r.clientWidth-i.clientWidth)/2}}function Be(e,t,i=!1){wa=null,document.body.classList.contains("chat-open")&&yn(!1),Ce.open||(Ef=document.activeElement);let r=(Ce.querySelector(".setup-scroll")||Ce).scrollTop,n=e==="config"&&!Ce.open&&!!Vi.querySelector(".atlas-host"),a=Ne===e,s=a?document.activeElement:null,o=s?.dataset?.act,l=a&&e==="revealed"&&Ce.querySelector(".role-window"),c=a&&(e==="revealed"||e==="curtain")&&!!Ce.querySelector(".role-window.original");Ne==="config"&&e!=="config"&&bt&&(bt.expanded=!!Ce.querySelector("details")?.open),e!=="confirmBook"&&(Os=null),Ne=e,Ce.className=i?"wide":"",n&&Ce.classList.add("departing"),Ce.dataset.kind=e;let h=ae?.room.game?.duel&&e!=="leave",f=h?'<div class="duel-watch">'+se("clock",15)+'开枪结算还剩 <strong data-side-clock role="timer"></strong></div>':"";Ce.innerHTML=te("close",se("close",20),"tool dismiss",!1,'aria-label="关闭"')+f+t;let d=l&&Ce.querySelector(".role-window");if(d&&l.querySelector("[data-piece]")?.dataset.piece===d.querySelector("[data-piece]")?.dataset.piece&&l.querySelector(".role-live")?.textContent===d.querySelector(".role-live")?.textContent)d.replaceWith(l),l.parentElement.classList.add("updated");else if(c){let v=Ce.querySelector(".print-toggle");v&&F2(v,!0)}h&&B2(),Ce.open||Ce.showModal();let x=Ce.querySelector(".setup-scroll")||Ce;if(x.scrollTop=a?r:0,Pf(),jr(),a){if(o){let g=[...Ce.querySelectorAll("button[data-act]:not(:disabled)")].find(u=>u.dataset.act===o&&u.dataset.i===s.dataset.i&&u.dataset.id===s.dataset.id&&u.dataset.dir===s.dataset.dir&&u.dataset.key===s.dataset.key&&u.dataset.value===s.dataset.value),m=g;if(e==="models"&&o==="pickModel"){let u=s.classList.contains("model-chip")?".model-chip[aria-pressed=true]":s.classList.contains("next")?".tool.next":".tool.prev";m=Ce.querySelector(u)||g}m?.focus({preventScroll:!0})}}else{let v=e==="join"&&Ce.querySelector("input:not([type=checkbox])")||Ce.querySelector("#dialog-title")||Ce.querySelector(".dismiss");v?.matches("h2,strong")&&(v.tabIndex=-1),v?.focus({preventScroll:!0})}["revealed","move","notes","find","equipment","assassinate","peek","restoreBook","confirmBook","eraseBook"].includes(e)?Hs.arm():Hs.disarm()}function F2(e,t){e.closest(".role-window").classList.toggle("original",t),e.setAttribute("aria-pressed",String(t)),e.setAttribute("aria-label",t?"查看立体棋子":"查看原画"),e.innerHTML=se(t?"cube":"photo",15)+"<span>"+(t?"立体":"原画")+"</span>"}function Uf(){if(Ne==="resumePrompt"){Ut(),Vs();return}if(["restoreBook","confirmBook","bookOptions","eraseBook"].includes(Ne))return O2();if(Ne==="models"&&ou==="config"&&bt&&!ae){ou="",Be("config",fn(bt,Lt),!0),Ce.querySelector("[data-act=browse]")?.focus({preventScroll:!0});return}if(Ne==="world"&&!ae)return Be("config",fn(bt,Lt),!0);if(Ne==="library"&&su==="guide")return Cf("cipher",Vo);if(Ne==="library"&&su==="config"||Ne==="guide"&&Vo==="config")return Be("config",fn(bt,Lt),!0);Ut()}Ce.addEventListener("cancel",e=>{e.preventDefault(),Uf()});Ce.addEventListener("click",e=>{if(e.target!==Ce)return;let t=Ce.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&Uf()});function Mn(){Wr=!1,$r=null,clearTimeout(nu),Df(),$n++,clearTimeout(Af),ae=null,hi=null,et={},Ho=0,Sr=null,clearInterval(iu),ru="",ko("lobby"),hr.score(null),di("seat",null,"sessionStorage"),di("preset",null,"sessionStorage"),Ut(),document.title="圆桌密令 · 游戏大厅",document.body.classList.remove("chat-open"),ot("#connection").textContent="",Vs()}var Bs=L1(e=>{let t=Vi.querySelector(".atlas-host");if(!t||ae||Wt){Bs.stop();return}let i=Vi.querySelector(".welcome h1");i&&i.textContent!==e.title&&(i.textContent=e.title),t.dataset.sky!==e.id&&(t.dataset.sky=e.id),jr()});function Go(){!document.hidden&&Vi.querySelector(".atlas-host")?Bs.start():Bs.stop()}window.addEventListener("pageshow",Go);window.addEventListener("pagehide",Bs.stop);window.addEventListener("online",Go);document.addEventListener("visibilitychange",Go);function Vs(){let e=st?{active:Sr,linked:ir>0}:null;if(wg(Vi,Lt,e))return Go();Pf(),Vi.innerHTML=Tg(Lt,e,Co()),Go(),jr()}function Gs(e){Lt={nickname:e.nickname,avatar:e.avatar},ir=e.revision||0,di("profile",Lt),st&&di("revision",ir)}async function lu(){if(!st?.exists())return;let e=++zs;try{let t=await $s({op:"book"});if(e!==zs||ae||Wt||hi)return;t.profile?Gs(t.profile):ir&&(st.forget(),Gs(bc()),Vt("原存档已失效，请重新保存名片。")),Sr=t.active,(!Ce.open||Sr)&&Vs()}catch{e===zs&&Vt("云存档暂时无法连接，网络恢复后会重试。")}}async function kf(e){if(!st){Gs(e);return}if(ir&&Lt.nickname===e.nickname&&Lt.avatar===e.avatar)return;++zs;let t=await $s({op:"save",nickname:e.nickname,avatar:e.avatar,revision:ir});Gs(t.profile)}function z2(){Fs={...Lt},Be("profile",Cg(Lt,st?{linked:!!ir}:null))}function O2(){!st||ae||Wt||Be("archive",F1(Lt,ir>0))}function H2(){++zs,st.forget(),di("profile",null),di("revision",null),Lt=bc(),ir=0,Sr=null,ks=[null],Oo=null,Mn()}async function Bo(e){if(zo||bn)return;let t=document.activeElement;zo=!0,document.body.classList.add("busy"),t?.setAttribute("aria-busy","true");try{await e()}catch(i){i.code==="PROFILE_CHANGED"&&(await lu(),Ne==="profile"&&z2()),Vt(typeof i.code=="string"?i.message:"暂时连接不上云存档，请重试。")}finally{t?.removeAttribute("aria-busy"),document.body.classList.remove("busy"),zo=!1}}async function Sf(e){if(!st)return Be("history",Rg(dr("history",[]).filter(i=>Object.hasOwn(Tt,i.id))));let t={ok:!0,total:0,wins:0,before:null,entries:[]};return st.exists()?Bo(async()=>{let i=await $s({op:"history",before:e.at(-1)});ae||Wt||(ks=e,Oo=i.before,Be("history",Hd(Lt,i,e.length)),Ce.scrollTop=0)}):Be("history",Hd(Lt,t))}function tw(){!st||!Sr?.token||ae||Wt||(++$n,Ut(),hi=Sr.token,di("seat",hi,"sessionStorage"),Sr=null,history.replaceState(null,"",P2),Vi.innerHTML='<main class="lobby">'+zf()+"</main>",Ff())}function I2(e){bt=Pc(e),Be("config",fn(bt,Lt),!0)}function Cf(e,t){Vo=t;let i=e==="cipher"?te("library",se("book",16)+"实体版装备索引","inline physical-help"):"";Be("guide",P1(e)+i+`<div class="guide-bottom">${te("rulesBack",t==="game"?"回到桌面":t==="config"?"返回开桌设置":"开始游戏","primary",!1,'data-id="'+e+'"')}</div>`)}function iw(e){if(st)return;let{room:t}=e,i=t.game,r=dr("history",[]);r.some(n=>n.key===i.gameId)||(r.unshift({key:i.gameId,id:t.settings.gameType,at:new Date().toLocaleString("zh-CN",{month:"numeric",day:"numeric",hour:"2-digit",minute:"2-digit"}),count:t.players.length,...qc(e)}),di("history",r.slice(0,30)))}function yn(e){let t=ot(".conversation");if(!t)return;e=!!e&&D2.matches;let i=document.body.classList.contains("chat-open");document.body.classList.toggle("chat-open",e),_n?.refresh();for(let r of Vi.querySelectorAll(".table-bar, #game-area, #personal, .chat-preview"))r.inert=e;e?(i||(tu=document.activeElement),t.setAttribute("role","dialog"),t.setAttribute("aria-modal","true"),ot("#messages").scrollTop=ot("#messages").scrollHeight,ot(".chat-preview")?.classList.remove("unread"),t.focus({preventScroll:!0})):i&&(t.removeAttribute("role"),t.removeAttribute("aria-modal"),tu?.isConnected&&tu.focus({preventScroll:!0}),tu=null)}D2.addEventListener?.("change",()=>yn(!1));document.addEventListener("keydown",e=>{if(e.key!=="Tab"||!document.body.classList.contains("chat-open"))return;let t=ot(".conversation"),i=Array.from(t.querySelectorAll('button:enabled,input:enabled,[tabindex="0"],#messages')).filter(a=>a.getClientRects().length),r=i[0],n=i.at(-1);(document.activeElement===t||document.activeElement===(e.shiftKey?r:n))&&(e.preventDefault(),(e.shiftKey?n:r)?.focus())});function rw(e){let t=ot(".chat-context"),i=e.room.game;if(!t)return;let r=i?.phase,n=e.room.status==="playing"&&(Rs(e)?.can||r==="vote"&&e.privateView.alive!==!1&&!e.privateView.voted||r==="select"&&i.captainId===e.me||r==="mission"&&i.selectedIds.includes(e.me)&&!e.privateView.missionSubmitted||r==="turn"&&i.actorId===e.me||r==="aim"&&i.actorId===e.me||(r==="keep"||r==="disclose")&&i.keeperId===e.me||r==="duel");if(t.hidden=!n,!n)return;let a={vote:"轮到你投票",select:"你是队长，请选队",mission:"轮到你出牌",turn:"轮到你行动",aim:"请确认指向",keep:"请选择保留的装备",disclose:"请选择要公开的底牌",duel:"开枪后等待表态"},s=Rs(e)?.can?tf:a[r];t.dataset.phase!==r&&(t.dataset.phase=r,t.innerHTML=se("flag",16)+"<span>"+s+"</span>回桌"+se("right",15))}function Sn(){et={mode:"",player:"",slot:null,own:null,players:[],early:!1}}function B2(){let e=Ce.querySelector("[data-side-clock]");if(!e)return;let t=Math.max(0,Math.ceil((Us-performance.now())/1e3)),i=t?t+" 秒":"结算中";e.textContent!==i&&(e.textContent=i),e.parentElement.classList.toggle("urgent",t<6)}function Nf(){clearInterval(iu);let e=ot("[data-until]");if(!e){ru="";return}let t=Math.max(0,ae.privateView?.remainingMs??Number(e.dataset.until)-Date.now()),i=ae.room.game.gameId+":"+e.dataset.until,r=performance.now()+t;Us=i===ru?Math.min(Us,r):r,ru=i;let n=ot(".deadline-line"),a=e.closest(".center-mark");function s(){let o=Math.max(0,Math.ceil((Us-performance.now())/1e3)),l=o?o+" 秒":"结算中";if(e.textContent!==l&&(e.textContent=l),Ce.open&&B2(),n){let c=Math.min(1,Math.max(0,(Us-performance.now())/24e3));n.style.setProperty("--left",c),a?.style.setProperty("--life",c),a?.classList.toggle("urgent",o<6),n.classList.toggle("last",o<6)}(!o||!e.isConnected)&&clearInterval(iu)}s(),Us>performance.now()&&(iu=setInterval(s,200))}var Wr=!1;function nw(e,t){let i=new Map;for(let r of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let n=r.dataset.piece;i.has(n)||i.set(n,[]),i.get(n).push(r)}if(e.innerHTML=t,!!i.size)for(let r of e.querySelectorAll('.stage canvas[data-mode="icon"]')){let n=i.get(r.dataset.piece)?.shift();n&&n.dataset.side===r.dataset.side&&n.dataset.pose===r.dataset.pose&&r.replaceWith(n)}}function Ni(e=!1,t={}){let i=ot("#game-area"),{room:r,me:n}=ae,a=r.game,s=Wr;hr.score(r),Wr=!1;let o=i.contains(document.activeElement)?document.activeElement.dataset:null,l=Yg(ae,et,$r);if(i.source===l){au(s);return}let c=new Set([...i.querySelectorAll(".crew-seat i")].map(f=>f.textContent));i.source=l,nw(i,l),au(s);let h=i.querySelector(".actions .ack");if(!Si.matches&&!document.hidden&&!Ce.open&&(t.received&&h?.classList.add("received"),t.seal&&i.querySelector('.stamp[data-i="'+t.seal+'"]')?.classList.add("sealed-now"),t.runoff&&i.querySelector(".scene-keys")?.classList.add("runoff"),a?.phase==="select"&&a.captainId===n&&et.players.length))for(let f of i.querySelectorAll(".crew-seat"))c.has(f.querySelector("i").textContent)||f.classList.add("joined");jr(),Nf(),e&&!_n&&r.status!=="settled"&&i.firstElementChild.classList.add("arrive"),o?.act&&[...i.querySelectorAll("button")].find(d=>d.dataset.act===o.act&&d.dataset.id===o.id&&d.dataset.i===o.i)?.focus({preventScroll:!0})}function V2(e){try{return sw(e),!0}catch(t){return console.error("Table view could not be rendered:",t.name),Ce.close(),Ce.replaceChildren(),Ne="",ae=null,hi=e.token,di("seat",hi,"sessionStorage"),Vi.innerHTML='<main class="lobby"><h2>桌面暂时无法显示</h2>'+te("retry","重新载入本桌","primary")+te("home","返回大厅","secondary")+"</main>",!1}}function aw(e,t){let i=e.room.game;return i?i.phase==="duel"||i.currentSpeakerId===e.me&&t?.currentSpeakerId!==e.me||i.phaseId!==t?.phaseId&&(["vote","mission","speech","assassination"].includes(i.phase)||i.actorId===e.me||i.keeperId===e.me||i.captainId===e.me):!1}function sw(e){if(ae&&(e.token!==ae.token||e.version<ae.version))return;if(ae&&e.version===ae.version){e.room.game?.duel&&(ae=e,Nf());return}let t=ae,i=e.room.game,r=t?.room.game,n=e.room.settings.gameType;if(n==="cipher"&&i&&i.variant!=="harbour-1"){Mn(),Vt(st?"规则版本已更新，请刷新后再试。":"本机服务仍在使用旧规则，请从新版启动器进入。");return}let a=!ae||r?.gameId!==i?.gameId,s=a&&!Wr,o=a||i?.phaseId!==r?.phaseId,l=n==="cipher"&&i,c=e.room.status==="settled";(a||!c)&&($r=null,clearTimeout(nu)),c&&!a&&!Wr&&!Si.matches&&!document.hidden&&t.room.status==="playing"&&($r=Lg(t,e),$r&&(nu=setTimeout(U2,2500))),ae=e,(!hi||hi!==e.token)&&(hi=e.token,di("seat",hi,"sessionStorage")),a&&(di("preset",Jd(e.room.settings),"sessionStorage"),Ut(),su="",yn(!1),document.title=Tt[n].name+" · 圆桌密令",ko(n),Gn="012",Or=null,Bs.stop(),Df(),Vi.innerHTML=Kg(e,zr));let h=l&&i.phase==="duel"&&(!r?.duel||r.duel.to!==i.duel.to||a);if((h||c&&(a||t?.room.status!=="settled"))&&(yn(!1),Ne&&Ne!=="leave"&&Ut(),h&&ot("#alerts").replaceChildren()),l&&!e.privateView?.actions?.lock&&(Gn="012",Or=null),i?.phase==="vote"&&e.privateView?.voted&&!et.early&&(et.players=[],et.approved=null,delete et.ballot),r?.duel&&i&&!i.duel&&!c&&Ce.open&&Ce.querySelector("[data-side-clock]")){let y=!bn&&["move","equipment"].includes(Ne);Ut(),y&&Vt("开枪已结算，未提交的操作已收起")}if(Ne==="peek"&&o&&Rf(),(Ne==="world"||Ne==="seat")&&aw(e,r)&&Ut(),o){Sn();let y=wa&&l&&wa.gameId===i.gameId&&!h&&!i.duel&&e.privateView.alive&&!c;if((["assassinate","replace","seat","equipment-cover"].includes(Ne)||Ne==="move"&&!y||c)&&Ut(),l&&!y&&["equipment","notes"].includes(Ne)&&(e.privateView.alive!==t?.privateView.alive||r?.duel||h?Ut():Ne==="equipment"?E2(t.privateView,e.privateView)||Be("equipment",Do(e)):e.privateView.actions.keep?Be("equipment",Do(e,!0)):JSON.stringify(e.privateView.notes)!==JSON.stringify(t.privateView.notes)&&Be("notes",jc(e))),c)iw(e),Dt("done"),!$r&&!Si.matches&&XS(innerWidth*.42,innerHeight*.36,24);else if(l&&!a){let M=!Wr&&S2(r,i,e.me);M&&Dt(M)}else if(!Wr&&(a||i?.phase!==r?.phase||i?.actorId!==r?.actorId)){let M=a?"open":"phase";!a&&i?.phase==="mission_result"?M=i.lastMission.success?"crest":"dim":!a&&i?.phase==="vote_result"?M=i.lastVote.approved?"crest":"dim":!a&&i?.phase==="round_result"&&(M=i.lastVote.tied?"phase":"dim"),Dt(M)}}else i?.phase==="speaking"&&i.currentSpeakerId===e.me&&r?.currentSpeakerId!==e.me&&Dt("phase");let f=mn(e),d=e.room.status==="playing",x=l?Hg(i,e.privateView):null,v=d&&(!l||x.file)?te("private",se("lock",16)+Vc(n),"private-action",!1,'title="点按打开，长按快速查看，松开收起"'):"",g=d&&x?.gear?te("equipment",se("case",16)+"装备","gear-action"):"",m=`<div class="my-seat">${bi(f.avatar)}<span>${Te(f.nickname)}<small>${f.isHost?"房主":"玩家"} · ${e.room.players.indexOf(f)+1} 号位</small></span>${v}${g}</div>`,u=ot("#personal");u.source!==m&&(u.innerHTML=m,u.source=m);let _=e.room.players.filter(y=>y.bot).length;ot("#roster").textContent=e.room.players.length+" 人"+(_?" · "+_+" 位虚拟桌友":"");let p=d&&e.privateView?.alive===!1;ot("#talk input").disabled=ot("#talk button").disabled=p,ot("#talk input").placeholder=p?"出局后仅可旁观":"说点什么…",ot('.table-bar [data-act="notes"]')?.toggleAttribute("hidden",!d||!x?.notes),Ni(a||r?.phase!==i?.phase,M2(t,e)),Jg(e,ot("#messages"),ot(".chat-preview"),document.body.classList.contains("chat-open")),rw(e),d&&s&&!h&&l&&e.privateView.actions.keep?Be("equipment-cover",Zg()):d&&s&&!h?(yn(!1),Be("private",Qi(e,!1))):d&&l&&["revealed","peek"].includes(Ne)&&JSON.stringify(t?.privateView?.files)!==JSON.stringify(e.privateView.files)?(Rf(),Be("private",Qi(e,!1))):d&&Ne==="revealed"&&o?l?Be("revealed",Qi(e,!0)):!l&&r?.phase!==i?.phase&&Be("revealed",Qi(e,!0)):(Ne==="log"||Ne==="round")&&ow(),d&&l&&!a&&e.privateView.roleKey!==t.privateView.roleKey&&!h&&Ne!=="leave"&&(yn(!1),Be("private",Qi(e,!1)),Vt("你的档案发生变化，请重新确认身份")),d&&l&&Ne==="find"&&Sa&&!e.privateView.notes.some(y=>y.targetId===Sa.targetId&&y.slot===Sa.slot&&y.value===Sa.value&&y.turn===Sa.turn)&&(Ut(),Vt("底牌已变化，这条线索已移除"))}async function $s(e){return st?st.call(e):yc("/api/table",e)}function G2(){Ho=0,ot("#connection").textContent=""}function Wn(e=st?1050:700){clearTimeout(Af),hi&&(Af=setTimeout(Ff,document.hidden?15e3:e))}function $2(){let e=Eg(ae?.room.settings||dr("preset",null,"sessionStorage"));Mn(),bt=e,Be("expired",Ag(e))}async function Ff(){if(!hi)return;if(Mf){Wn();return}Mf=!0;let e=hi,t=$n,i=et.ballot==="checking"?ae?.room.game?.phaseId:null;try{let r=st?ae?.version:void 0,n=await $s({op:"sync",token:e,version:r});if(t!==$n||e!==hi)return;(Ho||!ae)&&(Wr=!0),G2(),document.hidden||(n.unchanged?(Wr=!1,ae?.version===n.version&&ae?.room.game?.duel&&Number.isFinite(n.remainingMs)&&(ae.privateView.remainingMs=n.remainingMs,Nf())):V2(n),i&&et.ballot==="checking"&&n.version===ae?.version&&Nc(ae,i)&&(et.ballot="retry",Ni()))}catch(r){if(t!==$n||e!==hi)return;["NO_ROOM","NO_SESSION"].includes(r.code)?$2():(Ho++,ot("#connection").textContent="连接中断，正在重新连接…",!ae&&!ot("#reconnect")&&(Vi.innerHTML='<main class="lobby" id="reconnect">'+zf()+te("home","返回大厅","secondary")+"</main>"))}finally{Mf=!1;let r=st?ae?.room.game?.duel?600:ae?.room.status==="settled"?2600:ae?.room.status==="waiting"?1350:1100:650;Wn(Math.min(7500,r*2**Ho))}}function zf(){return"<h2>正在回到房间…</h2>"}async function Vr(e,t={}){if(bn)return!1;let i=e==="create"||e==="join",r={op:e,...t};i||(r.token=hi);let n=i?JSON.stringify(r):null;r.requestId=i&&Fo?.signature===n&&Date.now()-Fo.time<115e3?Fo.id:JS();let a=$n;bn=r,document.body.classList.add("busy");let s=document.activeElement;s?.setAttribute("aria-busy","true");try{i&&st&&await kf({nickname:t.nickname,avatar:t.avatar});let o=await $s(r);if(a!==$n)return!1;if(Fo=null,e==="leave")return Mn(),!0;G2();let l=V2(o);return Wn(),l}catch(o){if(a!==$n)return!1;if(i&&o.code==="ACTIVE_ROOM"&&o.active)return Sr=o.active,Be("resumePrompt",V1(Sr)),!1;o.code==="PROFILE_CHANGED"&&await lu();let l=typeof o.code=="string";return i&&!l&&(Fo={signature:n,id:r.requestId,time:Date.now()}),!i&&["NO_SESSION","NO_ROOM"].includes(o.code)?(e==="leave"?Mn():$2(),!1):e==="leave"&&!l?(Vt("连接中断，请稍后再试"),!1):(i||Wn(0),(e!=="play"||t.action!=="vote"||l&&!["TEMPORARY","NETWORK"].includes(o.code))&&Vt(l?o.message:"网络连接失败，请重试"),!1)}finally{bn=null,s?.removeAttribute("aria-busy"),document.body.classList.remove("busy")}}function ur(e,t={}){let i=ae.room.game,{phaseId:r,gameId:n}=i;if(e==="vote"){if(bn||!Nc(ae,r)||["sending","checking"].includes(et.ballot))return Promise.resolve(!1);Sn(),et.ballot="sending",Ni()}return Vr("play",{action:e,payload:t,phaseId:r,gameId:n}).then(a=>{!a&&e==="vote"&&Nc(ae,r)&&(et.ballot="checking",Ni(),Wn(0)),a&&ae?.room.game?.phaseId===r&&Dt("send");let s=a&&w2(e,i,ae?.room.game);return s&&!Ne&&Vt(s),a})}function ow(){let e=Ne==="round"?Oc(ae,k2):Hc(ae);if(!e||Ce.source===e)return;let t=[...Ce.querySelectorAll("details[open]")].map(n=>n.dataset.report),i=document.activeElement?.closest("details")?.dataset.report,r=Ce.scrollTop;Be(Ne,e),Ce.source=e;for(let n of Ce.querySelectorAll("[data-report]"))t.includes(n.dataset.report)&&(n.open=!0),n.dataset.report===i&&n.querySelector("summary")?.focus({preventScroll:!0});Ce.scrollTop=r}function lw(){if(zr=!zr,ff(zr),ko(Wt?"cipher":ae?.room.settings.gameType||"lobby"),di("sound",zr),Dt(),Ne==="tools"){Be("tools",Zd(zr));return}let e=ot('[data-act="sound"]'),t=document.activeElement===e;e.outerHTML=Ic(zr),t&&ot('[data-act="sound"]')?.focus({preventScroll:!0}),Vt(zr?"音效已开启":"音效已关闭")}function cw(){let{players:e,settings:t}=ae.room,i=Object.entries(Tt).filter(([r])=>r!==t.gameType).map(([r,n])=>{let a=e.length<n.min||e.length>n.max;return te("other",`<span class="mini-art">${bs(r)}</span><span>${n.name}<small>${n.min}–${n.max} 人${a?" · 当前人数不符":""}</small></span>${se("right")}`,"game-row",a,'data-id="'+r+'"')}).join("");Be("switch",`<div class="sheet"><h2 id="dialog-title">换个游戏</h2><p>保留本桌 ${e.length} 人，选好后直接开始下一局。</p>${i}</div>`)}function uw(e){let{room:t}=ae,i=Uo(ae,et);if(t.settings.gameType==="cipher")return et.mode?If(et.mode,e):Be("seat",Xg(ae,e));if(["team","vote","target"].includes(i.type)){if(et.players.includes(e))et.players=et.players.filter(r=>r!==e);else if(i.type==="team"){if(et.players.length===t.game.required){Vt("队员已选满");return}et.players.push(e)}else et.players=[e];Dt("select"),Ni()}}async function hw(){if(!ae){Mn();return}if(ae.room.status==="settled"){await Vr("leave");return}Be("leave",`<div class="sheet"><h2 id="dialog-title">离开房间？</h2><p>${ae.room.status==="playing"?"离开后无法重返本局。有其他真人在场时，虚拟桌友会接替你。":"你的座位会被释放。"}${mn(ae).isHost?"房主将自动交给下一位真人，最后一位离开后房间关闭。":""}</p>${te("close","留在桌边","primary")}${te("leave","确认离开","secondary")}</div>`)}function dw(){let e=ot("#talk input"),t=e.value.trim();t&&Vr("chat",{text:t}).then(i=>{i&&(e.value.trim()===t&&(e.value=""),Dt("send"))})}var Rf=d2({canOpen(){return bn||document.hidden||Ce.open||ae?.room.status!=="playing"||ae.privateView?.actions?.lock||ae.room.game?.duel?null:ae.room.game.gameId},reveal(){Be("peek",Qi(ae,!0))},conceal(){Ne==="peek"&&Ut()}});document.addEventListener("click",async e=>{let t=e.target.closest("button[data-act]");if(!t||t.disabled)return;let{act:i,id:r,i:n}=t.dataset;if(i.startsWith("pf-"))return j2(i.slice(3),t.dataset);if((bn||zo)&&!["close","sound","dismiss-chat"].includes(i))return;let a=ae?.room.settings.gameType;switch(i){case"retry":return location.reload();case"results":return U2();case"toolbox":return Be("tools",Zd(zr));case"camera":Ns=!Ns,di("fixedView",Ns),au(!1),Vt(Ns?"已固定视角":"已开启自动运镜");return;case"sound":return lw();case"models":return ou="lobby",Dt("open"),Br(1,0);case"browse":return Ne!=="config"?void 0:(ou="config",Dt("open"),Br(Number(n),0));case"compare":return Ne!=="models"||Gr>3?void 0:(N2=n==="1",Dt("select"),Br(Gr,Ta));case"section":return Dt("select"),Br(Number(n),0);case"pickModel":return Dt("select"),Br(Gr,Number(n));case"adopt":{let s=hs(Gr,Ta);if(Ne!=="models"||s<0||Number(n)!==s)return;let o=Lt.nickname===or[Lt.avatar]?or[s]:Lt.nickname;return Bo(async()=>{await kf({nickname:o,avatar:s}),Vs(),Dt("open"),Ne==="models"&&Br(Gr,Ta)})}case"homePiece":{let s=Ce.querySelector("[data-act=spinPiece]");return hr.pieces.auto(!1),s&&(s.setAttribute("aria-pressed","false"),s.querySelector("span").textContent="自动旋转"),hr.pieces.turn()}case"spinPiece":{let s=hr.pieces.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"togglePrint":{F2(t,!t.closest(".role-window").classList.contains("original")),jr();return}case"curtain":{let s=m2(ae?.room,ae?.messages||[],Number(n));if(!s)return;Dt("select"),Be("curtain",s),Ce.scrollTop=0;return}case"world":return Ne==="config"&&(bt.expanded=!!Ce.querySelector("details")?.open),Object.hasOwn(Tt,r)?(Dt("open"),Be("world",No(r,!!ae,Si.matches,Ds(ae?.room)?.caption,!0,ae?0:bt.count))):void 0;case"showIsland":case"showTable":return Ne!=="world"?void 0:(Lf(),Be("world",No(a||bt.id,!!ae,Si.matches,Ds(ae?.room)?.caption,i==="showTable",ae?0:bt.count)));case"rotate":{let s=Ce.querySelector(".observatory")?.dataset.id;if(!s)return;let o=Number(t.dataset.dir);return o?hr.spin(s,o*Math.PI/4):(Lf(),hr.reset(s)),Dt("select")}case"autoOrbit":{let s=hr.auto(t.getAttribute("aria-pressed")!=="true");t.setAttribute("aria-pressed",String(s)),t.querySelector("span").textContent=s?"停止旋转":"自动旋转";return}case"close":return Uf();case"manual":return W2();case"exitManual":return di("paper-open",null,"sessionStorage"),Wt=null,Hr=[],Mn(),Be("config",fn(bt,Lt),!0);case"library":return su=Ne,Be("library",h2());case"move":return If(t.dataset.command);case"equipment":return Be("equipment",Do(ae));case"notes":return Be("notes",jc(ae));case"checkSeat":return If("inspect",r);case"sameAim":return ur("aim",{targetId:ae.room.game.seats.find(s=>s.id===ae.me).markId});case"sortFile":{let s=Number(n);if(Or==null)Or=s;else{let o=[...Gn];[o[s],o[Or]]=[o[Or],o[s]],Gn=o.join(""),Or=null}return Dt(),Be("revealed",Qi(ae,!0,Gn,Or))}case"lock":return Ut(),ur("lock",{order:Gn});case"keep":return Ne==="equipment"&&ae.privateView.actions.keep?.some(s=>s.item===r)?q2("keep",{item:r},t):void 0;case"pickFile":return fw(t);case"cancelMove":return Ut(),Sn(),Ni();case"commit":return pw();case"choose":return Dt("open"),I2(r);case"instructions":return Cf(r,"lobby");case"history":return Sf([null]);case"older":return Oo?Sf([...ks,Oo]):void 0;case"newer":return ks.length>1?Sf(ks.slice(0,-1)):void 0;case"profile":case"editCard":return z2();case"archive":return O2();case"resume":return tw();case"restoreBook":return Be("restoreBook",z1(!!ir));case"useBook":{if(Ne!=="confirmBook"||!Os||!st)return;++zs;let s=Os;try{st.use(s.key)}catch(o){return Vt(o.message)}Gs(s.profile),ks=[null],Oo=null,Mn(),Sr=s.active,Vs(),Vt("已恢复名片和对局记录");return}case"copyBook":{if(Ne!=="archive"||!ir||!st?.key())return;try{await navigator.clipboard.writeText(st.key()),Vt("存档码已复制。请妥善保存，不要转发。")}catch{Vt("请点「显示存档码」后手动复制。")}return}case"revealBook":{if(Ne!=="archive"||!ir||!st?.key())return;let s=ot("#backup-value"),o=s.parentElement.hidden;s.parentElement.hidden=!o,t.setAttribute("aria-pressed",String(o)),t.innerHTML=se("eye",16)+(o?"隐藏存档码":"显示存档码"),s.value=o?st.key():"",o?(s.select(),Hs.arm()):Hs.disarm();return}case"bookOptions":return Be("bookOptions",H1());case"erasePrompt":return Be("eraseBook",B1());case"forgetBook":st&&Ne==="bookOptions"&&(H2(),Vt("已在本机退出，原云存档仍保留。"));return;case"avatarGroup":return Ne!=="profile"||t.getAttribute("aria-pressed")==="true"?void 0:(Ce.querySelectorAll(".look-tab").forEach(s=>s.setAttribute("aria-pressed",s===t)),ot("#looks").innerHTML=ef(Fs.avatar,n==="1"),Dt("select"));case"avatar":{if(Ne!=="profile"||!vo(Number(n)))return;let s=ot("#nickname");return s.value===or[Fs.avatar]&&(s.value=or[n]),Fs.avatar=Number(n),ot("#pawn-choice").innerHTML=Qd(Fs.avatar),jr(),Ce.querySelectorAll(".avatar-option").forEach(o=>o.setAttribute("aria-pressed",o===t)),Dt()}case"restoreTable":return Ne==="expired"&&bt?Be("config",fn(bt,Lt),!0):void 0;case"join":return Be("join",Dc(Lt,"",!!st));case"rules":return Cf(a||bt.id,a?"game":"config");case"rulesBack":return Vo==="game"?Ut():Vo==="config"?Be("config",fn(bt,Lt),!0):I2(r);case"speechMode":{if(Ne!=="config"||bt.id==="cipher")return;bt.options.free=r==="free";for(let s of Ce.querySelectorAll(".speech-options button"))s.setAttribute("aria-pressed",String(s===t));return Dt("select")}case"setCount":{if(Ne!=="config")return;let{min:s,max:o}=Tt[bt.id],l=Number(n);return!Number.isInteger(l)||l<s||l>o||l===bt.count?void 0:(bt.count=l,bt.expanded=!!Ce.querySelector("details")?.open,Be("config",fn(bt,Lt),!0),Dt("select"))}case"quick":case"create":{let{id:s,count:o}=bt,l=Kd(bt);await Vr("create",{gameType:s,count:o,settings:l,...Lt,quick:i==="quick"});return}case"invite":{let s=["127.0.0.1","localhost","[::1]"].includes(location.hostname),o=zd(location.href,ae.code,st?a:null);return Be("invite",`<div class="sheet"><h2 id="dialog-title">邀请同桌</h2>
        <p>${st?"朋友可在微信输入房间号，也可以通过链接在网页入座。":s?"当前是本机试玩。可在新标签页打开链接，模拟另一位玩家。若要用多部手机，请用局域网入口开桌。":"把链接分享给同一网络的朋友。打开后只需确认昵称，就能入座。"}</p>
        <label for="invite-link">房间号　${ae.code}</label>
        <input class="field" id="invite-link" value="${Te(o)}" readonly>
        ${te("copy-link",se("copy")+"复制邀请链接","primary")}
        ${st&&navigator.share?te("sendInvite","系统分享","secondary"):""}</div>`)}case"sendInvite":{if(!st||Ne!=="invite"||!navigator.share||!ae)return;try{await navigator.share({title:Tt[a].name+" · 圆桌密令",text:"一起玩"+Tt[a].name+" · 房间号 "+ae.code,url:zd(location.href,ae.code,a)})}catch(s){s.name!=="AbortError"&&Vt("可改用复制邀请链接")}return}case"copy-link":{let s=ot("#invite-link");s.focus(),s.select();try{await navigator.clipboard.writeText(s.value),Vt("已复制邀请链接")}catch{Vt("链接已选中，可长按或用快捷键复制")}return}case"copy":try{await navigator.clipboard.writeText(ae.code),Vt("已复制房间号 "+ae.code)}catch{Vt("在相同网页输入房间号 "+ae.code)}return;case"exit":case"home":return hw();case"addBot":case"start":case"leave":case"rematch":return Vr(i);case"ready":return Vr("ready",{ready:!mn(ae).ready});case"replacePrompt":{let s=ae.room.players.find(l=>l.id===r&&l.disconnected);if(!s)return;let o=ae.room.status==="waiting";return Be("replace",`<div class="sheet"><h2 id="dialog-title">${o?"移出":"替换"}离线玩家？</h2>
        <p>${Te(s.nickname)} 已超过 90 秒未连接。${o?"移出后座位将空出。":"将由虚拟桌友接手，原玩家无法再回到本局。"}${s.isHost?"你将成为新房主。":""}此操作无法撤销。</p>
        ${te("replace",o?"确认移出":"确认替换","danger",!1,'data-id="'+r+'"')}${te("close","再等等","secondary")}</div>`)}case"replace":return Ut(),Vr("replace",{targetId:r,gameId:ae.room.game?.gameId||""});case"removeBot":return Vr("removeBot",{targetId:r});case"switch":return cw();case"other":return Vr("rematch",{gameType:r});case"log":return Ce.source=Hc(ae),Be("log",Ce.source);case"round":{let s=Oc(ae,Number(n));if(!s)return;k2=Number(n),Ce.source=s,Dt("select"),Be("round",s),Ce.scrollTop=0;return}case"discussion":return yn(!0);case"dismiss-chat":return yn(!1);case"private":return Be("private",Qi(ae,!1));case"reveal":return Or=null,Dt("open"),Be("revealed",Qi(ae,!0,Gn));case"early":return Ut(),et.early=!0,et.players=[],Ni();case"cancelEarly":return Sn(),Ni();case"guestInfo":{let s=Qg(ae,r);s&&Be("seat",s);return}case"seat":return uw(r);case"vote":return ur("vote",{targetId:et.players[0]});case"clearTeam":return Uo(ae,et).type!=="team"?void 0:(et.players=[],Dt("select"),Ni(),ot(".seat.selectable")?.focus({preventScroll:!0}));case"team":return ur("selectTeam",{selectedIds:et.players});case"approve":case"reject":{let s=i==="approve";return et.approved=et.approved===s?null:s,Dt("select"),Ni()}case"submitVote":return typeof et.approved=="boolean"&&ur("vote",{approved:et.approved});case"undoSpeech":case"endTalk":return ur(i,{});case"success":case"sabotage":return ur("mission",{success:i==="success"});case"target":{let s=ae.room.players.find(o=>o.id===et.players[0]);return s?Be("assassinate",`<div class="sheet"><h2 id="dialog-title">确认刺杀${Te(s.nickname)}？</h2><p>猜错则好人获胜。确认后本局立即结束，无法撤销。</p>
        ${te("assassinate","确认刺杀","danger")}${te("close","重新选择","secondary")}</div>`):void 0}case"assassinate":return Ut(),ur("assassinate",{targetId:et.players[0],early:et.early});case"speak":return Rs(ae)?.can&&ur(a==="undercover"?"finishSpeech":"speechDone",{})}});document.addEventListener("input",e=>{if(e.target.id==="confirm-erase"&&(ot("#erase-book .danger").disabled=e.target.value!=="删除"),e.target.id==="find-item"){let t=new Set(l2(e.target.value).map(r=>r[1])),i=Array.from(Ce.querySelectorAll("details"));i.forEach(r=>{r.hidden=!t.has(r.dataset.item)}),ot("#match-count").textContent=t.size+" / "+i.length,Ce.querySelector(".no-hits").hidden=t.size>0}e.target.id==="room-number"&&(e.target.value=e.target.value.replace(/\D/g,"").slice(0,6),ot("#join .primary").disabled=e.target.value.length!==6)});document.addEventListener("change",e=>{Ne==="config"&&e.target.dataset.opt&&(bt.options[e.target.dataset.opt]=e.target.checked,Ce.querySelector(".lineup").innerHTML=Yd(bt),Dt("select"))});document.addEventListener("submit",async e=>{if(e.preventDefault(),bn||zo)return;let t=e.target;if(t.id==="restore-book"&&st&&Ne==="restoreBook")return Bo(async()=>{let n=await st.preview(t.elements.pass.value);Ne!=="restoreBook"||!t.isConnected||document.hidden||(Os=n,Be("confirmBook",O1(n.profile)))});if(t.id==="erase-book"&&st&&Ne==="eraseBook"&&t.elements.confirm.value==="删除")return Bo(async()=>{await $s({op:"erase",confirm:"erase-my-archive"}),H2(),Vt("你的云存档已删除")});if(t.id==="talk")return dw();if(t.id==="seat-name")return j2("name",{value:t.elements.nickname.value});let i=t.elements.nickname?.value.trim();if(!i||!i.replace(/[<>]/g,"").trim())return Vt("请输入昵称");let r={nickname:i.replace(/[<>]/g,"").trim(),avatar:t.id==="join"?Lt.avatar:Fs.avatar};if(t.id==="join"){if(!await Vr("join",{...r,code:t.elements.code.value}))return;history.replaceState(null,"",P2)}if(t.id==="join"&&!st&&Gs(r),t.id==="profile")return Bo(async()=>{await kf(r),t.isConnected&&Ut(),Vs(),Vt(st?"名片已保存到云端":"名片已更新")})});function Lf(){hr.auto(!1);let e=Ce.querySelector(".auto-orbit");e&&(e.setAttribute("aria-pressed","false"),e.querySelector("span").textContent="自动旋转")}Si.addEventListener?.("change",()=>{if(Si.matches&&Lf(),ae&&au(!0),Ne==="models"&&Br(Gr,Ta),Ne==="world"){let e=ae?.room.settings.gameType||bt.id,t=!!Ce.querySelector(".complete-board");Be("world",No(e,!!ae,Si.matches,Ds(ae?.room)?.caption,t,ae?0:bt.count))}});document.addEventListener("keydown",e=>{if(["ArrowLeft","ArrowRight"].includes(e.key)){if(Ne==="models"){e.preventDefault();let t=Ps[Gr].items.length;Br(Gr,(Ta+t+(e.key==="ArrowLeft"?-1:1))%t);return}if(Ne==="curtain"){e.preventDefault(),Ce.querySelectorAll("[data-act=curtain]")[e.key==="ArrowLeft"?0:1]?.click();return}Ne==="world"&&(e.preventDefault(),hr.spin(Ce.querySelector(".observatory").dataset.id,(e.key==="ArrowLeft"?-1:1)*Math.PI/5))}});document.addEventListener("visibilitychange",()=>{document.hidden?(Wr=!!hi,Ne==="seat"&&Ut(),Wn()):hi&&Wn(0)});window.addEventListener("online",()=>{hi?Wn(0):Wt||lu()});window.addEventListener("storage",e=>{st&&(e.key===st.storageName||e.key===null)&&(di("seat",null,"sessionStorage"),di("profile",null),di("revision",null),location.reload())});document.addEventListener("keydown",e=>{e.key==="Escape"&&!Ce.open&&yn(!1)});if(hi)Vi.innerHTML='<main class="lobby">'+zf()+"</main>",Ff();else{Mn();let e=new URL(location.href).searchParams,t=e.get("room"),i=dr("paper-open",null,"sessionStorage");if(/^\d{6}$/.test(t||""))Be("join",Dc(Lt,t,!!st));else if(e.get("view")==="join")Be("join",Dc(Lt,"",!!st));else if(e.get("view")==="court")Br(1,0);else if(e.get("view")==="models")Br(ci(Lt.avatar).chapter,ci(Lt.avatar).index);else if(Object.hasOwn(Tt,e.get("table")||"")){let r=e.get("table"),n=Tt[r],a=Number(e.get("count")),s=Number.isInteger(a)&&a>=n.min&&a<=n.max?a:5;bt=Pc(r,s),Be("world",No(r,!1,Si.matches,"",!0,s))}else Number.isInteger(i)&&i>=4&&i<=8&&(bt=Pc("cipher",i),W2());Wt||lu()}function W2(e=!1){Ut();let t=bt.count,i=dr("assistant."+t,dr("assistant",null,"sessionStorage"),"sessionStorage");Wt=!e&&i?.count===t&&i.players?.length===t?i:gf(t),di("paper-open",t,"sessionStorage");let r=dr("undo."+t,[],"sessionStorage");Hr=Array.isArray(r)&&!e?r.filter(n=>n?.count===t&&n.players?.length===t).slice(-50):[],Bs.stop(),ko("cipher"),document.title="实体桌助手 · 无间风云",Vi.innerHTML=vf(Wt,Hr.length>0),jr()}function j2(e,{i:t,value:i}){if(Wt){if(e==="edit")return eu=Number(t),Be("manualSeat",xf(Wt,eu));if(e==="reset")return Be("reset",`<div class="sheet"><h2 id="dialog-title">重新摆桌？</h2><p>将重置本桌公开标记，保留称呼。可撤销上一步。</p>
      ${te("pf-new","确认重置","primary")}${te("close","取消","secondary")}</div>`);if(e==="undo"){if(!Hr.length)return;Wt=Hr.pop()}else{let r=e==="new"?gf(Wt.count):u2(Wt,e,eu,i);if(r===Wt)return;e==="new"&&(r.players.forEach((n,a)=>{n.name=Wt.players[a].name}),Ut()),Hr.push(Wt),Hr.length>50&&Hr.shift(),Wt=r}di("assistant."+Wt.count,Wt,"sessionStorage"),di("undo."+Wt.count,Hr,"sessionStorage"),Vi.innerHTML=vf(Wt,!!Hr.length),jr(),(e==="give"||e==="name"||e==="coffee")&&Ut(),Ne==="manualSeat"&&Be("manualSeat",xf(Wt,eu)),Dt(e==="next"?"phase":"select")}}function If(e,t=""){let i=ae?.privateView?.actions?.[e];if(!i?.length)return Ut(),Vt("当前行动已更新，请重新选择");if(e==="pass")return ur("pass");if(e==="fire"&&(t=i[0].targetId),!(t&&!i.some(r=>r.targetId===t))){if(Ut(),Sn(),et.mode=e,et.player=t,Dt(),!t&&i.some(r=>r.targetId)){Ni();return}Be("move",Wc(ae,et).html)}}function fw(e){if(Ne!=="move"||e.disabled)return;let{key:t,i}=e.dataset,r=Number(i);if(!["own","slot","recipient"].includes(t)||et[t]===r)return;Hs.arm(),et[t]=r;let{ready:n,message:a}=Wc(ae,et);for(let o of Ce.querySelectorAll('[data-act="pickFile"]')){let l=et[o.dataset.key]===Number(o.dataset.i);o.setAttribute("aria-pressed",String(l)),o.classList.toggle("chosen",l)}let s=Ce.querySelector("[data-cost]");s&&(s.textContent=a),Ce.querySelector('[data-act="commit"]').disabled=!n,Dt()}async function q2(e,t,i){let r=bf(e,t),n=ae.room.game,a=wa={gameId:n.gameId},s=i?.closest(".kit-list>div"),o=i||Ce.querySelector('[data-act="commit"]'),l=o.textContent;o.textContent=r==="kept"?"正在收好…":r==="equipment"?"正在领取…":"正在查验…",s?.classList.add("keeping"),Ce.classList.add("submitting");let c=await ur(e,t);if(a!==wa)return;wa=null,o.textContent=l,Ce.classList.remove("submitting"),s?.classList.remove("keeping");let h=ae?.room.game;if(document.hidden||h?.gameId!==n.gameId||h.duel||ae.room.status!=="playing"||!ae.privateView.alive){Ut();return}if(!c){n.phaseId!==h.phaseId&&Ut();return}if(Sn(),Ni(),r==="notes")return Be("notes",jc(ae));if(r==="find"){let f=T2(ae,t);if(f)return Sa=f,Be("find",qg(ae,f))}else if(r==="equipment")return Be("equipment",Do(ae,!0));if(Ut(),r==="kept"&&ae.privateView.hand[0]?.id===t.item&&!Si.matches){let f=ot(".my-seat .gear-action");f?.classList.add("stowed"),f?.addEventListener("animationend",()=>f.classList.remove("stowed"),{once:!0})}}async function pw(){if(Ne!=="move")return;let{ready:e}=Wc(ae,et);if(!e)return;let t=et.mode,i=ae.room.game.gameId;if(bf(t,e))return q2(t,e);Ut(),Sn(),Ni(),!(!await ur(t,e)||ae?.room.game?.gameId!==i||ae.room.status!=="playing"||ae.room.game.duel||document.hidden)&&(e.item==="split"||e.item==="swap")&&Be("private",Qi(ae,!1))}
